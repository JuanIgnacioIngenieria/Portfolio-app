import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../dist/app.js';
import { verifyToken } from '../dist/middleware/auth.js';

const profile = { id: 'user-a', fullName: 'Ana', username: 'ana', age: 30 };

async function startApi(t, dependencies) {
  const app = createApp({
    getProfile: async (userId) => (userId === profile.id ? profile : null),
    verifyToken: async (token) => ({ 'token-a': 'user-a', 'token-b': 'user-b' })[token] ?? null,
    ...dependencies,
  });
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  return (authorization, query = '') =>
    fetch(`http://127.0.0.1:${server.address().port}/api/v1/me${query}`, {
      headers: authorization ? { Authorization: authorization } : {},
    });
}

test('returns the profile of the token user', async (t) => {
  const get = await startApi(t);
  const response = await get('Bearer token-a');
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), profile);
});

test('answers 401 without a valid token', async (t) => {
  const get = await startApi(t);
  for (const authorization of [undefined, 'token-a', 'Basic token-a', 'Bearer', 'Bearer bad']) {
    assert.equal((await get(authorization)).status, 401);
  }
});

test('ignores user IDs that do not come from the token', async (t) => {
  const get = await startApi(t);
  assert.equal((await get('Bearer token-b', '?id=user-a&userId=user-a')).status, 404);
});

test('hides failures of the token check', async (t) => {
  const get = await startApi(t, {
    verifyToken: async () => {
      throw new Error('secret detail');
    },
  });
  const response = await get('Bearer token-a');
  assert.equal(response.status, 500);
  assert.doesNotMatch(await response.text(), /secret detail/);
});

test('verifyToken only accepts users and separates invalid tokens from failures', async () => {
  const verify = (data, error = null) =>
    verifyToken({ auth: { getClaims: async () => ({ data, error }) } }, 'token');

  assert.equal(await verify({ claims: { role: 'authenticated', sub: 'user-a' } }), 'user-a');
  assert.equal(await verify({ claims: { role: 'anon', sub: 'user-a' } }), null);
  assert.equal(await verify(null, { status: 400 }), null);
  await assert.rejects(verify(null, { status: 503 }));
});
