import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { createApp } from './app.js';
import { checkGoogleLogin } from './services/google.js';
import { createUsernameLogin } from './services/login.js';
import { isUsernameAvailable } from './services/profiles.js';

const env = z
  .object({
    SUPABASE_URL: z.url(),
    SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
    SUPABASE_SECRET_KEY: z.string().min(1),
    PORT: z.coerce.number().default(3000),
  })
  .parse(process.env);

const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const app = createApp({
  checkGoogleLogin: (accessToken) => checkGoogleLogin(supabase, accessToken),
  isUsernameAvailable: (username) => isUsernameAvailable(supabase, username),
  loginWithUsername: createUsernameLogin(
    supabase,
    env.SUPABASE_URL,
    env.SUPABASE_PUBLISHABLE_KEY,
  ),
});

app.listen(env.PORT, '0.0.0.0');
