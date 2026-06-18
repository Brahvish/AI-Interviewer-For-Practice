import { motion } from "framer-motion";
import { Database, GitBranch, Lock, ScrollText, ShieldOff, Sliders } from "lucide-react";
import { CornerIndex } from "@/components/ui/CornerIndex";

const features = [
  {
    code: "RL",
    suit: "spade" as const,
    icon: Sliders,
    title: "Calibrated to your level",
    description:
      "Choose a role, an experience level, and a question count. The opening difficulty and the framework Ace draws from both follow directly from that.",
  },
  {
    code: "FU",
    suit: "club" as const,
    icon: GitBranch,
    title: "Follow-ups, not a script",
    description:
      "Vague answers get probed, strong answers get extended. Ace tracks difficulty per question instead of reading down a fixed list.",
  },
  {
    code: "EV",
    suit: "diamond" as const,
    icon: ScrollText,
    title: "Five-axis evaluation",
    description:
      "Technical depth, communication, problem-solving, and confidence, each scored against a written rubric — plus an overall weighted by interview type.",
  },
  {
    code: "HX",
    suit: "heart" as const,
    icon: Database,
    title: "Full transcript, kept locally",
    description:
      "Every session — questions, answers, and the resulting evaluation — is saved to a local file you can search, revisit, or delete.",
  },
  {
    code: "LO",
    suit: "spade" as const,
    icon: Lock,
    title: "Your machine, your model",
    description:
      "InterviewAce talks to Ollama on localhost, running Gemma 3. There's no API key, no usage limit, and no network call once it's set up.",
  },
  {
    code: "PR",
    suit: "club" as const,
    icon: ShieldOff,
    title: "No accounts, no tracking",
    description:
      "There's nothing to sign up for. Open the app, set up a session, and start — your data stays in one JSON file you control.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-b border-border/60 py-24">
      <div className="mx-auto w-full max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <p className="font-mono text-[12px] uppercase tracking-wide text-ace">What it does</p>
          <h2 className="mt-2 text-[1.85rem] font-semibold tracking-tight text-ink-primary">
            A real interview loop, run by a model you host yourself.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.code}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.07 }}
              className="relative rounded-lg border border-border bg-base-surface p-5 transition-colors hover:border-ink-tertiary"
            >
              <CornerIndex rank={feature.code} suit={feature.suit} position="top-right" />
              <feature.icon size={18} className="mb-4 mt-1 text-ink-secondary" />
              <h3 className="text-[14px] font-semibold text-ink-primary">{feature.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-secondary">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
