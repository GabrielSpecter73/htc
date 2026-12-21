export type PromoId = 'holiday' | 'eoy' | 'newyear'

// Preços de um plano, já escritos como aparecem na tela.
export type PlanPrice = {
  full: string // preço de tabela por mês
  price: string // preço por mês na promoção
  off: string // selo do cartão, ex.: '-30%'
  save: string // economia no período da promoção
  annual: null | { price: string; compare: string; save: string }
}

export type Promo = {
  id: PromoId
  name: string
  path: string // endereço próprio da página
  fpSid: string // código de afiliado dos links (formato holiday26/eoy26/newyear27, ver index.html)
  utmCampaign: string
  // início e fim no horário de Brasília (-03:00): valem para a contagem e para a escolha por data
  start: string
  end: string
  // detalhe visual que muda entre as páginas
  theme: 'neve' | 'brilho' | 'fogos'
  seo: { title: string; description: string }
  // sem parâmetros: fp_ref, fp_sid e UTMs entram em signupLink() e upgradeLink() (index.ts)
  links: { newUser: string; upgrade: string }
  dates: { range: string; from: string; to: string }
  discount: string // ex.: '30% off'
  months: string // ex.: 'nos 3 primeiros meses'
  annualDiscount: string
  prices: { starter: PlanPrice; unlimited: PlanPrice; founder: PlanPrice }
  // usado no texto do modo SaaS do Founder
  founderSaas: { difference: string; clientPrice: string }
  cta: string // botão principal
  hero: { title: [string, string]; subtitle: string } // a 2ª parte do título sai em amarelo
  newUserPoints: string[] // condições para conta nova
  upgradePoints: string[] // condições para quem já usa
  upgradeBig: { value: string; note: string }
  founderOffer: { title: [string, string]; subtitle: string; payValue: string; payNote: string }
  faq: {
    validity: string
    trial: string
    after: string
    customer: string
    founder: { q: string; a: string }
  }
  final: { title: [string, string]; subtitle: string }
}
