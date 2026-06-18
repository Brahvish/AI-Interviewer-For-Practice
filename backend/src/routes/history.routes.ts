import { Router } from "express";
import {
  deleteHistoryById,
  getHistoryById,
  getHistoryList,
} from "../controllers/history.controller";

export const historyRouter = Router();

historyRouter.get("/", getHistoryList);
historyRouter.get("/:id", getHistoryById);
historyRouter.delete("/:id", deleteHistoryById);
