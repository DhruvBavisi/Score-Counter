import { memo } from 'react';
import { motion } from 'motion/react';

type Suit = '♠' | '♥' | '♦' | '♣';

interface FallingCardSpec {
  id: number;
  rank: string;
  suit: Suit;
  pipCount: number;
  left: string;
  scale: number;
  duration: number;
  delay: number;
  driftX: number;
  rotStart: number;
  rotEnd: number;
  rotYEnd: number;
  rotXEnd: number;
  opacity: number;
  blurClass: string;
  zIndex: number;
}

// Accurate mix matching the reference video (number cards with multi-pip faces + court accents)
const FALLING_CARDS: FallingCardSpec[] = [
  // Far depth plane (smaller, stronger depth-of-field blur)
  { id: 1, rank: '7', suit: '♣', pipCount: 7, left: '5%', scale: 0.44, duration: 24, delay: -3, driftX: 24, rotStart: -16, rotEnd: 24, rotYEnd: 180, rotXEnd: 34, opacity: 0.52, blurClass: 'blur-[2.2px]', zIndex: 1 },
  { id: 2, rank: '6', suit: '♥', pipCount: 6, left: '20%', scale: 0.42, duration: 22, delay: -11, driftX: -20, rotStart: 12, rotEnd: -28, rotYEnd: -180, rotXEnd: 26, opacity: 0.48, blurClass: 'blur-[2.4px]', zIndex: 1 },
  { id: 3, rank: '9', suit: '♦', pipCount: 9, left: '39%', scale: 0.4, duration: 26, delay: -7, driftX: 16, rotStart: -8, rotEnd: 22, rotYEnd: 160, rotXEnd: -22, opacity: 0.44, blurClass: 'blur-[2.4px]', zIndex: 1 },
  { id: 4, rank: '4', suit: '♠', pipCount: 4, left: '58%', scale: 0.46, duration: 21, delay: -15, driftX: -18, rotStart: 18, rotEnd: -18, rotYEnd: -150, rotXEnd: 28, opacity: 0.48, blurClass: 'blur-[2.2px]', zIndex: 1 },
  { id: 5, rank: '6', suit: '♦', pipCount: 6, left: '75%', scale: 0.44, duration: 25, delay: -4, driftX: 22, rotStart: -22, rotEnd: 14, rotYEnd: 170, rotXEnd: -26, opacity: 0.48, blurClass: 'blur-[2.2px]', zIndex: 1 },
  { id: 6, rank: '5', suit: '♥', pipCount: 5, left: '90%', scale: 0.46, duration: 23, delay: -18, driftX: -24, rotStart: 10, rotEnd: -26, rotYEnd: -175, rotXEnd: 30, opacity: 0.5, blurClass: 'blur-[2px]', zIndex: 1 },

  // Mid depth plane (crisp sharp white tumbling cards with accurate multi-pip layouts)
  { id: 7, rank: '8', suit: '♠', pipCount: 8, left: '11%', scale: 0.74, duration: 15.5, delay: -2, driftX: 30, rotStart: -18, rotEnd: 20, rotYEnd: 360, rotXEnd: 40, opacity: 0.92, blurClass: '', zIndex: 2 },
  { id: 8, rank: '9', suit: '♥', pipCount: 9, left: '29%', scale: 0.68, duration: 17.5, delay: -9, driftX: -24, rotStart: 14, rotEnd: -24, rotYEnd: -360, rotXEnd: -34, opacity: 0.84, blurClass: '', zIndex: 2 },
  { id: 9, rank: '7', suit: '♣', pipCount: 7, left: '48%', scale: 0.64, duration: 18.5, delay: -14, driftX: 18, rotStart: -12, rotEnd: 24, rotYEnd: 360, rotXEnd: 26, opacity: 0.66, blurClass: 'blur-[0.3px]', zIndex: 2 },
  { id: 10, rank: '6', suit: '♦', pipCount: 6, left: '68%', scale: 0.7, duration: 16.5, delay: -6, driftX: -28, rotStart: 18, rotEnd: -18, rotYEnd: -360, rotXEnd: 36, opacity: 0.86, blurClass: '', zIndex: 2 },
  { id: 11, rank: '10', suit: '♠', pipCount: 10, left: '83%', scale: 0.76, duration: 14.5, delay: -12, driftX: -22, rotStart: -14, rotEnd: 22, rotYEnd: 360, rotXEnd: -36, opacity: 0.9, blurClass: '', zIndex: 2 },
  { id: 12, rank: 'A', suit: '♦', pipCount: 1, left: '2%', scale: 0.66, duration: 17, delay: -16, driftX: 26, rotStart: 22, rotEnd: -16, rotYEnd: 360, rotXEnd: 32, opacity: 0.82, blurClass: '', zIndex: 2 },

  // Near foreground plane (larger soft-blurred cards framing the edges)
  { id: 13, rank: '8', suit: '♠', pipCount: 8, left: '-3%', scale: 1.06, duration: 13, delay: -5, driftX: 40, rotStart: -14, rotEnd: 16, rotYEnd: 180, rotXEnd: 22, opacity: 0.72, blurClass: 'blur-[1.2px]', zIndex: 3 },
  { id: 14, rank: '9', suit: '♦', pipCount: 9, left: '87%', scale: 1.0, duration: 14, delay: -10, driftX: -38, rotStart: 16, rotEnd: -18, rotYEnd: -180, rotXEnd: -24, opacity: 0.68, blurClass: 'blur-[1.2px]', zIndex: 3 },
  { id: 15, rank: '2', suit: '♣', pipCount: 2, left: '16%', scale: 0.92, duration: 15, delay: -13.5, driftX: 30, rotStart: -24, rotEnd: 12, rotYEnd: 180, rotXEnd: 20, opacity: 0.54, blurClass: 'blur-[1.5px]', zIndex: 3 },
  { id: 16, rank: '7', suit: '♥', pipCount: 7, left: '73%', scale: 0.94, duration: 14.5, delay: -1, driftX: -32, rotStart: 20, rotEnd: -14, rotYEnd: -180, rotXEnd: -20, opacity: 0.54, blurClass: 'blur-[1.5px]', zIndex: 3 },
];

