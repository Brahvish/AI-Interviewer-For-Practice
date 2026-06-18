/**
 * Core domain types shared across the backend. The frontend keeps a
 * mirrored copy in `frontend/src/types/interview.types.ts` — if you change
 * a shape here, update it there too.
 */

export type Role =
  | "Software Engineer"
  | "Frontend Developer"
  | "Backend Developer"
  | "Full Stack Developer"
  | "Data Analyst";

export type ExperienceLevel = "Beginner" | "Intermediate" | "Advanced";

export type InterviewType = "Technical" | "Behavioral" | "Mixed";

export type QuestionCount = 5 | 10 | 15;

export type Difficulty = "easy" | "medium" | "hard";

export interface InterviewConfig {
  role: Role;
  experience: ExperienceLevel;
  interviewType: InterviewType;
  questionCount: QuestionCount;
}

export type ChatRole = "interviewer" | "candidate";

export interface TranscriptMessage {
  role: ChatRole;
  content: string;
  topic?: string;
  difficulty?: Difficulty;
  isFollowUp?: boolean;
  timestamp: string;
}

export type SessionPhase =
  | "opening"
  | "awaiting_followup_decision"
  | "followup"
  | "next_question"
  | "closing"
  | "complete";

export interface InterviewSession {
  id: string;
  config: InterviewConfig;
  transcript: TranscriptMessage[];
  mainQuestionIndex: number;
  followUpCountForCurrentQuestion: number;
  currentDifficulty: Difficulty;
  phase: SessionPhase;
  startedAt: string;
  completedAt?: string;
}

export interface EvaluationResult {
  overallScore: number;
  technicalScore: number;
  communicationScore: number;
  problemSolvingScore: number;
  confidenceScore: number;
  strengths: string[];
  weaknesses: string[];
  missedConcepts: string[];
  improvementSuggestions: string[];
  learningResources: string[];
  recommendedTopics: string[];
  summary: string;
}

export interface InterviewRecord {
  id: string;
  config: InterviewConfig;
  transcript: TranscriptMessage[];
  evaluation: EvaluationResult;
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
}

/** Raw JSON shape Gemma must return for a single interview turn. */
export interface ModelTurnResponse {
  message: string;
  topic: string;
  difficulty: Difficulty;
  isFollowUp: boolean;
  interviewComplete: boolean;
}

/** Shape returned by POST /interview, POST /interview/:id/answer */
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

/** Shape returned by GET /interview/:sessionId */
export interface SessionStatusView {
  sessionId: string;
  phase: SessionPhase;
  config: InterviewConfig;
  mainQuestionIndex: number;
  transcript: TranscriptMessage[];
}

/** Shape returned by GET /health */
export interface HealthStatus {
  status: "ok";
  ollama: {
    reachable: boolean;
    model: string;
    detail?: string;
  };
}

/** Shape of an error response body from the backend's error handler. */
export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: Array<{ path: string; message: string }>;
  };
}

export interface AnalyticsSummary {
  interviewCount: number;
  averageOverallScore: number;
  averageTechnicalScore: number;
  averageCommunicationScore: number;
  averageProblemSolvingScore: number;
  averageConfidenceScore: number;
  improvementTrend: "up" | "down" | "flat" | "not_enough_data";
  scoresOverTime: Array<{
    id: string;
    completedAt: string;
    overallScore: number;
  }>;
  roleBreakdown: Array<{
    role: Role;
    count: number;
    averageScore: number;
  }>;
}
