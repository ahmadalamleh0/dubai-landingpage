import { useRef, useState } from 'react';
import { EMPTY_ENQUIRY, submitEnquiry, validateEnquiry } from './enquiry.js';
import { getAttribution, newEventId, track } from './tracking.js';

// State + behaviour shared by every enquiry form. Each page renders its own
// markup around it so the three brands don't share one look.
export function useEnquiryForm({ pageId, formId, required, initial = {} }) {
  const [form, setForm] = useState({ ...EMPTY_ENQUIRY, ...initial });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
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
    let ok = false;
    try {
      const res = await submitEnquiry(pageId, { ...form, event_id: eventId });
      ok = Boolean(res?.ok);
    } catch { ok = false; }
    if (!ok) {
      track('form_submit_error', { form_id: formId });
      setStatus('error');
      return false;
    }
    // The ad conversion: only after the enquiry was actually accepted.
    track('generate_lead', {
      form_id: formId,
      coverage: form.coverage || undefined,
      offer: form.offer_id || undefined, // Page 2 offers only
      event_id: eventId,
      ...getAttribution(),
    });
    setStatus('sent');
    return true;
  };

  return { form, set, bind, errors, status, check, submit };
}
