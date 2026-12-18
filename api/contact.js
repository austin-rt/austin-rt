// Sends the contact form to CONTACT_TO through Resend. Resend's shared onboarding@resend.dev sender
// delivers only to the Resend account's own address, so CONTACT_TO must be that address.
const { validateContact } = require('./_validate');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const fields = validateContact(req.body);
  if (!fields) return res.status(400).json({ error: 'Name, a valid email and a message are required' });

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'austinrt.io <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO],
      reply_to: fields.email,
      subject: `austinrt.io message from ${fields.name}`,
      text: `${fields.message}\n\n${fields.name} <${fields.email}>`,
    }),
  });
  if (!sent.ok) {
    console.error(`Resend HTTP ${sent.status}: ${await sent.text()}`);
    return res.status(502).json({ error: 'The message could not be sent' });
  }
  return res.status(200).json({ ok: true });
};
