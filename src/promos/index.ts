// As três promoções de fim de ano. Cada uma tem o seu arquivo (holiday.ts, eoy.ts, newyear.ts):
// preço, condição, desconto, nome, datas, textos da oferta, links e fp_sid saem de lá.
import { eoy } from './eoy'
import { holiday } from './holiday'
import { newyear } from './newyear'
import type { Promo, PromoId } from './types'

export type { PlanPrice, Promo, PromoId } from './types'

export const promos: Record<PromoId, Promo> = { holiday, eoy, newyear }

// Título e descrição das tags da página (prévia de link e busca): nunca citam desconto. Usa o `seo` da
// promoção quando ele já é neutro; se citar desconto (ou o "XX" ainda sem valor), monta um texto neutro.
export function shareSeo({ seo, name, dates, discount }: Promo) {
  const neutral = (text: string) => !text.includes(discount) && !/XX|%/.test(text)
  return {
    title: neutral(seo.title) ? seo.title : `${name} GoHighLevel, de ${dates.range} | High Ticket Clube`,
    description: neutral(seo.description)
      ? seo.description
      : `${name} do GoHighLevel, de ${dates.range}. Entre pelo High Ticket Clube e leve os bônus da comunidade.`,
  }
}

// Antes do início, valendo, ou encerrada (a partir do segundo seguinte ao `end`).
export type Phase = 'before' | 'live' | 'ended'

export function phaseOf({ start, end }: { start: string; end: string }, time: number): Phase {
  if (time < Date.parse(start)) return 'before'
  return time < Date.parse(end) + 1000 ? 'live' : 'ended'
}

// '/Holiday/', '/holiday.html' e '/holiday/index.html' viram '/holiday'; a raiz vira '/'.
export function normalizePath(pathname: string): string {
  return pathname.toLowerCase().replace(/(\/index)?(\.html)?\/*$/, '') || '/'
}

// A promoção pedida em ?promo=holiday|eoy|newyear (ou null).
export function forcedPromo(search: string): Promo | null {
  const id = new URLSearchParams(search).get('promo')
  return id && Object.prototype.hasOwnProperty.call(promos, id) ? promos[id as PromoId] : null
}

// Ordem de escolha: ?promo= , depois o caminho, depois a data.
// Por data: Holiday até o fim de 27/12, End of the Year até o fim de 31/12, New Year daí em diante.
export function resolvePromo(search: string, pathname: string, time: number): Promo {
  const path = normalizePath(pathname)
  const chosen = forcedPromo(search) ?? Object.values(promos).find((p) => p.path === path)
  if (chosen) return chosen
  return Object.values(promos).find((p) => phaseOf(p, time) !== 'ended') ?? newyear
}

// Promoção anunciada na home (seção e pop-up): a forçada por ?promo= ou a que está valendo agora.
// Antes de 21/12 e depois de 04/01 devolve null.
export function homePromo(search: string, time: number): Promo | null {
  return forcedPromo(search) ?? Object.values(promos).find((p) => phaseOf(p, time) === 'live') ?? null
}

// Próximo instante em que alguma fase muda (ou null se tudo já acabou).
export function nextBoundary(time: number): number | null {
  const points = Object.values(promos)
    .flatMap((p) => [Date.parse(p.start), Date.parse(p.end) + 1000])
    .filter((t) => t > time)
  return points.length ? Math.min(...points) : null
}

const FP_REF = 'high-ticket-clube54'

// Link com o afiliado do HTC e o fp_sid da promoção. O script do index.html acrescenta os UTMs e
// ids de clique da visita na hora do clique (e não troca o fp_sid destes links).
function trackedLink(base: string, promo: Promo): string {
  const url = new URL(base)
  const params = {
    fp_ref: FP_REF,
    fp_sid: promo.fpSid,
    utm_source: 'htclube',
    utm_medium: 'site',
    utm_campaign: promo.utmCampaign,
    utm_content: promo.fpSid,
  }
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  return url.toString()
}

export const signupLink = (promo: Promo) => trackedLink(promo.links.newUser, promo)
export const upgradeLink = (promo: Promo) => trackedLink(promo.links.upgrade, promo)
