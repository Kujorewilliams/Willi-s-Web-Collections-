
import { GoogleGenAI, Modality } from "@google/genai";

export const geminiService = {
  getAI: () => new GoogleGenAI({ apiKey: process.env.API_KEY }),

  async analyzeBagImage(base64Image: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
          { text: "Analyze this bag. Describe its style, possible material, and what category it belongs to (Backpack, Handbag, etc.)." }
        ]
      }
    });
    return response.text;
  },

  async getProductRecommendation(query: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is asking for bag recommendations: "${query}". Provide a helpful and concise response based on high-quality handmade sewn bags.`
    });
    return response.text;
  },

  async complexQuery(query: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: query,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    return response.text;
  },

  async generateSpeech(text: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  },

  async getPageNarration(pageName: string, context: string) {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful auditory guide for a luxury bag store called Kojo Luxecraft. 
      The user is visually impaired. 
      Currently, the user is on the "${pageName}" page. 
      Here is the page context: ${context}. 
      Provide a warm, descriptive narration of what's on the page, the main actions available, and any key highlights. 
      Keep it professional yet welcoming.`
    });
    return response.text;
  }
};
