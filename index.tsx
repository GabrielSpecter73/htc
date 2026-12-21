import React from 'react';
import type { ComponentType } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { homePromo, nextBoundary, normalizePath } from './src/promos';
import { now } from './src/promos/clock';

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

// Na raiz, enquanto uma promoção está valendo, a página dela é a home (Natal, depois Fim de Ano, depois
// Ano Novo). Fora das datas, ou com ?home na URL, fica a home normal. ?promo=holiday|eoy|newyear força uma.
const params = new URLSearchParams(window.location.search);
const askedPath = normalizePath(window.location.pathname);
const live = askedPath === '/' && !params.has('home') ? homePromo(window.location.search, now()) : null;
const path = live ? live.path : askedPath;
const load = pages[path];

// Quando uma promoção termina e a próxima começa, a raiz recarrega sozinha para trocar de página.
if (askedPath === '/' && !params.has('home')) {
  const next = nextBoundary(now());
  if (next !== null && next - now() < 2 ** 31 - 1) window.setTimeout(() => window.location.reload(), next - now() + 500);
}

const mount = (Page: ComponentType) => {
  const app = (
    <React.StrictMode>
      <Page />
    </React.StrictMode>
  );
  // só hidrata se o HTML pré-renderizado for o desta página (senão desenha do zero)
  const rendered = rootElement.dataset.page ?? '/';
  const fresh = rootElement.children.length === 0 || rendered !== (load ? path : '/');
  // o script do <head> escondeu a home pré-renderizada para ela não piscar antes da promoção
  document.documentElement.classList.remove('promo-boot');
  if (!fresh) {
    ReactDOM.hydrateRoot(rootElement, app);
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
};

if (load) load().then((m) => mount(m.default));
else mount(App);
