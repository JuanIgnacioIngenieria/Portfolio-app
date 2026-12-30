import express from 'express';
import helmet from 'helmet';
import { requireUser, type VerifyToken } from './middleware/auth.js';
import { handleError, handleNotFound } from './middleware/errors.js';
import { createAuthRouter, type AuthDependencies } from './routes/auth.js';
import { createMeHandler, type GetProfile } from './routes/me.js';

type Dependencies = AuthDependencies & { getProfile: GetProfile; verifyToken: VerifyToken };

export function createApp(dependencies: Dependencies) {
  const app = express();

  app.use(helmet());
  app.use(express.json({ limit: '10kb' }));

  app.get('/api/v1/health', (_request, response) => {
    response.json({ ok: true });
  });
  app.use('/api/v1/auth', createAuthRouter(dependencies));
  app.get(
    '/api/v1/me',
    requireUser(dependencies.verifyToken),
    createMeHandler(dependencies.getProfile),
  );

  app.use(handleNotFound);
  app.use(handleError);

  return app;
}
