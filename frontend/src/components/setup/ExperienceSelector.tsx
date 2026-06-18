import type { ExperienceLevel } from "@/types/interview.types";
import { cn } from "@/lib/utils";

const levels: { value: ExperienceLevel; caption: string }[] = [
  { value: "Beginner", caption: "New to interviews, or new to this role" },
  { value: "Intermediate", caption: "Some real experience under your belt" },
  { value: "Advanced", caption: "Several years deep in this role" },
];

interface ExperienceSelectorProps {
  value: ExperienceLevel | null;
  onChange: (level: ExperienceLevel) => void;
}

export function ExperienceSelector({ value, onChange }: ExperienceSelectorProps) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-3">
      {levels.map((level) => {
        const selected = value === level.value;
        return (
          <button
            key={level.value}
            type="button"
            onClick={() => onChange(level.value)}
            aria-pressed={selected}
            className={cn(
              "rounded-md border px-4 py-3 text-left transition-colors",
              selected
                ? "border-ace bg-ace/[0.07] text-ink-primary"
                : "border-border bg-base-surface text-ink-secondary hover:border-ink-tertiary"
            )}
          >
            <span className="block text-[13.5px] font-medium">{level.value}</span>
            <span className="mt-1 block text-[12px] leading-snug text-ink-tertiary">
              {level.caption}
            </span>
          </button>
        );
      })}
    </div>
  );
}
