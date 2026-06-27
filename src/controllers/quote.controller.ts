import { Request, Response, NextFunction } from "express";
import {
  createQuote as createQuoteService,
  getAllQuotes as getAllQuotesService,
  getQuoteById as getQuoteByIdService,
  updateQuoteStatus as updateQuoteStatusService,
} from "../services/quote.service.js";
import { analyzeQuote as analyzeQuoteService } from "../services/analysis.service.js";
import {
  getQuotesSchema,
  type CreateQuoteRequest,
  type GetQuotesQuery,
  type UpdateStatusRequest,
} from "../schemas/quote.schema.js";

export const createQuoteController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const quoteData = req.body as CreateQuoteRequest;

  try {
    const quote = await createQuoteService(quoteData);
    return res.status(201).json(quote);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const getQuotesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { page, limit, search } = getQuotesSchema.parse(req.query);
    const quotes = await getAllQuotesService({
      page,
      limit,
      search,
    });

    return res.status(200).json(quotes);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const getQuoteByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const id = req.params.id as string;
  try {
    const quote = await getQuoteByIdService(id);

    if (!quote) {
      return res.status(404).json({
        message: "Quote not found",
      });
    }

    return res.status(200).json(quote);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const updateQuoteStatusController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const id = req.params.id as string;

  const body = req.body as UpdateStatusRequest;

  try {
    const updatedQuote = await updateQuoteStatusService(id, body.status);

    return res.status(200).json(updatedQuote);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const analyzeQuoteController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const id = req.params.id as string;

  try {
    const analysis = await analyzeQuoteService(id);

    if (!analysis) {
      return res.status(404).json({
        message: "Quote not found",
      });
    }

    return res.status(200).json(analysis);
  } catch (error) {
    console.error(error);
    next(error);
  }
};
