import { GoogleGenAI } from "@google/genai";

// Initialize the Google Gemini API client
// The API key is injected by the environment as process.env.GEMINI_API_KEY
export const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const MODELS = {
  FLASH: "gemini-3-flash-preview", // For quick tasks, onboarding
  PRO: "gemini-3.1-pro-preview",   // For complex reasoning, guide generation
};
