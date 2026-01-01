
import { GoogleGenAI, Type } from "@google/genai";
import { GannaFact } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchGannaFact(): Promise<GannaFact> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Tell me an interesting fact about Ethiopian Christmas (Genna). Include a title, a brief description, and a short blessing in Amharic.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            amharic: { type: Type.STRING }
          },
          required: ["title", "description", "amharic"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching fact:", error);
    return {
      title: "Ethiopian Christmas Traditions",
      description: "Ethiopian Christmas is celebrated on January 7th and is a time of spiritual reflection and community gathering.",
      amharic: "መልካም ገና (Melkam Ganna)"
    };
  }
}
