import React from 'react';

// deterministic pseudo-random
export const srand = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

// ── The Eiffel Tower, drawn once, many moods ─────────────────────────────────
// viewBox 0 0 600 1000. Lattice generated from the tower's true profile.
const HALF: Array<[number, number]> = [
  [60, 14],
  [190, 45],
  [440, 95],
  [650, 150],
  [1000, 235],
];
const halfAt = (y: number): number => {
  if (y <= HALF[0][0]) return HALF[0][1];
  for (let i = 1; i < HALF.length; i++) {
    if (y <= HALF[i][0]) {
      const [y0, h0] = HALF[i - 1];
      const [y1, h1] = HALF[i];
      return h0 + ((h1 - h0) * (y - y0)) / (y1 - y0);
    }
  }
  return HALF[HALF.length - 1][1];
};
const archHalf = (y: number): number =>
  y <= 845 ? 0 : (95 * (y - 845)) / 155;

export type TowerVariant = 'dusk' | 'day' | 'night' | 'drawing' | 'modern';
const TOWER_COLORS: Record<
  TowerVariant,
  { fill: string; brace: string; rim: string; sw: number }
> = {
  dusk: { fill: '#1C120B', brace: '#0D0805', rim: '#E9B872', sw: 5 },
  night: { fill: '#0B0A0F', brace: '#050408', rim: '#93A0C4', sw: 5 },
  day: { fill: '#6B4E30', brace: '#48331E', rim: '#DCBE8E', sw: 5 },
  modern: { fill: '#454A51', brace: '#2C3036', rim: '#C9D1DA', sw: 5 },
  drawing: { fill: 'none', brace: '#7A5A30', rim: '#7A5A30', sw: 2.4 },
};

export const EiffelTower: React.FC<{
  variant?: TowerVariant;
  style?: React.CSSProperties;
}> = ({ variant = 'dusk', style }) => {
  const c = TOWER_COLORS[variant];
  // outline path
  let outline = '';
  const ys: number[] = [];
  for (let y = 1000; y >= 70; y -= 46) ys.push(y);
  outline += `M ${300 - halfAt(1000)} 1000 `;
  ys.forEach((y) => {
    outline += `L ${300 - halfAt(y)} ${y} `;
  });
  outline += `L 291 52 L 309 52 `;
  [...ys].reverse().forEach((y) => {
    outline += `L ${300 + halfAt(y)} ${y} `;
  });
  outline += `L ${300 + halfAt(1000)} 1000 L 395 1000 Q 300 690 205 1000 Z`;
  // lattice braces
  const braces: React.ReactNode[] = [];
  let k = 0;
  for (let yBot = 986; yBot > 150; yBot -= 54) {
    const yTop = yBot - 54;
    const L = (y: number) => 300 - halfAt(y);
    const R = (y: number) => 300 + halfAt(y);
    if (yBot <= 852) {
      braces.push(
        <line key={k++} x1={L(yTop)} y1={yTop} x2={R(yBot)} y2={yBot} />,
        <line key={k++} x1={R(yTop)} y1={yTop} x2={L(yBot)} y2={yBot} />,
        <line key={k++} x1={L(yTop)} y1={yTop} x2={R(yTop)} y2={yTop} />,
      );
    } else {
      const il = (y: number) => 300 - archHalf(y) - 6;
      const ir = (y: number) => 300 + archHalf(y) + 6;
      braces.push(
        <line key={k++} x1={L(yTop)} y1={yTop} x2={il(yBot)} y2={yBot} />,
        <line key={k++} x1={il(yTop)} y1={yTop} x2={L(yBot)} y2={yBot} />,
        <line key={k++} x1={R(yTop)} y1={yTop} x2={ir(yBot)} y2={yBot} />,
        <line key={k++} x1={ir(yTop)} y1={yTop} x2={R(yBot)} y2={yBot} />,
      );
    }
  }
  return (
    <svg viewBox="0 0 600 1000" style={style} preserveAspectRatio="xMidYMax meet">
      <path d={outline} fill={c.fill} stroke={c.rim} strokeWidth={variant === 'drawing' ? 2.4 : 1.6} strokeOpacity={variant === 'drawing' ? 1 : 0.35} />
      <g stroke={c.brace} strokeWidth={c.sw} strokeLinecap="round" opacity={variant === 'drawing' ? 0.75 : 0.9}>
        {braces}
      </g>
      {/* platforms */}
      <g fill={variant === 'drawing' ? 'none' : c.fill} stroke={c.rim} strokeWidth={variant === 'drawing' ? 2 : 1.4} strokeOpacity={0.8}>
        <rect x={300 - 168} y={636} width={336} height={17} />
        <rect x={300 - 110} y={426} width={220} height={15} />
        <rect x={300 - 52} y={172} width={104} height={11} />
      </g>
      {/* arch inner edge + spire */}
      <path d="M 205 1000 Q 300 690 395 1000" fill="none" stroke={c.brace} strokeWidth={c.sw} />
      <line x1={300} y1={52} x2={300} y2={16} stroke={c.rim} strokeWidth={3} />
      <circle cx={300} cy={13} r={5} fill={c.rim} />
      {/* rim light down the right edge */}
      {variant !== 'drawing' && (
        <path
          d={`M 309 52 ${[...ys].reverse().map((y) => `L ${300 + halfAt(y)} ${y}`).join(' ')} L ${300 + halfAt(1000)} 1000`}
          fill="none"
          stroke={c.rim}
          strokeWidth={3.4}
          strokeOpacity={0.5}
        />
      )}
    </svg>
  );
};

