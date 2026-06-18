import { Router } from "express";
import { analyticsRouter } from "./analytics.routes";
import { historyRouter } from "./history.routes";
import { interviewRouter } from "./interview.routes";
import { getHealth } from "../controllers/health.controller";

export const apiRouter = Router();

apiRouter.get("/health", getHealth);
apiRouter.use("/interview", interviewRouter);
apiRouter.use("/history", historyRouter);
apiRouter.use("/analytics", analyticsRouter);
