import { CornerIndex } from "@/components/ui/CornerIndex";
import { ScoreBar } from "./ScoreBar";
import { useCountUp } from "@/hooks/useCountUp";
import type { EvaluationResult } from "@/types/interview.types";

export function ScoreSummary({ evaluation }: { evaluation: EvaluationResult }) {
  const animatedOverall = useCountUp(evaluation.overallScore, 900);

  return (
    <div className="relative rounded-lg border border-border bg-base-surface p-6">
      <CornerIndex rank="EV" suit="diamond" tone="ace" />
      <div className="flex flex-col items-center gap-1 border-b border-border pb-6 pt-2 text-center">
        <span className="font-mono text-[12px] uppercase tracking-wide text-ink-tertiary">
          Overall score
        </span>
        <span className="font-mono text-5xl font-semibold text-ink-primary">
          {animatedOverall.toFixed(1)}
          <span className="text-xl text-ink-tertiary">/10</span>
        </span>
      </div>
      <div className="grid gap-5 pt-6 sm:grid-cols-2">
        <ScoreBar label="Technical" score={evaluation.technicalScore} />
        <ScoreBar label="Problem-solving" score={evaluation.problemSolvingScore} />
        <ScoreBar label="Communication" score={evaluation.communicationScore} />
        <ScoreBar label="Confidence" score={evaluation.confidenceScore} />
      </div>
    </div>
  );
}
