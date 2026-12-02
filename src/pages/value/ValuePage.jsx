import Picture, { IMG } from '../../shared/Picture.jsx';
import Field from '../../shared/Field.jsx';
import { useEnquiryForm } from '../../shared/useEnquiryForm.js';
import { enquiryWhatsAppText, whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { approach, benefits, brand, hero, packages, quote } from './content.js';
import s from './ValuePage.module.css';

const PAGE_ID = 'ppf-value';
const FORM_ID = 'value-quote';
const tierLabel = (id) => packages.tiers.find((t) => t.id === id)?.name || '';

function WhatsAppLink({ location, className, children, text }) {
  return (
    <a
      className={className}
      href={whatsappUrl(brand.whatsapp, text || `Hi ${brand.name}, I'd like a PPF quote.`)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { location })}
    >
      {children}
    </a>
  );
}

function scrollToQuote(location, tierId, setTier) {
  track('cta_click', { location });
  if (tierId) setTier(tierId);
  document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => document.getElementById(`${FORM_ID}-name`)?.focus({ preventScroll: true }), 500);
}

function cell(tier, row) {
  if (!tier.covers.includes(row)) return <span className={s.no}>Not included</span>;
  if (tier.partial?.includes(row)) return <span className={s.part}>Partial</span>;
  return <span className={s.yes}>Included</span>;
}

