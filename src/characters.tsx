import React from 'react';

// ── Consistent illustrated characters ────────────────────────────────────────
// Faces are drawn ONCE here and reused in busts, figures and close-ups, so
// Lustig and Poisson never change identity between scenes.
// Face group space: 300 wide, head occupies y 18..330.

const SKIN = '#D8B28A';
const SKIN_SHADOW = 'rgba(122,74,34,0.20)';

export const lustigFace = (gaze = 0): React.ReactNode => (
  <g>
    {/* neck */}
    <rect x={131} y={272} width={38} height={58} fill="#C7A276" />
    <path d="M131 272 L169 272 L169 296 Q150 308 131 296 Z" fill="rgba(90,55,22,0.35)" />
    {/* ears */}
    <ellipse cx={71} cy={176} rx={11} ry={18} fill="#CDA87E" />
    <ellipse cx={229} cy={176} rx={11} ry={18} fill="#CDA87E" />
    {/* slim face */}
    <path
      d="M150 24 C197 24 225 66 227 128 C229 192 211 254 183 293 C169 311 131 311 117 293 C89 254 71 192 73 128 C75 66 103 24 150 24 Z"
      fill={SKIN}
    />
    <path
      d="M150 24 C197 24 225 66 227 128 C229 192 211 254 183 293 C196 240 200 180 196 118 C192 66 178 36 150 24 Z"
      fill={SKIN_SHADOW}
    />
    {/* slicked-back hair */}
    <path
      d="M72 130 C66 54 102 18 150 18 C198 18 234 54 228 130 L212 130 C214 92 202 64 176 54 C152 45 118 54 100 78 C90 91 86 108 87 130 Z"
      fill="#221910"
    />
    <path d="M96 66 C112 44 136 34 158 34" fill="none" stroke="rgba(233,217,166,0.35)" strokeWidth={5} strokeLinecap="round" />
    <line x1={196} y1={44} x2={188} y2={86} stroke="rgba(0,0,0,0.35)" strokeWidth={3} />
    {/* brows — straight, sharp */}
    <path d="M102 140 L141 134" stroke="#2A1C10" strokeWidth={7} strokeLinecap="round" />
    <path d="M159 134 L198 140" stroke="#2A1C10" strokeWidth={7} strokeLinecap="round" />
    {/* eyes — calm, narrow */}
    {[
      { cx: 122 },
      { cx: 178 },
    ].map(({ cx }) => (
      <g key={cx}>
        <path d={`M ${cx - 17} 158 Q ${cx} 147 ${cx + 17} 157 Q ${cx} 166 ${cx - 17} 158 Z`} fill="#EFE5D0" />
        <circle cx={cx + gaze * 5} cy={157} r={6.4} fill="#2C1E11" />
        <path d={`M ${cx - 17} 157 Q ${cx} 146 ${cx + 17} 156`} fill="none" stroke="#4A3018" strokeWidth={3} />
      </g>
    ))}
    {/* nose + mouth — flat, controlled */}
    <path d="M151 162 L144 200 Q150 207 159 202" fill="none" stroke="rgba(122,74,34,0.55)" strokeWidth={4} strokeLinecap="round" />
    <path d="M125 236 Q150 231 174 234" fill="none" stroke="#7A4630" strokeWidth={5.4} strokeLinecap="round" />
    <path d="M118 268 Q150 282 182 268" fill="none" stroke="rgba(122,74,34,0.18)" strokeWidth={6} />
  </g>
);

