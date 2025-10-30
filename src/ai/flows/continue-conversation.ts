'use server';

import { ai } from '@/ai/genkit';
import { ContinueConversationInputSchema, ContinueConversationOutputSchema, type ContinueConversationInput, type ContinueConversationOutput } from './continue-conversation-schemas';

export { type Message } from './continue-conversation-schemas';

const continueConversationFlow = ai.defineFlow(
  {
    name: 'continueConversationFlow',
    inputSchema: ContinueConversationInputSchema,
    outputSchema: ContinueConversationOutputSchema,
  },
  async ({ history, prompt }) => {
    const response = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      history: history.map((msg) => ({ role: msg.role, content: [{ text: msg.content }] })),
      prompt: prompt,
    });
    return { response: response.text };
  }
);

export async function continueConversation(input: ContinueConversationInput): Promise<ContinueConversationOutput> {
  return continueConversationFlow(input);
}