// ── Paris rooftops skyline ───────────────────────────────────────────────────
export const ParisSkyline: React.FC<{
  seed?: number;
  tone?: 'dusk' | 'day' | 'night';
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({ seed = 7, tone = 'dusk', width = 1920, height = 470, style }) => {
  const rnd = srand(seed);
  const fill = tone === 'day' ? '#77613F' : tone === 'night' ? '#100D0B' : '#221509';
  const roof = tone === 'day' ? '#5C4A33' : tone === 'night' ? '#0A0806' : '#180E06';
  const win = tone === 'day' ? 'rgba(40,30,18,0.55)' : 'rgba(255,190,92,0.85)';
  const els: React.ReactNode[] = [];
  let x = -30;
  let bi = 0;
  while (x < width + 40) {
    const w = 120 + rnd() * 180;
    const h = 130 + rnd() * 240;
    const top = height - h;
    const roofH = 26 + rnd() * 30;
    els.push(
      <g key={`b${bi}`}>
        <rect x={x} y={top + roofH} width={w} height={h - roofH} fill={fill} />
        <polygon
          points={`${x - 6},${top + roofH} ${x + w * 0.22},${top} ${x + w * 0.78},${top} ${x + w + 6},${top + roofH}`}
          fill={roof}
        />
        {Array.from({ length: Math.floor(rnd() * 3) }).map((_, ci) => (
          <rect
            key={ci}
            x={x + 14 + rnd() * (w - 40)}
            y={top - 12 - rnd() * 8}
            width={11}
            height={20}
            fill={roof}
          />
        ))}
        {tone !== 'day' &&
          Array.from({ length: Math.floor(rnd() * 7) }).map((_, wi) =>
            rnd() > 0.45 ? (
              <rect
                key={wi}
                x={x + 12 + rnd() * (w - 30)}
                y={top + roofH + 16 + rnd() * (h - roofH - 40)}
                width={9}
                height={13}
                fill={win}
                opacity={0.35 + rnd() * 0.5}
              />
            ) : null,
          )}
      </g>,
    );
    x += w + 6 + rnd() * 26;
    bi++;
  }
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={style} preserveAspectRatio="xMidYMax meet">
      {els}
    </svg>
  );
};