export const poissonFace = (gaze = 0, worried = true): React.ReactNode => (
  <g>
    <rect x={129} y={276} width={42} height={56} fill="#C7A276" />
    <path d="M129 276 L171 276 L171 300 Q150 312 129 300 Z" fill="rgba(90,55,22,0.35)" />
    <ellipse cx={63} cy={182} rx={12} ry={19} fill="#CDA87E" />
    <ellipse cx={237} cy={182} rx={12} ry={19} fill="#CDA87E" />
    {/* rounder, fuller face */}
    <path
      d="M150 28 C203 28 235 74 235 142 C235 210 215 264 185 297 C167 315 133 315 115 297 C85 264 65 210 65 142 C65 74 97 28 150 28 Z"
      fill="#DBB98F"
    />
    <path
      d="M150 28 C203 28 235 74 235 142 C235 210 215 264 185 297 C198 242 202 184 198 120 C194 68 178 40 150 28 Z"
      fill={SKIN_SHADOW}
    />
    <circle cx={98} cy={208} r={13} fill="rgba(190,90,60,0.07)" />
    <circle cx={202} cy={208} r={13} fill="rgba(190,90,60,0.07)" />
    {/* hair — brown, receding, grey at the temples */}
    <path
      d="M66 132 C62 58 100 24 150 24 C200 24 238 58 234 132 L219 132 C221 82 203 52 174 44 C196 62 206 84 210 108 C196 58 172 44 150 44 C128 44 104 58 90 108 C94 84 104 62 126 44 C97 52 79 82 81 132 Z"
      fill="#4A3420"
    />
    <path d="M84 96 C88 74 98 58 112 48" fill="none" stroke="rgba(220,215,200,0.28)" strokeWidth={4} />
    <path d="M216 96 C212 74 202 58 188 48" fill="none" stroke="rgba(220,215,200,0.5)" strokeWidth={4} />
    {/* brows — inner ends raised when worried */}
    {worried ? (
      <>
        <path d="M100 138 Q121 124 142 136" fill="none" stroke="#33241A" strokeWidth={7} strokeLinecap="round" />
        <path d="M158 136 Q179 124 200 138" fill="none" stroke="#33241A" strokeWidth={7} strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d="M101 141 L141 137" stroke="#33241A" strokeWidth={7} strokeLinecap="round" />
        <path d="M159 137 L199 141" stroke="#33241A" strokeWidth={7} strokeLinecap="round" />
      </>
    )}
    {/* eyes — rounder, searching */}
    {[
      { cx: 120 },
      { cx: 180 },
    ].map(({ cx }) => (
      <g key={cx}>
        <path d={`M ${cx - 18} 160 Q ${cx} 148 ${cx + 18} 159 Q ${cx} 170 ${cx - 18} 160 Z`} fill="#F0E7D2" />
        <circle cx={cx + gaze * 6} cy={160} r={7} fill="#33241A" />
        <path d={`M ${cx - 18} 159 Q ${cx} 147 ${cx + 18} 158`} fill="none" stroke="#4A3018" strokeWidth={3} />
      </g>
    ))}
    <path d="M150 164 L142 204 Q150 212 160 206" fill="none" stroke="rgba(122,74,34,0.55)" strokeWidth={4.4} strokeLinecap="round" />
    {/* moustache */}
    <path
      d="M108 226 Q150 208 192 226 Q191 244 170 246 Q150 238 130 246 Q109 244 108 226 Z"
      fill="#3A2817"
    />
    <path d="M118 228 Q150 216 182 228" fill="none" stroke="rgba(220,215,200,0.28)" strokeWidth={3} />
    {/* mouth — small, tense */}
    <path d="M134 258 Q150 254 166 258" fill="none" stroke="#7A4630" strokeWidth={5} strokeLinecap="round" />
  </g>
);

// ── Busts (head + suit) ──────────────────────────────────────────────────────
export const LustigBust: React.FC<{ gaze?: number; style?: React.CSSProperties }> = ({
  gaze = 0,
  style,
}) => (
  <svg viewBox="0 0 300 440" style={style}>
    {lustigFace(gaze)}
    <path d="M28 440 C36 356 84 322 150 322 C216 322 264 356 272 440 Z" fill="#1D1A17" />
    <polygon points="150,322 118,330 150,402 182,330" fill="#E9E0CC" />
    <polygon points="118,330 92,322 128,398 144,352" fill="#12100E" />
    <polygon points="182,330 208,322 172,398 156,352" fill="#12100E" />
    <path d="M150 330 L141 344 L150 404 L159 344 Z" fill="#7E2A20" />
    <rect x={142} y={322} width={16} height={13} fill="#6E211A" />
    <polygon points="196,368 214,362 210,384" fill="#E9E0CC" opacity={0.9} />
  </svg>
);

