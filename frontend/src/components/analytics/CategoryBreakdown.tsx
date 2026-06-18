import type { AnalyticsSummary } from "@/types/interview.types";

interface CategoryBreakdownProps {
  data: AnalyticsSummary["roleBreakdown"];
}

export function CategoryBreakdown({ data }: CategoryBreakdownProps) {
  if (data.length === 0) return null;
  const maxScore = 10;

  return (
    <div className="space-y-4">
      {data.map((row) => (
        <div key={row.role}>
          <div className="mb-1.5 flex items-baseline justify-between">
            <span className="text-[13px] text-ink-secondary">{row.role}</span>
            <span className="font-mono text-[12px] text-ink-tertiary">
              {row.count} {row.count === 1 ? "session" : "sessions"} ·{" "}
              <span className="text-ink-primary">{row.averageScore.toFixed(1)}</span>
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-base-surface-2">
            <div
              className="h-full rounded-full bg-steel transition-all duration-700 ease-out"
              style={{ width: `${(row.averageScore / maxScore) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
