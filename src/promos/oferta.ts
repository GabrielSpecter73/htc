// Oferta da HighLevel que vale nas três promoções de fim de ano (recap da Mel Soza, HighLevel, 15/12/2026):
// - conta nova: 50% off nos 3 primeiros meses (Starter US$ 97 por US$ 48,50; Unlimited US$ 297 por US$ 148,50;
//   Founder US$ 497 por US$ 248,50);
// - quem já é cliente: upgrade com desconto, incluindo 25% off no plano anual e o Founder de US$ 497.
// Regra da marca: nenhum texto usa travessão.
import type { Promo } from './types'

export const DESCONTO = '50% off'
export const MESES = 'nos 3 primeiros meses'
export const DESCONTO_ANUAL = '25% off'

// Preço de tabela, preço na promoção e economia nos 3 meses. O plano anual com desconto é só para quem
// já é cliente e a HighLevel não passou o valor, então não aparece nos cartões.
export const PRECOS: Promo['prices'] = {
  starter: { full: 'US$ 97', price: 'US$ 48,50', off: '-50%', save: 'US$ 145,50', annual: null },
  unlimited: { full: 'US$ 297', price: 'US$ 148,50', off: '-50%', save: 'US$ 445,50', annual: null },
  founder: { full: 'US$ 497', price: 'US$ 248,50', off: '-50%', save: 'US$ 745,50', annual: null },
}

// Diferença de tabela entre Founder e Unlimited e um exemplo de cliente no modo SaaS.
export const FOUNDER_SAAS = { difference: 'US$ 200', clientPrice: 'US$ 500' }

export const PONTOS_CONTA_NOVA = [
  'Vale para quem cria a conta do GoHighLevel agora',
  `${DESCONTO} ${MESES}, em qualquer plano`,
  'Starter por US$ 48,50, Unlimited por US$ 148,50 e Founder por US$ 248,50 ao mês',
  'Depois dos 3 meses, segue o valor normal do plano',
]

export const PONTOS_CLIENTE = [
  'Upgrade de plano com desconto, inclusive para o Founder',
  `${DESCONTO_ANUAL} no plano anual`,
  'As ofertas aparecem dentro da sua conta, na página de promoções da HighLevel',
]

export const UPGRADE_DESTAQUE = { value: DESCONTO_ANUAL, note: 'no plano anual' }

// Textos que dependem só do nome da promoção.
export function textosComuns(nome: string) {
  return {
    founderOffer: {
      title: ['Está no Unlimited?', 'Suba para o Founder.'] as [string, string],
      subtitle: `Na ${nome}, quem já é cliente tem upgrade com desconto, inclusive para o Founder, o plano mais completo da HighLevel. O valor do seu upgrade aparece dentro da sua conta.`,
      payValue: '',
      payNote: '',
    },
    faq: {
      trial: `A condição de ${DESCONTO} ${MESES} é para conta nova. Se você está no teste grátis, chame a gente no WhatsApp antes de assinar que a gente confirma o seu caso.`,
      after: 'Depois dos 3 primeiros meses, a assinatura segue no valor normal do plano que você escolheu.',
      customer: `Upgrade com desconto, inclusive para o Founder, e ${DESCONTO_ANUAL} no plano anual. Clique em "Já tenho o GHL" e veja as ofertas dentro da sua conta.`,
      founder: {
        q: 'Estou no Unlimited. Consigo ir para o Founder com desconto?',
        a: `Consegue. Na ${nome}, o upgrade para o Founder também entra com desconto. Clique em "Já tenho o GHL" para ver o valor na sua conta.`,
      },
    },
    final: { subtitle: `${DESCONTO} ${MESES} no GoHighLevel, com o High Ticket Clube do seu lado.` },
  }
}
