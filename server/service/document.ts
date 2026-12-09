import { randomUUID } from 'node:crypto';
import type { Document } from '@shared/document';

export function createDocument(input: Pick<Document, 'title' | 'text'>): Document {
  const document: Document = {
    id: randomUUID(),
    title: input['title'],
    text: input.text,
  };

  return document;
}
