import { CreateDocumentSchema } from '@shared/document';

const valid = CreateDocumentSchema.safeParse({
  title: ' My First  Document  ',
  text: 'Hello Outline',
});

console.log('Valid', valid);

const inValid = CreateDocumentSchema.safeParse({
  title: 123,
  text: null,
});

console.log('inValid', inValid);

if (!inValid.success) console.log(JSON.stringify(inValid.error.issues, null, 2));
