// Arte do New Year, toda em SVG: 2027 aceso, taças brindando, fogos e borbulhas de champanhe.
import { useEffect, useId, useState } from 'react';
import type { CSSProperties } from 'react';

// true depois do load da página: fogos e borbulhas só começam a mexer aí, sem disputar a primeira pintura
export function useDepoisDoLoad() {
  const [vivo, setVivo] = useState(false);
  useEffect(() => {
    let t = 0;
    const ligar = () => {
      t = window.setTimeout(() => setVivo(true), 150);
    };
    if (document.readyState === 'complete') ligar();
    else window.addEventListener('load', ligar, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('load', ligar);
    };
  }, []);
  return vivo;
}

// "2027" em ouro metálico: texto de verdade (Montserrat 800) com gradiente, bisel e um brilho que passa.
export function Ano2027({ className = '' }: { className?: string }) {
  return (
    <div className={`ny-ano ${className}`} role="img" aria-label="2027">
      <span className="ny-ano__sombra" aria-hidden="true">2027</span>
      <span className="ny-ano__ouro" aria-hidden="true">2027</span>
      <span className="ny-ano__shine" aria-hidden="true">2027</span>
    </div>
  );
}

const ESTRELA = 'M0-10C1.3-3.2 3.2-1.3 10 0C3.2 1.3 1.3 3.2 0 10C-1.3 3.2-3.2 1.3-10 0C-3.2-1.3-1.3-3.2 0-10Z';

export const Brilho = ({ className = '' }: { className?: string }) => (
  <svg className={`ny-brilho ${className}`} viewBox="-10 -10 20 20" aria-hidden="true">
    <path d={ESTRELA} />
  </svg>
);

// Uma taça flute, com a base em (0, 0) e a boca em y = -62.
function Taca() {
  return (
    <>
      <path className="ny-taca__haste" d="M0-24V-3M-11 0H11" />
      <path className="ny-taca__vidro" d="M-11-62C-12-40-9-26 0-24C9-26 12-40 11-62Z" />
      <path className="ny-taca__champanhe" d="M-9.6-50C-9.6-36-7-28 0-26.6C7-28 9.6-36 9.6-50Z" />
      <path className="ny-taca__espuma" d="M-9.6-50H9.6" />
      <path className="ny-taca__luz" d="M-6.6-57C-7.4-47-6.4-39-3.6-33" />
    </>
  );
}

// Foto de duas taças brindando (fundo transparente). Substitui o desenho no topo, no preço e no pop-up.
export function TacasFoto({ className = '', prioridade = false }: { className?: string; prioridade?: boolean }) {
  return (
    <img
      src="/img/promo/newyear/tacas.webp"
      alt=""
      aria-hidden="true"
      width={588}
      height={800}
      loading={prioridade ? 'eager' : 'lazy'}
      decoding="async"
      className={`ny-tacas-foto ${className}`}
    />
  );
}

// Duas taças brindando, com a estrela no toque. Vai no canto do logo da GHL e na arte do pop-up.
export function Tacas({ className = '' }: { className?: string }) {
  return (
    <svg className={`ny-tacas ${className}`} viewBox="0 0 96 92" aria-hidden="true">
      <g transform="translate(26 86) rotate(17)">
        <g className="ny-tacas__e">
          <Taca />
        </g>
      </g>
      <g transform="translate(70 86) rotate(-17)">
        <g className="ny-tacas__d">
          <Taca />
        </g>
      </g>
      <g transform="translate(48 17)">
        <g className="ny-tacas__toque">
          <path d={ESTRELA} transform="scale(1.15)" />
        </g>
      </g>
      <g className="ny-tacas__gotas">
        <circle cx="33" cy="9" r="2.6" />
        <circle cx="63" cy="7" r="2" />
        <circle cx="48" cy="2.6" r="1.6" />
      </g>
    </svg>
  );
}

const ponto = (ang: number, r: number) => `${(Math.cos(ang) * r).toFixed(1)} ${(Math.sin(ang) * r).toFixed(1)}`;

// Explosão: três anéis de raios, mais forte na ponta, com um clarão no meio.
function Explosao({ raios = 18 }: { raios?: number }) {
  const passo = (Math.PI * 2) / raios;
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true">
      {Array.from({ length: raios }, (_, i) => {
        const a = i * passo;
        const b = a + passo / 2;
        return (
          // um raio sim, um não, chega menos longe: a explosão fica irregular como a de verdade
          <g key={i} transform={i % 2 ? 'scale(0.84)' : undefined}>
            <path className="ny-fogo__cauda" d={`M${ponto(a, 30)}L${ponto(a, 62)}`} />
            <path className="ny-fogo__raio" d={`M${ponto(a, 60)}L${ponto(a, 82)}`} />
            <circle className="ny-fogo__faisca" cx={Math.cos(a) * 92} cy={Math.sin(a) * 92} r="3.4" />
            <path className="ny-fogo__miolo" d={`M${ponto(b, 24)}L${ponto(b, 44)}`} />
            <circle className="ny-fogo__faisca" cx={Math.cos(b) * 60} cy={Math.sin(b) * 60} r="2.2" />
          </g>
        );
      })}
    </svg>
  );
}

// Um fogo posicionado: x e y em % da faixa lateral, t = diâmetro em relação à largura dela.
export function Fogo({ x, y, t, atraso, claro = false }: { x: number; y: number; t: number; atraso: number; claro?: boolean }) {
  return (
    <span
      className={`ny-fogo ${claro ? 'ny-fogo--claro' : ''}`}
      style={{ left: `${x}%`, top: `${y}%`, width: `${t}%`, '--atraso': `${atraso}s` } as CSSProperties}
    >
      <Explosao raios={claro ? 14 : 18} />
    </span>
  );
}

// número "espalhado" e sempre igual para o mesmo índice, entre 0 e 1
const espalha = (i: number, sal: number) => ((i * sal) % 97) / 97;

export function Borbulhas({ n = 12 }: { n?: number }) {
  return (
    <div className="ny-borbulhas">
      {Array.from({ length: n }, (_, i) => {
        const duracao = 7 + espalha(i + 1, 53) * 7;
        return (
          <i
            key={i}
            style={
              {
                left: `${(6 + espalha(i + 1, 37) * 76).toFixed(1)}%`,
                '--d': `${(3 + espalha(i + 1, 71) * 7).toFixed(1)}px`,
                animationDuration: `${duracao.toFixed(2)}s`,
                animationDelay: `${(-espalha(i + 1, 61) * duracao).toFixed(2)}s`
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
