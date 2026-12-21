// End of the Year Promotion (28 a 31/12): os últimos dias de 2026. Preços e textos vêm de src/promos/eoy.ts.
// Mesmo molde das outras duas páginas; o que é de fim de ano: o relógio quase na virada e a retrospectiva do ano.
import { ArsenalSection, AuthoritySection } from '../../../components/site'
import { Art as ClockArt } from '../../components/promo/art/eoy'
import { PromoFaq } from '../../components/promo/PromoFaq'
import { PromoHero } from '../../components/promo/PromoHero'
import { PromoFinale, PromoOffer, PromoSteps } from '../../components/promo/PromoSections'
import { PromoShell } from '../../components/promo/PromoShell'
import { usePhase } from '../../components/promo/usePromo'
import { promos } from '../../promos'
import { FlapCountdown } from '../../components/promo/FlapCountdown'
import { YearWall } from '../../components/promo/YearWall'
import { CloseStamp } from './Decor'

const promo = promos.eoy

// Retrospectiva: as quatro fases de um ano de agência, e onde a promoção entra.
const STEPS = [
  {
    num: 'JAN',
    label: 'Planejar',
    title: 'Oferta e nicho definidos',
    desc: 'Sem uma oferta clara, nenhuma ferramenta resolve. É por ela que o ano começa.',
  },
  {
    num: 'ABR',
    label: 'Construir',
    title: 'Funil, agenda e CRM no ar',
    desc: 'A estrutura montada no GoHighLevel a partir dos snapshots do HTC, sem começar do zero.',
  },
  {
    num: 'AGO',
    label: 'Automatizar',
    title: 'Follow-up e IA trabalhando',
    desc: 'Atendimento e acompanhamento rodando sozinhos, sem você abrir o painel o dia inteiro.',
  },
  {
    num: 'DEZ',
    label: 'Escalar',
    title: 'Mais clientes na mesma estrutura',
    desc: 'Feche 2026 com a ferramenta assinada e chegue em janeiro com a base pronta para crescer.',
  },
]

export default function EoyPage() {
  const ended = usePhase(promo) === 'ended'

  return (
    <PromoShell promo={promo}>
      <PromoHero
        promo={promo}
        backdrop={<div className="dot-grid hero-grid" />}
        timer={<FlapCountdown promo={promo} />}
        ended={{
          title: ['O ano passou.', 'O próximo começa.'],
          text: 'A condição de fim de ano já saiu do ar, mas a comunidade segue aberta para você montar a sua operação no GoHighLevel.',
        }}
      />

      {!ended && <YearWall />}

      {!ended && (
        <PromoOffer
          promo={promo}
          eyebrow="A oferta de fim de ano"
          title={['Últimos dias de', '2026.']}
          decor={<CloseStamp />}
        />
      )}

      <PromoSteps
        eyebrow="Retrospectiva"
        title={['Um ano de agência tem quatro fases.', 'Dezembro é a de escalar.']}
        lead="O próximo ano começa com o que você decide hoje."
        steps={STEPS}
      />

      <ArsenalSection
        hide={['Desafio 14 Dias', 'PPL Blueprint']}
        eyebrow="O que segue com você"
        parts={[{ text: 'Uma plataforma para' }, { text: 'o próximo capítulo.', hl: true }]}
        lead="Além do GoHighLevel, você leva a comunidade e os recursos do High Ticket Clube, sem pagar a mais por isso."
      />
      <AuthoritySection />

      {!ended && (
        <>
          <PromoFaq promo={promo} />
          <PromoFinale promo={promo} label="Última chamada de 2026" emblem={<ClockArt />} timer={<FlapCountdown promo={promo} />} />
        </>
      )}
    </PromoShell>
  )
}
