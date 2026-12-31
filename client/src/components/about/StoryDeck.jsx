import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sparkles,
  GraduationCap,
  Cpu,
  Network,
  HeartPulse,
  Sprout,
  BookOpen,
  Palette,
  Rocket,
  ChevronLeft,
  ChevronRight,
  ArrowDown,
  Github,
  Compass,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { STORY_CARDS } from '../../data/storyCards';

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  galaxy: Sparkles,
  code: GraduationCap,
  cpu: Cpu,
  network: Network,
  heart: HeartPulse,
  sprout: Sprout,
  book: BookOpen,
  palette: Palette,
  rocket: Rocket,
  sparkles: Sparkles,
};

// S-curve 3D ribbon transform formula inspired by infinite depth card stacks
function getCardTransform(offset) {
  // offset = cardIndex - activeFloat
  // 0 = active hero card dead center
  // > 0 = upcoming cards curving back into the 3D S-curve distance
  // < 0 = passed cards sweeping gracefully forward/left & fading out
  if (offset < 0) {
    const d = Math.abs(offset);
    return {
      x: -d * 290,
      y: d * 42,
      z: d * 180,
      rotateY: 16 * Math.min(d, 1.5),
      scale: Math.max(0.75, 1 + d * 0.08),
      opacity: Math.max(0, 1 - d * 1.45),
      brightness: Math.max(0.25, 1 - d * 0.6),
      zIndex: 40 + Math.round((2 - d) * 10),
    };
  }

  // Sweeping graceful S-curve into depth
  const sWave = Math.sin(offset * 0.85) * 135;
  const x = offset * 128 + sWave;
  const y = -offset * 28 + Math.cos(offset * 0.6) * 12;
  const z = -offset * 195;
  const rotateY = -14 - Math.min(offset * 2.4, 14);
  const scale = Math.max(0.36, 1 - offset * 0.095);
  const opacity = offset > 6.5 ? 0 : Math.max(0.16, 1 - offset * 0.14);
  const brightness = offset < 0.35 ? 1 : Math.max(0.18, 0.82 - offset * 0.15);
  const zIndex = Math.max(1, 35 - Math.round(offset * 3));

  return { x, y, z, rotateY, scale, opacity, brightness, zIndex };
}