// ── Grand Haussmann / hotel facade ───────────────────────────────────────────
export const GrandFacade: React.FC<{
  evening?: boolean;
  awning?: boolean;
  style?: React.CSSProperties;
}> = ({ evening = true, awning = true, style }) => {
  const wall = evening ? '#4A3A28' : '#8A7350';
  const wallDark = evening ? '#382A1C' : '#6E583C';
  const winGlow = evening ? 'rgba(255,196,96,0.92)' : 'rgba(38,32,24,0.8)';
  const floors = [0, 1, 2, 3];
  const cols = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <svg viewBox="0 0 1920 1080" style={style} preserveAspectRatio="xMidYMid slice">
      <rect width={1920} height={1080} fill={wall} />
      <rect width={1920} height={120} fill={wallDark} />
      <rect y={120} width={1920} height={14} fill={evening ? '#2C2115' : '#59452C'} />
      {floors.map((f) => (
        <g key={f}>
          <rect y={196 + f * 168} width={1920} height={10} fill={wallDark} opacity={0.8} />
          {cols.map((col) => {
            const x = 105 + col * 200;
            const y = 216 + f * 168;
            const lit = evening && (col * 7 + f * 3) % 4 !== 0;
            return (
              <g key={col}>
                <rect x={x} y={y} width={86} height={128} fill={lit ? winGlow : 'rgba(30,24,18,0.85)'} stroke={evening ? '#241A10' : '#4A3A24'} strokeWidth={5} />
                <line x1={x + 43} y1={y} x2={x + 43} y2={y + 128} stroke={evening ? '#241A10' : '#4A3A24'} strokeWidth={4} />
                <line x1={x - 12} y1={y + 138} x2={x + 98} y2={y + 138} stroke={evening ? '#241A10' : '#4A3A24'} strokeWidth={5} />
                {[0, 1, 2, 3, 4].map((b) => (
                  <line key={b} x1={x - 8 + b * 26} y1={y + 104} x2={x - 8 + b * 26} y2={y + 138} stroke={evening ? '#241A10' : '#4A3A24'} strokeWidth={3} />
                ))}
              </g>
            );
          })}
        </g>
      ))}
      {/* ground floor: arched entrance */}
      <rect y={880} width={1920} height={200} fill={wallDark} />
      <path d="M 830 1080 L 830 940 Q 960 838 1090 940 L 1090 1080 Z" fill={evening ? '#17100A' : '#2E2416'} />
      <path d="M 856 1080 L 856 952 Q 960 866 1064 952 L 1064 1080 Z" fill={evening ? 'rgba(255,190,92,0.28)' : 'rgba(20,16,10,0.6)'} />
      {awning && (
        <g>
          <polygon points="790,918 1130,918 1180,972 740,972" fill="#7E2A20" />
          <polygon points="790,918 1130,918 1152,946 768,946" fill="#93392C" />
        </g>
      )}
      {/* lanterns */}
      {[700, 1220].map((x) => (
        <g key={x}>
          <circle cx={x} cy={950} r={34} fill="rgba(255,196,96,0.20)" />
          <circle cx={x} cy={950} r={13} fill="#FFC460" />
          <rect x={x - 3} y={906} width={6} height={30} fill="#1E150C" />
        </g>
      ))}
    </svg>
  );
};

// ── Wireless transmission mast with visible waves ────────────────────────────
export const RadioMast: React.FC<{ frame: number; style?: React.CSSProperties }> = ({
  frame,
  style,
}) => {
  const arcs: React.ReactNode[] = [];
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 3; i++) {
      const ph = ((frame * 0.9 + i * 26) % 78) / 78;
      const r = 30 + ph * 150;
      arcs.push(
        <path
          key={`${side}-${i}`}
          d={`M ${300 + side * r * 0.72} ${150 - r * 0.72} A ${r} ${r} 0 0 ${side > 0 ? 1 : 0} ${300 + side * r * 0.72} ${150 + r * 0.72}`}
          fill="none"
          stroke="#E9D9A6"
          strokeWidth={3.4}
          opacity={0.75 * (1 - ph)}
        />,
      );
    }
  }
  return (
    <svg viewBox="0 0 600 760" style={style}>
      <line x1={300} y1={150} x2={170} y2={740} stroke="#241A10" strokeWidth={13} />
      <line x1={300} y1={150} x2={430} y2={740} stroke="#241A10" strokeWidth={13} />
      {[0.18, 0.38, 0.58, 0.78].map((t, i) => {
        const y = 150 + t * 590;
        const spread = 130 * t;
        return (
          <g key={i} stroke="#241A10" strokeWidth={8}>
            <line x1={300 - spread} y1={y} x2={300 + spread} y2={y} />
            <line x1={300 - spread} y1={y} x2={300 + spread * 0.8} y2={y + 66} />
            <line x1={300 + spread} y1={y} x2={300 - spread * 0.8} y2={y + 66} />
          </g>
        );
      })}
      <line x1={300} y1={150} x2={300} y2={66} stroke="#241A10" strokeWidth={7} />
      <circle cx={300} cy={58} r={11} fill="#E9D9A6" />
      {arcs}
      <rect x={196} y={738} width={208} height={16} fill="#1B130C" />
    </svg>
  );
};
