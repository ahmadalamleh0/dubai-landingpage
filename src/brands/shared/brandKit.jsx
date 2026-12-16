import { useEffect, useRef, useState } from 'react';
import k from './blocks.module.css';

// Small pieces both brand pages use. Each page styles them with its own
// CSS module, so the two brands still look nothing alike.

// Brand colours from config.js `theme` → CSS custom properties on the page
// wrapper: { bg: '#000' } becomes --bg: #000.
export function themeStyle(theme) {
  return Object.fromEntries(Object.entries(theme).map(([k, v]) => [`--${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, v]));
}

// The logo. Until a real logo file is supplied (brand.logo), a typographic
// placeholder of the temporary brand name is shown. `mark` is the brand's
// own placeholder symbol (a styled span), drawn in CSS.
export function Wordmark({ brand, className, markClassName, nameClassName }) {
  if (brand.logo) {
    return <img className={className} src={brand.logo.src} width={brand.logo.width} height={brand.logo.height} alt={brand.name} />;
  }
  return (
    <span className={className} data-placeholder="logo">
      {markClassName && <span className={markClassName} aria-hidden="true" />}
      <span className={nameClassName}>{brand.name}</span>
    </span>
  );
}

// WhatsApp glyph (same mark as /quote/).
export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.04 2c-5.523 0-10 4.477-10 10 0 1.77.462 3.492 1.34 5.008L2 22l5.104-1.34A9.958 9.958 0 0 0 12.04 22c5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.267a8.24 8.24 0 0 1-4.2-1.15l-.301-.179-3.03.795.809-2.954-.196-.303a8.258 8.258 0 0 1-1.264-4.396c0-4.568 3.716-8.284 8.285-8.284 4.568 0 8.284 3.716 8.284 8.284 0 4.569-3.716 8.187-8.387 8.187z" />
    </svg>
  );
}

// Phone handset (outline), for icon-only call links.
export function PhoneIcon({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

// Smooth-scroll to a section (and move focus there for keyboard users).
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Mobile dock: hidden while the hero is on screen (it has its own buttons)
// and while any form section is (enquiry, call-back), so it never covers a
// form or the keyboard.
export function useDock(heroRef, ...formRefs) {
  const [heroOn, setHeroOn] = useState(true);
  const [formsOn, setFormsOn] = useState(() => new Set());
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const ios = [];
    if (heroRef.current) {
      const io = new IntersectionObserver(([e]) => setHeroOn(e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' });
      io.observe(heroRef.current);
      ios.push(io);
    }
    formRefs.forEach((ref, i) => {
      if (!ref.current) return;
      const io = new IntersectionObserver(([e]) => setFormsOn((prev) => {
        const next = new Set(prev);
        if (e.isIntersecting) next.add(i); else next.delete(i);
        return next;
      }), { threshold: 0.05 });
      io.observe(ref.current);
      ios.push(io);
    });
    return () => ios.forEach((io) => io.disconnect());
    // refs are stable objects
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return heroOn || formsOn.size > 0;
}

// Hero trust pill: five stars and a line (client wording, 2026-12-14; it
// rests on Wraptors' 1,000+ client reviews worldwide, see /quote/).
export function TrustPill({ text, className = '' }) {
  return (
    <p className={`${k.trustPill} ${className}`}>
      <span className={k.trustStars} aria-hidden="true">★★★★★</span>
      <span>{text}</span>
    </p>
  );
}

// Warranty badge (client, 2026-12-15): shield + "12-year PPF warranty".
// tone "glass" sits on hero photos (like TrustPill); "line" on page
// backgrounds and package cards. Copy: content.js `warranty`.
export function WarrantyBadge({ text, tone = 'glass', className = '' }) {
  return (
    <p className={`${k.warrantyBadge} ${className}`} data-tone={tone}>
      <svg className={k.warrantyIcon} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6l-7-3Z" /><path d="m9 12 2 2 4-4" />
      </svg>
      <span>{text}</span>
    </p>
  );
}

// Brand One's warranty mark (client, 2026-12-15: different from Brand
// Two's pill): a squared spec tag, the years in the condensed number font
// beside two stacked words. Tones: "solid", "line", "clear" (glass; used on
// the hero and the cards since 2026-12-15).
export function WarrantyTag({ years, lines, tone = 'solid', className = '' }) {
  return (
    <p className={`${k.warrantyTag} ${className}`} data-tone={tone}>
      <span className={k.warrantyTagNum}>{years}</span>{' '}
      <span className={k.warrantyTagText}>
        {lines.map((l, i) => <span key={l}>{i ? ' ' : ''}{l}</span>)}
      </span>
    </p>
  );
}

// Package swipe row (phones/tablets, both brands, 2026-12-15): one card and
// a peek of the next; a toggle above jumps to a card and follows the swipe.
export function usePackageRow(count) {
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
