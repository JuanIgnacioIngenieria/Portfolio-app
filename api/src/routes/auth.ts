import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { sendError } from '../middleware/errors.js';
import type { GoogleLoginResult } from '../services/google.js';
import type { LoginResult } from '../services/login.js';

export type AuthDependencies = {
  checkGoogleLogin: (accessToken: string) => Promise<GoogleLoginResult>;
  isUsernameAvailable: (username: string) => Promise<boolean>;
  loginWithUsername: (username: string, password: string) => Promise<LoginResult>;
};

const usernameSchema = z.object({
  username: z.string().trim().toLowerCase().regex(/^[a-z0-9_.]{3,20}$/),
});
const loginSchema = usernameSchema.extend({ password: z.string().min(1).max(72) });

function createLimiter(limit: number, windowMs: number) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_request, response) => {
      sendError(
        response,
        429,
        'TOO_MANY_REQUESTS',
        'Demasiados intentos. Espera un momento y vuelve a probar.',
      );
    },
  });
}

export function createAuthRouter({
  checkGoogleLogin,
  isUsernameAvailable,
  loginWithUsername,
}: AuthDependencies) {
  const router = Router();

  router.post('/username-available', createLimiter(20, 60_000), async (request, response) => {
    const result = usernameSchema.safeParse(request.body);
    if (!result.success) {
      sendError(response, 400, 'INVALID_REQUEST', 'El nombre de usuario no es válido.');
      return;
    }
    response.json({ available: await isUsernameAvailable(result.data.username) });
  });

  router.post('/login-username', createLimiter(10, 5 * 60_000), async (request, response) => {
    const input = loginSchema.safeParse(request.body);
    const result = input.success
      ? await loginWithUsername(input.data.username, input.data.password)
      : { status: 'invalid' as const };

    if (result.status === 'invalid') {
      sendError(response, 401, 'INVALID_CREDENTIALS', 'Usuario o contraseña incorrectos.');
      return;
    }
    response.set('Cache-Control', 'no-store').json(result);
  });

  router.post('/google-login', createLimiter(20, 60_000), async (request, response) => {
    const accessToken = request.get('authorization')?.match(/^Bearer (\S+)$/)?.[1];
    const result = accessToken ? await checkGoogleLogin(accessToken) : 'invalid_token';

    if (result === 'invalid_token') {
      sendError(response, 401, 'UNAUTHORIZED', 'Inicia sesión de nuevo.');
      return;
    }
    response.json({ registered: result === 'registered' });
  });

  return router;
}
