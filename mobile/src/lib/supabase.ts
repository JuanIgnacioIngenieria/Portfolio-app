import { createClient } from '@supabase/supabase-js';

import { secureStorage } from '@/lib/secureStorage';

const SESSION_KEY = 'session';
const PENDING_SESSION_KEY = 'pending-session';

function createAuthClient(storageKey: string) {
  return createClient(
    process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
    process.env.EXPO_PUBLIC_SUPABASE_KEY ?? '',
    {
      auth: {
        autoRefreshToken: storageKey === SESSION_KEY,
        detectSessionInUrl: false,
        flowType: 'pkce',
        persistSession: true,
        storage: secureStorage,
        storageKey,
      },
    },
  );
}

/** Its session is the one that opens the app. */
export const supabase = createAuthClient(SESSION_KEY);

/** Holds sessions that must not open the app yet: password recovery and unconfirmed Google logins. */
export const pendingAuth = createAuthClient(PENDING_SESSION_KEY).auth;

export async function hasStoredSession() {
  try {
    return (await secureStorage.getItem(SESSION_KEY)) !== null;
  } catch {
    return false;
  }
}

/** Forgets the pending session on this device without revoking it. */
export function clearPendingSession() {
  return secureStorage.removeItem(PENDING_SESSION_KEY);
}
