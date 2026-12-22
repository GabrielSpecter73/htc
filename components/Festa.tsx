/// <reference types="vite/client" />
// Fim de ano na home: enfeite no logo da GHL e no fundo do hero, planos com desconto e pop-up.
// O resto da home não muda. Natal troca sozinho para Ano Novo e tudo some quando a última promoção acaba.
// Preços, datas e links: recap da Mel Soza (HighLevel, 15/12/2026).
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { X } from 'lucide-react'
import { BlurText } from '../fx/BlurText'
import { Button } from './Button'
import { Reveal } from './Reveal'

export type FestaId = 'natal' | 'anonovo'

// Horário de Brasília. As mesmas datas estão no script do <head> (index.html): mudou aqui, mude lá.
// Ano Novo junta as duas últimas promoções da HighLevel (End of the Year e New Year): emendam uma na
// outra, com o mesmo preço e a mesma página.
const NATAL_FIM = Date.parse('2026-12-28T05:00:00-03:00')
const ANONOVO_FIM = Date.parse('2027-01-05T05:00:00-03:00')
const POPUP_MS = 10_000

const link = (page: string, sid: string, campaign: string) =>
  `https://gohighlevel.com/${page}?fp_ref=high-ticket-clube54&fp_sid=${sid}&utm_source=htclube&utm_medium=site&utm_campaign=${campaign}&utm_content=${sid}`

const FESTAS = {
  natal: {
    anchor: 'natal',
    url: link('holiday-promo-2026', 'holiday26', 'holiday-2026'),
    eyebrow: 'A oferta de Natal',
    title: ['Escolha o plano.', 'O presente é o desconto.'],
    dates: 'De Seg, 21/12 · 13h até Seg, 28/12 · 4h59, horário de Brasília.',
    popup: { badge: 'Só até 27/12', title: 'Oferta de Natal do GoHighLevel', cta: 'Ver a oferta de Natal' }
  },
  anonovo: {
    anchor: 'ano-novo',
    url: link('hello-2027', 'newyear27', 'new-year-2027'),
    eyebrow: 'A oferta de Ano Novo',
    title: ['Escolha como', 'entrar em 2027.'],
    dates: 'De Seg, 28/12 · 5h até Ter, 05/01 · 4h59, horário de Brasília.',
    popup: { badge: 'Só até 04/01', title: 'Oferta de Ano Novo do GoHighLevel', cta: 'Ver a oferta de Ano Novo' }
  }
}

const festaAt = (time: number): FestaId | null => (time < NATAL_FIM ? 'natal' : time < ANONOVO_FIM ? 'anonovo' : null)

// Só no npm run dev: ?festa=anonovo força o tema e ?now=2026-12-28T04:59-03:00 finge a data.
function devParams() {
  if (!import.meta.env.DEV) return { forced: null, offset: 0 }
  const params = new URLSearchParams(window.location.search)
  const forced = params.get('festa')
  const fake = Date.parse(params.get('now') ?? '')
  return {
    forced: forced === 'natal' || forced === 'anonovo' ? (forced as FestaId) : null,
    offset: Number.isNaN(fake) ? 0 : fake - Date.now()
  }
}

// Começa em Natal (igual ao HTML pré-renderizado) e acerta pela data no navegador, inclusive com a página aberta.
export function useFesta() {
  const [festa, setFesta] = useState<FestaId | null>('natal')
  useEffect(() => {
    const { forced, offset } = devParams()
    let id = 0
    const update = () => {
      const time = Date.now() + offset
      const next = forced ?? festaAt(time)
      document.documentElement.dataset.festa = next ?? 'nenhuma'
      setFesta(next)
      if (forced || !next) return
      id = window.setTimeout(update, (next === 'natal' ? NATAL_FIM : ANONOVO_FIM) - time + 50)
    }
    update()
    return () => window.clearTimeout(id)
  }, [])
  return festa
}

// Gorro apoiado no alto do logo: posição em % do logo, então acompanha qualquer tamanho.
const SantaHat = () => (
  <svg className="natal-hat" viewBox="0 0 64 52" aria-hidden="true">
    <path fill="#c4161c" d="M9 41C12 24 22 8 36 5c10-2 19 6 22 23l-6 3c-2-8-5-12-10-12 4 7 8 14 8 23z" />
    <path fill="#8f0f14" d="M42 19c5 0 8 4 10 12l-3 1c-1-6-3-10-7-13z" />
    <rect fill="#f4f4f4" x="4" y="36" width="54" height="13" rx="6.5" />
    <circle fill="#f4f4f4" cx="55" cy="30" r="7" />
  </svg>
)

// número "espalhado" e sempre igual para o mesmo índice, para servidor e navegador baterem
const spread = (i: number, salt: number) => ((i * salt) % 97) / 97

