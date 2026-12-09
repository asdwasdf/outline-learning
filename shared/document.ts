import { z } from 'zod';

export type Document = {
  id: string;
  title: string;
  text: string;
};

export const CreateDocumentSchema = z.object({
  title: z.string().trim().min(1),
  text: z.string(),
});
