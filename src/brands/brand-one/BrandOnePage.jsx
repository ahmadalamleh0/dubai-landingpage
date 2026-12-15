import { useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import BrandEnquiryForm, { enquiryText } from '../shared/BrandEnquiryForm.jsx';
import { WhatsAppIcon, Wordmark, scrollToId, themeStyle, useDock, WarrantyTag } from '../shared/brandKit.jsx';
import { CURRENCY, PRICE_NOTE, formatPrice } from '../shared/services.js';
import HowItWorks from '../shared/HowItWorks.jsx';
import Faq from '../shared/Faq.jsx';
import PackageBuilder from '../shared/PackageBuilder.jsx';
import CallbackForm from '../shared/CallbackForm.jsx';
import Location from '../shared/Location.jsx';
import OtherServices from '../shared/OtherServices.jsx';
import BrandIntro from '../shared/BrandIntro.jsx';
import FeatureRow from '../shared/FeatureRow.jsx';
import PpfEducation from '../shared/PpfEducation.jsx';
import PhotoCarousel from '../shared/PhotoCarousel.jsx';
import WhyChoose from '../shared/WhyChoose.jsx';
import BrandFooter from '../shared/BrandFooter.jsx';
import { footerContact } from '../shared/content.js';
import {
  brand, builder, callback, ceramic, enquiry, faq, footer, hero, howItWorks, location, nav, brandIntro, features, otherServices, ppfEducation, whyChoose, warranty, packages, packagesSection, theme, work,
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
  const buildRef = useRef(null);
  const [callTopic, setCallTopic] = useState(null);
  const dockHidden = useDock(heroRef, buildRef, enquiryRef, callbackRef);

  const toEnquiry = (e, location) => {
    e?.preventDefault();
    track('cta_click', { location });
    scrollToId('enquire');
  };
  // Builder → Book my call: the call-back form with the package picked.
  const bookCall = (pkg) => { setCallTopic({ name: pkg.name, key: Date.now() }); scrollToId('callback'); };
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
        {/* Hero: headline at the top over the studio wall, description,
            offer and buttons at the bottom over the floor; the car between. */}
        <section className={s.hero} aria-labelledby="hero-title" ref={heroRef}>
          <div className={s.heroMedia}>
            <Picture {...IMG[hero.image]} priority className={s.heroImg} sizes="100vw" alt={hero.imageAlt} />
          </div>
          <div className={s.heroText}>
            <h1 id="hero-title" className={s.eyebrow}>{hero.h1}</h1>
            <p className={s.heroTitle}>{hero.title}</p>
            <p className={s.heroLead}>{hero.lead}</p>
            <WarrantyTag years={warranty.years} lines={warranty.tag.hero} className={s.heroWarranty} />
            <p className={s.heroNote}><span className={s.plus} aria-hidden="true">+</span>{hero.ceramicNote}</p>
            <div className={s.actions}>
              <a href="#packages" className={s.btn} onClick={(e) => { e.preventDefault(); track('cta_click', { location: 'hero' }); scrollToId('packages'); }}>{hero.heroCta}</a>
              <WaLink className={s.btnGhost} location="hero"><WhatsAppIcon size={18} /><span>{hero.whatsappCta}</span></WaLink>
            </div>
          </div>
        </section>

        <BrandIntro copy={brandIntro} />

        <FeatureRow copy={features} />

        {/* Package builder, straight after the hero (client, 2026-12-14). */}
        <section id="build" className={s.build} aria-label={builder.title} ref={buildRef}>
          <PackageBuilder brand={brand} packages={packages} selectedId={pkgId} onSelect={setPkgId} copy={builder} onBookCall={bookCall} />
        </section>

        <PpfEducation brand={brand} copy={ppfEducation} />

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
                  {warranty.covers(p.id) && <WarrantyTag years={warranty.years} lines={warranty.tag.card} tone="line" className={s.pkgWarranty} />}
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

        <WhyChoose copy={whyChoose} />

        <section id="ceramic" className={s.ceramic} aria-labelledby="ceramic-title">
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
          <PhotoCarousel items={work.items} label={work.title} />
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
