import { Request, Response, NextFunction } from "express";
import { z } from "zod";

const validate = (schema: z.ZodType, target: "body" | "query" = "body") => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(target === "query" ? req.query : req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
    }

    if (target === "body") {
      req.body = result.data;
    }

    next();
  };
};

export default validate;
