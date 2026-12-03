import { useInView } from './Motion.jsx';

// Hand-drawn style illustrations used at large sizes (120–240px).
// One visual language: navy ink line, a muted-gold field, and a single
// kumkum-red dot taken from the tilak in Shri Narsimha's portrait.
// pathLength=1 lets CSS draw every stroke on, whatever its real length.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, className: 'ink' };
const G = { fill: 'var(--gold-wash)', stroke: 'none', className: 'wash' };
const Dot = ({ x, y, r = 5 }) => <circle className="dot" cx={x} cy={y} r={r} fill="var(--kumkum)" style={{ transformOrigin: `${x}px ${y}px` }} />;

const drawings = {
  // RSS — staff, shakha ground, volunteers in a line
  sangh: (
    <>
      <circle cx="100" cy="92" r="62" {...G} />
      <ellipse cx="100" cy="164" rx="82" ry="13" {...S} />
      <path d="M146 30 L124 166" {...S} strokeWidth="5" />
      <path d="M141 50 l9 2 M137 76 l9 2 M133 102 l9 2" {...S} />
      {[[52, 98], [78, 92], [104, 98]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="9" {...S} />
          <path d={`M${x} ${y + 9} L${x} ${y + 42} M${x - 13} ${y + 22} L${x + 13} ${y + 22} M${x} ${y + 42} L${x - 9} ${y + 64} M${x} ${y + 42} L${x + 9} ${y + 64}`} {...S} />
        </g>
      ))}
      <Dot x={146} y={26} />
    </>
  ),
  // BKS — sun over furrowed fields, paddy shoots
  farm: (
    <>
      <circle cx="138" cy="64" r="30" {...G} />
      <path d="M6 178 Q100 112 194 178 M6 196 Q100 132 194 196 M30 160 Q100 98 170 160" {...S} />
      {[52, 80, 108, 136].map((x, i) => (
        <g key={x} className="sway" style={{ transformOrigin: `${x}px ${136 - (i === 1 || i === 2 ? 10 : 0)}px`, animationDelay: `${i * -0.7}s` }}>
          <path d={`M${x} ${136 - (i === 1 || i === 2 ? 10 : 0)} v-26 m0 10 q-12 -6 -14 -20 m14 14 q12 -6 14 -20`} {...S} />
        </g>
      ))}
      <g className="spin" style={{ transformOrigin: '138px 64px' }}>
        <path d="M138 26 v-10 M165 37 l7 -7 M176 64 h10 M111 37 l-7 -7 M138 102 v10 M165 91 l7 7 M111 91 l-7 7" {...S} />
      </g>
      <Dot x={138} y={64} />
    </>
  ),
  // Grama Bharathi — two village houses, a neem tree, a well
  village: (
    <>
      <rect x="18" y="72" width="164" height="70" rx="35" {...G} />
      <path d="M8 166 H192" {...S} />
      <path d="M24 114 L62 80 L100 114 M32 108 V166 H92 V108 M54 166 V136 H70 V166" {...S} />
      <path d="M104 124 L134 98 L164 124 M110 120 V166 H158 V120 M126 138 h16 v12 h-16 z" {...S} />
      <path d="M180 166 V112" {...S} strokeWidth="3.2" />
      <circle cx="180" cy="96" r="18" {...S} />
      <path d="M170 92 q10 -10 20 0" {...S} />
      <Dot x={62} y={96} />
    </>
  ),
  // Education — a slate with the first Telugu letter, and a book
  school: (
    <>
      <rect x="26" y="34" width="148" height="104" rx="8" {...S} />
      <rect x="38" y="46" width="124" height="80" rx="4" {...G} />
      <text x="100" y="112" textAnchor="middle" fontFamily="'Noto Serif Telugu', serif" fontSize="62" fontWeight="700" fill="currentColor">అ</text>
      <path d="M58 138 L46 174 M142 138 L154 174" {...S} />
      <path d="M64 178 q36 -14 36 0 q0 -14 36 0 M64 178 v-20 q36 -14 36 0 q0 -14 36 0 v20 M100 158 v20" {...S} />
      <Dot x={156} y={58} />
    </>
  ),
  // Elections — ballot box with a slip going in
  ballot: (
    <>
      <path d="M48 96 L70 74 H172 L150 96 Z" {...G} />
      <path d="M48 96 H150 V168 H48 Z M48 96 L70 74 H172 L150 96 M172 74 V146 L150 168" {...S} />
      <path d="M92 86 H130" {...S} strokeWidth="5" />
      <g className="slip">
        <g transform="rotate(-8 112 52)">
          <rect x="96" y="22" width="34" height="48" rx="2" {...S} fill="var(--paper)" />
          <path d="M104 46 l7 7 l13 -16" {...S} />
        </g>
      </g>
      <path d="M74 128 h52 M74 142 h34" {...S} />
      <Dot x={140} y={142} />
    </>
  ),
  // Arutla — the road from the village, between hills
  road: (
    <>
      <path d="M0 120 Q46 70 92 112 Q130 66 200 104 V200 H0 Z" {...G} />
      <path d="M0 120 Q46 70 92 112 Q130 66 200 104" {...S} />
      <path d="M84 196 Q96 150 110 120 Q120 104 116 92 M146 196 Q124 150 118 120 Q116 104 120 92" {...S} />
      <path d="M112 186 v-10 M114 160 v-8 M115 138 v-6" {...S} />
      <path d="M108 86 L118 76 L128 86 V94 H108 Z" {...S} />
      <Dot x={118} y={66} />
    </>
  ),
  phone: (
    <>
      <circle cx="100" cy="100" r="64" {...G} />
      <path d="M62 54 q-14 6 -12 26 q6 50 54 82 q20 12 34 0 l10 -10 q4 -6 -2 -12 l-20 -16 q-6 -4 -12 0 l-8 8 q-24 -12 -36 -40 l8 -8 q4 -6 0 -12 l-14 -20 q-6 -6 -12 -2 z" {...S} />
      <path d="M118 56 q20 4 26 26 M118 38 q36 6 44 44" {...S} />
      <Dot x={150} y={150} />
    </>
  ),
  chat: (
    <>
      <circle cx="100" cy="100" r="64" {...G} />
      <path d="M100 38 a62 58 0 1 1 -32 108 l-30 10 l10 -28 a62 58 0 0 1 52 -90 z" {...S} />
      <path d="M78 82 q-2 16 18 34 q18 14 30 10 l4 -10 l-12 -8 l-8 6 q-14 -6 -20 -20 l6 -8 l-8 -12 z" {...S} />
      <Dot x={150} y={50} />
    </>
  ),
  mail: (
    <>
      <rect x="22" y="56" width="156" height="104" rx="6" {...G} />
      <rect x="22" y="56" width="156" height="104" rx="6" {...S} />
      <path d="M26 62 L100 118 L174 62 M26 154 L80 104 M174 154 L120 104" {...S} />
      <Dot x={100} y={118} />
    </>
  ),
  pin: (
    <>
      <ellipse cx="100" cy="170" rx="54" ry="12" {...G} />
      <path d="M100 168 C64 120 50 98 50 74 a50 50 0 0 1 100 0 c0 24 -14 46 -50 94 z" {...S} />
      <circle cx="100" cy="74" r="18" {...S} />
      <Dot x={100} y={74} />
    </>
  ),
  hands: (
    <>
      <circle cx="100" cy="96" r="62" {...G} />
      <path d="M24 130 l30 -30 q10 -8 22 -2 l26 14 q10 6 4 14 q-6 6 -16 2 l-14 -6" {...S} />
      <path d="M176 130 l-30 -30 q-10 -8 -22 -2 l-20 10" {...S} />
      <path d="M40 146 l22 -10 h46 q10 0 18 -6 l28 -20 q8 -4 12 4 q2 6 -4 12 l-34 28 q-10 8 -24 8 h-46 l-16 10" {...S} />
      <Dot x={100} y={58} />
    </>
  ),
  calendar: (
    <>
      <rect x="34" y="44" width="132" height="124" rx="8" {...S} />
      <path d="M34 80 H166" {...S} />
      <rect x="34" y="44" width="132" height="36" rx="8" {...G} />
      <path d="M66 32 v24 M134 32 v24" {...S} strokeWidth="4" />
      {[0, 1, 2, 3].map((c) => [0, 1, 2].map((r) => <rect key={`${c}${r}`} x={52 + c * 26} y={94 + r * 22} width="14" height="12" rx="2" {...S} strokeWidth="1.6" />))}
      <Dot x={111} y={122} r={8} />
    </>
  ),
  voice: (
    <>
      <circle cx="96" cy="100" r="62" {...G} />
      <path d="M40 84 h24 l56 -32 v96 l-56 -32 h-24 z M64 84 v32 M52 116 l10 36 h16 l-8 -36" {...S} />
      <path d="M140 76 q16 24 0 48 M156 62 q28 38 0 76" {...S} />
      <Dot x={120} y={52} />
    </>
  ),
  document: (
    <>
      <path d="M50 22 H124 L156 54 V178 H50 Z" {...G} />
      <path d="M50 22 H124 L156 54 V178 H50 Z M124 22 V54 H156" {...S} />
      <path d="M68 82 h70 M68 102 h70 M68 122 h48 M68 148 h30" {...S} />
      <path d="M100 150 v30 m-12 -12 l12 12 l12 -12" {...S} />
      <Dot x={140} y={148} />
    </>
  ),
  camera: (
    <>
      <rect x="22" y="58" width="156" height="108" rx="12" {...G} />
      <path d="M22 70 a12 12 0 0 1 12 -12 h30 l12 -20 h48 l12 20 h30 a12 12 0 0 1 12 12 v84 a12 12 0 0 1 -12 12 h-132 a12 12 0 0 1 -12 -12 z" {...S} />
      <circle cx="100" cy="112" r="34" {...S} />
      <circle cx="100" cy="112" r="18" {...S} />
      <Dot x={156} y={80} />
    </>
  ),
  paper: (
    <>
      <path d="M30 40 H160 V160 a14 14 0 0 1 -14 14 H44 a14 14 0 0 1 -14 -14 Z" {...G} />
      <path d="M30 40 H160 V160 a14 14 0 0 0 14 14 H44 a14 14 0 0 1 -14 -14 Z M160 74 H174 V160 a14 14 0 0 1 -14 14" {...S} />
      <path d="M48 62 H142 M48 84 h40 v36 h-40 z M102 88 h40 M102 104 h40 M102 120 h28 M48 140 h94 M48 154 h70" {...S} />
      <Dot x={68} y={102} />
    </>
  ),
  medal: (
    <>
      <path d="M68 20 L100 82 L132 20" {...G} />
      <path d="M62 20 L92 84 M138 20 L108 84 M80 20 L100 62 L120 20" {...S} />
      <circle cx="100" cy="128" r="48" {...S} />
      <circle cx="100" cy="128" r="34" {...G} />
      <path d="M100 104 l7 15 l16 2 l-12 11 l3 16 l-14 -8 l-14 8 l3 -16 l-12 -11 l16 -2 z" {...S} />
      <Dot x={100} y={128} r={4} />
    </>
  ),
  lamp: (
    <>
      <circle cx="100" cy="92" r="60" {...G} />
      <path d="M40 140 q60 34 120 0 q-10 -20 -60 -20 q-50 0 -60 20 z M60 158 h80 l-10 18 h-60 z" {...S} />
      <path d="M100 116 q-20 -24 0 -60 q20 36 0 60 z" {...S} />
      <path className="flame" d="M100 108 q-8 -12 0 -26 q8 14 0 26" fill="var(--kumkum)" style={{ transformOrigin: '100px 108px' }} />
      <path d="M150 54 l10 -10 M100 28 v-12 M50 54 l-10 -10" {...S} />
    </>
  ),
  search: (
    <>
      <circle cx="88" cy="88" r="56" {...G} />
      <circle cx="88" cy="88" r="52" {...S} />
      <path d="M126 126 L176 176" {...S} strokeWidth="8" />
      <Dot x={88} y={88} r={7} />
    </>
  ),
};

export default function Art({ name, size = 180, className = '', title }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  return (
    <svg
      ref={ref}
      className={`art art-${name} ${inView ? 'in' : ''} ${className}`}
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {drawings[name]}
    </svg>
  );
}

// Small glyphs used inside text links/buttons only.
export const Arrow = () => (
  <svg className="glyph" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
