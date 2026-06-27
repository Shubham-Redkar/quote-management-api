import prisma from "../prisma/client.js";
import type {
  CreateQuoteRequest,
  GetQuotesQuery,
} from "../schemas/quote.schema.js";
import { Prisma, QuoteStatus } from "@prisma/client";

export const createQuote = async (data: CreateQuoteRequest) => {
  const createdQuote = await prisma.quoteRequest.create({
    data: { ...data, status: QuoteStatus.NEW },
  });

  return createdQuote;
};

export const getAllQuotes = async (query: GetQuotesQuery) => {
  const { page, limit, search } = query;
  const skip = (page - 1) * limit;

  const where: Prisma.QuoteRequestWhereInput = search
    ? {
        OR: [
          { customer: { contains: search, mode: "insensitive" as const } },
          { project: { contains: search, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [quotes, total] = await Promise.all([
    prisma.quoteRequest.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.quoteRequest.count({ where }),
  ]);

  return {
    data: quotes,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getQuoteById = (id: string) => {
  return prisma.quoteRequest.findUnique({
    where: { id },
    include: { analysis: true },
  });
};

export const updateQuoteStatus = (id: string, status: QuoteStatus) => {
  return prisma.quoteRequest.update({
    where: { id },
    data: { status },
  });
};
