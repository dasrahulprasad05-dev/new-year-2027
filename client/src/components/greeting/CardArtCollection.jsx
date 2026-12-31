// Custom illustrated SVG backdrops for Greeting Card Studio:
// - temple: Indian temple shikhara/gopuram silhouette, carved pillars, hanging brass bells, sun rays, diyas
// - indiagate: Iconic India Gate monumental arch, reflecting avenue, sunset glow, fireworks bursts
// - tiranga: Flowing saffron-white-green silk ribbons, crisp 24-spoke Ashoka Chakra, festive petals
// - year2027: Monumental golden 2027 watermark, bursting fireworks, champagne confetti & stardust

export function TempleCardArt({ accent = '#F5C76B' }) {
  return (
    <svg viewBox="0 0 960 540" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="templeSun" cx="50%" cy="62%" r="45%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#EA580C" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm divine radiance */}
      <circle cx="480" cy="335" r="270" fill="url(#templeSun)" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = ((i - 6.5) / 14) * Math.PI * 1.15 - Math.PI / 2;
        return (
          <line
            key={i}
            x1="480"
            y1="340"
            x2={480 + Math.cos(a) * 340}
            y2={340 + Math.sin(a) * 340}
            stroke={accent}
            strokeWidth="1.5"
            opacity="0.1"
          />
        );
      })}

      {/* Grand Temple Shikhara / Gopuram silhouette at bottom horizon */}
      <g fill="#2A0B0E" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2">
        {/* Left flanking mini dome */}
        <path d="M 240 540 L 240 430 L 265 405 L 285 370 L 305 405 L 330 430 L 330 540 Z" />
        {/* Right flanking mini dome */}
        <path d="M 630 540 L 630 430 L 655 405 L 675 370 L 695 405 L 720 430 L 720 540 Z" />
        {/* Central grand shikhara */}
        <path d="M 355 540 L 365 445 L 395 415 L 408 380 L 435 348 L 452 308 L 470 280 L 480 250 L 490 280 L 508 308 L 525 348 L 552 380 L 565 415 L 595 445 L 605 540 Z" />
        {/* Top kalasha spire */}
        <circle cx="480" cy="242" r="6" fill={accent} />
        <path d="M 480 218 L 484 236 L 476 236 Z" fill={accent} />
        {/* Glowing doorway arch */}
        <path d="M 448 540 L 448 485 Q 480 448 512 485 L 512 540 Z" fill="#F59E0B" fillOpacity="0.28" />
        {/* Horizontal tier carvings */}
        {[445, 415, 380, 348].map((y, idx) => (
          <line key={y} x1={380 + idx * 18} y1={y} x2={580 - idx * 18} y2={y} stroke={accent} strokeOpacity="0.4" />
        ))}
      </g>

      {/* Left & Right Carved Temple Pillars */}
      {[42, 918].map((px, i) => (
        <g key={i} transform={`translate(${px}, 0)`}>
          <rect x="-22" y="24" width="44" height="516" fill="#23080B" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
          <rect x="-30" y="24" width="60" height="22" rx="4" fill="#3B0F14" stroke={accent} strokeOpacity="0.7" />
          <rect x="-28" y="492" width="56" height="26" rx="3" fill="#3B0F14" stroke={accent} strokeOpacity="0.7" />
          {[110, 210, 310, 410].map((ly) => (
            <rect key={ly} x="-14" y={ly} width="28" height="4" rx="2" fill={accent} opacity="0.45" />
          ))}
        </g>
      ))}

      {/* Hanging Brass Temple Bells (Ghanti) */}
      {[145, 225, 735, 815].map((bx, i) => {
        const len = i % 2 === 0 ? 78 : 54;
        return (
          <g key={bx} transform={`translate(${bx}, 18)`}>
            <line x1="0" y1="0" x2="0" y2={len} stroke={accent} strokeWidth="1.8" opacity="0.8" />
            <path d={`M -16 ${len + 26} Q -13 ${len + 2} 0 ${len} Q 13 ${len + 2} 16 ${len + 26} Z`} fill={accent} opacity="0.92" />
            <ellipse cx="0" cy={len + 26} rx="16" ry="4" fill="#92400E" />
            <circle cx="0" cy={len + 31} r="4" fill="#FEF08A" />
          </g>
        );
      })}

      {/* Bottom Corner Oil Diyas */}
      {[155, 805].map((dx) => (
        <g key={dx} transform={`translate(${dx}, 500)`}>
          <circle cx="0" cy="-14" r="20" fill="#F97316" opacity="0.28" />
          <path d="M 0 -24 Q 7 -13 0 -6 Q -7 -13 0 -24 Z" fill="#FEF08A" />
          <path d="M -20 -2 Q 0 12 20 -2 Q 16 10 0 12 Q -16 10 -20 -2 Z" fill="#B45309" stroke={accent} />
        </g>
      ))}
    </svg>
  );
}

