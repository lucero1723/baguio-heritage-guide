export const contactTopics = [
  'General visitor inquiry',
  'Festival schedule & dates',
  'Accessibility & mobility needs',
  'Guide, weaver or artisan contact',
  'Feedback on this guide',
];

const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const fieldNames = ['name', 'email', 'origin', 'topic', 'message', 'website', 'consent'];

export function isValidEmail(email) {
  return emailPattern.test(email);
}

export function validateContactForm(form) {
  if (fieldNames.some((name) => form.getAll(name).length > 1)) {
    return { ok: false, reason: 'invalid' };
  }

  const name = (form.get('name') ?? '').trim();
  const email = (form.get('email') ?? '').trim();
  const origin = (form.get('origin') ?? '').trim();
  const topic = (form.get('topic') ?? '').trim();
  const message = (form.get('message') ?? '').trim();
  const website = (form.get('website') ?? '').trim();
  const consent = form.get('consent');

  if (website) return { ok: false, reason: 'invalid' };
  if (name.length < 2 || name.length > 80) return { ok: false, reason: 'invalid' };
  if (email.length > 254 || !isValidEmail(email)) return { ok: false, reason: 'invalid' };
  if (origin.length > 80) return { ok: false, reason: 'invalid' };
  if (!contactTopics.includes(topic)) return { ok: false, reason: 'invalid' };
  if (message.length < 20 || message.length > 1000) return { ok: false, reason: 'invalid' };
  if (consent !== 'on') return { ok: false, reason: 'invalid' };

  return {
    ok: true,
    value: { name, email, origin, topic, message },
  };
}
