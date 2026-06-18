import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { PageContainer } from "@/components/layout/PageContainer";
import { RoleSelector } from "@/components/setup/RoleSelector";
import { ExperienceSelector } from "@/components/setup/ExperienceSelector";
import { TypeSelector } from "@/components/setup/TypeSelector";
import { CountSelector } from "@/components/setup/CountSelector";
import { SetupSummary } from "@/components/setup/SetupSummary";
import type {
  ExperienceLevel,
  InterviewConfig,
  InterviewType,
  QuestionCount,
  Role,
} from "@/types/interview.types";

export function SetupPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role | null>(null);
  const [experience, setExperience] = useState<ExperienceLevel | null>(null);
  const [interviewType, setInterviewType] = useState<InterviewType | null>(null);
  const [questionCount, setQuestionCount] = useState<QuestionCount | null>(null);

  const config: Partial<InterviewConfig> = {
    role: role ?? undefined,
    experience: experience ?? undefined,
    interviewType: interviewType ?? undefined,
    questionCount: questionCount ?? undefined,
  };

  function handleBegin() {
    if (!role || !experience || !interviewType || !questionCount) return;
    const fullConfig: InterviewConfig = { role, experience, interviewType, questionCount };
    navigate("/interview", { state: { config: fullConfig } });
  }

  return (
    <div className="min-h-screen">
      <AppNavbar />
      <PageContainer className="py-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="text-[1.8rem] font-semibold tracking-tight text-ink-primary">
            Set up your session
          </h1>
          <p className="mt-1.5 text-[14px] text-ink-secondary">
            Four choices, then Ace takes it from there.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="space-y-9">
            <section>
              <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-ink-tertiary">
                Role
              </h2>
              <RoleSelector value={role} onChange={setRole} />
            </section>

            <section>
              <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-ink-tertiary">
                Experience level
              </h2>
              <ExperienceSelector value={experience} onChange={setExperience} />
            </section>

            <section>
              <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-ink-tertiary">
                Interview format
              </h2>
              <TypeSelector value={interviewType} onChange={setInterviewType} />
            </section>

            <section>
              <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-ink-tertiary">
                Question count
              </h2>
              <CountSelector value={questionCount} onChange={setQuestionCount} />
            </section>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <SetupSummary config={config} loading={false} error={null} onBegin={handleBegin} />
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
