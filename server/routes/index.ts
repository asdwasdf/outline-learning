import Router from '@koa/router';
import { CreateDocumentSchema } from '@shared/document';
import { createDocument } from '@server/service/document';

export const router = new Router();

router.get('/health', (ctx) => {
  ctx.body = {
    status: 'ok',
  };
});

router.post('/api/documents.create', (ctx) => {
  const result = CreateDocumentSchema.safeParse(ctx.request.body);

  if (!result.success) {
    ctx.status = 400;

    ctx.body = {
      message: 'Invalid document data',
      errors: result.error.issues,
    };

    return;
  }

  const document = createDocument(result.data);

  ctx.body = {
    message: 'Document created',
    data: document,
  };
});
