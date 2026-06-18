import { Clock } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Badge } from "@/components/ui/Badge";
import type { InterviewConfig } from "@/types/interview.types";

interface SessionHeaderProps {
  config: InterviewConfig;
  questionNumber: number;
  totalQuestions: number;
  elapsedSeconds: number;
}

function formatElapsed(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function SessionHeader({
  config,
  questionNumber,
  totalQuestions,
  elapsedSeconds,
}: SessionHeaderProps) {
  return (
    <div className="border-b border-border/60 bg-base/95 backdrop-blur">
      <div className="mx-auto w-full max-w-3xl px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Badge tone="ace">{config.interviewType}</Badge>
            <span className="text-[13px] text-ink-secondary">
              {config.role} · {config.experience}
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[12.5px] text-ink-secondary">
            <span>
              Q{Math.min(questionNumber, totalQuestions)}/{totalQuestions}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {formatElapsed(elapsedSeconds)}
            </span>
          </div>
        </div>
        <ProgressBar current={Math.min(questionNumber, totalQuestions)} total={totalQuestions} className="mt-3" />
      </div>
    </div>
  );
}
