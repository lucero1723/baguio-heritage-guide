import assert from 'node:assert/strict';
import test from 'node:test';
import { validateContactForm } from '../src/lib/contact.js';
import { POST } from '../src/pages/api/contact.js';

function validForm(overrides = {}) {
  return new URLSearchParams({
    name: 'Juan dela Cruz',
    email: 'juan@example.com',
    origin: 'Manila',
    topic: 'General visitor inquiry',
    message: 'I would like to know more about visiting Baguio.',
    consent: 'on',
    ...overrides,
  });
}

test('accepts valid inquiry data and trims fields', () => {
  const result = validateContactForm(validForm({ name: '  Juan dela Cruz  ' }));

  assert.equal(result.ok, true);
  assert.equal(result.value.name, 'Juan dela Cruz');
});

test('rejects malformed email addresses and missing consent', () => {
  assert.deepEqual(validateContactForm(validForm({ email: 'not-an-email' })), {
    ok: false,
    reason: 'invalid',
  });
  assert.deepEqual(validateContactForm(validForm({ consent: '' })), {
    ok: false,
    reason: 'invalid',
  });
});

test('rejects honeypot submissions and messages outside the length limit', () => {
  assert.deepEqual(validateContactForm(validForm({ website: 'https://spam.example' })), {
    ok: false,
    reason: 'invalid',
  });
  assert.deepEqual(validateContactForm(validForm({ message: 'Too short.' })), {
    ok: false,
    reason: 'invalid',
  });
});

test('sends a validated inquiry through Resend and redirects after provider success', async () => {
  const originalFetch = globalThis.fetch;
  const originalEnv = {
    apiKey: process.env.RESEND_API_KEY,
    recipient: process.env.CONTACT_TO_EMAIL,
    sender: process.env.RESEND_FROM_EMAIL,
  };
  let sentPayload;

  process.env.RESEND_API_KEY = 're_test_placeholder';
  process.env.CONTACT_TO_EMAIL = 'desk@example.com';
  process.env.RESEND_FROM_EMAIL = 'no-reply@example.com';
  globalThis.fetch = async (_url, options) => {
    sentPayload = JSON.parse(options.body);
    return new Response(JSON.stringify({ id: 'mock-email-id' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };

  try {
    const response = await POST({
      request: new Request('https://example.test/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: validForm().toString(),
      }),
    });

    assert.equal(response.status, 303);
    assert.equal(response.headers.get('location'), 'https://example.test/thanks');
    assert.equal(sentPayload.to[0], 'desk@example.com');
    assert.equal(sentPayload.reply_to, 'juan@example.com');
    assert.match(sentPayload.text, /Baguio/);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalEnv.apiKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = originalEnv.apiKey;
    if (originalEnv.recipient === undefined) delete process.env.CONTACT_TO_EMAIL;
    else process.env.CONTACT_TO_EMAIL = originalEnv.recipient;
    if (originalEnv.sender === undefined) delete process.env.RESEND_FROM_EMAIL;
    else process.env.RESEND_FROM_EMAIL = originalEnv.sender;
  }
});

test('rejects invalid submissions without calling the email provider', async () => {
  const originalFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = async () => {
    fetchCalled = true;
    throw new Error('The provider must not be called for invalid data.');
  };

  try {
    const response = await POST({
      request: new Request('https://example.test/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: validForm({ email: 'not-an-email' }).toString(),
      }),
    });

    assert.equal(response.status, 303);
    assert.equal(response.headers.get('location'), 'https://example.test/error');
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
