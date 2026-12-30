import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { hasStoredSession, supabase } from '@/lib/supabase';

/** Closes the session if its user was removed. The client already handles revoked sessions. */
async function checkSession() {
  try {
    const { error } = await supabase.auth.getUser();
    if (error?.status === 401 || error?.status === 403) {
      await supabase.auth.signOut({ scope: 'local' });
    }
  } catch {
    // Without connection the session stays open: every request is verified by the server anyway.
  }
}

/** Whether there is an open session, or undefined while it is being read. Use it only once. */
export function useSession() {
  const [isSignedIn, setIsSignedIn] = useState<boolean>();

  useEffect(() => {
    // Reading the storage does not wait for the network, so the app also opens offline.
    hasStoredSession().then((isStored) => setIsSignedIn((current) => current ?? isStored));

    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        setIsSignedIn(false);
      } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        setIsSignedIn(true);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!isSignedIn) {
      return;
    }
    const handleAppState = (state?: string | null) => {
      if (state === 'active') {
        supabase.auth.startAutoRefresh();
        checkSession();
      } else {
        supabase.auth.stopAutoRefresh();
      }
    };
    handleAppState(AppState.currentState);
    const subscription = AppState.addEventListener('change', handleAppState);
    return () => {
      subscription.remove();
      supabase.auth.stopAutoRefresh();
    };
  }, [isSignedIn]);

  return isSignedIn;
}
