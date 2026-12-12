import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import authCtrl from '../server/controller/auth.controller.js';
import User from '../server/models/user.model.js';
import config from '../client/config/config.js';

function mockResponse() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
    send(body) {
      this.body = body;
      return this;
    }
  };
}

test('signin returns a token and public user for valid credentials', async () => {
  const originalFindOne = User.findOne;
  User.findOne = async () => ({
    _id: { toString: () => 'user-123' },
    name: 'Test User',
    email: 'test@example.com',
    role: 'user',
    authenticate: (password) => password === 'password123',
    isModified: () => false
  });

  try {
    const req = { body: { email: ' TEST@EXAMPLE.COM ', password: 'password123' } };
    const res = mockResponse();

    await authCtrl.signin(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.user._id, 'user-123');
    assert.equal(res.body.user.role, 'user');
    assert.equal(typeof res.body.token, 'string');
  } finally {
    User.findOne = originalFindOne;
  }
});

test('signin rejects an unknown user or incorrect password', async () => {
  const originalFindOne = User.findOne;
  User.findOne = async () => null;

  try {
    const res = mockResponse();
    await authCtrl.signin(
      { body: { email: 'missing@example.com', password: 'password123' } },
      res
    );

    assert.equal(res.statusCode, 401);
    assert.deepEqual(res.body, { error: "Email and password don't match." });
  } finally {
    User.findOne = originalFindOne;
  }
});

test('requireAdmin allows administrators', () => {
  const res = mockResponse();
  let nextCalled = false;

  authCtrl.requireAdmin({ auth: { role: 'admin' } }, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
});

test('requireAdmin rejects non-administrators', () => {
  const res = mockResponse();
  let nextCalled = false;

  authCtrl.requireAdmin({ auth: { role: 'user' } }, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 403);
  assert.equal(nextCalled, false);
  assert.deepEqual(res.body, { error: 'Administrator access is required.' });
});

test('hasAuthorization allows the profile owner', () => {
  const res = mockResponse();
  let nextCalled = false;

  authCtrl.hasAuthorization(
    {
      auth: { _id: 'user-123', role: 'user' },
      profile: { _id: { toString: () => 'user-123' } }
    },
    res,
    () => { nextCalled = true; }
  );

  assert.equal(nextCalled, true);
});

test('hasAuthorization allows administrators to modify another user', () => {
  const res = mockResponse();
  let nextCalled = false;

  authCtrl.hasAuthorization(
    {
      auth: { _id: 'admin-123', role: 'admin' },
      profile: { _id: { toString: () => 'user-123' } }
    },
    res,
    () => { nextCalled = true; }
  );

  assert.equal(nextCalled, true);
});

test('hasAuthorization rejects an unauthorized user', () => {
  const res = mockResponse();
  let nextCalled = false;

  authCtrl.hasAuthorization(
    {
      auth: { _id: 'user-456', role: 'user' },
      profile: { _id: { toString: () => 'user-123' } }
    },
    res,
    () => { nextCalled = true; }
  );

  assert.equal(res.statusCode, 403);
  assert.equal(nextCalled, false);
  assert.deepEqual(res.body, { error: 'You are not authorized to modify this user.' });
});

test('requireSignin accepts a valid bearer token', async () => {
  const secret = config.jwtSecret || 'jwt-secret-not-configured';
  const token = jwt.sign({ _id: 'user-123', role: 'user' }, secret, { expiresIn: '8h' });
  const req = {
    headers: { authorization: `Bearer ${token}` },
    cookies: {}
  };
  const res = mockResponse();

  await new Promise((resolve, reject) => {
    authCtrl.requireSignin(req, res, (error) => {
      if (error) reject(error);
      else resolve();
    });
  });

  assert.equal(req.auth._id, 'user-123');
});
