import type { ReactNode } from 'react'
import { Button } from '../../../components/Button'
import { Reveal } from '../../../components/Reveal'
import { signupLink, type Promo } from '../../promos'
import { usePhase } from './usePromo'

const plans = [
  { key: 'starter', name: 'Starter', desc: 'Para começar: CRM, funis, workflows, agenda e conversas.' },
  { key: 'unlimited', name: 'Unlimited', desc: 'Para agência: subcontas ilimitadas, whitelabel e acesso à API.' },
  { key: 'founder', name: 'Founder', desc: 'O plano mais completo: modo SaaS e as ferramentas novas que só ele tem.' },
] as const

// Os três planos com os preços do config. `decor` é um enfeite desenhado em cada cartão.
export function PlanCards({ promo, decor }: { promo: Promo; decor?: ReactNode }) {
  const phase = usePhase(promo)

  return (
    <>
      <div className="grid md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan, i) => {
          const price = promo.prices[plan.key]
          const hot = plan.key === 'founder'
          return (
            <Reveal key={plan.key} delay={i * 100} className="h-full">
              <div className={`card relative h-full p-6 md:p-8 flex flex-col gap-4 ${hot ? 'promo-plan--hot' : ''}`}>
                {decor}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="h3">{plan.name}</h3>
                  <span className={hot ? 'tag tag--solid' : 'tag tag--pill'}>{price.off}</span>
                </div>
                <div>
                  <p className="text-dim text-sm line-through">de {price.full}/mês</p>
                  <p className="display text-3xl xl:text-5xl text-accent mt-1">
                    {price.price}
                    <span className="text-base text-muted font-normal">/mês</span>
                  </p>
                  <p className="text-muted text-xs mt-2">
                    {phase === 'before' ? `a partir de ${promo.dates.from}, ` : ''}
                    {promo.months} · economia de {price.save}
                  </p>
                  {price.annual && (
                    <p className="text-muted text-xs mt-1">
                      Anual: {price.annual.price} (em vez de {price.annual.compare})
                    </p>
                  )}
                </div>
                <p className="text-muted text-sm font-light leading-relaxed flex-1">
                  {plan.desc}
                  {hot && ` Um cliente a ${promo.founderSaas.clientPrice}/mês no modo SaaS já cobre os ${promo.founderSaas.difference} a mais que o Unlimited.`}
                </p>
                <Button size="lg" block variant={hot ? 'primary' : 'ghost'} href={signupLink(promo)}>
                  Começar no {plan.name}
                </Button>
              </div>
            </Reveal>
          )
        })}
      </div>
      <p className="text-dim text-xs text-center max-w-[70ch] mx-auto mt-8">
        A HighLevel cobra em dólar. Depois do período promocional, segue o valor normal do plano. Uso (SMS, ligações, e-mail e
        IA paga) é cobrado à parte.
      </p>
    </>
  )
}
