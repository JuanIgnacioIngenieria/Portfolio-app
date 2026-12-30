import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../dist/app.js';

async function startApi(t, loginWithUsername) {
  const app = createApp({ isUsernameAvailable: async () => true, loginWithUsername });
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));

  return (body) =>
    fetch(`http://127.0.0.1:${server.address().port}/api/v1/auth/login-username`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
}

test('returns the session tokens and normalizes the username', async (t) => {
  const session = { status: 'signed_in', accessToken: 'access', refreshToken: 'refresh' };
  const post = await startApi(t, async (username, password) =>
    username === 'ana' && password === 'Secreta1' ? session : { status: 'invalid' },
  );

  const response = await post({ username: ' ANA ', password: 'Secreta1' });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), session);
});

test('answers the same to wrong passwords and malformed input', async (t) => {
  const post = await startApi(t, async () => ({ status: 'invalid' }));
  const bodies = [
    { username: 'ana', password: 'wrong' },
    { username: 'a', password: 'wrong' },
    { username: 'ana' },
    { username: 'ana', password: 'x'.repeat(73) },
    {},
  ];

  for (const body of bodies) {
    const response = await post(body);
    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), {
      error: { code: 'INVALID_CREDENTIALS', message: 'Usuario o contraseña incorrectos.' },
    });
  }
});

test('returns the email of an unverified account after a correct password', async (t) => {
  const result = { status: 'unverified', email: 'ana@example.com' };
  const post = await startApi(t, async () => result);
  assert.deepEqual(await (await post({ username: 'ana', password: 'Secreta1' })).json(), result);
});

test('limits repeated attempts', async (t) => {
  const post = await startApi(t, async () => ({ status: 'invalid' }));
  for (let i = 0; i < 10; i += 1) {
    assert.equal((await post({ username: 'ana', password: 'wrong' })).status, 401);
  }
  assert.equal((await post({ username: 'ana', password: 'wrong' })).status, 429);
});
