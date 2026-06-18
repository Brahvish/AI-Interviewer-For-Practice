import { Router } from "express";
import {
  getSessionStatus,
  postCompleteInterview,
  postStartInterview,
  postSubmitAnswer,
} from "../controllers/interview.controller";

export const interviewRouter = Router();

interviewRouter.post("/", postStartInterview);
interviewRouter.get("/:sessionId", getSessionStatus);
interviewRouter.post("/:sessionId/answer", postSubmitAnswer);
interviewRouter.post("/:sessionId/complete", postCompleteInterview);
