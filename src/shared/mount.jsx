import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { captureAttribution, loadTags } from './tracking.js';
import './base.css';

// A page whose HTML was pre-rendered at build time (Page 2, see
// scripts/prerender.mjs) is hydrated; the others render from scratch.
// `tags: false` skips the shared GTM / Meta Pixel (VITE_GTM_ID,
// VITE_META_PIXEL_ID): the brand pages use their own GA4 from config.js.
// `tags: { gtm, pixel }` gives a page its own IDs (Page 2, see quote/main.jsx).
export function mount(Page, { tags = true } = {}) {
  captureAttribution();
  if (tags) loadTags(tags === true ? {} : tags);
  const root = document.getElementById('root');
  const tree = (
    <StrictMode>
      <Page />
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}
