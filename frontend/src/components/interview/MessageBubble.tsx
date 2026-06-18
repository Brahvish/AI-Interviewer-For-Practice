import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import type { ChatTurn } from "@/hooks/useInterviewSession";

export function MessageBubble({ turn }: { turn: ChatTurn }) {
  const isInterviewer = turn.role === "interviewer";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn("flex", isInterviewer ? "justify-start" : "justify-end")}
    >
      <div className={cn("max-w-[80%]", isInterviewer ? "items-start" : "items-end")}>
        <div className="mb-1 flex items-center gap-2 px-0.5">
          <span className="font-mono text-[10px] uppercase tracking-wide text-ink-tertiary">
            {isInterviewer ? "Ace" : "You"}
          </span>
          {turn.isFollowUp && <Badge tone="steel">Follow-up</Badge>}
          {isInterviewer && turn.difficulty && <Badge tone="neutral">{turn.difficulty}</Badge>}
        </div>
        <div
          className={cn(
            "rounded-md px-4 py-3 text-[14px] leading-relaxed",
            isInterviewer
              ? "bg-base-surface-2 text-ink-primary"
              : "border border-border bg-base-surface text-ink-primary"
          )}
        >
          {turn.content}
        </div>
      </div>
    </motion.div>
  );
}
