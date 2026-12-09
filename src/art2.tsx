import React from 'react';
import { EiffelTower, srand } from './art';
import { COLORS } from './theme';

// ── Aged paper sheet (HTML) ──────────────────────────────────────────────────
export const DocPaper: React.FC<{
  w?: number;
  h?: number;
  rotate?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ w = 780, h = 1000, rotate = 0, children, style }) => (
  <div
    style={{
      width: w,
      height: h,
      transform: `rotate(${rotate}deg)`,
      background:
        'linear-gradient(135deg, #EFE3C2 0%, #E7D9B8 55%, #DCCBA0 100%)',
      boxShadow: '0 24px 60px rgba(0,0,0,0.5), inset 0 0 60px rgba(146,110,52,0.18)',
      borderRadius: 4,
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'repeating-linear-gradient(0deg, transparent 0 34px, rgba(120,90,40,0.05) 34px 35px)',
      }}
    />
    {children}
  </div>
);

// forged official letterhead: crest + script lines (texture, no real words)
export const Letterhead: React.FC = () => (
  <div style={{ position: 'absolute', top: 44, left: 0, right: 0, textAlign: 'center' }}>
    <svg width={110} height={110} viewBox="0 0 110 110" style={{ margin: '0 auto' }}>
      <circle cx={55} cy={55} r={50} fill="none" stroke="#6E5836" strokeWidth={2.4} />
      <circle cx={55} cy={55} r={42} fill="none" stroke="#6E5836" strokeWidth={1.2} />
      <path d="M55 22 L66 78 L58 78 L55 60 L52 78 L44 78 Z" fill="#6E5836" />
      <line x1={34} y1={82} x2={76} y2={82} stroke="#6E5836" strokeWidth={2.4} />
      <path d="M18 70 Q8 45 20 26 M92 70 Q102 45 90 26" fill="none" stroke="#6E5836" strokeWidth={2} />
    </svg>
    <div style={{ width: 240, height: 13, background: 'rgba(90,66,32,0.55)', margin: '14px auto 7px', borderRadius: 6 }} />
    <div style={{ width: 170, height: 9, background: 'rgba(90,66,32,0.4)', margin: '0 auto', borderRadius: 5 }} />
  </div>
);

export const ScriptLines: React.FC<{ top: number; rows: number; seed?: number }> = ({
  top,
  rows,
  seed = 3,
}) => {
  const rnd = srand(seed);
  return (
    <div style={{ position: 'absolute', top, left: 70, right: 70 }}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          style={{
            width: `${62 + rnd() * 36}%`,
            height: 10,
            background: 'rgba(74,54,28,0.42)',
            borderRadius: 5,
            marginBottom: 21,
            transform: `rotate(${(rnd() - 0.5) * 0.7}deg)`,
          }}
        />
      ))}
    </div>
  );
};

// ── Wax seal ─────────────────────────────────────────────────────────────────
export const WaxSeal: React.FC<{ size?: number; style?: React.CSSProperties }> = ({
  size = 120,
  style,
}) => (
  <svg width={size} height={size * 1.18} viewBox="0 0 120 142" style={style}>
    <polygon points="38,96 22,140 46,132 56,108" fill="#7E2A20" />
    <polygon points="82,96 98,140 74,132 64,108" fill="#93392C" />
    <circle cx={60} cy={58} r={47} fill="#8E2F24" />
    <circle cx={60} cy={58} r={47} fill="url(#waxshine)" />
    <circle cx={60} cy={58} r={37} fill="none" stroke="#6E211A" strokeWidth={3} />
    <path d="M60 34 L69 76 L62 76 L60 60 L58 76 L51 76 Z" fill="#E8C9A0" opacity={0.85} />
    <line x1={42} y1={82} x2={78} y2={82} stroke="#E8C9A0" strokeWidth={3} opacity={0.85} />
    <defs>
      <radialGradient id="waxshine" cx="0.35" cy="0.3" r="0.9">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
        <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

// round ink stamp (official-looking, abstract)
export const InkStamp: React.FC<{ size?: number; rotate?: number; style?: React.CSSProperties }> = ({
  size = 170,
  rotate = -12,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 170 170" style={{ transform: `rotate(${rotate}deg)`, ...style }}>
    <circle cx={85} cy={85} r={78} fill="none" stroke="rgba(52,64,86,0.75)" strokeWidth={5} />
    <circle cx={85} cy={85} r={62} fill="none" stroke="rgba(52,64,86,0.75)" strokeWidth={2.4} />
    <path d="M85 44 L96 108 L88 108 L85 84 L82 108 L74 108 Z" fill="rgba(52,64,86,0.75)" />
    <line x1={52} y1={118} x2={118} y2={118} stroke="rgba(52,64,86,0.75)" strokeWidth={4} />
    <line x1={62} y1={130} x2={108} y2={130} stroke="rgba(52,64,86,0.6)" strokeWidth={3} />
  </svg>
);

// ── Engineering drawing of the tower (for macro + match cut) ─────────────────
export const TowerDrawing: React.FC<{ style?: React.CSSProperties; drawProgress?: number }> = ({
  style,
  drawProgress = 1,
}) => (
  <div style={{ position: 'relative', ...style }}>
    <svg viewBox="0 0 700 900">
      {/* faint drafting grid */}
      {Array.from({ length: 13 }).map((_, i) => (
        <line key={`v${i}`} x1={60 + i * 48} y1={30} x2={60 + i * 48} y2={860} stroke="rgba(110,84,44,0.14)" strokeWidth={1} />
      ))}
      {Array.from({ length: 17 }).map((_, i) => (
        <line key={`h${i}`} x1={30} y1={50 + i * 48} x2={670} y2={50 + i * 48} stroke="rgba(110,84,44,0.14)" strokeWidth={1} />
      ))}
      {/* compass circle around the spire */}
      <circle cx={350} cy={120} r={86} fill="none" stroke="rgba(122,90,48,0.5)" strokeWidth={1.6} strokeDasharray="7 6" />
      {/* dimension lines */}
      <g stroke="#7A5A30" strokeWidth={1.8} opacity={0.85}>
        <line x1={120} y1={852} x2={580} y2={852} />
        <line x1={120} y1={838} x2={120} y2={866} />
        <line x1={580} y1={838} x2={580} y2={866} />
        <line x1={618} y1={90} x2={618} y2={830} />
        <line x1={604} y1={90} x2={632} y2={90} />
        <line x1={604} y1={830} x2={632} y2={830} />
      </g>
    </svg>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: drawProgress,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
      }}
    >
      <EiffelTower variant="drawing" style={{ height: '92%' }} />
    </div>
  </div>
);

