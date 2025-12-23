import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAgriInsight = async (prompt: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are AeroAI, an advanced agricultural assistant for Aeroforestry. You specialize in precision agriculture, drone imagery analysis (theoretical), soil health, and sustainable forestry. Keep answers concise, professional, and helpful. Use data-driven language.",
      }
    });
    return response.text || "I couldn't generate an insight at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection to satellite uplink failed. Please try again.";
  }
};

export const streamAgriChat = async function* (history: {role: string, parts: {text: string}[]}[], message: string) {
    try {
        const chat = ai.chats.create({
            model: 'gemini-3-flash-preview',
            history: history,
            config: {
                systemInstruction: "You are AeroAI, a helpful assistant for farmers and foresters using the Aeroforestry platform. You are knowledgeable about crop yields, weather patterns, pest control, and drone surveillance data.",
            }
        });

        const result = await chat.sendMessageStream({ message });
        
        for await (const chunk of result) {
            yield chunk.text || '';
        }
    } catch (error) {
        console.error("Stream Error:", error);
        yield "I am experiencing signal interference. Please retry.";
    }
}