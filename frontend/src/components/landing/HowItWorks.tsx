import { motion } from "framer-motion";

const steps = [
  {
    rank: "01",
    title: "Configure your session",
    description:
      "Pick a role, an experience level, a technical/behavioral/mixed format, and a question count from five to fifteen.",
  },
  {
    rank: "02",
    title: "Answer, live",
    description:
      "Ace asks one question at a time and decides in real time whether to follow up or move on, based on what you actually say.",
  },
  {
    rank: "03",
    title: "Get evaluated",
    description:
      "When the session ends, your full transcript is scored against a written rubric across five dimensions — not a vibe-based summary.",
  },
  {
    rank: "04",
    title: "Review and track",
    description:
      "Every completed session lands in your local history. The analytics view shows your trend across attempts, not just the latest one.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border/60 py-24">
      <div className="mx-auto w-full max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <p className="font-mono text-[12px] uppercase tracking-wide text-ace">The loop</p>
          <h2 className="mt-2 text-[1.85rem] font-semibold tracking-tight text-ink-primary">
            Four steps, start to finish.
          </h2>
        </motion.div>

        <div className="mt-12 max-w-2xl">
          {steps.map((step, idx) => (
            <motion.div
              key={step.rank}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex gap-5"
            >
              <div className="flex flex-col items-center">
                <span className="font-mono text-[13px] font-semibold text-ace">{step.rank}</span>
                {idx < steps.length - 1 && <span className="mt-1.5 w-px flex-1 bg-border" />}
              </div>
              <div className={idx < steps.length - 1 ? "pb-9" : ""}>
                <h3 className="text-[15px] font-semibold text-ink-primary">{step.title}</h3>
                <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-ink-secondary">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
