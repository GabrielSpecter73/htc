/// <reference types="vite/client" />
// Relógio das promoções. Só em desenvolvimento (npm run dev), `?now=2026-12-20T10:00-03:00` finge a
// data para testar antes, durante e depois. No site publicado vale sempre o relógio de verdade.
const fake =
  import.meta.env.DEV && typeof window !== 'undefined'
    ? Date.parse(new URLSearchParams(window.location.search).get('now') ?? '')
    : NaN
const offset = Number.isNaN(fake) ? 0 : fake - Date.now()

export const now = () => Date.now() + offset
