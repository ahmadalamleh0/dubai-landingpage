import { useEffect, useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { enquiryText } from '../shared/BrandEnquiryForm.jsx';
import { PhoneIcon, TrustPill, WhatsAppIcon, Wordmark, scrollToId, themeStyle, useDock, WarrantyBadge } from '../shared/brandKit.jsx';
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
import PhotoCarousel from '../shared/PhotoCarousel.jsx';
import WhyChoose from '../shared/WhyChoose.jsx';
import BrandFooter from '../shared/BrandFooter.jsx';
import { footerContact } from '../shared/content.js';
import {
  brand, builder, callback, faq, footer, hero, howItWorks, location, nav, offerBar, otherServices, ppfIntro, ppfEducation, whyChoose, warranty, trustPill,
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

// Phones/tablets: the package cards sit in a swipe row, one card and a peek
// of the next (client, 2026-12-15); the toggle above jumps to a card and
// follows the swipe. Desktop shows all three, so the toggle is hidden there.
function usePackageRow(count) {
  const rowRef = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = [...el.children];
        const left = el.scrollLeft + parseFloat(getComputedStyle(el).paddingLeft || 0);
        let best = 0;
        cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - left) < Math.abs(cards[best].offsetLeft - left)) best = i; });
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = count - 1;
        setActive(best);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [count]);
  const show = (i) => {
    const el = rowRef.current;
    const card = el?.children[i];
    if (!card) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || 0), behavior: reduced ? 'instant' : 'smooth' });
    setActive(i);
  };
  return { rowRef, active, show };
}

export default function BrandTwoPage() {
  const [pkgId, setPkgId] = useState(null);
  const pkgRow = usePackageRow(packages.length);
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
          <a className={s.headerPhone} href={brand.phoneHref} aria-label={`Call ${brand.phoneDisplay}`} onClick={() => track('call_click', { location: 'header' })}><PhoneIcon size={18} /></a>
          <WaLink className={s.headerWa} location="header"><WhatsAppIcon size={20} /><span className="sr-only">WhatsApp</span></WaLink>
          <a href="#enquire" className={s.headerCta} onClick={(e) => toEnquiry(e, 'header')}>{hero.primaryCta}</a>
        </div>
      </header>

      <main id="top">
        <section className={s.hero} aria-labelledby="hero-title" ref={heroRef}>
          <div className={s.heroText}>
            <h1 id="hero-title" className={s.kicker}>{hero.h1}</h1>
            <p className={s.heroTitle}>{hero.title}</p>
            <p className={s.heroLead}>{hero.lead.replace('{from}', priceText(lowest).replace(/ /g, '\u00a0'))}</p>
            {/* Trust pill sits just above the buttons (client, 2026-12-14). */}
            {/* Warranty badge beside it (client, 2026-12-15). */}
            <div className={s.badges}>
              <WarrantyBadge text={warranty.badge} />
              <TrustPill text={trustPill} />
            </div>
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
            <p className={s.kicker}>{packagesSection.kicker}</p>
            <h2 id="packages-title" className={s.h2}>{packagesSection.title}</h2>
          </div>
          <div className={s.pkgToggle} role="group" aria-label="Show a package">
            {packages.map((p, i) => (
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
          <ul className={s.pkgGrid} ref={pkgRow.rowRef}>
            {packages.map((p) => (
              <li key={p.id} id={`pkg-${p.id}`} className={s.pkg}>
                <div className={s.pkgMedia}>
                  <Picture {...IMG[p.image]} className={s.cover} style={{ objectPosition: p.imagePosition }} sizes="(min-width: 900px) 32vw, 82vw" alt={p.imageAlt} />
                </div>
                <h3 className={s.pkgName}>{p.name}</h3>
                {warranty.covers(p.id) && <WarrantyBadge text={warranty.card} tone="line" className={s.pkgWarranty} />}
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
              </li>
            ))}
          </ul>
        </section>

        {/* Packages → exposure grid → photos (client, 2026-12-15). */}
        <PpfEducation brand={brand} copy={ppfEducation} showIntro={false} showCta={false} />

        {/* Photos only, no heading (client, 2026-12-14); the label names it for screen readers. */}
        <section id="portfolio" className={s.portfolio} aria-label={portfolio.label}>
          <PhotoCarousel items={portfolio.items} label={portfolio.label} />
        </section>

        <WhyChoose copy={whyChoose} />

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

      <div className={`${s.dock} ${dockHidden ? s.dockHidden : ''}`} inert={dockHidden}>
        <a href="#enquire" className={s.btn} onClick={(e) => toEnquiry(e, 'dock')}>{hero.primaryCta}</a>
        <WaLink className={s.dockWa} location="dock"><WhatsAppIcon size={22} /><span className="sr-only">WhatsApp</span></WaLink>
      </div>
    </div>
  );
}
