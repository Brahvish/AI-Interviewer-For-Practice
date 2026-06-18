import type { Request, Response } from "express";
import { checkOllamaHealth } from "../services/ollama.service";
import { asyncHandler } from "../middleware/asyncHandler";

export const getHealth = asyncHandler(async (_req: Request, res: Response) => {
  const ollama = await checkOllamaHealth();
  res.json({
    status: "ok",
    ollama,
  });
});
