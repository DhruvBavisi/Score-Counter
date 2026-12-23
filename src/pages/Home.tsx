import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Users, Clock, Settings } from 'lucide-react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { DeckCard3D, type DeckCardConfig } from '@/components/DeckCard3D';
import { FallingCardsBackground } from '@/components/FallingCardsBackground';

const DECK_CARDS: DeckCardConfig[] = [
  {
    id: 'settings',
    rank: 'J',
    suit: '♥',
    title: 'Settings',
    subtitle: 'Data & APK',
    icon: Settings,
    route: '/settings',
    theme: 'midnight',
  },
  {
    id: 'history',
    rank: 'Q',
    suit: '♣',
    title: 'History',
    subtitle: 'Past matches',
    icon: Clock,
    route: '/history',
    theme: 'pearl',
  },
  {
    id: 'players',
    rank: 'K',
    suit: '♦',
    title: 'Players',
    subtitle: 'Player vault',
    icon: Users,
    route: '/players',
    theme: 'champagne',
  },
  {
    id: 'new-match',
    rank: 'A',
    suit: '♠',
    title: 'New Match',
    subtitle: 'Deal & track',
    badge: 'Play',
    icon: Gamepad2,
    route: '/new-match',
    theme: 'sapphire',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const runwayRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
    restDelta: 0.001,
  });

  // Main heading sits BEHIND the deck box, drifts softly on scroll
  const headingScale = useTransform(smoothProgress, [0, 0.55], [1, 0.9]);
  const headingOpacity = useTransform(smoothProgress, [0, 0.42], [1, 0.06]);
  const headingY = useTransform(smoothProgress, [0, 0.55], [0, -36]);

  // Real angled deck box recedes cleanly as the 4 cards emerge
  const boxScale = useTransform(smoothProgress, [0, 0.26, 0.72, 1], [1, 1.05, 0.76, 0.68]);
  const boxY = useTransform(smoothProgress, [0, 0.28, 0.78, 1], [0, 8, 56, 78]);
  const boxOpacity = useTransform(smoothProgress, [0, 0.42, 0.74, 1], [1, 0.95, 0.24, 0.08]);
  const boxRotateZ = useTransform(smoothProgress, [0, 0.4, 0.9], [0, 4, -2]);

  const handleOpenDeck = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight * 0.85,
      behavior: 'smooth',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-foreground overflow-x-clip">
        {/* Background: deep midnight blue, filigree, white angled spotlight & falling cards */}
        <FallingCardsBackground />

        {/* Scroll runway containing strictly: Heading (behind) + Real Deck Box (overlapping) -> 4 Cards on scroll */}
        <section
          ref={runwayRef}
          aria-label="GameTracker Luxury Card Deck"
          className="relative h-[220svh]"
        >
          <div className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden px-4">
            {/* Layer 1: Giant Main Heading BEHIND the deck box */}
            <motion.h1
              style={{
                scale: headingScale,
                opacity: headingOpacity,
                y: headingY,
                willChange: 'transform, opacity',
              }}
              className="pointer-events-none select-none relative z-10 text-center font-display font-black uppercase tracking-[0.06em] leading-[0.9] text-[clamp(3.1rem,16vw,10.5rem)] bg-gradient-to-b from-white via-slate-100 to-sky-200/75 bg-clip-text text-transparent drop-shadow-[0_12px_40px_rgba(2,6,23,0.85)]"
            >
              <span className="block">GAME</span>
              <span className="block">TRACKER</span>
            </motion.h1>

            {/* Layer 2: Real Angled Deck Box Image OVERLAPPING the heading */}
            <motion.button
              type="button"
              onClick={handleOpenDeck}
              aria-label="Open deck of cards"
              style={{
                scale: boxScale,
                y: boxY,
                opacity: boxOpacity,
                rotateZ: boxRotateZ,
                willChange: 'transform, opacity',
              }}
              className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none select-none bg-transparent border-0 p-0"
            >
              {/* Enhanced, noticeably lively living bounce when idle */}
              <motion.img
                src="/deck-box.png"
                alt="GameTracker luxury playing card deck box"
                draggable={false}
                animate={{
                  y: [0, -28, 0, -10, 0],
                  scale: [1, 1.035, 1, 1.015, 1],
                  rotate: [-1.5, 2.2, -1.5],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: [0.37, 0, 0.63, 1],
                  times: [0, 0.35, 0.68, 0.85, 1],
                }}
                style={{ willChange: 'transform' }}
                className="w-[clamp(245px,68vw,430px)] h-auto object-contain drop-shadow-[0_38px_60px_rgba(0,0,0,0.92)] pointer-events-none"
              />
            </motion.button>

            {/* Layer 3: Four Navigation Cards emerging smoothly out from the deck on scroll */}
            <div
              style={{
                perspective: 1300,
                transformStyle: 'preserve-3d',
              }}
              className="pointer-events-none fixed inset-0 flex items-center justify-center z-30"
            >
              <div className="relative w-full max-w-xl h-[clamp(360px,96vw,470px)] pointer-events-none">
                {DECK_CARDS.map((card, index) => (
                  <DeckCard3D
                    key={card.id}
                    card={card}
                    index={index}
                    total={DECK_CARDS.length}
                    progress={smoothProgress}
                    onSelect={(route) => navigate(route)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
