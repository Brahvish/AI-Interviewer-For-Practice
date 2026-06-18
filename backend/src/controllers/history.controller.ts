import type { Request, Response } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import {
  deleteRecord,
  getAllRecords,
  getRecordById,
  searchRecords,
} from "../services/storage.service";
import { searchHistorySchema } from "../validators/interview.validators";

export const getHistoryList = asyncHandler(async (req: Request, res: Response) => {
  const { q } = searchHistorySchema.parse(req.query);
  const records = q ? searchRecords(q) : getAllRecords();
  res.json(records);
});

export const getHistoryById = asyncHandler(async (req: Request, res: Response) => {
  const record = getRecordById(req.params.id);
  res.json(record);
});

export const deleteHistoryById = asyncHandler(async (req: Request, res: Response) => {
  deleteRecord(req.params.id);
  res.status(204).send();
});
