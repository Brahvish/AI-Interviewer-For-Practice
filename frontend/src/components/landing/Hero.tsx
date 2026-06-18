import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CornerIndex } from "@/components/ui/CornerIndex";
import { Badge } from "@/components/ui/Badge";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="mx-auto grid w-full max-w-5xl gap-14 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-base-surface px-3 py-1 text-[12px] text-ink-secondary">
            <Lock size={11} />
            <span>Runs fully offline, on your machine</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-[2.6rem] font-semibold leading-[1.08] tracking-tightest text-ink-primary sm:text-5xl"
          >
            Interview practice
            <br />
            that doesn&apos;t phone home.
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-secondary">
            InterviewAce runs a full mock interview — questions, adaptive follow-ups, and a
            structured five-axis evaluation — powered by a local Gemma 3 model through Ollama.
            Nothing about your session ever leaves your laptop.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/setup">
              <Button size="xl" className="group">
                Start practicing
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button size="lg" variant="secondary">
                How it works
              </Button>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative rounded-lg border border-border bg-base-surface p-5 shadow-card">
            <CornerIndex rank="04/10" suit="spade" tone="ace" />
            <div className="flex items-center justify-between pl-12">
              <span className="font-mono text-[11px] uppercase tracking-wide text-ink-tertiary">
                Technical · Intermediate
              </span>
              <Badge tone="ace">Live</Badge>
            </div>

            <div className="mt-5 space-y-3 pl-1">
              <div className="rounded-md bg-base-surface-2 px-3.5 py-3 text-[13px] leading-relaxed text-ink-primary">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-wide text-ace">Ace</span>
                Walk me through how you&apos;d track down a memory leak in a long-running Node
                service.
              </div>
              <div className="rounded-md border border-border px-3.5 py-3 text-[13px] leading-relaxed text-ink-secondary">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-wide text-ink-tertiary">
                  You
                </span>
                I&apos;d start by capturing heap snapshots over time and diffing retained
                objects between them&hellip;
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-4 pl-1">
              <span className="font-mono text-[10px] uppercase tracking-wide text-ink-tertiary">
                Example evaluation
              </span>
              <div className="flex gap-3 font-mono text-[12px] text-ink-secondary">
                <span>
                  Tech <span className="text-ink-primary">7.5</span>
                </span>
                <span>
                  Solve <span className="text-ink-primary">8.0</span>
                </span>
              </div>
            </div>
          </div>

          <div
            className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-lg border border-border/60"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
