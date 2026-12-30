import type { NextFunction, Request, Response } from 'express';

export function sendError(response: Response, status: number, code: string, message: string) {
  response.status(status).json({ error: { code, message } });
}

export function handleNotFound(_request: Request, response: Response) {
  sendError(response, 404, 'NOT_FOUND', 'Recurso no encontrado.');
}

// Express identifies error handlers by their four parameters.
export function handleError(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction,
) {
  const status = error instanceof Error && 'status' in error ? Number(error.status) : 500;

  if (status >= 400 && status < 500) {
    sendError(response, status, 'INVALID_REQUEST', 'La petición no es válida.');
    return;
  }
  sendError(response, 500, 'INTERNAL_ERROR', 'Ha ocurrido un error. Inténtalo de nuevo.');
}
