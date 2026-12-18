import { useEffect, useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { enquiryText } from '../shared/BrandEnquiryForm.jsx';
import { PhoneIcon, TrustPill, WhatsAppIcon, Wordmark, scrollToId, themeStyle, useDock, WarrantyBadge, usePackageRow } from '../shared/brandKit.jsx';
import { CURRENCY, OFFER_ONLY, PRICE_NOTE, formatPrice, priceText } from '../shared/services.js';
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
import PhotoCarousel from '../shared/PhotoCarousel.jsx';
import WhyChoose from '../shared/WhyChoose.jsx';
import BrandFooter from '../shared/BrandFooter.jsx';
import FloatingWhatsApp from '../shared/FloatingWhatsApp.jsx';
import Reviews from '../shared/Reviews.jsx';
import TintSection from '../shared/TintSection.jsx';
import { footerContact } from '../shared/content.js';
import {
  brand, builder, callback, faq, footer, hero, howItWorks, location, nav, offerBar, otherServices, ppfIntro, ppfEducation, whyChoose, warranty, trustPill,
  packages, packagesSection, paintLayers, portfolio, priceBadge, theme, offers, tint, reviews,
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
  const pkgRow = usePackageRow(offers.length);
  const heroRef = useRef(null);
  const enquiryRef = useRef(null);
  const callbackRef = useRef(null);
  const [callTopic, setCallTopic] = useState(null);
  // Builder → "Book my call": pick the package in the call-back form, go there.
  const bookCall = (pkg) => { setCallTopic({ name: pkg.name, key: Date.now() }); scrollToId('callback'); };
  const dockHidden = useDock(heroRef, enquiryRef, callbackRef);
  // No menu over the first screen: the hero gets the whole screen and the
  // menu slides in once the visitor scrolls past it (client, 2026-12-14 and
  // 2026-12-15). Starts hidden (also in the pre-rendered HTML, so it never
  // flashes); shown as soon as less than 96px of the hero is left on screen.
  const [overHero, setOverHero] = useState(true);
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !('IntersectionObserver' in window)) { setOverHero(false); return undefined; }
    const io = new IntersectionObserver(([e]) => setOverHero(e.isIntersecting), { rootMargin: '-96px 0px 0px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toEnquiry = (e, location) => {
    e?.preventDefault();
    track('cta_click', { location });
    scrollToId('enquire');
  };

  return (
    <div className={s.page} style={themeStyle(theme)}>
      <OfferBar copy={offerBar} target="enquire" />
      <header className={`${s.header} ${overHero ? s.headerAway : ''}`}>
        <nav className={s.nav} aria-label="Page sections">
          {nav.map((l) => <a key={l.href} href={l.href} onClick={() => track('nav_click', { target: l.href })}>{l.label}</a>)}
        </nav>
        <a href="#top" className={s.logoLink} aria-label={`${brand.name}, back to top`}>
          <Wordmark brand={brand} className={s.wordmark} markClassName={s.mark} nameClassName={s.wordmarkName} />
        </a>
        <div className={s.headerEnd}>
          <a className={s.headerPhone} href={brand.phoneHref} aria-label={`Call ${brand.phoneDisplay}`} onClick={() => track('call_click', { location: 'header' })}><PhoneIcon size={18} /></a>
          <WaLink className={s.headerWa} location="header"><WhatsAppIcon size={20} /><span className="sr-only">WhatsApp</span></WaLink>
          <a href="#enquire" className={s.headerCta} onClick={(e) => toEnquiry(e, 'header')}>{hero.primaryCta}</a>
        </div>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="hero-title" ref={heroRef}>
          <div className={s.heroText}>
            <p className={s.heroPlace}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.9 12 21 12 21z" /><circle cx="12" cy="9.8" r="2.3" /></svg>
              {hero.location}
            </p>
            <h1 id="hero-title" className={s.kicker}>{hero.h1}</h1>
            <p className={s.heroTitle}>{hero.title}</p>
            <p className={s.heroLead}>{hero.lead.replace('{from}', priceText(lowest).replace(/ /g, '\u00a0'))}</p>
            {/* Trust pill sits just above the buttons (client, 2026-12-14). */}
            {/* Warranty badge beside it (client, 2026-12-15). */}
            <div className={s.badges}>
              <WarrantyBadge text={warranty.badge} />
              <TrustPill text={trustPill} />
            </div>
            {/* Availability: a quiet line just above the buttons (client,
                2026-12-18; under them it met the floating WhatsApp button). */}
            <p className={s.heroAvail}><span className={s.availDot} aria-hidden="true" />{hero.availability}</p>
            <div className={s.actions}>
              <a href="#enquire" className={s.btn} onClick={(e) => toEnquiry(e, 'hero')}>{hero.heroCta}</a>
              <WaLink className={s.btnLine} location="hero"><WhatsAppIcon size={17} /><span>{hero.whatsappCta}</span></WaLink>
            </div>
          </div>
          <div className={s.heroMedia}>
            <Picture {...IMG[hero.image]} priority className={s.cover} sizes="100vw" alt={hero.imageAlt} />
          </div>
        </section>

        <PpfIntro copy={ppfIntro} />

        <PaintLayers copy={paintLayers} />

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

        <section id="packages" className={s.packages} aria-labelledby="packages-title">
          <div className={s.head}>
            <h2 id="packages-title" className={s.h2}>{packagesSection.title}</h2>
          </div>
          <div className={s.pkgToggle} role="group" aria-label="Show a package">
            {offers.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={s.pkgToggleBtn}
                aria-pressed={pkgRow.active === i}
                aria-controls={`pkg-${p.id}`}
                onClick={() => { pkgRow.show(i); track('package_toggle', { package: p.id }); }}
              >
                {p.name}
              </button>
            ))}
          </div>
          {/* The three packages plus Roof Wrap (client, 2026-12-17). */}
          <ul className={s.pkgGrid} ref={pkgRow.rowRef}>
            {offers.map((p) => (
              <li key={p.id} id={`pkg-${p.id}`} className={s.pkg}>
                <div className={s.pkgMedia}>
                  <Picture {...IMG[p.image]} className={s.cover} style={{ objectPosition: p.imagePosition }} sizes="(min-width: 900px) 25vw, 82vw" alt={p.imageAlt} />
                  {/* Free ceramic coating badge on the film packages only,
                      as a sticker on the photo's corner (four cards since
                      2026-12-17: no room beside the price). */}
                  {!OFFER_ONLY.includes(p.id) && (
                    <span className={`${k.burst} ${s.burst}`}>
                      <span className={k.burstSmall}>{priceBadge.small}</span>
                      <span className={k.burstBig}>{priceBadge.big}</span>
                    </span>
                  )}
                </div>
                <h3 className={s.pkgName}>{p.name}</h3>
                {p.finish && <p className={s.pkgFinish}>{p.finish}</p>}
                {warranty.covers(p.id) && <WarrantyBadge text={warranty.card} tone="line" className={s.pkgWarranty} />}
                <div className={s.pkgPriceRow}>
                  <p className={s.pkgPrice}>
                    <span className={s.cur}>{CURRENCY}</span>
                    <span className={s.num}>{formatPrice(p.price)}</span>
                    <span className={s.vat}>{PRICE_NOTE}</span>
                  </p>
                </div>
                <p className={s.pkgSummary}>{p.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Window tint: its own section after the offers (client, 2026-12-17). */}
        <TintSection brand={brand} copy={tint} variant="two" />

        {/* Packages → exposure grid → photos (client, 2026-12-15). */}
        <PpfEducation brand={brand} copy={ppfEducation} showIntro={false} showCta={false} />

        {/* Photos only, no heading (client, 2026-12-14); the label names it for screen readers. */}
        <section id="portfolio" className={s.portfolio} aria-label={portfolio.label}>
          <PhotoCarousel items={portfolio.items} label={portfolio.label} />
        </section>

        <WhyChoose copy={whyChoose} />

        {/* Google reviews after why choose us (client, 2026-12-17). */}
        <Reviews copy={reviews} titleClassName={s.h2} />

        <HowItWorks copy={howItWorks} />

        {/* Areas served + location card before Questions (client, 2026-12-15). */}
        <Location copy={location} />

        <Faq copy={faq} />

        <div ref={callbackRef} className={s.callbackWrap}>
          <CallbackForm brand={brand} copy={callback} pageId={PAGE_ID} formId={CALLBACK_ID} topic={callTopic} />
        </div>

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

      {/* Phones: the dock carries the enquiry button; WhatsApp is the
          floating button beside it, which stays on screen all the way down. */}
      <div className={`${s.dock} ${dockHidden ? s.dockHidden : ''}`} inert={dockHidden}>
        <a href="#enquire" className={s.btn} onClick={(e) => toEnquiry(e, 'dock')}>{hero.primaryCta}</a>
      </div>
      <FloatingWhatsApp href={whatsappUrl(brand.whatsapp, enquiryText(brand, null))} label={`WhatsApp ${brand.name}`} avoidRef={enquiryRef} hidden={overHero} />
    </div>
  );
}
