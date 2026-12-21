// Arte da End of the Year no pop-up e na seção da home: relógio quase na virada de 2026.
const TICKS = Array.from({ length: 12 }, (_, i) => i * 30)

export function Art() {
  return (
    <svg className="promo-art-logo" viewBox="0 0 96 96" role="img" aria-label="Relógio quase na virada de 2026">
      <circle cx="48" cy="48" r="46.5" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <circle cx="48" cy="48" r="39" fill="none" stroke="var(--accent)" strokeOpacity="0.4" strokeDasharray="2 5" />
      {TICKS.map((angle) => (
        <line
          key={angle}
          x1="48"
          y1="6"
          x2="48"
          y2={angle % 90 ? 10 : 13}
          stroke={angle ? 'var(--muted)' : 'var(--accent)'}
          strokeWidth={angle % 90 ? 1.2 : 2.4}
          strokeLinecap="round"
          transform={`rotate(${angle} 48 48)`}
        />
      ))}
      {/* ponteiros em 23:55 */}
      <line x1="48" y1="48" x2="48" y2="26" stroke="var(--text)" strokeWidth="3.4" strokeLinecap="round" transform="rotate(-3 48 48)" />
      <line x1="48" y1="48" x2="48" y2="17" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" transform="rotate(-30 48 48)" />
      <circle cx="48" cy="48" r="3.4" fill="var(--accent)" />
      <text x="48" y="72" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-display)" fontWeight="800" fontSize="16">
        2026
      </text>
    </svg>
  )
}
