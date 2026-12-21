// Chapéu de Papai Noel em SVG (64 x 52). A aba fica embaixo e a ponta cai para a direita; para cair
// para a esquerda, espelhe (scaleX(-1)). Cores em --hat, --hat-fold e --snow (promo.css).
export function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg className={`santa-hat ${className}`} viewBox="0 0 64 52" aria-hidden="true">
      <path className="santa-hat__body" d="M9 41C12 24 22 8 36 5c10-2 19 6 22 23l-6 3c-2-8-5-12-10-12 4 7 8 14 8 23z" />
      <path className="santa-hat__fold" d="M42 19c5 0 8 4 10 12l-3 1c-1-6-3-10-7-13z" />
      <rect className="santa-hat__trim" x="4" y="36" width="54" height="13" rx="6.5" />
      <circle className="santa-hat__trim" cx="55" cy="30" r="7" />
    </svg>
  )
}
