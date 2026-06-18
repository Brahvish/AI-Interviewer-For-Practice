import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { AnalyticsSummary } from "@/types/interview.types";

interface TrendChartProps {
  data: AnalyticsSummary["scoresOverTime"];
}

interface TooltipPayloadItem {
  value: number;
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayloadItem[] }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-border bg-base-surface-2 px-3 py-2 text-[12px] shadow-lift">
      <span className="font-mono font-semibold text-ink-primary">{payload[0].value.toFixed(1)}</span>
      <span className="ml-1 text-ink-tertiary">/10</span>
    </div>
  );
}

export function TrendChart({ data }: TrendChartProps) {
  const chartData = data.map((point, idx) => ({
    index: idx + 1,
    score: point.overallScore,
  }));

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 8, right: 12, bottom: 0, left: -16 }}>
          <XAxis
            dataKey="index"
            stroke="#5F6168"
            tick={{ fontSize: 11, fontFamily: "ui-monospace, monospace" }}
            tickLine={false}
            axisLine={{ stroke: "#26292F" }}
          />
          <YAxis
            domain={[0, 10]}
            stroke="#5F6168"
            tick={{ fontSize: 11, fontFamily: "ui-monospace, monospace" }}
            tickLine={false}
            axisLine={false}
            width={28}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#26292F" }} />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#C9A463"
            strokeWidth={2}
            dot={{ r: 3, fill: "#C9A463", strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
