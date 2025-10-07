'use server';

/**
 * @fileOverview AI-powered response generation flow.
 *
 * - generateResponse - A function that generates AI responses based on search queries.
 * - GenerateResponseInput - The input type for the generateResponse function.
 * - GenerateResponseOutput - The return type for the generateResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResponseInputSchema = z.object({
  query: z.string().describe('The user search query.'),
});
export type GenerateResponseInput = z.infer<typeof GenerateResponseInputSchema>;

const GenerateResponseOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the query.'),
  imageUrl: z.string().optional().describe('The data URI of a generated image, if requested.'),
});
export type GenerateResponseOutput = z.infer<typeof GenerateResponseOutputSchema>;

export async function generateResponse(input: GenerateResponseInput): Promise<GenerateResponseOutput> {
  return generateResponseFlow(input);
}

const generateResponseFlow = ai.defineFlow(
  {
    name: 'generateResponseFlow',
    inputSchema: GenerateResponseInputSchema,
    outputSchema: GenerateResponseOutputSchema,
  },
  async (input) => {
    const lowerCaseQuery = input.query.toLowerCase();
    const isImageQuery = lowerCaseQuery.includes("image") || lowerCaseQuery.includes("generate") || lowerCaseQuery.includes("draw");

    if (isImageQuery) {
      const { media } = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: input.query,
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      });

      if (!media?.url) {
        throw new Error('Image generation failed to return an image.');
      }
      return { response: `Here is the image you requested.`, imageUrl: media.url };
    } else {
       const {text} = await ai.generate({
          model: 'googleai/gemini-2.5-pro',
          prompt: `You are an AI assistant designed to provide structured and informative responses to user queries.

          Instructions:
          - Present the response in a clear and well-organized format.
          - Use bullet points to list key information.
          - Apply bold formatting to emphasize important points.
          - Ensure proper spacing for readability.
          - Prioritize information to address the most critical aspects of the query first.

          Response Structure:
          I. Brief Overview: Start with a concise summary of the topic.
          II. Organized Main Content: Elaborate on the key points, using bullet points for clarity.
          III. Highlighted Takeaways: Emphasize the main conclusions or actionable insights.
          IV. Clear Conclusions: End with a summary that reinforces the key information.

          Now, generate a response for the following query: ${input.query}`,
        });
        return { response: text };
    }
  }
);
