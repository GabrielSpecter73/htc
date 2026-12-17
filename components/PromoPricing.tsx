// Seção de preço da promoção, logo abaixo do topo (mesmo esquema da seção da Black Friday, e9cca89).
import { ExternalLink } from 'lucide-react';
import { PRECO_DE_TABELA, type Promo } from '../promos';
import { PromoCountdown } from './PromoHero';
import { Reveal } from './Reveal';
import * as Eoy from './promo-eoy';
import * as NewYear from './promo-newyear';

// Só nome e descrição: todos os preços vêm de promos.ts.
const planos = [
  { id: 'starter', nome: 'Starter', desc: 'Para começar: CRM, funis, workflows, agenda e conversas, com até 3 subcontas.' },
  { id: 'unlimited', nome: 'Unlimited', desc: 'Para agência: subcontas ilimitadas, whitelabel e acesso à API.' },
  { id: 'founder', nome: 'Founder', desc: 'O plano mais completo: modo SaaS e as ferramentas novas que só ele tem.' }
] as const;

export function PromoPricing({ promo, onOpenGHLModal }: { promo: Promo; onOpenGHLModal: () => void }) {
  if (promo.id === 'eoy') return <Eoy.Pricing promo={promo} onOpenGHLModal={onOpenGHLModal} />;
  if (promo.id === 'newyear') return <NewYear.Pricing promo={promo} onOpenGHLModal={onOpenGHLModal} />;

  return (
    <section id="promo-precos" className="section relative overflow-hidden !pt-12 md:!pt-20">
      <div className="promo-section-glow" aria-hidden="true" />
      <div className="wrap relative">
        <div className="text-center mb-10 md:mb-14">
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

        <div className="grid md:grid-cols-3 gap-5 md:gap-6 items-stretch">
          {planos.map((plano, i) => {
            const preco = promo.precos[plano.id];
            const destaque = plano.id === 'founder';
            return (
              <Reveal key={plano.id} delay={i * 100} className="h-full">
                <div className={`card relative h-full p-6 md:p-8 flex flex-col gap-4 ${destaque ? 'promo-plan--hot' : ''}`}>
                  {destaque && (
                    <span className="tag tag--solid absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">O mais completo</span>
                  )}
                  <div className="flex items-center justify-between">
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
                    className={`btn ${destaque ? 'btn--primary' : 'btn--ghost'} btn--lg btn--block`}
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
