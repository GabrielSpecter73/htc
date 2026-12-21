// Holiday Promotion: 21 a 27/12/2026.
// Datas, preços e links do recap da HighLevel (Mel Soza, 15/12/2026). A HighLevel marca o horário
// da Califórnia (PST) ou de Nova York (EST); aqui tudo vai convertido para o horário de Brasília.
// Regra da marca: nenhum texto usa travessão. Nos títulos, a segunda parte sai em amarelo.
import { DESCONTO, DESCONTO_ANUAL, FOUNDER_SAAS, MESES, PONTOS_CLIENTE, PONTOS_CONTA_NOVA, PRECOS, UPGRADE_DESTAQUE, textosComuns } from './oferta'
import type { Promo } from './types'

const comum = textosComuns('Holiday Promotion')

export const holiday: Promo = {
  id: 'holiday',
  name: 'Holiday Promotion',
  path: '/holiday',
  fpSid: 'holiday26',
  utmCampaign: 'holiday-2026',
  // HighLevel: seg 21/12 8h PST até dom 27/12 23h59 PST
  start: '2026-12-21T08:00:00-08:00',
  end: '2026-12-27T23:59:59-08:00',
  theme: 'neve',
  seo: {
    // sem desconto: estes textos vão para a prévia de link e continuam no ar depois da promoção
    title: 'Holiday Promotion GoHighLevel, de 21 a 27/12 | High Ticket Clube',
    description: 'Holiday Promotion do GoHighLevel, de 21 a 27 de dezembro. Entre pelo High Ticket Clube e leve os bônus da comunidade.',
  },
  links: {
    // páginas oficiais de parceiro da HighLevel; fp_ref, fp_sid e UTMs entram em signupLink() e upgradeLink()
    newUser: 'https://gohighlevel.com/holiday-promo-2026',
    upgrade: 'https://app.gohighlevel.com/holiday-promos',
  },
  dates: { range: '21 a 27/12', from: 'Seg, 21/12 · 13h', to: 'Seg, 28/12 · 4h59' },
  discount: DESCONTO,
  months: MESES,
  annualDiscount: DESCONTO_ANUAL,
  prices: PRECOS,
  founderSaas: FOUNDER_SAAS,
  cta: 'Quero a oferta de Natal',
  hero: {
    title: ['O Natal chegou no GoHighLevel:', DESCONTO + '.'],
    subtitle: `De 21 a 27 de dezembro, a Holiday Promotion dá ${DESCONTO} ${MESES} de GoHighLevel. Assinando pelo HTC, você ainda leva a comunidade, as calls e os bônus de quem faz GoHighLevel todo dia.`,
  },
  newUserPoints: PONTOS_CONTA_NOVA,
  upgradePoints: PONTOS_CLIENTE,
  upgradeBig: UPGRADE_DESTAQUE,
  founderOffer: comum.founderOffer,
  faq: {
    validity:
      'A Holiday Promotion vai de 21 a 27 de dezembro no horário da HighLevel (Califórnia). No horário de Brasília, começa na segunda, 21/12, às 13h e termina na segunda, 28/12, às 4h59. Passou disso, a condição sai do ar.',
    ...comum.faq,
  },
  final: {
    title: ['O Natal passa.', 'A operação que você monta fica.'],
    subtitle: comum.final.subtitle,
  },
}
