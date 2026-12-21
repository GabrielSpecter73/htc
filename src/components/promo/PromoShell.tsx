// Moldura das páginas de promoção: barra do topo, fundo, rodapé, título da aba e o amarelo da campanha.
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { MotionConfig } from 'motion/react'
import { Button } from '../../../components/Button'
import { Brand, Footer, SIGNUP_URL } from '../../../components/site'
import { ScrollProgress } from '../../../fx/ScrollProgress'
import type { Promo } from '../../promos'
import { usePhase } from './usePromo'

const links = [
  { href: '#oferta', label: 'A oferta' },
  { href: '#arsenal', label: 'O que você ganha' },
  { href: '#faq', label: 'Dúvidas' },
]

function PromoNavbar({ promo }: { promo: Promo }) {
  const ended = usePhase(promo) === 'ended'
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__pill">
        <a href="/" aria-label="Início do High Ticket Clube">
          <Brand />
        </a>
        {!ended && (
          <div className="hidden md:flex items-center">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="nav__link">
                {link.label}
              </a>
            ))}
          </div>
        )}
        {ended ? (
          <Button href={SIGNUP_URL} className="flex-none">30 dias grátis</Button>
        ) : (
          <Button href="#oferta" className="flex-none">Ver a oferta</Button>
        )}
      </div>
    </nav>
  )
}

export function PromoShell({ promo, children }: { promo: Promo; children: ReactNode }) {
  // encerrada: o título da aba deixa de citar o desconto
  const ended = usePhase(promo) === 'ended'
  useEffect(() => {
    document.title = ended ? `${promo.name} | High Ticket Clube` : promo.seo.title
  }, [promo, ended])

  return (
    <MotionConfig reducedMotion="user">
      <div className={`promo-page promo-page--${promo.id} relative min-h-screen w-full bg-bg`} style={{ overflowX: 'clip' }}>
        <ScrollProgress />
        <div className="grain" aria-hidden="true" />
        <PromoNavbar promo={promo} />
        <main>{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
