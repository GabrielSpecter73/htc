// Topo das três páginas de promoção, no mesmo molde da home (tudo centralizado).
// O que muda de uma página para outra entra por props: o logo da GHL, o enfeite do fundo e os textos.
import type { ReactNode } from 'react'
import { Button } from '../../../components/Button'
import { GHL_LOGO } from '../../../components/site'
import { BlurText } from '../../../fx/BlurText'
import { signupLink, upgradeLink, type Promo } from '../../promos'
import { Countdown } from './Countdown'
import { EndedNotice } from './EndedNotice'
import { usePhase } from './usePromo'

// Os dois botões da oferta, com o mesmo texto nas três páginas.
export function PromoActions({ promo, center = false }: { promo: Promo; center?: boolean }) {
  return (
    <div className={`promo-actions ${center ? 'promo-actions--center' : ''}`}>
      <Button size="lg" href={signupLink(promo)} className="btn--xl">
        {promo.cta}
      </Button>
      <Button size="lg" variant="ghost" href={upgradeLink(promo)} className="btn--xl">
        Já tenho o GHL
      </Button>
    </div>
  )
}

type HeroProps = {
  promo: Promo
  ghlLogo?: ReactNode // logo da GHL ao lado do HTC (no Natal, com o chapéu)
  backdrop: ReactNode // enfeite do fundo (neve, relógio, fogos)
  aboveTitle?: ReactNode // enfeite entre o selo e o título
  timer?: ReactNode // troca a contagem padrão (ex.: contagem + régua do ano)
  ended: { title: [string, string]; text: string } // título e texto depois que a promoção acaba
}

// Topo centralizado, no mesmo desenho da home: logos, selo da promoção, título, texto, contagem e botões.
export function PromoHero({ promo, ghlLogo, backdrop, aboveTitle, timer, ended }: HeroProps) {
  const phase = usePhase(promo)
  const isEnded = phase === 'ended'
  // encerrada: o título deixa de anunciar o desconto
  const title = isEnded ? ended.title : promo.hero.title

  return (
    <section className="promo-hero">
      <div className="promo-hero__bg hero-fade-bottom" aria-hidden="true">
        <div className="promo-hero__glow" />
        {backdrop}
      </div>

      <div className="wrap relative !max-w-5xl flex flex-col items-center text-center">
        <div className="hero-pop flex items-center gap-7 md:gap-10">
          <img src="/img/logo-htc.webp" alt="Logo HTC" width={112} height={112} className="logo hero-logo" />
          <div className="h-12 w-px bg-line-strong rotate-[20deg]" />
          {ghlLogo ?? <img src={GHL_LOGO} alt="Logo GoHighLevel" width={112} height={112} className="logo hero-logo" />}
        </div>

        <div className="hero-pop promo-pill mt-8">
          <span className="promo-live-dot" aria-hidden="true" />
          <span>
            {promo.name} · {promo.dates.range}
          </span>
        </div>

        {aboveTitle && <div className="hero-pop w-full flex justify-center mt-8">{aboveTitle}</div>}

        <BlurText
          as="h1"
          immediate
          delay={0.2}
          className="display promo-hero__title mt-7"
          parts={[{ text: title[0] }, { text: title[1], hl: true }]}
        />

        {isEnded ? (
          <div className="hero-rise [animation-delay:0.5s] flex flex-col items-center gap-8 mt-7 w-full">
            <p className="promo-hero__lead">{ended.text}</p>
            <EndedNotice promo={promo} />
          </div>
        ) : (
          <div className="hero-rise [animation-delay:0.6s] flex flex-col items-center gap-9 mt-7 w-full">
            <p className="promo-hero__lead">{promo.hero.subtitle}</p>
            {timer ?? <Countdown promo={promo} />}
            <PromoActions promo={promo} center />
            {phase === 'before' && (
              <p className="text-dim text-xs -mt-4">As condições valem a partir de {promo.dates.from}, horário de Brasília.</p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
