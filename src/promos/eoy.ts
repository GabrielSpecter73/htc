// End of the Year Promotion: 28 a 31/12/2026.
// Datas, preços e links do recap da HighLevel (Mel Soza, 15/12/2026). A HighLevel marca o horário
// da Califórnia (PST) ou de Nova York (EST); aqui tudo vai convertido para o horário de Brasília.
// Regra da marca: nenhum texto usa travessão. Nos títulos, a segunda parte sai em amarelo.
import { DESCONTO, DESCONTO_ANUAL, FOUNDER_SAAS, MESES, PONTOS_CLIENTE, PONTOS_CONTA_NOVA, PRECOS, UPGRADE_DESTAQUE, textosComuns } from './oferta'
import type { Promo } from './types'

const comum = textosComuns('End of the Year Promotion')

export const eoy: Promo = {
  id: 'eoy',
  name: 'End of the Year Promotion',
  path: '/fim-de-ano',
  fpSid: 'eoy26',
  utmCampaign: 'end-of-year-2026',
  // HighLevel: seg 28/12 0h PST até qui 31/12 23h59 EST
  start: '2026-12-28T00:00:00-08:00',
  end: '2026-12-31T23:59:59-05:00',
  theme: 'brilho',
  seo: {
    // sem desconto: estes textos vão para a prévia de link e continuam no ar depois da promoção
    title: 'End of the Year Promotion GoHighLevel, de 28 a 31/12 | High Ticket Clube',
    description: 'End of the Year Promotion do GoHighLevel, de 28 a 31 de dezembro. Entre pelo High Ticket Clube e leve os bônus da comunidade.',
  },
  links: {
    // páginas oficiais de parceiro da HighLevel; fp_ref, fp_sid e UTMs entram em signupLink() e upgradeLink()
    newUser: 'https://gohighlevel.com/hello-2027',
    upgrade: 'https://app.gohighlevel.com/holiday-promos',
  },
  dates: { range: '28 a 31/12', from: 'Seg, 28/12 · 5h', to: 'Sex, 01/01 · 1h59' },
  discount: DESCONTO,
  months: MESES,
  annualDiscount: DESCONTO_ANUAL,
  prices: PRECOS,
  founderSaas: FOUNDER_SAAS,
  cta: 'Quero a oferta de fim de ano',
  hero: {
    title: ['Feche o ano no GoHighLevel com', DESCONTO + '.'],
    subtitle: `De 28 a 31 de dezembro, a End of the Year Promotion dá ${DESCONTO} ${MESES} de GoHighLevel. Assinando pelo HTC, você ainda leva a comunidade, as calls e os bônus de quem faz GoHighLevel todo dia.`,
  },
  newUserPoints: PONTOS_CONTA_NOVA,
  upgradePoints: PONTOS_CLIENTE,
  upgradeBig: UPGRADE_DESTAQUE,
  founderOffer: comum.founderOffer,
  faq: {
    validity:
      'A End of the Year Promotion vai de 28 a 31 de dezembro no horário da HighLevel. No horário de Brasília, começa na segunda, 28/12, às 5h e termina na sexta, 01/01, à 1h59. Passou disso, a condição sai do ar.',
    ...comum.faq,
  },
  final: {
    title: ['O ano acaba.', 'A operação que você monta fica.'],
    subtitle: comum.final.subtitle,
  },
}
