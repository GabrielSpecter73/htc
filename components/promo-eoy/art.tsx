// Arte do End of the Year, toda em SVG/CSS (sem imagem para baixar): relógio chegando à meia-noite,
// calendário de mesa virando até 31/12 e o despertador apoiado no logo da GHL.

// Relógio marcando 23:55. O anel de fora mostra quanto de 2026 já passou.
export function Relogio({ passou, className = '' }: { passou: number; className?: string }) {
  return (
    <svg className={`eoy-clock ${className}`} viewBox="0 0 400 400" aria-hidden="true">
      <circle className="eoy-clock__trilho" cx="200" cy="200" r="188" />
      <circle
        className="eoy-clock__ano"
        cx="200"
        cy="200"
        r="188"
        pathLength="100"
        strokeDasharray={`${passou} 100`}
        transform="rotate(-90 200 200)"
      />
      <circle className="eoy-clock__face" cx="200" cy="200" r="170" />
      {/* o que ainda resta até a meia-noite */}
      <path className="eoy-clock__resta" d="M200 200 L127 73.6 A146 146 0 0 1 200 54 Z" />
      {Array.from({ length: 60 }, (_, i) => (
        <line
          key={i}
          className={i % 5 ? 'eoy-clock__min' : 'eoy-clock__hora'}
          x1="200"
          y1="40"
          x2="200"
          y2={i % 5 ? 47 : 58}
          transform={`rotate(${i * 6} 200 200)`}
        />
      ))}
      <path className="eoy-hand eoy-hand--hora" d="M193 216 L196 126 L200 118 L204 126 L207 216 Z" />
      <path className="eoy-hand eoy-hand--min" d="M195 222 L198 62 L200 56 L202 62 L205 222 Z" />
      <g className="eoy-hand eoy-hand--seg">
        <line x1="200" y1="232" x2="200" y2="52" />
      </g>
      <circle className="eoy-clock__pino" cx="200" cy="200" r="10" />
      {/* os números vêm por último: os ponteiros passam por baixo deles */}
      <text className="eoy-clock__doze" x="200" y="96">
        12
      </text>
      <text className="eoy-clock__num" x="324" y="210">
        3
      </text>
      <text className="eoy-clock__num" x="200" y="334">
        6
      </text>
      <text className="eoy-clock__num" x="76" y="210">
        9
      </text>
      <text className="eoy-clock__marca" x="200" y="272">
        2026
      </text>
    </svg>
  );
}

const dias = [
  [28, 'segunda'],
  [29, 'terça'],
  [30, 'quarta'],
  [31, 'quinta']
] as const;

// Calendário de mesa: as folhas de 28, 29 e 30 caem uma a uma até sobrar o dia 31.
export function Calendario() {
  return (
    <div className="eoy-cal" aria-hidden="true">
      <span className="eoy-cal__argola" />
      <span className="eoy-cal__argola" />
      <div className="eoy-cal__bloco">
        {[...dias].reverse().map(([dia, semana]) => (
          <div key={dia} className={`eoy-cal__folha eoy-cal__folha--${dia}`}>
            <span className="eoy-cal__mes">Dez 2026</span>
            <span className="eoy-cal__dia">{dia}</span>
            <span className="eoy-cal__semana">{dia === 31 ? 'último dia' : semana}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// O "chapéu" do End of the Year: despertador quase à meia-noite apoiado no logo da GHL.
export function Despertador() {
  return (
    <svg className="eoy-alarm" viewBox="0 0 64 64" aria-hidden="true">
      <g className="eoy-alarm__corpo">
        <path fill="#d9a60a" d="M6 22C4 12 14 4 24 8zM58 22c2-10-8-18-18-14z" />
        <path stroke="#f8c313" strokeWidth="4" strokeLinecap="round" d="M17 55l-6 6M47 55l6 6M32 14V8" />
        <circle cx="32" cy="36" r="23" fill="#f8c313" />
        <circle cx="32" cy="36" r="17" fill="#f4f4f4" />
        <path stroke="#050505" strokeWidth="3.2" strokeLinecap="round" fill="none" d="M32 36V23M32 36l-6-10" />
        <circle cx="32" cy="36" r="2.6" fill="#050505" />
      </g>
    </svg>
  );
}
