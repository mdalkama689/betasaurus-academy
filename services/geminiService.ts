import { geminiApiKey } from "@/utils/config";
import { GoogleGenAI } from "@google/genai";

// Ensure the API_KEY is available in the environment variables.
const API_KEY = geminiApiKey

if (!API_KEY) {
  // This is a fallback for local development if the key isn't set.
  // In a deployed environment, this check might not be necessary if the key is guaranteed to be present.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Generates creative marketing ideas for a given topic using the Gemini API.
 * @param topic The topic, product, or business to generate ideas for.
 * @returns A promise that resolves to a string containing the formatted marketing ideas.
 * @throws An error if the API key is not configured or if the API call fails.
 */
export const generateMarketingIdeas = async (topic: string): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API key is not configured.");
  }
  
  try {
    const prompt = `You are an expert digital marketing strategist. For the following topic, generate 5 creative and actionable digital marketing ideas. For each idea, provide a brief title and a one-sentence description. Format the output cleanly.

Topic: "${topic}"

Ideas:`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to fetch ideas from Gemini API.");
  }
};