import { openAuthSessionAsync } from 'expo-web-browser';

import { ApiError, confirmGoogleLogin, isUsernameAvailable, loginWithUsername } from '@/lib/api';
import {
  continueWithGoogle,
  openRecoveryLink,
  registerAccount,
  resendEmailCode,
  saveNewPassword,
  sendRecoveryLink,
  signIn,
  signOut as closeSession,
  verifyEmailCode,
} from '@/lib/auth';
import { clearPendingSession, pendingAuth, supabase } from '@/lib/supabase';

jest.mock('expo-linking', () => ({
  createURL: (path: string) => `exp://127.0.0.1:8081/--/${path}`,
}));
jest.mock('expo-web-browser', () => ({ openAuthSessionAsync: jest.fn() }));
jest.mock('@/lib/api', () => ({
  ...jest.requireActual('@/lib/api'),
  confirmGoogleLogin: jest.fn(),
  isUsernameAvailable: jest.fn(),
  loginWithUsername: jest.fn(),
}));
jest.mock('@/lib/supabase', () => ({
  clearPendingSession: jest.fn(),
  pendingAuth: {
    exchangeCodeForSession: jest.fn(),
    resetPasswordForEmail: jest.fn(),
    signInWithOAuth: jest.fn(),
    signOut: jest.fn(),
    updateUser: jest.fn(),
  },
  supabase: {
    auth: {
      resend: jest.fn(),
      setSession: jest.fn(),
      signInWithPassword: jest.fn(),
      signOut: jest.fn(),
      signUp: jest.fn(),
      verifyOtp: jest.fn(),
    },
  },
}));

const checkUsername = jest.mocked(isUsernameAvailable);
const signUp = supabase.auth.signUp as jest.Mock;
const verifyOtp = supabase.auth.verifyOtp as jest.Mock;
const resend = supabase.auth.resend as jest.Mock;
const signInWithPassword = supabase.auth.signInWithPassword as jest.Mock;
const signInWithOAuth = pendingAuth.signInWithOAuth as jest.Mock;
const openBrowser = openAuthSessionAsync as jest.Mock;
const setSession = supabase.auth.setSession as jest.Mock;
const resetPassword = pendingAuth.resetPasswordForEmail as jest.Mock;
const exchangeCode = pendingAuth.exchangeCodeForSession as jest.Mock;
const updateUser = pendingAuth.updateUser as jest.Mock;
const signOut = supabase.auth.signOut as jest.Mock;
const pendingSignOut = pendingAuth.signOut as jest.Mock;
const confirmGoogle = jest.mocked(confirmGoogleLogin);
const usernameLogin = jest.mocked(loginWithUsername);

const registration = {
  age: 30,
  email: 'ana@example.com',
  fullName: 'Ana Pérez',
  password: 'secreta123',
  username: 'ana',
};

beforeEach(() => {
  jest.resetAllMocks();
  checkUsername.mockResolvedValue(true);
});

describe('registerAccount', () => {
  it('sends the profile data with the sign up', async () => {
    signUp.mockResolvedValue({ error: null });

    expect(await registerAccount(registration)).toBeNull();
    expect(signUp).toHaveBeenCalledWith({
      email: 'ana@example.com',
      password: 'secreta123',
      options: { data: { age: 30, full_name: 'Ana Pérez', username: 'ana' } },
    });
  });

  it('does not sign up when the username is taken', async () => {
    checkUsername.mockResolvedValue(false);

    expect(await registerAccount(registration)).toEqual({
      fields: { username: expect.any(String) },
    });
    expect(signUp).not.toHaveBeenCalled();
  });

  it('does not reveal that an email already has an account', async () => {
    signUp.mockResolvedValue({ error: { code: 'user_already_exists', status: 422 } });
    expect(await registerAccount(registration)).toBeNull();
  });

  it('shows generic errors without internal details', async () => {
    signUp.mockResolvedValue({ error: { message: 'internal detail', status: 500 } });
    const result = await registerAccount(registration);
    expect(result?.form).toEqual(expect.any(String));
    expect(result?.form).not.toContain('internal detail');

    checkUsername.mockRejectedValue(new Error('network'));
    expect(await registerAccount(registration)).toEqual({ form: expect.any(String) });
  });
});

