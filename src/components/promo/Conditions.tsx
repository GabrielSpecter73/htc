import { CheckCircle2 } from 'lucide-react'
import { Button } from '../../../components/Button'
import { Reveal } from '../../../components/Reveal'
import { signupLink, upgradeLink, type Promo } from '../../promos'

const Points = ({ items }: { items: string[] }) => (
  <ul className="space-y-3 flex-1">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 text-sm md:text-base font-light text-muted">
        <CheckCircle2 className="w-5 h-5 flex-none text-accent mt-0.5" />
        {item}
      </li>
    ))}
  </ul>
)

// Condições para conta nova, para quem já usa o GHL e a oferta de Unlimited para Founder.
export function Conditions({ promo }: { promo: Promo }) {
  return (
    <div className="grid md:grid-cols-2 gap-6 items-stretch">
      <Reveal className="h-full">
        <div className="card h-full p-6 md:p-8 flex flex-col gap-6">
          <span className="tag">Conta nova</span>
          <h3 className="h3">
            Vai assinar o <span className="hl">GoHighLevel agora?</span>
          </h3>
          <Points items={promo.newUserPoints} />
          <Button size="lg" block href={signupLink(promo)}>
            {promo.cta}
          </Button>
        </div>
      </Reveal>
      <Reveal delay={120} className="h-full">
        <div className="card h-full p-6 md:p-8 flex flex-col gap-6">
          <span className="tag">Já tenho o GHL</span>
          <h3 className="h3">
            <span className="hl">{promo.upgradeBig.value}</span> {promo.upgradeBig.note}
          </h3>
          <Points items={promo.upgradePoints} />
          <Button size="lg" block variant="ghost" href={upgradeLink(promo)}>
            Ver meu upgrade
          </Button>
        </div>
      </Reveal>
      <Reveal className="md:col-span-2">
        <div className="card p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <div>
            <h3 className="h3 mb-3">
              {promo.founderOffer.title[0]} <span className="hl">{promo.founderOffer.title[1]}</span>
            </h3>
            <p className="text-muted text-sm md:text-base font-light leading-relaxed max-w-[60ch]">{promo.founderOffer.subtitle}</p>
          </div>
          <div className="flex-none flex flex-col items-start md:items-end gap-3">
            {promo.founderOffer.payValue && (
              <p className="display text-3xl text-accent">
                {promo.founderOffer.payValue} <span className="text-base text-muted font-normal">{promo.founderOffer.payNote}</span>
              </p>
            )}
            <Button variant="ghost" href={upgradeLink(promo)}>
              Quero o Founder
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
