import { Resend } from 'resend';
import { isValidEmail, validateContactForm } from '../../lib/contact.js';

export const prerender = false;

const maxBodyBytes = 16_384;

function redirectTo(path, request) {
  return new Response(null, {
    status: 303,
    headers: {
      Location: new URL(path, request.url).toString(),
      'Cache-Control': 'no-store',
    },
  });
}

export async function POST({ request }) {
  const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/x-www-form-urlencoded') {
    return redirectTo('/error', request);
  }

  const declaredLength = Number(request.headers.get('content-length') ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > maxBodyBytes) {
    return redirectTo('/error', request);
  }

  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > maxBodyBytes) {
    return redirectTo('/error', request);
  }

  const result = validateContactForm(new URLSearchParams(body));
  if (!result.ok) return redirectTo('/error', request);

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !recipient || !isValidEmail(recipient) || !sender || !isValidEmail(sender)) {
    console.error('Contact form email configuration is incomplete or invalid.');
    return redirectTo('/error', request);
  }

  let delivery;
  try {
    const resend = new Resend(apiKey);
    delivery = await resend.emails.send({
      from: sender,
      to: [recipient],
      replyTo: result.value.email,
      subject: `Baguio visitor inquiry: ${result.value.topic}`,
      text: [
        `Name: ${result.value.name}`,
        `Email: ${result.value.email}`,
        `Travelling from: ${result.value.origin || 'Not provided'}`,
        `Topic: ${result.value.topic}`,
        '',
        result.value.message,
      ].join('\n'),
    });
  } catch (error) {
    console.error(
      'Resend request failed:',
      error instanceof Error ? error.message : 'Unknown delivery error.',
    );
    return redirectTo('/error', request);
  }

  const { data, error } = delivery;
  if (error || !data?.id) {
    console.error('Resend could not deliver a visitor inquiry:', error?.message ?? 'No message ID returned.');
    return redirectTo('/error', request);
  }

  return redirectTo('/thanks', request);
}
