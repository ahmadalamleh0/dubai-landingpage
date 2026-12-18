import { useState } from 'react';
import { track } from '../../shared/tracking.js';
import { GOOGLE_REVIEWS_URL } from '../../shared/reviews.js';
import r from './reviews.module.css';

// Google reviews on the brand pages (client, 2026-12-17): the same Wraptors
// Dubai reviews, names, tags and "Read more" cards as /quote/'s
// ClientReviews, in each brand's own colours (--bk-* variables) and heading
// style (titleClassName: the page's h2). 5 gold stars per card from each
// review's rating (client, 2026-12-18); no totals. Cards (client, 2026-12-18): light grey Google-style boxes in
// Poppins, the same on both brands, so the reviews are easy to read. copy: config.js `reviews` (items from src/shared/reviews.js).

function GoogleG({ className }) {
  return (
    <svg className={className} viewBox="0 0 48 48" width="16" height="16" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.14-3.15-.4-4.64H24v9.02h11.84c-.51 2.76-2.07 5.1-4.4 6.67v5.53h7.12C42.62 37.06 45.1 31.28 45.1 24.5z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.32l-7.12-5.53c-1.97 1.33-4.5 2.11-7.44 2.11-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.19c-.44-1.33-.69-2.75-.69-4.19s.25-2.86.69-4.19v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.89l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.11l7.35 5.7c1.73-5.2 6.58-9.06 12.31-9.06z" />
    </svg>
  );
}

function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <li className={r.card}>
      <div className={r.cardTop}>
        <span className={r.avatar} aria-hidden="true">{review.name.charAt(0)}</span>
        <span className={r.who}>
          <span className={r.name}>{review.name}</span>
          <span className={r.tag}>{review.tag}</span>
        </span>
        <GoogleG className={r.cardG} />
      </div>
      {review.rating ? (
        <p className={r.stars} role="img" aria-label={`Rated ${review.rating} out of 5 on Google`}>
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" data-off={i >= review.rating || undefined}>
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
            </svg>
          ))}
        </p>
      ) : null}
      <p className={r.text} data-expanded={expanded || undefined}>{review.text}</p>
      <button type="button" className={r.more} aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
        {expanded ? 'Show less' : 'Read more'}
      </button>
    </li>
  );
}

export default function Reviews({ copy, titleClassName = '' }) {
  return (
    <section id="reviews" className={r.section} aria-labelledby="reviews-title">
      <div className={r.head}>
        <p className={r.label}>{copy.label}</p>
        <h2 id="reviews-title" className={`${r.title} ${titleClassName}`}>{copy.title}</h2>
        <p className={r.sub}>{copy.sub}</p>
      </div>
      <a
        className={r.bar}
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('reviews_click', { location: 'reviews_bar' })}
      >
        <span className={r.barLeft}><GoogleG /> Google Reviews</span>
        <span className={r.barCta}>
          See all reviews on Google
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M5 3h8v8M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <ul className={r.track}>
        {copy.items.map((review) => <ReviewCard key={review.name} review={review} />)}
      </ul>
    </section>
  );
}
