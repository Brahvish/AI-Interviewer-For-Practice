import { ArrowRight, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CornerIndex } from "@/components/ui/CornerIndex";
import type { InterviewConfig } from "@/types/interview.types";

interface SetupSummaryProps {
  config: Partial<InterviewConfig>;
  loading: boolean;
  error: string | null;
  onBegin: () => void;
}

const fieldLabels: Array<{ key: keyof InterviewConfig; label: string }> = [
  { key: "role", label: "Role" },
  { key: "experience", label: "Experience" },
  { key: "interviewType", label: "Format" },
  { key: "questionCount", label: "Questions" },
];

export function SetupSummary({ config, loading, error, onBegin }: SetupSummaryProps) {
  const isComplete = fieldLabels.every(({ key }) => config[key] !== undefined && config[key] !== null);

  return (
    <div className="relative rounded-lg border border-border bg-base-surface p-5">
      <CornerIndex rank="A" suit="spade" tone="ace" />
      <div className="pl-9">
        <h3 className="text-[13px] font-semibold uppercase tracking-wide text-ink-tertiary">
          Session summary
        </h3>
        <dl className="mt-3 grid grid-cols-2 gap-y-2.5 text-[13px]">
          {fieldLabels.map(({ key, label }) => (
            <div key={key} className="contents">
              <dt className="text-ink-tertiary">{label}</dt>
              <dd className="text-right font-medium text-ink-primary">
                {config[key] !== undefined && config[key] !== null ? String(config[key]) : "—"}
              </dd>
            </div>
          ))}
        </dl>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-md border border-terracotta/30 bg-terracotta-bg px-3 py-2.5 text-[12.5px] text-terracotta">
            <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Button
          onClick={onBegin}
          disabled={!isComplete}
          loading={loading}
          size="xl"
          className="mt-5 w-full"
        >
          {loading ? "Starting session" : "Begin interview"}
          {!loading && <ArrowRight size={15} />}
        </Button>
      </div>
    </div>
  );
}
