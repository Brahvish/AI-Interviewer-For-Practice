import type { LucideIcon } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";

interface StatTileProps {
  label: string;
  value: number;
  icon: LucideIcon;
  decimals?: number;
  suffix?: string;
}

export function StatTile({ label, value, icon: Icon, decimals = 0, suffix }: StatTileProps) {
  const animated = useCountUp(value);

  return (
    <div className="rounded-lg border border-border bg-base-surface p-5">
      <div className="flex items-center justify-between">
        <span className="text-[12.5px] text-ink-tertiary">{label}</span>
        <Icon size={14} className="text-ink-tertiary" />
      </div>
      <p className="mt-2 font-mono text-[26px] font-semibold text-ink-primary">
        {animated.toFixed(decimals)}
        {suffix && <span className="ml-1 text-[14px] text-ink-tertiary">{suffix}</span>}
      </p>
    </div>
  );
}
