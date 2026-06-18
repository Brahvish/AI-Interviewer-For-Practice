import path from "path";

/**
 * Centralized filesystem paths.
 *
 * These are resolved relative to `process.cwd()` rather than `__dirname`
 * on purpose: both `npm run dev` (tsx, running source from `backend/`) and
 * `npm start` (node, running compiled output from `backend/`) are expected
 * to be launched with the working directory set to `backend/`. That keeps
 * path resolution identical in both dev and prod instead of depending on
 * whether the running file lives under `src/` or `dist/`.
 *
 * The `ai-prompts` folder lives at the project root (one level above
 * `backend/`) so it can be reviewed and edited independently of the
 * backend codebase.
 */
export const paths = {
  backendRoot: process.cwd(),
  projectRoot: path.resolve(process.cwd(), ".."),
  aiPromptsDir: path.resolve(process.cwd(), "..", "ai-prompts"),
  dataDir: path.resolve(process.cwd(), "src", "data"),
  interviewsFile: path.resolve(
    process.cwd(),
    "src",
    "data",
    "interviews.json"
  ),
};
