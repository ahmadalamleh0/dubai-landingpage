import { useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { enquiryText } from '../shared/BrandEnquiryForm.jsx';
import { TrustPill, WhatsAppIcon, Wordmark, scrollToId, themeStyle, useDock } from '../shared/brandKit.jsx';
import { CURRENCY, PRICE_NOTE, formatPrice, priceText } from '../shared/services.js';
import PackageBuilder from '../shared/PackageBuilder.jsx';
import PaintLayers from '../shared/PaintLayers.jsx';
import HowItWorks from '../shared/HowItWorks.jsx';
import Faq from '../shared/Faq.jsx';
import CallbackForm from '../shared/CallbackForm.jsx';
import Location from '../shared/Location.jsx';
import OtherServices from '../shared/OtherServices.jsx';
import PpfIntro from '../shared/PpfIntro.jsx';
import PpfEducation from '../shared/PpfEducation.jsx';
import OfferBar from '../shared/OfferBar.jsx';
import BrandFooter from '../shared/BrandFooter.jsx';
import { footerContact } from '../shared/content.js';
import {
  brand, builder, callback, ceramic, faq, footer, hero, howItWorks, location, nav, offerBar, otherServices, ppfIntro, ppfEducation, trustPill,
  packages, packagesSection, paintLayers, portfolio, priceBadge, theme,
} from './config.js';
import k from '../shared/blocks.module.css';
import s from './BrandTwoPage.module.css';

const PAGE_ID = 'brand-two';
const CALLBACK_ID = 'brand-two-callback';
const lowest = packages.reduce((a, b) => (b.price < a.price ? b : a));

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

export default function BrandTwoPage() {
  const [pkgId, setPkgId] = useState(null);
  const heroRef = useRef(null);
  const enquiryRef = useRef(null);
  const callbackRef = useRef(null);
  const [callTopic, setCallTopic] = useState(null);
  // Builder → "Book my call": pick the package in the call-back form, go there.
  const bookCall = (pkg) => { setCallTopic({ name: pkg.name, key: Date.now() }); scrollToId('callback'); };
  const dockHidden = useDock(heroRef, enquiryRef, callbackRef);
  // No top bar over the first screen: the hero gets the whole screen and the
  // bar slides in once the visitor scrolls past it (client, 2026-12-14).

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
      <OfferBar copy={offerBar} target="enquire" />
      <header className={s.header}>
        <nav className={s.nav} aria-label="Page sections">
          {nav.map((l) => <a key={l.href} href={l.href} onClick={() => track('nav_click', { target: l.href })}>{l.label}</a>)}
        </nav>
        <a href="#top" className={s.logoLink} aria-label={`${brand.name}, back to top`}>
          <Wordmark brand={brand} className={s.wordmark} markClassName={s.mark} nameClassName={s.wordmarkName} />
        </a>
        <div className={s.headerEnd}>
          <a className={s.headerPhone} href={brand.phoneHref} onClick={() => track('call_click', { location: 'header' })}>{brand.phoneDisplay}</a>
          <WaLink className={s.headerWa} location="header"><WhatsAppIcon size={20} /><span className="sr-only">WhatsApp</span></WaLink>
          <a href="#enquire" className={s.headerCta} onClick={(e) => toEnquiry(e, 'header')}>{hero.primaryCta}</a>
        </div>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="hero-title" ref={heroRef}>
          <div className={s.heroText}>
            <TrustPill text={trustPill} className={s.trust} />
            <h1 id="hero-title" className={s.kicker}>{hero.h1}</h1>
            <p className={s.heroTitle}>{hero.title}</p>
            <p className={s.heroLead}>{hero.lead.replace('{from}', priceText(lowest))}</p>
            <div className={s.actions}>
              <a href="#enquire" className={s.btn} onClick={(e) => toEnquiry(e, 'hero')}>{hero.primaryCta}</a>
              <WaLink className={s.btnLine} location="hero"><WhatsAppIcon size={17} /><span>{hero.whatsappCta}</span></WaLink>
            </div>
          </div>
          <div className={s.heroMedia}>
            <Picture {...IMG[hero.image]} priority className={s.cover} sizes="100vw" alt={hero.imageAlt} />
          </div>
        </section>

        <PpfIntro copy={ppfIntro} />

        <section id="enquire" className={s.enquire} aria-label={builder.title} ref={enquiryRef}>
          <PackageBuilder
            brand={brand}
            packages={packages}
            selectedId={pkgId}
            onSelect={setPkgId}
            copy={builder}
            onBookCall={bookCall}
          />
        </section>

        <PpfEducation brand={brand} copy={ppfEducation} />

        <section id="packages" className={s.packages} aria-labelledby="packages-title">
          <div className={s.head}>
            <p className={s.kicker}>{packagesSection.kicker}</p>
            <h2 id="packages-title" className={s.h2}>{packagesSection.title}</h2>
          </div>
          <ul className={s.pkgGrid}>
            {packages.map((p) => (
              <li key={p.id} className={s.pkg}>
                <div className={s.pkgMedia}>
                  <Picture {...IMG[p.image]} className={s.cover} style={{ objectPosition: p.imagePosition }} sizes="(min-width: 900px) 32vw, 100vw" alt={p.imageAlt} />
                </div>
                <h3 className={s.pkgName}>{p.name}</h3>
                <div className={s.pkgPriceRow}>
                  <p className={s.pkgPrice}>
                    <span className={s.cur}>{CURRENCY}</span>
                    <span className={s.num}>{formatPrice(p.price)}</span>
                    <span className={s.vat}>{PRICE_NOTE}</span>
                  </p>
                  <span className={`${k.burst} ${s.burst}`}>
                    <span className={k.burstSmall}>{priceBadge.small}</span>
                    <span className={k.burstBig}>{priceBadge.big}</span>
                  </span>
                </div>
                <p className={s.pkgSummary}>{p.summary}</p>
                <div className={s.pkgIncludes}>
                  <p className={s.smallLabel}>{packagesSection.includesLabel}</p>
                  <ul>{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <button type="button" className={s.pkgCta} onClick={() => choose(p.id, 'package')}>
                  {packagesSection.cta} {p.name}
                  <span aria-hidden="true" className={s.arrow}>→</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="ceramic" className={s.ceramic} aria-labelledby="ceramic-title">
          <div className={s.ceramicText}>
            <p className={s.kicker}>{ceramic.kicker}</p>
            <h2 id="ceramic-title" className={s.ceramicTitle}>{ceramic.title}</h2>
            <p className={s.ceramicLead}>{ceramic.lead}</p>
          </div>
          <div className={s.ceramicMedia}>
            <Picture {...IMG[ceramic.image]} className={s.cover} sizes="(min-width: 900px) 40vw, 100vw" alt={ceramic.imageAlt} />
          </div>
        </section>

        <PaintLayers copy={paintLayers} />

        <HowItWorks copy={howItWorks} />

        {/* Photos only, no heading (client, 2026-12-14); the label names it for screen readers. */}
        <section id="portfolio" className={s.portfolio} aria-label={portfolio.label}>
          <ul className={s.portfolioGrid}>
            {portfolio.items.map((w) => (
              <li key={w.image} className={s.portfolioItem}>
                <Picture {...IMG[w.image]} className={s.cover} style={{ objectPosition: w.pos }} sizes="(min-width: 760px) 45vw, 85vw" alt={w.alt} />
              </li>
            ))}
          </ul>
        </section>

        <Faq copy={faq} />

        <div ref={callbackRef} className={s.callbackWrap}>
          <CallbackForm brand={brand} copy={callback} pageId={PAGE_ID} formId={CALLBACK_ID} topic={callTopic} />
        </div>

        <Location copy={location} />
        <OtherServices copy={otherServices} />
      </main>

      <BrandFooter
        brand={brand}
        copy={footer}
        contact={{ ...footerContact, whatsappText: enquiryText(brand, null) }}
        wordmarkClassName={s.wordmark}
        markClassName={s.mark}
        nameClassName={s.wordmarkName}
      />

      <div className={`${s.dock} ${dockHidden ? s.dockHidden : ''}`} inert={dockHidden}>
        <a href="#enquire" className={s.btn} onClick={(e) => toEnquiry(e, 'dock')}>{hero.primaryCta}</a>
        <WaLink className={s.dockWa} location="dock"><WhatsAppIcon size={22} /><span className="sr-only">WhatsApp</span></WaLink>
      </div>
    </div>
  );
}
