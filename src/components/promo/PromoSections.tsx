// Seções que se repetem nas três páginas de promoção: a oferta, os quatro passos do tema e o fechamento.
import type { ReactNode } from 'react'
import { Reveal } from '../../../components/Reveal'
import { SectionHead } from '../../../components/site'
import type { Promo } from '../../promos'
import { Conditions } from './Conditions'
import { Countdown } from './Countdown'
import { PlanCards } from './PlanCards'
import { PromoActions } from './PromoHero'

type TitleParts = [string, string] // a 2ª parte sai em amarelo

// Planos e condições. `decor` é o enfeite desenhado no alto de cada cartão de plano.
export function PromoOffer({ promo, eyebrow, title, decor }: { promo: Promo; eyebrow: string; title: TitleParts; decor?: ReactNode }) {
  return (
    <section id="oferta" className="section">
      <div className="wrap">
        <SectionHead
          center
          eyebrow={eyebrow}
          parts={[{ text: title[0] }, { text: title[1], hl: true }]}
          lead={`De ${promo.dates.from} até ${promo.dates.to}, horário de Brasília.`}
        />
        <PlanCards promo={promo} decor={decor} />
        <div className="mt-14 md:mt-20">
          <Conditions promo={promo} />
        </div>
      </div>
    </section>
  )
}

export type PromoStep = { num: string; label: string; title: string; desc: string }

// Os quatro passos que contam a data de cada página (Natal, fim de ano, ano novo).
export function PromoSteps({ eyebrow, title, lead, steps }: { eyebrow: string; title: TitleParts; lead: string; steps: PromoStep[] }) {
  return (
    <section className="section promo-steps-section">
      <div className="wrap">
        <SectionHead center eyebrow={eyebrow} parts={[{ text: title[0] }, { text: title[1], hl: true }]} lead={lead} />
        <div className="promo-steps">
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 90} className="h-full">
              <article className="promo-step h-full">
                <div className="promo-step__top">
                  <span className="promo-step__num">{step.num}</span>
                  <span className="promo-step__label">{step.label}</span>
                </div>
                <h3 className="h3">{step.title}</h3>
                <p className="text-muted text-sm font-light leading-relaxed">{step.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// Última chamada, centralizada: emblema da data, título final, contagem e botões.
export function PromoFinale({ promo, label, emblem, decor, timer }: { promo: Promo; label: string; emblem: ReactNode; decor?: ReactNode; timer?: ReactNode }) {
  return (
    <section className="section pt-6">
      <div className="wrap">
        <div className="promo-finale">
          {decor && (
            <div className="promo-finale__decor" aria-hidden="true">
              {decor}
            </div>
          )}
          <div className="relative max-w-3xl mx-auto flex flex-col items-center text-center gap-7">
            <div className="promo-finale__emblem">{emblem}</div>
            <div>
              <span className="tag block">{label}</span>
              <p className="text-muted text-xs mt-2">
                De {promo.dates.from} até {promo.dates.to}, horário de Brasília.
              </p>
            </div>
            <Reveal>
              <h2 className="display h2">
                {promo.final.title[0]} <span className="hl">{promo.final.title[1]}</span>
              </h2>
            </Reveal>
            <p className="lead mx-auto">{promo.final.subtitle}</p>
            {timer ?? <Countdown promo={promo} />}
            <PromoActions promo={promo} center />
          </div>
        </div>
      </div>
    </section>
  )
}
