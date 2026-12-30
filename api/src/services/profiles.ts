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

export type Profile = {
  id: string;
  fullName: string | null;
  username: string | null;
  age: number | null;
};

export async function getProfile(supabase: SupabaseClient, id: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, fullName:full_name, username, age')
    .eq('id', id)
    .maybeSingle<Profile>();

  if (error) {
    throw new Error('Profile lookup failed');
  }
  return data;
}
