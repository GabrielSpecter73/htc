import React from 'react';
import type { ComponentType } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { normalizePath } from './src/promos';

// Páginas das promoções: cada uma é baixada só quando o endereço é o dela.
const pages: Record<string, () => Promise<{ default: ComponentType }>> = {
  '/holiday': () => import('./src/pages/holiday'),
  '/fim-de-ano': () => import('./src/pages/fim-de-ano'),
  '/ano-novo': () => import('./src/pages/ano-novo'),
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const path = normalizePath(window.location.pathname);
const load = pages[path];

const mount = (Page: ComponentType) => {
  const app = (
    <React.StrictMode>
      <Page />
    </React.StrictMode>
  );
  // só hidrata se o HTML pré-renderizado for o desta página (senão desenha do zero)
  const rendered = rootElement.dataset.page ?? '/';
  if (rootElement.children.length > 0 && rendered === (load ? path : '/')) {
    ReactDOM.hydrateRoot(rootElement, app);
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
};

if (load) load().then((m) => mount(m.default));
else mount(App);
