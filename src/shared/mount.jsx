import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { captureAttribution, loadTags } from './tracking.js';
import './base.css';

export function mount(Page) {
  captureAttribution();
  loadTags();
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
