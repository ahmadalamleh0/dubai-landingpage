import Picture, { IMG } from '../../shared/Picture.jsx';
import Field from '../../shared/Field.jsx';
import { useEnquiryForm } from '../../shared/useEnquiryForm.js';
import { enquiryWhatsAppText, whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { assurances, brand, campaign, chapters, enquiry, offer, positioning } from './content.js';
import s from './CampaignPage.module.css';

const PAGE_ID = 'ppf-campaign';
const FORM_ID = 'campaign-enquiry';
const offerName = (id) => offer.items.find((o) => o.id === id)?.name || '';

function WhatsAppLink({ location, className, text, children }) {
  return (
    <a
      className={className}
      href={whatsappUrl(brand.whatsapp, text || `Hello ${brand.name}, I'd like to enquire about PPF.`)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { location, campaign_id: campaign.id })}
    >
      {children}
    </a>
  );
}

function toEnquiry(location, offerId, set) {
  track('cta_click', { location, campaign_id: campaign.id });
  if (offerId) set('coverage', offerId);
  document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => document.getElementById(`${FORM_ID}-name`)?.focus({ preventScroll: true }), 500);
}

export default function CampaignPage() {
  const f = useEnquiryForm({ pageId: PAGE_ID, formId: FORM_ID, required: ['name', 'phone', 'vehicle'] });

  return (
    <>
      <header className={s.header}>
        <span className={s.wordmark} data-tbc>{brand.name}</span>
        <button type="button" className={s.headerCta} onClick={() => toEnquiry('header', null, f.set)}>{campaign.cta}</button>
      </header>

      <main>
        <section className={s.hero} aria-labelledby="hero-title">
          {/* Art-directed: cinematic wide frame on desktop, portrait on phones */}
          <picture className={s.heroMedia}>
            <source media="(min-width: 900px)" srcSet="/img/gtr-studio-wide-800.webp 800w, /img/gtr-studio-wide-1280.webp 1280w" sizes="100vw" width={IMG.gtrWide.w} height={IMG.gtrWide.h} />
            <img
              src="/img/gwagon-studio-800.webp"
              srcSet="/img/gwagon-studio-480.webp 480w, /img/gwagon-studio-800.webp 800w, /img/gwagon-studio-1098.webp 1098w"
              sizes="100vw"
              width={IMG.gwagon.w}
              height={IMG.gwagon.h}
              alt="A car under the studio light grid, ready for paint protection film"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className={s.heroText}>
            <p className={s.offerLine}>
              <span data-tbc={campaign.offer.tbc || undefined}>{campaign.offer.text}</span>
              <span className={s.validity} data-tbc={campaign.validity.tbc || undefined}>{campaign.validity.text}</span>
            </p>
            <h1 id="hero-title" className={s.heroTitle}>{campaign.title}</h1>
            <div className={s.heroFoot}>
              <p className={s.heroLead}>{campaign.lead}</p>
              <button type="button" className={s.btnBrass} onClick={() => toEnquiry('hero', null, f.set)}>{campaign.cta}</button>
            </div>
          </div>
        </section>

        <section className={s.positioning} aria-label="About the service">
          <p>{positioning}</p>
        </section>

        <section className={s.chapters} aria-labelledby="chapters-title">
          <h2 id="chapters-title" className="sr-only">Why paint protection film</h2>
          {chapters.map((c) => (
            <article key={c.title} className={s.chapter}>
              <Picture {...IMG[c.img]} className={s.chapterImg} sizes="(min-width: 900px) 45vw, 100vw" alt={c.alt} />
              <div className={s.chapterText}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            </article>
          ))}
        </section>

        <section className={s.offer} aria-labelledby="offer-title">
          <div className={s.offerHead}>
            <h2 id="offer-title" className={s.h2}>{offer.title}</h2>
            <p>{offer.intro}</p>
          </div>
          <ul className={s.offerList}>
            {offer.items.map((o) => (
              <li key={o.id}>
                <button type="button" className={s.offerRow} onClick={() => toEnquiry(`offer_${o.id}`, o.id, f.set)}>
                  <span className={s.offerName} data-tbc>{o.name}</span>
                  <span className={s.offerDetail}>{o.detail}</span>
                  <span className={s.offerPrice} data-tbc>{o.price}</span>
                  <span className="sr-only">: enquire about this package</span>
                </button>
              </li>
            ))}
          </ul>
          <p className={s.terms} data-tbc>{offer.terms}</p>
        </section>

        <section className={s.assurances} aria-labelledby="assurances-title">
          <h2 id="assurances-title" className={s.h2}>{assurances.title}</h2>
          <dl className={s.assuranceList}>
            {assurances.items.map((a) => (
              <div key={a.label}>
                <dt>{a.label}</dt>
                <dd data-tbc>{a.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="enquire" className={s.enquiry} aria-labelledby="enquiry-title">
          <div className={s.enquiryInner}>
            <div className={s.enquiryIntro}>
              <h2 id="enquiry-title" className={s.h2}>{enquiry.title}</h2>
              <p>{enquiry.lead}</p>
              <p className={s.direct}>
                Prefer to talk? <a href={brand.phoneHref} data-tbc>{brand.phoneDisplay}</a> or{' '}
                <WhatsAppLink location="enquiry_intro">message us on WhatsApp</WhatsAppLink>.
              </p>
            </div>

            {f.status === 'sent' ? (
              <div className={s.sent} role="status">
                <h3>{enquiry.sentTitle}</h3>
                <p>{enquiry.sentBody}</p>
                <WhatsAppLink className={s.btnInk} location="form_success" text={enquiryWhatsAppText(brand.name, f.form, offerName(f.form.coverage))}>
                  Continue on WhatsApp
                </WhatsAppLink>
              </div>
            ) : (
              <form className={s.form} onSubmit={f.submit} noValidate data-form-id={FORM_ID}>
                <Field s={s} formId={FORM_ID} field="name" label="Name" autoComplete="name" error={f.errors.name} {...f.bind('name')} />
                <Field s={s} formId={FORM_ID} field="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" error={f.errors.phone} {...f.bind('phone')} />
                <Field s={s} formId={FORM_ID} field="email" label="Email" optional type="email" autoComplete="email" error={f.errors.email} {...f.bind('email')} />
                <Field s={s} formId={FORM_ID} field="vehicle" label="Vehicle" placeholder="Make, model and year" error={f.errors.vehicle} {...f.bind('vehicle')} />
                <Field s={s} formId={FORM_ID} field="coverage" label="Package" as="select" {...f.bind('coverage')}>
                  <option value="">Undecided</option>
                  {offer.items.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                </Field>
                <Field s={s} formId={FORM_ID} field="message" label="Message" optional as="textarea" rows={3} {...f.bind('message')} />
                <button type="submit" className={s.btnInk} disabled={f.status === 'sending'}>
                  {f.status === 'sending' ? enquiry.sending : enquiry.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span className={s.wordmark} data-tbc>{brand.name}</span>
        <span data-tbc>{brand.address}</span>
        <a href={`mailto:${brand.email}`} data-tbc>{brand.email}</a>
        <span>© {new Date().getFullYear()} {brand.name}</span>
      </footer>
    </>
  );
}