// Coordinates [x%, y%] for authentic playing-card pip patterns
const PIP_LAYOUTS: Record<number, Array<[number, number, boolean?]>> = {
  1: [[50, 50]],
  2: [[50, 26], [50, 74, true]],
  4: [[32, 26], [68, 26], [32, 74, true], [68, 74, true]],
  5: [[32, 26], [68, 26], [50, 50], [32, 74, true], [68, 74, true]],
  6: [[32, 24], [68, 24], [32, 50], [68, 50], [32, 76, true], [68, 76, true]],
  7: [[32, 23], [68, 23], [50, 36], [32, 50], [68, 50], [32, 77, true], [68, 77, true]],
  8: [[32, 22], [68, 22], [50, 35], [32, 50], [68, 50], [50, 65, true], [32, 78, true], [68, 78, true]],
  9: [[30, 20], [70, 20], [30, 40], [70, 40], [50, 50], [30, 60, true], [70, 60, true], [30, 80, true], [70, 80, true]],
  10: [[30, 19], [70, 19], [50, 31], [30, 40], [70, 40], [30, 60, true], [70, 60, true], [50, 69, true], [30, 81, true], [70, 81, true]],
};

function MiniPlayingCard({
  rank,
  suit,
  pipCount,
}: {
  rank: string;
  suit: Suit;
  pipCount: number;
}) {
  const isRed = suit === '♥' || suit === '♦';
  const colorClass = isRed ? 'text-[#cc1b32]' : 'text-[#111318]';
  const pips = PIP_LAYOUTS[pipCount] ?? PIP_LAYOUTS[1];

  return (
    <div
      className="relative w-[82px] h-[116px] rounded-[9px]"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Front Face: authentic crisp white card stock with subtle linen weave */}
      <div
        className="absolute inset-0 rounded-[9px] bg-gradient-to-br from-[#ffffff] via-[#f7f6f2] to-[#e4e1d9] border border-white/90 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.8)] overflow-hidden"
        style={{
          backfaceVisibility: 'hidden',
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.014) 0px, rgba(0,0,0,0.014) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.014) 0px, rgba(0,0,0,0.014) 1px, transparent 1px, transparent 3px), linear-gradient(135deg, #ffffff 0%, #f5f3ee 55%, #e3e0d8 100%)',
        }}
      >
        {/* Top-left rank & suit */}
        <div className={`absolute top-1 left-1.5 leading-[0.95] text-center font-bold ${colorClass}`}>
          <div className="text-[11px] font-serif tracking-tighter">{rank}</div>
          <div className="text-[9px]">{suit}</div>
        </div>

        {/* Center multi-pip layout */}
        <div className="absolute inset-x-3 inset-y-2.5">
          {pips.map(([px, py, inverted], i) => (
            <span
              key={i}
              style={{
                left: `${px}%`,
                top: `${py}%`,
                transform: `translate(-50%, -50%) ${inverted ? 'rotate(180deg)' : ''}`,
              }}
              className={`absolute leading-none select-none ${colorClass} ${
                pipCount === 1 ? 'text-[30px]' : 'text-[11px]'
              }`}
            >
              {suit}
            </span>
          ))}
        </div>

        {/* Bottom-right inverted rank & suit */}
        <div className={`absolute bottom-1 right-1.5 leading-[0.95] text-center font-bold rotate-180 ${colorClass}`}>
          <div className="text-[11px] font-serif tracking-tighter">{rank}</div>
          <div className="text-[9px]">{suit}</div>
        </div>
      </div>

      {/* Back Face: deep violet-indigo ornamental filigree */}
      <div
        className="absolute inset-0 rounded-[9px] bg-gradient-to-br from-[#23144a] via-[#130b2a] to-[#080412] border border-amber-200/40 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.85)] p-1.5"
        style={{
          transform: 'rotateY(180deg)',
          backfaceVisibility: 'hidden',
        }}
      >
        <div className="w-full h-full rounded-[5px] border border-amber-200/35 flex items-center justify-center bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.04)_0px,rgba(255,255,255,0.04)_2px,transparent_2px,transparent_6px)]">
          <span className="text-[10px] text-amber-200/75">✦</span>
        </div>
      </div>
    </div>
  );
}

