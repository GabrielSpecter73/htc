import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import EoyPage from './src/pages/fim-de-ano';
import HolidayPage from './src/pages/holiday';
import NewYearPage from './src/pages/ano-novo';
import { promos, shareSeo } from './src/promos';

const pages = {
  [promos.holiday.path]: { Page: HolidayPage, seo: shareSeo(promos.holiday) },
  [promos.eoy.path]: { Page: EoyPage, seo: shareSeo(promos.eoy) },
  [promos.newyear.path]: { Page: NewYearPage, seo: shareSeo(promos.newyear) },
};

// Janela em que a raiz mostra uma promoção (do início da primeira ao fim da última), para o script do <head>.
const all = Object.values(promos);
export const promoWindow = {
  start: Math.min(...all.map((p) => Date.parse(p.start))),
  end: Math.max(...all.map((p) => Date.parse(p.end))) + 1000,
};

// Endereços que o prerender grava, além da home.
export const routes = Object.entries(pages).map(([path, { seo }]) => ({ path, ...seo }));

export function render(path = '/'): string {
  const Page = pages[path]?.Page ?? App;
  return renderToString(
    <React.StrictMode>
      <Page />
    </React.StrictMode>
  );
}
