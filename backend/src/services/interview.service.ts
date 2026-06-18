import { generateId } from "../utils/ids";
import { logger } from "../utils/logger";
import { NotFoundError, ValidationError } from "../utils/AppError";
import { buildEvaluationSystemPrompt, buildInterviewSystemPrompt } from "./promptLoader.service";
import { chatForJson, type OllamaChatMessage } from "./ollama.service";
import { saveRecord } from "./storage.service";
import { env } from "../config/env";
import type {
  Difficulty,
  EvaluationResult,
  InterviewConfig,
  InterviewRecord,
  InterviewSession,
  ModelTurnResponse,
  Role,
  TranscriptMessage,
} from "../types/interview.types";

/**
 * In-memory store of sessions currently in progress. There is no database
 * by design — a session only becomes durable once it's completed and
 * written to `interviews.json` via `storage.service.ts`. If the server
 * restarts mid-interview, that session is lost; this is an accepted
 * trade-off for a locally-run practice tool.
 */
const activeSessions = new Map<string, InterviewSession>();

export interface InterviewTurnView {
  sessionId: string;
  message: string;
  topic: string;
  difficulty: Difficulty;
  isFollowUp: boolean;
  interviewComplete: boolean;
  questionNumber: number;
  totalQuestions: number;
  elapsedSeconds: number;
}

/**
 * Mirrors the category/competency names from `technical-question-framework.md`
 * and `behavioral-question-framework.md`. Kept in code (rather than parsed
 * from the markdown at runtime) so the opening question can be seeded with
 * a *specific*, randomly-chosen topic before the model ever sees the
 * request — left fully to the model's own judgment, the opening question
 * reliably converges on the same generic "textbook" example every session
 * (low-temperature decoding with near-identical context picks the same
 * highest-probability answer each time). Forcing the topic server-side
 * guarantees variety regardless of how the model would have sampled.
 *
 * If the category names in the markdown files change, update these too.
 */
const TECHNICAL_OPENING_CATEGORIES: Record<Role, string[]> = {
  "Software Engineer": [
    "Data Structures & Algorithms",
    "System Design Fundamentals",
    "Debugging & Root-Causing",
    "Language/Runtime Fundamentals",
  ],
  "Frontend Developer": [
    "JavaScript/TypeScript Fundamentals",
    "DOM & Browser Behavior",
    "Framework Patterns",
    "Performance & Accessibility",
    "CSS Layout & Responsive Design",
  ],
  "Backend Developer": [
    "API Design",
    "Databases",
    "System Design",
    "Concurrency & Reliability",
    "Security Fundamentals",
  ],
  "Full Stack Developer": [
    "Frontend: JavaScript/TypeScript Fundamentals",
    "Frontend: Framework Patterns",
    "Backend: API Design",
    "Backend: Databases",
    "Backend: System Design",
  ],
  "Data Analyst": [
    "SQL & Query Reasoning",
    "Statistics & Experiment Reasoning",
    "Data Wrangling & Cleaning",
    "Visualization & Insight Communication",
    "Business Framing",
  ],
};

