import type { SupabaseClient } from '@supabase/supabase-js';
import type { NextFunction, Request, Response } from 'express';
import { sendError } from './errors.js';

/** Returns the user ID of a valid token, or null. */
export type VerifyToken = (accessToken: string) => Promise<string | null>;

export async function verifyToken(supabase: SupabaseClient, accessToken: string) {
  const { data, error } = await supabase.auth.getClaims(accessToken);
  if (error && (!error.status || error.status >= 500)) {
    throw new Error('Token check failed');
  }
  return data?.claims.role === 'authenticated' ? data.claims.sub : null;
}

export function getAccessToken(request: Request) {
  return request.get('authorization')?.match(/^Bearer (\S+)$/)?.[1];
}

export function sendUnauthorized(response: Response) {
  sendError(response, 401, 'UNAUTHORIZED', 'Inicia sesión de nuevo.');
}

/** Leaves the ID of the token's user in `response.locals.userId`. */
export function requireUser(verify: VerifyToken) {
  return async (request: Request, response: Response, next: NextFunction) => {
    const accessToken = getAccessToken(request);
    const userId = accessToken ? await verify(accessToken) : null;
    if (!userId) {
      sendUnauthorized(response);
      return;
    }
    response.locals.userId = userId;
    next();
  };
}
