import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const serverDir = path.join(root, 'dist', 'server');
const distIndexPath = path.join(root, 'dist', 'index.html');

const serverEntry = fs
  .readdirSync(serverDir)
  .find((f) => f.startsWith('entry-server') && f.endsWith('.js'));

if (!serverEntry) {
  throw new Error(`Não encontrei o bundle SSR em ${serverDir}`);
}

const { render, routes, promoWindow } = await import(pathToFileURL(path.join(serverDir, serverEntry)).href);
const appHtml = render();

const template = fs.readFileSync(distIndexPath, 'utf-8');
const ROOT = '<div id="root"></div>';
if (!template.includes(ROOT)) {
  throw new Error('Não encontrei <div id="root"></div> em dist/index.html — pré-renderização não foi aplicada.');
}

// O bundle (React + app) passa a carregar depois da primeira pintura. O HTML pré-renderizado já mostra a
// página inteira e as entradas do hero são CSS; sem isso o celular simulado do PageSpeed punha a execução
// do JS (≈150 kB gzip) no caminho do LCP. Dois requestAnimationFrame = depois do 1º quadro pintado; a hidratação começa ~2 quadros depois.
const moduleTag = /<script type="module" crossorigin src="([^"]+)"><\/script>/;
const bundleSrc = template.match(moduleTag)?.[1];
if (!bundleSrc) {
  throw new Error('Não encontrei o <script type="module"> do bundle em dist/index.html.');
}
// Na raiz, durante as promoções, a página vira a da promoção do dia (index.tsx). Este script esconde a home
// pré-renderizada enquanto a promoção carrega (sem piscar a home) e baixa o bundle na hora, sem esperar o
// primeiro quadro. Se algo falhar, a home volta a aparecer em 4 s.
const promoBoot =
  `<style>.promo-boot #root{visibility:hidden}</style><script>!function(d,l){var t=Date.now(),q=new URLSearchParams(l.search);` +
  `if((l.pathname==='/'||l.pathname==='/index.html')&&!q.has('home')&&(q.has('promo')||(t>=${promoWindow.start}&&t<${promoWindow.end}))){` +
  `d.documentElement.classList.add('promo-boot');window.__promoBoot=1;setTimeout(function(){d.documentElement.classList.remove('promo-boot')},4000)}}(document,location)</script>`;
const fastLoader =
  `<script>(function(){function go(){var s=document.createElement('script');s.type='module';s.crossOrigin='anonymous';s.src='${bundleSrc}';document.head.appendChild(s)}` +
  `if(window.__promoBoot)go();else requestAnimationFrame(function(){requestAnimationFrame(go)})})()</script>`;
const withLoader = template.replace(moduleTag, () => fastLoader).replace('<head>', () => '<head>' + promoBoot);

fs.writeFileSync(distIndexPath, withLoader.replace(ROOT, () => `<div id="root">${appHtml}</div>`));
console.log(`Pré-renderização concluída (${appHtml.length} caracteres injetados em dist/index.html).`);

// Páginas das promoções: mesmo molde, com título, descrição, canonical, og:* e twitter:* de cada uma.
// A home não muda. A imagem de compartilhamento continua a do site.
// Cada uma é gravada em <rota>/index.html (Vercel, nginx) e em <rota>.html (vite preview).
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const siteUrl = template.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
if (!siteUrl) {
  throw new Error('Não encontrei o canonical em dist/index.html.');
}

// Troca o valor de uma tag; se ela sumir do index.html, o build para em vez de publicar a da home.
function swap(html, before, value, after) {
  const tag = new RegExp(`(${before})[^"<]*(${after})`);
  if (!tag.test(html)) {
    throw new Error(`Não encontrei a tag ${before} em dist/index.html.`);
  }
  return html.replace(tag, (_, start, end) => start + escape(value) + end);
}

for (const route of routes) {
  const url = new URL(route.path, siteUrl).href;
  const tags = [
    ['<title>', route.title, '</title>'],
    ['<meta name="description" content="', route.description, '">'],
    ['<link rel="canonical" href="', url, '">'],
    ['<meta property="og:url" content="', url, '">'],
    ['<meta property="og:title" content="', route.title, '">'],
    ['<meta property="og:description" content="', route.description, '">'],
    ['<meta name="twitter:title" content="', route.title, '">'],
    ['<meta name="twitter:description" content="', route.description, '">'],
  ];
  const html = tags
    .reduce((page, [before, value, after]) => swap(page, before, value, after), withLoader)
    .replace(ROOT, () => `<div id="root" data-page="${route.path}">${render(route.path)}</div>`);
  const name = route.path.slice(1);
  fs.mkdirSync(path.join(root, 'dist', name), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', name, 'index.html'), html);
  fs.writeFileSync(path.join(root, 'dist', `${name}.html`), html);
  console.log(`Pré-renderizada: ${route.path}`);
}

fs.rmSync(serverDir, { recursive: true, force: true });
