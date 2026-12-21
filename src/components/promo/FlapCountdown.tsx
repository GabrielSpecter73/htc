// Contagem em placas que viram (split-flap), ref. painel do Stripe BFCM. Usada no topo e na última chamada.
import { useEffect, useState } from 'react'
import type { Promo } from '../../promos'
import { usePromoClock } from './usePromo'
import './flap.css'

// Uma placa: quando o número muda, a metade de cima do número antigo cai e revela o novo.
function Flap({ value }: { value: string }) {
  const [pair, setPair] = useState({ cur: value, prev: value })
  useEffect(() => {
    setPair((p) => (p.cur === value ? p : { cur: value, prev: p.cur }))
  }, [value])
  const flipping = pair.cur !== pair.prev
  // terminada a virada (0,6 s), a placa volta a ser estática
  useEffect(() => {
    if (!flipping) return
    const id = window.setTimeout(() => setPair((p) => ({ cur: p.cur, prev: p.cur })), 650)
    return () => window.clearTimeout(id)
  }, [flipping, pair.cur])

  return (
    <span className="promo-flap">
      <span className="promo-flap__half promo-flap__half--top">
        <span>{pair.cur}</span>
      </span>
      <span className="promo-flap__half promo-flap__half--bottom">
        <span>{flipping ? pair.prev : pair.cur}</span>
      </span>
      {flipping && (
        <>
          <span key={`t${pair.cur}`} className="promo-flap__half promo-flap__half--top promo-flap__fold">
            <span>{pair.prev}</span>
          </span>
          <span key={`b${pair.cur}`} className="promo-flap__half promo-flap__half--bottom promo-flap__unfold">
            <span>{pair.cur}</span>
          </span>
        </>
      )}
    </span>
  )
}

const UNITS = ['Dias', 'Horas', 'Min', 'Seg']
const LABEL = { before: 'A oferta começa em', live: 'A oferta termina em' }

export function FlapCountdown({ promo }: { promo: Promo }) {
  const state = usePromoClock(promo)
  if (state?.phase === 'ended') return null

  const s = state ? Math.floor(state.left / 1000) : null
  const values = s === null ? ['--', '--', '--', '--'] : [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0'))

  return (
    <div className="promo-board" role="timer" aria-live="off">
      <span className="tag">{state ? LABEL[state.phase as 'before' | 'live'] : promo.dates.range}</span>
      <div className="promo-board__row">
        {values.map((v, i) => (
          <div key={UNITS[i]} className="promo-board__group">
            <div className="promo-board__pair">
              <Flap value={v[0]} />
              <Flap value={v[1]} />
            </div>
            <small>{UNITS[i]}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

