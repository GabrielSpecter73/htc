// Fase e contagem das promoções. Todos devolvem null no HTML pré-renderizado e na primeira pintura
// do navegador (o servidor não sabe que horas são para quem visita), e o valor real logo depois.
import { useEffect, useState } from 'react'
import { homePromo, nextBoundary, phaseOf, type Phase, type Promo } from '../../promos'
import { now } from '../../promos/clock'

const MIN_DELAY = 250
const MAX_DELAY = 6 * 3600 * 1000 // setTimeout só aceita ~24,8 dias; reconfere a cada 6 horas

// Fase e milissegundos até a próxima virada. O `end` (23:59:59) vale até o segundo acabar.
function read(promo: Promo, time: number) {
  const phase = phaseOf(promo, time)
  const limit = phase === 'before' ? Date.parse(promo.start) : Date.parse(promo.end) + 1000
  return { phase, left: phase === 'ended' ? 0 : Math.max(0, limit - time) }
}

// Atualiza a cada segundo (para a contagem regressiva).
export function usePromoClock(promo: Promo) {
  const [state, setState] = useState<{ phase: Phase; left: number } | null>(null)
  useEffect(() => {
    let id = 0
    const tick = () => {
      const next = read(promo, now())
      setState(next)
      if (next.phase !== 'ended') id = window.setTimeout(tick, Math.max(MIN_DELAY, (next.left % 1000) + 20))
    }
    tick()
    return () => window.clearTimeout(id)
  }, [promo])
  return state
}

// Só a fase: redesenha apenas quando ela vira, e não a cada segundo.
export function usePhase(promo: Promo): Phase | null {
  const [phase, setPhase] = useState<Phase | null>(null)
  useEffect(() => {
    let id = 0
    const check = () => {
      const next = read(promo, now())
      setPhase(next.phase)
      if (next.phase !== 'ended') id = window.setTimeout(check, Math.max(MIN_DELAY, Math.min(next.left + 50, MAX_DELAY)))
    }
    check()
    return () => window.clearTimeout(id)
  }, [promo])
  return phase
}

// Promoção anunciada na home (forçada por ?promo= ou a que está valendo); troca sozinha na virada.
export function useHomePromo(): { promo: Promo; phase: Phase } | null {
  const [state, setState] = useState<{ promo: Promo; phase: Phase } | null>(null)
  useEffect(() => {
    let id = 0
    const check = () => {
      const time = now()
      const promo = homePromo(window.location.search, time)
      const phase = promo && phaseOf(promo, time)
      setState((old) =>
        !promo || !phase ? null : old?.promo === promo && old.phase === phase ? old : { promo, phase },
      )
      const next = nextBoundary(time)
      if (next) id = window.setTimeout(check, Math.max(MIN_DELAY, Math.min(next - time + 50, MAX_DELAY)))
    }
    check()
    return () => window.clearTimeout(id)
  }, [])
  return state
}