export default function ValuePage() {
  const f = useEnquiryForm({ pageId: PAGE_ID, formId: FORM_ID, required: ['name', 'phone', 'vehicle'] });
  const setTier = (id) => f.set('coverage', id);

  return (
    <>
      <header className={s.header}>
        <div className={s.headerInner}>
          <a className={s.wordmark} href="#top" data-tbc>{brand.name}</a>
          <nav aria-label="Page sections" className={s.nav}>
            <a href="#benefits">Why PPF</a>
            <a href="#packages">Packages</a>
            <a href="#quote">Quote</a>
          </nav>
          <button type="button" className={s.headerCta} onClick={() => scrollToQuote('header')}>
            {hero.primaryCta}
          </button>
        </div>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.heroText}>
            <p className={s.heroKicker}>PPF in {brand.city}</p>
            <h1 id="hero-title" className={s.heroTitle}>{hero.title}</h1>
            <p className={s.heroLead}>{hero.lead}</p>
            <p className={s.priceFrom}>
              <span>{hero.priceFrom.label}</span>
              <strong data-tbc={hero.priceFrom.tbc || undefined}>{hero.priceFrom.value}</strong>
            </p>
            <div className={s.heroActions}>
              <button type="button" className={s.btnPrimary} onClick={() => scrollToQuote('hero')}>
                {hero.primaryCta}
              </button>
              <WhatsAppLink className={s.btnGhost} location="hero">{hero.secondaryCta}</WhatsAppLink>
            </div>
          </div>
          <figure className={s.heroMedia}>
            <Picture {...IMG.yellowF8} priority sizes="(min-width: 960px) 46vw, 100vw" alt="Yellow Ferrari under studio lights after paint protection film installation" />
          </figure>
        </section>

        <section id="benefits" className={s.benefits} aria-labelledby="benefits-title">
          <div className={s.benefitsHead}>
            <h2 id="benefits-title" className={s.h2}>{benefits.title}</h2>
            <p className={s.sectionLead}>{benefits.intro}</p>
            <Picture {...IMG.yellowInstall} className={s.benefitsImg} sizes="(min-width: 960px) 30vw, 100vw" alt="Technician fitting film to the front bumper of a yellow Ferrari" />
          </div>
          <dl className={s.benefitList}>
            {benefits.items.map((b) => (
              <div key={b.title} className={s.benefit}>
                <dt>{b.title}</dt>
                <dd>{b.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="packages" className={s.packages} aria-labelledby="packages-title">
          <div className={s.packagesHead}>
            <h2 id="packages-title" className={s.h2}>{packages.title}</h2>
            <p className={s.placeholderNote}>{packages.note}</p>
          </div>

          <div className={s.tableWrap}>
            <table className={s.table}>
              <caption className="sr-only">Panels covered by each package</caption>
              <thead>
                <tr>
                  <td />
                  {packages.tiers.map((t) => (
                    <th key={t.id} scope="col" className={t.featured ? s.featuredCol : undefined}>
                      <span className={s.tierName} data-tbc>{t.name}</span>
                      <span className={s.tierPrice} data-tbc>{t.price}</span>
                      <span className={s.tierDetail}>{t.detail}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {packages.rows.map((row) => (
                  <tr key={row}>
                    <th scope="row">{row}</th>
                    {packages.tiers.map((t) => (
                      <td key={t.id} className={t.featured ? s.featuredCol : undefined}>{cell(t, row)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td />
                  {packages.tiers.map((t) => (
                    <td key={t.id} className={t.featured ? s.featuredCol : undefined}>
                      <button type="button" className={t.featured ? s.btnPrimary : s.btnOutline} onClick={() => scrollToQuote(`package_${t.id}`, t.id, setTier)}>
                        Quote {t.name.toLowerCase()}
                      </button>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Mobile: the same data as stacked packages (table is hidden < 760px) */}
          <ul className={s.tierStack}>
            {packages.tiers.map((t) => (
              <li key={t.id} className={`${s.tierCard} ${t.featured ? s.tierCardFeatured : ''}`}>
                <h3 className={s.tierName} data-tbc>{t.name}</h3>
                <p className={s.tierPrice} data-tbc>{t.price}</p>
                <p className={s.tierDetail}>{t.detail}</p>
                <ul className={s.coverList}>
                  {t.covers.map((c) => (
                    <li key={c}>{c}{t.partial?.includes(c) ? ' (partial)' : ''}</li>
                  ))}
                </ul>
                <button type="button" className={t.featured ? s.btnPrimary : s.btnOutline} onClick={() => scrollToQuote(`package_${t.id}`, t.id, setTier)}>
                  Quote {t.name.toLowerCase()}
                </button>
              </li>
            ))}
          </ul>
          <p className={s.footnote}>{packages.footnote}</p>
        </section>

        <section className={s.approach} aria-labelledby="approach-title">
          <Picture {...IMG.waterBeading} className={s.approachImg} sizes="(min-width: 960px) 40vw, 100vw" alt="Water running off a protected black paint finish" />
          <div className={s.approachText}>
            <h2 id="approach-title" className={s.h2}>{approach.title}</h2>
            <ul className={s.approachList}>
              {approach.points.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="quote" className={s.quote} aria-labelledby="quote-title">
          <div className={s.quoteIntro}>
            <h2 id="quote-title" className={s.h2}>{quote.title}</h2>
            <p className={s.sectionLead}>{quote.lead}</p>
            <dl className={s.contactList}>
              <div><dt>Phone</dt><dd><a href={brand.phoneHref} data-tbc>{brand.phoneDisplay}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><WhatsAppLink location="quote_contact">Start a chat</WhatsAppLink></dd></div>
              <div><dt>Studio</dt><dd data-tbc>{brand.address}</dd></div>
            </dl>
          </div>

          <div className={s.formPanel}>
            {f.status === 'sent' ? (
              <div className={s.sent} role="status">
                <h3>{quote.sentTitle}</h3>
                <p>{quote.sentBody}</p>
                <WhatsAppLink className={s.btnGhost} location="form_success" text={enquiryWhatsAppText(brand.name, f.form, tierLabel(f.form.coverage))}>
                  Continue on WhatsApp
                </WhatsAppLink>
              </div>
            ) : (
              <form className={s.form} onSubmit={f.submit} noValidate data-form-id={FORM_ID}>
                <Field s={s} formId={FORM_ID} field="name" label="Name" autoComplete="name" error={f.errors.name} {...f.bind('name')} />
                <div className={s.row}>
                  <Field s={s} formId={FORM_ID} field="phone" label="Phone or WhatsApp" type="tel" inputMode="tel" autoComplete="tel" error={f.errors.phone} {...f.bind('phone')} />
                  <Field s={s} formId={FORM_ID} field="email" label="Email" optional type="email" autoComplete="email" error={f.errors.email} {...f.bind('email')} />
                </div>
                <Field s={s} formId={FORM_ID} field="vehicle" label="Car make and model" placeholder="e.g. Porsche 911 Carrera, 2024" error={f.errors.vehicle} {...f.bind('vehicle')} />
                <Field s={s} formId={FORM_ID} field="coverage" label="Coverage" as="select" {...f.bind('coverage')}>
                  <option value="">Not sure yet</option>
                  {packages.tiers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </Field>
                <Field s={s} formId={FORM_ID} field="message" label="Anything else" optional as="textarea" rows={3} {...f.bind('message')} />
                <button type="submit" className={`${s.btnPrimary} ${s.submit}`} disabled={f.status === 'sending'}>
                  {f.status === 'sending' ? quote.sending : quote.submit}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span className={s.wordmark} data-tbc>{brand.name}</span>
        <p>Paint protection film, {brand.city}.</p>
        <p><a href={`mailto:${brand.email}`} data-tbc>{brand.email}</a></p>
        <p>© {new Date().getFullYear()} {brand.name}</p>
      </footer>
    </>
  );
}
