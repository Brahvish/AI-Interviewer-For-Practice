import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Does this send anything to OpenAI, Gemini, or another cloud API?",
    answer:
      "No. InterviewAce only talks to Ollama on localhost. The model that runs the interview and writes the evaluation is Gemma 3, pulled and run on your own machine. There's no API key to configure because there's no external API in the loop.",
  },
  {
    question: "What do I need installed before I can use it?",
    answer:
      "Ollama, with the Gemma 3 model pulled (ollama pull gemma3), plus Node.js for the backend and frontend. The README covers each step, including how to confirm Ollama is reachable before you start a session.",
  },
  {
    question: "Where is my interview history stored?",
    answer:
      "In a single JSON file on disk, written by the backend. There's no database to set up and no account to create — deleting that file clears your history.",
  },
  {
    question: "Can the interviewer skip ahead or end early?",
    answer:
      "The model proposes when to follow up or move on, but the backend enforces hard limits: at most two follow-ups per question, and the session won't close until every configured main question has been asked.",
  },
  {
    question: "What happens if Ollama isn't running?",
    answer:
      "Starting a session will fail with a clear message telling you to run \"ollama serve\" and confirm the model is pulled. The app doesn't fall back to any cloud service.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-border/60 py-24">
      <div className="mx-auto w-full max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <p className="font-mono text-[12px] uppercase tracking-wide text-ace">Questions</p>
          <h2 className="mt-2 text-[1.85rem] font-semibold tracking-tight text-ink-primary">
            Before you set up a session.
          </h2>
        </motion.div>

        <div className="mt-10 max-w-2xl divide-y divide-border border-y border-border">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-[14px] font-medium text-ink-primary">{faq.question}</span>
                  <Plus
                    size={15}
                    className={cn(
                      "flex-shrink-0 text-ink-tertiary transition-transform duration-200",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 pr-8 text-[13px] leading-relaxed text-ink-secondary">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
