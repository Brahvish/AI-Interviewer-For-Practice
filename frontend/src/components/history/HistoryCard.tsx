import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { InterviewRecord } from "@/types/interview.types";

interface HistoryCardProps {
  record: InterviewRecord;
  onDeleteRequest: (record: InterviewRecord) => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function scoreTone(score: number): "sage" | "ace" | "terracotta" {
  if (score >= 7.5) return "sage";
  if (score >= 5) return "ace";
  return "terracotta";
}

export function HistoryCard({ record, onDeleteRequest }: HistoryCardProps) {
  return (
    <div className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-base-surface px-5 py-4 transition-colors hover:border-ink-tertiary">
      <Link to={`/history/${record.id}`} className="flex flex-1 items-center gap-4 min-w-0">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md border border-border font-mono text-[14px] font-semibold text-ink-primary">
          {record.evaluation.overallScore.toFixed(1)}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate text-[14px] font-medium text-ink-primary">
              {record.config.role}
            </span>
            <Badge tone={scoreTone(record.evaluation.overallScore)}>{record.config.interviewType}</Badge>
          </div>
          <p className="mt-0.5 truncate text-[12.5px] text-ink-tertiary">
            {record.config.experience} · {formatDate(record.completedAt)} · {record.config.questionCount} questions
          </p>
        </div>
      </Link>
      <button
        onClick={() => onDeleteRequest(record)}
        className="flex-shrink-0 rounded p-2 text-ink-tertiary opacity-0 transition-opacity hover:text-terracotta group-hover:opacity-100"
        aria-label="Delete this interview record"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