export const PoissonBust: React.FC<{
  gaze?: number;
  worried?: boolean;
  style?: React.CSSProperties;
}> = ({ gaze = 0, worried = true, style }) => (
  <svg viewBox="0 0 300 440" style={style}>
    {poissonFace(gaze, worried)}
    <path d="M24 440 C32 352 82 320 150 320 C218 320 268 352 276 440 Z" fill="#3A2C1E" />
    <polygon points="150,320 114,328 150,398 186,328" fill="#5A4630" />
    <polygon points="150,320 122,326 150,372 178,326" fill="#E9E0CC" />
    <path d="M150 330 L142 342 L150 392 L158 342 Z" fill="#22282B" />
    {[352, 376, 400].map((y) => (
      <circle key={y} cx={150} cy={y} r={4.4} fill="#B08D3C" />
    ))}
    <polygon points="110,328 88,320 122,392 138,348" fill="#2C2115" />
    <polygon points="190,328 212,320 178,392 162,348" fill="#2C2115" />
  </svg>
);

// ── Generic dealer (foreground / group), silhouette-leaning ─────────────────
export const DealerBust: React.FC<{
  hat?: 'bowler' | 'topper' | 'none';
  beard?: boolean;
  flip?: boolean;
  dark?: boolean;
  style?: React.CSSProperties;
}> = ({ hat = 'bowler', beard = false, flip = false, dark = false, style }) => {
  const skin = dark ? '#54401F' : '#B98F5F';
  return (
    <svg viewBox="0 0 300 440" style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}>
      <rect x={130} y={276} width={40} height={56} fill={dark ? '#3A2A18' : '#A87F52'} />
      <path
        d="M150 30 C198 30 228 72 229 134 C230 196 214 252 186 292 C170 310 130 310 114 292 C86 252 70 196 71 134 C72 72 102 30 150 30 Z"
        fill={dark ? '#54401F' : skin}
      />
      <path d="M74 128 C70 58 104 24 150 24 C196 24 230 58 226 128 L212 128 C214 82 196 52 166 44 C138 37 108 52 94 78 C87 92 86 108 88 128 Z" fill={dark ? '#17100A' : '#33241A'} />
      <path d="M104 146 L140 141" stroke="#241708" strokeWidth={7} strokeLinecap="round" />
      <path d="M160 141 L196 146" stroke="#241708" strokeWidth={7} strokeLinecap="round" />
      <path d="M106 162 Q122 152 140 161" fill="none" stroke="#241708" strokeWidth={4} />
      <path d="M160 161 Q178 152 194 162" fill="none" stroke="#241708" strokeWidth={4} />
      <path d="M150 166 L144 202 Q150 208 158 204" fill="none" stroke="rgba(80,50,20,0.6)" strokeWidth={4} />
      {/* moustache */}
      <path d="M114 224 Q150 210 186 224 Q184 238 168 240 Q150 233 132 240 Q116 238 114 224 Z" fill={dark ? '#17100A' : '#33241A'} />
      {beard && (
        <path d="M102 240 Q150 268 198 240 Q194 292 150 306 Q106 292 102 240 Z" fill={dark ? '#17100A' : '#33241A'} />
      )}
      {hat === 'bowler' && (
        <g fill={dark ? '#0E0A06' : '#211A14'}>
          <ellipse cx={150} cy={56} rx={104} ry={15} />
          <path d="M92 56 C92 8 208 8 208 56 Z" />
        </g>
      )}
      {hat === 'topper' && (
        <g fill={dark ? '#0E0A06' : '#1B1611'}>
          <ellipse cx={150} cy={62} rx={106} ry={14} />
          <path d="M100 62 L104 -34 L196 -34 L200 62 Z" />
        </g>
      )}
      <path d="M26 440 C34 354 84 322 150 322 C216 322 266 354 274 440 Z" fill={dark ? '#120D08' : '#26201A'} />
      <polygon points="150,322 120,330 150 396 180,330" fill={dark ? '#3A322A' : '#D9CFB4'} />
      <path d="M150 332 L142 344 L150 398 L158 344 Z" fill={dark ? '#0E0A06' : '#3E2A20'} />
    </svg>
  );
};

