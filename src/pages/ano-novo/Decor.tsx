// Enfeites de Ano Novo (2027): fogos, borbulhas de champanhe, taças e o brilho no alto dos cartões de plano.
// Todas as posições e tempos são determinísticos para SSR e hidratação baterem exatamente.
import type { CSSProperties } from 'react'
import './ano-novo.css'

const spread = (i: number, salt: number) => ((i * salt) % 97) / 97

const HERO_BURSTS = [
  { left: '66%', top: '4%', size: 96, dur: 6.8, delay: -2.7 },
  { left: '95%', top: '16%', size: 148, dur: 7.4, delay: -1.2 },
  { left: '96%', top: '78%', size: 126, dur: 9.2, delay: -5.4 },
  { left: '3%', top: '88%', size: 104, dur: 8.6, delay: -4.1 },
] as const

const FINALE_BURSTS = [
  { left: '93%', top: '16%', size: 128, dur: 7.4, delay: -1.2 },
  { left: '72%', top: '10%', size: 88, dur: 8.2, delay: -3.4 },
  { left: '95%', top: '86%', size: 112, dur: 9.0, delay: -5.1 },
] as const

// v4: fogos grandes espalhados pelo topo inteiro, em volta do título
const WIDE_BURSTS = [
  { left: '14%', top: '22%', size: 190, dur: 7.2, delay: -1.6 },
  { left: '86%', top: '20%', size: 220, dur: 8.4, delay: -4.2 },
  { left: '50%', top: '9%', size: 150, dur: 6.6, delay: -3.1 },
  { left: '9%', top: '74%', size: 160, dur: 9.1, delay: -5.6 },
  { left: '91%', top: '70%', size: 180, dur: 7.8, delay: -2.4 },
  { left: '30%', top: '88%', size: 110, dur: 8.8, delay: -6.3 },
  { left: '72%', top: '90%', size: 120, dur: 7.0, delay: -0.8 },
] as const

const RAYS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 30 * Math.PI) / 180
  const inner = i % 2 === 0 ? 14 : 18
  const outer = i % 2 === 0 ? 44 : 33
  return {
    i,
    x1: (50 + Math.cos(angle) * inner).toFixed(2),
    y1: (50 + Math.sin(angle) * inner).toFixed(2),
    x2: (50 + Math.cos(angle) * outer).toFixed(2),
    y2: (50 + Math.sin(angle) * outer).toFixed(2),
    gold: i % 2 === 0,
  }
})

