import { env } from "../config/env";
import { logger } from "../utils/logger";
import { ModelResponseError, OllamaUnavailableError } from "../utils/AppError";

export type OllamaChatRole = "system" | "user" | "assistant";

export interface OllamaChatMessage {
  role: OllamaChatRole;
  content: string;
}

interface OllamaChatApiResponse {
  message?: { role: string; content: string };
  done?: boolean;
}

/**
 * Calls the local Ollama `/api/chat` endpoint. Ollama must already be
 * running (`ollama serve`, or it's already running as a background
 * service after install) with the configured model pulled
 * (`ollama pull gemma3`).
 */
async function callOllamaChat(
  messages: OllamaChatMessage[],
  temperature: number,
  numPredict: number
): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), env.ollama.timeoutMs);

  try {
    const response = await fetch(`${env.ollama.baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        model: env.ollama.model,
        messages,
        stream: false,
        format: "json",
        options: {
          temperature,
          // Generous, explicit completion budget. Without this, a small
          // model-default num_predict can silently truncate a JSON
          // response mid-object (most likely while writing a longer
          // "message" field), which then fails to parse — that looks
          // identical to the model "not understanding" the format, but
          // it's actually just running out of room to finish the object.
          num_predict: numPredict,
        },
      }),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new OllamaUnavailableError(
        `Ollama responded with HTTP ${response.status}. ${text}`.trim()
      );
    }

    const data = (await response.json()) as OllamaChatApiResponse;
    const content = data.message?.content;
    if (!content) {
      throw new ModelResponseError("Empty response from model.");
    }
    return content;
  } catch (err) {
    if (err instanceof OllamaUnavailableError || err instanceof ModelResponseError) {
      throw err;
    }
    if (err instanceof Error && err.name === "AbortError") {
      throw new OllamaUnavailableError(
        `Request to Ollama timed out after ${env.ollama.timeoutMs}ms.`
      );
    }
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes("ECONNREFUSED") || message.includes("fetch failed")) {
      throw new OllamaUnavailableError(
        `Connection refused at ${env.ollama.baseUrl}. Is "ollama serve" running?`
      );
    }
    throw new OllamaUnavailableError(message);
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Pulls a JSON value out of raw model output as forgivingly as possible.
 * Local models, even with `format: "json"` set, occasionally wrap the
 * object in commentary or fences despite instructions not to. This tries,
 * in order: the raw text as-is; stripping a markdown code fence found
 * anywhere in the text; and finally slicing from the first `{` to the
 * last `}` to discard any leading/trailing prose around an otherwise
 * well-formed object.
 */
function extractJsonCandidates(raw: string): string[] {
  const trimmed = raw.trim();
  const candidates = [trimmed];

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenceMatch) {
    candidates.push(fenceMatch[1].trim());
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    candidates.push(trimmed.slice(firstBrace, lastBrace + 1));
  }

  return candidates;
}

function tryParseJson<T>(raw: string): T | null {
  for (const candidate of extractJsonCandidates(raw)) {
    try {
      return JSON.parse(candidate) as T;
    } catch {
      // try the next candidate
    }
  }
  return null;
}

const MAX_JSON_ATTEMPTS = 3;
const DEFAULT_NUM_PREDICT = 1536;

/**
 * Sends a chat request and parses the result as JSON of type T, retrying
 * with an increasingly explicit corrective instruction if parsing fails.
 */
export async function chatForJson<T>(
  messages: OllamaChatMessage[],
  temperature: number,
  numPredict: number = DEFAULT_NUM_PREDICT
): Promise<T> {
  let conversation = messages;
  let lastRaw = "";

  for (let attempt = 1; attempt <= MAX_JSON_ATTEMPTS; attempt++) {
    const raw = await callOllamaChat(conversation, temperature, numPredict);
    lastRaw = raw;
    const parsed = tryParseJson<T>(raw);
    if (parsed !== null) {
      return parsed;
    }

    logger.warn(`Model returned non-JSON output (attempt ${attempt}/${MAX_JSON_ATTEMPTS}).`, {
      preview: raw.slice(0, 200),
    });

    if (attempt < MAX_JSON_ATTEMPTS) {
      conversation = [
        ...conversation,
        { role: "assistant", content: raw },
        {
          role: "user",
          content:
            "That was not valid JSON. Respond again with ONLY the raw JSON object described in your instructions — no markdown fences, no commentary, nothing before or after the JSON. Keep the \"message\" field concise so the object fits comfortably.",
        },
      ];
    }
  }

  throw new ModelResponseError(
    `Model output could not be parsed as JSON after ${MAX_JSON_ATTEMPTS} attempts. Last output started with: ${lastRaw.slice(0, 120)}`
  );
}

/** Lightweight reachability check used by the health endpoint. */
export async function checkOllamaHealth(): Promise<{
  reachable: boolean;
  model: string;
  detail?: string;
}> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(`${env.ollama.baseUrl}/api/tags`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!response.ok) {
      return { reachable: false, model: env.ollama.model, detail: `HTTP ${response.status}` };
    }
    const data = (await response.json()) as { models?: Array<{ name: string }> };
    const hasModel = data.models?.some((m) => m.name.startsWith(env.ollama.model)) ?? false;
    return {
      reachable: true,
      model: env.ollama.model,
      detail: hasModel ? undefined : `Model "${env.ollama.model}" not found — run: ollama pull ${env.ollama.model}`,
    };
  } catch (err) {
    return {
      reachable: false,
      model: env.ollama.model,
      detail: err instanceof Error ? err.message : String(err),
    };
  }
}
