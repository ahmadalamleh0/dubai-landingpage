import { useRef, useState } from 'react';
import { EMPTY_ENQUIRY, submitEnquiry, validateEnquiry } from './enquiry.js';
import { getAttribution, newEventId, track } from './tracking.js';

// State + behaviour shared by every enquiry form. Each page renders its own
// markup around it so the three brands don't share one look.
//
// whatsappHandoff: the page has already opened WhatsApp with the enquiry
// (Page 2). If no lead endpoint is configured, the form then shows its
// "finish in WhatsApp" state instead of an error, but it is NOT counted as a
// delivered lead: generate_lead only fires when the endpoint accepted it.
// `delivered` tells the page which of the two happened.
export function useEnquiryForm({ pageId, formId, required, initial = {}, whatsappHandoff = false }) {
  const [form, setForm] = useState({ ...EMPTY_ENQUIRY, ...initial });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [delivered, setDelivered] = useState(false);
  const started = useRef(false);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    track('form_start', { form_id: formId });
  };

  const set = (field, value) => {
    markStarted();
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const bind = (field) => ({
    name: field,
    value: form[field],
    onChange: (e) => set(field, e.target.value),
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${formId}-${field}-error` : undefined,
  });

  const check = (fields) => {
    const all = validateEnquiry(form, required);
    const scoped = fields ? Object.fromEntries(Object.entries(all).filter(([k]) => fields.includes(k))) : all;
    setErrors(scoped);
    return Object.keys(scoped).length === 0;
  };

  const submit = async (e) => {
    e?.preventDefault();
    track('form_submit', { form_id: formId });
    const invalid = Object.keys(validateEnquiry(form, required));
    if (!check()) {
      track('form_error', { form_id: formId, fields: invalid.join(',') });
      return false;
    }
    setStatus('sending');
    // Same id goes to the backend and to the ad tags, for deduplication.
    const eventId = newEventId();
    let res = { ok: false, delivered: false };
    try {
      res = (await submitEnquiry(pageId, { ...form, event_id: eventId })) || res;
    } catch { /* treated as not delivered */ }
    const leadParams = {
      form_id: formId,
      coverage: form.coverage || undefined,
      offer: form.offer_id || undefined, // Page 2 offers only
      event_id: eventId,
      ...getAttribution(),
    };
    if (res.delivered) {
      // The ad conversion: only after the endpoint actually accepted it.
      track('generate_lead', leadParams);
      setDelivered(true);
      setStatus('sent');
      return true;
    }
    if (res.spam) { setStatus('sent'); return true; } // bot: quiet, nothing tracked
    if (res.notConfigured && whatsappHandoff) {
      // WhatsApp opened with the details; not a delivered lead (yet).
      track('enquiry_whatsapp_handoff', leadParams);
      setStatus('sent');
      return true;
    }
    track('form_submit_error', { form_id: formId, reason: res.notConfigured ? 'no_endpoint' : 'delivery_failed' });
    setStatus('error');
    return false;
  };

  return { form, set, bind, errors, status, delivered, check, submit };
}
