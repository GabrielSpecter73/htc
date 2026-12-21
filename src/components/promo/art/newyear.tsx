// Arte da New Year no pop-up e na seção da home: duas taças brindando sob um estouro dourado.
const RAYS = Array.from({ length: 8 }, (_, i) => i * 45)

const Glass = ({ transform }: { transform: string }) => (
  <g transform={transform} stroke="var(--text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-6.6 6h13.2l-1.2 9.6c-.5 3.6-2.8 5.8-5.4 5.8s-4.9-2.2-5.4-5.8z" fill="var(--accent)" stroke="none" />
    <path d="M-7.5 -4h15l-2.1 19.6c-.5 3.6-2.8 5.8-5.4 5.8s-4.9-2.2-5.4-5.8z" fill="none" />
    <path d="M0 21.4v14.6M-6.5 36h13" fill="none" />
  </g>
)

export function Art() {
  return (
    <svg className="promo-art-logo" viewBox="0 0 96 96" role="img" aria-label="Taças brindando ao ano novo">
      <circle cx="48" cy="48" r="46.5" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <g transform="translate(48 25)" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round">
        {RAYS.map((angle) => (
          <line key={angle} x1="0" y1="-6" x2="0" y2={angle % 90 ? -10 : -14} transform={`rotate(${angle})`} />
        ))}
        <circle r="2" fill="var(--accent)" stroke="none" />
      </g>
      <Glass transform="translate(35 42) rotate(-13)" />
      <Glass transform="translate(61 42) rotate(13)" />
    </svg>
  )
}
