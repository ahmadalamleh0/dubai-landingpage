import { track } from '../../shared/tracking.js';
import { scrollToId } from './brandKit.jsx';
import k from './blocks.module.css';

// The moving offer strip fixed above the header (client, 2026-12-14). The
// only offer it states is the existing one: complimentary ceramic coating
// with every package. Copy: content.js `offerBar`. Tapping it opens the
// package builder. The text is repeated so the loop never shows a gap; screen
// readers get it once (the copies are aria-hidden). Reduced motion: the
// strip stands still (blocks.module.css).
export default function OfferBar({ copy, target = 'build' }) {
  const run = Array.from({ length: 4 }, () => copy.items).flat();
  const group = (hidden) => (
    <span className={k.offerGroup} aria-hidden={hidden || undefined}>
      {run.map((text, i) => (
        <span key={i} className={k.offerItem}>
          {text}
          <span className={k.offerDot} aria-hidden="true">✦</span>
        </span>
      ))}
    </span>
  );
  return (
    <a
      href={`#${target}`}
      className={k.offerBar}
      aria-label={copy.label}
      onClick={(e) => { e.preventDefault(); track('cta_click', { location: 'offer_bar' }); scrollToId(target); }}
    >
      <span className={k.offerTrack}>
        {group(false)}
        {group(true)}
      </span>
    </a>
  );
}
