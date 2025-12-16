import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateGeminiResponse = async (prompt: string): Promise<string> => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a profound, philosophical, and concise assistant. Your answers should contain insightful 'golden quotes' suitable for sharing. Avoid markdown formatting like bolding or lists if possible, stick to flowing text.",
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
};