import { useEffect } from 'react';
import Field from '../../shared/Field.jsx';
import { useEnquiryForm } from '../../shared/useEnquiryForm.js';
import { validateEnquiry, whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { priceText } from './services.js';

const REQUIRED = ['vehicle', 'name', 'phone'];
const FIELD_ORDER = ['vehicle', 'name', 'phone'];

// The WhatsApp message the enquiry opens with.
export function enquiryText(brand, pkg, form = {}) {
  return [
    pkg ? `Hi ${brand.name}, I'd like a quote for ${pkg.name} (${priceText(pkg)}).` : `Hi ${brand.name}, I'd like a quote.`,
    form.vehicle && `Car: ${form.vehicle}`,
    form.name && `Name: ${form.name}`,
  ].filter(Boolean).join('\n');
}

// Short enquiry: package, car, name, phone. Sending opens WhatsApp with the
// details filled in (same hand-off as /quote/); if VITE_LEAD_ENDPOINT is set
// the lead is also posted there. Markup only: each page passes its own CSS
// module classes in `s` (field, label, control, error, … see below).
export default function BrandEnquiryForm({ brand, packages, selectedId, onSelect, copy, s, pageId, formId }) {
  const f = useEnquiryForm({ pageId, formId, required: REQUIRED, whatsappHandoff: true });
  const pkg = packages.find((p) => p.id === selectedId) || null;

  // The chosen package goes into the enquiry once the visitor starts typing
  // (choosing a package alone doesn't count as starting the form).
  const started = Boolean(f.form.vehicle || f.form.name || f.form.phone);
  useEffect(() => {
    if (!started) return;
    f.set('coverage', pkg ? pkg.name : '');
    // f.set is recreated each render; the package is what matters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, pkg]);

  const onSubmit = (e) => {
    e.preventDefault();
    const errors = validateEnquiry(f.form, REQUIRED);
    if (Object.keys(errors).length === 0) {
      if (!f.form.website) {
        track('whatsapp_click', { location: 'form_submit', package: pkg?.id });
        window.open(whatsappUrl(brand.whatsapp, enquiryText(brand, pkg, f.form)), '_blank', 'noopener');
      }
    } else {
      const first = FIELD_ORDER.find((k) => errors[k]);
      window.setTimeout(() => document.getElementById(`${formId}-${first}`)?.focus(), 0);
    }
    f.submit(e);
  };

  if (f.status === 'sent') {
    return (
      <div className={s.sent} role="status">
        <h3 className={s.sentTitle}>{f.delivered ? copy.sentTitleDelivered : copy.sentTitle}</h3>
        <p className={s.sentBody}>{f.delivered ? copy.sentBodyDelivered : copy.sentBody}</p>
        <a
          className={s.submit}
          href={whatsappUrl(brand.whatsapp, enquiryText(brand, pkg, f.form))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_click', { location: 'form_success' })}
        >
          {copy.sentCta}
        </a>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={onSubmit} noValidate data-form-id={formId}>
      <fieldset className={s.choices}>
        <legend className={s.label}>{copy.packageLabel}</legend>
        {packages.map((p) => (
          <label key={p.id} className={s.choice} data-selected={p.id === selectedId || undefined}>
            <input
              type="radio"
              name={`${formId}-package`}
              value={p.id}
              checked={p.id === selectedId}
              onChange={() => { onSelect(p.id); track('package_select', { package: p.id, location: 'form' }); }}
              className={s.choiceInput}
            />
            <span className={s.choiceName}>{p.name}</span>
            <span className={s.choicePrice}>{priceText(p)}</span>
          </label>
        ))}
      </fieldset>
      <Field s={s} formId={formId} field="vehicle" label={copy.vehicleLabel} placeholder={copy.vehiclePlaceholder} error={f.errors.vehicle} {...f.bind('vehicle')} />
      <div className={s.row}>
        <Field s={s} formId={formId} field="name" label="Name" autoComplete="name" error={f.errors.name} {...f.bind('name')} />
        <Field s={s} formId={formId} field="phone" label="Mobile or WhatsApp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+971" error={f.errors.phone} {...f.bind('phone')} />
      </div>
      {/* Spam trap: hidden from people and screen readers, bots fill it in. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor={`${formId}-website`}>Website</label>
        <input id={`${formId}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={f.form.website || ''} onChange={(e) => f.set('website', e.target.value)} />
      </div>
      <button type="submit" className={s.submit} disabled={f.status === 'sending'}>
        {f.status === 'sending' ? copy.sending : copy.submit}
      </button>
      {f.status === 'error' && (
        <p className={s.formError} role="alert">
          {copy.errorText}{' '}
          <a href={whatsappUrl(brand.whatsapp, enquiryText(brand, pkg, f.form))} target="_blank" rel="noopener noreferrer">{copy.sentCta}</a>
        </p>
      )}
      <p className={s.privacy}>{copy.privacy}</p>
    </form>
  );
}
