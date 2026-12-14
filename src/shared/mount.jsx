import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { captureAttribution, loadTags } from './tracking.js';
import './base.css';

// A page whose HTML was pre-rendered at build time (Page 2, see
// scripts/prerender.mjs) is hydrated; the others render from scratch.
// `tags: { gtm, pixel, hosts }` loads GTM + Meta Pixel on those production
// hostnames only (just /quote/, see quote/main.jsx). Other pages load no ad
// tags; the brand pages use their own GA4 from config.js.
export function mount(Page, { tags = null } = {}) {
  captureAttribution();
  if (tags) loadTags(tags);
  const root = document.getElementById('root');
  const tree = (
    <StrictMode>
      <Page />
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}
