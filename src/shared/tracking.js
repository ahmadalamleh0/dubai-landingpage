// Conversion-tracking seam for Google Ads / Meta Ads.
//
// Nothing is sent anywhere yet. Every meaningful action calls `track()`,
// which pushes a structured event onto `window.dataLayer` (what Google Tag
// Manager reads) and, if a Meta Pixel has been installed, mirrors it to
// `fbq`. When the ad accounts exist, install GTM / the Pixel in each page's
// index.html and map these event names to conversions — no component code
// has to change.
//
// Event names used across the three pages:
//   cta_click        — any "Get a quote" style button (params: location)
//   whatsapp_click   — any WhatsApp link (params: location)
//   form_start       — first interaction with an enquiry form
//   generate_lead    — enquiry form passed validation and was submitted

const ATTR_KEY = 'ppf_attribution';
const ATTR_PARAMS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'gclid', 'gbraid', 'wbraid', 'fbclid',
];

const META_EVENT = { generate_lead: 'Lead', whatsapp_click: 'Contact' };

export function track(event, params = {}) {
  const payload = { event, page_id: document.body.dataset.page, ...params };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.fbq === 'function' && META_EVENT[event]) {
    window.fbq('track', META_EVENT[event], params);
  }
  if (import.meta.env.DEV) console.info('[track]', payload);
}

// Ad-click identifiers arrive on the landing URL only. Keep them for the
// session so an enquiry sent after scrolling still carries its source.
export function captureAttribution() {
  try {
    const url = new URLSearchParams(window.location.search);
    const found = {};
    for (const key of ATTR_PARAMS) {
      const v = url.get(key);
      if (v) found[key] = v;
    }
    if (Object.keys(found).length) {
      found.landing_url = window.location.href;
      sessionStorage.setItem(ATTR_KEY, JSON.stringify(found));
    }
  } catch { /* storage blocked: attribution is best-effort */ }
}

export function getAttribution() {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_KEY) || '{}');
  } catch {
    return {};
  }
}
