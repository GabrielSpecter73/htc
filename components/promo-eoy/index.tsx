// End of the Year (28 a 31/12): header, seção de preço e arte do pop-up.
// Tema "fecha o ano": relógio chegando à meia-noite, folhas de calendário.
import { ExternalLink, Hourglass } from 'lucide-react';
import { agora, PRECO_DE_TABELA, type Promo } from '../../promos';
import { BlurText } from '../../fx/BlurText';
import { Button } from '../Button';
import { PromoCountdown } from '../PromoHero';
import { Reveal } from '../Reveal';
import { Virada } from './virada';
import { PoeiraCanvas } from './poeira-canvas';
import { useDepoisDoLoad } from '../promo-newyear/art';
import { Rings } from '../Rings';
import '../../styles/promo-eoy.css';

type Props = { promo: Promo; onOpenGHLModal: () => void };

const DIA = 86400000;
const VIRADA = Date.parse('2027-01-01T00:00:00-03:00');

const urgencia = () => (VIRADA - agora() <= DIA ? 'Últimas horas de 2026' : 'Últimos dias de 2026');

// data de hoje em Brasília
const hoje = () => {
  const d = new Date(agora() - 3 * 3600000);
  return { ano: d.getUTCFullYear(), mes: d.getUTCMonth(), dia: d.getUTCDate() };
};

export function Hero({ promo, onOpenGHLModal }: Props) {
  const vivo = useDepoisDoLoad();
  return (
    <section className={`eoy ${vivo ? '' : 'eoy-espera'} relative overflow-hidden min-h-screen flex flex-col justify-center pt-28 pb-16`}>
      <div className="absolute inset-0 pointer-events-none hero-fade-bottom" aria-hidden="true">
        <div className="dot-grid hero-grid" />
        <Rings className="left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 !w-[min(760px,130vw)] [&>i]:hidden" />
        <div className="eoy-glow" />
        <PoeiraCanvas active={vivo} />
      </div>

      <div className="wrap relative !max-w-6xl">
        <div className="flex flex-col items-center text-center">
            <div className="hero-pop flex items-center gap-6 md:gap-8">
              <img src="/img/logo-htc.webp" alt="Logo HTC" width={112} height={112} className="logo hero-logo" />
              <div className="h-12 w-px bg-line-strong rotate-[20deg]" />
              <span className="relative flex-none">
                <img src="/img/logo-ghl.webp" alt="Logo GHL" width={112} height={112} className="logo hero-logo block" />
              </span>
            </div>

            <span className="hero-pop tag tag--pill mt-7 justify-center text-center !tracking-[0.14em] sm:!tracking-[0.24em]">
              {promo.nome} · {promo.datas}
            </span>

            <BlurText
              as="h1"
              immediate
              delay={0.2}
              className="display hero-title mt-5 !text-[clamp(2.3rem,4.6vw,4rem)]"
              parts={[{ text: promo.titulo[0] }, { text: promo.titulo[1], hl: true }]}
            />

            <div className="eoy-virada-slot">
              <Virada />
            </div>

            <p className="hero-rise [animation-delay:0.6s] mt-5 max-w-xl text-base md:text-lg font-light leading-relaxed text-muted">
              {promo.chamada}
            </p>

            <div className="eoy-count hero-rise [animation-delay:0.75s] mt-6">
              <PromoCountdown promo={promo} />
            </div>

            <div className="hero-rise [animation-delay:0.9s] mt-7 flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
              <Button size="lg" href="#promo-precos" className="btn--xl w-full sm:w-auto !whitespace-normal sm:!whitespace-nowrap !px-4 sm:!px-6 !tracking-normal text-center">
                {promo.cta}
              </Button>
              <Button size="lg" variant="ghost" onClick={onOpenGHLModal} className="btn--xl w-full sm:w-auto lg:!px-6 flex-none">
                Já tenho o GHL
              </Button>
            </div>
        </div>
      </div>
    </section>
  );
}

