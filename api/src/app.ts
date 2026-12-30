import express from 'express';
import helmet from 'helmet';
import { handleError, handleNotFound } from './middleware/errors.js';
import { createAuthRouter, type AuthDependencies } from './routes/auth.js';

export function createApp(authDependencies: AuthDependencies) {
  const app = express();

  app.use(helmet());
  app.use(express.json({ limit: '10kb' }));

  app.get('/api/v1/health', (_request, response) => {
    response.json({ ok: true });
  });
  app.use('/api/v1/auth', createAuthRouter(authDependencies));

  app.use(handleNotFound);
  app.use(handleError);

  return app;
}
