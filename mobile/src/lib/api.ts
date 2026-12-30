import { z } from 'zod';

const REQUEST_TIMEOUT_MS = 10_000;

const availabilitySchema = z.object({ available: z.boolean() });
const googleLoginSchema = z.object({ registered: z.boolean() });
const loginSchema = z.discriminatedUnion('status', [
  z.object({
    status: z.literal('signed_in'),
    accessToken: z.string(),
    refreshToken: z.string(),
  }),
  z.object({ status: z.literal('unverified'), email: z.string() }),
]);

export class ApiError extends Error {
  constructor(readonly status: number) {
    super('API request failed');
  }
}

async function post<T>(
  path: string,
  body: object,
  schema: z.ZodType<T>,
  accessToken?: string,
) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/v1${path}`, {
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      },
      method: 'POST',
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new ApiError(response.status);
    }
    return schema.parse(await response.json());
  } finally {
    clearTimeout(timeout);
  }
}

export async function isUsernameAvailable(username: string) {
  const result = await post('/auth/username-available', { username }, availabilitySchema);
  return result.available;
}

/** Returns false, and discards the new account, if the login did not match an existing one. */
export async function confirmGoogleLogin(accessToken: string) {
  const result = await post('/auth/google-login', {}, googleLoginSchema, accessToken);
  return result.registered;
}

export function loginWithUsername(username: string, password: string) {
  return post('/auth/login-username', { password, username }, loginSchema);
}