describe('email code', () => {
  it('verifies a valid code', async () => {
    verifyOtp.mockResolvedValue({ error: null });

    expect(await verifyEmailCode('ana@example.com', '123456')).toBeNull();
    expect(verifyOtp).toHaveBeenCalledWith({
      email: 'ana@example.com',
      token: '123456',
      type: 'email',
    });
  });

  it('reports wrong or expired codes', async () => {
    verifyOtp.mockResolvedValue({ error: { code: 'otp_expired', status: 403 } });
    expect(await verifyEmailCode('ana@example.com', '000000')).toContain('caducado');
  });

  it('reports the rate limit when resending', async () => {
    resend.mockResolvedValue({ error: { status: 429 } });
    expect(await resendEmailCode('ana@example.com')).toContain('Demasiados intentos');
  });
});

describe('signIn', () => {
  const credentialsError = { status: 'error', message: 'Usuario o contraseña incorrectos.' };

  it('signs in with email directly in Supabase', async () => {
    signInWithPassword.mockResolvedValue({ error: null });

    expect(await signIn(' Ana@Example.com ', 'secreta123')).toEqual({ status: 'signed_in' });
    expect(signInWithPassword).toHaveBeenCalledWith({
      email: 'ana@example.com',
      password: 'secreta123',
    });
    expect(usernameLogin).not.toHaveBeenCalled();
  });

  it('signs in with username through the API', async () => {
    usernameLogin.mockResolvedValue({ status: 'signed_in', accessToken: 'a', refreshToken: 'r' });
    setSession.mockResolvedValue({ error: null });

    expect(await signIn('Ana', 'secreta123')).toEqual({ status: 'signed_in' });
    expect(setSession).toHaveBeenCalledWith({ access_token: 'a', refresh_token: 'r' });
    expect(signInWithPassword).not.toHaveBeenCalled();
  });

  it('shows the same error for wrong email and username credentials', async () => {
    signInWithPassword.mockResolvedValue({ error: { code: 'invalid_credentials', status: 400 } });
    usernameLogin.mockRejectedValue(new ApiError(401));

    expect(await signIn('ana@example.com', 'x')).toEqual(credentialsError);
    expect(await signIn('ana', 'x')).toEqual(credentialsError);
  });

  it('sends a new code to unverified accounts', async () => {
    const unverified = { status: 'unverified' as const, email: 'ana@example.com' };
    signInWithPassword.mockResolvedValue({ error: { code: 'email_not_confirmed', status: 400 } });
    usernameLogin.mockResolvedValue(unverified);
    resend.mockResolvedValue({ error: null });

    expect(await signIn('ana@example.com', 'secreta123')).toEqual(unverified);
    expect(await signIn('ana', 'secreta123')).toEqual(unverified);
    expect(resend).toHaveBeenCalledTimes(2);
  });

  it('distinguishes rate limits and connection failures from wrong credentials', async () => {
    usernameLogin.mockRejectedValueOnce(new ApiError(429));
    expect(await signIn('ana', 'x')).toMatchObject({
      message: expect.stringContaining('Demasiados intentos'),
    });
    usernameLogin.mockRejectedValueOnce(new Error('network'));
    expect(await signIn('ana', 'x')).not.toEqual(credentialsError);
  });

  it('requires both fields', async () => {
    expect((await signIn(' ', 'x')).status).toBe('error');
    expect((await signIn('ana', '')).status).toBe('error');
    expect(usernameLogin).not.toHaveBeenCalled();
  });
});

describe('password recovery', () => {
  it('requests the link with the address that opens the app', async () => {
    resetPassword.mockResolvedValue({ error: null });

    expect(await sendRecoveryLink(' Ana@Example.com ')).toBeNull();
    expect(resetPassword).toHaveBeenCalledWith('ana@example.com', {
      redirectTo: 'exp://127.0.0.1:8081/--/auth/reset',
    });
  });

  it('answers the same when Supabase rejects the request', async () => {
    resetPassword.mockResolvedValue({ error: { status: 429 } });
    expect(await sendRecoveryLink('ana@example.com')).toBeNull();
  });

  it('reports invalid emails and connection failures', async () => {
    expect(await sendRecoveryLink('ana')).toEqual(expect.any(String));
    expect(resetPassword).not.toHaveBeenCalled();

    resetPassword.mockResolvedValue({ error: { status: 0 } });
    expect(await sendRecoveryLink('ana@example.com')).toEqual(expect.any(String));
  });

  it('detects expired links', async () => {
    exchangeCode.mockResolvedValueOnce({ error: null });
    expect(await openRecoveryLink('code')).toBe(true);
    expect(signOut).toHaveBeenCalledTimes(1);
    exchangeCode.mockResolvedValueOnce({ error: { status: 400 } });
    expect(await openRecoveryLink('code')).toBe(false);
    expect(signOut).toHaveBeenCalledTimes(1);
  });

  it('closes every session only after saving the password', async () => {
    updateUser.mockResolvedValueOnce({ error: { code: 'same_password', status: 422 } });
    expect(await saveNewPassword('secreta123')).toContain('distinta');
    expect(pendingSignOut).not.toHaveBeenCalled();

    updateUser.mockResolvedValueOnce({ error: null });
    expect(await saveNewPassword('secreta456')).toBeNull();
    expect(pendingSignOut).toHaveBeenCalledWith();
  });
});

