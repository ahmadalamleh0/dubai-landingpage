// Conversion tracking for Google Ads / Meta Ads.
//
// Every meaningful action calls `track()`, which pushes a structured event onto
// `window.dataLayer` (what Google Tag Manager reads) and mirrors it to the Meta
// Pixel when one is loaded. Only /quote/ loads tags: its IDs and the allowed
// production hostnames are set in src/pages/quote/main.jsx, and loadTags()
// injects GTM + the Meta Pixel only on those hostnames. In GTM, map events to
// Google Ads conversions with "Custom Event" triggers on the names below.
//
// Events (all carry page_id; lead events also carry the ad attribution):
//   cta_click          any quote button               { location, ... }
//   whatsapp_click     any WhatsApp link              { location }
//   call_click         any phone link                 { location }
//   email_click        email link                     { location }
//   social_click       Instagram link                 { location, network }
//   directions_click   Get Directions / Open in Maps  { location }
//   map_open           Explore Location (live map)    { location }
//   nav_click          header menu link               { target }
//   offer_select       "Get this offer" (Page 2)       { offer, price, currency }
//   service_click      "Other services" box           { service }
//   reviews_click      Google reviews bar             { location }
//   coverage_package_select / coverage_area_toggle    selector use
//   form_start         first field typed in           { form_id }
//   form_submit        submit pressed                 { form_id }
//   form_error         submit blocked by validation   { form_id, fields }
//   form_submit_error  not delivered                  { form_id, reason: no_endpoint | delivery_failed }
//   generate_lead      enquiry DELIVERED (lead endpoint answered 2xx)
//                                                     { form_id, coverage, offer, event_id, utm_*, gclid… }
//   enquiry_whatsapp_handoff  Page 2 with no lead endpoint: form valid and
//                      WhatsApp opened with the details, but the visitor may
//                      not press send. NOT a delivered lead; same params.
//
// generate_lead is the primary ad conversion and never fires unless the
// enquiry reached the endpoint (src/shared/enquiry.js). Its event_id is also
// sent to Meta as eventID so a Conversions API (server) event can be deduped.
// Note: submitting the Page 2 form also fires whatsapp_click
// (location form_submit) in the dataLayer, because it opens WhatsApp; Meta
// gets only WhatsAppEnquiryHandoff for it (see META_SKIP). Don't count both
// whatsapp_click and generate_lead as primary conversions.

const ATTR_KEY = 'ppf_attribution';
const ATTR_PARAMS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'gclid', 'gbraid', 'wbraid', 'fbclid',
];

// Meta standard events; everything else goes as a custom event.
//   Lead     only generate_lead: an enquiry a real lead endpoint accepted.
//   Contact  a WhatsApp or phone link was clicked.
const META_EVENT = {
  generate_lead: 'Lead',
  whatsapp_click: 'Contact',
  call_click: 'Contact',
};
// Custom events (our name -> name shown in Meta). form_start is custom on
// purpose: Meta's InitiateCheckout is an e-commerce event and would mislead
// campaign optimisation for a lead form.
//   WhatsAppEnquiryHandoff  the form passed validation and WhatsApp opened
//                           with the details. The visitor may not press send:
//                           NOT a lead, never report it as one.
const META_CUSTOM = {
  cta_click: 'cta_click',
  form_start: 'form_start',
  form_submit: 'form_submit',
  service_click: 'service_click',
  offer_select: 'offer_select',
  package_select: 'package_select', // brand pages only (/quote/ never sends it)
  enquiry_whatsapp_handoff: 'WhatsAppEnquiryHandoff',
};
// The valid form submit also opens WhatsApp (whatsapp_click, location
// form_submit). Meta gets WhatsAppEnquiryHandoff for that action instead of a
// second event (Contact), so one submit = one Meta event.
const META_SKIP = (event, params) => event === 'whatsapp_click' && params.location === 'form_submit';
// Only these params ever go to Meta: no name, phone, email, vehicle or free
// text. UTMs and Meta's own click id (fbclid) keep campaign attribution;
// Google click ids stay in the dataLayer only.
const META_PARAMS = [
  'location', 'form_id', 'offer', 'price', 'currency', 'package', 'coverage', 'service',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid',
];
function metaParams(params) {
  const out = {};
  for (const k of META_PARAMS) if (params[k] !== undefined && params[k] !== '') out[k] = params[k];
  return out;
}

export function track(event, params = {}) {
  const payload = { event, page_id: document.body.dataset.page, ...params };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // Brand pages with their own GA4 (src/brands/shared/head.js sets
  // window.__brandGa4) also send each event straight to GA4. Not set on the
  // other landing pages, so they behave exactly as before.
  if (window.__brandGa4 && typeof window.gtag === 'function') {
    const { event: _name, ...eventParams } = payload; // eslint-disable-line no-unused-vars
    window.gtag('event', event, eventParams);
  }

  if (typeof window.fbq === 'function' && !META_SKIP(event, params)) {
    const opts = params.event_id ? { eventID: params.event_id } : undefined;
    if (META_EVENT[event]) window.fbq('track', META_EVENT[event], metaParams(params), opts);
    else if (META_CUSTOM[event]) window.fbq('trackCustom', META_CUSTOM[event], metaParams(params), opts);
  }
  if (import.meta.env.DEV) console.info('[track]', payload);
}

// Unique id per lead, shared by the browser event and any server-side copy.
export function newEventId() {
  try {
    if (crypto?.randomUUID) return crypto.randomUUID();
  } catch { /* fall through */ }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

// Inject GTM and the Meta Pixel for a page that passes its own IDs and
// production hostnames through mount() (only /quote/ does). Nothing loads on
// any other hostname (localhost, preview deploys, other domains) or on the dev
// server, so no page views or events reach the ad accounts from testing.
export function loadTags({ gtm, pixel, hosts = [] } = {}) {
  if (import.meta.env.DEV) return;
  if (!hosts.includes(window.location.hostname)) return;

  if (gtm && /^GTM-[A-Z0-9]+$/.test(gtm)) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${gtm}`;
    document.head.appendChild(s);
  }

  if (pixel && /^\d+$/.test(pixel) && typeof window.fbq !== 'function') {
    // Standard Meta Pixel bootstrap.
    const n = function fbq(...args) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    };
    window.fbq = n;
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    window.fbq('init', pixel);
    window.fbq('track', 'PageView');
  }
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
