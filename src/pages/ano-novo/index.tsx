// New Year Promotion (01 a 04/01/2027): a virada para 2027. Preços e textos vêm de src/promos/newyear.ts.
// Mesmo molde das outras duas páginas; o que é de Ano Novo: fogos, taças, o 2027 ao fundo e o plano do ano.
import { ArsenalSection, AuthoritySection } from '../../../components/site'
import { PromoFaq } from '../../components/promo/PromoFaq'
import { PromoHero } from '../../components/promo/PromoHero'
import { PromoFinale, PromoOffer, PromoSteps } from '../../components/promo/PromoSections'
import { YearWall } from '../../components/promo/YearWall'
import { PromoShell } from '../../components/promo/PromoShell'
import { usePhase } from '../../components/promo/usePromo'
import { heroVariant } from '../../components/promo/variant'
import { promos } from '../../promos'
import { BigYear, ChampagneBubbles, Fireworks, SparkRibbon, ToastEmblem, YearBackdrop } from './Decor'

const promo = promos.newyear

// Plano prático para começar 2027 com a operação rodando.
const STEPS = [
  {
    num: '01',
    label: 'Semana 1',
    title: 'Operação no ar sem começar do zero',
    desc: 'Suba a conta no GoHighLevel, aplique os snapshots do HTC e junte funis, agenda e conversas num lugar só.',
  },
  {
    num: '02',
    label: 'Mês 1',
    title: 'Automações e IA rodando',
    desc: 'Atendimento, follow-up e fluxos de IA trabalhando todo dia, a partir das trilhas e templates da comunidade.',
  },
  {
    num: '03',
    label: 'Trimestre 1',
    title: 'Suporte de perto',
    desc: 'Dúvidas reais nas calls de Office Hours e Coaching para destravar oferta, vendas e entrega técnica.',
  },
  {
    num: '04',
    label: 'Ano inteiro',
    title: 'Crescer junto de quem já escala',
    desc: 'Lado a lado com mais de 300 agências brasileiras que constroem receita recorrente no GoHighLevel.',
  },
]

export default function NewYearPage() {
  const ended = usePhase(promo) === 'ended'
  const v = heroVariant(3)

  return (
    <PromoShell promo={promo}>
      <PromoHero
        promo={promo}
        backdrop={
          <>
            {v === 1 && <YearBackdrop />}
            {v === 2 && <div className="dot-grid hero-grid" />}
            {v === 3 && <BigYear />}
            {!ended && (v === 1 || v === 4) && <Fireworks variant={v === 4 ? 'wide' : 'hero'} />}
            {!ended && v !== 2 && <ChampagneBubbles zone={v === 1 ? 'hero' : 'wide'} />}
          </>
        }
        ended={{
          title: ['2027 já começou.', 'O HTC continua.'],
          text: 'A condição de Ano Novo já saiu do ar, mas a comunidade segue aberta para você montar a sua operação no GoHighLevel.',
        }}
      />

      {!ended && <YearWall />}

      {!ended && (
        <PromoOffer promo={promo} eyebrow="A oferta de Ano Novo" title={['Escolha como entrar', 'em 2027.']} decor={<SparkRibbon />} />
      )}

      <PromoSteps
        eyebrow="Plano de 2027"
        title={['Os primeiros dias definem', 'o ritmo do ano.']}
        lead="Em vez de deixar a organização para depois, comece janeiro com CRM, automações e comunidade rodando."
        steps={STEPS}
      />

      <ArsenalSection
        hide={['Desafio 14 Dias', 'PPL Blueprint']}
        eyebrow="O que o assinante ganha"
        parts={[{ text: 'Entre pelo HTC e comece o ano' }, { text: 'com estrutura pronta.', hl: true }]}
        lead="Além do GoHighLevel, você entra na comunidade com calls, templates e suporte de quem opera a ferramenta todo dia."
      />
      <AuthoritySection />

      {!ended && (
        <>
          <PromoFaq promo={promo} />
          <PromoFinale
            promo={promo}
            label="Última chamada de Ano Novo"
            emblem={<ToastEmblem />}
            decor={
              <>
                <Fireworks variant="finale" />
                <ChampagneBubbles zone="finale" />
              </>
            }
          />
        </>
      )}
    </PromoShell>
  )
}
