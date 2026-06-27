import { Router } from "express";
import validate from "../middleware/validate.js";
import {
  createQuoteSchema,
  updateStatusSchema,
  getQuotesSchema,
} from "../schemas/quote.schema.js";
import {
  createQuoteController,
  getQuotesController,
  getQuoteByIdController,
  updateQuoteStatusController,
  analyzeQuoteController,
} from "../controllers/quote.controller.js";

const quoteRouter = Router();

quoteRouter.post("/quotes", validate(createQuoteSchema), createQuoteController);
quoteRouter.get(
  "/quotes",
  validate(getQuotesSchema, "query"),
  getQuotesController,
);
quoteRouter.get("/quotes/:id", getQuoteByIdController);
quoteRouter.patch(
  "/quotes/:id/status",
  validate(updateStatusSchema),
  updateQuoteStatusController,
);
quoteRouter.post("/quotes/:id/analyze", analyzeQuoteController);

export default quoteRouter;