// ── Leather briefcase ────────────────────────────────────────────────────────
export const Briefcase: React.FC<{ open?: number; style?: React.CSSProperties }> = ({
  open = 0,
  style,
}) => (
  <svg viewBox="0 0 560 400" style={style}>
    <defs>
      <linearGradient id="leather" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5A3A22" />
        <stop offset="55%" stopColor="#4A2E1A" />
        <stop offset="100%" stopColor="#38220F" />
      </linearGradient>
    </defs>
    {/* lining revealed as the lid tips back */}
    <rect x={46} y={156} width={468} height={30} rx={8} fill="#5E2A20" opacity={open} />
    {/* lid — hinged along the seam with the body, tips back and rises */}
    <g style={{ transform: `rotate(${-open * 30}deg) translateY(${-open * 12}px)`, transformOrigin: '280px 184px' }}>
      <rect x={30} y={118} width={500} height={66} rx={16} fill="url(#leather)" stroke="#2A1A0C" strokeWidth={4} />
      <path d="M 205 118 L 205 62 Q 280 26 355 62 L 355 118" fill="none" stroke="#54381E" strokeWidth={17} />
      <rect x={120} y={168} width={52} height={30} rx={5} fill={COLORS.brass} stroke="#7A5F22" strokeWidth={3} />
      <rect x={388} y={168} width={52} height={30} rx={5} fill={COLORS.brass} stroke="#7A5F22" strokeWidth={3} />
    </g>
    {/* body */}
    <rect x={30} y={180} width={500} height={190} rx={18} fill="url(#leather)" stroke="#2A1A0C" strokeWidth={4} />
    <rect x={108} y={180} width={26} height={190} fill="#33200F" opacity={0.75} />
    <rect x={426} y={180} width={26} height={190} fill="#33200F" opacity={0.75} />
    <line x1={30} y1={216} x2={530} y2={216} stroke="#2A1A0C" strokeWidth={3} opacity={0.6} />
  </svg>
);

// plain banknote bundle — no denominations, no numbers
export const NoteBundle: React.FC<{ w?: number; style?: React.CSSProperties }> = ({
  w = 210,
  style,
}) => (
  <svg viewBox="0 0 210 120" width={w} style={style}>
    <rect x={8} y={26} width={194} height={82} rx={4} fill="#CFC39E" stroke="#9A8A5E" strokeWidth={2.4} transform="rotate(-2 105 67)" />
    <rect x={6} y={16} width={194} height={82} rx={4} fill="#DCD2AC" stroke="#9A8A5E" strokeWidth={2.4} />
    <rect x={84} y={16} width={42} height={82} fill="#8E2F24" opacity={0.88} />
    <circle cx={105} cy={57} r={17} fill="none" stroke="#9A8A5E" strokeWidth={2.2} />
  </svg>
);

