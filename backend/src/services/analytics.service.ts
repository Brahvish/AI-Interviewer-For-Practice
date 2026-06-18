import { getAllRecords } from "./storage.service";
import type { AnalyticsSummary, InterviewRecord, Role } from "../types/interview.types";

function average(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

/**
 * Improvement trend compares the average overall score of the most recent
 * third of interviews against the earliest third. Needs at least 3
 * interviews to say anything meaningful.
 */
function computeTrend(records: InterviewRecord[]): AnalyticsSummary["improvementTrend"] {
  if (records.length < 3) return "not_enough_data";

  // records are stored newest-first
  const chronological = [...records].reverse();
  const bucketSize = Math.max(1, Math.floor(chronological.length / 3));
  const earliest = chronological.slice(0, bucketSize);
  const latest = chronological.slice(-bucketSize);

  const earliestAvg = average(earliest.map((r) => r.evaluation.overallScore));
  const latestAvg = average(latest.map((r) => r.evaluation.overallScore));

  const delta = latestAvg - earliestAvg;
  if (delta > 0.3) return "up";
  if (delta < -0.3) return "down";
  return "flat";
}

export function getAnalyticsSummary(): AnalyticsSummary {
  const records = getAllRecords();

  const roleGroups = new Map<Role, number[]>();
  for (const record of records) {
    const list = roleGroups.get(record.config.role) ?? [];
    list.push(record.evaluation.overallScore);
    roleGroups.set(record.config.role, list);
  }

  const roleBreakdown = Array.from(roleGroups.entries()).map(([role, scores]) => ({
    role,
    count: scores.length,
    averageScore: average(scores),
  }));

  // chronological (oldest first) for the trend chart
  const scoresOverTime = [...records]
    .reverse()
    .map((r) => ({
      id: r.id,
      completedAt: r.completedAt,
      overallScore: r.evaluation.overallScore,
    }));

  return {
    interviewCount: records.length,
    averageOverallScore: average(records.map((r) => r.evaluation.overallScore)),
    averageTechnicalScore: average(records.map((r) => r.evaluation.technicalScore)),
    averageCommunicationScore: average(records.map((r) => r.evaluation.communicationScore)),
    averageProblemSolvingScore: average(records.map((r) => r.evaluation.problemSolvingScore)),
    averageConfidenceScore: average(records.map((r) => r.evaluation.confidenceScore)),
    improvementTrend: computeTrend(records),
    scoresOverTime,
    roleBreakdown,
  };
}
