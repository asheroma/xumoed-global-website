const test = require('node:test');
const assert = require('node:assert/strict');
const enquiry = require('../api/enquiry.js');

const data = {
  name: 'Example', phone: '+60 123456789', email: 'example@example.org',
  pathway: 'Oliy ta’lim', services: ['Turar joy'], destination: 'Malayziya',
  message: 'Example', locale: 'uz', consent: true, website: '',
  requestId: '12345678-1234-4abc-abcd-123456789012'
};
async function call(body = data, method = 'POST', headers = {}) {
  const result = {};
  await enquiry({ method, body, headers: {
    origin: 'https://example.org', host: 'example.org', 'content-type': 'application/json',
    'x-real-ip': '127.0.0.1', ...headers
  } }, {
    setHeader() {},
    status(code) { result.code = code; return this; },
    json(value) { result.value = value; }
  });
  return result;
}

test('consultations use only a fixed inbox and require provider acceptance', async t => {
  delete process.env.RESEND_API_KEY;
  delete process.env.ENQUIRY_FROM;
  let accepted = false;
  const send = t.mock.method(globalThis, 'fetch', async () => Response.json(accepted ? { id: 'demo' } : {}));
  assert.equal((await call(data, 'GET')).value.ready, false);
  assert.equal((await call()).code, 503);
  process.env.RESEND_API_KEY = 'test';
  process.env.ENQUIRY_FROM = 'forms@example.org';
  assert.equal((await call(data, 'GET')).value.ready, true);
  assert.equal((await call(data, 'PUT')).code, 405);
  assert.equal((await call(data, 'POST', { origin: 'https://other.example.org' })).code, 403);
  assert.equal((await call(data, 'POST', { 'content-type': 'text/plain' })).code, 415);
  assert.equal((await call('invalid')).code, 400);
  for (const change of [{ consent: false }, { phone: '1' }, { name: '' },
    { email: 'bad\naddress' }, { website: 'bot' }, { message: 'x'.repeat(1501) },
    { services: [false] }, { requestId: 'invalid' }, { locale: 'other' }]) {
    assert.equal((await call({ ...data, ...change })).code, 400);
  }
  assert.equal(send.mock.callCount(), 0);
  assert.equal((await call()).code, 502);
  accepted = true;
  const result = await call({ ...data, to: 'ignored@example.org' });
  assert.deepEqual(result, { code: 202, value: { accepted: true } });
  const [first, second] = send.mock.calls.map(c => c.arguments[1]);
  assert.equal(first.headers['Idempotency-Key'], second.headers['Idempotency-Key']);
  const mail = JSON.parse(second.body);
  assert.deepEqual(mail.to, ['xumoed.agency@gmail.com']);
  assert.equal(mail.reply_to, data.email);
  assert.ok(mail.text.includes(data.pathway));
  for (let n = 0; n < 3; n++) await call();
  assert.equal((await call()).code, 429);
});
