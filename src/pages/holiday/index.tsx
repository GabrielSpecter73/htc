// Holiday Promotion (21 a 27/12): Natal. Preços e textos da oferta vêm de src/promos/holiday.ts.
// Mesmo molde das outras duas páginas; o que é de Natal: neve, chapéu de Papai Noel na GHL, presentes.
import { Rings } from '../../../components/Rings'
import { ArsenalSection, AuthoritySection } from '../../../components/site'
import { BigMark } from '../../components/promo/BigMark'
import { GhlLogoHat } from '../../components/promo/GhlLogoHat'
import { PromoFaq } from '../../components/promo/PromoFaq'
import { PromoHero } from '../../components/promo/PromoHero'
import { PromoFinale, PromoOffer, PromoSteps } from '../../components/promo/PromoSections'
import { YearWall } from '../../components/promo/YearWall'
import { PromoShell } from '../../components/promo/PromoShell'
import { usePhase } from '../../components/promo/usePromo'
import { heroVariant } from '../../components/promo/variant'
import { promos } from '../../promos'
import { Garland, Gifts, Snow, Snowcap } from './Decor'

const promo = promos.holiday

const STEPS = [
  {
    num: '01',
    label: 'Hoje',
    title: 'Assine pelo HTC',
    desc: 'Use o botão desta página. O desconto de Natal e o acesso à comunidade entram na mesma assinatura.',
  },
  {
    num: '02',
    label: 'Na hora',
    title: 'Abra os presentes',
    desc: 'Trilhas, snapshots e templates prontos na área de membros, sem pagar nada a mais por isso.',
  },
  {
    num: '03',
    label: 'Na semana',
    title: 'Entre nas calls',
    desc: 'Leve as dúvidas reais da sua conta para as calls de Office Hours e Coaching.',
  },
  {
    num: '04',
    label: 'Em janeiro',
    title: 'Comece 2027 rodando',
    desc: 'CRM, automações e IA no ar antes do ano virar, em vez de começar do zero em janeiro.',
  },
]

export default function HolidayPage() {
  const ended = usePhase(promo) === 'ended'
  const v = heroVariant()

  return (
    <PromoShell promo={promo}>
      <PromoHero
        promo={promo}
        ghlLogo={<GhlLogoHat className="hero-logo" />}
        backdrop={
          <>
            <div className="dot-grid hero-grid" />
            {v === 1 && <Rings className="left-1/2 top-[36%] -translate-x-1/2 -translate-y-1/2 !w-[min(760px,130vw)] [&>i]:hidden" />}
            {v === 3 && <BigMark text="25/12" />}
            {v === 4 && <Garland />}
            {v !== 2 && <Snow />}
          </>
        }
        ended={{
          title: ['O Natal passou.', 'O HTC continua.'],
          text: 'A condição de Natal já saiu do ar, mas a comunidade segue aberta para você montar a sua operação no GoHighLevel.',
        }}
      />

      {!ended && <YearWall />}

      {!ended && (
        <PromoOffer
          promo={promo}
          eyebrow="A oferta de Natal"
          title={['Escolha o plano.', 'O presente é o desconto.']}
          decor={<Snowcap />}
        />
      )}

      <PromoSteps
        eyebrow="Do Natal a janeiro"
        title={['Assinou na semana do Natal,', 'chega em 2027 pronto.']}
        lead="O desconto é da HighLevel. O que vem junto é do High Ticket Clube."
        steps={STEPS}
      />

      <ArsenalSection
        hide={['Desafio 14 Dias', 'PPL Blueprint']}
        eyebrow="O que o assinante ganha"
        parts={[{ text: 'Assinou pelo HTC,' }, { text: 'leva tudo isso junto.', hl: true }]}
        lead="Além do GoHighLevel, você entra na comunidade de quem usa a ferramenta todo dia, sem pagar a mais por isso."
      />
      <AuthoritySection />

      {!ended && (
        <>
          <PromoFaq promo={promo} />
          <PromoFinale promo={promo} label="Última chamada de Natal" emblem={<Gifts className="promo-gifts-emblem" />} decor={<Snow />} />
        </>
      )}
    </PromoShell>
  )
}
