import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-conversation.ts';
import '@/ai/flows/generate-initial-prompt.ts';
import '@/ai/flows/continue-conversation.ts';