const BEHAVIORAL_OPENING_COMPETENCIES_CORE = [
  "Collaboration & Teamwork",
  "Conflict Resolution",
  "Ownership & Initiative",
  "Handling Failure & Mistakes",
  "Prioritization & Time Management",
  "Communication & Influence",
  "Adaptability & Learning",
  "Ambiguity Tolerance",
];
const BEHAVIORAL_OPENING_COMPETENCIES_ADVANCED = [
  ...BEHAVIORAL_OPENING_COMPETENCIES_CORE,
  "Leadership & Mentorship",
  "Strategic Trade-offs",
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/** Picks the topic main question 1 should draw from, and names it for the prompt. */
function pickOpeningSeed(config: InterviewConfig): { kind: "category" | "competency"; label: string } {
  if (config.interviewType === "Behavioral") {
    const pool =
      config.experience === "Advanced"
        ? BEHAVIORAL_OPENING_COMPETENCIES_ADVANCED
        : BEHAVIORAL_OPENING_COMPETENCIES_CORE;
    return { kind: "competency", label: pickRandom(pool) };
  }
  // Technical or Mixed — main question 1 is always technical per the
  // framework's odd/even alternation rule for Mixed interviews.
  return { kind: "category", label: pickRandom(TECHNICAL_OPENING_CATEGORIES[config.role]) };
}


function nowIso(): string {
  return new Date().toISOString();
}

function elapsedSeconds(session: InterviewSession): number {
  return Math.round((Date.now() - new Date(session.startedAt).getTime()) / 1000);
}

function mapTranscriptToOllamaMessages(transcript: TranscriptMessage[]): OllamaChatMessage[] {
  return transcript.map((entry) => ({
    role: entry.role === "interviewer" ? "assistant" : "user",
    content: entry.content,
  }));
}

function buildKickoffNote(config: InterviewConfig): string {
  const seed = pickOpeningSeed(config);
  const seedInstruction =
    seed.kind === "category"
      ? `For main question 1, draw your topic from the "${seed.label}" category. Invent a fresh, specific, realistic scenario within that category — do not default to the most generic textbook example for it (for instance, do not open with a basic "track website page visits and find the most active users" storage question; that exact pattern has been overused in past sessions). Vary the scenario, the framing, and the wording from anything you may have asked before.`
      : `For main question 1, probe the "${seed.label}" competency. Ask a fresh "tell me about a time" style prompt for it, varied in wording and framing from anything you may have asked before.`;

  return [
    "Begin the interview now. This is the opening phase.",
    `Candidate role: ${config.role}.`,
    `Experience level: ${config.experience}.`,
    `Interview type: ${config.interviewType}.`,
    `Total main questions this session: ${config.questionCount}.`,
    seedInstruction,
    "Greet the candidate in one short sentence, then ask main question 1 of " +
      `${config.questionCount}, calibrated to the starting difficulty for their experience level.`,
  ].join(" ");
}

function buildTurnControlNote(session: InterviewSession): string {
  const total = session.config.questionCount;
  const lines: string[] = [
    "[Session control info — not part of the candidate's answer]",
    `Total main questions this session: ${total}.`,
    `Main questions asked so far: ${session.mainQuestionIndex} of ${total}.`,
    `Follow-ups already asked for the current question: ${session.followUpCountForCurrentQuestion} (maximum 2).`,
    `Current difficulty level: ${session.currentDifficulty}.`,
  ];

  if (session.followUpCountForCurrentQuestion >= 2) {
    lines.push("You must NOT ask another follow-up for this question.");
  }

  if (session.mainQuestionIndex >= total) {
    lines.push(
      "There are no main questions left to ask. If you are not asking one final follow-up, deliver the closing phase message now and set interviewComplete to true."
    );
  } else {
    lines.push(
      `If you decide not to follow up, the next main question will be question ${
        session.mainQuestionIndex + 1
      } of ${total}.`
    );
  }

  return lines.join("\n");
}

/** Applies the hard backend-enforced caps described in interviewer-system-prompt.md §2. */
function applySafetyNet(
  session: InterviewSession,
  response: ModelTurnResponse
): { isFollowUp: boolean; interviewComplete: boolean } {
  let isFollowUp = response.isFollowUp;
  let interviewComplete = response.interviewComplete;

  if (isFollowUp && session.followUpCountForCurrentQuestion >= 2) {
    logger.warn("Model attempted a 3rd follow-up; overriding to move on.", {
      sessionId: session.id,
    });
    isFollowUp = false;
  }

  if (interviewComplete && session.mainQuestionIndex < session.config.questionCount) {
    logger.warn("Model attempted to end the interview early; overriding.", {
      sessionId: session.id,
    });
    interviewComplete = false;
  }

  if (
    !isFollowUp &&
    !interviewComplete &&
    session.mainQuestionIndex >= session.config.questionCount
  ) {
    logger.warn("Model attempted to exceed the configured question count; forcing close.", {
      sessionId: session.id,
    });
    interviewComplete = true;
  }

  return { isFollowUp, interviewComplete };
}

export async function startInterview(config: InterviewConfig): Promise<InterviewTurnView> {
  const session: InterviewSession = {
    id: generateId(),
    config,
    transcript: [],
    mainQuestionIndex: 0,
    followUpCountForCurrentQuestion: 0,
    currentDifficulty: "easy",
    phase: "opening",
    startedAt: nowIso(),
  };

  const systemPrompt = buildInterviewSystemPrompt(config);
  const messages: OllamaChatMessage[] = [
    { role: "system", content: systemPrompt },
    { role: "user", content: buildKickoffNote(config) },
  ];

  // Slightly hotter than the default — combined with the randomized topic
  // seed above, this adds phrasing variety on top of the guaranteed
  // category/competency variety, so two sessions with identical config
  // don't converge on near-identical wording either.
  const response = await chatForJson<ModelTurnResponse>(
    messages,
    Math.min(1, env.ollama.temperature + 0.15)
  );

  session.transcript.push({
    role: "interviewer",
    content: response.message,
    topic: response.topic,
    difficulty: response.difficulty,
    isFollowUp: false,
    timestamp: nowIso(),
  });
  session.mainQuestionIndex = 1;
  session.currentDifficulty = response.difficulty;
  session.phase = "awaiting_followup_decision";

  activeSessions.set(session.id, session);

  return {
    sessionId: session.id,
    message: response.message,
    topic: response.topic,
    difficulty: response.difficulty,
    isFollowUp: false,
    interviewComplete: false,
    questionNumber: session.mainQuestionIndex,
    totalQuestions: config.questionCount,
    elapsedSeconds: 0,
  };
}

export function getSession(sessionId: string): InterviewSession {
  const session = activeSessions.get(sessionId);
  if (!session) {
    throw new NotFoundError("Interview session");
  }
  return session;
}

export async function submitAnswer(
  sessionId: string,
  answer: string
): Promise<InterviewTurnView> {
  const session = getSession(sessionId);

  if (session.phase === "complete") {
    throw new ValidationError("This interview has already finished.");
  }

  const candidateMessage: TranscriptMessage = {
    role: "candidate",
    content: answer,
    timestamp: nowIso(),
  };

  const systemPrompt = buildInterviewSystemPrompt(session.config);
  // Build the model's view of the conversation from the committed
  // transcript plus this not-yet-committed answer, WITHOUT mutating
  // session.transcript yet. If the model call below fails, the session
  // is left exactly as it was — safe to retry submitting the same (or a
  // different) answer, with no dangling unanswered turn and no broken
  // user/assistant alternation for the next attempt.
  const transcriptMessages = mapTranscriptToOllamaMessages([...session.transcript, candidateMessage]);

  // Append the turn-control note to the same user message as the candidate's
  // answer so the conversation stays strictly system/assistant/user-alternating.
  const lastMessage = transcriptMessages[transcriptMessages.length - 1];
  lastMessage.content = `${lastMessage.content}\n\n---\n${buildTurnControlNote(session)}`;

  const messages: OllamaChatMessage[] = [
    { role: "system", content: systemPrompt },
    ...transcriptMessages,
  ];

  const response = await chatForJson<ModelTurnResponse>(messages, env.ollama.temperature);
  const { isFollowUp, interviewComplete } = applySafetyNet(session, response);

  // Only now, with a successful response in hand, commit both turns together.
  session.transcript.push(candidateMessage, {
    role: "interviewer",
    content: response.message,
    topic: response.topic,
    difficulty: response.difficulty,
    isFollowUp,
    timestamp: nowIso(),
  });

  if (interviewComplete) {
    session.phase = "complete";
    session.completedAt = nowIso();
  } else if (isFollowUp) {
    session.followUpCountForCurrentQuestion += 1;
    session.phase = "followup";
  } else {
    session.mainQuestionIndex += 1;
    session.followUpCountForCurrentQuestion = 0;
    session.currentDifficulty = response.difficulty;
    session.phase = "awaiting_followup_decision";
  }

  return {
    sessionId: session.id,
    message: response.message,
    topic: response.topic,
    difficulty: response.difficulty,
    isFollowUp,
    interviewComplete,
    questionNumber: Math.min(session.mainQuestionIndex, session.config.questionCount),
    totalQuestions: session.config.questionCount,
    elapsedSeconds: elapsedSeconds(session),
  };
}

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round(Math.min(10, Math.max(0, value)) * 10) / 10;
}

