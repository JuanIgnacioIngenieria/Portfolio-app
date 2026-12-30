import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../dist/app.js';
import { checkGoogleLogin } from '../dist/services/google.js';

const CREATED_AT = '2026-01-01T10:00:00.000Z';

function createAdmin({ user = null, error = null, deleteError = null }) {
  const deleted = [];
  return {
    deleted,
    auth: {
      getUser: async () => ({ data: { user }, error }),
      admin: {
        deleteUser: async (id) => {
          deleted.push(id);
          return { error: deleteError };
        },
      },
    },
  };
}

function createUser(providers, signedInAt) {
  return {
    id: 'user-id',
    app_metadata: { providers },
    created_at: CREATED_AT,
    last_sign_in_at: signedInAt,
  };
}

const FIRST_SIGN_IN = '2026-01-01T10:00:03.000Z';
const LATER_SIGN_IN = '2026-01-02T10:00:00.000Z';

test('removes an account created by the login itself', async () => {
  const admin = createAdmin({ user: createUser(['google'], FIRST_SIGN_IN) });
  assert.equal(await checkGoogleLogin(admin, 'token'), 'not_registered');
  assert.deepEqual(admin.deleted, ['user-id']);
});

test('never removes accounts that already existed or have a password', async () => {
  for (const user of [
    createUser(['google'], LATER_SIGN_IN),
    createUser(['email', 'google'], FIRST_SIGN_IN),
    createUser(['email'], FIRST_SIGN_IN),
    createUser(undefined, FIRST_SIGN_IN),
    createUser(['google'], undefined),
  ]) {
    const admin = createAdmin({ user });
    assert.equal(await checkGoogleLogin(admin, 'token'), 'registered');
    assert.deepEqual(admin.deleted, []);
  }
});

test('separates invalid tokens from service failures', async () => {
  assert.equal(
    await checkGoogleLogin(createAdmin({ error: { status: 403 } }), 'token'),
    'invalid_token',
  );
  await assert.rejects(checkGoogleLogin(createAdmin({ error: { status: 500 } }), 'token'));
  await assert.rejects(
    checkGoogleLogin(
      createAdmin({ user: createUser(['google'], FIRST_SIGN_IN), deleteError: { status: 500 } }),
      'token',
    ),
  );
});

test('the endpoint requires a valid token', async (t) => {
  const app = createApp({
    checkGoogleLogin: async (token) => (token === 'good' ? 'not_registered' : 'invalid_token'),
    isUsernameAvailable: async () => true,
    loginWithUsername: async () => ({ status: 'invalid' }),
  });
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const post = (headers) =>
    fetch(`http://127.0.0.1:${server.address().port}/api/v1/auth/google-login`, {
      method: 'POST',
      headers,
    });

  assert.equal((await post({})).status, 401);
  assert.equal((await post({ Authorization: 'Bearer bad' })).status, 401);
  const response = await post({ Authorization: 'Bearer good' });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { registered: false });
});
