import { useEffect, useRef, useState } from 'react';
import { track } from '../../shared/tracking.js';
import { WhatsAppIcon } from './brandKit.jsx';
import k from './blocks.module.css';
import f from './float.module.css';

// Floating WhatsApp button (client, 2026-12-17): fixed bottom right on every
// screen size. Hidden over the hero, which has its own WhatsApp button; it
// slides in once the visitor scrolls past the hero (client, 2026-12-18) and
// stays the rest of the way down. It steps up out of the way when the package
// builder's sticky price bar (Back / price / Next) is along the bottom of the
// screen, so it never sits on Next.
// hidden: true while the hero is on screen (the page's overHero state).
// Colours and size come from the page: --fab-* (see each brand's CSS).
// href: the brand's existing WhatsApp link (same number and message as the
// other WhatsApp buttons on the page).
export default function FloatingWhatsApp({ href, label, avoidRef, hidden = false }) {
  const [lift, setLift] = useState(0);
  const barRef = useRef(null);

  useEffect(() => {
    const section = avoidRef?.current;
    if (!section || !('IntersectionObserver' in window)) return undefined;
    barRef.current = section.querySelector(`.${k.bar}`);
    // Only a 1% strip at the very bottom of the screen counts: the builder
    // is "on the bottom edge" exactly when its sticky bar is showing.
    const io = new IntersectionObserver(([e]) => {
      setLift(e.isIntersecting ? (barRef.current?.offsetHeight || 0) : 0);
    }, { rootMargin: '-99% 0px 0px 0px' });
    io.observe(section);
    return () => io.disconnect();
  }, [avoidRef]);

  return (
    <a
      className={f.fab}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={lift ? { '--fab-lift': `${lift}px` } : undefined}
      data-lifted={lift ? '' : undefined}
      data-hidden={hidden ? '' : undefined}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      onClick={() => track('whatsapp_click', { location: 'floating' })}
    >
      <span className={f.icon}><WhatsAppIcon size={24} /></span>
      <span className={f.text} aria-hidden="true">WhatsApp us</span>
    </a>
  );
}
