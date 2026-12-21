// Enfeites de Natal da página Holiday: neve caindo, neve acumulada nos cartões e presentes.
import type { CSSProperties } from 'react'
import './holiday.css'

// número "espalhado" e sempre igual para o mesmo índice (entre 0 e 1), para servidor e navegador baterem
const spread = (i: number, salt: number) => ((i * salt) % 97) / 97

// Neve só em CSS. Some com "reduzir movimento"; no celular caem menos flocos (holiday.css).
export function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {Array.from({ length: 30 }, (_, i) => {
        const duration = 11 + spread(i + 1, 53) * 10
        return (
          <i
            key={i}
            style={
              {
                left: `${(spread(i + 1, 37) * 100).toFixed(2)}%`,
                '--size': `${(2 + spread(i + 1, 71) * 3).toFixed(2)}px`,
                '--drift': `${((spread(i + 1, 29) - 0.5) * 140).toFixed(1)}px`,
                animationDuration: `${duration.toFixed(2)}s`,
                animationDelay: `${(-spread(i + 1, 61) * duration).toFixed(2)}s`,
              } as CSSProperties
            }
          />
        )
      })}
    </div>
  )
}

export function Snowcap() {
  return (
    <svg className="snowcap" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 14C6 4 20 2 40 3c30-4 62 3 96 0s58-3 92 0 62-4 96 0c38-3 68-1 76 11-5 6-13 2-18-1-9-3-19-3-27 0-6 3-8 12-15 12s-6-10-14-12c-14-3-31 3-48 0-12-2-19-2-27 1-7 3-6 9-13 9s-6-8-15-10c-18-3-40 3-60 0-16-2-33-2-43 2-6 3-7 11-13 11s-5-9-13-11c-15-4-33 3-50-1-9-2-18-1-25 2-7 3-15 3-19-2z" />
    </svg>
  )
}

const Gift = ({ x, y, w, h, tone }: { x: number; y: number; w: number; h: number; tone: 'dark' | 'accent' }) => (
  <g className={`gift gift--${tone}`} transform={`translate(${x} ${y})`}>
    <rect className="gift__box" x="3" y="12" width={w - 6} height={h - 12} rx="3" />
    <rect className="gift__lid" x="0" y="7" width={w} height="10" rx="3" />
    <rect className="gift__ribbon" x={w / 2 - 4} y="7" width="8" height={h - 7} />
    <path className="gift__bow" d={`M${w / 2} 7c-4-9-17-9-14-1 2 4 9 2 14 1zm0 0c4-9 17-9 14-1-2 4-9 2-14 1z`} />
  </g>
)

export function Gifts({ className = '' }: { className?: string }) {
  return (
    <svg className={`gifts ${className}`} viewBox="0 0 150 76" aria-hidden="true">
      <Gift x={4} y={18} w={52} h={58} tone="accent" />
      <Gift x={60} y={36} w={40} h={40} tone="dark" />
      <Gift x={104} y={26} w={42} h={50} tone="dark" />
    </svg>
  )
}

// Varal de luzes pendurado no alto do topo: fio escuro e lâmpadas amarelas que piscam devagar.
const BULBS = Array.from({ length: 22 }, (_, i) => {
  const x = 35 + i * 69
  // o fio são duas curvas de 760 de largura; a lâmpada fica pendurada no ponto do fio
  const t = (x % 760) / 760
  const y = 18 + 184 * t * (1 - t)
  return { i, x, y }
})

export function Garland() {
  return (
    <svg className="garland" viewBox="0 0 1520 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path className="garland__wire" d="M0 18 Q380 110 760 18 Q1140 110 1520 18" />
      {BULBS.map((b) => (
        <g key={b.i} transform={`translate(${b.x} ${b.y})`}>
          <rect className="garland__cap" x="-3" y="0" width="6" height="6" rx="1" />
          <ellipse
            className="garland__bulb"
            cx="0"
            cy="14"
            rx="5.5"
            ry="9"
            style={{ animationDelay: `${(-((b.i * 37) % 23) / 10).toFixed(1)}s` }}
          />
        </g>
      ))}
    </svg>
  )
}
