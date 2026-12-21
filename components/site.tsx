// Peças do site usadas pela home (App.tsx) e pelas páginas de promoção (src/pages).
import { useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Cpu,
  FileCode2,
  Instagram,
  Layers,
  MessageCircle,
  Rocket,
  Target,
  Users,
  Video,
  Wand2,
  X,
  Youtube
} from 'lucide-react';
import { Reveal } from './Reveal';
import { BlurText } from '../fx/BlurText';
import { SpotlightCard } from '../fx/SpotlightCard';

const ease = [0.2, 0.7, 0.2, 1] as const;

export const GHL_LOGO = '/img/logo-ghl.webp';

// Link de afiliado do GHL: destino de todos os botões de cadastro.
export const SIGNUP_URL = 'https://gohighlevel.com/high-ticket-clube-offer-br?fp_ref=high-ticket-clube54&fp_sid=homehtc';

export type TitlePart = { text: string; hl?: boolean };

export const Brand = ({ size = 34 }: { size?: number }) => (
  <div className="flex items-center gap-3">
    <img src="/img/logo-htc.webp" alt="Logo HTC" width={size} height={size} className="logo" style={{ width: size, height: size }} />
    <span className="wordmark hidden sm:block md:hidden lg:block">High Ticket Clube</span>
  </div>
);

