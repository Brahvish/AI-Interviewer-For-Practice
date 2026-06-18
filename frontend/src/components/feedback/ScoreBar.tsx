import { cn } from "@/lib/utils";

interface ScoreBarProps {
  label: string;
  score: number;
  className?: string;
}

function toneForScore(score: number): string {
  if (score >= 7.5) return "bg-sage";
  if (score >= 5) return "bg-ace";
  return "bg-terracotta";
}

export function ScoreBar({ label, score, className }: ScoreBarProps) {
  const pct = Math.max(0, Math.min(100, (score / 10) * 100));
  return (
    <div className={cn("", className)}>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[13px] text-ink-secondary">{label}</span>
        <span className="font-mono text-[13px] font-semibold text-ink-primary">
          {score.toFixed(1)}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-base-surface-2">
        <div
          className={cn("h-full rounded-full transition-all duration-700 ease-out", toneForScore(score))}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
