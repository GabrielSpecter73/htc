// Topo da home durante as promoções de fim de ano. Aqui fica o da Holiday (neve e chapéu no logo da GHL);
// End of the Year e New Year têm o topo próprio em components/promo-eoy e components/promo-newyear.
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { agora, type Promo } from '../promos';
import { BlurText } from '../fx/BlurText';
import { Button } from './Button';
import { Rings } from './Rings';
import * as Eoy from './promo-eoy';
import * as NewYear from './promo-newyear';

// Contagem até o fim da promoção. Nunca fica negativa.
export function PromoCountdown({ promo }: { promo: Promo }) {
  const [time, setTime] = useState(agora);
  useEffect(() => {
    const t = window.setInterval(() => setTime(agora()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const s = Math.max(0, Math.floor((Date.parse(promo.fim) - time) / 1000));
  const partes = [
    ['Dias', Math.floor(s / 86400)],
    ['Horas', Math.floor(s / 3600) % 24],
    ['Min', Math.floor(s / 60) % 60],
    ['Seg', s % 60]
  ] as const;

  return (
    <div className="flex flex-col items-center gap-3" role="timer" aria-live="off">
      <span className="tag">{time < Date.parse(promo.fim) + 1000 ? 'A oferta termina em' : 'Oferta encerrada'}</span>
      <div className="flex gap-2 md:gap-3">
        {partes.map(([rotulo, valor]) => (
          <div key={rotulo} className="promo-count">
            <span className="promo-count__num">{String(valor).padStart(2, '0')}</span>
            <span className="promo-count__label">{rotulo}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// número "espalhado" e sempre igual para o mesmo índice, entre 0 e 1
const espalha = (i: number, sal: number) => ((i * sal) % 97) / 97;

const Neve = () => (
  <div className="promo-snow">
    {Array.from({ length: 30 }, (_, i) => {
      const duracao = 11 + espalha(i + 1, 53) * 10;
      return (
        <i
          key={i}
          style={
            {
              left: `${(espalha(i + 1, 37) * 100).toFixed(2)}%`,
              '--size': `${(2 + espalha(i + 1, 71) * 3).toFixed(2)}px`,
              '--drift': `${((espalha(i + 1, 29) - 0.5) * 140).toFixed(1)}px`,
              animationDuration: `${duracao.toFixed(2)}s`,
              animationDelay: `${(-espalha(i + 1, 61) * duracao).toFixed(2)}s`
            } as CSSProperties
          }
        />
      );
    })}
  </div>
);

// Chapéu de Papai Noel apoiado no logo da GHL (posição em %, acompanha o tamanho do logo).
const Chapeu = () => (
  <svg className="promo-hat" viewBox="0 0 64 52" aria-hidden="true">
    <path fill="#c4161c" d="M9 41C12 24 22 8 36 5c10-2 19 6 22 23l-6 3c-2-8-5-12-10-12 4 7 8 14 8 23z" />
    <path fill="#8f0f14" d="M42 19c5 0 8 4 10 12l-3 1c-1-6-3-10-7-13z" />
    <rect fill="#f4f4f4" x="4" y="36" width="54" height="13" rx="6.5" />
    <circle fill="#f4f4f4" cx="55" cy="30" r="7" />
  </svg>
);

export function PromoHero({ promo, onOpenGHLModal }: { promo: Promo; onOpenGHLModal: () => void; key?: string }) {
  // End of the Year e New Year têm topo próprio (cada um na sua pasta); daqui para baixo é o da Holiday.
  if (promo.id === 'eoy') return <Eoy.Hero promo={promo} onOpenGHLModal={onOpenGHLModal} />;
  if (promo.id === 'newyear') return <NewYear.Hero promo={promo} onOpenGHLModal={onOpenGHLModal} />;

  return (
    <section className="relative overflow-hidden min-h-screen flex flex-col justify-center text-center pt-28 pb-20">
      <div className="absolute inset-0 pointer-events-none hero-fade-bottom" aria-hidden="true">
        <div className="dot-grid hero-grid" />
        <Rings className="left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 !w-[min(760px,130vw)] [&>i]:hidden" />
        <div className="promo-glow" />
        {promo.id === 'holiday' && <Neve />}
      </div>

      <div className="wrap relative !max-w-6xl flex flex-col items-center">
        <div className="hero-pop flex items-center gap-6 md:gap-9">
          <img src="/img/logo-htc.webp" alt="Logo HTC" width={112} height={112} className="logo hero-logo" />
          <div className="h-12 w-px bg-line-strong rotate-[20deg]" />
          <span className="relative flex-none">
            <img src="/img/logo-ghl.webp" alt="Logo GHL" width={112} height={112} className="logo hero-logo block" />
            {promo.id === 'holiday' && <Chapeu />}
          </span>
        </div>

        <span className="hero-pop tag tag--pill mt-8 justify-center text-center !tracking-[0.14em] sm:!tracking-[0.24em]">
          {promo.nome} · {promo.datas}
        </span>

        <BlurText
          as="h1"
          immediate
          delay={0.2}
          className="display hero-title mt-6 !text-[clamp(2.3rem,5.6vw,4.6rem)]"
          parts={[{ text: promo.titulo[0] }, { text: promo.titulo[1], hl: true }]}
        />

        <p className="hero-rise [animation-delay:0.6s] mt-5 max-w-2xl text-base md:text-xl font-light leading-relaxed text-muted">
          {promo.chamada}
        </p>

        <div className="hero-rise [animation-delay:0.75s] mt-7">
          <PromoCountdown promo={promo} />
        </div>

        <div className="hero-rise [animation-delay:0.9s] mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
          <Button size="lg" href="#promo-precos" className="btn--xl w-full sm:w-auto !whitespace-normal !px-4 sm:!px-9 !tracking-normal sm:!tracking-[0.04em] text-center">
            {promo.cta}
          </Button>
          <Button size="lg" variant="ghost" onClick={onOpenGHLModal} className="btn--xl w-full sm:w-auto">
            Já tenho o GHL
          </Button>
        </div>
      </div>
    </section>
  );
}
