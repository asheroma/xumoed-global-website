// Vercel Node function. Never log contact details or return provider responses.
const recipient = 'xumoed.agency@gmail.com';
const email = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;
const line = (value, max) => typeof value === 'string' && value.trim().length > 0 &&
  value.length <= max && !/[\x00-\x1f\x7f\u2028\u2029]/.test(value);

function valid(d) {
  return d && d.consent === true && !d.website &&
    ['en', 'uz', 'ru'].includes(d.locale) &&
    line(d.requestId, 36) && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(d.requestId) &&
    line(d.name, 100) && line(d.phone, 32) && /^\+?[\d ().-]+$/.test(d.phone) &&
    /^\d{7,15}$/.test(d.phone.replace(/\D/g, '')) &&
    (d.email === '' || (line(d.email, 254) && email.test(d.email))) &&
    line(d.pathway, 100) && line(d.destination, 100) &&
    Array.isArray(d.services) && d.services.length <= 8 && d.services.every(s => line(s, 100)) &&
    typeof d.message === 'string' && d.message.length <= 1500 && !d.message.includes('\0');
}

// Per-instance burst guard. Use the deployment firewall for a shared limit.
const attempts = new Map();
function limited(address) {
  const now = Date.now();
  for (const [key, bucket] of attempts) if (bucket.until <= now) attempts.delete(key);
  if (!attempts.has(address)) {
    if (attempts.size >= 4000) return true;
    attempts.set(address, { count: 0, until: now + 60000 });
  }
  return ++attempts.get(address).count > 5;
}

module.exports = async function enquiry(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = code => res.status(code).json({ accepted: false });
  const { RESEND_API_KEY: key, ENQUIRY_FROM: sender } = process.env;
  const ready = Boolean(key && line(sender, 254) && email.test(sender));
  if (req.method === 'GET') return res.status(200).json({ ready });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return fail(405);
  }
  if (!ready) return fail(503);
  if (req.headers.origin !== 'https://' + req.headers.host) return fail(403);
  if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json') return fail(415);
  if (Number(req.headers['content-length']) > 16384) return fail(413);
  let d;
  try {
    d = req.body;
    if (typeof d === 'string') d = JSON.parse(d);
    if (Buffer.byteLength(JSON.stringify(d)) > 16384) return fail(413);
  } catch {
    return fail(400);
  }
  if (!valid(d)) return fail(400);
  if (limited(req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown')) return fail(429);

  const text = [
    'XUMOed Global — consultation request',
    'Website language: ' + d.locale.toUpperCase(),
    'Name: ' + d.name,
    'Phone / WhatsApp: ' + d.phone,
    'Email: ' + (d.email || 'Not provided'),
    'Study plans: ' + d.pathway,
    'Destination: ' + d.destination,
    'Services: ' + (d.services.join(', ') || 'Not specified'),
    'Consent to contact: Yes',
    '', 'Visitor message', d.message || 'No message'
  ].join('\n');
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'consultation/' + d.requestId
      },
      body: JSON.stringify({
        from: 'XUMOed Global <' + sender + '>', to: [recipient],
        subject: 'XUMOed consultation request [' + d.locale.toUpperCase() + ']',
        reply_to: d.email || undefined, text
      })
    });
    if (!response.ok || !line((await response.json()).id, 128)) return fail(502);
    return res.status(202).json({ accepted: true });
  } catch {
    return fail(502);
  }
};

