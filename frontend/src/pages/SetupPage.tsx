import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { Footer } from "@/components/layout/Footer";
import { RoleSelector } from "@/components/setup/RoleSelector";
import { ExperienceSelector } from "@/components/setup/ExperienceSelector";
import { TypeSelector } from "@/components/setup/TypeSelector";
import { CountSelector } from "@/components/setup/CountSelector";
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

  const isReady = role && experience && interviewType && questionCount;

  function handleBegin() {
    if (!isReady) return;
    const fullConfig: InterviewConfig = { role, experience, interviewType, questionCount };
    navigate("/interview", { state: { config: fullConfig } });
  }

  return (
    <>
      <BackgroundEffects />
      <PublicNavbar />
      
      <main className="narrow">
        <div className="container" style={{ maxWidth: "800px" }}>
          
          <div className="page-hero" style={{ paddingBottom: "40px" }}>
            <div className="badge glass reveal in">
              <span className="badge-dot"></span>
              Setup
            </div>
            <h1 className="reveal in" style={{ marginTop: "24px" }}>
              Configure your <span className="serif">session</span>.
            </h1>
            <p className="reveal in">Four quick choices, then Ace takes it from there.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="workspace-grid"
            style={{ display: "flex", flexDirection: "column", gap: "32px" }}
          >
            {/* Section 1: Role */}
            <div className="panel-card glass">
              <div className="panel-title">
                <span className="pulse-dot"></span>
                1. Role
              </div>
              <RoleSelector value={role} onChange={setRole} />
            </div>

            {/* Section 2: Experience */}
            <div className="panel-card glass">
              <div className="panel-title">
                <span className="pulse-dot" style={{ animationDelay: "0.5s" }}></span>
                2. Experience level
              </div>
              <ExperienceSelector value={experience} onChange={setExperience} />
            </div>

            {/* Section 3: Format */}
            <div className="panel-card glass">
              <div className="panel-title">
                <span className="pulse-dot" style={{ animationDelay: "1s" }}></span>
                3. Interview format
              </div>
              <TypeSelector value={interviewType} onChange={setInterviewType} />
            </div>

            {/* Section 4: Count */}
            <div className="panel-card glass">
              <div className="panel-title">
                <span className="pulse-dot" style={{ animationDelay: "1.5s" }}></span>
                4. Question count
              </div>
              <CountSelector value={questionCount} onChange={setQuestionCount} />
            </div>

            {/* CTA */}
            <div className="text-center" style={{ marginTop: "20px", marginBottom: "60px" }}>
              <button 
                className={`btn btn-primary glass-btn ${!isReady ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={handleBegin}
                disabled={!isReady}
                style={{ padding: "18px 36px", fontSize: "16px" }}
              >
                Start practicing
                <span className="arrow">→</span>
              </button>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
