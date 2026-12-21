import { FaqList } from '../../../components/site'
import { Reveal } from '../../../components/Reveal'
import { BlurText } from '../../../fx/BlurText'
import type { Promo } from '../../promos'

// FAQ curto da promoção, com as respostas do config.
export function PromoFaq({ promo }: { promo: Promo }) {
  const questions = [
    { q: 'Até quando vale?', a: promo.faq.validity },
    { q: 'Estou no teste grátis. Posso aproveitar?', a: promo.faq.trial },
    { q: 'E depois do período promocional?', a: promo.faq.after },
    { q: 'Já tenho o GHL. O que eu ganho?', a: promo.faq.customer },
    promo.faq.founder,
  ]
  return (
    <section id="faq" className="section">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
        <div>
          <Reveal>
            <span className="eyebrow">FAQ</span>
          </Reveal>
          <BlurText parts={[{ text: 'Antes de' }, { text: 'decidir.', hl: true }]} className="display h2" />
        </div>
        <FaqList questions={questions} />
      </div>
    </section>
  )
}
