import { apiRequest } from "@/lib/api";
import type { AnalyticsSummary, HealthStatus } from "@/types/interview.types";

export function getAnalytics(): Promise<AnalyticsSummary> {
  return apiRequest<AnalyticsSummary>("/analytics");
}

export function getHealth(): Promise<HealthStatus> {
  return apiRequest<HealthStatus>("/health");
}
