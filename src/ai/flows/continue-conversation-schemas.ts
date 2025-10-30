import { z } from 'zod';

export const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type Message = z.infer<typeof MessageSchema>;

export const ContinueConversationInputSchema = z.object({
  history: z.array(MessageSchema),
  prompt: z.string().describe("The user's last message to the model."),
});

export type ContinueConversationInput = z.infer<typeof ContinueConversationInputSchema>;

export const ContinueConversationOutputSchema = z.object({
  response: z.string().describe("The model's response."),
});

export type ContinueConversationOutput = z.infer<typeof ContinueConversationOutputSchema>;
