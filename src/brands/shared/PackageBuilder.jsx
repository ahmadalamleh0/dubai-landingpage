import { useEffect, useRef, useState } from 'react';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { WhatsAppIcon } from './brandKit.jsx';
import BodyArt from './BodyArt.jsx';
import { BODY_STYLES, MAKES, OTHER_MAKE, bodyStyleOf, yearOptions } from './vehicles.js';
import { COMPLIMENTARY, CURRENCY, PRICE_NOTE, formatPrice } from './services.js';
import k from './blocks.module.css';

// "Build your package": Car → Film → Add-ons → Price, one step at a time,
// laid out as one screen (client asked for Sunny's layout, 2026-12-14): title
// and progress on top, the car, the step's options, the price bar at the
// bottom. Desktop: car left, options right. The last step sums it up and offers
// three ways to go on: book a call (scrolls to the call-back form with the
// package picked), call now, or WhatsApp with everything filled in.
//
// Prices: only the three confirmed package prices. Body style doesn't change
// the price (not confirmed), tint is priced on the call, ceramic coating is
// complimentary with every package. No fit options or deposit (not offered
// until Wraptors confirms them).

// How each package's car is drawn on its card.
const ART_TONE = { 'clear-ppf': 'clear', 'colour-ppf': 'colour', 'vinyl-wrap': 'wrap' };

// The car for a body style: the cut-out photo when there is one (tinted in
// the package colour with a mask of the photo itself), else the drawing.
function Car({ body, tone = 'clear', tint = 'none', className }) {
  if (!body.image) return <BodyArt style={body.id} tone={tone} tint={tint} className={className} />;
  return (
    <span className={`${k.carPic} ${className || ''}`} data-tone={tone}>
      <img src={body.image} alt="" loading="lazy" decoding="async" />
      {tone !== 'clear' && <span className={k.carTint} style={{ WebkitMaskImage: `url(${body.image})`, maskImage: `url(${body.image})` }} />}
    </span>
  );
}

const carLabel = (b) => (/^[A-Z]+$/.test(b.label) ? b.label : b.label.toLowerCase());

