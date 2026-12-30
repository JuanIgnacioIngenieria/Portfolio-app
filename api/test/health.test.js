import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../dist/app.js';

test('GET /api/v1/health returns ok', async () => {
  const app = createApp({
    isUsernameAvailable: async () => true,
    loginWithUsername: async () => ({ status: 'invalid' }),
  });
  const server = app.listen(0, '127.0.0.1');

  try {
    await new Promise((resolve) => server.once('listening', resolve));
    const address = server.address();
    assert.ok(address && typeof address !== 'string');

    const response = await fetch(`http://127.0.0.1:${address.port}/api/v1/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
