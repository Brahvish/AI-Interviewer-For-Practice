import { cn } from "@/lib/utils";

type Suit = "spade" | "heart" | "diamond" | "club";

interface CornerIndexProps {
  rank: string;
  suit?: Suit;
  className?: string;
  tone?: "ace" | "muted";
  position?: "top-left" | "top-right";
}

const suitGlyph: Record<Suit, string> = {
  spade: "♠",
  heart: "♥",
  diamond: "♦",
  club: "♣",
};

const positionClasses: Record<NonNullable<CornerIndexProps["position"]>, string> = {
  "top-left": "top-3 left-3.5 items-start",
  "top-right": "top-3 right-3.5 items-end",
};

/**
 * The page's signature element: a small rank + suit index, set in the
 * corner the way a playing card prints its identity twice — once big in
 * the middle, once small in the corner for when you're holding a fan of
 * cards. Used on step markers, score badges, and feature cards to tie
 * "InterviewAce" back to its own name without resorting to a literal
 * playing-card illustration.
 */
export function CornerIndex({
  rank,
  suit = "spade",
  className,
  tone = "muted",
  position = "top-left",
}: CornerIndexProps) {
  return (
    <div
      className={cn(
        "absolute flex flex-col leading-none font-mono select-none",
        positionClasses[position],
        tone === "ace" ? "text-ace" : "text-ace-muted/80",
        className
      )}
      aria-hidden="true"
    >
      <span className="text-[11px] font-semibold tracking-tight">{rank}</span>
      <span className="text-[10px] mt-0.5">{suitGlyph[suit]}</span>
    </div>
  );
}
