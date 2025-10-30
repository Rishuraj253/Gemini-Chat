'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating an initial prompt to engage new users.
 *
 * It exports:
 * - `generateInitialPrompt`: An async function that generates an initial prompt.
 * - `InitialPromptOutput`: The output type for the generateInitialPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InitialPromptOutputSchema = z.object({
  prompt: z.string().describe('An engaging initial prompt for the user.'),
});
export type InitialPromptOutput = z.infer<typeof InitialPromptOutputSchema>;

export async function generateInitialPrompt(): Promise<InitialPromptOutput> {
  return generateInitialPromptFlow({});
}

const initialPrompt = ai.definePrompt({
  name: 'initialPrompt',
  output: {schema: InitialPromptOutputSchema},
  prompt: `You are an AI assistant designed to engage new users with interesting and helpful initial prompts.

  Generate a single prompt or question that showcases your capabilities and inspires the user to start a conversation.
  The prompt should be open-ended and encourage exploration of your features.
  
  Output the prompt:
  {{__json__ output}}`,
});

const generateInitialPromptFlow = ai.defineFlow(
  {
    name: 'generateInitialPromptFlow',
    outputSchema: InitialPromptOutputSchema,
  },
  async () => {
    const {output} = await initialPrompt({});
    return output!;
  }
);
