import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";
import { useInterviewSession } from "@/hooks/useInterviewSession";
import { useSpeechToText } from "@/hooks/useSpeechToText";
import type { InterviewConfig } from "@/types/interview.types";

interface LocationState {
  config?: InterviewConfig;
}

export function InterviewSessionPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const config = (location.state as LocationState | null)?.config ?? null;

  const {
    status,
    messages,
    questionNumber,
    totalQuestions,
    elapsedSeconds,
    error,
    actionError,
    begin,
    answer,
    finish,
  } = useInterviewSession();

  const hasStarted = useRef(false);
  const [answerText, setAnswerText] = useState("");
  
  const { isRecording, toggleRecording, stopRecording } = useSpeechToText({
    onTranscriptChange: (text) => setAnswerText(text)
  });

  useEffect(() => {
    if (!config) {
      navigate("/setup", { replace: true });
      return;
    }
    if (!hasStarted.current) {
      hasStarted.current = true;
      begin(config);
    }
  }, [config, navigate, begin]);

  async function handleFinish() {
    const record = await finish();
    if (record) {
      navigate(`/feedback/${record.id}`, { state: { record }, replace: true });
    }
  }

  const handleAnswerSubmit = async () => {
    if (!answerText.trim()) return;
    if (isRecording) {
      stopRecording();
    }
    const success = await answer(answerText);
    if (success) {
      setAnswerText("");
    }
  };

  const isWrappingUp = status === "finished" || status === "completing";

  const currentQuestion = messages.slice().reverse().find((m) => m.role === "interviewer");
  const questionText = currentQuestion?.content || "Waiting for question...";

  // Format timer
  const m = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const s = String(elapsedSeconds % 60).padStart(2, "0");

  if (!config) return null;

  return (
    <>
      <BackgroundEffects />
      <PublicNavbar isInterview={true} />
      
      <main className="workspace">
        <div className="container">
          <div className="workspace-head">
            <div className="role-pill glass">
              <span className="dot"></span>
              {config.role} · {config.interviewType} Round
            </div>
            <div className="workspace-spacer"></div>
            <div className="timer glass">
              <span className="timer-icon">⏱</span>
              <span>{m}:{s}</span>
            </div>
          </div>

          <div className="workspace-grid">
            <div>
              <div className="question-card glass">
                <div className="ai-avatar">A</div>
                <div className="question-meta">
                  <span className="badge-mini">Question {questionNumber} of {totalQuestions || "-"}</span>
                  <span>· {config.interviewType}</span>
                  <span>· ~2 min answer</span>
                </div>
                <div className="question-text">
                  {status === "starting" ? "Starting your interview..." : questionText}
                </div>
                {error && <div className="text-danger mb-4">{error}</div>}
                {actionError && <div className="text-danger mb-4">{actionError}</div>}
                <div className="tip">
                  <span className="tip-icon">💡</span>
                  <span>Use the STAR framework — Situation, Task, Action, Result. Keep it under 2 minutes and end with a clear measurable outcome.</span>
                </div>
              </div>

              {!isWrappingUp ? (
                <div className="answer-card glass">
                  <div className="answer-label">
                    <span>Your answer</span>
                    <span className="word-count">
                      <span>{answerText.trim() ? answerText.trim().split(/\s+/).length : 0}</span> / 60 sec recommended
                    </span>
                  </div>
                  <textarea
                    className="answer-textarea"
                    placeholder="Start typing your answer here, or click the mic to speak. Don't worry about perfection — focus on structure and specificity."
                    value={answerText}
                    onChange={(e) => setAnswerText(e.target.value)}
                    disabled={status === "submitting"}
                  />
                  <div className="answer-toolbar">
                    <button 
                      className={`mic-btn glass ${isRecording ? "recording" : ""}`} 
                      title="Record voice answer" 
                      aria-label="Record"
                      onClick={() => toggleRecording(answerText)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/></svg>
                    </button>
                    <button className="btn btn-sm btn-secondary glass glass-btn" type="button" onClick={() => { setAnswerText(""); stopRecording(); }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                      Clear
                    </button>
                    <span className="workspace-spacer" style={{ flex: 1 }}></span>
                    <button className="btn btn-sm btn-secondary glass glass-btn" type="button" onClick={() => alert("Draft saved locally!")}>
                      Save draft
                    </button>
                    <button
                      className="btn btn-sm btn-primary glass-btn"
                      type="button"
                      onClick={() => {
                        if (!answerText.trim()) {
                          alert("Please type an answer before submitting.");
                          return;
                        }
                        handleAnswerSubmit();
                      }}
                      disabled={status === "submitting"}
                    >
                      {status === "submitting" ? "Submitting..." : "Submit answer"}
                      <span className="arrow">→</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="answer-card glass text-center">
                  <p className="mb-6">That's the end of the session. Ready to see how it went?</p>
                  <button onClick={handleFinish} disabled={status === "completing"} className="btn btn-primary glass-btn">
                    {status === "completing" ? "Generating evaluation..." : "View your evaluation"}
                    <span className="arrow">→</span>
                  </button>
                </div>
              )}
            </div>

            <div className="side-col">
              <div className="panel-card glass">
                <div className="panel-title">
                  <span className="pulse-dot"></span>
                  Live feedback
                </div>
                <div className="metric">
                  <div className="metric-head">
                    <span className="metric-name">Clarity</span>
                    <span className="metric-score">--</span>
                  </div>
                  <div className="metric-bar"><div className="metric-fill" style={{ width: "78%" }}></div></div>
                  <div className="metric-hint">Waiting for your first answer.</div>
                </div>
                <div className="metric">
                  <div className="metric-head">
                    <span className="metric-name">Structure</span>
                    <span className="metric-score">--</span>
                  </div>
                  <div className="metric-bar"><div className="metric-fill" style={{ width: "84%" }}></div></div>
                  <div className="metric-hint">Waiting for your first answer.</div>
                </div>
                <div className="metric">
                  <div className="metric-head">
                    <span className="metric-name">Substance</span>
                    <span className="metric-score">--</span>
                  </div>
                  <div className="metric-bar"><div className="metric-fill" style={{ width: "62%" }}></div></div>
                  <div className="metric-hint">Waiting for your first answer.</div>
                </div>
              </div>

              <div className="panel-card glass">
                <div className="panel-title">
                  <span>Session progress</span>
                </div>
                <div className="history-list">
                  {Array.from({ length: totalQuestions || 5 }).map((_, i) => {
                    const isDone = i < questionNumber - 1;
                    const isCurrent = i === questionNumber - 1;
                    return (
                      <div key={i} className={`history-item ${isDone ? "done" : ""} ${isCurrent ? "current" : ""}`}>
                        <span className="history-num">{isDone ? "✓" : i + 1}</span>
                        <span className="history-text">Question {i + 1}</span>
                        <span className="history-score">{isDone ? "--" : "—"}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="workspace-foot">
            <button className="btn btn-sm btn-secondary glass glass-btn" type="button" disabled>
              ← Previous
            </button>
            <div className="progress-dots">
              {Array.from({ length: totalQuestions || 5 }).map((_, i) => (
                <span key={i} className={`dot ${i < questionNumber - 1 ? "done" : ""} ${i === questionNumber - 1 ? "current" : ""}`}></span>
              ))}
            </div>
            <button className="btn btn-sm btn-primary glass-btn" type="button" onClick={() => answer("I don't know.")}>
              Skip question
              <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
