import type { QuestionCount } from "@/types/interview.types";
import { cn } from "@/lib/utils";

const counts: { value: QuestionCount; caption: string }[] = [
  { value: 5, caption: "~15 min" },
  { value: 10, caption: "~30 min" },
  { value: 15, caption: "~45 min" },
];

interface CountSelectorProps {
  value: QuestionCount | null;
  onChange: (count: QuestionCount) => void;
}

export function CountSelector({ value, onChange }: CountSelectorProps) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-3">
      {counts.map((count) => {
        const selected = value === count.value;
        return (
          <button
            key={count.value}
            type="button"
            onClick={() => onChange(count.value)}
            aria-pressed={selected}
            className={cn(
              "rounded-md border px-4 py-3 text-left transition-colors",
              selected
                ? "border-ace bg-ace/[0.07] text-ink-primary"
                : "border-border bg-base-surface text-ink-secondary hover:border-ink-tertiary"
            )}
          >
            <span className="font-mono text-[14px] font-semibold text-ink-primary">
              {count.value}
            </span>
            <span className="ml-1.5 text-[13px] text-ink-secondary">questions</span>
            <span className="mt-1 block text-[12px] text-ink-tertiary">{count.caption}</span>
          </button>
        );
      })}
    </div>
  );
}
