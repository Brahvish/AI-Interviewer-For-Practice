import { apiRequest } from "@/lib/api";
import type { InterviewRecord } from "@/types/interview.types";

export function getHistory(query?: string): Promise<InterviewRecord[]> {
  const search = query?.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
  return apiRequest<InterviewRecord[]>(`/history${search}`);
}

export function getHistoryRecord(id: string): Promise<InterviewRecord> {
  return apiRequest<InterviewRecord>(`/history/${id}`);
}

export function deleteHistoryRecord(id: string): Promise<void> {
  return apiRequest<void>(`/history/${id}`, { method: "DELETE" });
}
