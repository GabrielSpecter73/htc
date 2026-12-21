// Vercel Routing Middleware: na raiz do site, enquanto uma promoção está valendo, o servidor entrega a
// página dela (Natal, depois Fim de Ano, depois Ano Novo). Assim a troca não depende do navegador
// rodar o JavaScript nem de versão guardada. Fora das datas, ou com ?home / ?promo= na URL, segue a home.
// As datas vêm de src/promos (as mesmas que o index.tsx usa no navegador).
import { homePromo } from './src/promos'

export const config = { matcher: ['/', '/index.html'] }

export default function middleware(request: Request) {
  const url = new URL(request.url)
  if (url.searchParams.has('home') || url.searchParams.has('promo')) return
  const promo = homePromo('', Date.now())
  if (!promo) return
  url.pathname = promo.path
  // é o que o rewrite() do @vercel/functions faz: serve outra página sem mudar o endereço
  return new Response(null, { headers: { 'x-middleware-rewrite': url.toString() } })
}
