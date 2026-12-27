import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

import Ready from './components/Ready';

export function mountApp(onReady) {
  const root = document.getElementById('root');
  const app = (
    <React.StrictMode>
      <BrowserRouter>
        <App />
        <Ready onReady={onReady} />
      </BrowserRouter>
    </React.StrictMode>
  );
  const path = window.location.pathname.replace(/\/$/, '') || '/';

  const hasTourPreset = (path === '/customize-tour' || path === '/contact') && window.location.search;
  // Unknown paths share the rendered 404. Keep its masthead visible while
  // the route chunk loads, just like other statically generated pages.
  if ((root.dataset.prerendered === path || root.dataset.prerendered === '/404') && !hasTourPreset) {
    hydrateRoot(root, app);
  } else {
    // Development and URL-specific form presets use the client renderer.
    createRoot(root).render(app);
  }
}
