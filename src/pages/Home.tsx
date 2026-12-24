import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Users, Clock, Settings } from 'lucide-react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { DeckCard3D, type DeckCardConfig } from '@/components/DeckCard3D';
import { FallingCardsBackground } from '@/components/FallingCardsBackground';

// Descending order (A → K → Q → J) with diagonal red/black symmetry:
//   Top-Left:     A♠ New Match (Black)   Top-Right:    K♥ Players  (Red)
//   Bottom-Left:  Q♦ History   (Red)     Bottom-Right: J♣ Settings (Black)
const DECK_CARDS: DeckCardConfig[] = [
  {
    id: 'new-match',
    rank: 'A',
    suit: '♠',
    title: 'New Match',
    subtitle: 'Deal & track',
    icon: Gamepad2,
    route: '/new-match',
    theme: 'sapphire',
  },
  {
    id: 'players',
    rank: 'K',
    suit: '♥',
    title: 'Players',
    subtitle: 'Player vault',
    icon: Users,
    route: '/players',
    theme: 'champagne',
  },
  {
    id: 'history',
    rank: 'Q',
    suit: '♦',
    title: 'History',
    subtitle: 'Past matches',
    icon: Clock,
    route: '/history',
    theme: 'pearl',
  },
  {
    id: 'settings',
    rank: 'J',
    suit: '♣',
    title: 'Settings',
    subtitle: 'Data & APK',
    icon: Settings,
    route: '/settings',
    theme: 'midnight',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const runwayRef = useRef<HTMLElement | null>(null);
  const autoScrollRafRef = useRef<number | null>(null);

  const cancelAutoScroll = () => {
    if (autoScrollRafRef.current !== null) {
      cancelAnimationFrame(autoScrollRafRef.current);
      autoScrollRafRef.current = null;
    }
  };

  useEffect(() => {
    window.addEventListener('wheel', cancelAutoScroll, { passive: true });
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true });
    return () => {
      cancelAutoScroll();
      window.removeEventListener('wheel', cancelAutoScroll);
      window.removeEventListener('touchstart', cancelAutoScroll);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 25,
    mass: 0.42,
    restDelta: 0.001,
  });

  // Heading sits cleanly ABOVE the deck box, drifts upward & fades smoothly on scroll
  const headingScale = useTransform(smoothProgress, [0, 0.42], [1, 0.92]);
  const headingOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const headingY = useTransform(smoothProgress, [0, 0.45], [-178, -230]);

  // "Tap to reveal" micro-label fades immediately once scrolling starts
  const hintOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);
  const hintY = useTransform(smoothProgress, [0, 0.2], [164, 186]);

  // Smaller angled deck box sits centered cleanly beneath the heading, recedes after dealing
  const boxScale = useTransform(smoothProgress, [0, 0.14, 0.5, 0.88], [1, 1.06, 0.84, 0.66]);
  const boxY = useTransform(smoothProgress, [0, 0.16, 0.55, 0.92], [18, 28, 86, 118]);
  const boxOpacity = useTransform(smoothProgress, [0, 0.42, 0.74, 0.96], [1, 0.96, 0.26, 0.06]);
  const boxRotateZ = useTransform(smoothProgress, [0, 0.18, 0.72], [0, 2, -2]);

  // Hinged tuck-flap & luminous mouth glow right as cards start emerging
  const slotGlowOpacity = useTransform(smoothProgress, [0.03, 0.18, 0.52], [0, 0.95, 0]);
  const flapRotateX = useTransform(smoothProgress, [0, 0.14], [0, -145]);
  const flapOpacity = useTransform(smoothProgress, [0, 0.06, 0.45, 0.62], [0, 1, 0.9, 0]);

  const handleOpenDeck = () => {
    cancelAutoScroll();
    const startY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = maxScroll * 0.96;
    const distance = targetY - startY;
    if (Math.abs(distance) < 4) return;

    const duration = 1750; // Slow, cinematic deal reveal so every card is clearly seen
    const startTime = performance.now();

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const nextY = startY + distance * easeInOutCubic(t);
      window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });

      if (t < 1) {
        autoScrollRafRef.current = requestAnimationFrame(step);
      } else {
        autoScrollRafRef.current = null;
      }
    };

    autoScrollRafRef.current = requestAnimationFrame(step);
  };

  return (
    <div className="relative min-h-screen text-foreground overflow-x-clip">
      {/* Live 60fps falling cards + damask spotlight extending into iOS safe areas */}
      <FallingCardsBackground />

      {/* Scroll runway: Heading above + smaller rattling Deck Box + "Tap to reveal" -> 4 Cards dealt out */}
      <section
        ref={runwayRef}
        aria-label="Score Deck"
        className="relative h-[225svh]"
      >
        <div className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden px-4">
          {/* Heading cleanly ABOVE the deck box */}
          <motion.h1
            style={{
              scale: headingScale,
              opacity: headingOpacity,
              y: headingY,
              willChange: 'transform, opacity',
            }}
            className="pointer-events-none select-none absolute z-10 text-center font-display font-black uppercase tracking-[0.1em] leading-[0.94] text-[clamp(2.4rem,10.5vw,5.4rem)] bg-gradient-to-b from-white via-slate-100 to-violet-200/80 bg-clip-text text-transparent drop-shadow-[0_12px_36px_rgba(2,6,23,0.92)]"
          >
            <span className="block">SCORE</span>
            <span className="block">DECK</span>
          </motion.h1>

          {/* Shared centered 3D stage for BOTH the deck box AND the 4 emerging cards */}
          <div
            style={{ perspective: 1300, transformStyle: 'preserve-3d' }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="relative w-full max-w-xl h-[clamp(380px,96vw,490px)] flex items-center justify-center">
              {/* Four White Linen Cards — emerge from BEHIND deck box (z-14..17), flip IN FRONT (z-35..38) */}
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

              {/* Smaller Real Angled Deck Box (z-25 occludes cards while tucked inside) */}
              <motion.button
                type="button"
                onClick={handleOpenDeck}
                aria-label="Tap to reveal menu cards"
                style={{
                  scale: boxScale,
                  y: boxY,
                  opacity: boxOpacity,
                  rotateZ: boxRotateZ,
                  zIndex: 25,
                  willChange: 'transform, opacity',
                }}
                className="pointer-events-auto relative cursor-pointer focus:outline-none select-none bg-transparent border-0 p-0"
              >
                {/* Hinged 3D Tuck Flap */}
                <motion.div
                  aria-hidden="true"
                  style={{
                    rotateX: flapRotateX,
                    opacity: flapOpacity,
                    transformOrigin: 'bottom center',
                    transformStyle: 'preserve-3d',
                    willChange: 'transform, opacity',
                  }}
                  className="pointer-events-none absolute top-[6%] left-[52%] -translate-x-1/2 w-[54%] h-[16%] rotate-[14deg] rounded-t-xl bg-gradient-to-b from-[#162752] to-[#0a1430] border border-amber-200/40 border-b-0 shadow-[0_-10px_24px_-6px_rgba(255,255,255,0.28)]"
                />

                {/* Luminous slot rim glow inside the opened mouth */}
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: slotGlowOpacity }}
                  className="pointer-events-none absolute top-[12%] left-[52%] -translate-x-1/2 w-[56%] h-7 rotate-[14deg] rounded-full bg-white/80 blur-xl"
                />

                {/* Slight vibrate + popping effect (like cards inside want to burst out) */}
                <img
                  src="/deck-box.png"
                  alt="Score Deck luxury playing card box"
                  draggable={false}
                  className="animate-deck-rattle w-[clamp(172px,46vw,255px)] h-auto object-contain drop-shadow-[0_32px_50px_rgba(0,0,0,0.92)] pointer-events-none"
                />
              </motion.button>
            </div>
          </div>

          {/* Subtle "Tap to reveal" label beneath the deck box */}
          <motion.button
            type="button"
            onClick={handleOpenDeck}
            style={{
              opacity: hintOpacity,
              y: hintY,
              willChange: 'transform, opacity',
            }}
            className="absolute z-20 cursor-pointer bg-transparent border-0 p-2 focus:outline-none"
          >
            <span className="animate-subtle-pulse font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-slate-200/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Tap to reveal
            </span>
          </motion.button>
        </div>
      </section>
    </div>
  );
}