describe('continueWithGoogle', () => {
  const redirectTo = 'exp://127.0.0.1:8081/--/auth/callback';
  const session = { access_token: 'token', refresh_token: 'refresh' };
  const returnWith = (query: string) =>
    openBrowser.mockResolvedValue({ type: 'success', url: `${redirectTo}?${query}` });

  beforeEach(() => {
    setSession.mockResolvedValue({ error: null });
    signInWithOAuth.mockResolvedValue({ data: { url: 'https://auth.example' }, error: null });
  });

  it('exchanges the returned code for a session', async () => {
    returnWith('code=abc');
    exchangeCode.mockResolvedValue({ data: { session }, error: null });

    expect(await continueWithGoogle('register')).toEqual({ status: 'signed_in' });
    expect(signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: { redirectTo, skipBrowserRedirect: true },
    });
    expect(openBrowser).toHaveBeenCalledWith('https://auth.example', redirectTo);
    expect(exchangeCode).toHaveBeenCalledWith('abc');
    expect(confirmGoogle).not.toHaveBeenCalled();
    expect(setSession).toHaveBeenCalledWith(session);
    expect(clearPendingSession).toHaveBeenCalled();
  });

  it('stays silent when the user cancels', async () => {
    openBrowser.mockResolvedValue({ type: 'cancel' });
    expect(await continueWithGoogle('register')).toEqual({ status: 'cancelled' });

    returnWith('error=access_denied');
    expect(await continueWithGoogle('register')).toEqual({ status: 'cancelled' });
    expect(exchangeCode).not.toHaveBeenCalled();
  });

  it('reports a generic error for any other failure', async () => {
    const failure = { status: 'error', message: expect.any(String) };

    returnWith('error=server_error');
    expect(await continueWithGoogle('register')).toEqual(failure);

    returnWith('code=abc');
    exchangeCode.mockResolvedValue({ error: { status: 400 } });
    expect(await continueWithGoogle('register')).toEqual(failure);

    openBrowser.mockRejectedValue(new Error('busy'));
    expect(await continueWithGoogle('register')).toEqual(failure);

    signInWithOAuth.mockResolvedValue({ data: { url: null }, error: { status: 400 } });
    expect(await continueWithGoogle('register')).toEqual(failure);
  });

  describe('from the login screen', () => {
    beforeEach(() => {
      returnWith('code=abc');
      exchangeCode.mockResolvedValue({
        data: { session },
        error: null,
      });
    });

    it('enters with an existing account', async () => {
      confirmGoogle.mockResolvedValue(true);
      expect(await continueWithGoogle('login')).toEqual({ status: 'signed_in' });
      expect(confirmGoogle).toHaveBeenCalledWith('token');
      expect(pendingSignOut).not.toHaveBeenCalled();
    });

    it('rejects unknown accounts and leaves no session', async () => {
      confirmGoogle.mockResolvedValue(false);
      expect(await continueWithGoogle('login')).toMatchObject({
        message: expect.stringContaining('No se ha encontrado ningún usuario'),
      });
      expect(pendingSignOut).toHaveBeenCalledWith({ scope: 'local' });
      expect(setSession).not.toHaveBeenCalled();
    });

    it('leaves no session when the check fails', async () => {
      confirmGoogle.mockRejectedValue(new ApiError(500));
      expect((await continueWithGoogle('login')).status).toBe('error');
      expect(pendingSignOut).toHaveBeenCalledWith({ scope: 'local' });
      expect(setSession).not.toHaveBeenCalled();
    });
  });
});

describe('signOut', () => {
  it('closes only this session and reports failures', async () => {
    signOut.mockResolvedValueOnce({ error: null });
    expect(await closeSession()).toBeNull();
    expect(signOut).toHaveBeenCalledWith({ scope: 'local' });

    signOut.mockResolvedValueOnce({ error: { status: 500 } });
    expect(await closeSession()).toEqual(expect.any(String));
  });
});
