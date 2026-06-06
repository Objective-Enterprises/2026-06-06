import { GoogleGenAI } from "@google/genai";

export const generateThreadSummary = async (thread) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const prompt = `Summarize the following forum thread in one concise paragraph. Base your summary strictly on the title and content provided — do not speculate about discussions, comments, or anything not explicitly stated below. Keep the summary shorter than the original content.

Thread title: ${thread.title}
Thread content: ${thread.content}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: prompt,
  });

  return response.text;
};
