// Pop-up da promoção (padrão do da Black Friday): abre 15s depois de entrar, uma vez por visita.
import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { X } from 'lucide-react';
import type { Promo } from '../promos';
import * as Eoy from './promo-eoy';
import * as NewYear from './promo-newyear';

// `Modal` é o pop-up padrão do site, que mora no App.tsx.
export function PromoPopup({ promo, Modal }: { promo: Promo | null; Modal: ComponentType<any> }) {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  useEffect(() => {
    setAberto(false);
    if (!promo) return;
    const chave = `htc-popup-${promo.id}`;
    const teste = new URLSearchParams(window.location.search).has('promo');
    try {
      if (!teste && sessionStorage.getItem(chave)) return;
    } catch {}
    const t = window.setTimeout(() => {
      setAberto(true);
      try {
        if (!teste) sessionStorage.setItem(chave, '1');
      } catch {}
    }, 15000);
    return () => window.clearTimeout(t);
  }, [promo]);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && fechar();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [aberto]);

  // arte do topo do pop-up; a Holiday não tem
  const Arte = promo?.id === 'eoy' ? Eoy.PopupArt : promo?.id === 'newyear' ? NewYear.PopupArt : null;

  return (
    <Modal open={aberto && promo !== null} onClose={fechar} z="z-[140]" className="max-w-[520px]">
      {promo && (
        <div className="p-7 md:p-9 flex flex-col items-center text-center gap-4 overflow-y-auto overflow-x-hidden">
          <button onClick={fechar} className="modal-close absolute top-4 right-4 z-10" aria-label="Fechar">
            <X className="w-5 h-5" />
          </button>
          {Arte && <Arte promo={promo} />}
          <span className={Arte ? 'tag tag--solid' : 'tag tag--solid mt-8'}>{promo.datas}</span>
          <p className="h3">{promo.nome}</p>
          <p className="display hl text-[clamp(2.6rem,11vw,4rem)]">{promo.desconto}</p>
          <p className="text-muted text-sm md:text-base font-light leading-relaxed max-w-[38ch]">
            Desconto {promo.meses} no GoHighLevel, entrando pelo High Ticket Clube.
          </p>
          <a href="#promo-precos" onClick={fechar} className="btn btn--primary btn--lg btn--block mt-2">
            <span>Ver os preços</span>
          </a>
          <button onClick={fechar} className="text-dim text-xs hover:text-muted transition-colors cursor-pointer">
            Agora não
          </button>
        </div>
      )}
    </Modal>
  );
}
