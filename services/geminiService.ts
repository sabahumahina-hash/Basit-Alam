
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import type { VideoSolution, GroundingChunk } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchTextSolution = async (
  classValue: string,
  board: string,
  doubt: string
): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: `Question: ${doubt}`,
      config: {
        systemInstruction: `You are an expert home tutor for Indian students. Your user is in Class ${classValue} of the ${board} board. Explain the concepts clearly, concisely, and step-by-step. Format your response using markdown for readability, including headings, lists, and bold text where appropriate.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching text solution:", error);
    throw new Error("Failed to generate text solution from Gemini API.");
  }
};

export const fetchVideoSolutions = async (
  classValue: string,
  board: string,
  doubt: string
): Promise<VideoSolution[]> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Find relevant YouTube videos that explain the solution to the following question for a student in Class ${classValue} of the ${board} board. Question: ${doubt}`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] | undefined;
    
    if (!groundingChunks) {
      return [];
    }

    const youtubeLinks = groundingChunks
      .filter(chunk => chunk.web && (chunk.web.uri.includes('youtube.com') || chunk.web.uri.includes('youtu.be')))
      .map(chunk => ({
        title: chunk.web.title,
        uri: chunk.web.uri,
      }));
      
    // Remove duplicate videos based on URI
    const uniqueVideos = Array.from(new Map(youtubeLinks.map(video => [video.uri, video])).values());

    return uniqueVideos;
  } catch (error) {
    console.error("Error fetching video solutions:", error);
    throw new Error("Failed to find video solutions using Gemini API with Search.");
  }
};
