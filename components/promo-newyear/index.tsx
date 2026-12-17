// New Year (01 a 04/01): header, seção de preço e arte do pop-up.
// Tema "comece 2027": o ano acende, taças brindando no logo, fogos dourados nas laterais e champanhe.
import { ExternalLink } from 'lucide-react';
import { PRECO_DE_TABELA, type Promo } from '../../promos';
import { BlurText } from '../../fx/BlurText';
import { PromoCountdown } from '../PromoHero';
import { Button } from '../Button';
import { Reveal } from '../Reveal';
import { Ano2027, Brilho, TacasFoto, useDepoisDoLoad } from './art';
import { FogosCanvas } from './fogos-canvas';
import { Rings } from '../Rings';
import '../../styles/promo-newyear.css';

type Props = { promo: Promo; onOpenGHLModal: () => void };

const planos = [
  { id: 'starter', nome: 'Starter', desc: 'Para começar: CRM, funis, workflows, agenda e conversas, com até 3 subcontas.' },
  { id: 'unlimited', nome: 'Unlimited', desc: 'Para agência: subcontas ilimitadas, whitelabel e acesso à API.' },
  { id: 'founder', nome: 'Founder', desc: 'O plano mais completo: modo SaaS e as ferramentas novas que só ele tem.' }
] as const;

export function Hero({ promo, onOpenGHLModal }: Props) {
  const vivo = useDepoisDoLoad();

  return (
    <section className={`ny ny-hero ${vivo ? 'ny-vivo' : ''} relative overflow-hidden min-h-screen flex flex-col justify-center text-center pt-28 pb-16`}>
      <div className="absolute inset-0 pointer-events-none hero-fade-bottom" aria-hidden="true">
        <div className="dot-grid hero-grid" />
        <div className="ny-luz" />
        <Rings className="left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 !w-[min(760px,130vw)] [&>i]:hidden" />
        <FogosCanvas active={vivo} />
      </div>

      <div className="wrap relative !max-w-6xl w-full flex flex-col items-center">
        <div className="ny-topo relative w-full flex justify-center">
          {/* no celular e em telas médias não há faixa lateral: os fogos ficam ao lado dos logos */}
          <div className="hero-pop flex items-center gap-6 md:gap-9">
            <img src="/img/logo-htc.webp" alt="Logo HTC" width={112} height={112} className="logo hero-logo" />
            <div className="h-12 w-px bg-line-strong rotate-[20deg]" />
            <span className="relative flex-none">
              <img src="/img/logo-ghl.webp" alt="Logo GHL" width={112} height={112} className="logo hero-logo block" />
              <TacasFoto className="ny-tacas-foto--logo" prioridade />
            </span>
          </div>
        </div>

        <span className="hero-pop tag tag--pill mt-6 justify-center text-center !tracking-[0.1em] sm:!tracking-[0.24em]">
          {promo.nome} · {promo.datas}
        </span>

        <span className="eyebrow hero-rise [animation-delay:0.15s] mt-5 !mb-1">Comece o ano</span>
        <Ano2027 className="ny-ano--hero" />

        <BlurText
          as="h1"
          immediate
          delay={0.2}
          className="display hero-title ny-titulo"
          parts={[{ text: promo.titulo[0] }, { text: promo.titulo[1], hl: true }]}
        />

        <p className="hero-rise [animation-delay:0.6s] mt-3 max-w-xl text-base md:text-lg font-light leading-relaxed text-muted">
          {promo.chamada}
        </p>

        <div className="hero-rise [animation-delay:0.75s] mt-5">
          <PromoCountdown promo={promo} />
        </div>

        <div className="hero-rise [animation-delay:0.9s] mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full">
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

export function Pricing({ promo, onOpenGHLModal }: Props) {
  const vivo = useDepoisDoLoad();

  return (
    <section id="promo-precos" className={`ny ny-preco ${vivo ? 'ny-vivo' : ''} section relative overflow-hidden !pt-12 md:!pt-20`}>
      <div className="ny-preco__luz" aria-hidden="true" />
      <div className="wrap relative">
        <div className="relative text-center mb-12 md:mb-16">
          <TacasFoto className="ny-tacas-foto--titulo" />
          <span className="eyebrow">
            {promo.nome} · {promo.datas}
          </span>
          <h2 className="display h2">
            O HighLevel com <span className="hl">{promo.desconto}</span>
          </h2>
          <p className="lead mx-auto mt-5">
            {promo.desconto} {promo.meses}. Assinando pelo HTC, você ainda leva a comunidade, as calls e os bônus de quem
            faz GoHighLevel todo dia.
          </p>
          <div className="mt-8">
            <PromoCountdown promo={promo} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-6 items-stretch">
          {planos.map((plano, i) => {
            const preco = promo.precos[plano.id];
            const destaque = plano.id === 'founder';
            return (
              <Reveal key={plano.id} delay={i * 100} className="h-full">
                <div className={`card ny-card ${destaque ? 'ny-card--topo' : ''} relative h-full p-6 pt-9 md:p-7 md:pt-10 xl:p-8 xl:pt-10 flex flex-col gap-4`}>
                  <span className="ny-fio" aria-hidden="true" />
                  <span className="ny-selo">
                    <Brilho /> Comece 2027 <Brilho />
                  </span>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="h3">{plano.nome}</h3>
                    <span className="tag tag--pill">{preco.selo}</span>
                  </div>
                  <div>
                    <p className="text-dim text-sm line-through">de {PRECO_DE_TABELA[plano.id]}/mês</p>
                    <p className="display text-3xl xl:text-5xl text-accent leading-none mt-1">
                      {preco.por}
                      <span className="text-base text-muted font-normal">/mês</span>
                    </p>
                    <p className="text-muted text-xs mt-2">
                      {promo.meses} · economia de {preco.economia}
                    </p>
                  </div>
                  <p className="text-muted text-sm font-light leading-relaxed flex-1">{plano.desc}</p>
                  <a
                    href={promo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${destaque ? 'btn--primary' : 'btn--ghost'} btn--lg btn--block !whitespace-normal !px-3 text-center`}
                  >
                    <span>Começar no {plano.nome}</span> <ExternalLink className="w-4 h-4 flex-none" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 md:mt-12 flex flex-col items-center gap-6 text-center">
          <div className="flex flex-wrap justify-center gap-3">
            {promo.condicoes.map((c) => (
              <span key={c} className="tag tag--pill !tracking-[0.12em] justify-center">
                {c}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a href={promo.link} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
              <span>Começar 2027</span> <ExternalLink className="w-4 h-4 flex-none" />
            </a>
            <button type="button" onClick={onOpenGHLModal} className="btn btn--ghost btn--lg !whitespace-normal">
              <span>Já tenho GHL: ver meu upgrade</span>
            </button>
          </div>
          <p className="text-dim text-xs max-w-[60ch]">
            A HighLevel cobra em dólar. Depois do período promocional, segue o valor normal do plano. Uso (SMS, ligações,
            e-mail e IA paga) é cobrado à parte.
          </p>
        </div>
      </div>
    </section>
  );
}

// Arte do topo do pop-up: foto do brinde e o 2027 em ouro (sem fogos desenhados).
export function PopupArt(_: { promo: Promo }) {
  return (
    <div className="ny ny-vivo ny-pop" aria-hidden="true">
      <TacasFoto className="ny-tacas-foto--pop" />
      <Ano2027 className="ny-ano--pop" />
    </div>
  );
}