export const SectionHead = ({ eyebrow, parts, lead, center = false }: { eyebrow: string; parts: TitlePart[]; lead?: string; center?: boolean }) => (
  <div className={`mb-12 md:mb-16 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
    <Reveal>
      <span className="eyebrow">{eyebrow}</span>
    </Reveal>
    <BlurText parts={parts} className="display h2" />
    {lead && (
      <Reveal delay={120}>
        <p className={`lead mt-5 ${center ? 'mx-auto' : ''}`}>{lead}</p>
      </Reveal>
    )}
  </div>
);

export const AuthoritySection = () => (
  <section id="autoridade" className="section">
    <div className="wrap">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <SectionHead
            eyebrow="Reconhecimento"
            parts={[{ text: 'Premiados pelos' }, { text: 'criadores do GoHighLevel.', hl: true }]}
            lead="Reconhecidos como a maior comunidade do Brasil, com mais de 300 agências crescendo com a gente."
          />
        </div>
        <Reveal className="lg:col-span-7">
          <figure className="glow-behind">
            <div className="card relative overflow-hidden p-2">
              <img
                src="/img/htc-highlevel-palco.webp"
                srcSet="/img/htc-highlevel-palco-900.webp 900w, /img/htc-highlevel-palco.webp 1600w"
                sizes="(min-width: 1024px) 58vw, 100vw"
                alt="Gabriel e João, do High Ticket Clube, premiados no palco do HighLevel Level Up pelos criadores e cofundadores do GoHighLevel"
                width={1600}
                height={1066}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto rounded-[14px]"
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-3 text-muted text-sm font-light">
              <img src={GHL_LOGO} alt="" width={20} height={20} className="w-5 h-5 rounded" loading="lazy" />
              Palco do HighLevel Level Up
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </div>
  </section>
);

const arsenal = [
  { title: 'Office Hours', desc: 'Calls de Seg-Qui para tirar dúvidas. Levante a mão e resolva qualquer bug no seu GHL.', icon: Video },
  { title: 'Coaching Calls', desc: '2x ao mês com convidados sobre IA, Vendas e Escala. Aprenda com quem já fatura +8 dígitos.', icon: Users },
  { title: 'Trilhas GHL', desc: 'Do básico ao avançado + FAQ com cortes das aulas respondendo as dúvidas mais frequentes.', icon: Layers },
  { title: 'IA HTC', desc: 'Cursos sobre IA no GHL e n8n + templates de fluxos prontos para você copiar e colar.', icon: Cpu },
  { title: 'Desafio 14 Dias', desc: 'O plano de ação exato para você conquistar seu próximo (ou primeiro) cliente em 2 semanas.', icon: Rocket },
  { title: 'PPL Blueprint', desc: 'Plano para agências Pague Por Lead: ofertas, calls de vendas e entrega completa.', icon: Target },
  { title: 'WhatsApp Elite', desc: 'Conecte-se com mais de 200 donos de empresas que usam GHL diariamente.', icon: MessageCircle },
  { title: 'IA Assistente', desc: 'IA treinada no GHL dentro da comunidade. Pergunte qualquer coisa e tenha a resposta na hora.', icon: Wand2 },
  { title: 'Bônus Snapshots', desc: 'Copie nossa entrega para Clínicas, Imobiliárias, Infoprodutos, PetShops e mais.', icon: FileCode2 }
];

export const ArsenalSection = ({
  eyebrow = 'Arsenal',
  parts = [{ text: 'O Arsenal' }, { text: 'da Elite', hl: true }],
  lead = 'Não é apenas uma ferramenta. É o caminho completo para criar uma agência inabalável.',
  hide = []
}: {
  eyebrow?: string;
  parts?: TitlePart[];
  lead?: string;
  hide?: string[];
}) => {
  const items = arsenal.filter((item) => !hide.includes(item.title));
  // card que sobra sozinho na última linha fica no meio (2 colunas no tablet, 3 no computador)
  const lone = (i: number) => {
    const last = i === items.length - 1;
    const sm = last && items.length % 2 === 1 ? 'sm:col-span-2 sm:w-[calc(50%-10px)] sm:mx-auto lg:w-auto lg:mx-0 lg:col-span-1' : '';
    const lg = last && items.length % 3 === 1 ? 'lg:col-start-2' : '';
    return `${sm} ${lg}`;
  };
  return (
  <section id="arsenal" className="section">
    <div className="wrap">
      <SectionHead eyebrow={eyebrow} parts={parts} lead={lead} />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 80} className={`h-full ${lone(i)}`}>
            <SpotlightCard className="group h-full p-7">
              <span className="icon-chip mb-6">
                <item.icon className="w-5 h-5" />
              </span>
              <h3 className="font-display font-extrabold text-lg tracking-tight mb-2">{item.title}</h3>
              <p className="text-muted text-sm font-light leading-relaxed">{item.desc}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
  );
};

// Acordeão de perguntas (usado no FAQ da home e das páginas de promoção).
export const FaqList = ({ questions }: { questions: { q: string; a: ReactNode }[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {questions.map((item, i) => {
        const open = openIndex === i;
        return (
          <Reveal key={i} delay={Math.min(i, 4) * 70}>
            <div className={`card overflow-hidden transition-colors duration-300 ${open ? '!border-[rgba(248,195,19,0.35)]' : ''}`}>
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                className="w-full p-6 md:p-7 text-left flex justify-between items-center gap-4 cursor-pointer"
              >
                <span className="font-semibold text-base md:text-lg tracking-tight">{item.q}</span>
                <ChevronDown className={`w-5 h-5 flex-none transition-transform duration-500 ${open ? 'rotate-180 text-accent' : 'text-dim'}`} />
              </button>
              {/* a resposta fica sempre no HTML (SEO); só a altura anima */}
              <motion.div
                initial={false}
                animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                transition={{ duration: 0.45, ease }}
                style={{ overflow: 'hidden' }}
              >
                <div className="px-6 md:px-7 pb-6 md:pb-7 text-muted font-light leading-relaxed">{item.a}</div>
              </motion.div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
};

const SocialLink = ({ href, icon: Icon, label }: { href: string; icon: typeof Youtube; label: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted hover:text-accent transition-colors">
    <Icon className="w-5 h-5" />
    <span className="text-sm font-medium">{label}</span>
  </a>
);

export const Footer = () => (
  <footer className="relative border-t border-line bg-raised pt-20 pb-28 md:pb-12">
    <div className="wrap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] gap-12 md:gap-16 items-start">
      <div>
        <div className="flex items-center gap-4 mb-6">
          <img src="/img/logo-htc.webp" alt="Logo HTC" width={48} height={48} className="logo w-12 h-12" />
          <span className="wordmark !text-[0.8rem]">High Ticket Clube</span>
        </div>
        <p className="lead">
          A maior comunidade de GoHighLevel do Brasil. Não vendemos ferramentas, entregamos liberdade.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <h3 className="tag !text-[#7c7c7c]">Gabriel Oliveira</h3>
        <SocialLink href="https://www.youtube.com/@almanaquedegabriel" icon={Youtube} label="YouTube Gabriel" />
        <SocialLink href="https://www.instagram.com/gabrieloliveira.htc/" icon={Instagram} label="@gabrieloliveira.htc" />
      </div>

      <div className="flex flex-col gap-5">
        <h3 className="tag !text-[#7c7c7c]">João Alves</h3>
        <SocialLink href="https://www.youtube.com/channel/UCgDiz3CSsxNIu92IYipC8Uw" icon={Youtube} label="YouTube João" />
        <SocialLink href="https://www.instagram.com/joaoalves.ai/" icon={Instagram} label="@joaoalves.ai" />
      </div>
    </div>

    <div className="wrap mt-16 pt-8 border-t border-line flex flex-col md:flex-row justify-between items-center gap-5 text-center md:text-left">
      <div className="text-[0.62rem] text-[#7c7c7c] font-semibold uppercase tracking-[0.3em] leading-relaxed">
        © 2026 HIGH TICKET CLUBE. TODOS OS DIREITOS RESERVADOS.
      </div>
      <div className="flex gap-8 text-[0.62rem] text-[#7c7c7c] font-semibold uppercase tracking-[0.2em]">
        <a href="#" className="hover:text-accent transition-colors">Termos de Uso</a>
        <a href="#" className="hover:text-accent transition-colors">Privacidade</a>
      </div>
    </div>
  </footer>
);

// Pop-up padrão HTC: fundo desfocado, painel entra em spring com borda e sombra amarelas.
export const Modal = ({
  open,
  onClose,
  children,
  className = '',
  z = 'z-[100]',
  bare = false
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  z?: string;
  bare?: boolean;
}) => (
  <AnimatePresence>
    {open && (
      <motion.div
        className={`modal-backdrop ${z}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      >
        <motion.div
          className={`${bare ? '' : 'modal-panel'} ${className}`}
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export const ModalHeader = ({ icon: Icon, title, subtitle, onClose, closeLabel }: { icon: typeof X; title: string; subtitle: string; onClose: () => void; closeLabel?: string }) => (
  <div className="flex-none p-5 md:p-7 flex justify-between items-start gap-4 border-b border-line">
    <div className="flex items-center gap-4">
      <span className="icon-chip">
        <Icon className="w-5 h-5" />
      </span>
      <div>
        <h3 className="h3 mb-1">{title}</h3>
        <p className="tag !text-dim">{subtitle}</p>
      </div>
    </div>
    <button onClick={onClose} className="modal-close" aria-label="Fechar">
      {closeLabel && <span className="hidden sm:inline text-[0.66rem] font-semibold uppercase tracking-[0.2em]">{closeLabel}</span>}
      <X className="w-5 h-5" />
    </button>
  </div>
);
