import { useEffect, useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import Field from '../../shared/Field.jsx';
import { useEnquiryForm } from '../../shared/useEnquiryForm.js';
import { enquiryWhatsAppText, whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { brand, coverage, faq, finalCta, form as copy, hero, threats, trust } from './content.js';
import CoverageSelector from './CoverageSelector.jsx';
import { useCoveragePlan } from './useCoveragePlan.js';
import s from './QuotePage.module.css';

const PAGE_ID = 'ppf-funnel';
const FORM_ID = 'funnel-quote';
const tbc = (flag) => (flag ? true : undefined);

function coverageText(form) {
  if (!form.coverage_label) return '';
  const areas = form.coverage_areas || [];
  return areas.length ? `${form.coverage_label}: ${areas.join(', ')}` : form.coverage_label;
}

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

function focusForm(location, params) {
  track('cta_click', { location, ...params });
  document.getElementById('get-price')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => document.getElementById(`${FORM_ID}-vehicle`)?.focus({ preventScroll: true }), 500);
}

function scrollToCoverage(e) {
  e.preventDefault();
  track('cta_click', { location: 'hero' });
  document.getElementById('coverage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Single-step enquiry form. Coverage is chosen in the selector above (shared
// `cov` state) and summarised here; the visitor only adds their details.
function QuoteForm({ f, cov }) {
  const unsure = cov.plan.pkg === 'unsure';

  // Copy the selection into the enquiry once the visitor starts the form,
  // and keep it in sync if they change the car afterwards.
  const started = Boolean(f.form.vehicle || f.form.name || f.form.phone);
  const areaKey = cov.selected.map((a) => a.id).join(',');
  useEffect(() => {
    if (!started) return;
    f.set('coverage', cov.formValue);
    f.set('coverage_label', cov.label);
    f.set('coverage_areas', cov.selected.map((a) => a.label));
    // f.set is recreated each render; the values below are what matter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, cov.formValue, cov.label, areaKey]);

  return (
    <div className={s.quoteGrid}>
      <div className={s.quoteIntro}>
        <h2 id="quote-title" className={s.h2}>{copy.title}</h2>
        <p className={s.quoteLead}>{copy.lead}</p>

        <div className={s.coverageSummary} aria-live="polite">
          <p className={s.summaryLabel}>{copy.coverageLabel}</p>
          {unsure ? (
            <p className={s.summaryAreas}>{copy.unsureText}</p>
          ) : (
            <>
              <p className={s.summaryPkg}>
                {cov.label}
                <span>{cov.selected.length} {cov.selected.length === 1 ? 'area' : 'areas'}</span>
              </p>
              {cov.selected.length > 0 && <p className={s.summaryAreas}>{cov.selected.map((a) => a.label).join(', ')}</p>}
            </>
          )}
          <div className={s.summaryLinks}>
            <a href="#coverage">{copy.changeCoverage}</a>
            {!unsure && <button type="button" onClick={() => cov.selectPackage('unsure')}>{copy.unsureCta}</button>}
          </div>
        </div>
      </div>

      {f.status === 'sent' ? (
        <div className={s.sent} role="status">
          <h3>{copy.sentTitle}</h3>
          <p>{copy.sentBody}</p>
          <WhatsAppLink className={s.btnWa} location="form_success" text={enquiryWhatsAppText(brand.name, f.form, coverageText(f.form))}>
            Send on WhatsApp
          </WhatsAppLink>
        </div>
      ) : (
        <form className={s.form} onSubmit={f.submit} noValidate data-form-id={FORM_ID}>
          <Field s={s} formId={FORM_ID} field="vehicle" label="Car make and model" placeholder="e.g. Range Rover Sport, 2025" error={f.errors.vehicle} {...f.bind('vehicle')} />
          <div className={s.row}>
            <Field s={s} formId={FORM_ID} field="name" label="Name" autoComplete="name" error={f.errors.name} {...f.bind('name')} />
            <Field s={s} formId={FORM_ID} field="phone" label="Mobile or WhatsApp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+971" error={f.errors.phone} {...f.bind('phone')} />
          </div>
          <Field s={s} formId={FORM_ID} field="email" label="Email" optional type="email" autoComplete="email" error={f.errors.email} {...f.bind('email')} />
          <button type="submit" className={`${s.btnPrimary} ${s.submit}`} disabled={f.status === 'sending'}>
            {f.status === 'sending' ? copy.sending : copy.submit}
          </button>
          <p className={s.privacy}>{copy.privacy}</p>
        </form>
      )}
    </div>
  );
}

export default function QuotePage() {
  const f = useEnquiryForm({ pageId: PAGE_ID, formId: FORM_ID, required: ['name', 'phone', 'vehicle'] });
  const cov = useCoveragePlan(coverage); // shared by the selector and the form
  const formRef = useRef(null);
  const [formVisible, setFormVisible] = useState(true);

  // Mobile sticky bar hides while the form or the coverage selector (which
  // has its own CTA) is on screen.
  useEffect(() => {
    const targets = [formRef.current, document.getElementById('coverage')].filter(Boolean);
    if (!targets.length || !('IntersectionObserver' in window)) return undefined;
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setFormVisible(visible.size > 0);
    }, { threshold: 0.15 });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  // "Get a quote for this coverage": accept the selection, go to the form.
  const quoteCoverage = () => {
    cov.confirm();
    focusForm('coverage_selector', { package: cov.formValue, area_count: cov.selected.length });
  };

  return (
    <>
      <header className={s.header}>
        <span className={s.wordmark} data-tbc>{brand.name}</span>
        <WhatsAppLink className={s.headerWa} location="header">WhatsApp us</WhatsAppLink>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          <h1 id="hero-title" className={s.heroTitle}>{hero.title}</h1>
          <div className={s.heroSide}>
            <p className={s.heroLead}>{hero.lead}</p>
            <ul className={s.heroPoints}>
              {hero.points.map((p) => (
                <li key={p.text}><span data-tbc={tbc(p.tbc)}>{p.text}</span></li>
              ))}
            </ul>
            <div className={s.heroActions}>
              <a href="#coverage" className={s.btnPrimary} onClick={scrollToCoverage}>{hero.primaryCta}</a>
              <WhatsAppLink className={s.btnWa} location="hero">{hero.whatsappCta}</WhatsAppLink>
            </div>
          </div>
        </section>

        <section className={s.threats} aria-labelledby="threats-title">
          <h2 id="threats-title" className={`${s.h2} ${s.threatsTitle}`}>{threats.title}</h2>
          <div className={s.threatsBody}>
            <Picture {...IMG.urusFront} className={s.threatsImg} sizes="(min-width: 900px) 36vw, 100vw" alt="Lamborghini Urus in the studio during paint protection film installation" />
            <div>
              <ul className={s.threatList}>
                {threats.items.map((t) => (
                  <li key={t.title}>
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                  </li>
                ))}
              </ul>
              <p className={s.threatClose}>{threats.close}</p>
            </div>
          </div>
        </section>

        <CoverageSelector config={coverage} cov={cov} onQuote={quoteCoverage} />

        <section id="get-price" className={s.quote} aria-labelledby="quote-title" ref={formRef}>
          <QuoteForm f={f} cov={cov} />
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
          <h2 id="faq-title" className={s.faqTitle}>{faq.title}</h2>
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
