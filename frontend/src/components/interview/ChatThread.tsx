import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { MessageBubble } from "./MessageBubble";
import { Spinner } from "@/components/ui/Spinner";
import type { ChatTurn } from "@/hooks/useInterviewSession";

interface ChatThreadProps {
  messages: ChatTurn[];
  thinking?: boolean;
}

export function ChatThread({ messages, thinking }: ChatThreadProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, thinking]);

  return (
    <div className="flex flex-col gap-5 py-6">
      <AnimatePresence initial={false}>
        {messages.map((turn) => (
          <MessageBubble key={turn.id} turn={turn} />
        ))}
      </AnimatePresence>
      {thinking && (
        <div className="flex justify-start">
          <Spinner size={14} label="Ace is thinking…" />
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
