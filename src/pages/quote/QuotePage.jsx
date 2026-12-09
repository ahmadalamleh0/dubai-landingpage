import { useEffect, useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import Field from '../../shared/Field.jsx';
import { useEnquiryForm } from '../../shared/useEnquiryForm.js';
import { enquiryWhatsAppText, validateEnquiry, whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { areasServed, brand, coverage, exposure, faq, features, films, finalCta, footer, form as copy, header, hero, explorer, method, offers, otherServices, showExplorer, showFilms, visitUs, photoStrip, reviews, trustStats } from './content.js';
import PhotoStrip from './PhotoStrip.jsx';
import NeonLogo from './NeonLogo.jsx';
import FeatureStrip from './FeatureStrip.jsx';
import ExposureGuard from './ExposureGuard.jsx';
import CoverageExplorer from './CoverageExplorer.jsx';
import ClientReviews from './ClientReviews.jsx';
import FilmFinishes from './FilmFinishes.jsx';
import WraptorsMethod from './WraptorsMethod.jsx';
import OtherServices from './OtherServices.jsx';
import OfferSection from './OfferSection.jsx';
import VisitUs from './VisitUs.jsx';
import AreasServed from './AreasServed.jsx';
import SiteFooter from './SiteFooter.jsx';
import CoverageSelector from './CoverageSelector.jsx';
import { useCoveragePlan } from './useCoveragePlan.js';
import s from './QuotePage.module.css';

const PAGE_ID = 'ppf-funnel';
const FORM_ID = 'funnel-quote';
const REQUIRED = ['name', 'phone', 'vehicle'];
const FIELD_ORDER = ['vehicle', 'name', 'phone', 'email']; // as laid out in the form
const tbc = (flag) => (flag ? true : undefined);

const offerText = (o) => `${o.name} offer (${o.currency} ${o.price} ${o.priceNote})`;

function coverageText(form) {
  if (form.offer) return form.offer;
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

// WhatsApp glyph (same mark as the Wraptors Dubai site's floating button).
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.04 2c-5.523 0-10 4.477-10 10 0 1.77.462 3.492 1.34 5.008L2 22l5.104-1.34A9.958 9.958 0 0 0 12.04 22c5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.267a8.24 8.24 0 0 1-4.2-1.15l-.301-.179-3.03.795.809-2.954-.196-.303a8.258 8.258 0 0 1-1.264-4.396c0-4.568 3.716-8.284 8.285-8.284 4.568 0 8.284 3.716 8.284 8.284 0 4.569-3.716 8.187-8.387 8.187z" />
    </svg>
  );
}

// Scroll to the enquiry details panel and focus its first field. The panel
// may have just been opened, so give it a moment to render first.
function goToForm() {
  window.setTimeout(() => {
    document.getElementById('get-price')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => document.getElementById(`${FORM_ID}-vehicle`)?.focus({ preventScroll: true }), 500);
  }, 30);
}

// Google "G" mark for the hero review badge (same mark as the reviews section).
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" width="15" height="15" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.14-3.15-.4-4.64H24v9.02h11.84c-.51 2.76-2.07 5.1-4.4 6.67v5.53h7.12C42.62 37.06 45.1 31.28 45.1 24.5z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.32l-7.12-5.53c-1.97 1.33-4.5 2.11-7.44 2.11-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.19c-.44-1.33-.69-2.75-.69-4.19s.25-2.86.69-4.19v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.89l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.11l7.35 5.7c1.73-5.2 6.58-9.06 12.31-9.06z" />
    </svg>
  );
}

