import type { SupabaseClient } from '@supabase/supabase-js';

export async function isUsernameAvailable(supabase: SupabaseClient, username: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id')
    .eq('username', username)
    .maybeSingle();

  if (error) {
    throw new Error('Username lookup failed');
  }
  return data === null;
}