// Fogos estilizados em SVG + CSS, posicionados fora das áreas de texto.
// Sem movimento no prefers-reduced-motion; menos fogos abaixo de 860px.
export function Fireworks({ variant = 'hero', className = '' }: { variant?: 'hero' | 'finale' | 'wide'; className?: string }) {
  const bursts = variant === 'finale' ? FINALE_BURSTS : variant === 'wide' ? WIDE_BURSTS : HERO_BURSTS
  return (
    <div className={`ny-fireworks ${className}`} aria-hidden="true">
      {bursts.map((b, idx) => (
        <div
          key={idx}
          className="ny-burst"
          style={
            {
              left: b.left,
              top: b.top,
              '--size': `${b.size}px`,
              '--dur': `${b.dur}s`,
              '--delay': `${b.delay}s`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="24" className="ny-burst__ring" strokeWidth="1.2" />
            {RAYS.map((r) => (
              <line
                key={r.i}
                x1={r.x1}
                y1={r.y1}
                x2={r.x2}
                y2={r.y2}
                strokeWidth={r.gold ? 1.8 : 1.2}
                className={r.gold ? 'ny-burst__ray ny-burst__ray--gold' : 'ny-burst__ray'}
              />
            ))}
            <circle cx="50" cy="50" r="3" className="ny-burst__core" />
          </svg>
        </div>
      ))}
    </div>
  )
}

// Borbulhas de champanhe subindo suavemente na faixa lateral direita (longe do texto principal).
// Somem com prefers-reduced-motion; 10 no celular.
export function ChampagneBubbles({ zone = 'hero', className = '' }: { zone?: 'hero' | 'finale' | 'wide'; className?: string }) {
  const minLeft = zone === 'finale' ? 68 : zone === 'wide' ? 2 : 58
  const span = zone === 'finale' ? 28 : zone === 'wide' ? 96 : 38
  const count = zone === 'finale' ? 16 : zone === 'wide' ? 40 : 22
  return (
    <div className={`ny-bubbles ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const dur = 8 + spread(i + 1, 47) * 7
        return (
          <i
            key={i}
            className="ny-bubble"
            style={
              {
                left: `${(minLeft + spread(i + 1, 31) * span).toFixed(2)}%`,
                '--size': `${(2.2 + spread(i + 1, 73) * 3.4).toFixed(2)}px`,
                '--sway': `${((spread(i + 1, 19) - 0.5) * 36).toFixed(1)}px`,
                '--alpha': (0.28 + spread(i + 1, 59) * 0.34).toFixed(2),
                '--dur': `${dur.toFixed(2)}s`,
                '--delay': `${(-spread(i + 1, 67) * dur).toFixed(2)}s`,
              } as CSSProperties
            }
          />
        )
      })}
    </div>
  )
}

// Estrela de 4 pontas minimalista para selos e divisores.
function FourPointStar({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5L14.2 9.8L22.5 12L14.2 14.2L12 22.5L9.8 14.2L1.5 12L9.8 9.8L12 1.5Z" />
    </svg>
  )
}

// Taças de champanhe brindando sob um fogo dourado minimalista.
export function ToastEmblem({ className = '' }: { className?: string }) {
  return (
    <svg className={`ny-toast ${className}`} viewBox="0 0 84 72" fill="none" aria-hidden="true">
      {/* estrela e faíscas do brinde */}
      <path className="ny-toast__spark" d="M42 4l1.5 5.2L48.7 11l-5.2 1.5L42 17.7l-1.5-5.2L35.3 11l5.2-1.8L42 4z" />
      <line className="ny-toast__spark" x1="29" y1="12" x2="25" y2="8" strokeWidth="1.6" />
      <line className="ny-toast__spark" x1="55" y1="12" x2="59" y2="8" strokeWidth="1.6" />
      <circle className="ny-toast__spark" cx="42" cy="23" r="1.4" />
      {/* taça esquerda inclinada */}
      <g transform="rotate(-14 31 46)">
        <path className="ny-toast__fill" d="M23 34h12l-1.6 10.5c-.4 2.5-2.2 4.3-4.4 4.3s-4-1.8-4.4-4.3L23 34z" />
        <path className="ny-toast__glass" d="M21.5 23h15l-2.3 20.5c-.5 3.6-2.5 5.8-5.2 5.8s-4.7-2.2-5.2-5.8L21.5 23z" />
        <line className="ny-toast__glass" x1="29" y1="49.3" x2="29" y2="65" />
        <line className="ny-toast__glass" x1="22.5" y1="65" x2="35.5" y2="65" />
      </g>
      {/* taça direita inclinada */}
      <g transform="rotate(14 53 46)">
        <path className="ny-toast__fill" d="M49 34h12l-1.6 10.5c-.4 2.5-2.2 4.3-4.4 4.3s-4-1.8-4.4-4.3L49 34z" />
        <path className="ny-toast__glass" d="M47.5 23h15l-2.3 20.5c-.5 3.6-2.5 5.8-5.2 5.8s-4.7-2.2-5.2-5.8L47.5 23z" />
        <line className="ny-toast__glass" x1="55" y1="49.3" x2="55" y2="65" />
        <line className="ny-toast__glass" x1="48.5" y1="65" x2="61.5" y2="65" />
      </g>
    </svg>
  )
}

// Brilho champanhe no topo de cada cartão de plano (substitui o Snowcap da Holiday).
export function SparkRibbon() {
  return (
    <div className="ny-spark-ribbon" aria-hidden="true">
      <FourPointStar />
    </div>
  )
}

// Marca d'água arquitetônica 2027 ao fundo do hero.
export function YearBackdrop() {
  return (
    <span className="ny-year-mark" aria-hidden="true">
      2027
    </span>
  )
}

// "2027" gigante ao fundo (v3): o 202 apagado, o 7 mais forte, com um brilho passando devagar.
export function BigYear() {
  return (
    <span className="ny-bigyear" aria-hidden="true">
      <span className="ny-bigyear__base">202</span>
      <span className="ny-bigyear__last">7</span>
    </span>
  )
}
