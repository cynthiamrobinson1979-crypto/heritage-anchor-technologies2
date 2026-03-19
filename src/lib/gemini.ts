import { GoogleGenAI } from "@google/genai";

// Initialize the Google Gemini API client
// The API key is injected by the environment as process.env.GEMINI_API_KEY
const geminiApiKey = process.env.GEMINI_API_KEY;

// Only instantiate if key is present — avoids crashing the app on startup
// when deployed without this key configured.
export const ai = geminiApiKey ? new GoogleGenAI({ apiKey: geminiApiKey }) : null;

export const MODELS = {
  FLASH: "gemini-3-flash-preview", // For quick tasks, onboarding
  PRO: "gemini-3.1-pro-preview",   // For complex reasoning, guide generation
};