const Snow = () => (
  <div className="natal-snow" aria-hidden="true">
    {Array.from({ length: 30 }, (_, i) => {
      const duration = 11 + spread(i + 1, 53) * 10
      return (
        <i
          key={i}
          style={
            {
              left: `${(spread(i + 1, 37) * 100).toFixed(2)}%`,
              '--size': `${(2 + spread(i + 1, 71) * 3).toFixed(2)}px`,
              '--drift': `${((spread(i + 1, 29) - 0.5) * 140).toFixed(1)}px`,
              animationDuration: `${duration.toFixed(2)}s`,
              animationDelay: `${(-spread(i + 1, 61) * duration).toFixed(2)}s`
            } as CSSProperties
          }
        />
      )
    })}
  </div>
)

// Chapéu de festa nas cores da marca, no mesmo lugar do gorro.
const PartyHat = () => (
  <svg className="anonovo-hat" viewBox="0 0 64 64" aria-hidden="true">
    <path fill="#f8c313" d="M32 8 52 54Q32 63 12 54Z" />
    <path fill="#151515" d="M24.2 26 37.2 20 39.8 26 21.6 32ZM17.7 41 43.7 35 46.8 42 14.6 48Z" />
    <path fill="none" stroke="#f4f4f4" strokeWidth="5" strokeLinecap="round" d="M12 54Q32 63 52 54" />
    <circle fill="#f4f4f4" cx="32" cy="8" r="6" />
  </svg>
)

const BURSTS = [
  { left: '90%', top: '20%', size: 170, dur: 7.4, delay: -1.2 },
  { left: '9%', top: '26%', size: 140, dur: 8.6, delay: -4.1 },
  { left: '94%', top: '76%', size: 126, dur: 9.2, delay: -5.4 },
  { left: '6%', top: '80%', size: 110, dur: 6.8, delay: -2.7 }
]

const RAYS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI) / 6
  const [inner, outer] = i % 2 ? [18, 33] : [14, 44]
  const at = (radius: number, fn: (n: number) => number) => (50 + fn(angle) * radius).toFixed(2)
  return { x1: at(inner, Math.cos), y1: at(inner, Math.sin), x2: at(outer, Math.cos), y2: at(outer, Math.sin), gold: i % 2 === 0 }
})

// Fogos nas laterais, longe do texto, e borbulhas de champanhe subindo.
const Fireworks = () => (
  <div className="anonovo-sky" aria-hidden="true">
    {BURSTS.map((b) => (
      <svg
        key={b.left}
        className="anonovo-burst"
        viewBox="0 0 100 100"
        style={{ left: b.left, top: b.top, width: b.size, height: b.size, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}
      >
        {RAYS.map(({ gold, ...ray }, i) => (
          <line key={i} {...ray} stroke={gold ? '#f8c313' : '#afafaf'} strokeWidth={gold ? 1.8 : 1.2} strokeLinecap="round" />
        ))}
        <circle cx="50" cy="50" r="3" fill="#f8c313" />
      </svg>
    ))}
    {Array.from({ length: 30 }, (_, i) => {
      const duration = 9 + spread(i + 1, 47) * 7
      return (
        <i
          key={i}
          style={
            {
              left: `${(2 + spread(i + 1, 31) * 96).toFixed(2)}%`,
              '--size': `${(2.2 + spread(i + 1, 73) * 3.4).toFixed(2)}px`,
              '--drift': `${((spread(i + 1, 19) - 0.5) * 50).toFixed(1)}px`,
              animationDuration: `${duration.toFixed(2)}s`,
              animationDelay: `${(-spread(i + 1, 67) * duration).toFixed(2)}s`
            } as CSSProperties
          }
        />
      )
    })}
  </div>
)

export const FestaHat = ({ festa }: { festa: FestaId }) => (festa === 'natal' ? <SantaHat /> : <PartyHat />)
export const FestaSky = ({ festa }: { festa: FestaId }) => (festa === 'natal' ? <Snow /> : <Fireworks />)

// Fio de luz com estrela no alto dos cartões de plano (no Natal, a neve).
const SparkLine = () => (
  <span className="anonovo-spark" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1.5 14.2 9.8 22.5 12 14.2 14.2 12 22.5 9.8 14.2 1.5 12 9.8 9.8Z" />
    </svg>
  </span>
)

const Snowcap = () => (
  <svg className="natal-snowcap" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 14C6 4 20 2 40 3c30-4 62 3 96 0s58-3 92 0 62-4 96 0c38-3 68-1 76 11-5 6-13 2-18-1-9-3-19-3-27 0-6 3-8 12-15 12s-6-10-14-12c-14-3-31 3-48 0-12-2-19-2-27 1-7 3-6 9-13 9s-6-8-15-10c-18-3-40 3-60 0-16-2-33-2-43 2-6 3-7 11-13 11s-5-9-13-11c-15-4-33 3-50-1-9-2-18-1-25 2-7 3-15 3-19-2z" />
  </svg>
)

const plans = [
  { name: 'Starter', full: '97', price: '48,50', save: '145,50', desc: 'Para começar: CRM, funis, workflows, agenda e conversas.' },
  { name: 'Unlimited', full: '297', price: '148,50', save: '445,50', desc: 'Para agência: subcontas ilimitadas, whitelabel e acesso à API.' },
  {
    name: 'Founder',
    full: '497',
    price: '248,50',
    save: '745,50',
    hot: true,
    desc: 'O plano mais completo: modo SaaS e as ferramentas novas que só ele tem. Um cliente a US$ 500/mês no modo SaaS já cobre os US$ 200 a mais que o Unlimited.'
  }
]

export const FestaPlans = ({ festa }: { festa: FestaId; key?: string }) => {
  const f = FESTAS[festa]
  return (
  <section id={f.anchor} className="section festa-plans">
    <div className="wrap">
      <div className="mb-12 md:mb-16 max-w-3xl mx-auto text-center">
        <Reveal>
          <span className="eyebrow">{f.eyebrow}</span>
        </Reveal>
        <BlurText parts={[{ text: f.title[0] }, { text: f.title[1], hl: true }]} className="display h2" />
        <Reveal delay={120}>
          <p className="lead mt-5 mx-auto">{f.dates}</p>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 100} className="h-full">
            <div className={`card relative h-full p-6 md:p-8 flex flex-col gap-4 ${plan.hot ? 'festa-plan--hot' : ''}`}>
              {festa === 'natal' ? <Snowcap /> : <SparkLine />}
              <div className="flex items-center justify-between gap-3">
                <h3 className="h3">{plan.name}</h3>
                <span className={plan.hot ? 'tag tag--solid' : 'tag tag--pill'}>-50%</span>
              </div>
              <div>
                <p className="text-dim text-sm line-through">de US$ {plan.full}/mês</p>
                <p className="display text-3xl xl:text-5xl text-accent mt-1">
                  US$ {plan.price}
                  <span className="text-base text-muted font-normal">/mês</span>
                </p>
                <p className="text-muted text-xs mt-2">nos 3 primeiros meses · economia de US$ {plan.save}</p>
              </div>
              <p className="text-muted text-sm font-light leading-relaxed flex-1">{plan.desc}</p>
              <Button size="lg" block variant={plan.hot ? 'primary' : 'ghost'} href={f.url}>
                Começar no {plan.name}
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="text-dim text-xs text-center max-w-[70ch] mx-auto mt-8">
        A HighLevel cobra em dólar. Depois do período promocional, segue o valor normal do plano. Uso (SMS, ligações, e-mail e IA paga) é
        cobrado à parte.
      </p>
    </div>
  </section>
  )
}

