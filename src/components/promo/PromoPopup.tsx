// Pop-up da promoção vigente na home: abre 15s depois que a pessoa entra, uma vez por visita.
// Para testar fora das datas: htclube.com/?promo=holiday (ou eoy, newyear).
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '../../../components/Button'
import { Modal } from '../../../components/site'
import { forcedPromo } from '../../promos'
import { promoArt } from './art'
import { useHomePromo } from './usePromo'

const seenKey = (id: string) => `htc-promo-popup-${id}`

export function PromoPopup() {
  const current = useHomePromo()
  const [open, setOpen] = useState(false)
  // promoção encerrada (forçada por ?promo=) não abre pop-up
  const promo = current && current.phase !== 'ended' ? current.promo : null

  useEffect(() => {
    if (!promo) return
    // com ?promo= (teste) o pop-up sempre abre e não marca nada
    const forced = forcedPromo(window.location.search) !== null
    try {
      if (!forced && sessionStorage.getItem(seenKey(promo.id))) return
    } catch {}
    const id = window.setTimeout(() => {
      setOpen(true)
      // marca já na abertura: recarregar ou abrir a oferta em outra aba não traz o pop-up de volta
      try {
        if (!forced) sessionStorage.setItem(seenKey(promo.id), '1')
      } catch {}
    }, 15000)
    return () => window.clearTimeout(id)
  }, [promo])

  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!promo) return null
  const Art = promoArt[promo.id]

  return (
    <Modal open={open} onClose={close} z="z-[140]" className="max-w-[520px]">
      <div className="relative p-7 md:p-9 flex flex-col items-center text-center gap-4 overflow-y-auto overflow-x-hidden" role="dialog" aria-label={promo.name}>
        <button onClick={close} className="modal-close absolute top-4 right-4 z-10" aria-label="Fechar">
          <X className="w-5 h-5" />
        </button>
        <div className="pt-6">
          <Art />
        </div>
        <span className="tag tag--solid">{promo.dates.range}</span>
        <p className="h3">{promo.name}</p>
        <p className="display hl text-[clamp(2.6rem,11vw,4rem)] uppercase">{promo.discount}</p>
        <p className="text-muted text-sm md:text-base font-light leading-relaxed max-w-[38ch]">
          Desconto {promo.months}. Assine pelo High Ticket Clube e leve a comunidade, as calls e os bônus.
        </p>
        <Button size="lg" block href={promo.path} onClick={close} className="mt-2">
          Ver a oferta
        </Button>
        <button onClick={close} className="text-dim text-xs hover:text-muted transition-colors cursor-pointer">
          Agora não
        </button>
      </div>
    </Modal>
  )
}
