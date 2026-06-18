import { paths } from "../config/paths";
import { ensureFileExists, readJsonFile, writeJsonFile } from "../utils/jsonFile";
import { NotFoundError } from "../utils/AppError";
import type { InterviewRecord } from "../types/interview.types";

/**
 * The entire persistence layer for InterviewAce, per the project spec:
 * local JSON storage, no database. `interviews.json` holds an array of
 * completed `InterviewRecord`s. In-progress sessions live in memory only
 * (see `interview.service.ts`) and are written here once completed.
 */

function ensureStore(): void {
  ensureFileExists(paths.interviewsFile, []);
}

export function getAllRecords(): InterviewRecord[] {
  ensureStore();
  return readJsonFile<InterviewRecord[]>(paths.interviewsFile, []);
}

export function getRecordById(id: string): InterviewRecord {
  const record = getAllRecords().find((r) => r.id === id);
  if (!record) throw new NotFoundError("Interview record");
  return record;
}

export function saveRecord(record: InterviewRecord): InterviewRecord {
  const all = getAllRecords();
  all.unshift(record); // newest first
  writeJsonFile(paths.interviewsFile, all);
  return record;
}

export function deleteRecord(id: string): void {
  const all = getAllRecords();
  const next = all.filter((r) => r.id !== id);
  if (next.length === all.length) {
    throw new NotFoundError("Interview record");
  }
  writeJsonFile(paths.interviewsFile, next);
}

export function searchRecords(query: string): InterviewRecord[] {
  const all = getAllRecords();
  const q = query.trim().toLowerCase();
  if (!q) return all;
  return all.filter((r) => {
    const haystack = [
      r.config.role,
      r.config.experience,
      r.config.interviewType,
      r.evaluation.summary,
      ...r.evaluation.recommendedTopics,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
