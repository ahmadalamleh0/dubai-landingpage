import { getAttribution } from './tracking.js';

// Validation + submission for every enquiry form on the three pages.

export const EMPTY_ENQUIRY = {
  name: '',
  phone: '',
  email: '',
  vehicle: '',
  coverage: '',
  message: '',
};

export function validateEnquiry(form, required = ['name', 'phone', 'vehicle']) {
  const errors = {};
  if (required.includes('name') && !form.name.trim()) errors.name = 'Enter your name';
  if (required.includes('vehicle') && !form.vehicle.trim()) errors.vehicle = 'Enter the make and model';
  if (required.includes('coverage') && !form.coverage) errors.coverage = 'Choose a coverage option';

  const digits = form.phone.replace(/\D/g, '');
  if (required.includes('phone') && !digits) errors.phone = 'Enter a phone number';
  else if (digits && digits.length < 7) errors.phone = 'Check the phone number — it looks too short';

  const email = form.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Check the email address';
  return errors;
}

// Lead delivery. Set VITE_LEAD_ENDPOINT (Netlify env var or .env) to any
// HTTPS endpoint that accepts a JSON POST (Netlify function, CRM webhook,
// Make/Zapier hook, form service). The enquiry only counts as delivered when
// that endpoint answers 2xx.
//
// Returns { ok, delivered }:
//   { ok: true,  delivered: true }   endpoint accepted it
//   { ok: false, delivered: false }  endpoint failed / timed out
//   { ok: false, delivered: false, notConfigured: true }  no endpoint set
// Nothing ever reports success for an enquiry that wasn't delivered.
//
// `website` is a honeypot field (hidden from people, filled in by bots). The
// endpoint should also drop payloads where it is filled; here they are
// never sent at all.
const LEAD_TIMEOUT_MS = 12000;

export async function submitEnquiry(pageId, form) {
  // Honeypot first, so a bot never counts as a WhatsApp handoff either.
  if (form.website) return { ok: false, delivered: false, spam: true };
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT;
  if (!endpoint) {
    if (import.meta.env.DEV) console.info('[enquiry — not sent: VITE_LEAD_ENDPOINT not set]', form);
    return { ok: false, delivered: false, notConfigured: true };
  }

  const { website, ...fields } = form; // eslint-disable-line no-unused-vars
  const payload = {
    page_id: pageId,
    page_url: window.location.href.split('#')[0],
    ...fields,
    ...getAttribution(),
    submitted_at: new Date().toISOString(),
  };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), LEAD_TIMEOUT_MS);
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    return { ok: res.ok, delivered: res.ok };
  } catch {
    return { ok: false, delivered: false };
  } finally {
    clearTimeout(timer);
  }
}

export function whatsappUrl(number, text) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function enquiryWhatsAppText(brandName, form, coverageLabel) {
  return [
    `Hi ${brandName}, I'd like a PPF quote.`,
    form.vehicle && `Vehicle: ${form.vehicle}`,
    coverageLabel && `Coverage: ${coverageLabel}`,
    form.name && `Name: ${form.name}`,
  ].filter(Boolean).join('\n');
}
