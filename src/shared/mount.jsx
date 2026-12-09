import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { captureAttribution, loadTags } from './tracking.js';
import './base.css';

// A page whose HTML was pre-rendered at build time (Page 2, see
// scripts/prerender.mjs) is hydrated; the others render from scratch.
export function mount(Page) {
  captureAttribution();
  loadTags();
  const root = document.getElementById('root');
  const tree = (
    <StrictMode>
      <Page />
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}
