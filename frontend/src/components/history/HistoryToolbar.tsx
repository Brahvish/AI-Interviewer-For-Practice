import { Search } from "lucide-react";

interface HistoryToolbarProps {
  query: string;
  onQueryChange: (q: string) => void;
  resultCount: number;
}

export function HistoryToolbar({ query, onQueryChange, resultCount }: HistoryToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="relative flex-1 max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-tertiary" />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by role, type, or topic…"
          className="h-9 w-full rounded border border-border bg-base-surface-2 pl-8 pr-3 text-[13.5px] text-ink-primary placeholder:text-ink-tertiary outline-none transition-colors focus:border-ink-tertiary"
        />
      </div>
      <span className="font-mono text-[12px] text-ink-tertiary whitespace-nowrap">
        {resultCount} {resultCount === 1 ? "session" : "sessions"}
      </span>
    </div>
  );
}
