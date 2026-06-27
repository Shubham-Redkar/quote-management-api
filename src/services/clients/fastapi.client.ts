import axios from "axios";

export type AnalysisResponse = {
  risk: string;
  confidence: number;
  missing_items: string[];
};

export const analyzeQuoteClient = async (
  quoteId: string,
): Promise<AnalysisResponse> => {
  const response = await axios.post<AnalysisResponse>(
    `${process.env.FASTAPI_URL}/analyze`,
    {
      quote_id: quoteId,
    },
  );

  return response.data;
};
