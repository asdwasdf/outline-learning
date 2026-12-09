import type { Document } from '@shared/document';

export const firstDocument: Document = {
  id: 'doc-001',
  title: 'My First Document',
  text: 'Hello Outline',
};

export function createDocument(id: string, title: string, text: string): Document {
  return { id, title, text };
}
