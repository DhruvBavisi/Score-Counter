import { useState } from 'react';
import { type LucideIcon } from 'lucide-react';
import { motion, type MotionValue, useTransform } from 'motion/react';

export interface DeckCardConfig {
  id: string;
  rank: string;
  suit: '♠' | '♦' | '♣' | '♥';
  title: string;
  subtitle: string;
  badge?: string;
  icon: LucideIcon;
  route: string;
  theme: 'sapphire' | 'champagne' | 'pearl' | 'midnight';
}

interface DeckCard3DProps {
  card: DeckCardConfig;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onSelect: (route: string) => void;
}

// Target 2x2 luxury fan slots (x in %, y in px) dead-center around the viewport origin
const FINAL_SLOTS = [
  { x: -56, y: -114, rot: -5 }, // Top-left (J♥)
  { x: 56, y: -114, rot: 5 },   // Top-right (Q♣)
  { x: -56, y: 114, rot: 4 },   // Bottom-left (K♦)
  { x: 56, y: 114, rot: -4 },   // Bottom-right (A♠)
];

export function DeckCard3D({
  card,
  index,
  total,
  progress,
  onSelect,
}: DeckCard3DProps) {
  const Icon = card.icon;
  const [isHovered, setIsHovered] = useState(false);
  const slot = FINAL_SLOTS[index] ?? { x: 0, y: 0, rot: 0 };
  const isRed = card.suit === '♥' || card.suit === '♦';
  const inkClass = isRed ? 'text-[#c21a33]' : 'text-[#11131a]';
  const badgeClass = isRed
    ? 'bg-[#c21a33]/10 text-[#a3142a] border-[#c21a33]/25'
    : 'bg-[#11131a]/10 text-[#11131a] border-[#11131a]/20';

  // Staggered emergence from the opening tuck box (0.14 → 0.88)
  const start = 0.14 + index * 0.055;
  const peak = start + 0.28;
  const end = Math.min(0.95, start + 0.56);

  const opacity = useTransform(progress, [start - 0.06, start + 0.08], [0, 1]);
  const pointerEvents = useTransform(progress, (v) =>
    v > start + 0.02 ? 'auto' : 'none'
  );
  const scale = useTransform(
    progress,
    [start - 0.05, peak, end],
    [0.62, 0.9, 1]
  );

  // Rise out of the box, then glide gently down/outward like real falling cards
  const x = useTransform(
    progress,
    [start, peak, end],
    ['0%', `${slot.x * 0.68}%`, `${slot.x}%`]
  );
  const y = useTransform(
    progress,
    [start, peak, end],
    [10, -148 + index * 14, slot.y]
  );

  const centerDir = index % 2 === 0 ? -1 : 1;
  const rotateZ = useTransform(
    progress,
    [start, peak, end],
    [0, centerDir * (14 - (total - index)), slot.rot]
  );
  const rotateY = useTransform(
    progress,
    [start, peak, end],
    [centerDir * 24, centerDir * -14, 0]
  );
  const rotateX = useTransform(progress, [start, peak, end], [32, 12, 0]);

  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ zIndex: isHovered ? 60 : index + 20, transformStyle: 'preserve-3d' }}
    >
      {/* Outer layer owns scroll-driven 3D MotionValues only */}
      <motion.div
        style={{
          opacity,
          pointerEvents,
          scale,
          x,
          y,
          rotateZ,
          rotateY,
          rotateX,
          transformPerspective: 1200,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        {/* Inner button owns hover/tap gestures only — never collides with scroll MotionValues */}
        <motion.button
          type="button"
          onClick={() => onSelect(card.route)}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          aria-label={`${card.title} — ${card.subtitle}`}
          whileHover={{ y: -10, scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          style={{
            // Authentic white linen playing-card stock texture + subtle layered edge thickness
            backgroundImage: [
              'repeating-linear-gradient(0deg, rgba(17,24,39,0.022) 0px, rgba(17,24,39,0.022) 1px, transparent 1px, transparent 4px)',
              'repeating-linear-gradient(90deg, rgba(17,24,39,0.022) 0px, rgba(17,24,39,0.022) 1px, transparent 1px, transparent 4px)',
              'linear-gradient(145deg, #ffffff 0%, #f8f6f1 52%, #e9e5dc 100%)',
            ].join(', '),
            boxShadow:
              '0 1px 0 #d9d4c9, 0 2px 0 #c9c3b6, 0 3px 0 #b8b1a3, 0 24px 48px -12px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
          }}
          className={[
            'group relative',
            'w-[clamp(142px,40vw,184px)] h-[clamp(192px,52vw,246px)]',
            'rounded-[16px] border border-[#dad6cc] p-3.5 sm:p-4 flex flex-col justify-between text-left',
            'cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
            'overflow-hidden',
          ].join(' ')}
        >
      {/* Subtle diagonal gloss sheen across the linen stock */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/75 via-transparent to-black/[0.04]" />

      {/* Classic inner playing-card hairline border */}
      <div
        className={`pointer-events-none absolute inset-2.5 rounded-[10px] border ${
          isRed ? 'border-[#c21a33]/22' : 'border-[#11131a]/16'
        }`}
      />

      {/* Top corner rank & suit */}
      <div className="relative flex items-start justify-between">
        <div className={`leading-[0.95] text-center ${inkClass}`}>
          <div className="font-serif text-lg sm:text-xl font-bold tracking-tight">
            {card.rank}
          </div>
          <div className="text-sm sm:text-base mt-0.5">{card.suit}</div>
        </div>
        {card.badge && (
          <span
            className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-[0.14em] border ${badgeClass}`}
          >
            {card.badge}
          </span>
        )}
      </div>

      {/* Center crisp embossed emblem */}
      <div className="relative flex flex-col items-center text-center my-auto px-1">
        <div
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110 ${
            isRed
              ? 'bg-[#c21a33]/[0.08] text-[#c21a33] ring-1 ring-[#c21a33]/25'
              : 'bg-[#11131a]/[0.07] text-[#11131a] ring-1 ring-[#11131a]/20'
          }`}
        >
          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <h3 className={`font-display text-xs sm:text-sm font-bold tracking-wider leading-tight ${inkClass}`}>
          {card.title}
        </h3>
        <p className="text-[10px] sm:text-[11px] text-slate-600 font-medium mt-0.5 leading-snug">
          {card.subtitle}
        </p>
      </div>

      {/* Bottom inverted rank & suit */}
      <div className={`relative flex items-end justify-end leading-[0.95] rotate-180 ${inkClass}`}>
        <div className="text-center">
          <div className="font-serif text-lg sm:text-xl font-bold tracking-tight">
            {card.rank}
          </div>
          <div className="text-sm sm:text-base mt-0.5">{card.suit}</div>
        </div>
      </div>
        </motion.button>
      </motion.div>
    </div>
  );
}