function formatTranscriptForEvaluation(session: InterviewSession): string {
  return session.transcript
    .map((entry, idx) => {
      const speaker = entry.role === "interviewer" ? "Ace (interviewer)" : "Candidate";
      const meta =
        entry.role === "interviewer"
          ? ` [topic: ${entry.topic ?? "n/a"}, difficulty: ${entry.difficulty ?? "n/a"}, followUp: ${Boolean(
              entry.isFollowUp
            )}]`
          : "";
      return `${idx + 1}. ${speaker}${meta}: ${entry.content}`;
    })
    .join("\n");
}

export async function completeInterview(sessionId: string): Promise<InterviewRecord> {
  const session = getSession(sessionId);

  if (session.phase !== "complete") {
    throw new ValidationError(
      "This interview hasn't reached its closing message yet. Keep answering until it wraps up."
    );
  }

  const systemPrompt = buildEvaluationSystemPrompt();
  const userPrompt = [
    `Role: ${session.config.role}`,
    `Experience level: ${session.config.experience}`,
    `Interview type: ${session.config.interviewType}`,
    `Total main questions: ${session.config.questionCount}`,
    "",
    "Full transcript:",
    formatTranscriptForEvaluation(session),
    "",
    "Evaluate this transcript now, following your rubric exactly. Respond with raw JSON only.",
  ].join("\n");

  const messages: OllamaChatMessage[] = [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt },
  ];

  const rawEvaluation = await chatForJson<EvaluationResult>(
    messages,
    env.ollama.evalTemperature,
    2048
  );

  const evaluation: EvaluationResult = {
    overallScore: clampScore(rawEvaluation.overallScore),
    technicalScore: clampScore(rawEvaluation.technicalScore),
    communicationScore: clampScore(rawEvaluation.communicationScore),
    problemSolvingScore: clampScore(rawEvaluation.problemSolvingScore),
    confidenceScore: clampScore(rawEvaluation.confidenceScore),
    strengths: rawEvaluation.strengths ?? [],
    weaknesses: rawEvaluation.weaknesses ?? [],
    missedConcepts: rawEvaluation.missedConcepts ?? [],
    improvementSuggestions: rawEvaluation.improvementSuggestions ?? [],
    learningResources: rawEvaluation.learningResources ?? [],
    recommendedTopics: rawEvaluation.recommendedTopics ?? [],
    summary: rawEvaluation.summary ?? "",
  };

  const completedAt = session.completedAt ?? nowIso();
  const record: InterviewRecord = {
    id: session.id,
    config: session.config,
    transcript: session.transcript,
    evaluation,
    startedAt: session.startedAt,
    completedAt,
    durationSeconds: Math.round(
      (new Date(completedAt).getTime() - new Date(session.startedAt).getTime()) / 1000
    ),
  };

  saveRecord(record);
  activeSessions.delete(sessionId);

  return record;
}
