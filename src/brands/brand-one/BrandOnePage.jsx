import { useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import BrandEnquiryForm, { enquiryText } from '../shared/BrandEnquiryForm.jsx';
import { WhatsAppIcon, Wordmark, scrollToId, themeStyle, useDock } from '../shared/brandKit.jsx';
import { CURRENCY, PRICE_NOTE, formatPrice } from '../shared/services.js';
import HowItWorks from '../shared/HowItWorks.jsx';
import Faq from '../shared/Faq.jsx';
import CallbackForm from '../shared/CallbackForm.jsx';
import Location from '../shared/Location.jsx';
import {
  brand, callback, ceramic, enquiry, faq, footer, hero, howItWorks, location, nav, packages, packagesSection, theme, work,
} from './config.js';
import s from './BrandOnePage.module.css';

const PAGE_ID = 'brand-one';
const FORM_ID = 'brand-one-enquiry';
const CALLBACK_ID = 'brand-one-callback';
const pad = (i) => String(i + 1).padStart(2, '0');

function Price({ p, className }) {
  return (
    <span className={className}>
      <span className={s.cur}>{CURRENCY}</span>
      <span className={s.num}>{formatPrice(p.price)}</span>
      <span className={s.vat}>{PRICE_NOTE}</span>
    </span>
  );
}

function WaLink({ className, location, text, children }) {
  return (
    <a
      className={className}
      href={whatsappUrl(brand.whatsapp, text || enquiryText(brand, null))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { location })}
    >
      {children}
    </a>
  );
}