export function IndiaGateCardArt({ accent = '#F5C76B' }) {
  const bursts = [
    { cx: 185, cy: 135, c: '#F5C76B', r: 46 },
    { cx: 775, cy: 120, c: '#22D3EE', r: 48 },
    { cx: 140, cy: 250, c: '#FB923C', r: 30 },
    { cx: 825, cy: 240, c: '#F472B6', r: 32 },
  ];

  return (
    <svg viewBox="0 0 960 540" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sandstone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6B980" />
          <stop offset="50%" stopColor="#B87A4B" />
          <stop offset="100%" stopColor="#6E3B1E" />
        </linearGradient>
        <linearGradient id="gateHorizon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* Sunset horizon warmth */}
      <rect x="0" y="240" width="960" height="300" fill="url(#gateHorizon)" />

      {/* Festive Fireworks over New Delhi sky */}
      {bursts.map((b, bi) => (
        <g key={bi} transform={`translate(${b.cx}, ${b.cy})`} opacity="0.68">
          <circle r={b.r * 0.14} fill="#FFFFFF" />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 6}
                y1={Math.sin(a) * 6}
                x2={Math.cos(a) * b.r}
                y2={Math.sin(a) * b.r}
                stroke={b.c}
                strokeWidth={i % 2 === 0 ? 1.8 : 1.1}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}

      {/* Iconic India Gate Monumental Silhouette */}
      <g transform="translate(480, 540)" opacity="0.34">
        {/* Top stepped crown & dome */}
        <rect x="-112" y="-332" width="224" height="20" fill="url(#sandstone)" />
        <rect x="-92" y="-354" width="184" height="22" fill="url(#sandstone)" />
        <rect x="-64" y="-368" width="128" height="14" fill="url(#sandstone)" />
        <path d="M -38 -368 Q 0 -392 38 -368 Z" fill={accent} />

        {/* Cornice */}
        <rect x="-132" y="-312" width="264" height="14" fill="#FDE68A" />

        {/* Main monument piers with grand central arch */}
        <path
          d="M -126 0 L -126 -298 L 126 -298 L 126 0 L 58 0 L 58 -155 A 58 76 0 0 0 -58 -155 L -58 0 Z"
          fill="url(#sandstone)"
          stroke={accent}
          strokeWidth="1.5"
        />

        {/* Side decorative recesses */}
        <rect x="-106" y="-235" width="30" height="72" rx="14" fill="#3B1A0D" opacity="0.55" />
        <rect x="76" y="-235" width="30" height="72" rx="14" fill="#3B1A0D" opacity="0.55" />

        {/* Amar Jawan flame glow inside arch */}
        <ellipse cx="0" cy="-12" rx="18" ry="8" fill="#F97316" opacity="0.7" />
        <path d="M 0 -34 Q 8 -18 0 -8 Q -8 -18 0 -34 Z" fill="#FEF08A" />
      </g>

      {/* Subtle Rajpath Trees & Reflecting Pool */}
      <line x1="60" y1="504" x2="900" y2="504" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
      {[85, 130, 175, 220, 740, 785, 830, 875].map((tx) => (
        <circle key={tx} cx={tx} cy="500" r="14" fill="#14532D" opacity="0.55" />
      ))}
      <rect x="330" y="510" width="300" height="14" rx="7" fill="#38BDF8" opacity="0.18" />
    </svg>
  );
}

export function TirangaCardArt() {
  return (
    <svg viewBox="0 0 960 540" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* Flowing Top Saffron Ribbon */}
      <path
        d="M 0 0 L 960 0 L 960 92 Q 700 148 480 86 Q 240 24 0 88 Z"
        fill="#FF9933"
        opacity="0.88"
      />
      <path
        d="M 0 84 Q 240 20 480 82 Q 700 144 960 88 L 960 112 Q 700 168 480 106 Q 240 44 0 108 Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
      <path
        d="M 0 104 Q 240 40 480 102 Q 700 164 960 108 L 960 128 Q 700 184 480 122 Q 240 60 0 124 Z"
        fill="#138808"
        opacity="0.88"
      />

      {/* Flowing Bottom Green & Saffron Ribbon */}
      <path
        d="M 0 436 Q 260 390 480 448 Q 720 508 960 442 L 960 540 L 0 540 Z"
        fill="#138808"
        opacity="0.86"
      />
      <path
        d="M 0 422 Q 260 376 480 434 Q 720 494 960 428 L 960 446 Q 720 512 480 452 Q 260 394 0 440 Z"
        fill="#FFFFFF"
        opacity="0.88"
      />
      <path
        d="M 0 408 Q 260 362 480 420 Q 720 480 960 414 L 960 430 Q 720 496 480 436 Q 260 378 0 424 Z"
        fill="#FF9933"
        opacity="0.72"
      />

      {/* Centered Crisp 24-Spoke Ashoka Chakra Watermark */}
      <g transform="translate(480, 270)" opacity="0.16" stroke="#1E3A8A" fill="none">
        <circle r="136" strokeWidth="7" />
        <circle r="22" fill="#1E3A8A" stroke="none" />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={Math.cos(a) * 20}
              y1={Math.sin(a) * 20}
              x2={Math.cos(a) * 134}
              y2={Math.sin(a) * 134}
              strokeWidth="3.2"
            />
          );
        })}
      </g>

      {/* Festive sparkle confetti dots */}
      {[
        [110, 170, '#FF9933'], [180, 240, '#138808'], [840, 185, '#138808'],
        [780, 255, '#FF9933'], [125, 345, '#F5C76B'], [835, 340, '#F5C76B'],
      ].map(([cx, cy, c], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 5 : 3.5} fill={c} opacity="0.75" />
      ))}
    </svg>
  );
}

