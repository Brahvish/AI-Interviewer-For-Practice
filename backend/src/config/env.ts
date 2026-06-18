import dotenv from "dotenv";

dotenv.config();

function requireNumber(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const env = {
  port: requireNumber(process.env.PORT, 4000),
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
  ollama: {
    baseUrl: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
    model: process.env.OLLAMA_MODEL ?? "gemma3",
    timeoutMs: requireNumber(process.env.OLLAMA_TIMEOUT_MS, 120_000),
    temperature: requireNumber(process.env.OLLAMA_TEMPERATURE, 0.6),
    evalTemperature: requireNumber(process.env.OLLAMA_EVAL_TEMPERATURE, 0.3),
  },
};
