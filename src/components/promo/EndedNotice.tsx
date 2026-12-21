import { SIGNUP_URL } from '../../../components/site'
import { Button } from '../../../components/Button'
import type { Promo } from '../../promos'
import { useHomePromo } from './usePromo'

// Aviso de "oferta encerrada": entra no lugar do preço, da contagem e dos botões da promoção.
export function EndedNotice({ promo, className = '' }: { promo: Promo; className?: string }) {
  const current = useHomePromo()
  const next = current && current.promo.id !== promo.id && current.phase === 'live' ? current.promo : null

  return (
    <div className={`card promo-ended ${className}`} role="status">
      <span className="tag tag--pill">Oferta encerrada</span>
      <p className="h3">
        A {promo.name} <span className="hl">já terminou.</span>
      </p>
      <p className="text-muted text-sm md:text-base font-light leading-relaxed">
        Ela valeu de {promo.dates.range}. Você ainda pode entrar no High Ticket Clube com 30 dias grátis de GoHighLevel.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {next && (
          <Button size="lg" href={next.path}>
            Ver a oferta de agora
          </Button>
        )}
        <Button size="lg" variant={next ? 'ghost' : 'primary'} href={SIGNUP_URL}>
          Garantir 30 dias grátis
        </Button>
      </div>
    </div>
  )
}
