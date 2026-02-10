
import { GoogleGenAI, Type } from "@google/genai";
import { CustomThemeConfig } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBio = async (name: string, niche: string, tone: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, catchy, professional bio for a link-in-bio profile. 
      Name: ${name}
      Niche: ${niche}
      Tone: ${tone}
      Max length: 150 characters.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text?.trim() || "Digital Creator crafting amazing things.";
  } catch (error) {
    console.error("Error generating bio:", error);
    return "Error generating bio. Please try again.";
  }
};

export const generateTheme = async (niche: string, mood: string): Promise<CustomThemeConfig> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a futuristic CSS-themed configuration for a link-in-bio app.
      Niche: ${niche}
      Mood: ${mood}
      Return a JSON object with: bg (Tailwind class or hex), text (Tailwind class or hex), card (Tailwind classes for glassmorphism/styles), button (Tailwind classes), accent (hex), radius (Tailwind class e.g. rounded-2xl), fontFamily (font name).
      Make it extremely aesthetic and unique.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bg: { type: Type.STRING },
            text: { type: Type.STRING },
            card: { type: Type.STRING },
            button: { type: Type.STRING },
            accent: { type: Type.STRING },
            radius: { type: Type.STRING },
            fontFamily: { type: Type.STRING }
          },
          required: ["bg", "text", "card", "button", "accent", "radius", "fontFamily"]
        }
      }
    });
    return JSON.parse(response.text?.trim() || "{}");
  } catch (error) {
    return {
      bg: "bg-slate-900",
      text: "text-white",
      card: "bg-white/5 backdrop-blur-md border border-white/10",
      button: "bg-indigo-500 text-white",
      accent: "#6366f1",
      radius: "rounded-2xl",
      fontFamily: "Plus Jakarta Sans"
    };
  }
};
