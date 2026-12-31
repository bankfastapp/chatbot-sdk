import { z } from 'zod';

export const assistantRequest = z.object({
  threadId: z.string().or(z.null()),
  message: z.string(),
  clientSidePrompt: z.string().optional(),
  files: z.array(z.string()),
  data: z.record(z.string(), z.string()).optional(),
});
