import type { Request, Response } from 'express';
import { sendError } from '../middleware/errors.js';
import type { Profile } from '../services/profiles.js';

export type GetProfile = (userId: string) => Promise<Profile | null>;

export function createMeHandler(getProfile: GetProfile) {
  return async (_request: Request, response: Response) => {
    const profile = await getProfile(response.locals.userId);
    if (!profile) {
      sendError(response, 404, 'NOT_FOUND', 'Recurso no encontrado.');
      return;
    }
    response.set('Cache-Control', 'no-store').json(profile);
  };
}
