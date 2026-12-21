// Seção da home sobre a promoção vigente. Só monta no navegador: antes de 21/12 e depois de 04/01
// não existe nada na página (salvo ?promo=).
import { Button } from '../../../components/Button'
import { Reveal } from '../../../components/Reveal'
import { upgradeLink } from '../../promos'
import { promoArt } from './art'
import { Countdown } from './Countdown'
import { EndedNotice } from './EndedNotice'
import { useHomePromo } from './usePromo'

export function PromoHomeSection() {
  const current = useHomePromo()
  if (!current) return null
  const { promo, phase } = current
  const Art = promoArt[promo.id]
  const plans = [
    { name: 'Starter', price: promo.prices.starter },
    { name: 'Unlimited', price: promo.prices.unlimited },
    { name: 'Founder', price: promo.prices.founder },
  ]

  return (
    <section id="promocao" className="section relative overflow-hidden">
      <div className="promo-section-glow" aria-hidden="true" />
      <div className="wrap relative !max-w-4xl text-center flex flex-col items-center gap-6">
        <Art />
        <span className="eyebrow !mb-0">
          {promo.name} · {promo.dates.range}
        </span>
        {phase === 'ended' ? (
          <EndedNotice promo={promo} />
        ) : (
          <>
            <h2 className="display h2">
              {promo.hero.title[0]} <span className="hl">{promo.hero.title[1]}</span>
            </h2>
            <p className="lead">{promo.hero.subtitle}</p>
            <Countdown promo={promo} />
            <Reveal className="w-full">
              <ul className="grid grid-cols-3 gap-2 md:gap-4">
                {plans.map((p) => (
                  <li key={p.name} className="card px-2 py-4 md:p-5 min-w-0">
                    <p className="tag !tracking-[0.1em] md:!tracking-[0.2em]">{p.name}</p>
                    <p className="display text-lg md:text-3xl mt-2">{p.price.price}</p>
                    <p className="text-dim text-[0.7rem] md:text-xs">por mês · {p.price.off}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button size="lg" href={promo.path}>
                Ver a oferta
              </Button>
              <Button size="lg" variant="ghost" href={upgradeLink(promo)}>
                Já tenho GHL: ver upgrade
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
