// Texto gigante ao fundo do topo (data ou ano). `solid` preenche em degradê; sem ele, só o contorno.
export function BigMark({ text, solid = false }: { text: string; solid?: boolean }) {
  return (
    <span className={`promo-bigmark ${solid ? 'promo-bigmark--solid' : ''}`} aria-hidden="true">
      {text}
    </span>
  )
}
