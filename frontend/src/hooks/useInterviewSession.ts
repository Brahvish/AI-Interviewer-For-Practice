import { useCallback, useEffect, useRef, useState } from "react";
import { completeInterview, startInterview, submitAnswer } from "@/services/interviewApi";
import { ApiError } from "@/lib/api";
import type { Difficulty, InterviewConfig, InterviewRecord } from "@/types/interview.types";

export interface ChatTurn {
  id: string;
  role: "interviewer" | "candidate";
  content: string;
  topic?: string;
  difficulty?: Difficulty;
  isFollowUp?: boolean;
}

export type SessionStatus =
  | "idle"
  | "starting"
  | "awaiting_answer"
  | "submitting"
  | "finished"
  | "completing"
  | "fatal_error";

interface UseInterviewSessionResult {
  status: SessionStatus;
  messages: ChatTurn[];
  questionNumber: number;
  totalQuestions: number;
  elapsedSeconds: number;
  /** Set only when the session itself never started — nothing to recover. */
  error: string | null;
  /** Set when submitting an answer or generating the evaluation failed.
   *  The session is still alive and the action can simply be retried. */
  actionError: string | null;
  begin: (config: InterviewConfig) => Promise<void>;
  /** Returns true on success, false on failure (so the caller — the
   *  composer — knows whether it's safe to clear what the user typed). */
  answer: (text: string) => Promise<boolean>;
  finish: () => Promise<InterviewRecord | null>;
}

function turnId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function useInterviewSession(): UseInterviewSessionResult {
  const [status, setStatus] = useState<SessionStatus>("idle");
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const sessionIdRef = useRef<string | null>(null);
  const startedAtRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    };
  }, []);

  const stopTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    startedAtRef.current = Date.now();
    intervalRef.current = window.setInterval(() => {
      if (startedAtRef.current !== null) {
        setElapsedSeconds(Math.round((Date.now() - startedAtRef.current) / 1000));
      }
    }, 1000);
  }, []);

  const begin = useCallback(
    async (config: InterviewConfig) => {
      setStatus("starting");
      setError(null);
      setMessages([]);
      try {
        const turn = await startInterview(config);
        sessionIdRef.current = turn.sessionId;
        setMessages([
          {
            id: turnId(),
            role: "interviewer",
            content: turn.message,
            topic: turn.topic,
            difficulty: turn.difficulty,
            isFollowUp: false,
          },
        ]);
        setQuestionNumber(turn.questionNumber);
        setTotalQuestions(turn.totalQuestions);
        setStatus("awaiting_answer");
        startTimer();
      } catch (err) {
        setError(err instanceof ApiError ? err.message : "Couldn't start the interview.");
        setStatus("fatal_error");
      }
    },
    [startTimer]
  );

  const answer = useCallback(
    async (text: string): Promise<boolean> => {
      const sessionId = sessionIdRef.current;
      if (!sessionId) return false;

      const optimisticId = turnId();
      setMessages((prev) => [...prev, { id: optimisticId, role: "candidate", content: text }]);
      setStatus("submitting");
      setActionError(null);

      try {
        const turn = await submitAnswer(sessionId, text);
        setMessages((prev) => [
          ...prev,
          {
            id: turnId(),
            role: "interviewer",
            content: turn.message,
            topic: turn.topic,
            difficulty: turn.difficulty,
            isFollowUp: turn.isFollowUp,
          },
        ]);
        setQuestionNumber(turn.questionNumber);
        setTotalQuestions(turn.totalQuestions);

        if (turn.interviewComplete) {
          stopTimer();
          setStatus("finished");
        } else {
          setStatus("awaiting_answer");
        }
        return true;
      } catch (err) {
        // The backend never committed this turn when the call failed, so
        // roll back the optimistic bubble too — there's nothing for it to
        // refer to, and leaving it would misrepresent the real transcript.
        setMessages((prev) => prev.filter((m) => m.id !== optimisticId));
        setActionError(err instanceof ApiError ? err.message : "Couldn't send that answer.");
        setStatus("awaiting_answer");
        return false;
      }
    },
    [stopTimer]
  );

  const finish = useCallback(async (): Promise<InterviewRecord | null> => {
    const sessionId = sessionIdRef.current;
    if (!sessionId) return null;

    setStatus("completing");
    setActionError(null);
    try {
      const record = await completeInterview(sessionId);
      return record;
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Couldn't generate your evaluation.");
      // The session is still in its finished state — let the person retry
      // generating the evaluation instead of stranding them.
      setStatus("finished");
      return null;
    }
  }, []);

  return {
    status,
    messages,
    questionNumber,
    totalQuestions,
    elapsedSeconds,
    error,
    actionError,
    begin,
    answer,
    finish,
  };
}