// ── Standing figures (same faces, full body) ─────────────────────────────────
export const LustigFigure: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 300 940" style={style}>
    <g transform="translate(30 0) scale(0.8)">{lustigFace(0)}</g>
    <path d="M84 268 L216 268 L228 560 L206 560 L196 880 L160 880 L150 600 L140 880 L104 880 L94 560 L72 560 Z" fill="#1D1A17" />
    <polygon points="150,268 124,276 150,340 176,276" fill="#E9E0CC" />
    <path d="M150 278 L142 290 L150 348 L158 290 Z" fill="#7E2A20" />
    <polygon points="124,276 100,268 134,336 146,306" fill="#12100E" />
    <polygon points="176,276 200,268 166,336 154,306" fill="#12100E" />
    <ellipse cx={118} cy={892} rx={30} ry={11} fill="#0D0B09" />
    <ellipse cx={182} cy={892} rx={30} ry={11} fill="#0D0B09" />
  </svg>
);

export const PoissonFigure: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 300 940" style={style}>
    <g transform="translate(30 0) scale(0.8)">{poissonFace(0, true)}</g>
    <path d="M78 268 L222 268 L234 566 L210 566 L200 880 L162 880 L150 606 L138 880 L100 880 L90 566 L66 566 Z" fill="#3A2C1E" />
    <polygon points="150,268 120,276 150,338 180,276" fill="#5A4630" />
    <path d="M150 278 L142 290 L150 344 L158 290 Z" fill="#22282B" />
    <ellipse cx={116} cy={892} rx={31} ry={11} fill="#171008" />
    <ellipse cx={184} cy={892} rx={31} ry={11} fill="#171008" />
  </svg>
);

// ── Hand: white glove (S1) or bare (Lustig's own hand) ───────────────────────
export const Hand: React.FC<{
  glove?: boolean;
  flip?: boolean;
  style?: React.CSSProperties;
}> = ({ glove = false, flip = false, style }) => {
  const fill = glove ? '#EDE6D4' : '#D8B28A';
  const shade = glove ? 'rgba(120,100,66,0.4)' : 'rgba(122,74,34,0.45)';
  return (
    <svg viewBox="0 0 460 300" style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}>
      {/* sleeve + cuff */}
      <rect x={330} y={86} width={130} height={128} fill="#17130F" />
      <rect x={306} y={92} width={34} height={116} fill={glove ? '#F4EFE2' : '#E9E0CC'} />
      <circle cx={322} cy={150} r={6} fill="#B08D3C" />
      {/* palm */}
      <path
        d="M318 96 C 260 74 196 82 158 108 C 128 128 116 152 124 176 C 132 202 162 216 206 218 L 300 214 C 322 212 332 196 330 168 L 328 122 C 327 106 326 100 318 96 Z"
        fill={fill}
      />
      {/* fingers, slightly curled */}
      <g fill={fill} stroke={shade} strokeWidth={2.4}>
        <rect x={96} y={104} width={86} height={27} rx={13.5} transform="rotate(14 96 117)" />
        <rect x={88} y={134} width={92} height={27} rx={13.5} transform="rotate(6 88 147)" />
        <rect x={94} y={164} width={86} height={26} rx={13} transform="rotate(-3 94 177)" />
        <rect x={110} y={190} width={72} height={24} rx={12} transform="rotate(-12 110 202)" />
      </g>
      {/* thumb */}
      <path d="M236 210 C 214 240 184 250 158 240 C 140 233 140 214 156 204 C 184 187 214 192 236 210 Z" fill={fill} stroke={shade} strokeWidth={2.4} />
      <path d="M170 128 C 210 112 262 110 306 122" fill="none" stroke={shade} strokeWidth={3} />
    </svg>
  );
};
