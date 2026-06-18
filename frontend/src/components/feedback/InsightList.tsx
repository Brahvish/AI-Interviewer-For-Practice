import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface InsightListProps {
  title: string;
  icon: LucideIcon;
  items: string[];
  tone?: "sage" | "terracotta" | "steel" | "ace";
}

const toneClasses: Record<NonNullable<InsightListProps["tone"]>, string> = {
  sage: "text-sage",
  terracotta: "text-terracotta",
  steel: "text-steel",
  ace: "text-ace",
};

export function InsightList({ title, icon: Icon, items, tone = "steel" }: InsightListProps) {
  if (items.length === 0) return null;

  return (
    <div className="rounded-lg border border-border bg-base-surface p-5">
      <div className="flex items-center gap-2">
        <Icon size={15} className={toneClasses[tone]} />
        <h3 className="text-[13.5px] font-semibold text-ink-primary">{title}</h3>
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-secondary">
            <span className={cn("mt-1.5 h-1 w-1 flex-shrink-0 rounded-full", toneClasses[tone].replace("text-", "bg-"))} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
