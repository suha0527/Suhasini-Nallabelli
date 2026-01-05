import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GeneratedImageData, ImageSize, APIKeyStatus } from '../types';

// Augment the Window interface to include aistudio.
// This is the correct way to extend global types within a module.
interface Window {
  aistudio?: {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  };
}

export const checkApiKey = async (): Promise<APIKeyStatus> => {
  if (typeof window.aistudio === 'undefined' || !window.aistudio.hasSelectedApiKey) {
    console.warn('window.aistudio not found. Assuming API key is handled externally or not required for this environment.');
    return APIKeyStatus.SELECTED; // Assume key is selected if aistudio API is not available.
  }
  try {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    return hasKey ? APIKeyStatus.SELECTED : APIKeyStatus.NOT_SELECTED;
  } catch (error) {
    console.error('Error checking API key:', error);
    return APIKeyStatus.ERROR;
  }
};

export const selectApiKey = async (): Promise<boolean> => {
  if (typeof window.aistudio === 'undefined' || !window.aistudio.openSelectKey) {
    console.warn('window.aistudio not found. Cannot open API key selection dialog.');
    return true; // Assume success if aistudio API is not available.
  }
  try {
    await window.aistudio.openSelectKey();
    // Assuming selection was successful after calling openSelectKey()
    return true;
  } catch (error) {
    console.error('Error opening API key selection:', error);
    return false;
  }
};


export const generateImage = async (
  prompt: string,
  imageSize: ImageSize,
): Promise<GeneratedImageData> => {
  if (!process.env.API_KEY) {
    throw new Error('API_KEY environment variable is not set.');
  }

  // Create a new GoogleGenAI instance right before making an API call
  // to ensure it always uses the most up-to-date API key from the dialog.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: '1:1', // Fixed aspect ratio for simplicity, could be configurable
          imageSize: imageSize,
        },
      },
    });

    let imageUrl = '';
    let imageText = '';

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString: string = part.inlineData.data;
          // Assuming the output format is always image/png for simplicity.
          // In a real app, you might get the mimeType from part.inlineData.mimeType
          imageUrl = `data:image/png;base64,${base64EncodeString}`;
        } else if (part.text) {
          imageText = part.text;
        }
      }
    }

    if (!imageUrl) {
      throw new Error('No image data found in the response.');
    }

    return { imageUrl, imageText };
  } catch (error: any) {
    console.error('Gemini API error:', error);
    // Check for API key related errors, including PERMISSION_DENIED (403)
    if (error.message && (error.message.includes('Requested entity was not found.') || error.message.includes('PERMISSION_DENIED'))) {
      throw new Error('API Key might be invalid or not selected. Please ensure you have a valid and paid API key selected for this model.');
    }
    throw new Error(`Failed to generate image: ${error.message || 'Unknown error'}`);
  }
};