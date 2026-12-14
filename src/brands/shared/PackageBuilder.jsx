import { useEffect, useRef, useState } from 'react';
import { useEnquiryForm } from '../../shared/useEnquiryForm.js';
import { validateEnquiry, whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { enquiryText } from './BrandEnquiryForm.jsx';
import BodyArt from './BodyArt.jsx';
import { BODY_STYLES, MAKES, OTHER_MAKE, bodyStyleOf, yearOptions } from './vehicles.js';
import { COMPLIMENTARY, CURRENCY, PRICE_NOTE, formatPrice } from './services.js';
import k from './blocks.module.css';

const REQUIRED = ['vehicle', 'name', 'phone'];

// "Build your package": Car → Package → Details, one step at a time, with
// the price in a bar at the bottom. Sending opens WhatsApp with everything
// filled in (same hand-off as the enquiry form, see BrandEnquiryForm), and
// posts to VITE_LEAD_ENDPOINT if one is set.
//
// Prices: the three confirmed package prices only. There is no per-body-
// style pricing (not confirmed), so the car only goes into the message.
export default function PackageBuilder({ brand, packages, selectedId, onSelect, copy, pageId, formId }) {
  const f = useEnquiryForm({ pageId, formId, required: REQUIRED, whatsappHandoff: true });
  const [step, setStep] = useState(0);
  const [car, setCar] = useState({ year: '', make: '', model: '', other: '', body: 'sedan' });
  const [stepError, setStepError] = useState('');
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const moved = useRef(false);

  const pkg = packages.find((p) => p.id === selectedId) || null;
  const lowest = packages.reduce((a, b) => (b.price < a.price ? b : a));
  const body = BODY_STYLES.find((b) => b.id === car.body) || BODY_STYLES[1];
  const isOther = car.make === OTHER_MAKE;
  const models = MAKES[car.make] || [];

  // After a step change, bring the step's heading into view and focus it.
  useEffect(() => {
    if (!moved.current) return;
    const top = rootRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) rootRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    headRef.current?.focus({ preventScroll: true });
  }, [step]);

  const setCarField = (field, value) => {
    setStepError('');
    setCar((c) => {
      const next = { ...c, [field]: value };
      if (field === 'make') next.model = '';
      if (field === 'model') next.body = bodyStyleOf(next.make, value) || c.body;
      return next;
    });
  };

  const vehicleText = () => {
    const name = isOther ? car.other.trim() : `${car.make} ${car.model}`;
    return [car.year, name].filter(Boolean).join(' ') + ` (${body.label})`;
  };

  const go = (to) => {
    moved.current = true;
    setStepError('');
    setStep(to);
    track('builder_step', { form_id: formId, step: copy.steps[to] });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (step === 0) {
      const ok = isOther ? car.other.trim() : car.make && car.model;
      if (!ok) { setStepError(copy.carError); return; }
      f.set('vehicle', vehicleText());
      go(1);
      return;
    }
    if (step === 1) {
      if (!pkg) { setStepError(copy.packageError); return; }
      f.set('coverage', pkg.name);
      go(2);
      return;
    }
    const errors = validateEnquiry(f.form, REQUIRED);
    if (Object.keys(errors).length === 0) {
      if (!f.form.website) {
        track('whatsapp_click', { location: 'form_submit', package: pkg?.id });
        window.open(whatsappUrl(brand.whatsapp, enquiryText(brand, pkg, f.form)), '_blank', 'noopener');
      }
    } else {
      const first = ['name', 'phone'].find((x) => errors[x]);
      window.setTimeout(() => document.getElementById(`${formId}-${first}`)?.focus(), 0);
    }
    f.submit(e);
  };

  const price = pkg || lowest;

  if (f.status === 'sent') {
    return (
      <div className={k.builder} ref={rootRef}>
        <div className={k.sent} role="status">
          <h3 className={k.sentTitle}>{f.delivered ? copy.sentTitleDelivered : copy.sentTitle}</h3>
          <p className={k.sentBody}>{f.delivered ? copy.sentBodyDelivered : copy.sentBody}</p>
          <a
            className={k.primary}
            href={whatsappUrl(brand.whatsapp, enquiryText(brand, pkg, f.form))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { location: 'form_success' })}
          >
            {copy.sentCta}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className={k.builder} ref={rootRef} onSubmit={onSubmit} noValidate data-form-id={formId}>
      <h2 className={k.builderTitle}>{copy.title}</h2>

      <ol className={k.progress} aria-label={copy.progressLabel}>
        {copy.steps.map((label, i) => (
          <li key={label} className={k.progressStep} data-state={i < step ? 'done' : i === step ? 'current' : 'todo'} aria-current={i === step ? 'step' : undefined}>
            <span className={k.progressLabel}>{label}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className={k.step}>
          <figure className={k.preview}>
            {body.image
              ? <img className={k.previewImg} src={body.image} alt="" />
              : <BodyArt style={body.id} className={k.previewArt} />}
            <figcaption className={k.previewCaption}>{copy.previewCaption} {/^[A-Z]+$/.test(body.label) ? body.label : body.label.toLowerCase()}</figcaption>
          </figure>

          <h3 className={k.stepTitle} ref={headRef} tabIndex={-1}>{copy.carTitle}</h3>
          <div className={k.carRow}>
            <label className={k.field}>
              <span className={k.label}>{copy.yearLabel}</span>
              <select className={k.select} value={car.year} onChange={(e) => setCarField('year', e.target.value)}>
                <option value="">{copy.yearPlaceholder}</option>
                {yearOptions().map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </label>
            <label className={k.field}>
              <span className={k.label}>{copy.makeLabel}</span>
              <select className={k.select} value={car.make} onChange={(e) => setCarField('make', e.target.value)}>
                <option value="">{copy.makePlaceholder}</option>
                {Object.keys(MAKES).map((m) => <option key={m} value={m}>{m}</option>)}
                <option value={OTHER_MAKE}>{copy.otherMake}</option>
              </select>
            </label>
            {isOther ? (
              <label className={k.field}>
                <span className={k.label}>{copy.otherLabel}</span>
                <input className={k.input} value={car.other} placeholder={copy.otherPlaceholder} onChange={(e) => setCarField('other', e.target.value)} />
              </label>
            ) : (
              <label className={k.field}>
                <span className={k.label}>{copy.modelLabel}</span>
                <select className={k.select} value={car.model} disabled={!car.make} onChange={(e) => setCarField('model', e.target.value)}>
                  <option value="">{copy.modelPlaceholder}</option>
                  {models.map(([m]) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
            )}
          </div>
          <p className={k.hint}>{copy.bodyHint}</p>
          <fieldset className={k.bodies}>
            <legend className="sr-only">{copy.bodyLegend}</legend>
            {BODY_STYLES.map((b) => (
              <label key={b.id} className={k.body} data-selected={b.id === car.body || undefined}>
                <input type="radio" className={k.hiddenInput} name={`${formId}-body`} value={b.id} checked={b.id === car.body} onChange={() => setCarField('body', b.id)} />
                {b.image ? <img src={b.image} alt="" /> : <BodyArt style={b.id} className={k.bodyArt} />}
                <span className={k.bodyLabel}>{b.label}</span>
              </label>
            ))}
          </fieldset>
        </div>
      )}

      {step === 1 && (
        <div className={k.step}>
          <h3 className={k.stepTitle} ref={headRef} tabIndex={-1}>{copy.packageTitle}</h3>
          <p className={k.hint}>{f.form.vehicle}</p>
          <fieldset className={k.pkgs}>
            <legend className="sr-only">{copy.packageTitle}</legend>
            {packages.map((p) => (
              <label key={p.id} className={k.pkgOption} data-selected={p.id === selectedId || undefined}>
                <input
                  type="radio"
                  className={k.hiddenInput}
                  name={`${formId}-package`}
                  value={p.id}
                  checked={p.id === selectedId}
                  onChange={() => { setStepError(''); onSelect(p.id); track('package_select', { package: p.id, location: 'builder' }); }}
                />
                <span className={k.pkgOptionHead}>
                  <span className={k.pkgOptionName}>{p.name}</span>
                  <span className={k.pkgOptionPrice}>{CURRENCY} {formatPrice(p.price)} <small>{PRICE_NOTE}</small></span>
                </span>
                <span className={k.pkgOptionText}>{p.summary}</span>
                <span className={k.pkgOptionPlus}>+ {COMPLIMENTARY}</span>
              </label>
            ))}
          </fieldset>
        </div>
      )}

      {step === 2 && (
        <div className={k.step}>
          <h3 className={k.stepTitle} ref={headRef} tabIndex={-1}>{copy.detailsTitle}</h3>
          <dl className={k.summary}>
            <div><dt>{copy.steps[0]}</dt><dd>{f.form.vehicle}</dd></div>
            <div><dt>{copy.steps[1]}</dt><dd>{pkg?.name} + {COMPLIMENTARY.toLowerCase()}</dd></div>
          </dl>
          <div className={k.twoCol}>
            <div className={k.field}>
              <label className={k.label} htmlFor={`${formId}-name`}>{copy.nameLabel}</label>
              <input id={`${formId}-name`} className={k.input} autoComplete="name" {...f.bind('name')} />
              {f.errors.name && <p className={k.error} id={`${formId}-name-error`}>{f.errors.name}</p>}
            </div>
            <div className={k.field}>
              <label className={k.label} htmlFor={`${formId}-phone`}>{copy.phoneLabel}</label>
              <input id={`${formId}-phone`} className={k.input} type="tel" inputMode="tel" autoComplete="tel" placeholder="+971" {...f.bind('phone')} />
              {f.errors.phone && <p className={k.error} id={`${formId}-phone-error`}>{f.errors.phone}</p>}
            </div>
          </div>
          {/* Spam trap: hidden from people and screen readers, bots fill it in. */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
            <label htmlFor={`${formId}-website`}>Website</label>
            <input id={`${formId}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={f.form.website || ''} onChange={(e) => f.set('website', e.target.value)} />
          </div>
          {f.status === 'error' && (
            <p className={k.error} role="alert">
              {copy.errorText}{' '}
              <a href={whatsappUrl(brand.whatsapp, enquiryText(brand, pkg, f.form))} target="_blank" rel="noopener noreferrer">{copy.sentCta}</a>
            </p>
          )}
          <p className={k.hint}>{copy.privacy}</p>
        </div>
      )}

      {stepError && <p className={k.error} role="alert">{stepError}</p>}

      <div className={k.bar}>
        <p className={k.barPrice}>
          <span className={k.barLabel}>{pkg ? copy.priceSelected : copy.priceFrom}</span>
          <span className={k.barNum}><span className={k.barCur}>{CURRENCY}</span>{formatPrice(price.price)}</span>
          <span className={k.barVat}>{PRICE_NOTE}</span>
        </p>
        <div className={k.barActions}>
          {step > 0 && <button type="button" className={k.back} onClick={() => go(step - 1)}>{copy.back}</button>}
          <button type="submit" className={k.next} disabled={f.status === 'sending'}>
            {step < 2 ? copy.next : f.status === 'sending' ? copy.sending : copy.submit}
          </button>
        </div>
      </div>
    </form>
  );
}
