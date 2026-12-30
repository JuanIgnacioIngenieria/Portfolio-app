import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type LoginResult =
  | { status: 'signed_in'; accessToken: string; refreshToken: string }
  | { status: 'unverified'; email: string }
  | { status: 'invalid' };

// Unknown usernames follow the same path, so response times do not reveal them.
const UNKNOWN_EMAIL = 'unknown@example.invalid';

async function findEmail(admin: SupabaseClient, username: string) {
  const { data: profile, error } = await admin
    .from('profiles')
    .select('id')
    .eq('username', username)
    .maybeSingle();
  if (error) {
    throw new Error('Profile lookup failed');
  }
  const { data } = await admin.auth.admin.getUserById(
    profile?.id ?? '00000000-0000-4000-8000-000000000000',
  );
  return data.user?.email ?? UNKNOWN_EMAIL;
}

export function createUsernameLogin(admin: SupabaseClient, url: string, publishableKey: string) {
  return async (username: string, password: string): Promise<LoginResult> => {
    const email = await findEmail(admin, username);

    // One client per login: signing in with the shared client would change its permissions.
    const client = createClient(url, publishableKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data, error } = await client.auth.signInWithPassword({ email, password });

    if (data.session) {
      return {
        status: 'signed_in',
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
      };
    }
    if (error?.code === 'email_not_confirmed') {
      return { status: 'unverified', email };
    }
    if (error?.code === 'invalid_credentials') {
      return { status: 'invalid' };
    }
    throw new Error('Sign in failed');
  };
}
