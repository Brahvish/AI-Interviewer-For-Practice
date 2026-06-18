import type { InterviewType } from "@/types/interview.types";
import { cn } from "@/lib/utils";

const types: { value: InterviewType; caption: string }[] = [
  { value: "Technical", caption: "Coding, systems, and role-specific depth" },
  { value: "Behavioral", caption: "Past experience, told as stories" },
  { value: "Mixed", caption: "Alternates between both, question by question" },
];

interface TypeSelectorProps {
  value: InterviewType | null;
  onChange: (type: InterviewType) => void;
}

export function TypeSelector({ value, onChange }: TypeSelectorProps) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-3">
      {types.map((type) => {
        const selected = value === type.value;
        return (
          <button
            key={type.value}
            type="button"
            onClick={() => onChange(type.value)}
            aria-pressed={selected}
            className={cn(
              "rounded-md border px-4 py-3 text-left transition-colors",
              selected
                ? "border-ace bg-ace/[0.07] text-ink-primary"
                : "border-border bg-base-surface text-ink-secondary hover:border-ink-tertiary"
            )}
          >
            <span className="block text-[13.5px] font-medium">{type.value}</span>
            <span className="mt-1 block text-[12px] leading-snug text-ink-tertiary">
              {type.caption}
            </span>
          </button>
        );
      })}
    </div>
  );
}
