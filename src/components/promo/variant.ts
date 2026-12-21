/// <reference types="vite/client" />
// Variação do topo para comparar desenhos (só no `npm run dev`): ?v=1 a ?v=4.
// Sem ?v= (e sempre no site publicado) vale a escolhida para a página, passada em `escolhida`.
export function heroVariant(escolhida: 1 | 2 | 3 | 4 = 1): 1 | 2 | 3 | 4 {
  if (!import.meta.env.DEV || typeof window === 'undefined') return escolhida
  const v = Number(new URLSearchParams(window.location.search).get('v'))
  return v === 1 || v === 2 || v === 3 || v === 4 ? v : escolhida
}
