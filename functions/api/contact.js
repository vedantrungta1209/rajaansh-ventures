export async function onRequestPost({ request, env }) {
  const { name, email, interest, message } = await request.json();

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
  }

  const body = `
New enquiry from rajaanshventures.com

Name: ${name}
Email: ${email}
Interest: ${interest || 'Not specified'}

Message:
${message}
  `.trim();

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: 'Rajaansh Ventures Website', email: 'info@rajaanshventures.com' },
      to: [{ email: 'info@rajaanshventures.com', name: 'Rajaansh Ventures' }],
      replyTo: { email, name },
      subject: `New Enquiry: ${interest || 'General'} — ${name}`,
      textContent: body,
    }),
  });

  if (!res.ok) {
    return new Response(JSON.stringify({ error: 'Failed to send' }), { status: 500 });
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200 });
}