export default function PackageBuilder({ brand, packages, selectedId, onSelect, copy, onBookCall }) {
  const [step, setStep] = useState(0);
  const [car, setCar] = useState({ year: '', make: '', model: '', other: '', body: 'sedan' });
  const [tint, setTint] = useState(copy.tint.options[0].id);
  const [stepError, setStepError] = useState('');
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const moved = useRef(false);

  const pkg = packages.find((p) => p.id === selectedId) || null;
  const lowest = packages.reduce((a, b) => (b.price < a.price ? b : a));
  // A brand can swap in its own car pictures (copy.bodyImages, by body id).
  const bodies = BODY_STYLES.map((b) => ({ ...b, image: copy.bodyImages?.[b.id] ?? b.image }));
  const body = bodies.find((b) => b.id === car.body) || bodies[1];
  const isOther = car.make === OTHER_MAKE;
  const models = MAKES[car.make] || [];
  const tintOption = copy.tint.options.find((o) => o.id === tint);
  const last = copy.steps.length - 1;

  // After a step change, bring the builder's top into view and focus the step.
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

  const carName = isOther ? car.other.trim() : [car.make, car.model].filter(Boolean).join(' ');
  const vehicle = [car.year, carName].filter(Boolean).join(' ');

  const go = (to) => {
    moved.current = true;
    setStepError('');
    setStep(to);
    track('builder_step', { step: copy.steps[to] });
  };

  const next = () => {
    if (step === 0 && !(isOther ? car.other.trim() : car.make && car.model)) { setStepError(copy.carError); return; }
    if (step === 1 && !pkg) { setStepError(copy.packageError); return; }
    go(step + 1);
  };

  const message = [
    `Hi ${brand.name}, I'd like a quote.`,
    vehicle && `Car: ${vehicle} (${body.label})`,
    pkg && `Package: ${pkg.name} (${CURRENCY} ${formatPrice(pkg.price)} ${PRICE_NOTE})`,
    tintOption && tintOption.id !== 'none' && `Window tint: ${tintOption.label}`,
    `${COMPLIMENTARY} included.`,
    pkg && copy.warranty?.covers(pkg.id) && `${copy.warranty.card} on the film.`,
  ].filter(Boolean).join('\n');

  const price = pkg || lowest;
  const tone = pkg ? ART_TONE[pkg.id] : 'clear';

  return (
    <div className={k.builder} ref={rootRef} data-last={step === last || undefined}>
      <div className={k.builderTop}>
        <h2 className={k.builderTitle}>{copy.title}</h2>
        <ol className={k.progress} aria-label={copy.progressLabel}>
          {copy.steps.map((label, i) => (
            <li key={label} className={k.progressStep} data-state={i < step ? 'done' : i === step ? 'current' : 'todo'} aria-current={i === step ? 'step' : undefined}>
              <span className={k.progressLabel}>{i === step ? label : <span className="sr-only">{label}</span>}</span>
            </li>
          ))}
        </ol>
      </div>

      <figure className={k.preview}>
        <Car body={body} tone={tone} tint={step >= 2 ? tint : 'none'} className={k.previewArt} />
        <figcaption className={k.previewCaption}>
          {step === 0 || !vehicle ? `${copy.previewCaption} ${carLabel(body)}` : `${vehicle}, ${carLabel(body)}`}
        </figcaption>
      </figure>

      <div className={k.panel}>

      {step === 0 && (
        <div className={k.step}>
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
            {bodies.map((b) => (
              <label key={b.id} className={k.body} data-selected={b.id === car.body || undefined}>
                <input type="radio" className={k.hiddenInput} name="builder-body" value={b.id} checked={b.id === car.body} onChange={() => setCarField('body', b.id)} />
                <Car body={b} className={k.bodyArt} />
                <span className={k.bodyLabel}>{b.label}</span>
              </label>
            ))}
          </fieldset>
        </div>
      )}

      {step === 1 && (
        <div className={k.step}>
          <h3 className={k.stepTitle} ref={headRef} tabIndex={-1}>{copy.packageTitle}</h3>
          <fieldset className={k.tiles}>
            <legend className="sr-only">{copy.packageTitle}</legend>
            {packages.map((p) => (
              <label key={p.id} className={k.tile} data-selected={p.id === selectedId || undefined}>
                <input
                  type="radio"
                  className={k.hiddenInput}
                  name="builder-package"
                  value={p.id}
                  checked={p.id === selectedId}
                  onChange={() => { setStepError(''); onSelect(p.id); track('package_select', { package: p.id, location: 'builder' }); }}
                />
                <Car body={body} tone={ART_TONE[p.id]} className={k.tileArt} />
                <span className={k.tileName}>{p.name}</span>
                <span className={k.tilePrice}>{CURRENCY} {formatPrice(p.price)} <small>{PRICE_NOTE}</small></span>
              </label>
            ))}
            <div className={k.promo}>
              <p className={k.promoTitle}>{copy.promo.title}</p>
              <p className={k.promoText}>{copy.promo.text}</p>
            </div>
          </fieldset>
        </div>
      )}

      {step === 2 && (
        <div className={k.step}>
          <h3 className={k.stepTitle} ref={headRef} tabIndex={-1}>{copy.tint.title}</h3>
          <div className={k.included}>
            <span className={k.includedName}>{COMPLIMENTARY}</span>
            <span className={k.includedTag}>{copy.includedLabel}</span>
          </div>
          <p className={k.subTitle}>{copy.tint.label}</p>
          <fieldset className={k.tiles}>
            <legend className="sr-only">{copy.tint.label}</legend>
            {copy.tint.options.map((o) => (
              <label key={o.id} className={k.tile} data-selected={o.id === tint || undefined}>
                <input type="radio" className={k.hiddenInput} name="builder-tint" value={o.id} checked={o.id === tint} onChange={() => { setTint(o.id); track('builder_tint', { tint: o.id }); }} />
                <Car body={body} tint={o.id} className={k.tileArt} />
                <span className={k.tileName}>{o.label}</span>
                {o.id !== 'none' && <span className={k.tileNote}>{copy.tint.priceNote}</span>}
              </label>
            ))}
          </fieldset>
        </div>
      )}

      {step === 3 && (
        <div className={k.step}>
          <h3 className={k.stepTitle} ref={headRef} tabIndex={-1}>{copy.priceTitle}</h3>
          <dl className={k.lines}>
            <div><dt>{vehicle} <span className={k.muted}>({body.label})</span></dt><dd /></div>
            <div><dt>{pkg.name}</dt><dd className={k.lineNum}>{CURRENCY} {formatPrice(pkg.price)}</dd></div>
            <div><dt>{COMPLIMENTARY}</dt><dd>{copy.includedLabel}</dd></div>
            {copy.warranty?.covers(pkg.id) && <div><dt>{copy.warranty.card}</dt><dd>{copy.includedLabel}</dd></div>}
            {tintOption.id !== 'none' && <div><dt>{copy.tint.lineLabel}: {tintOption.label}</dt><dd>{copy.tint.priceNote}</dd></div>}
            <div className={k.total}><dt>{copy.priceFrom}</dt><dd className={k.lineNum}>{CURRENCY} {formatPrice(pkg.price)}</dd></div>
          </dl>
          <p className={k.hint}>{copy.priceNote}</p>
          <div className={k.finalActions}>
            <button type="button" className={k.primary} onClick={() => { track('cta_click', { location: 'builder_book_call', package: pkg.id }); onBookCall?.(pkg); }}>
              {copy.bookCall}
            </button>
            <div className={k.finalRow}>
              <a className={k.callBtn} href={brand.phoneHref} onClick={() => track('call_click', { location: 'builder' })}>{copy.callNow}</a>
              <a className={k.waBtn} href={whatsappUrl(brand.whatsapp, message)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'builder', package: pkg.id })}>
                <WhatsAppIcon size={20} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {stepError && <p className={k.error} role="alert">{stepError}</p>}
      </div>

      <div className={k.bar}>
        {step > 0 && <button type="button" className={k.back} onClick={() => go(step - 1)}>{copy.back}</button>}
        <p className={k.barPrice}>
          <span className={k.barLabel}>{copy.priceFrom}</span>
          <span className={k.barNum}><span className={k.barCur}>{CURRENCY}</span>{formatPrice(price.price)}</span>
        </p>
        {step < last && (
          <button type="button" className={k.next} onClick={next}>{step === last - 1 ? copy.seePrice : copy.next}</button>
        )}
      </div>
    </div>
  );
}
