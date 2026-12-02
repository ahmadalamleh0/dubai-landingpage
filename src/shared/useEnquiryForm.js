import { useRef, useState } from 'react';
import { EMPTY_ENQUIRY, submitEnquiry, validateEnquiry } from './enquiry.js';
import { track } from './tracking.js';

// State + behaviour shared by every enquiry form. Each page renders its own
// markup around it so the three brands don't share one look.
export function useEnquiryForm({ pageId, formId, required, initial = {} }) {
  const [form, setForm] = useState({ ...EMPTY_ENQUIRY, ...initial });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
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
    if (!check()) return false;
    setStatus('sending');
    await submitEnquiry(pageId, form);
    track('generate_lead', { form_id: formId, coverage: form.coverage || undefined });
    setStatus('sent');
    return true;
  };

  return { form, set, bind, errors, status, check, submit };
}
