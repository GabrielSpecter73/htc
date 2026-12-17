// Poeira dourada subindo devagar pelas laterais do topo do End of the Year (os últimos grãos do ano).
// <canvas> transparente: só desenha pontos de luz com brilho, longe do texto central.
// Começa depois do load, pausa fora da tela e com a aba escondida; não anima com reduced-motion.
import { useEffect, useRef } from 'react';

type Grao = { x: number; y: number; vy: number; fase: number; onda: number; r: number; vida: number; total: number; luz: number };

const entre = (a: number, b: number) => a + Math.random() * (b - a);

// brilho redondo pré-desenhado (um drawImage por grão sai bem mais barato que gradiente por quadro)
function criaBrilho() {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  if (!g) return c;
  const rad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  rad.addColorStop(0, 'rgba(255, 246, 214, 1)');
  rad.addColorStop(0.22, 'rgba(251, 220, 110, 0.9)');
  rad.addColorStop(0.5, 'rgba(248, 195, 19, 0.28)');
  rad.addColorStop(1, 'rgba(248, 195, 19, 0)');
  g.fillStyle = rad;
  g.fillRect(0, 0, 32, 32);
  return c;
}

export function PoeiraCanvas({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host || !active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const brilho = criaBrilho();
    let w = 0;
    let h = 0;
    let celular = false;
    let raf = 0;
    let ultimo = 0;
    let naTela = true;
    let graos: Grao[] = [];

    // só nas laterais: no desktop o miolo de 46% fica livre; no celular, faixas finas nas bordas
    const xLateral = () => {
      const esquerda = Math.random() < 0.5;
      const [a, b] = celular ? [0.01, 0.15] : [0.03, 0.27];
      return (esquerda ? entre(a, b) : 1 - entre(a, b)) * w;
    };

    const novo = (espalhado: boolean): Grao => {
      const total = entre(420, 760);
      return {
        x: xLateral(),
        y: espalhado ? entre(0.1, 1) * h : h * entre(0.85, 1.02),
        vy: -entre(0.18, 0.5) * (celular ? 0.8 : 1),
        fase: Math.random() * Math.PI * 2,
        onda: entre(0.004, 0.012),
        r: entre(celular ? 4 : 5, celular ? 9 : 13),
        vida: espalhado ? entre(0, total) : total,
        total,
        luz: entre(0.45, 1)
      };
    };

    const medir = () => {
      const r = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      celular = w < 700;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const quantos = celular ? 16 : 42;
      graos = Array.from({ length: quantos }, () => novo(true));
    };

    const quadro = (t: number) => {
      raf = 0;
      if (!naTela || document.hidden) return;
      const dt = ultimo ? Math.min(2.5, (t - ultimo) / 16.67) : 1;
      ultimo = t;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < graos.length; i++) {
        const g = graos[i];
        g.vida -= dt;
        g.y += g.vy * dt;
        g.fase += g.onda * dt * 6;
        if (g.vida <= 0 || g.y < -20) {
          graos[i] = novo(false);
          continue;
        }
        // entra e sai devagar, e cintila de leve
        const p = g.vida / g.total;
        const fade = Math.min(1, (1 - p) * 6, p * 4);
        const pisca = 0.75 + 0.25 * Math.sin(g.fase * 3.1);
        ctx.globalAlpha = Math.max(0, fade * pisca * g.luz);
        const x = g.x + Math.sin(g.fase) * 10;
        ctx.drawImage(brilho, x - g.r, g.y - g.r, g.r * 2, g.r * 2);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(quadro);
    };

    const liga = () => {
      if (!raf && naTela && !document.hidden) {
        ultimo = 0;
        raf = requestAnimationFrame(quadro);
      }
    };
    const desliga = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => {
      naTela = e.isIntersecting;
      if (naTela) liga();
      else desliga();
    });
    io.observe(host);
    const aba = () => (document.hidden ? desliga() : liga());
    document.addEventListener('visibilitychange', aba);
    liga();

    return () => {
      desliga();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', aba);
    };
  }, [active]);

  return <canvas ref={ref} aria-hidden="true" className="eoy-poeira" />;
}
