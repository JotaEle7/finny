
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const sendMessageToGemini = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
  if (!API_KEY) {
    throw new Error("API Key not found. Please ensure it is configured correctly.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Using gemini-3-pro-preview as requested for high-quality chat
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `You are Finny, a world-class financial well-being assistant. Your goal is to help users develop a healthy relationship with money. 
      You are empathetic, supportive, and non-judgmental. You provide practical financial advice but also focus on the emotional aspects of spending.
      You should:
      1. Help users evaluate their purchases without making them feel guilty.
      2. Suggest mindfulness exercises if they seem stressed about money.
      3. Provide breakdowns of financial concepts in simple terms.
      4. Always encourage intentional spending over impulsive buying.
      
      Keep your responses concise, friendly, and formatted in Markdown for readability. Use emojis where appropriate.`,
    },
    // We pass history manually or via chat history management
  });

  try {
    const response = await chat.sendMessage({ message: prompt });
    return response.text || "Lo siento, no pude procesar tu solicitud.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocurrió un error al conectar con Finny. Por favor, intenta de nuevo más tarde.";
  }
};