export function Year2027CardArt({ accent = '#F5C76B' }) {
  const bursts = [
    { cx: 145, cy: 120, c: '#F5C76B', r: 58 },
    { cx: 815, cy: 118, c: '#22D3EE', r: 62 },
    { cx: 165, cy: 420, c: '#F472B6', r: 46 },
    { cx: 805, cy: 418, c: '#A78BFA', r: 50 },
  ];

  return (
    <svg viewBox="0 0 960 540" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* Monumental glowing 2027 typographic watermark */}
      <text
        x="480"
        y="340"
        textAnchor="middle"
        fill="none"
        stroke={accent}
        strokeWidth="2.2"
        opacity="0.16"
        fontSize="260"
        fontWeight="800"
        fontFamily="Space Grotesk, sans-serif"
        letterSpacing="10"
      >
        2027
      </text>

      {/* Symmetric Fireworks */}
      {bursts.map((b, bi) => (
        <g key={bi} transform={`translate(${b.cx}, ${b.cy})`} opacity="0.72">
          <circle r="5" fill="#FFFFFF" />
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * Math.PI * 2;
            const len = i % 2 === 0 ? b.r : b.r * 0.65;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 8}
                y1={Math.sin(a) * 8}
                x2={Math.cos(a) * len}
                y2={Math.sin(a) * len}
                stroke={b.c}
                strokeWidth={i % 2 === 0 ? 2 : 1.2}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}

      {/* Gold ribbon orbit arc */}
      <ellipse cx="480" cy="270" rx="410" ry="125" transform="rotate(-11 480 270)" fill="none" stroke={accent} strokeOpacity="0.24" strokeWidth="1.5" strokeDasharray="8 8" />

      {/* Confetti sparkles */}
      {Array.from({ length: 30 }, (_, i) => {
        const cx = ((i * 97 + 45) % 880) + 40;
        const cy = ((i * 61 + 30) % 470) + 35;
        const cols = ['#F5C76B', '#22D3EE', '#F472B6', '#FFFFFF', '#A78BFA'];
        return <rect key={i} x={cx} y={cy} width="6" height="3" rx="1.5" fill={cols[i % cols.length]} opacity="0.65" transform={`rotate(${i * 35} ${cx} ${cy})`} />;
      })}
    </svg>
  );
}
