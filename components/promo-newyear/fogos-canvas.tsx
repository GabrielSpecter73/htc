// Fogos de artifício em <canvas> para o topo do New Year: foguete subindo com rastro, explosão com
// gravidade e atrito do ar, rastro que some aos poucos e cintilação no fim. Só nas laterais (o centro,
// onde fica o texto, fica livre). Pausa fora da tela e com a aba escondida; não anima com reduced-motion.
import { useEffect, useRef } from 'react';

type Faisca = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  vida: number;
  total: number;
  cor: string;
  pisca: boolean;
};

type Foguete = { x: number; y: number; vy: number; alvoY: number; cor: string };

const CORES = ['#fff6dc', '#ffe7a8', '#f8d878', '#f8c313', '#f8c313'];
const AMBAR = '#f8c313';

const sorteia = <T,>(lista: readonly T[]) => lista[(Math.random() * lista.length) | 0];
const entre = (a: number, b: number) => a + Math.random() * (b - a);

export function FogosCanvas({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host || !active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let celular = false;
    let raf = 0;
    let ultimo = 0;
    let proximo = 0;
    let naTela = true;
    const faiscas: Faisca[] = [];
    const foguetes: Foguete[] = [];
    const clareoes: { x: number; y: number; vida: number }[] = [];

    const medir = () => {
      const r = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      celular = w < 700;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Onde pode explodir: no desktop, as faixas laterais (o miolo de 44% fica livre);
    // no celular, só os cantos de cima, longe dos logos e do texto.
    const ponto = () => {
      const esquerda = Math.random() < 0.5;
      if (celular) {
        return { x: esquerda ? entre(0.04, 0.2) * w : entre(0.8, 0.96) * w, y: entre(150, 200) };
      }
      return { x: esquerda ? entre(0.05, 0.24) * w : entre(0.76, 0.95) * w, y: entre(0.12, 0.4) * h };
    };

    const lanca = () => {
      const { x, y } = ponto();
      // no celular a subida é curta, para o rastro não cruzar os logos e o texto
      const inicioY = celular ? y + 70 : h * 0.82;
      foguetes.push({ x, y: inicioY, vy: -(celular ? 4 : 10), alvoY: y, cor: sorteia(CORES) });
    };

    const explode = (x: number, y: number, cor: string) => {
      const n = celular ? 46 : (90 + Math.random() * 60) | 0;
      const forca = celular ? entre(1.1, 1.45) : entre(2.6, 3.4);
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2 + Math.random() * 0.12;
        // esfera vista de frente: borda mais densa, miolo preenchido (não fica um anel perfeito)
        const u = Math.random();
        const v = forca * Math.sqrt(1 - u * u) * entre(0.92, 1.05);
        const total = entre(55, 95);
        faiscas.push({
          x,
          y,
          vx: Math.cos(ang) * v,
          vy: Math.sin(ang) * v,
          vida: total,
          total,
          cor: Math.random() < 0.12 ? AMBAR : Math.random() < 0.5 ? cor : sorteia(CORES),
          pisca: Math.random() < 0.3
        });
      }
      clareoes.push({ x, y, vida: 14 });
    };

    const quadro = (t: number) => {
      raf = 0;
      if (!naTela || document.hidden) return;
      const dt = ultimo ? Math.min(2.5, (t - ultimo) / 16.67) : 1;
      ultimo = t;

      // limpa tudo a cada quadro (sem resíduo); o rastro de cada faísca sai da velocidade dela
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      // clarão no centro da explosão, some em ~1/4 de segundo
      for (let i = clareoes.length - 1; i >= 0; i--) {
        const c = clareoes[i];
        c.vida -= dt;
        if (c.vida <= 0) {
          clareoes.splice(i, 1);
          continue;
        }
        const r = celular ? 30 : 70;
        const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, r);
        g.addColorStop(0, `rgba(255, 238, 196, ${0.5 * (c.vida / 14)})`);
        g.addColorStop(1, 'rgba(255, 220, 140, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(c.x - r, c.y - r, r * 2, r * 2);
      }

      if (t > proximo) {
        lanca();
        proximo = t + entre(1200, 2000) * (celular ? 1.6 : 1);
      }

      ctx.lineCap = 'round';

      for (let i = foguetes.length - 1; i >= 0; i--) {
        const f = foguetes[i];
        f.vy *= Math.pow(0.985, dt);
        f.y += f.vy * dt;
        const cauda = ctx.createLinearGradient(f.x, f.y + 34, f.x, f.y);
        cauda.addColorStop(0, 'rgba(255, 200, 120, 0)');
        cauda.addColorStop(1, 'rgba(255, 238, 200, 0.85)');
        ctx.strokeStyle = cauda;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(f.x, f.y + 34);
        ctx.lineTo(f.x, f.y);
        ctx.stroke();
        if (f.y <= f.alvoY || f.vy > -1.5) {
          foguetes.splice(i, 1);
          explode(f.x, f.y, f.cor);
        }
      }

      const atrito = Math.pow(0.975, dt);
      const gravidade = (celular ? 0.018 : 0.03) * dt;
      for (let i = faiscas.length - 1; i >= 0; i--) {
        const p = faiscas[i];
        p.vida -= dt;
        if (p.vida <= 0) {
          faiscas.splice(i, 1);
          continue;
        }
        p.vx *= atrito;
        p.vy = p.vy * atrito + gravidade;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const resto = p.vida / p.total;
        let alfa = Math.min(1, resto * 1.6);
        // cintilação no fim da vida
        if (p.pisca && resto < 0.35) alfa *= Math.random() < 0.5 ? 0.15 : 1;
        ctx.globalAlpha = alfa;
        ctx.strokeStyle = p.cor;
        ctx.lineWidth = celular ? 1.5 : 2.1;
        ctx.beginPath();
        // rastro: o trecho percorrido nos últimos quadros (encolhe sozinho quando a faísca perde força)
        const k = celular ? 5 : 6;
        ctx.moveTo(p.x - p.vx * k, p.y - p.vy * k);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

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

  return <canvas ref={ref} aria-hidden="true" className="ny-fireworks" />;
}
