import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { SessionHeader } from "@/components/interview/SessionHeader";
import { ChatThread } from "@/components/interview/ChatThread";
import { AnswerComposer } from "@/components/interview/AnswerComposer";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { useInterviewSession } from "@/hooks/useInterviewSession";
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

  if (!config) return null;

  if (status === "starting" || status === "idle") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size={20} label="Starting your interview…" />
      </div>
    );
  }

  if (status === "fatal_error") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <AlertCircle size={22} className="text-terracotta" />
        <p className="max-w-sm text-[14px] text-ink-secondary">{error}</p>
        <Button variant="secondary" onClick={() => navigate("/setup")}>
          Back to setup
        </Button>
      </div>
    );
  }

  const isWrappingUp = status === "finished" || status === "completing";

  return (
    <div className="flex min-h-screen flex-col">
      <SessionHeader
        config={config}
        questionNumber={questionNumber}
        totalQuestions={totalQuestions}
        elapsedSeconds={elapsedSeconds}
      />

      <div className="mx-auto w-full max-w-3xl flex-1 px-6">
        <ChatThread messages={messages} thinking={status === "submitting"} />

        {isWrappingUp && (
          <div className="mb-6 flex flex-col items-center gap-3 rounded-lg border border-sage/30 bg-sage-bg px-5 py-6 text-center">
            <CheckCircle2 size={20} className="text-sage" />
            <p className="text-[14px] text-ink-primary">
              That's the end of the session. Ready to see how it went?
            </p>
            <Button onClick={handleFinish} loading={status === "completing"} size="lg">
              {status === "completing" ? "Generating evaluation" : "View your evaluation"}
            </Button>
          </div>
        )}

        {actionError && (
          <div className="mb-6 flex items-start gap-2 rounded-md border border-terracotta/30 bg-terracotta-bg px-4 py-3 text-[13px] text-terracotta">
            <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
            <span>{actionError}</span>
          </div>
        )}
      </div>

      {!isWrappingUp && (
        <AnswerComposer disabled={false} submitting={status === "submitting"} onSubmit={answer} />
      )}
    </div>
  );
}
