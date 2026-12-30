import type { SupabaseClient } from '@supabase/supabase-js';

export type GoogleLoginResult = 'registered' | 'not_registered' | 'invalid_token';

const NEW_ACCOUNT_WINDOW_MS = 60_000;

/**
 * Supabase creates the account on the first Google sign-in and cannot tell logins from sign-ups.
 * After a login, this removes the account if that same sign-in has just created it.
 */
export async function checkGoogleLogin(
  admin: SupabaseClient,
  accessToken: string,
): Promise<GoogleLoginResult> {
  const { data, error } = await admin.auth.getUser(accessToken);
  if (error && (!error.status || error.status >= 500)) {
    throw new Error('Token check failed');
  }
  if (!data.user) {
    return 'invalid_token';
  }

  const { app_metadata: metadata, created_at: createdAt, id, last_sign_in_at: signedInAt } = data.user;
  const providers: unknown = metadata.providers;
  const isGoogleOnly =
    Array.isArray(providers) && providers.length === 1 && providers[0] === 'google';
  const isNew =
    signedInAt !== undefined &&
    Date.parse(signedInAt) - Date.parse(createdAt) < NEW_ACCOUNT_WINDOW_MS;
  if (!isGoogleOnly || !isNew) {
    return 'registered';
  }

  const { error: deleteError } = await admin.auth.admin.deleteUser(id);
  if (deleteError) {
    throw new Error('Account removal failed');
  }
  return 'not_registered';
}