export const FallingCardsBackground = memo(function FallingCardsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 bg-[#020106]"
    >
      {/* 1. Reference-accurate deep royal violet-indigo radial base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_72%_at_50%_0%,#3b2478_0%,#1c113d_36%,#0a0618_68%,#020105_100%)]" />

      {/* 2. Ornate Victorian / Damask S-curve filigree wallpaper matching the reference video */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 34%, black 25%, transparent 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 34%, black 25%, transparent 92%)',
        }}
      >
        <defs>
          <pattern
            id="damask-reference"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke="#8b7ad8" strokeWidth="1.25">
              {/* Central diamond flourish */}
              <path d="M80 18 C100 36, 118 52, 80 80 C42 52, 60 36, 80 18 Z" />
              <path d="M80 142 C100 124, 118 108, 80 80 C42 108, 60 124, 80 142 Z" />
              {/* Sweeping baroque side curls */}
              <path d="M80 80 C55 62, 32 40, 18 80 C32 120, 55 98, 80 80 Z" />
              <path d="M80 80 C105 62, 128 40, 142 80 C128 120, 105 98, 80 80 Z" />
              {/* Secondary scroll vines */}
              <path d="M22 22 C42 6, 62 32, 80 18 C98 32, 118 6, 138 22" opacity="0.7" />
              <path d="M22 138 C42 154, 62 128, 80 142 C98 128, 118 154, 138 138" opacity="0.7" />
              <path d="M22 22 C6 42, 32 62, 18 80 C32 98, 6 118, 22 138" opacity="0.7" />
              <path d="M138 22 C154 42, 128 62, 142 80 C128 98, 154 118, 138 138" opacity="0.7" />
              {/* Delicate center rosette */}
              <circle cx="80" cy="80" r="8" />
              <circle cx="80" cy="80" r="2.5" fill="#8b7ad8" />
              <circle cx="0" cy="0" r="18" opacity="0.55" />
              <circle cx="160" cy="0" r="18" opacity="0.55" />
              <circle cx="0" cy="160" r="18" opacity="0.55" />
              <circle cx="160" cy="160" r="18" opacity="0.55" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#damask-reference)" />
      </svg>

      {/* 3. Bright Top-Center White-Lavender Volumetric Spotlight & Fanning God Rays */}
      <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[56vw] max-w-[420px] h-[36vh] rounded-full bg-white/[0.34] blur-[75px]" />
      <div className="absolute -top-[12%] left-1/2 -translate-x-1/2 w-[82vw] max-w-[700px] h-[54vh] rounded-full bg-[#b7a3ff]/[0.2] blur-[110px]" />
      <div className="absolute -top-[6%] left-[47%] -translate-x-1/2 w-[16vw] max-w-[140px] h-[95vh] -rotate-[24deg] origin-top bg-gradient-to-b from-white/[0.22] via-violet-200/[0.06] to-transparent blur-[28px]" />
      <div className="absolute -top-[6%] left-[50%] -translate-x-1/2 w-[14vw] max-w-[120px] h-[98vh] origin-top bg-gradient-to-b from-white/[0.26] via-violet-200/[0.07] to-transparent blur-[24px]" />
      <div className="absolute -top-[6%] left-[53%] -translate-x-1/2 w-[16vw] max-w-[140px] h-[95vh] rotate-[24deg] origin-top bg-gradient-to-b from-white/[0.22] via-violet-200/[0.06] to-transparent blur-[28px]" />

      {/* 4. Tumbling 3D White Playing Cards across 3 Depth Planes */}
      <div
        className="absolute inset-0"
        style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
      >
        {FALLING_CARDS.map((card) => (
          <motion.div
            key={card.id}
            initial={{
              y: '-24vh',
              x: 0,
              rotateZ: card.rotStart,
              rotateY: 0,
              rotateX: 0,
              opacity: 0,
            }}
            animate={{
              y: '118vh',
              x: [0, card.driftX, -card.driftX * 0.4, 0],
              rotateZ: [card.rotStart, card.rotEnd],
              rotateY: [0, card.rotYEnd],
              rotateX: [0, card.rotXEnd, -card.rotXEnd * 0.55],
              opacity: [0, card.opacity, card.opacity, 0],
            }}
            transition={{
              duration: card.duration,
              delay: card.delay,
              repeat: Infinity,
              ease: 'linear',
              times: [0, 0.08, 0.88, 1],
            }}
            style={{
              left: card.left,
              scale: card.scale,
              zIndex: card.zIndex,
              transformStyle: 'preserve-3d',
              willChange: 'transform, opacity',
            }}
            className={`absolute top-0 ${card.blurClass}`}
          >
            <MiniPlayingCard
              rank={card.rank}
              suit={card.suit}
              pipCount={card.pipCount}
            />
          </motion.div>
        ))}
      </div>

      {/* 5. Deep Black Vignette along bottom & outer corners matching reference */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_68%_at_50%_40%,transparent_28%,rgba(2,1,5,0.88)_100%)]" />
    </div>
  );
});
