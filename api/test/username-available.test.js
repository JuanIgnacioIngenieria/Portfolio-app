import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../dist/app.js';

async function startApi(t, isUsernameAvailable) {
  const server = createApp({ isUsernameAvailable, loginWithUsername: async () => assert.fail() }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));

  return (body) =>
    fetch(`http://127.0.0.1:${server.address().port}/api/v1/auth/username-available`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
}

test('normalizes the username and returns its availability', async (t) => {
  const post = await startApi(t, async (username) => username !== 'taken');

  const free = await post(JSON.stringify({ username: 'free' }));
  assert.equal(free.status, 200);
  assert.deepEqual(await free.json(), { available: true });

  const taken = await post(JSON.stringify({ username: ' TAKEN ' }));
  assert.deepEqual(await taken.json(), { available: false });
});

test('rejects invalid input without querying', async (t) => {
  const post = await startApi(t, async () => assert.fail('should not query'));

  for (const body of ['{}', '{', '{"username":"ab"}', '{"username":"a b c"}', '{"username":1}']) {
    const response = await post(body);
    assert.equal(response.status, 400, body);
    assert.equal((await response.json()).error.code, 'INVALID_REQUEST');
  }
});

test('hides internal error details', async (t) => {
  const post = await startApi(t, async () => {
    throw new Error('secret detail');
  });

  const response = await post(JSON.stringify({ username: 'valid' }));
  const body = await response.text();
  assert.equal(response.status, 500);
  assert.equal(JSON.parse(body).error.code, 'INTERNAL_ERROR');
  assert.ok(!body.includes('secret detail'));
});

test('limits repeated requests', async (t) => {
  const post = await startApi(t, async () => true);
  const body = JSON.stringify({ username: 'valid' });

  for (let i = 0; i < 20; i += 1) {
    assert.equal((await post(body)).status, 200);
  }
  const response = await post(body);
  assert.equal(response.status, 429);
  assert.equal((await response.json()).error.code, 'TOO_MANY_REQUESTS');
});
