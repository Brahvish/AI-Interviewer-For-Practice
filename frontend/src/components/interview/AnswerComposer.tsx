import { useRef, useState, type KeyboardEvent } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";

const MAX_LENGTH = 8000;

interface AnswerComposerProps {
  disabled: boolean;
  submitting: boolean;
  onSubmit: (text: string) => Promise<boolean>;
}

export function AnswerComposer({ disabled, submitting, onSubmit }: AnswerComposerProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  async function handleSubmit() {
    const trimmed = value.trim();
    if (!trimmed || disabled || submitting) return;
    const succeeded = await onSubmit(trimmed);
    // Only clear what they typed once we know it actually went through —
    // on failure, leave it in place so retrying is just hitting send again.
    if (succeeded) {
      setValue("");
      requestAnimationFrame(() => {
        if (textareaRef.current) textareaRef.current.style.height = "auto";
      });
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  function autoResize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }

  return (
    <div className="border-t border-border/60 bg-base py-4">
      <div className="mx-auto flex w-full max-w-3xl items-end gap-3 px-6">
        <div className="flex-1 rounded-md border border-border bg-base-surface focus-within:border-ink-tertiary">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => {
              setValue(e.target.value.slice(0, MAX_LENGTH));
              autoResize();
            }}
            onKeyDown={handleKeyDown}
            disabled={disabled || submitting}
            placeholder="Type your answer… (Enter to send, Shift+Enter for a new line)"
            rows={1}
            className="w-full resize-none bg-transparent px-4 py-3 text-[14px] text-ink-primary placeholder:text-ink-tertiary outline-none disabled:opacity-50"
          />
        </div>
        <Button
          onClick={handleSubmit}
          disabled={disabled || submitting || !value.trim()}
          loading={submitting}
          size="lg"
          className="h-11 w-11 flex-shrink-0 px-0"
          aria-label="Send answer"
        >
          {!submitting && <SendHorizontal size={15} />}
        </Button>
      </div>
    </div>
  );
}
