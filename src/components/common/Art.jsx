// Placeholder artworks (Style v3), used until real project images are added.
// Pure SVG: faint bone line work on coal, with one orange accent. viewBox is 16:10.

const range = (n) => Array.from({ length: n }, (_, i) => i);

function Facets({ fg }) {
  return (
    <g fill="none" stroke={fg} strokeWidth="3">
      {range(6).map((i) => {
        const s = 380 - i * 58;
        return <path key={i} d={`M800 ${500 - s}L${800 + s} 500L800 ${500 + s}L${800 - s} 500Z`} />;
      })}
      <path d="M420 500H1180M800 120V880M610 310L990 690M990 310L610 690" />
    </g>
  );
}

function Grid({ fg }) {
  const heights = [180, 260, 220, 340, 300, 420, 380, 520, 470, 600];
  return (
    <g>
      {range(10).map((i) => (
        <rect key={i} x={230 + i * 116} y={820 - heights[i]} width="70" height={heights[i]} fill={i % 3 === 0 ? fg : "none"} stroke={fg} strokeWidth="3" />
      ))}
      <path d="M180 820H1420" stroke={fg} strokeWidth="4" />
      <path d="M230 700L460 600L690 640L920 420L1150 470L1380 220" fill="none" stroke={fg} strokeWidth="4" />
    </g>
  );
}

function Oval({ fg }) {
  return (
    <g fill="none" stroke={fg} strokeWidth="3">
      {range(5).map((i) => (
        <ellipse key={i} cx="800" cy="500" rx={620 - i * 90} ry={360 - i * 55} />
      ))}
      <rect x="770" y="380" width="60" height="240" fill={fg} />
    </g>
  );
}

function Horizon({ fg }) {
  return (
    <g fill="none" stroke={fg} strokeWidth="3">
      {range(6).map((i) => (
        <path key={i} d={`M${800 - (330 - i * 50)} 640A${330 - i * 50} ${330 - i * 50} 0 0 1 ${800 + (330 - i * 50)} 640`} />
      ))}
      <path d="M100 640H1500" strokeWidth="5" />
      <path d="M100 760L380 650L620 720L900 620L1180 700L1500 640" />
      <path d="M100 860L420 780L760 840L1100 770L1500 830" />
    </g>
  );
}

function Network({ fg }) {
  const nodes = [[300, 300], [560, 200], [820, 340], [1080, 220], [1300, 380], [420, 620], [700, 700], [980, 600], [1240, 720], [800, 500]];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [2, 9], [9, 6], [9, 7], [4, 8], [1, 9], [3, 9]];
  return (
    <g>
      {links.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={fg} strokeWidth="3" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 9 ? 46 : 22} fill={i % 2 ? fg : "none"} stroke={fg} strokeWidth="3" />
      ))}
    </g>
  );
}

function Cards({ fg }) {
  return (
    <g fill="none" stroke={fg} strokeWidth="3">
      {[-1, 0, 1].map((k) => (
        <g key={k} transform={`translate(${800 + k * 300 - 130} ${170 + Math.abs(k) * 50})`}>
          <rect width="260" height="560" rx="34" />
          <rect x="30" y="70" width="200" height="120" fill={k === 0 ? fg : "none"} />
          {range(5).map((i) => (
            <rect key={i} x="30" y={220 + i * 56} width={i % 2 ? 140 : 200} height="22" />
          ))}
        </g>
      ))}
    </g>
  );
}

function Arch({ fg, accent }) {
  return (
    <g fill="none" stroke={fg} strokeWidth="3">
      {range(7).map((i) => {
        const w = 300 - i * 38;
        return <path key={i} d={`M${800 - w} 900V${520 - i * 6}A${w} ${w} 0 0 1 ${800 + w} ${520 - i * 6}V900`} />;
      })}
      <path d="M300 900H1300" strokeWidth="5" />
      <rect x="560" y="150" width="480" height="26" rx="13" fill={accent} stroke="none" />
    </g>
  );
}

const ARTS = { facets: Facets, grid: Grid, oval: Oval, horizon: Horizon, network: Network, cards: Cards, arch: Arch };

export default function Art({ variant = "arch", inverted = false, className = "" }) {
  const Piece = ARTS[variant] || Arch;
  const bg = inverted ? "#F5F3EF" : "#141414";
  const fg = inverted ? "rgba(11,11,11,.35)" : "rgba(245,243,239,.28)";
  const accent = "#FF4F1F";
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="1600" height="1000" fill={bg} />
      <Piece fg={fg} accent={accent} />
    </svg>
  );
}