function scrollToOffers(e) {
  e.preventDefault();
  track('cta_click', { location: 'hero' });
  document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Enquiry details. Opens inside the coverage section, under its summary and
// CTA, when the visitor asks for a quote — the coverage is already shown right
// above, so this panel only collects their details. Coverage comes from the
// shared `cov` state and is copied into the enquiry once they start typing,
// along with the offer when they came from "Get this offer".
function QuoteDetails({ f, cov, offer }) {
  const started = Boolean(f.form.vehicle || f.form.name || f.form.phone);
  const areaKey = cov.selected.map((a) => a.id).join(',');
  useEffect(() => {
    if (!started) return;
    // An offer sets the enquiry's coverage; otherwise the selector does.
    f.set('coverage', offer ? offer.package : cov.formValue);
    f.set('coverage_label', offer ? offer.name : cov.label);
    // Areas only for a customised selection (the visitor's own choice);
    // standard package contents aren't confirmed, so just the name is sent.
    f.set('coverage_areas', offer || !cov.customised ? [] : cov.selected.map((a) => a.label));
    f.set('offer', offer ? offerText(offer) : '');
    f.set('offer_id', offer ? offer.id : '');
    // f.set is recreated each render; the values below are what matter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, cov.formValue, cov.label, cov.customised, areaKey, offer]);

  // Submitting sends the enquiry to WhatsApp, pre-filled with the details.
  // WhatsApp opens in the same tap (before any await) so it isn't blocked
  // as a pop-up; the form then records the lead as before. If it didn't
  // open, the success panel has a "Send on WhatsApp" button.
  const onSubmit = (e) => {
    e.preventDefault();
    const errors = validateEnquiry(f.form, REQUIRED);
    if (Object.keys(errors).length === 0) {
      if (!f.form.website) { // honeypot empty = a person
        track('whatsapp_click', { location: 'form_submit' });
        window.open(whatsappUrl(brand.whatsapp, enquiryWhatsAppText(brand.name, f.form, coverageText(f.form))), '_blank', 'noopener');
      }
    } else {
      // Take the visitor (and screen readers) to the first field to fix.
      const first = FIELD_ORDER.find((k) => errors[k]);
      window.setTimeout(() => document.getElementById(`${FORM_ID}-${first}`)?.focus(), 0);
    }
    f.submit(e);
  };

  if (f.status === 'sent') {
    return (
      <div className={s.sent} role="status">
        <h3>{f.delivered ? copy.sentTitleDelivered : copy.sentTitle}</h3>
        <p>{f.delivered ? copy.sentBodyDelivered : copy.sentBody}</p>
        <WhatsAppLink className={s.btnWa} location="form_success" text={enquiryWhatsAppText(brand.name, f.form, coverageText(f.form))}>
          Send on WhatsApp
        </WhatsAppLink>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={onSubmit} noValidate data-form-id={FORM_ID} aria-labelledby={`${FORM_ID}-title`}>
      <div className={s.formHead}>
        <h3 id={`${FORM_ID}-title`} className={s.formTitle}>{copy.title}</h3>
        <p className={s.formLead}>{offer ? copy.leadOffer : copy.lead}</p>
        {offer && (
          <p className={s.formOffer}>
            <span className={s.formOfferLabel}>{offers.selectedLabel}</span>
            <strong>{offer.name}</strong>
            <span>{offer.currency} {offer.price} {offer.priceNote}</span>
          </p>
        )}
      </div>
      <Field s={s} formId={FORM_ID} field="vehicle" label="Car make and model" placeholder="e.g. Range Rover Sport, 2025" error={f.errors.vehicle} {...f.bind('vehicle')} />
      <div className={s.row}>
        <Field s={s} formId={FORM_ID} field="name" label="Name" autoComplete="name" error={f.errors.name} {...f.bind('name')} />
        <Field s={s} formId={FORM_ID} field="phone" label="Mobile or WhatsApp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+971" error={f.errors.phone} {...f.bind('phone')} />
      </div>
      <Field s={s} formId={FORM_ID} field="email" label="Email" optional type="email" autoComplete="email" error={f.errors.email} {...f.bind('email')} />
      {/* Spam trap: hidden from people and screen readers, bots fill it in. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor={`${FORM_ID}-website`}>Website</label>
        <input id={`${FORM_ID}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={f.form.website || ''} onChange={(e) => f.set('website', e.target.value)} />
      </div>
      <button type="submit" className={`${s.btnPrimary} ${s.submit}`} disabled={f.status === 'sending'}>
        {f.status === 'sending' ? copy.sending : copy.submit}
      </button>
      {f.status === 'error' && (
        <p className={s.formError} role="alert">
          {copy.errorText}{' '}
          <WhatsAppLink className={s.textLink} location="form_error" text={enquiryWhatsAppText(brand.name, f.form, coverageText(f.form))}>Send on WhatsApp</WhatsAppLink>
        </p>
      )}
      <div className={s.formFoot}>
        <p className={s.privacy}>{copy.privacy}</p>
        {cov.plan.pkg !== 'unsure' && (
          <button type="button" className={s.textLink} onClick={() => cov.selectPackage('unsure')}>{copy.unsureCta}</button>
        )}
      </div>
    </form>
  );
}

// Floating glass header: round menu button (section links), wordmark centred,
// quote pill on the right.
function SiteHeader({ onQuote }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <header className={s.header} ref={ref}>
      <div className={s.capsule}>
        <button
          type="button"
          className={`${s.menuBtn} ${open ? s.menuOpen : ''}`}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={s.menuIcon} aria-hidden="true" />
        </button>
        <a href="#top" className={s.logo} aria-label={`${brand.name} — back to top`}><NeonLogo /></a>
        <button type="button" className={`${s.btnPrimary} ${s.headerCta}`} onClick={() => { setOpen(false); onQuote(); }}>
          {header.cta}
        </button>
      </div>
      {open && (
        <nav id="site-menu" className={s.menu} aria-label="Page sections">
          <ul>
            {header.links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => { track('nav_click', { target: l.href }); setOpen(false); }}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export default function QuotePage() {
  const f = useEnquiryForm({ pageId: PAGE_ID, formId: FORM_ID, required: REQUIRED, whatsappHandoff: true });
  const cov = useCoveragePlan(coverage); // shared by the selector and the form
  const formRef = useRef(null);
  const [formVisible, setFormVisible] = useState(false);
  // The dock only appears once the visitor has scrolled past the hero.
  const heroRef = useRef(null);
  const [heroVisible, setHeroVisible] = useState(true);
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    // Ignore the strip under the floating header: hero hidden behind it counts as scrolled past.
    const io = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0, rootMargin: '-120px 0px 0px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // ...and while the offer cards are on screen, so it never covers them.
  const [offersVisible, setOffersVisible] = useState(false);
  useEffect(() => {
    const el = document.querySelector('#offers ul');
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setOffersVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const dockHidden = heroVisible || formVisible || offersVisible;
  const [formOpen, setFormOpen] = useState(false);
  // The offer chosen with "Get this offer" (null = none). It doesn't touch
  // the coverage selector (which stays on Full Front unless the visitor
  // changes it); if the visitor does change the selector afterwards, the
  // offer is dropped so the enquiry follows their own choice.
  const [offer, setOffer] = useState(null);
  useEffect(() => { setOffer(null); }, [cov.plan]);

  // Every quote CTA opens the details panel inside the coverage section.
  const openForm = (location, params) => {
    track('cta_click', { location, ...params });
    setFormOpen(true);
    goToForm();
  };

  // The mobile Call / Text us dock stays on screen, except while the enquiry
  // panel is visible (so it never covers the fields or the keyboard).
  useEffect(() => {
    const el = formRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, [formOpen]);

  // "Get this offer": select its package, carry the offer into the form.
  const chooseOffer = (o) => {
    setOffer(o);
    track('offer_select', { offer: o.id, price: o.price, currency: o.currency });
    openForm('offer', { offer: o.id });
  };

  // "Get a quote for this coverage": accept the selection, go to the form.
  const quoteCoverage = () => {
    cov.confirm();
    openForm('coverage_selector', { package: cov.formValue, area_count: cov.selected.length });
  };

  return (
    <>
      <SiteHeader onQuote={() => openForm('header')} />

      <main id="top">
        <section className={s.hero} aria-labelledby="hero-title" ref={heroRef}>
          {/* Top: the message. Bottom: reviews badge, then the two CTAs, so the
              middle of the photo stays clear. */}
          <div className={s.heroText}>
            {/* The H1 (service + location, for search) is the small line above;
                the large line is the offer headline. */}
            <h1 id="hero-title" className={s.heroEyebrow}>{hero.h1}</h1>
            <p className={s.heroTitle}>{hero.title}</p>
            <p className={s.heroLead}>{hero.benefit}</p>
          </div>
          <div className={s.heroBottom}>
            <div className={s.badges}>
            <a
              className={`${s.badge} ${s.badgeLink}`}
              href={reviews.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('reviews_click', { location: 'hero_badge' })}
            >
              <span className="sr-only">{hero.badgeLabel} (opens Google)</span>
              <GoogleG />
              <span className={s.stars} aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg key={i} viewBox="0 0 20 20" width="12" height="12" focusable="false">
                    <path d="M10 1.6l2.47 5.3 5.8.68-4.29 3.96 1.14 5.73L10 14.4l-5.12 2.87 1.14-5.73L1.73 7.58l5.8-.68z" fill="currentColor" />
                  </svg>
                ))}
              </span>
              <span className={s.badgeText} aria-hidden="true">Google reviews</span>
            </a>
            <p className={s.badge}>
              <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false" className={s.shield}>
                <path d="M10 1.8l6.2 2.4v5.1c0 4-2.7 7.3-6.2 8.9-3.5-1.6-6.2-4.9-6.2-8.9V4.2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M7 10.1l2.1 2.1L13.2 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className={s.badgeText}>{hero.warranty}</span>
            </p>
            </div>
            <div className={s.heroActions}>
              <a href="#offers" className={`${s.btnPrimary} ${s.heroBtn}`} onClick={scrollToOffers}>{hero.primaryCta}</a>
              <WhatsAppLink className={`${s.btnWa} ${s.heroBtn}`} location="hero">{hero.whatsappCta}</WhatsAppLink>
            </div>
          </div>
          <Picture {...IMG.gclassStudio} priority className={s.heroImg} sizes="100vw" alt="Black Mercedes G-Class in the Wraptors Dubai studio" />
        </section>

        <OfferSection config={offers} onSelect={chooseOffer} ctaClass={s.btnPrimary} />

        {/* Trust box: reviews, years, network, studio (content.js trustStats) */}
        <section className={s.trust} aria-label="About Wraptors">
          <ul className={s.stats}>
            {trustStats.map((st) => (
              <li key={st.title} className={s.stat}>
                <p className={s.statTitle}>{st.title}</p>
                <p className={s.statText}>{st.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <CoverageSelector config={coverage} cov={cov} onQuote={quoteCoverage}>
          {formOpen && (
            <div id="get-price" className={s.details} ref={formRef}>
              <QuoteDetails f={f} cov={cov} offer={offer} />
            </div>
          )}
        </CoverageSelector>

        <FeatureStrip config={features} />

        <PhotoStrip config={photoStrip} />

        <ExposureGuard config={exposure} />

        <WraptorsMethod config={method} />

        {showFilms && <FilmFinishes config={films} />}

        <AreasServed
          config={areasServed}
          askLink={
            <WhatsAppLink location="areas" text={`Hi ${brand.name}, do you cover my area for PPF? I'm in: `}>
              {areasServed.askCta}
            </WhatsAppLink>
          }
        />

        <VisitUs config={visitUs} />

        <OtherServices config={otherServices} />

        <div id="reviews" className={s.anchor}>
          <ClientReviews googleUrl={reviews.googleUrl} linkLabel={reviews.linkLabel} />
        </div>

        <section id="faq" className={`${s.faq} ${s.anchor}`} aria-labelledby="faq-title">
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

        {showExplorer && <CoverageExplorer section={explorer} onQuote={(zone) => openForm('coverage_explorer', { zone })} />}

        <section className={s.final} aria-labelledby="final-title">
          <div className={s.finalText}>
            <h2 id="final-title" className={s.finalTitle}>{finalCta.title}</h2>
            <p className={s.muted}>{finalCta.lead}</p>
            <div className={s.finalActions}>
              <button type="button" className={s.btnPrimary} onClick={() => openForm('final')}>{finalCta.primary}</button>
              <WhatsAppLink className={s.btnWa} location="final">{finalCta.whatsapp}</WhatsAppLink>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        brand={brand}
        config={footer}
        onQuote={() => openForm('footer')}
        whatsappHref={whatsappUrl(brand.whatsapp, `Hi ${brand.name}, I'd like a PPF price.`)}
      />

      {/* Powered-by credit, same as the Wraptors Dubai site footer. */}
      <div className={s.powered}>
        <span className={s.poweredLabel}>Powered By</span>
        <a href="https://thediablo.co/" target="_blank" rel="noopener noreferrer" className={s.poweredBrand}>Diablo</a>
      </div>

      {/* Mobile / tablet floating dock */}
      <div className={`${s.dock} ${dockHidden ? s.dockHidden : ''}`} inert={dockHidden}>
        <a href={brand.phoneHref} className={s.btnWa} onClick={() => track('call_click', { location: 'dock' })}>{header.dockCall}</a>
        <WhatsAppLink className={`${s.btnWa} ${s.dockWa}`} location="dock">
          <WhatsAppIcon />
          <span className="sr-only">{header.dockText}</span>
        </WhatsAppLink>
      </div>
    </>
  );
}
