
import { GoogleGenAI, Type } from "@google/genai";
import { MintRequestParams } from "../types";

// Initialized with direct process.env.API_KEY as per the library requirements.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  /**
   * Generates a detailed Dream NFT metadata based on a simple user idea.
   */
  generateDreamMetadata: async (idea: string) => {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a detailed metadata object for a "Dream NFT" based on this idea: "${idea}". 
      Include a polished artistic prompt, a deep psychological description, and relevant tags.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prompt: { type: Type.STRING },
            description: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            style: { type: Type.STRING },
            emotionTone: { type: Type.STRING }
          }
        }
      }
    });

    return JSON.parse(response.text);
  },

  /**
   * Generates a visual representation (base64) using the image generation model.
   */
  generateDreamImage: async (prompt: string) => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A visually stunning, high-fidelity digital art masterpiece of: ${prompt}. Cinematic lighting, ethereal atmosphere, 8k resolution.` }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  }
};