// ── Vintage limousine (side profile) ─────────────────────────────────────────
export const LimoCar: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 1160 430" style={style}>
    <defs>
      <linearGradient id="carbody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2C2C30" />
        <stop offset="60%" stopColor="#17171B" />
        <stop offset="100%" stopColor="#0D0D10" />
      </linearGradient>
    </defs>
    {/* body: long hood right, cabin left-center */}
    <path
      d="M 60 300 L 60 210 Q 62 168 120 160 L 300 148 Q 330 92 420 84 L 640 84 Q 726 92 756 150 L 1010 168 Q 1096 178 1104 236 L 1108 300 Q 1010 322 940 306 A 96 96 0 0 0 748 306 Q 470 326 380 308 A 96 96 0 0 0 188 308 Q 110 316 60 300 Z"
      fill="url(#carbody)"
      stroke="#000"
      strokeWidth={3}
    />
    {/* windows */}
    <path d="M 348 148 Q 372 104 428 98 L 500 98 L 500 148 Z" fill="#C8D2CE" opacity={0.82} />
    <path d="M 522 98 L 628 98 Q 694 104 716 148 L 522 148 Z" fill="#C8D2CE" opacity={0.82} />
    <rect x={506} y={92} width={9} height={60} fill="#0A0A0C" />
    {/* door seams + handles */}
    <path d="M 516 152 L 516 292" stroke="#000" strokeWidth={3} opacity={0.6} />
    <rect x={536} y={196} width={34} height={8} rx={4} fill={COLORS.brass} />
    {/* running board */}
    <rect x={300} y={298} width={430} height={13} fill="#08080A" />
    {/* fenders */}
    <path d="M 176 306 A 108 108 0 0 1 392 306" fill="none" stroke="#101013" strokeWidth={17} />
    <path d="M 736 306 A 108 108 0 0 1 952 306" fill="none" stroke="#101013" strokeWidth={17} />
    {/* headlamp + grille */}
    <rect x={1086} y={196} width={26} height={66} rx={8} fill="#3A3F45" stroke={COLORS.brass} strokeWidth={3} />
    <circle cx={1078} cy={182} r={17} fill="#FFE1A0" stroke={COLORS.brass} strokeWidth={4} />
    {/* wheels */}
    {[
      { cx: 284 },
      { cx: 844 },
    ].map(({ cx }) => (
      <g key={cx}>
        <circle cx={cx} cy={308} r={86} fill="#0A0A0C" stroke="#26262B" strokeWidth={7} />
        <circle cx={cx} cy={308} r={55} fill="none" stroke="#8E8E96" strokeWidth={4} />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              x1={cx}
              y1={308}
              x2={cx + 52 * Math.cos(a)}
              y2={308 + 52 * Math.sin(a)}
              stroke="#8E8E96"
              strokeWidth={4}
            />
          );
        })}
        <circle cx={cx} cy={308} r={13} fill={COLORS.brass} />
      </g>
    ))}
    {/* spare wheel at back */}
    <circle cx={64} cy={238} r={52} fill="#0A0A0C" stroke="#26262B" strokeWidth={6} />
    <circle cx={64} cy={238} r={10} fill={COLORS.brass} />
  </svg>
);

// ── Train carriage ───────────────────────────────────────────────────────────
export const TrainCar: React.FC<{ frame?: number; style?: React.CSSProperties }> = ({
  frame = 0,
  style,
}) => (
  <svg viewBox="0 0 1240 470" style={style}>
    <defs>
      <linearGradient id="trainbody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B2C1C" />
        <stop offset="100%" stopColor="#241A10" />
      </linearGradient>
    </defs>
    {/* steam */}
    {[0, 1, 2, 3].map((i) => {
      const ph = ((frame * 1.4 + i * 38) % 150) / 150;
      return (
        <circle
          key={i}
          cx={1050 - ph * 320}
          cy={66 - ph * 66}
          r={20 + ph * 46}
          fill="#D8CDB4"
          opacity={0.30 * (1 - ph)}
        />
      );
    })}
    <rect x={60} y={110} width={1060} height={218} rx={26} fill="url(#trainbody)" stroke="#150E07" strokeWidth={4} />
    <path d="M 60 138 Q 590 84 1120 138 L 1120 112 Q 590 60 60 112 Z" fill="#1C130B" />
    {/* windows */}
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={110 + i * 124} y={168} width={78} height={96} rx={10} fill={i === 3 ? 'rgba(20,14,8,0.92)' : 'rgba(255,196,96,0.75)'} stroke="#150E07" strokeWidth={4} />
    ))}
    <rect x={60} y={296} width={1060} height={12} fill={COLORS.brass} opacity={0.55} />
    {/* undercarriage + wheels */}
    <rect x={110} y={328} width={960} height={26} fill="#120C06" />
    {[220, 330, 850, 960].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={392} r={44} fill="#0C0906" stroke="#3A3A40" strokeWidth={6} />
        <circle cx={cx} cy={392} r={12} fill="#55555E" />
      </g>
    ))}
    <line x1={220} y1={392} x2={960} y2={392} stroke="#3A3A40" strokeWidth={7} />
    {/* chimney */}
    <rect x={1012} y={64} width={34} height={52} fill="#150E07" />
  </svg>
);

