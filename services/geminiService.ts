
import { GoogleGenAI, Type } from "@google/genai";
import { ScrapedResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const categorizeAndExtractLinks = async (url: string, rawContent?: string): Promise<ScrapedResult> => {
  // Since we can't scrape live URLs directly in the browser due to CORS, 
  // we use Gemini to "predict" or "analyze" based on the URL or provided text snippet.
  
  const prompt = rawContent 
    ? `Analyze the following text/HTML content from a microsite (${url}) and extract all useful links. 
       Categorize each link into groups like 'Social', 'Business', 'Portfolio', 'Shop', 'Donation', or 'Content'.
       Content: ${rawContent}`
    : `Based on the microsite URL '${url}', simulate and categorize common links that would likely be found there. 
       Identify the platform (Linktree, Bento, etc.) and suggest a descriptive name for this microsite.
       Categorize links into groups like 'Social', 'Business', 'Portfolio', 'Shop', 'Donation', or 'Content'.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          links: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                url: { type: Type.STRING },
                category: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["title", "url", "category"]
            }
          },
          platform: { type: Type.STRING },
          suggestedName: { type: Type.STRING }
        },
        required: ["links", "platform", "suggestedName"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};
