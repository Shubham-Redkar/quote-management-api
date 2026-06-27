import prisma from "../prisma/client.js";
import { getQuoteById } from "./quote.service.js";
import { analyzeQuoteClient } from "./clients/fastapi.client.js";

export const analyzeQuote = async (id: string) => {
  const quote = await getQuoteById(id);

  if (!quote) {
    return null;
  }

  const analysis = await analyzeQuoteClient(id);

  const formattedAnalysis = {
    risk: analysis.risk,
    confidence: analysis.confidence,
    missingItems: analysis.missing_items,
  };

  const savedAnalysis = await prisma.analysisResult.upsert({
    where: {
      quoteId: id,
    },
    update: {
      ...formattedAnalysis,
    },
    create: {
      quoteId: id,
      ...formattedAnalysis,
    },
  });

  return {
    quote,
    analysis: savedAnalysis,
  };
};
