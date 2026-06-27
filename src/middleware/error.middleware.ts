import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors.js";
import axios from "axios";

const errorMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  if (axios.isAxiosError(err)) {
    return res.status(502).json({
      message: "FastAPI service unavailable",
    });
  }

  return res.status(500).json({
    message: "Database or Internal Server Error",
  });
};

export default errorMiddleware;
