// Mural: o que o HTC e o GHL entregam, em duas faixas passando em sentidos opostos (ref. Framer 2025 Year in Review).
import {
  Bot,
  CalendarDays,
  Code2,
  Cpu,
  FileCode2,
  Filter,
  Layers,
  MessageCircle,
  MessagesSquare,
  Rocket,
  Server,
  Tag,
  Target,
  Users,
  Video,
  Wand2,
  Workflow,
  Building2,
  type LucideIcon,
} from 'lucide-react'
import './wall.css'

type Tile = { label: string; icon: LucideIcon }

const HTC_TILES: Tile[] = [
  { label: 'Office Hours', icon: Video },
  { label: 'Coaching Calls', icon: Users },
  { label: 'Trilhas GHL', icon: Layers },
  { label: 'IA HTC', icon: Cpu },
  { label: 'Desafio 14 Dias', icon: Rocket },
  { label: 'PPL Blueprint', icon: Target },
  { label: 'WhatsApp Elite', icon: MessageCircle },
  { label: 'IA Assistente', icon: Wand2 },
  { label: 'Bônus Snapshots', icon: FileCode2 },
]

const GHL_TILES: Tile[] = [
  { label: 'CRM', icon: Users },
  { label: 'Funis', icon: Filter },
  { label: 'Workflows', icon: Workflow },
  { label: 'Agenda', icon: CalendarDays },
  { label: 'Conversas', icon: MessagesSquare },
  { label: 'Subcontas', icon: Building2 },
  { label: 'Whitelabel', icon: Tag },
  { label: 'Modo SaaS', icon: Server },
  { label: 'API', icon: Code2 },
  { label: 'IA no GHL', icon: Bot },
]

function WallRow({ tiles, reverse = false }: { tiles: Tile[]; reverse?: boolean }) {
  // três cópias: a animação anda um terço e recomeça sem emenda
  const all = [...tiles, ...tiles, ...tiles]
  return (
    <div className="promo-wall__row">
      <div className={`promo-wall__track ${reverse ? 'is-reverse' : ''}`}>
        {all.map((t, i) => (
          <span key={i} className="promo-wall__tile" aria-hidden={i >= tiles.length}>
            <span className="promo-wall__icon">
              <t.icon className="w-4 h-4" />
            </span>
            {t.label}
          </span>
        ))}
      </div>
    </div>
  )
}

export function YearWall({ year = '2027' }: { year?: string }) {
  return (
    <section className="promo-wall" aria-label="O que vem junto com a assinatura">
      <p className="promo-wall__label">
        O que você leva para <span className="text-accent">{year}</span>
      </p>
      <WallRow tiles={HTC_TILES} />
      <WallRow tiles={GHL_TILES} reverse />
    </section>
  )
}
