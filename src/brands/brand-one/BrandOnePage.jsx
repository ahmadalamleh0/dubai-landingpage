import { useEffect, useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { enquiryText } from '../shared/BrandEnquiryForm.jsx';
import { WhatsAppIcon, Wordmark, scrollToId, themeStyle, useDock, WarrantyTag, usePackageRow } from '../shared/brandKit.jsx';
import { CURRENCY, OFFER_ONLY, PRICE_NOTE, formatPrice } from '../shared/services.js';
import HowItWorks from '../shared/HowItWorks.jsx';
import Faq from '../shared/Faq.jsx';
import PackageBuilder from '../shared/PackageBuilder.jsx';
import CallbackForm from '../shared/CallbackForm.jsx';
import Location from '../shared/Location.jsx';
import OtherServices from '../shared/OtherServices.jsx';
import FeatureRow from '../shared/FeatureRow.jsx';
import PpfEducation from '../shared/PpfEducation.jsx';
import PhotoCarousel from '../shared/PhotoCarousel.jsx';
import WhyList from './WhyList.jsx';
import DetailCraft from './DetailCraft.jsx';
import BrandFooter from '../shared/BrandFooter.jsx';
import FloatingWhatsApp from '../shared/FloatingWhatsApp.jsx';
import Reviews from '../shared/Reviews.jsx';
import TintSection from '../shared/TintSection.jsx';
import { footerContact } from '../shared/content.js';
import {
  brand, builder, callback, faq, footer, hero, howItWorks, location, nav, detailCraft, features, otherServices, ppfEducation, whyStats, warranty, packages, packagesSection, theme, work,
  offers, tint, reviews,
} from './config.js';
import s from './BrandOnePage.module.css';

const PAGE_ID = 'brand-one';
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
  const callbackRef = useRef(null);
  const buildRef = useRef(null);
  const [callTopic, setCallTopic] = useState(null);
  const pkgRow = usePackageRow(offers.length); // phones/tablets: the card in view
  const dockHidden = useDock(heroRef, buildRef, callbackRef);
  // No menu over the hero (client, 2026-12-15): the photo gets the whole
  // first screen; the bar slides in once less than 96px of the hero is left
  // on screen. Hidden from the first paint (pre-rendered HTML too).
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
    scrollToId('build');
  };
  // Builder → Book my call: the call-back form with the package picked.
  const bookCall = (pkg) => { setCallTopic({ name: pkg.name, key: Date.now() }); scrollToId('callback'); };
  const choose = (id, location) => {
    setPkgId(id);
    track('package_select', { package: id, location });
    scrollToId('build');
  };

  return (
    <div className={s.page} style={themeStyle(theme)}>
      <header className={`${s.header} ${overHero ? s.headerAway : ''}`}>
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
        {/* Hero: headline at the top over the studio wall, description,
            offer and buttons at the bottom over the floor; the car between. */}
        <section className={s.hero} aria-labelledby="hero-title" ref={heroRef}>
          <div className={s.heroMedia}>
            <Picture {...IMG[hero.image]} priority className={s.heroImg} sizes="100vw" alt={hero.imageAlt} />
          </div>
          <div className={s.heroText}>
            {/* Location left, warranty right, on one row (client, 2026-12-15). */}
            <div className={s.heroTop}>
              <p className={s.heroPlace}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.9 12 21 12 21z" /><circle cx="12" cy="9.8" r="2.3" /></svg>
                {hero.location}
              </p>
              <WarrantyTag years={warranty.years} lines={warranty.tag.hero} tone="clear" className={s.heroWarranty} />
            </div>
            <h1 id="hero-title" className={s.heroTitle}>{hero.h1} <span className={s.heroAccent}>{hero.h1Accent}</span></h1>
            {/* Description sits right above the buttons (client, 2026-12-15). */}
            <p className={s.heroLead}>{hero.lead}</p>
            {/* Availability: a quiet line just above the buttons (client, 2026-12-18). */}
            <p className={s.heroAvail}><span className={s.availDot} aria-hidden="true" />{hero.availability}</p>
            <div className={s.actions}>
              <a href="#packages" className={s.btn} onClick={(e) => { e.preventDefault(); track('cta_click', { location: 'hero' }); scrollToId('packages'); }}>{hero.heroCta}</a>
              <WaLink className={s.btnGhost} location="hero"><WhatsAppIcon size={18} /><span>{hero.whatsappCta}</span></WaLink>
            </div>
            {/* Ceramic offer under the buttons (client, 2026-12-15). */}
            <p className={s.heroNote}><span className={s.plus} aria-hidden="true">+</span>{hero.ceramicNote}</p>
          </div>
        </section>

        {/* PPF craftsmanship straight after the hero (client brief,
            2026-12-15), then the offers; the old intro statement is gone
            (client, 2026-12-15). */}
        <DetailCraft copy={detailCraft} />

        {/* Offers, then the builder. */}
        <section id="packages" className={s.packages} aria-labelledby="packages-title">
          <div className={s.head}>
            <h2 id="packages-title" className={s.h2}>{packagesSection.title}</h2>
          </div>
          {/* Photo cards (client, 2026-12-15): the photo is the card, the
              warranty sits top left, name, price and button on the fade at the
              bottom. Phones/tablets: a swipe row with the next card peeking,
              and a name + price toggle above it. Four offers since
              2026-12-17 (Roof Wrap added): four across on desktop. */}
          <div className={s.pkgPicker} role="group" aria-label={packagesSection.pickerLabel}>
            {offers.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={s.pkgTab}
                aria-pressed={i === pkgRow.active}
                aria-controls={`pkg-${p.id}`}
                onClick={() => { pkgRow.show(i); track('package_toggle', { package: p.id }); }}
              >
                <span className={s.pkgTabName}>{p.name}</span>
                <span className={s.pkgTabPrice}>{CURRENCY} {formatPrice(p.price)}</span>
              </button>
            ))}
          </div>
          <ol className={s.pkgRow} ref={pkgRow.rowRef}>
            {offers.map((p, i) => (
              <li key={p.id} id={`pkg-${p.id}`} className={s.pkg} data-selected={pkgId === p.id || undefined}>
                {/* On the photo: warranty, name, price, button. Under it: what
                    the package is and what's included (client, 2026-12-15). */}
                <div className={s.pkgCard}>
                  <Picture {...IMG[p.image]} className={s.pkgImg} style={{ objectPosition: p.imagePosition }} sizes="(min-width: 1000px) 33vw, 86vw" alt={p.imageAlt} />
                  <div className={s.pkgTop}>
                    {warranty.covers(p.id) ? <WarrantyTag years={warranty.years} lines={warranty.tag.card} tone="clear" /> : <span />}
                    <span className={s.pkgIndex} aria-hidden="true">{pad(i)}</span>
                  </div>
                  <div className={s.pkgBottom}>
                    <h3 className={s.pkgName}>{p.name}</h3>
                    {p.finish && <p className={s.pkgFinish}>{p.finish}</p>}
                    <div className={s.pkgFoot}>
                      <Price p={p} className={s.pkgPrice} />
                      {/* Roof Wrap isn't a builder film: its button opens
                          WhatsApp with the offer in the message. */}
                      {OFFER_ONLY.includes(p.id) ? (
                        <WaLink className={s.pkgCta} location="package" text={enquiryText(brand, p)}>
                          {packagesSection.cta}
                          <span aria-hidden="true">→</span>
                        </WaLink>
                      ) : (
                        <button type="button" className={s.pkgCta} onClick={() => choose(p.id, 'package')} aria-label={`${packagesSection.cta}: ${p.name}`}>
                          {packagesSection.cta}
                          <span aria-hidden="true">→</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                <div className={s.pkgInfo}>
                  <p className={s.pkgSummary}>{p.summary}</p>
                  {p.includes.length > 0 && (
                    <ul className={s.pkgIncludes}>
                      {p.includes.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Package builder, straight after the hero (client, 2026-12-14). */}
        <section id="build" className={s.build} aria-label={builder.title} ref={buildRef}>
          <PackageBuilder brand={brand} packages={packages} selectedId={pkgId} onSelect={setPkgId} copy={builder} onBookCall={bookCall} />
        </section>

        {/* Window tint: its own section after the builder (client, 2026-12-17). */}
        <TintSection brand={brand} copy={tint} variant="one" />

        {/* Explainer graphic, then the photos, then "What are you protecting
            your paint from?" (client, 2026-12-15). */}
        <PpfEducation brand={brand} copy={ppfEducation} showExposure={false} showCta={false} />

        <section id="work" className={s.work} aria-labelledby="work-title">
          <div className={s.head}>
            <h2 id="work-title" className={s.h2}>{work.title}</h2>
          </div>
          <PhotoCarousel items={work.items} label={work.title} />
        </section>

        {/* Benefit strip (invisible, self-healing, resale) under the photos,
            then why choose us (client, 2026-12-15). */}
        <FeatureRow copy={features} />

        {/* Why choose us straight after the photos (client, 2026-12-15). */}
        <WhyList copy={whyStats} />

        {/* Google reviews after why choose us (client, 2026-12-17). */}
        <Reviews copy={reviews} titleClassName={s.h2} />

        <PpfEducation brand={brand} copy={ppfEducation} showIntro={false} showCta={false} id="protect-from" />

        <HowItWorks copy={howItWorks} />

        {/* Areas + "Make an appointment" card before the call-back (client, 2026-12-15). */}
        <Location copy={location} />

        {/* Enquiry form removed (client, 2026-12-15). */}
        <div ref={callbackRef} className={s.callbackWrap}>
          <CallbackForm brand={brand} copy={callback} pageId={PAGE_ID} formId={CALLBACK_ID} topic={callTopic} />
        </div>

        <Faq copy={faq} />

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

      {/* Phones: the dock carries the price button; WhatsApp is the floating
          button beside it, which stays on screen all the way down. */}
      <div className={`${s.dock} ${dockHidden ? s.dockHidden : ''}`} inert={dockHidden}>
        <a href="#build" className={s.btn} onClick={(e) => toEnquiry(e, 'dock')}>{hero.primaryCta}</a>
      </div>
      <FloatingWhatsApp href={whatsappUrl(brand.whatsapp, enquiryText(brand, null))} label={`WhatsApp ${brand.name}`} avoidRef={buildRef} hidden={overHero} />
    </div>
  );
}
