import { createApp } from "./app";
import { env } from "./config/env";
import { paths } from "./config/paths";
import { ensureFileExists } from "./utils/jsonFile";
import { loadPromptFiles } from "./services/promptLoader.service";
import { checkOllamaHealth } from "./services/ollama.service";
import { logger } from "./utils/logger";

async function main(): Promise<void> {
  ensureFileExists(paths.interviewsFile, []);

  try {
    loadPromptFiles();
  } catch (err) {
    logger.error(
      "Could not start: AI prompt framework files are missing or unreadable.",
      { err: err instanceof Error ? err.message : String(err) }
    );
    process.exit(1);
  }

  const app = createApp();

  app.listen(env.port, () => {
    logger.info(`InterviewAce backend listening on http://localhost:${env.port}`);
    logger.info(`Allowing requests from ${env.clientOrigin}`);
    logger.info(`AI prompts loaded from ${paths.aiPromptsDir}`);
  });

  const health = await checkOllamaHealth();
  if (!health.reachable) {
    logger.warn(
      `Ollama is not reachable at startup (${health.detail ?? "unknown reason"}). ` +
        "Start it with \"ollama serve\" and make sure the model is pulled before starting an interview."
    );
  } else if (health.detail) {
    logger.warn(health.detail);
  } else {
    logger.info(`Ollama is reachable and model "${health.model}" is ready.`);
  }
}

main().catch((err) => {
  logger.error("Fatal error during startup", {
    err: err instanceof Error ? err.message : String(err),
  });
  process.exit(1);
});
