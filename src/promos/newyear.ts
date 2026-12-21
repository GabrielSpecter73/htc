// New Year Promotion: 01 a 04/01/2027.
// Datas, preços e links do recap da HighLevel (Mel Soza, 15/12/2026). A HighLevel marca o horário
// da Califórnia (PST) ou de Nova York (EST); aqui tudo vai convertido para o horário de Brasília.
// Regra da marca: nenhum texto usa travessão. Nos títulos, a segunda parte sai em amarelo.
import { DESCONTO, DESCONTO_ANUAL, FOUNDER_SAAS, MESES, PONTOS_CLIENTE, PONTOS_CONTA_NOVA, PRECOS, UPGRADE_DESTAQUE, textosComuns } from './oferta'
import type { Promo } from './types'

const comum = textosComuns('New Year Promotion')

export const newyear: Promo = {
  id: 'newyear',
  name: 'New Year Promotion',
  path: '/ano-novo',
  fpSid: 'newyear27',
  utmCampaign: 'new-year-2027',
  // HighLevel: sex 01/01 0h EST até seg 04/01 23h59 PST
  start: '2027-01-01T00:00:00-05:00',
  end: '2027-01-04T23:59:59-08:00',
  theme: 'fogos',
  seo: {
    // sem desconto: estes textos vão para a prévia de link e continuam no ar depois da promoção
    title: 'New Year Promotion GoHighLevel, de 01 a 04/01 | High Ticket Clube',
    description: 'New Year Promotion do GoHighLevel, de 1 a 4 de janeiro. Entre pelo High Ticket Clube e leve os bônus da comunidade.',
  },
  links: {
    // páginas oficiais de parceiro da HighLevel; fp_ref, fp_sid e UTMs entram em signupLink() e upgradeLink()
    newUser: 'https://gohighlevel.com/hello-2027',
    upgrade: 'https://app.gohighlevel.com/holiday-promos',
  },
  dates: { range: '01 a 04/01', from: 'Sex, 01/01 · 2h', to: 'Ter, 05/01 · 4h59' },
  discount: DESCONTO,
  months: MESES,
  annualDiscount: DESCONTO_ANUAL,
  prices: PRECOS,
  founderSaas: FOUNDER_SAAS,
  cta: 'Quero a oferta de Ano Novo',
  hero: {
    title: ['Comece 2027 no GoHighLevel com', DESCONTO + '.'],
    subtitle: `De 1 a 4 de janeiro, a New Year Promotion dá ${DESCONTO} ${MESES} de GoHighLevel. Assinando pelo HTC, você ainda leva a comunidade, as calls e os bônus de quem faz GoHighLevel todo dia.`,
  },
  newUserPoints: PONTOS_CONTA_NOVA,
  upgradePoints: PONTOS_CLIENTE,
  upgradeBig: UPGRADE_DESTAQUE,
  founderOffer: comum.founderOffer,
  faq: {
    validity:
      'A New Year Promotion vai de 1 a 4 de janeiro de 2027 no horário da HighLevel. No horário de Brasília, começa na sexta, 01/01, às 2h e termina na terça, 05/01, às 4h59. Passou disso, a condição sai do ar.',
    ...comum.faq,
  },
  final: {
    title: ['Ano novo.', 'Operação nova.'],
    subtitle: comum.final.subtitle,
  },
}