// Libera o pop-up 10 s depois da entrada, uma vez por visita. No npm run dev abre a cada recarga, para testar.
export function useFestaPopup(festa: FestaId | null) {
  const [due, setDue] = useState(false)
  const key = `htc-popup-${festa}`
  useEffect(() => {
    setDue(false)
    if (!festa) return
    try {
      if (!import.meta.env.DEV && sessionStorage.getItem(key)) return
    } catch {}
    const id = window.setTimeout(() => setDue(true), POPUP_MS)
    return () => window.clearTimeout(id)
  }, [festa])

  const close = () => {
    setDue(false)
    try {
      sessionStorage.setItem(key, '1')
    } catch {}
  }
  return { due, close }
}

export const FestaPopupContent = ({ festa, logo, onClose }: { festa: FestaId; logo: string; onClose: () => void }) => (
  <div className="relative p-7 md:p-9 flex flex-col items-center text-center gap-4 overflow-y-auto overflow-x-hidden" role="dialog" aria-label={FESTAS[festa].popup.title}>
    <button onClick={onClose} className="modal-close absolute top-4 right-4 z-10" aria-label="Fechar">
      <X className="w-5 h-5" />
    </button>
    <span className="festa-logo mt-6">
      <img src={logo} alt="Logo GHL" width={92} height={92} className="logo" style={{ width: 92, height: 92 }} />
      <FestaHat festa={festa} />
    </span>
    <span className="tag tag--solid">{FESTAS[festa].popup.badge}</span>
    <p className="h3">{FESTAS[festa].popup.title}</p>
    <p className="display hl text-[clamp(2.6rem,11vw,4rem)] uppercase">50% off</p>
    <p className="text-muted text-sm md:text-base font-light leading-relaxed max-w-[38ch]">
      Nos 3 primeiros meses, em qualquer plano. Assine pelo High Ticket Clube e leve a comunidade, as calls e os bônus.
    </p>
    <Button size="lg" block href={`#${FESTAS[festa].anchor}`} onClick={onClose} className="mt-2">
      {FESTAS[festa].popup.cta}
    </Button>
    <button onClick={onClose} className="text-dim text-xs hover:text-muted transition-colors cursor-pointer">
      Agora não
    </button>
  </div>
)
