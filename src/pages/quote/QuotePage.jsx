import { useEffect, useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import Field from '../../shared/Field.jsx';
import { useEnquiryForm } from '../../shared/useEnquiryForm.js';
import { enquiryWhatsAppText, whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { brand, coverage, faq, finalCta, form as copy, hero, steps, threats, trust } from './content.js';
import s from './QuotePage.module.css';

const PAGE_ID = 'ppf-funnel';
const FORM_ID = 'funnel-quote';
const optionName = (id) => coverage.options.find((o) => o.id === id)?.name || '';
const tbc = (flag) => (flag ? true : undefined);

function WhatsAppLink({ location, className, text, children }) {
  return (
    <a
      className={className}
      href={whatsappUrl(brand.whatsapp, text || `Hi ${brand.name}, I'd like a PPF price.`)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { location })}
    >
      {children}
    </a>
  );
}

function focusForm(location) {
  track('cta_click', { location });
  document.getElementById('get-price')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => document.getElementById(`${FORM_ID}-vehicle`)?.focus({ preventScroll: true }), 500);
}

// Two-step form: the car first (low effort, builds commitment), contact second.
function QuoteForm({ f }) {
  const [step, setStep] = useState(1);

  const next = (e) => {
    e.preventDefault();
    if (f.check(['vehicle', 'coverage'])) setStep(2);
  };

  if (f.status === 'sent') {
    return (
      <div className={s.sent} role="status">
        <h3>{copy.sentTitle}</h3>
        <p>{copy.sentBody}</p>
        <WhatsAppLink className={s.btnWa} location="form_success" text={enquiryWhatsAppText(brand.name, f.form, optionName(f.form.coverage))}>
          Send on WhatsApp
        </WhatsAppLink>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={step === 1 ? next : f.submit} noValidate data-form-id={FORM_ID}>
      <div className={s.formHead}>
        <h2 className={s.formTitle}>{copy.title}</h2>
        <p className={s.stepCount} aria-live="polite">Step {step} of 2</p>
      </div>
      <div className={s.progress} aria-hidden="true"><span style={{ width: step === 1 ? '50%' : '100%' }} /></div>

      {step === 1 ? (
        <fieldset className={s.fieldset}>
          <legend className={s.legend}>{copy.step1}</legend>
          <Field s={s} formId={FORM_ID} field="vehicle" label="Make and model" placeholder="e.g. Range Rover Sport, 2025" error={f.errors.vehicle} {...f.bind('vehicle')} />
          <div className={s.field} role="radiogroup" aria-labelledby={`${FORM_ID}-coverage-label`} aria-describedby={f.errors.coverage ? `${FORM_ID}-coverage-error` : undefined}>
            <span className={s.label} id={`${FORM_ID}-coverage-label`}>Coverage</span>
            <div className={s.choices}>
              {[...coverage.options, { id: 'unsure', name: 'Not sure yet' }].map((o) => (
                <label key={o.id} className={s.choice}>
                  <input type="radio" name="coverage" value={o.id} checked={f.form.coverage === o.id} onChange={() => f.set('coverage', o.id)} />
                  <span>{o.name}</span>
                </label>
              ))}
            </div>
            {f.errors.coverage && <p className={s.error} id={`${FORM_ID}-coverage-error`}>{f.errors.coverage}</p>}
          </div>
          <button type="submit" className={s.btnPrimary}>{copy.next}</button>
        </fieldset>
      ) : (
        <fieldset className={s.fieldset}>
          <legend className={s.legend}>{copy.step2}</legend>
          <Field s={s} formId={FORM_ID} field="name" label="Name" autoComplete="name" error={f.errors.name} {...f.bind('name')} />
          <Field s={s} formId={FORM_ID} field="phone" label="Mobile or WhatsApp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+971" error={f.errors.phone} {...f.bind('phone')} />
          <Field s={s} formId={FORM_ID} field="email" label="Email" optional type="email" autoComplete="email" error={f.errors.email} {...f.bind('email')} />
          <div className={s.formActions}>
            <button type="button" className={s.btnBack} onClick={() => setStep(1)}>{copy.back}</button>
            <button type="submit" className={s.btnPrimary} disabled={f.status === 'sending'}>
              {f.status === 'sending' ? copy.sending : copy.submit}
            </button>
          </div>
        </fieldset>
      )}
      <p className={s.privacy}>{copy.privacy}</p>
    </form>
  );
}

export default function QuotePage() {
  const f = useEnquiryForm({ pageId: PAGE_ID, formId: FORM_ID, required: ['name', 'phone', 'vehicle', 'coverage'] });
  const formRef = useRef(null);
  const [formVisible, setFormVisible] = useState(true);

  // Mobile sticky bar hides while the form itself is on screen.
  useEffect(() => {
    const el = formRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pickCoverage = (id) => {
    f.set('coverage', id);
    focusForm(`coverage_${id}`);
  };

  return (
    <>
      <header className={s.header}>
        <span className={s.wordmark} data-tbc>{brand.name}</span>
        <WhatsAppLink className={s.headerWa} location="header">WhatsApp us</WhatsAppLink>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroText}>
            <h1 id="hero-title" className={s.heroTitle}>{hero.title}</h1>
            <p className={s.heroLead}>{hero.lead}</p>
            <ul className={s.heroPoints}>
              {hero.points.map((p) => (
                <li key={p.text}><span data-tbc={tbc(p.tbc)}>{p.text}</span></li>
              ))}
            </ul>
          </div>
          <div id="get-price" className={s.formCard} ref={formRef}>
            <QuoteForm f={f} />
          </div>
        </section>

        <div className={s.band} aria-hidden="true">
          <Picture {...IMG.urusHands} className={s.bandImg} sizes="(min-width: 760px) 33vw, 60vw" alt="" />
          <Picture {...IMG.urusFront} className={s.bandImg} sizes="(min-width: 760px) 33vw, 60vw" alt="" />
          <Picture {...IMG.bmwInstall} className={s.bandImg} sizes="(min-width: 760px) 33vw, 60vw" alt="" />
        </div>

        <section className={s.threats} aria-labelledby="threats-title">
          <h2 id="threats-title" className={s.h2}>{threats.title}</h2>
          <ul className={s.threatList}>
            {threats.items.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ul>
          <p className={s.threatClose}>{threats.close}</p>
        </section>

        <section className={s.coverage} aria-labelledby="coverage-title">
          <div className={s.sectionHead}>
            <h2 id="coverage-title" className={s.h2}>{coverage.title}</h2>
            <p className={s.muted}>{coverage.lead}</p>
          </div>
          <ul className={s.optionList}>
            {coverage.options.map((o) => (
              <li key={o.id} className={s.option}>
                <div className={s.optionMain}>
                  <h3 className={s.optionName}>
                    <span data-tbc>{o.name}</span>
                    {o.note && <span className={s.optionNote} data-tbc={tbc(o.noteTbc)}>{o.note}</span>}
                  </h3>
                  <p className={s.muted}>{o.covers}</p>
                </div>
                <p className={s.optionPrice} data-tbc>{o.price}</p>
                <button type="button" className={s.btnOutline} onClick={() => pickCoverage(o.id)}>
                  {coverage.cta}<span className="sr-only">: {o.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.steps} aria-labelledby="steps-title">
          <h2 id="steps-title" className={s.h2}>{steps.title}</h2>
          <ol className={s.stepList}>
            {steps.items.map((st, i) => (
              <li key={st.title}>
                <span className={s.stepNum} aria-hidden="true">{i + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.trust} aria-labelledby="trust-title">
          <h2 id="trust-title" className={s.h2}>{trust.title}</h2>
          <dl className={s.facts}>
            {trust.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd data-tbc={tbc(fact.tbc)}>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className={s.reviews}>
            {Array.from({ length: trust.reviewSlots }, (_, i) => (
              <figure key={i} className={s.reviewSlot}>
                <p>Customer review {i + 1}</p>
                <figcaption>{trust.reviewsNote}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={s.faq} aria-labelledby="faq-title">
          <h2 id="faq-title" className={s.h2}>{faq.title}</h2>
          <div className={s.faqList}>
            {faq.items.map((item) => (
              <details key={item.q} className={s.faqItem}>
                <summary>{item.q}</summary>
                <p data-tbc={tbc(item.tbc)}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={s.final} aria-labelledby="final-title">
          <Picture {...IMG.yellowFront} className={s.finalImg} sizes="(min-width: 760px) 40vw, 100vw" alt="Yellow Ferrari front end under studio lights" />
          <div className={s.finalText}>
            <h2 id="final-title" className={s.finalTitle}>{finalCta.title}</h2>
            <p className={s.muted}>{finalCta.lead}</p>
            <div className={s.finalActions}>
              <button type="button" className={s.btnPrimary} onClick={() => focusForm('final')}>{finalCta.primary}</button>
              <WhatsAppLink className={s.btnWa} location="final">{finalCta.whatsapp}</WhatsAppLink>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span className={s.wordmark} data-tbc>{brand.name}</span>
        <span data-tbc>{brand.address}</span>
        <a href={brand.phoneHref} data-tbc>{brand.phoneDisplay}</a>
        <span>© {new Date().getFullYear()} {brand.name}</span>
      </footer>

      <div className={`${s.mobileBar} ${formVisible ? s.mobileBarHidden : ''}`} inert={formVisible}>
        <button type="button" className={s.btnPrimary} onClick={() => focusForm('mobile_bar')}>Get my price</button>
        <WhatsAppLink className={s.btnWa} location="mobile_bar">WhatsApp</WhatsAppLink>
      </div>
    </>
  );
}
