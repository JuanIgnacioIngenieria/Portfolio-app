import express from 'express';
import helmet from 'helmet';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(express.json());

  app.get('/api/v1/health', (_request, response) => {
    response.json({ ok: true });
  });

  return app;
}
