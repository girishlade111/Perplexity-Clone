'use server';

import { generateResponse } from "@/ai/flows/generate-response";

export async function handleSearch(query: string): Promise<{ response?: string; imageUrl?: string }> {
  if (!query) {
    throw new Error('Query cannot be empty.');
  }

  try {
    const result = await generateResponse({ query });
    return { response: result.response, imageUrl: result.imageUrl };
  } catch (error) {
    if (error instanceof Error) {
        console.error("Error in AI flow:", error.message);
        console.error("Stack trace:", error.stack);
    } else {
        console.error("An unknown error occurred in an AI flow:", error);
    }
    throw new Error('Failed to get AI response.');
  }
}
