import { z } from "zod";
import { QuoteStatus } from "@prisma/client";

export const createQuoteSchema = z.object({
  customer: z.string().trim().min(1, "Customer is required"),
  project: z.string().trim().min(1, "Project is required"),
  estimatedValue: z.coerce
    .number()
    .positive("Estimated value must be greater than 0"),
});

export const updateStatusSchema = z.object({
  status: z.enum(QuoteStatus),
});

export const getQuotesSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().trim().optional(),
});

export type CreateQuoteRequest = z.infer<typeof createQuoteSchema>;
export type UpdateStatusRequest = z.infer<typeof updateStatusSchema>;
export type GetQuotesQuery = z.infer<typeof getQuotesSchema>;