export default function StoryDeck() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const [floatProgress, setFloatProgress] = useState(0); // 0 -> STORY_CARDS.length (10 = finale)

  useEffect(() => {
    const totalSteps = STORY_CARDS.length; // 0..9 = cards 01..10, 10 = RAHUL · 2027 galaxy finale
    const ctx = gsap.context(() => {
      const state = { p: 0 };
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=5600',
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        onUpdate: (self) => {
          state.p = self.progress * totalSteps;
          setFloatProgress(state.p);
        },
      });
      triggerRef.current = st;
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const totalSteps = STORY_CARDS.length;
  const isFinale = floatProgress >= totalSteps - 0.35;
  const activeIdx = Math.min(STORY_CARDS.length - 1, Math.max(0, Math.round(floatProgress)));
  const activeCard = STORY_CARDS[activeIdx];

  // Programmatic jump to any card index (0..10)
  const jumpTo = (targetIndex) => {
    const st = triggerRef.current;
    if (!st) return;
    const ratio = Math.max(0, Math.min(1, targetIndex / totalSteps));
    const scrollY = st.start + (st.end - st.start) * ratio;
    window.scrollTo({ top: scrollY, behavior: 'smooth' });
  };

  return (
    <section
      id="rahul-story"
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#03030A]"
    >
      {/* Dynamic Ambient Nebula Halo reacting to Active Chapter Color */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: isFinale
            ? 'radial-gradient(circle at 50% 50%, rgba(245,199,107,0.28) 0%, rgba(139,92,246,0.22) 38%, rgba(3,3,10,0.95) 78%)'
            : `radial-gradient(circle at 46% 52%, ${activeCard.glow} 0%, rgba(139,92,246,0.08) 42%, rgba(3,3,10,0.96) 78%)`,
        }}
      />

      {/* Subtle top header */}
      <div className="pointer-events-none fixed-none absolute inset-x-0 top-24 z-30 flex items-center justify-between px-10">
        <div>
          <span className="font-hud text-[10px] tracking-[0.32em] text-[#22D3EE]">
            THE 10 CHAPTERS · INTERACTIVE STORY
          </span>
          <p className="mt-1 font-display text-lg font-semibold text-white">
            {isFinale ? 'RAHUL · 2027' : `${activeCard.id} / 10 — ${activeCard.eyebrow}`}
          </p>
        </div>

        <div className="glass-pill hidden items-center gap-2 rounded-full px-4 py-2 text-[10px] font-hud tracking-[0.24em] text-[#CBD5E1] md:flex">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#F5C76B]" />
          <span>{isFinale ? 'CHAPTER COMPLETE' : 'SCROLL TO REVEAL'}</span>
        </div>
      </div>

      {/* 3D Perspective Ribbon Stage */}
      <div
        className="relative flex h-[500px] w-full items-center justify-center"
        style={{ perspective: '1450px', transformStyle: 'preserve-3d' }}
      >
        {STORY_CARDS.map((card, idx) => {
          const offset = idx - floatProgress;
          const t = getCardTransform(offset);
          const Icon = ICONS[card.iconKey] || Sparkles;
          const isCurrent = Math.abs(offset) < 0.45 && !isFinale;
          const fadeIntoGalaxy = isFinale ? Math.max(0, 1 - (floatProgress - (totalSteps - 0.65)) * 2.5) : 1;

          return (
            <article
              key={card.id}
              onClick={() => jumpTo(idx)}
              className="absolute w-[500px] max-w-[90vw] cursor-pointer select-none overflow-hidden rounded-3xl transition-[box-shadow,border-color] duration-300"
              style={{
                transform: `translate3d(${t.x}px, ${t.y}px, ${t.z}px) rotateY(${t.rotateY}deg) scale(${t.scale * (isFinale ? 0.85 : 1)})`,
                opacity: t.opacity * fadeIntoGalaxy,
                filter: `brightness(${t.brightness})`,
                zIndex: t.zIndex,
                background:
                  'linear-gradient(155deg, rgba(16, 13, 36, 0.96) 0%, rgba(6, 7, 19, 0.98) 100%)',
                border: isCurrent
                  ? `1.5px solid ${card.accent}`
                  : '1px solid rgba(255, 255, 255, 0.14)',
                boxShadow: isCurrent
                  ? `0 32px 110px rgba(0,0,0,0.85), 0 0 65px ${card.glow}`
                  : '0 24px 70px rgba(0,0,0,0.75)',
                pointerEvents: t.opacity > 0.2 ? 'auto' : 'none',
              }}
            >
              {/* Top radiant color band */}
              <div
                className="h-1.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${card.accent}, ${card.secondary}, transparent)`,
                }}
              />

              {/* Subtle decorative chapter watermark */}
              <span
                className="pointer-events-none absolute -right-4 -top-6 font-display text-[9rem] font-bold leading-none opacity-[0.06]"
                style={{ color: card.accent }}
              >
                {card.id}
              </span>

              <div className="relative p-8">
                {/* Chapter Eyebrow + Icon */}
                <div className="flex items-center justify-between">
                  <span
                    className="font-hud text-[10px] font-semibold tracking-[0.28em]"
                    style={{ color: card.accent }}
                  >
                    CARD {card.id} · {card.eyebrow}
                  </span>
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]"
                    style={{ color: card.accent, boxShadow: `0 0 24px ${card.glow}` }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Big Title */}
                <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white">
                  {card.title}
                </h3>

                {/* First-Person Story Paragraphs */}
                <div className="mt-4 space-y-3">
                  {card.body.map((para, pi) => (
                    <p
                      key={pi}
                      className={`leading-relaxed ${
                        pi === 0 ? 'text-[15px] text-[#EEF2FF]/95' : 'text-sm text-[#CBD5E1]/82'
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Optional Card 10 Signature */}
                {card.signature && (
                  <p
                    className="mt-4 font-serif-editorial text-2xl italic"
                    style={{ color: card.accent }}
                  >
                    {card.signature}
                  </p>
                )}

                {/* Highlight Tags */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 text-[11px] font-medium"
                      style={{
                        borderColor: `${card.accent}44`,
                        backgroundColor: `${card.accent}12`,
                        color: card.accent,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}

        {/* Final Galaxy Reveal: RAHUL · 2027 */}
        <div
          className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-center px-6 text-center transition-all duration-700"
          style={{
            opacity: isFinale ? 1 : 0,
            transform: isFinale ? 'scale(1)' : 'scale(0.88)',
            pointerEvents: isFinale ? 'auto' : 'none',
          }}
        >
          <span className="font-hud text-xs tracking-[0.42em] text-[#F5C76B] drop-shadow-[0_0_24px_rgba(245,199,107,0.65)]">
            ✦ THE NEXT CHAPTER ✦
          </span>
          <h2 className="mt-3 font-display text-6xl font-bold tracking-tight md:text-8xl">
            <span className="text-gradient-stellar drop-shadow-[0_0_70px_rgba(139,92,246,0.45)]">
              RAHUL · 2027
            </span>
          </h2>
          <p className="mt-4 max-w-xl font-serif-editorial text-3xl italic text-white/95">
            “I don't know exactly where this journey will take me. But I know one thing — I'm just getting started.”
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/dasrahulprasad05-dev/new-year-2027"
              target="_blank"
              rel="noreferrer"
              className="btn-cosmic flex items-center gap-2 rounded-full px-7 py-3.5 font-hud text-xs font-semibold tracking-[0.2em] text-white"
            >
              <Github className="h-4 w-4" />
              <span>FOLLOW MY JOURNEY</span>
            </a>
            <Link
              to="/explore"
              className="btn-gold flex items-center gap-2 rounded-full px-7 py-3.5 font-hud text-xs font-semibold tracking-[0.2em]"
            >
              <Compass className="h-4 w-4" />
              <span>EXPLORE GALAXY 2027</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Chapter Rail */}
      <div className="absolute bottom-7 z-40 flex items-center gap-4 rounded-full px-5 py-2.5 glass-pill">
        <button
          type="button"
          onClick={() => jumpTo(Math.max(0, Math.round(floatProgress) - 1))}
          aria-label="Previous chapter"
          className="cursor-pointer rounded-full p-1 text-[#CBD5E1] transition hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {STORY_CARDS.map((c, idx) => {
            const active = !isFinale && idx === activeIdx;
            const passed = floatProgress > idx + 0.45;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => jumpTo(idx)}
                title={`Card ${c.id}: ${c.eyebrow}`}
                className="cursor-pointer transition-all duration-300"
                style={{
                  width: active ? 26 : 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: active
                    ? c.accent
                    : passed
                    ? `${c.accent}70`
                    : 'rgba(255,255,255,0.22)',
                  boxShadow: active ? `0 0 14px ${c.accent}` : 'none',
                }}
              />
            );
          })}
          <button
            type="button"
            onClick={() => jumpTo(STORY_CARDS.length)}
            title="RAHUL · 2027 Finale"
            className="ml-1 cursor-pointer font-hud text-[9px] tracking-widest transition"
            style={{ color: isFinale ? '#F5C76B' : 'rgba(255,255,255,0.45)' }}
          >
            2027
          </button>
        </div>

        <button
          type="button"
          onClick={() => jumpTo(Math.min(STORY_CARDS.length, Math.round(floatProgress) + 1))}
          aria-label="Next chapter"
          className="cursor-pointer rounded-full p-1 text-[#CBD5E1] transition hover:bg-white/10 hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
