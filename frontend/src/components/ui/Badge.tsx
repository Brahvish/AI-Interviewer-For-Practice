import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "ace" | "sage" | "terracotta" | "steel";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

const toneClasses: Record<Tone, string> = {
  neutral: "bg-base-surface-2 text-ink-secondary border-border",
  ace: "bg-ace/10 text-ace border-ace/30",
  sage: "bg-sage-bg text-sage border-sage/30",
  terracotta: "bg-terracotta-bg text-terracotta border-terracotta/30",
  steel: "bg-steel-bg text-steel border-steel/30",
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-[11px] font-mono font-medium uppercase tracking-wide",
        toneClasses[tone],
        className
      )}
      {...props}
    />
  );
}
