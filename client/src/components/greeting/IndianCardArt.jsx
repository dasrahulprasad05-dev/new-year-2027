// Crisp symmetrical Indian festive SVG artwork:
// Marigold & mango-leaf toran garland, twin banana trees with kalash pots,
// glowing corner diyas, scattered marigold blossoms, and a subtle royal mandala.

export default function IndianCardArt({ accent = '#F5C76B', secondary = '#FB923C', leaf = '#22C55E' }) {
  const toranDrops = [
    { x: 105, y: 42 }, { x: 165, y: 56 }, { x: 225, y: 66 }, { x: 290, y: 70 },
    { x: 355, y: 64 }, { x: 420, y: 52 }, { x: 480, y: 44 }, { x: 540, y: 52 },
    { x: 605, y: 64 }, { x: 670, y: 70 }, { x: 735, y: 66 }, { x: 795, y: 56 },
    { x: 855, y: 42 },
  ];

  const Flower = ({ cx, cy, r = 9, color = secondary, center = '#FEF08A' }) => (
    <g transform={`translate(${cx}, ${cy})`}>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={Math.cos(a) * r * 0.62}
            cy={Math.sin(a) * r * 0.62}
            r={r * 0.48}
            fill={color}
            opacity="0.92"
          />
        );
      })}
      <circle cx={0} cy={0} r={r * 0.36} fill={center} />
    </g>
  );

  const BananaTree = ({ x, flip = false }) => (
    <g transform={`translate(${x}, 540) scale(${flip ? -1 : 1}, 1)`}>
      {/* Trunk */}
      <path
        d="M -10 0 Q -6 -165 -2 -300 L 10 -300 Q 14 -165 18 0 Z"
        fill="#14532D"
        stroke={leaf}
        strokeWidth="1"
        opacity="0.95"
      />
      <path d="M -2 -290 Q 0 -150 2 0" stroke="#86EFAC" strokeWidth="1.2" opacity="0.28" fill="none" />

      {/* Left arching fronds */}
      <path d="M 4 -290 C -35 -330 -95 -315 -118 -270 C -75 -270 -35 -255 4 -275 Z" fill={leaf} opacity="0.88" />
      <path d="M 4 -270 C -48 -285 -115 -245 -130 -185 C -82 -205 -38 -215 4 -250 Z" fill="#16A34A" opacity="0.92" />
      <path d="M 4 -240 C -42 -232 -98 -190 -108 -135 C -68 -160 -32 -175 4 -215 Z" fill={leaf} opacity="0.82" />

      {/* Right arching fronds */}
      <path d="M 4 -295 C 42 -352 108 -342 135 -285 C 88 -282 46 -262 4 -278 Z" fill="#16A34A" opacity="0.92" />
      <path d="M 4 -275 C 55 -302 126 -260 142 -198 C 92 -216 44 -228 4 -255 Z" fill={leaf} opacity="0.88" />
      <path d="M 4 -245 C 48 -244 106 -202 118 -142 C 74 -168 38 -182 4 -220 Z" fill="#15803D" opacity="0.9" />

      {/* Top crown shoot */}
      <path d="M 4 -292 C -8 -350 0 -382 14 -398 C 22 -362 18 -325 4 -292 Z" fill="#4ADE80" opacity="0.9" />

      {/* Hanging banana bunch */}
      <g transform="translate(18, -225) rotate(12)">
        <path d="M 0 0 Q 10 24 4 46" stroke="#854D0E" strokeWidth="3" fill="none" />
        {[0, 12, 24].map((dy) => (
          <path
            key={dy}
            d={`M 2 ${dy} Q 22 ${dy + 6} 18 ${dy + 20} Q 6 ${dy + 12} 2 ${dy} Z`}
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="0.6"
          />
        ))}
      </g>

      {/* Sacred Brass Kalash Pot at base */}
      <g transform="translate(26, -4)">
        {/* Mango leaves in pot */}
        <path d="M 0 -46 C -18 -72 -28 -68 -24 -52 C -14 -48 -6 -46 0 -46 Z" fill={leaf} />
        <path d="M 0 -46 C 18 -72 28 -68 24 -52 C 14 -48 6 -46 0 -46 Z" fill={leaf} />
        <path d="M -8 -48 C -6 -76 6 -76 8 -48 Z" fill="#4ADE80" />
        {/* Coconut */}
        <ellipse cx="0" cy="-49" rx="11" ry="12" fill="#92400E" stroke="#B45309" strokeWidth="1" />
        {/* Brass vessel */}
        <path
          d="M -16 -38 Q -28 -18 -14 0 L 14 0 Q 28 -18 16 -38 Z"
          fill="url(#brassGrad)"
          stroke="#FEF08A"
          strokeWidth="0.9"
        />
        <ellipse cx="0" cy="-38" rx="15" ry="4.5" fill="#FDE047" />
      </g>
    </g>
  );

  const Diya = ({ cx, cy }) => (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="-14" r="18" fill="url(#flameHalo)" />
      <path d="M 0 -24 Q 7 -13 0 -6 Q -7 -13 0 -24 Z" fill="#FEF08A" />
      <path d="M 0 -19 Q 3.5 -12 0 -8 Q -3.5 -12 0 -19 Z" fill="#F97316" />
      <path
        d="M -18 -2 Q 0 12 18 -2 Q 14 10 0 12 Q -14 10 -18 -2 Z"
        fill="#B45309"
        stroke={accent}
        strokeWidth="1"
      />
      <ellipse cx="0" cy="-2" rx="16" ry="3.2" fill="#78350F" />
    </g>
  );

  return (
    <svg
      viewBox="0 0 960 540"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <radialGradient id="flameHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#F97316" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle Royal Mandala / Rangoli behind text */}
      <g transform="translate(480, 275)" opacity="0.14" stroke={accent} fill="none">
        <circle r="195" strokeWidth="1" strokeDasharray="4 6" />
        <circle r="165" strokeWidth="1.2" />
        <circle r="132" strokeWidth="0.8" />
        {Array.from({ length: 16 }, (_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-112"
            rx="18"
            ry="52"
            transform={`rotate(${(i * 360) / 16})`}
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Top Marigold & Mango-Leaf Toran Garland */}
      <path
        d="M 28 24 Q 254 118 480 34 Q 706 118 932 24"
        fill="none"
        stroke={accent}
        strokeWidth="2.4"
        opacity="0.7"
      />
      {/* Mango leaves along toran */}
      {toranDrops.map((pt, idx) => (
        <g key={`leaf-${idx}`}>
          <path
            d={`M ${pt.x} ${pt.y - 6} C ${pt.x - 10} ${pt.y + 18} ${pt.x - 6} ${pt.y + 34} ${pt.x} ${pt.y + 42} C ${pt.x + 6} ${pt.y + 34} ${pt.x + 10} ${pt.y + 18} ${pt.x} ${pt.y - 6} Z`}
            fill={idx % 2 === 0 ? leaf : '#16A34A'}
            opacity="0.92"
          />
          <Flower
            cx={pt.x}
            cy={pt.y + 2}
            r={idx % 2 === 0 ? 11 : 9.5}
            color={idx % 2 === 0 ? '#F97316' : '#FACC15'}
          />
          {/* Hanging bell tassel on alternating drops */}
          {idx % 3 === 1 && (
            <g>
              <line x1={pt.x} y1={pt.y + 12} x2={pt.x} y2={pt.y + 54} stroke={accent} strokeWidth="1.2" />
              <circle cx={pt.x} cy={pt.y + 56} r="4.5" fill={accent} />
            </g>
          )}
        </g>
      ))}

      {/* Twin Traditional Banana Trees framing left & right */}
      <BananaTree x={58} />
      <BananaTree x={902} flip />

      {/* Festive Glowing Diyas & Floor Blossoms */}
      <Diya cx={175} cy={496} />
      <Diya cx={785} cy={496} />
      <Flower cx={228} cy={502} r={10} color="#F97316" />
      <Flower cx={256} cy={508} r={8} color="#FACC15" />
      <Flower cx={732} cy={502} r={10} color="#F97316" />
      <Flower cx={704} cy={508} r={8} color="#FACC15" />
      <Flower cx={480} cy={508} r={9} color="#F43F5E" center="#FDE047" />
      <Flower cx={448} cy={510} r={7} color="#FACC15" />
      <Flower cx={512} cy={510} r={7} color="#FACC15" />
    </svg>
  );
}
