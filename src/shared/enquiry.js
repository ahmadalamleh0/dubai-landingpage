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

// NOT CONNECTED YET. This is the single place to wire a backend later
// (CRM, form service, Netlify function…). It currently resolves after a
// short delay so the UI flow can be reviewed end to end; nothing is sent.
export async function submitEnquiry(pageId, form) {
  const payload = { page_id: pageId, ...form, ...getAttribution(), submitted_at: new Date().toISOString() };
  if (import.meta.env.DEV) console.info('[enquiry — not sent, no backend yet]', payload);
  await new Promise((r) => setTimeout(r, 600));
  return { ok: true };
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
