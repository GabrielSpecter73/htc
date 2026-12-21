import type { Promo } from '../../promos'
import { usePromoClock } from './usePromo'

const UNITS = ['Dias', 'Horas', 'Min', 'Seg']
const LABEL = { before: 'A oferta começa em', live: 'A oferta termina em' }

// Contagem regressiva que troca o texto sozinha: antes, durante e depois da promoção.
export function Countdown({ promo, className = '' }: { promo: Promo; className?: string }) {
  const state = usePromoClock(promo)

  if (state?.phase === 'ended') {
    return (
      <div className={`promo-countdown ${className}`}>
        <span className="tag">Oferta encerrada</span>
      </div>
    )
  }

  const s = state ? Math.floor(state.left / 1000) : null
  const values = s === null ? [null, null, null, null] : [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]

  return (
    <div className={`promo-countdown ${className}`} role="timer" aria-live="off">
      <span className="tag">{state ? LABEL[state.phase as 'before' | 'live'] : promo.dates.range}</span>
      <div className="promo-countdown__units">
        {values.map((value, i) => (
          <div key={UNITS[i]} className="promo-countdown__unit">
            <b>{value === null ? '--' : String(value).padStart(2, '0')}</b>
            <small>{UNITS[i]}</small>
          </div>
        ))}
      </div>
    </div>
  )
}