export default function BrandOnePage() {
  const [pkgId, setPkgId] = useState(null);
  const heroRef = useRef(null);
  const enquiryRef = useRef(null);
  const callbackRef = useRef(null);
  const dockHidden = useDock(heroRef, enquiryRef, callbackRef);

  const toEnquiry = (e, location) => {
    e?.preventDefault();
    track('cta_click', { location });
    scrollToId('enquire');
  };
  const choose = (id, location) => {
    setPkgId(id);
    track('package_select', { package: id, location });
    scrollToId('enquire');
  };

  return (
    <div className={s.page} style={themeStyle(theme)}>
      <header className={s.header}>
        <a href="#top" className={s.logoLink} aria-label={`${brand.name}, back to top`}>
          <Wordmark brand={brand} className={s.wordmark} markClassName={s.mark} nameClassName={s.wordmarkName} />
        </a>
        <nav className={s.nav} aria-label="Page sections">
          {nav.map((l) => <a key={l.href} href={l.href} onClick={() => track('nav_click', { target: l.href })}>{l.label}</a>)}
        </nav>
        <div className={s.headerEnd}>
          <a className={s.headerPhone} href={brand.phoneHref} onClick={() => track('call_click', { location: 'header' })}>{brand.phoneDisplay}</a>
          <WaLink className={s.headerWa} location="header">
            <WhatsAppIcon size={16} />
            <span className={s.headerWaText}>WhatsApp</span>
          </WaLink>
        </div>
      </header>

      <main id="top">
        {/* Hero: copy and the price ledger on the left, the photo on the right
            (desktop); on phones the photo fills the screen behind the copy. */}
        <section className={s.hero} aria-labelledby="hero-title" ref={heroRef}>
          <div className={s.heroMedia}>
            <Picture {...IMG[hero.image]} priority className={s.heroImg} sizes="(min-width: 1000px) 52vw, 100vw" alt={hero.imageAlt} />
          </div>
          <div className={s.heroText}>
            <h1 id="hero-title" className={s.eyebrow}>{hero.h1}</h1>
            <p className={s.heroTitle}>{hero.title}</p>
            <ul className={s.ledger} aria-label="Packages and prices">
              {packages.map((p) => (
                <li key={p.id}>
                  <button type="button" className={s.ledgerRow} onClick={() => choose(p.id, 'hero_ledger')}>
                    <span className={s.ledgerName}>{p.name}</span>
                    <Price p={p} className={s.ledgerPrice} />
                  </button>
                </li>
              ))}
            </ul>
            <p className={s.heroNote}><span className={s.plus} aria-hidden="true">+</span>{hero.ceramicNote}</p>
            <div className={s.actions}>
              <a href="#enquire" className={s.btn} onClick={(e) => toEnquiry(e, 'hero')}>{hero.primaryCta}</a>
              <WaLink className={s.btnGhost} location="hero"><WhatsAppIcon size={18} /><span>{hero.whatsappCta}</span></WaLink>
            </div>
          </div>
        </section>

        <section id="packages" className={s.packages} aria-labelledby="packages-title">
          <div className={s.head}>
            <p className={s.kicker}>{packagesSection.kicker}</p>
            <h2 id="packages-title" className={s.h2}>{packagesSection.title}</h2>
          </div>
          <ol className={s.pkgList}>
            {packages.map((p, i) => (
              <li key={p.id} className={s.pkg}>
                <span className={s.pkgIndex} aria-hidden="true">{pad(i)}</span>
                <div className={s.pkgMedia}>
                  <Picture {...IMG[p.image]} className={s.cover} style={{ objectPosition: p.imagePosition }} sizes="(min-width: 1000px) 30vw, (min-width: 700px) 40vw, 100vw" alt={p.imageAlt} />
                </div>
                <div className={s.pkgBody}>
                  <h3 className={s.pkgName}>{p.name}</h3>
                  <p className={s.pkgSummary}>{p.summary}</p>
                  <p className={s.pkgLabel}>{packagesSection.includesLabel}</p>
                  <ul className={s.pkgIncludes}>
                    {p.includes.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                  <div className={s.pkgFoot}>
                    <Price p={p} className={s.pkgPrice} />
                    <button type="button" className={s.btn} onClick={() => choose(p.id, 'package')} aria-label={`${packagesSection.cta}: ${p.name}`}>
                      {packagesSection.cta}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.ceramic} aria-labelledby="ceramic-title">
          <Picture {...IMG[ceramic.image]} className={s.ceramicImg} sizes="100vw" alt={ceramic.imageAlt} />
          <div className={s.ceramicText}>
            <p className={s.kicker}>{ceramic.kicker}</p>
            <h2 id="ceramic-title" className={s.ceramicTitle}>{ceramic.title}</h2>
            <p className={s.ceramicLead}>{ceramic.lead}</p>
          </div>
        </section>

        <section id="work" className={s.work} aria-labelledby="work-title">
          <div className={s.head}>
            <p className={s.kicker}>{work.kicker}</p>
            <h2 id="work-title" className={s.h2}>{work.title}</h2>
          </div>
          <ul className={s.workGrid}>
            {work.items.map((w) => (
              <li key={w.image} className={s.workItem}>
                <Picture {...IMG[w.image]} className={s.cover} style={{ objectPosition: w.pos }} sizes="(min-width: 1000px) 34vw, (min-width: 700px) 50vw, 80vw" alt={w.alt} />
              </li>
            ))}
          </ul>
        </section>

        <HowItWorks copy={howItWorks} />

        <section id="enquire" className={s.enquire} aria-labelledby="enquire-title" ref={enquiryRef}>
          <div className={s.enquireIntro}>
            <p className={s.kicker}>{enquiry.kicker}</p>
            <h2 id="enquire-title" className={s.h2}>{enquiry.title}</h2>
            <p className={s.lead}>{enquiry.lead}</p>
            <p className={s.call}>
              {enquiry.callLabel}{' '}
              <a href={brand.phoneHref} onClick={() => track('call_click', { location: 'enquire' })}>{brand.phoneDisplay}</a>
            </p>
          </div>
          <BrandEnquiryForm
            brand={brand}
            packages={packages}
            selectedId={pkgId}
            onSelect={setPkgId}
            copy={enquiry}
            s={s}
            pageId={PAGE_ID}
            formId={FORM_ID}
          />
        </section>

        <Faq copy={faq} />

        <div ref={callbackRef} className={s.callbackWrap}>
          <CallbackForm brand={brand} copy={callback} pageId={PAGE_ID} formId={CALLBACK_ID} />
        </div>

        <Location copy={location} />
      </main>

      <footer className={s.footer}>
        <div className={s.footerTop}>
          <Wordmark brand={brand} className={s.wordmark} markClassName={s.mark} nameClassName={s.wordmarkName} />
          <p className={s.footerLine}>{footer.line}</p>
          <div className={s.footerLinks}>
            <WaLink className={s.footerLink} location="footer">WhatsApp</WaLink>
            <a className={s.footerLink} href={brand.phoneHref} onClick={() => track('call_click', { location: 'footer' })}>{brand.phoneDisplay}</a>
          </div>
        </div>
        <p className={s.powered}>{footer.poweredBy}</p>
      </footer>

      <div className={`${s.dock} ${dockHidden ? s.dockHidden : ''}`} inert={dockHidden}>
        <a href="#enquire" className={s.btn} onClick={(e) => toEnquiry(e, 'dock')}>{hero.primaryCta}</a>
        <WaLink className={s.dockWa} location="dock"><WhatsAppIcon size={22} /><span className="sr-only">WhatsApp</span></WaLink>
      </div>
    </div>
  );
}
