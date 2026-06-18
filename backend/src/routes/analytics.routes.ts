import { Router } from "express";
import { getAnalytics } from "../controllers/analytics.controller";

export const analyticsRouter = Router();

analyticsRouter.get("/", getAnalytics);
