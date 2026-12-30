import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

import {
  ApiError,
  confirmGoogleLogin,
  isUsernameAvailable,
  loginWithUsername,
} from '@/lib/api';
import { emailSchema, type Registration, type RegistrationErrors } from '@/lib/registration';
import { clearPendingSession, pendingAuth, supabase } from '@/lib/supabase';

const GENERIC_ERROR = 'No hemos podido completar la operación. Inténtalo de nuevo.';
const RATE_LIMIT_ERROR = 'Demasiados intentos. Espera un momento y vuelve a probar.';

const CREDENTIALS_ERROR = 'Usuario o contraseña incorrectos.';
const NO_GOOGLE_ACCOUNT_ERROR = 'No se ha encontrado ningún usuario con este correo.';

type AuthError = { code?: string; status?: number };

function toMessage(error: AuthError) {
  return error.status === 429 ? RATE_LIMIT_ERROR : GENERIC_ERROR;
}

/** Returns null on success, or the errors to show. */
export async function registerAccount({
  age,
  email,
  fullName,
  password,
  username,
}: Registration): Promise<{ fields?: RegistrationErrors; form?: string } | null> {
  try {
    if (!(await isUsernameAvailable(username))) {
      return { fields: { username: 'Este nombre de usuario no está disponible.' } };
    }
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { age, full_name: fullName, username } },
    });
    // An email that already has an account must look the same as a new one.
    if (!error || error.code === 'user_already_exists' || error.code === 'email_exists') {
      return null;
    }
    if (error.code === 'weak_password') {
      return { fields: { password: 'Elige una contraseña más segura.' } };
    }
    return { form: toMessage(error) };
  } catch {
    return { form: GENERIC_ERROR };
  }
}

/** Returns null on success, or the message to show. */
export async function verifyEmailCode(email: string, token: string) {
  try {
    const { error } = await supabase.auth.verifyOtp({ email, token, type: 'email' });
    if (!error) {
      return null;
    }
    return error.code === 'otp_expired'
      ? 'El código no es válido o ha caducado.'
      : toMessage(error);
  } catch {
    return GENERIC_ERROR;
  }
}

/** Returns null on success, or the message to show. */
export async function resendEmailCode(email: string) {
  try {
    const { error } = await supabase.auth.resend({ email, type: 'signup' });
    return error ? toMessage(error) : null;
  } catch {
    return GENERIC_ERROR;
  }
}

type SignInResult =
  | { status: 'signed_in' }
  | { status: 'unverified'; email: string }
  | { status: 'error'; message: string };

async function signInWithEmail(email: string, password: string): Promise<SignInResult> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (!error) {
    return { status: 'signed_in' };
  }
  if (error.code === 'email_not_confirmed') {
    return { status: 'unverified', email };
  }
  const isRejected = error.code === 'invalid_credentials' || error.code === 'validation_failed';
  return { status: 'error', message: isRejected ? CREDENTIALS_ERROR : toMessage(error) };
}

async function signInWithUsername(username: string, password: string): Promise<SignInResult> {
  const result = await loginWithUsername(username, password);
  if (result.status === 'unverified') {
    return result;
  }
  const { error } = await supabase.auth.setSession({
    access_token: result.accessToken,
    refresh_token: result.refreshToken,
  });
  return error ? { status: 'error', message: GENERIC_ERROR } : { status: 'signed_in' };
}

export async function signIn(rawIdentifier: string, password: string): Promise<SignInResult> {
  const identifier = rawIdentifier.trim().toLowerCase();
  if (!identifier || !password) {
    return { status: 'error', message: 'Introduce tu usuario y tu contraseña.' };
  }

  try {
    const result = identifier.includes('@')
      ? await signInWithEmail(identifier, password)
      : await signInWithUsername(identifier, password);
    if (result.status === 'unverified') {
      // The sign-up code may have expired. If this fails, the screen allows resending it.
      await resendEmailCode(result.email);
    }
    return result;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return { status: 'error', message: CREDENTIALS_ERROR };
    }
    return {
      status: 'error',
      message: error instanceof ApiError ? toMessage(error) : GENERIC_ERROR,
    };
  }
}

type GoogleResult =
  | { status: 'signed_in' }
  | { status: 'cancelled' }
  | { status: 'error'; message: string };

async function isExistingAccount(accessToken: string) {
  let isRegistered = false;
  try {
    isRegistered = await confirmGoogleLogin(accessToken);
    return isRegistered;
  } finally {
    if (!isRegistered) {
      await pendingAuth.signOut({ scope: 'local' });
    }
  }
}

/** Only the sign-up screen may create accounts. */
export async function continueWithGoogle(intent: 'login' | 'register'): Promise<GoogleResult> {
  const failure: GoogleResult = { status: 'error', message: GENERIC_ERROR };
  try {
    const redirectTo = Linking.createURL('auth/callback');
    const { data, error } = await pendingAuth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo, skipBrowserRedirect: true },
    });
    if (error || !data.url) {
      return failure;
    }

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
    if (result.type !== 'success') {
      return { status: 'cancelled' };
    }
    const params = new URL(result.url).searchParams;
    if (params.get('error') === 'access_denied') {
      return { status: 'cancelled' };
    }
    const code = params.get('code');
    if (!code) {
      return failure;
    }
    const exchange = await pendingAuth.exchangeCodeForSession(code);
    if (exchange.error) {
      return failure;
    }
    const { session } = exchange.data;
    if (intent === 'login' && !(await isExistingAccount(session.access_token))) {
      return { status: 'error', message: NO_GOOGLE_ACCOUNT_ERROR };
    }
    const { error: sessionError } = await supabase.auth.setSession(session);
    await clearPendingSession();
    return sessionError ? failure : { status: 'signed_in' };
  } catch {
    return failure;
  }
}

/** Returns null once requested, or the message to show. */
export async function sendRecoveryLink(rawEmail: string) {
  const email = emailSchema.safeParse(rawEmail);
  if (!email.success) {
    return 'Introduce un correo válido.';
  }
  try {
    const { error } = await pendingAuth.resetPasswordForEmail(email.data, {
      redirectTo: Linking.createURL('auth/reset'),
    });
    // Some errors only happen for existing accounts, so only connection failures are shown.
    return error && !error.status ? GENERIC_ERROR : null;
  } catch {
    return GENERIC_ERROR;
  }
}

/**
 * Opens the temporary session of a recovery link, which replaces any other on this device.
 * Returns false if the link is not valid.
 */
export async function openRecoveryLink(code: string) {
  try {
    const { error } = await pendingAuth.exchangeCodeForSession(code);
    if (error) {
      return false;
    }
    await supabase.auth.signOut({ scope: 'local' });
    return true;
  } catch {
    return false;
  }
}

/** Saves the password and closes every session. Returns null, or the message to show. */
export async function saveNewPassword(password: string) {
  try {
    const { error } = await pendingAuth.updateUser({ password });
    if (error?.code === 'same_password') {
      return 'Elige una contraseña distinta de la anterior.';
    }
    if (error?.code === 'weak_password') {
      return 'Elige una contraseña más segura.';
    }
    if (error) {
      return toMessage(error);
    }
    await pendingAuth.signOut();
    return null;
  } catch {
    return GENERIC_ERROR;
  }
}

/** Returns null on success, or the message to show. */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    return error ? toMessage(error) : null;
  } catch {
    return GENERIC_ERROR;
  }
}
