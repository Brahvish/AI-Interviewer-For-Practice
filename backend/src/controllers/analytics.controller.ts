import type { Request, Response } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import { getAnalyticsSummary } from "../services/analytics.service";

export const getAnalytics = asyncHandler(async (_req: Request, res: Response) => {
  const summary = getAnalyticsSummary();
  res.json(summary);
});
