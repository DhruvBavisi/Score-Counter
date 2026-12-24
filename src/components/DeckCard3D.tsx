import { useState } from 'react';
import { type LucideIcon } from 'lucide-react';
import { motion, type MotionValue, useTransform } from 'motion/react';

export interface DeckCardConfig {
  id: string;
  rank: string;
  suit: '♠' | '♦' | '♣' | '♥';
  title: string;
  subtitle: string;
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

// Descending 2x2 layout with diagonal color balance:
//   [0] Top-Left:     A♠ New Match  (BLACK)
//   [1] Top-Right:    K♥ Players    (RED)
//   [2] Bottom-Left:  Q♦ History    (RED)
//   [3] Bottom-Right: J♣ Settings   (BLACK)
const FINAL_SLOTS = [
  { x: -56, y: -114, rot: -4.5 }, // A♠ Top-left (Black)
  { x: 56, y: -114, rot: 4.5 },   // K♥ Top-right (Red)
  { x: -56, y: 114, rot: 3.5 },   // Q♦ Bottom-left (Red)
  { x: 56, y: 114, rot: -3.5 },   // J♣ Bottom-right (Black)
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

  // Deal cards one by one from INSIDE the angled top tuck slot (zIndex starts BEHIND deck box z-25!)
  const dealOrder = total - 1 - index; // J♣ (0) -> Q♦ (1) -> K♥ (2) -> A♠ (3)
  const start = 0.08 + dealOrder * 0.07;
  const clearMouth = start + 0.22; // Card clears top opening of the box — flips in front of receding box
  const end = Math.min(0.96, start + 0.56);

  // Hidden deep inside the box until it begins sliding upward past the top mouth
  const opacity = useTransform(progress, [start - 0.01, start + 0.04], [0, 1]);

  // Real physical occlusion: BEHIND deck box front face (z-25) while pulling out,
  // then IN FRONT (z-35+) once clear of the top opening so it flies cleanly to its slot!
  const zIndex = useTransform(progress, (v) => {
    if (isHovered) return 60;
    return v < clearMouth ? 14 + index : 35 + index;
  });

  const pointerEvents = useTransform(progress, (v) =>
    v > clearMouth - 0.04 ? 'auto' : 'none'
  );

  // Phase 1 (start -> clearMouth): slide straight up & right along the smaller angled box's ~14° mouth
  // Phase 2 (clearMouth -> end): fan out & fly gracefully into the final 2x2 descending slot
  const x = useTransform(
    progress,
    [start, clearMouth, end],
    ['6%', '18%', `${slot.x}%`]
  );

  const y = useTransform(
    progress,
    [start, clearMouth, end],
    [14, -172 + index * 8, slot.y]
  );

  const scale = useTransform(
    progress,
    [start, clearMouth, end],
    [0.4, 0.76, 1]
  );

  const fanDir = index % 2 === 0 ? -1 : 1;
  const rotateZ = useTransform(
    progress,
    [start, clearMouth, end],
    [14, 10 + fanDir * 8, slot.rot]
  );
  const rotateY = useTransform(
    progress,
    [start, clearMouth, end],
    [16, fanDir * -18, 0]
  );
  const rotateX = useTransform(
    progress,
    [start, clearMouth, end],
    [22, 12, 0]
  );

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ zIndex, transformStyle: 'preserve-3d' }}
    >
      {/* Outer layer owns scroll-driven 3D dealing MotionValues only */}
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
          aria-label={`${card.rank}${card.suit} ${card.title} — ${card.subtitle}`}
          whileHover={{ y: -10, scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          style={{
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
            'rounded-[16px] border border-[#dad6cc] p-3 sm:p-3.5 flex flex-col justify-between text-left',
            'cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
            'overflow-hidden',
          ].join(' ')}
        >
          {/* Subtle diagonal gloss sheen across the linen stock */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/75 via-transparent to-black/[0.04]" />

          {/* Classic inner playing-card hairline border */}
          <div
            className={`pointer-events-none absolute inset-2.5 rounded-[10px] border ${
              isRed ? 'border-[#c21a33]/25' : 'border-[#11131a]/18'
            }`}
          />

          {/* Top-left corner index: rank + suit */}
          <div className="relative flex items-start justify-start">
            <div className={`leading-[0.92] text-center ${inkClass}`}>
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
                {card.rank}
              </div>
              <div className="text-base sm:text-lg mt-0.5">{card.suit}</div>
            </div>
          </div>

          {/* Center crisp embossed emblem & destination label */}
          <div className="relative flex flex-col items-center text-center my-auto px-1">
            <div
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110 ${
                isRed
                  ? 'bg-[#c21a33]/[0.09] text-[#c21a33] ring-1 ring-[#c21a33]/25'
                  : 'bg-[#11131a]/[0.08] text-[#11131a] ring-1 ring-[#11131a]/20'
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

          {/* Diagonally opposite bottom-right corner index (inverted 180° like a real playing card) */}
          <div className={`relative flex items-end justify-end leading-[0.92] ${inkClass}`}>
            <div className="text-center rotate-180">
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
                {card.rank}
              </div>
              <div className="text-base sm:text-lg mt-0.5">{card.suit}</div>
            </div>
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