// Só nome e descrição: todos os preços vêm de promos.ts.
const planos = [
  { id: 'starter', nome: 'Starter', desc: 'Para começar: CRM, funis, workflows, agenda e conversas, com até 3 subcontas.' },
  { id: 'unlimited', nome: 'Unlimited', desc: 'Para agência: subcontas ilimitadas, whitelabel e acesso à API.' },
  { id: 'founder', nome: 'Founder', desc: 'O plano mais completo: modo SaaS e as ferramentas novas que só ele tem.' }
] as const;

// Os quatro dias da promoção: o que passou apaga, o de hoje acende, o 31 é o último.
function Folhinhas() {
  const { ano, mes, dia } = hoje();
  return (
    <ol className="eoy-dias" aria-label="Dias da promoção">
      {[28, 29, 30, 31].map((d) => {
        const passou = ano > 2026 || (mes === 11 && d < dia);
        const eHoje = ano === 2026 && mes === 11 && d === dia;
        const legenda = passou ? 'passou' : eHoje ? 'hoje' : d === 31 ? 'último' : 'dez';
        return (
          <li key={d} className={`${passou ? 'eoy-dias--passou' : ''} ${eHoje ? 'eoy-dias--hoje' : ''} ${d === 31 ? 'eoy-dias--fim' : ''}`}>
            <strong>{d}</strong>
            <span>{legenda}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function Pricing({ promo, onOpenGHLModal }: Props) {
  const vivo = useDepoisDoLoad();
  return (
    <section id="promo-precos" className={`eoy ${vivo ? '' : 'eoy-espera'} section relative overflow-hidden !pt-12 md:!pt-20`}>
      <div className="promo-section-glow" aria-hidden="true" />
      <div className="wrap relative">
        <div className="text-center mb-12 md:mb-16">
          <span className="eyebrow">
            {promo.nome} · {promo.datas}
          </span>
          <h2 className="display h2">
            Antes de 2026 acabar: <span className="hl">{promo.desconto}</span>
          </h2>
          <p className="lead mx-auto mt-5">
            {promo.desconto} {promo.meses}. Assinando pelo HTC, você ainda leva a comunidade, as calls e os bônus de quem
            faz GoHighLevel todo dia.
          </p>
          <Folhinhas />
          <div className="eoy-count mt-7">
            <PromoCountdown promo={promo} />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {planos.map((plano, i) => {
            const preco = promo.precos[plano.id];
            const destaque = plano.id === 'founder';
            return (
              <Reveal key={plano.id} delay={i * 100} className="h-full">
                <div className={`card eoy-card relative h-full flex flex-col ${destaque ? 'eoy-card--hot' : ''}`}>
                  <span className="eoy-card__argola" aria-hidden="true" />
                  <span className="eoy-card__argola" aria-hidden="true" />
                  <div className="eoy-card__topo">
                    <h3 className="h3">{plano.nome}</h3>
                    <span className="eoy-card__off">{preco.selo}</span>
                  </div>
                  <div className="flex flex-col gap-4 flex-1 p-6 md:p-7">
                    <div className="flex flex-wrap gap-2">
                      <span className="tag tag--pill eoy-urgente">
                        <Hourglass className="eoy-ampulheta w-3.5 h-3.5 flex-none" aria-hidden="true" />
                        Só até 31/12
                      </span>
                      {destaque && <span className="tag tag--solid">O mais completo</span>}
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
                      className={`btn ${destaque ? 'btn--primary' : 'btn--ghost'} btn--lg btn--block`}
                    >
                      <span>Começar no {plano.nome}</span> <ExternalLink className="w-4 h-4 flex-none" />
                    </a>
                  </div>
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
              <span>Quero o desconto</span> <ExternalLink className="w-4 h-4 flex-none" />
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

// Topo do pop-up: o relógio quase virando e a folha do dia 31.
export function PopupArt(_: { promo: Promo }) {
  return (
    <div className="eoy eoy-pop" aria-hidden="true">
      <Virada className="eoy-virada--pop" />
    </div>
  );
}
