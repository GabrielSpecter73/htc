// Placar da virada (2026 -> 2027) em estilo split-flap de aeroporto, 100% CSS (sem libs nem imagens).
// Os tres primeiros digitos ficam fixos (2 0 2) e o ultimo vira em 3D de 6 para 7 em loop suave.
import { agora } from '../../promos';
import '../../styles/promo-eoy-virada.css';

const DIA = 86_400_000;
const VIRADA = Date.parse('2027-01-01T00:00:00-03:00');
const FIXOS = ['2', '0', '2'] as const;

type Legenda = { antes: string; destaque?: string; depois?: string };

function legendaVirada(): Legenda {
  const restante = VIRADA - agora();
  if (restante <= 0) return { antes: '2027 chegou' };
  const dias = Math.floor(restante / DIA);
  if (dias < 1) return { antes: 'Últimas horas para a virada' };
  if (dias === 1) return { antes: 'Falta ', destaque: '1 dia', depois: ' para a virada' };
  return { antes: 'Faltam ', destaque: `${dias} dias`, depois: ' para a virada' };
}

function DigitoFixo({ valor }: { valor: string; key?: number | string }) {
  return (
    <span className="eoy-virada__tile">
      <span className="eoy-virada__meia eoy-virada__meia--topo">
        <span className="eoy-virada__num">{valor}</span>
      </span>
      <span className="eoy-virada__meia eoy-virada__meia--base">
        <span className="eoy-virada__num">{valor}</span>
      </span>
      <span className="eoy-virada__eixo" />
    </span>
  );
}

function DigitoFlip() {
  return (
    <span className="eoy-virada__tile eoy-virada__tile--flip">
      <span className="eoy-virada__brilho" />

      {/* base fixa do 6 (fica atras quando o 7 some ou gira) */}
      <span className="eoy-virada__meia eoy-virada__meia--topo eoy-virada__base-6">
        <span className="eoy-virada__num">6</span>
      </span>
      <span className="eoy-virada__meia eoy-virada__meia--base eoy-virada__base-6">
        <span className="eoy-virada__num">6</span>
      </span>

      {/* base do 7 (visivel por padrao: em prefers-reduced-motion mostra 2027 parado) */}
      <span className="eoy-virada__meia eoy-virada__meia--topo eoy-virada__base-7">
        <span className="eoy-virada__num eoy-virada__num--ouro">7</span>
      </span>
      <span className="eoy-virada__meia eoy-virada__meia--base eoy-virada__base-7">
        <span className="eoy-virada__num eoy-virada__num--ouro">7</span>
      </span>

      {/* sombra projetada na metade inferior durante a queda da aba superior */}
      <span className="eoy-virada__sombra-base" />

      {/* abas que dobram em 3D na ida (6 -> 7) */}
      <span className="eoy-virada__meia eoy-virada__meia--topo eoy-virada__aba eoy-virada__aba--6-topo">
        <span className="eoy-virada__num">6</span>
      </span>
      <span className="eoy-virada__meia eoy-virada__meia--base eoy-virada__aba eoy-virada__aba--7-base">
        <span className="eoy-virada__num eoy-virada__num--ouro">7</span>
      </span>

      {/* abas que dobram em 3D na volta (7 -> 6) */}
      <span className="eoy-virada__meia eoy-virada__meia--topo eoy-virada__aba eoy-virada__aba--7-topo">
        <span className="eoy-virada__num eoy-virada__num--ouro">7</span>
      </span>
      <span className="eoy-virada__meia eoy-virada__meia--base eoy-virada__aba eoy-virada__aba--6-base">
        <span className="eoy-virada__num">6</span>
      </span>

      <span className="eoy-virada__eixo" />
      <span className="eoy-virada__aro" />
    </span>
  );
}

export function Virada({ className = '' }: { className?: string } = {}) {
  const legenda = legendaVirada();

  return (
    <div className={`eoy-virada ${className}`.trim()}>
      <div className="eoy-virada__placar" role="img" aria-label="Placar da virada de 2026 para 2027">
        <span className="eoy-virada__digitos" aria-hidden="true">
          {FIXOS.map((digito, i) => (
            <DigitoFixo key={i} valor={digito} />
          ))}
          <DigitoFlip />
        </span>
      </div>
      <p className="eoy-virada__legenda">
        {legenda.antes}
        {legenda.destaque && <strong className="eoy-virada__destaque">{legenda.destaque}</strong>}
        {legenda.depois}
      </p>
    </div>
  );
}
