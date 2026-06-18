import fs from "fs";
import path from "path";
import { paths } from "../config/paths";
import { logger } from "../utils/logger";
import type { InterviewConfig } from "../types/interview.types";

/**
 * Loads the markdown files in /ai-prompts once at startup and exposes
 * helpers to assemble the final system prompt sent to Gemma 3 for a given
 * call. Keeping this as a dedicated module means the backend never builds
 * prompt text ad hoc inline in the interview logic — the framework files
 * are the single source of truth, exactly as the project spec requires.
 */

interface PromptFiles {
  interviewerSystemPrompt: string;
  technicalFramework: string;
  behavioralFramework: string;
  evaluationRubric: string;
}

let cache: PromptFiles | null = null;

function loadFile(fileName: string): string {
  const filePath = path.join(paths.aiPromptsDir, fileName);
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch (err) {
    logger.error(`Failed to load AI prompt file: ${fileName}`, {
      path: filePath,
      err: String(err),
    });
    throw new Error(
      `Missing AI prompt file "${fileName}" in /ai-prompts. The interviewer cannot run without it.`
    );
  }
}

export function loadPromptFiles(): PromptFiles {
  if (cache) return cache;
  cache = {
    interviewerSystemPrompt: loadFile("interviewer-system-prompt.md"),
    technicalFramework: loadFile("technical-question-framework.md"),
    behavioralFramework: loadFile("behavioral-question-framework.md"),
    evaluationRubric: loadFile("evaluation-rubric.md"),
  };
  logger.info("AI prompt framework files loaded", {
    dir: paths.aiPromptsDir,
  });
  return cache;
}

/** Builds the system prompt for a live interview turn (opening/followup/next_question/closing). */
export function buildInterviewSystemPrompt(config: InterviewConfig): string {
  const files = loadPromptFiles();

  const frameworkSections: string[] = [];
  if (config.interviewType === "Technical") {
    frameworkSections.push(files.technicalFramework);
  } else if (config.interviewType === "Behavioral") {
    frameworkSections.push(files.behavioralFramework);
  } else {
    frameworkSections.push(files.technicalFramework, files.behavioralFramework);
  }

  return [
    files.interviewerSystemPrompt,
    "\n---\n",
    ...frameworkSections,
  ].join("\n");
}

/** Builds the system prompt for the post-interview evaluation pass. */
export function buildEvaluationSystemPrompt(): string {
  const files = loadPromptFiles();
  return [files.evaluationRubric].join("\n");
}
