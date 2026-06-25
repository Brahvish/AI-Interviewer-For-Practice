import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { BookOpen, Check, History, ListChecks, Plus, Target, TrendingUp, TriangleAlert } from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { ScoreSummary } from "@/components/feedback/ScoreSummary";
import { InsightList } from "@/components/feedback/InsightList";
import { MessageBubble } from "@/components/interview/MessageBubble";
import { Spinner } from "@/components/ui/Spinner";
import { getHistoryRecord } from "@/services/historyApi";
import { ApiError } from "@/lib/api";
import type { InterviewRecord } from "@/types/interview.types";

interface LocationState {
  record?: InterviewRecord;
}

export function FeedbackPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const stateRecord = (location.state as LocationState | null)?.record;

  const [record, setRecord] = useState<InterviewRecord | null>(stateRecord ?? null);
  const [loading, setLoading] = useState(!stateRecord);
  const [error, setError] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    if (stateRecord || !id) return;
    setLoading(true);
    getHistoryRecord(id)
      .then(setRecord)
      .catch((err: unknown) => {
        setError(err instanceof ApiError ? err.message : "Couldn't load that interview record.");
      })
      .finally(() => setLoading(false));
  }, [id, stateRecord]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size={20} label="Loading evaluation…" />
      </div>
    );
  }

  if (error || !record) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <BackgroundEffects />
        <TriangleAlert size={20} className="text-terracotta" />
        <p className="text-[14px] text-ink-secondary">{error ?? "That interview record doesn't exist."}</p>
        <button className="btn btn-sm btn-secondary glass glass-btn" onClick={() => navigate("/history")}>
          Back to history
        </button>
      </div>
    );
  }

  const { evaluation } = record;

  return (
    <div className="min-h-screen">
      <BackgroundEffects />
      <PublicNavbar />
      <main className="narrow">
        <div className="container" style={{ maxWidth: "1000px" }}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="page-hero" style={{ padding: "0 0 40px", textAlign: "left" }}>
            <div className="badge glass reveal in" style={{ marginBottom: "16px" }}>
              <span className="badge-dot"></span>
              Evaluation
            </div>
            <h1 className="reveal in" style={{ fontSize: "clamp(32px, 4vw, 48px)", marginBottom: "8px" }}>
              Session <span className="serif">Results</span>.
            </h1>
            <p className="reveal in">
              {record.config.role} · {record.config.experience} · {record.config.interviewType}
            </p>
          </div>
          <div className="flex gap-2.5 pb-10">
            <Link to="/history">
              <button className="btn btn-sm btn-secondary glass glass-btn" style={{ padding: "10px 16px" }}>
                <History size={14} /> History
              </button>
            </Link>
            <Link to="/setup">
              <button className="btn btn-sm btn-primary glass-btn" style={{ padding: "10px 16px" }}>
                <Plus size={14} /> New interview
              </button>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[340px_1fr]">
          <ScoreSummary evaluation={evaluation} />

          <div className="space-y-5">
            <div className="rounded-lg glass p-5">
              <h3 className="text-[13.5px] font-semibold text-ink-primary">Summary</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-secondary">
                {evaluation.summary}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InsightList title="Strengths" icon={Check} items={evaluation.strengths} tone="sage" />
              <InsightList title="Weaknesses" icon={TriangleAlert} items={evaluation.weaknesses} tone="terracotta" />
              <InsightList title="Missed concepts" icon={Target} items={evaluation.missedConcepts} tone="terracotta" />
              <InsightList title="Improve next time" icon={TrendingUp} items={evaluation.improvementSuggestions} tone="steel" />
              <InsightList title="Learning resources" icon={BookOpen} items={evaluation.learningResources} tone="ace" />
              <InsightList title="Recommended topics" icon={ListChecks} items={evaluation.recommendedTopics} tone="ace" />
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button
            onClick={() => setShowTranscript((v) => !v)}
            className="text-[13px] font-medium text-ink-secondary hover:text-ink-primary"
          >
            {showTranscript ? "Hide" : "Show"} full transcript
          </button>
          {showTranscript && (
            <div className="mt-4 rounded-lg glass p-5">
              <div className="flex flex-col gap-4">
                {record.transcript.map((turn, idx) => (
                  <MessageBubble
                    key={idx}
                    turn={{
                      id: String(idx),
                      role: turn.role,
                      content: turn.content,
                      topic: turn.topic,
                      difficulty: turn.difficulty,
                      isFollowUp: turn.isFollowUp,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
