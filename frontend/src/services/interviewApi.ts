import { apiRequest } from "@/lib/api";
import type {
  InterviewConfig,
  InterviewRecord,
  InterviewTurnView,
  SessionStatusView,
} from "@/types/interview.types";

export function startInterview(config: InterviewConfig): Promise<InterviewTurnView> {
  return apiRequest<InterviewTurnView>("/interview", { method: "POST", body: config });
}

export function getSessionStatus(sessionId: string): Promise<SessionStatusView> {
  return apiRequest<SessionStatusView>(`/interview/${sessionId}`);
}

export function submitAnswer(sessionId: string, answer: string): Promise<InterviewTurnView> {
  return apiRequest<InterviewTurnView>(`/interview/${sessionId}/answer`, {
    method: "POST",
    body: { answer },
  });
}

export function completeInterview(sessionId: string): Promise<InterviewRecord> {
  return apiRequest<InterviewRecord>(`/interview/${sessionId}/complete`, { method: "POST" });
}
