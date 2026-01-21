import { GoogleGenAI } from "@google/genai";
import { GenerationParams, ImageSize } from "../types";

// Helper to construct the prompt based on Nano Banana features
const constructPrompt = (params: GenerationParams): string => {
  let finalPrompt = `Create a high CTR thumbnail. Subject: ${params.prompt}.`;

  if (params.template && params.template !== 'none') {
    finalPrompt += ` Style: ${params.template} specific aesthetic.`;
  }

  if (params.textOverlay) {
    finalPrompt += ` Include text overlay: "${params.textOverlay}" in a high-contrast, bold font tailored for mobile readability.`;
  }

  if (params.contrastLevel === 'high' || params.contrastLevel === 'ultra') {
    finalPrompt += ` Use high saturation and contrast, punchy colors to stand out against a white or dark background.`;
  }

  if (params.assets && params.assets.length > 0) {
    finalPrompt += ` Integrate these elements dynamically: ${params.assets.join(', ')}.`;
  }

  finalPrompt += ` Ensure the composition is clean, professional, and eye-catching.`;

  return finalPrompt;
};

export const generateThumbnail = async (params: GenerationParams): Promise<string> => {
  // 1. Ensure API Key is selected
  const hasKey = await window.aistudio.hasSelectedApiKey();
  if (!hasKey) {
    await window.aistudio.openSelectKey();
    // Assuming simple wait here, in prod would need robust retry/check
  }

  // 2. Initialize Client (key is injected via process.env.API_KEY automatically by the environment after selection)
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // 3. Determine Model (Use Pro for High Quality/Res)
  const modelName = 'gemini-3-pro-image-preview'; 

  // 4. Construct Prompt
  const prompt = constructPrompt(params);

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: params.aspectRatio,
          imageSize: params.imageSize || ImageSize.Size1K,
        },
      },
    });

    // 5. Extract Image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        return `data:image/png;base64,${base64EncodeString}`;
      }
    }

    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    // If we hit a "not found" or auth error, might need to re-trigger key selection
    if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        await window.aistudio.openSelectKey();
        throw new Error("API Key issue. Please select your key again.");
    }
    throw error;
  }
};