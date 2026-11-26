import type { JigsawArtId } from '../utils/jigsaw';

interface JigsawArtSvgProps {
  artId: JigsawArtId;
  cols: number;
  rows: number;
  /** When omitted, renders the complete full image; when set, crops to that piece index */
  pieceIndex?: number;
  className?: string;
}

/**
 * Renders 4 crisp 16-bit pixel-art vector illustrations scaled cleanly to 4×2, 4×4 or 4×6.
 * Every cell has distinct color blocks, landmarks, and diagonal lines so no two tiles are ambiguous.
 */
function ArtScene({ artId, w, h }: { artId: JigsawArtId; w: number; h: number }) {
  const sy = h / 400; // Vertical scale relative to 400x400 base composition

  if (artId === 'castle') {
    return (
      <g>
        {/* Layered Sunset Sky */}
        <rect x="0" y="0" width={w} height={h * 0.28} fill="#1E1B4B" />
        <rect x="0" y={h * 0.28} width={w} height={h * 0.22} fill="#4C1D95" />
        <rect x="0" y={h * 0.5} width={w} height={h * 0.2} fill="#BE185D" />
        <rect x="0" y={h * 0.66} width={w} height={h * 0.14} fill="#F97316" />

        {/* Pixel Stars */}
        <rect x="34" y={28 * sy} width="10" height={10 * sy} fill="#FEF08A" />
        <rect x="122" y={54 * sy} width="8" height={8 * sy} fill="#FDE047" />
        <rect x="276" y={32 * sy} width="10" height={10 * sy} fill="#E0F2FE" />
        <rect x="352" y={68 * sy} width="8" height={8 * sy} fill="#FEF08A" />

        {/* Big Pixel Sun (Left-Center) */}
        <circle cx="96" cy={112 * sy} r={44 * Math.min(1, sy * 1.15)} fill="#FACC15" />
        <circle cx="96" cy={112 * sy} r={28 * Math.min(1, sy * 1.15)} fill="#FEF08A" />

        {/* Pixel Cloud Right */}
        <rect x="255" y={88 * sy} width="96" height={24 * sy} fill="#F9A8D4" />
        <rect x="275" y={70 * sy} width="54" height={22 * sy} fill="#FBCFE8" />

        {/* Distant Mountains */}
        <polygon points={`0,${h * 0.72} 95,${h * 0.42} 195,${h * 0.72}`} fill="#312E81" />
        <polygon points={`180,${h * 0.72} 310,${h * 0.36} 400,${h * 0.72}`} fill="#3730A3" />
        <polygon points={`284,${h * 0.44} 310,${h * 0.36} 336,${h * 0.44}`} fill="#E0E7FF" />

        {/* 16-bit Castle Silhouette & Towers */}
        {/* Left Tower */}
        <rect x="76" y={176 * sy} width="52" height={138 * sy} fill="#94A3B8" />
        <rect x="76" y={176 * sy} width="16" height={138 * sy} fill="#CBD5E1" />
        <polygon points={`68,${176 * sy} 102,${124 * sy} 136,${176 * sy}`} fill="#E11D48" />
        <rect x="96" y={208 * sy} width="14" height={26 * sy} fill="#FDE047" />

        {/* Center Keep */}
        <rect x="128" y={206 * sy} width="144" height={108 * sy} fill="#64748B" />
        <rect x="140" y={188 * sy} width="24" height={20 * sy} fill="#94A3B8" />
        <rect x="188" y={188 * sy} width="24" height={20 * sy} fill="#94A3B8" />
        <rect x="236" y={188 * sy} width="24" height={20 * sy} fill="#94A3B8" />
        {/* Flag */}
        <rect x="198" y={136 * sy} width="5" height={54 * sy} fill="#F8FAFC" />
        <polygon points={`203,${136 * sy} 244,${148 * sy} 203,${162 * sy}`} fill="#22D3EE" />
        {/* Gate */}
        <rect x="174" y={248 * sy} width="52" height={66 * sy} fill="#451A03" />
        <rect x="182" y={256 * sy} width="36" height={58 * sy} fill="#78350F" />

        {/* Right Tower */}
        <rect x="272" y={162 * sy} width="54" height={152 * sy} fill="#94A3B8" />
        <rect x="308" y={162 * sy} width="18" height={152 * sy} fill="#475569" />
        <polygon points={`264,${162 * sy} 299,${108 * sy} 334,${162 * sy}`} fill="#0284C7" />
        <rect x="292" y={196 * sy} width="14" height={26 * sy} fill="#FDE047" />

        {/* Green Foreground Hill & Cobblestone Path */}
        <rect x="0" y={306 * sy} width={w} height={94 * sy} fill="#15803D" />
        <rect x="0" y={306 * sy} width={w} height={18 * sy} fill="#22C55E" />
        <polygon points={`174,${314 * sy} 226,${314 * sy} 274,${h} 126,${h}`} fill="#D97706" />
        <polygon points={`186,${314 * sy} 214,${314 * sy} 246,${h} 154,${h}`} fill="#F59E0B" />
        {/* Bushes & Flowers */}
        <rect x="22" y={332 * sy} width="56" height={34 * sy} fill="#166534" />
        <rect x="34" y={342 * sy} width="10" height={10 * sy} fill="#FB7185" />
        <rect x="58" y={348 * sy} width="10" height={10 * sy} fill="#FACC15" />
        <rect x="316" y={336 * sy} width="64" height={32 * sy} fill="#166534" />
        <rect x="330" y={344 * sy} width="10" height={10 * sy} fill="#38BDF8" />
        <rect x="356" y={350 * sy} width="10" height={10 * sy} fill="#FACC15" />
      </g>
    );
  }

  if (artId === 'rocket') {
    return (
      <g>
        {/* Deep Space Gradient Bands */}
        <rect x="0" y="0" width={w} height={h} fill="#0B1120" />
        <rect x="0" y={h * 0.25} width={w} height={h * 0.3} fill="#172554" opacity="0.65" />
        <rect x="0" y={h * 0.55} width={w} height={h * 0.25} fill="#311042" opacity="0.6" />

        {/* Colorful Nebula Stripes */}
        <polygon points={`0,${70 * sy} ${w},${180 * sy} ${w},${250 * sy} 0,${140 * sy}`} fill="#7C3AED" opacity="0.35" />
        <polygon points={`0,${230 * sy} ${w},${120 * sy} ${w},${170 * sy} 0,${280 * sy}`} fill="#06B6D4" opacity="0.28" />

        {/* Saturn Planet (Top Left) */}
        <circle cx="78" cy={88 * sy} r={34 * Math.min(1, sy * 1.1)} fill="#F97316" />
        <ellipse
          cx="78"
          cy={88 * sy}
          rx="58"
          ry={12 * sy}
          fill="none"
          stroke="#FDE047"
          strokeWidth="6"
          transform={`rotate(-18 78 ${88 * sy})`}
        />

        {/* Teal Moon (Bottom Right) */}
        <circle cx="332" cy={306 * sy} r={42 * Math.min(1, sy * 1.1)} fill="#10B981" />
        <circle cx="318" cy={294 * sy} r={10 * Math.min(1, sy * 1.1)} fill="#059669" />
        <circle cx="346" cy={320 * sy} r={14 * Math.min(1, sy * 1.1)} fill="#047857" />

        {/* Stars & Comets */}
        <rect x="292" y={42 * sy} width="12" height={12 * sy} fill="#FACC15" />
        <rect x="352" y={108 * sy} width="10" height={10 * sy} fill="#38BDF8" />
        <rect x="44" y={258 * sy} width="10" height={10 * sy} fill="#F472B6" />
        <rect x="88" y={336 * sy} width="12" height={12 * sy} fill="#FDE047" />
        <rect x="260" y={182 * sy} width="8" height={8 * sy} fill="#FFFFFF" />

        {/* 16-bit Retro Rocket Ship (Center) */}
        {/* Thruster Flame */}
        <polygon points={`174,${290 * sy} 226,${290 * sy} 200,${384 * sy}`} fill="#F97316" />
        <polygon points={`186,${290 * sy} 214,${290 * sy} 200,${354 * sy}`} fill="#FACC15" />
        {/* Fins */}
        <polygon points={`154,${212 * sy} 112,${286 * sy} 154,${282 * sy}`} fill="#E11D48" />
        <polygon points={`246,${212 * sy} 288,${286 * sy} 246,${282 * sy}`} fill="#E11D48" />
        {/* Fuselage */}
        <rect x="154" y={118 * sy} width="92" height={172 * sy} fill="#E2E8F0" />
        <rect x="218" y={118 * sy} width="28" height={172 * sy} fill="#94A3B8" />
        {/* Nose Cone */}
        <polygon points={`154,${118 * sy} 200,${36 * sy} 246,${118 * sy}`} fill="#EF4444" />
        <polygon points={`200,${36 * sy} 246,${118 * sy} 212,${118 * sy}`} fill="#B91C1C" />
        {/* Porthole Window */}
        <circle cx="200" cy={180 * sy} r={26 * Math.min(1, sy * 1.1)} fill="#1E293B" />
        <circle cx="200" cy={180 * sy} r={18 * Math.min(1, sy * 1.1)} fill="#38BDF8" />
        <rect x="190" y={168 * sy} width="10" height={10 * sy} fill="#E0F2FE" />
        {/* Accent Stripe */}
        <rect x="154" y={244 * sy} width="92" height={18 * sy} fill="#F59E0B" />
      </g>
    );
  }

  if (artId === 'lighthouse') {
    return (
      <g>
        {/* Bright Coastal Sky */}
        <rect x="0" y="0" width={w} height={h * 0.56} fill="#0284C7" />
        <rect x="0" y={h * 0.34} width={w} height={h * 0.24} fill="#38BDF8" />
        <rect x="0" y={h * 0.48} width={w} height={h * 0.12} fill="#BAE6FD" />

        {/* Rainbow Arc */}
        <path
          d={`M 24 ${230 * sy} Q 150 ${20 * sy} 310 ${220 * sy}`}
          fill="none"
          stroke="#F43F5E"
          strokeWidth="12"
          opacity="0.7"
        />
        <path
          d={`M 36 ${230 * sy} Q 150 ${38 * sy} 298 ${220 * sy}`}
          fill="none"
          stroke="#FACC15"
          strokeWidth="12"
          opacity="0.7"
        />
        <path
          d={`M 48 ${230 * sy} Q 150 ${56 * sy} 286 ${220 * sy}`}
          fill="none"
          stroke="#10B981"
          strokeWidth="12"
          opacity="0.7"
        />

        {/* Sun Top Right */}
        <circle cx="332" cy={72 * sy} r={32 * Math.min(1, sy * 1.1)} fill="#FDE047" />

        {/* Light Beam from Lighthouse */}
        <polygon points={`224,${106 * sy} 0,${40 * sy} 0,${154 * sy}`} fill="#FEF08A" opacity="0.38" />

        {/* Ocean Bands */}
        <rect x="0" y={232 * sy} width={w} height={168 * sy} fill="#0369A1" />
        <rect x="0" y={278 * sy} width={w} height={122 * sy} fill="#075985" />
        {/* Waves */}
        <rect x="26" y={260 * sy} width="64" height={10 * sy} fill="#7DD3FC" />
        <rect x="118" y={346 * sy} width="78" height={10 * sy} fill="#38BDF8" />
        <rect x="292" y={362 * sy} width="74" height={10 * sy} fill="#7DD3FC" />

        {/* Sailboat Left */}
        <polygon points={`36,${296 * sy} 126,${296 * sy} 112,${326 * sy} 50,${326 * sy}`} fill="#B45309" />
        <polygon points={`78,${292 * sy} 78,${216 * sy} 126,${286 * sy}`} fill="#F8FAFC" />
        <polygon points={`72,${292 * sy} 72,${234 * sy} 38,${286 * sy}`} fill="#FDE047" />

        {/* Rocky Island Right */}
        <polygon points={`182,${316 * sy} 246,${254 * sy} 352,${264 * sy} 390,${316 * sy}`} fill="#65A30D" />
        <polygon points={`172,${316 * sy} 396,${316 * sy} 376,${348 * sy} 196,${348 * sy}`} fill="#78716C" />

        {/* Striped Lighthouse Tower */}
        <polygon points={`242,${268 * sy} 254,${120 * sy} 302,${120 * sy} 314,${268 * sy}`} fill="#F8FAFC" />
        <rect x="252" y={148 * sy} width="52" height={28 * sy} fill="#EF4444" />
        <rect x="248" y={204 * sy} width="60" height={28 * sy} fill="#EF4444" />
        {/* Lantern Room */}
        <rect x="246" y={84 * sy} width="64" height={36 * sy} fill="#FACC15" />
        <rect x="240" y={116 * sy} width="76" height={10 * sy} fill="#1E293B" />
        <polygon points={`242,${84 * sy} 278,${48 * sy} 314,${84 * sy}`} fill="#DC2626" />
        {/* Door */}
        <rect x="268" y={236 * sy} width="20" height={32 * sy} fill="#1E293B" />
      </g>
    );
  }

  // 'temple' (Templo Esmeralda 16-bit)
  return (
    <g>
      {/* Jungle Dawn Sky */}
      <rect x="0" y="0" width={w} height={h * 0.45} fill="#0F766E" />
      <rect x="0" y={h * 0.35} width={w} height={h * 0.35} fill="#14B8A6" />
      <rect x="0" y={h * 0.65} width={w} height={h * 0.35} fill="#14532D" />

      {/* Giant Golden Sun */}
      <circle cx="200" cy={112 * sy} r={54 * Math.min(1, sy * 1.1)} fill="#F59E0B" />
      <circle cx="200" cy={112 * sy} r={36 * Math.min(1, sy * 1.1)} fill="#FDE047" />

      {/* Hanging Vines Top Corners */}
      <rect x="20" y="0" width="16" height={132 * sy} fill="#166534" />
      <rect x="52" y="0" width="12" height={86 * sy} fill="#22C55E" />
      <rect x="358" y="0" width="18" height={144 * sy} fill="#166534" />
      <rect x="326" y="0" width="12" height={96 * sy} fill="#22C55E" />

      {/* Stepped Maya/Pixel Pyramid */}
      <rect x="44" y={286 * sy} width="312" height={54 * sy} fill="#B45309" />
      <rect x="78" y={236 * sy} width="244" height={52 * sy} fill="#D97706" />
      <rect x="114" y={188 * sy} width="172" height={50 * sy} fill="#F59E0B" />
      <rect x="150" y={140 * sy} width="100" height={50 * sy} fill="#FBBF24" />

      {/* Center Staircase */}
      <rect x="176" y={176 * sy} width="48" height={164 * sy} fill="#78350F" />
      <rect x="184" y={196 * sy} width="32" height={12 * sy} fill="#FDE68A" />
      <rect x="184" y={224 * sy} width="32" height={12 * sy} fill="#FDE68A" />
      <rect x="184" y={252 * sy} width="32" height={12 * sy} fill="#FDE68A" />
      <rect x="184" y={280 * sy} width="32" height={12 * sy} fill="#FDE68A" />
      <rect x="184" y={308 * sy} width="32" height={12 * sy} fill="#FDE68A" />

      {/* Glowing Emerald Gem at Temple Top */}
      <polygon
        points={`200,${94 * sy} 224,${124 * sy} 200,${154 * sy} 176,${124 * sy}`}
        fill="#34D399"
        stroke="#ECFDF5"
        strokeWidth="4"
      />

      {/* River & Palms Bottom */}
      <rect x="0" y={340 * sy} width={w} height={60 * sy} fill="#0284C7" />
      <rect x="40" y={356 * sy} width="78" height={10 * sy} fill="#7DD3FC" />
      <rect x="278" y={368 * sy} width="86" height={10 * sy} fill="#7DD3FC" />

      {/* Left & Right Tropical Trees */}
      <rect x="18" y={230 * sy} width="18" height={110 * sy} fill="#713F12" />
      <circle cx="28" cy={218 * sy} r={34 * Math.min(1, sy * 1.1)} fill="#16A34A" />
      <rect x="364" y={222 * sy} width="18" height={118 * sy} fill="#713F12" />
      <circle cx="372" cy={210 * sy} r={36 * Math.min(1, sy * 1.1)} fill="#22C55E" />
    </g>
  );
}

export function JigsawArtSvg({
  artId,
  cols,
  rows,
  pieceIndex,
  className = 'h-full w-full block',
}: JigsawArtSvgProps) {
  const fullW = cols * 100;
  const fullH = rows * 100;

  let viewBox = `0 0 ${fullW} ${fullH}`;
  if (pieceIndex !== undefined) {
    const col = pieceIndex % cols;
    const row = Math.floor(pieceIndex / cols);
    viewBox = `${col * 100} ${row * 100} 100 100`;
  }

  return (
    <svg
      viewBox={viewBox}
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <ArtScene artId={artId} w={fullW} h={fullH} />
    </svg>
  );
}
