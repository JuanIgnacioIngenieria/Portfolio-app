import { createClient } from '@supabase/supabase-js';

import { secureStorage } from '@/lib/secureStorage';

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  process.env.EXPO_PUBLIC_SUPABASE_KEY ?? '',
  {
    auth: {
      detectSessionInUrl: false,
      flowType: 'pkce',
      persistSession: true,
      storage: secureStorage,
    },
  },
);
