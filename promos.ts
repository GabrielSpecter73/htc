/// <reference types="vite/client" />
// Promoções de fim de ano do GoHighLevel: datas, textos, preços, condições e links.
// Na data de cada uma, a home troca o topo e ganha a seção de preço logo abaixo. Fora das três, nada muda.
// Para testar antes: ?promo=holiday | eoy | newyear (e, só no `npm run dev`, ?now=2026-12-29T10:00-03:00).
// Regra da marca: nenhum texto usa travessão.
import { useEffect, useState } from 'react';

type Preco = { por: string; economia: string; selo: string };

export type Promo = {
  id: 'holiday' | 'eoy' | 'newyear';
  nome: string;
  datas: string;
  // horário de Brasília (-03:00, sem horário de verão). Se mudar a primeira ou a última data, mude também no index.html.
  inicio: string;
  fim: string;
  titulo: [string, string]; // a 2ª parte sai em amarelo
  chamada: string;
  cta: string;
  desconto: string;
  meses: string;
  precos: { starter: Preco; unlimited: Preco; founder: Preco };
  condicoes: string[];
  link: string; // link de assinatura (o script do index.html acrescenta os UTMs no clique)
};

// Preço de tabela mensal de cada plano (o riscado nos cartões), igual nas três promoções.
// TODO GABRIEL: confirmar preço de tabela
export const PRECO_DE_TABELA = { starter: 'US$ 97', unlimited: 'US$ 297', founder: 'US$ 497' };

const link = (fpSid: string) =>
  `https://gohighlevel.com/high-ticket-clube-offer-br?fp_ref=high-ticket-clube54&fp_sid=${fpSid}`;

export const PROMOS: Promo[] = [
  {
    id: 'holiday',
    nome: 'Holiday Promotion',
    datas: '21 a 27/12',
    inicio: '2026-12-21T00:00:00-03:00', // TODO GABRIEL: confirmar hora de início e fuso da HighLevel
    fim: '2026-12-27T23:59:59-03:00',
    titulo: ['O Natal chegou no GoHighLevel:', 'XX% OFF.'], // TODO GABRIEL: desconto
    chamada: 'Assine na semana do Natal pelo High Ticket Clube e leve junto a comunidade, as calls e os bônus.',
    cta: 'Ver os preços de Natal',
    desconto: 'XX% OFF', // TODO GABRIEL
    meses: 'nos X primeiros meses', // TODO GABRIEL
    precos: {
      // TODO GABRIEL: preço da promoção, economia e % de cada plano
      starter: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' },
      unlimited: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' },
      founder: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' }
    },
    // TODO GABRIEL: condições da promoção
    condicoes: ['Vale até 27/12 às 23h59 (Brasília)', 'Conta nova ou teste grátis', 'Depois, valor normal do plano'],
    link: link('holiday26') // TODO GABRIEL: link oficial desta promoção, se houver outro
  },
  {
    id: 'eoy',
    nome: 'End of the Year Promotion',
    datas: '28 a 31/12',
    inicio: '2026-12-28T00:00:00-03:00', // TODO GABRIEL: confirmar hora de início e fuso da HighLevel
    fim: '2026-12-31T23:59:59-03:00',
    titulo: ['Feche o ano no GoHighLevel com', 'XX% OFF.'], // TODO GABRIEL: desconto
    chamada: 'São os últimos dias de 2026. Quando o ano virar, essa condição sai do ar.',
    cta: 'Garantir antes da virada',
    desconto: 'XX% OFF', // TODO GABRIEL
    meses: 'nos X primeiros meses', // TODO GABRIEL
    precos: {
      // TODO GABRIEL: preço da promoção, economia e % de cada plano
      starter: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' },
      unlimited: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' },
      founder: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' }
    },
    // TODO GABRIEL: condições da promoção
    condicoes: ['Vale até 31/12 às 23h59 (Brasília)', 'Conta nova ou teste grátis', 'Depois, valor normal do plano'],
    link: link('eoy26') // TODO GABRIEL: link oficial desta promoção, se houver outro
  },
  {
    id: 'newyear',
    nome: 'New Year Promotion',
    datas: '01 a 04/01',
    inicio: '2027-01-01T00:00:00-03:00', // TODO GABRIEL: confirmar hora de início e fuso da HighLevel
    fim: '2027-01-04T23:59:59-03:00',
    titulo: ['Comece 2027 no GoHighLevel com', 'XX% OFF.'], // TODO GABRIEL: desconto
    chamada: 'Ano novo, operação nova. Entre pelo High Ticket Clube e comece janeiro com a máquina montada.',
    cta: 'Começar 2027 com desconto',
    desconto: 'XX% OFF', // TODO GABRIEL
    meses: 'nos X primeiros meses', // TODO GABRIEL
    precos: {
      // TODO GABRIEL: preço da promoção, economia e % de cada plano
      starter: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' },
      unlimited: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' },
      founder: { por: 'US$ XXX', economia: 'US$ XXX', selo: '-XX%' }
    },
    // TODO GABRIEL: condições da promoção
    condicoes: ['Vale até 04/01 às 23h59 (Brasília)', 'Conta nova ou teste grátis', 'Depois, valor normal do plano'],
    link: link('newyear27') // TODO GABRIEL: link oficial desta promoção, se houver outro
  }
];

// Relógio. Só em desenvolvimento o ?now= finge a data; no site publicado vale o relógio de verdade.
const falso =
  import.meta.env.DEV && typeof window !== 'undefined'
    ? Date.parse(new URLSearchParams(window.location.search).get('now') ?? '')
    : NaN;
const desvio = Number.isNaN(falso) ? 0 : falso - Date.now();
export const agora = () => Date.now() + desvio;

// A promoção forçada por ?promo= ou a que está valendo agora (o segundo 23:59:59 ainda vale).
export function escolherPromo(search: string, quando: number): Promo | null {
  const id = new URLSearchParams(search).get('promo');
  return (
    PROMOS.find((p) => p.id === id) ??
    PROMOS.find((p) => quando >= Date.parse(p.inicio) && quando < Date.parse(p.fim) + 1000) ??
    null
  );
}

// null no HTML pré-renderizado e na primeira pintura; troca sozinha na virada com a página aberta.
export function usePromo(): Promo | null {
  const [promo, setPromo] = useState<Promo | null>(null);
  useEffect(() => {
    const ver = () => setPromo(escolherPromo(window.location.search, agora()));
    ver();
    const t = window.setInterval(ver, 1000); // mesmo objeto = o React não redesenha
    return () => window.clearInterval(t);
  }, []);
  // o topo da promoção já está na tela: libera o que o index.html escondeu
  useEffect(() => {
    if (promo) document.documentElement.classList.remove('promo-boot');
  }, [promo]);
  return promo;
}
