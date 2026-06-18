import type { Request, Response } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import {
  completeInterview,
  getSession,
  startInterview,
  submitAnswer,
} from "../services/interview.service";
import { startInterviewSchema, submitAnswerSchema } from "../validators/interview.validators";

export const postStartInterview = asyncHandler(async (req: Request, res: Response) => {
  const config = startInterviewSchema.parse(req.body);
  const turn = await startInterview(config);
  res.status(201).json(turn);
});

export const postSubmitAnswer = asyncHandler(async (req: Request, res: Response) => {
  const { sessionId } = req.params;
  const { answer } = submitAnswerSchema.parse(req.body);
  const turn = await submitAnswer(sessionId, answer);
  res.json(turn);
});

export const postCompleteInterview = asyncHandler(async (req: Request, res: Response) => {
  const { sessionId } = req.params;
  const record = await completeInterview(sessionId);
  res.json(record);
});

export const getSessionStatus = asyncHandler(async (req: Request, res: Response) => {
  const { sessionId } = req.params;
  const session = getSession(sessionId);
  res.json({
    sessionId: session.id,
    phase: session.phase,
    config: session.config,
    mainQuestionIndex: session.mainQuestionIndex,
    transcript: session.transcript,
  });
});