// ── Table lamp ───────────────────────────────────────────────────────────────
export const TableLamp: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 300 380" style={style}>
    <ellipse cx={150} cy={120} rx={148} ry={118} fill="rgba(255,190,92,0.13)" />
    <ellipse cx={150} cy={120} rx={96} ry={76} fill="rgba(255,196,96,0.16)" />
    <polygon points="150,28 216,138 84,138" fill="#C9973F" />
    <polygon points="150,28 216,138 84,138" fill="url(#lampshade)" />
    <rect x={143} y={138} width={14} height={168} fill="#3A2A16" />
    <ellipse cx={150} cy={318} rx={66} ry={13} fill="#3A2A16" />
    <defs>
      <linearGradient id="lampshade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE1A0" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#B97F2E" stopOpacity="0.9" />
      </linearGradient>
    </defs>
  </svg>
);

// ── Archive bookshelf ────────────────────────────────────────────────────────
export const Bookshelf: React.FC<{ seed?: number; neutral?: boolean; style?: React.CSSProperties }> = ({
  seed = 11,
  neutral = false,
  style,
}) => {
  const rnd = srand(seed);
  const palette = neutral
    ? ['#4A4A4C', '#5A564E', '#3C3A38', '#66625A', '#514C44']
    : ['#5A3A22', '#7E2A20', '#31402E', '#71551F', '#3E2E20', '#63331F'];
  const rows = [0, 1, 2];
  return (
    <svg viewBox="0 0 1500 900" style={style}>
      <rect width={1500} height={900} fill={neutral ? '#2A2A2C' : '#241708'} />
      {rows.map((r) => {
        const yBase = 268 + r * 292;
        let x = 36;
        const books: React.ReactNode[] = [];
        let bi = 0;
        while (x < 1430) {
          const w = 30 + rnd() * 42;
          const h = 168 + rnd() * 62;
          const lean = rnd() > 0.93;
          books.push(
            <g key={bi} transform={lean ? `rotate(-7 ${x} ${yBase})` : undefined}>
              <rect x={x} y={yBase - h} width={w} height={h} fill={palette[Math.floor(rnd() * palette.length)]} stroke="rgba(0,0,0,0.4)" strokeWidth={2} />
              <rect x={x + 4} y={yBase - h + 16} width={w - 8} height={5} fill="rgba(233,217,166,0.5)" />
              <rect x={x + 4} y={yBase - 30} width={w - 8} height={5} fill="rgba(233,217,166,0.4)" />
            </g>,
          );
          x += w + 4 + rnd() * 8;
          bi++;
        }
        return (
          <g key={r}>
            {books}
            <rect x={16} y={yBase} width={1468} height={20} fill={neutral ? '#1C1C1E' : '#170D04'} />
          </g>
        );
      })}
    </svg>
  );
};

// ── Prison bars (representative, S7) ─────────────────────────────────────────
export const PrisonBars: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 900 1080" style={style} preserveAspectRatio="xMidYMid slice">
    <rect width={900} height={1080} fill="#333336" />
    <polygon points="0,0 420,0 240,1080 0,1080" fill="rgba(230,230,225,0.13)" />
    <rect y={70} width={900} height={34} fill="#17171A" />
    <rect y={976} width={900} height={34} fill="#17171A" />
    {Array.from({ length: 9 }).map((_, i) => (
      <rect key={i} x={52 + i * 94} y={40} width={30} height={1000} fill="#1B1B1E" stroke="#0C0C0E" strokeWidth={3} />
    ))}
  </svg>
);

// ── Fountain pen ─────────────────────────────────────────────────────────────
export const FountainPen: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 620 130" style={style}>
    <path d="M 60 96 L 196 58 L 210 84 L 84 116 Z" fill="#C9A227" stroke="#7A5F22" strokeWidth={3} />
    <path d="M 66 100 L 150 76" stroke="#7A5F22" strokeWidth={3} />
    <circle cx={140} cy={80} r={6} fill="#7A5F22" />
    <rect x={196} y={50} width={330} height={42} rx={21} fill="#1E1A16" transform="rotate(-4 360 70)" />
    <rect x={516} y={38} width={66} height={46} rx={14} fill="#2A241E" transform="rotate(-4 550 60)" />
    <rect x={212} y={52} width={20} height={38} fill={COLORS.brass} transform="rotate(-4 222 70)" />
  </svg>
);
