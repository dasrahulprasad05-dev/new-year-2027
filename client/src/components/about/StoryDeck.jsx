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
  Lightbulb,
  Bot,
  Layers,
  Users,
  BarChart3,
  MapPin,
  Flame,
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
  lightbulb: Lightbulb,
  bot: Bot,
  layers: Layers,
  users: Users,
  chart: BarChart3,
  mapPin: MapPin,
  flame: Flame,
};

function getCardTransform(offset) {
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

  const sWave = Math.sin(offset * 0.82) * 135;
  const x = offset * 124 + sWave;
  const y = -offset * 26 + Math.cos(offset * 0.58) * 12;
  const z = -offset * 190;
  const rotateY = -14 - Math.min(offset * 2.4, 14);
  const scale = Math.max(0.35, 1 - offset * 0.095);
  const opacity = offset > 6.5 ? 0 : Math.max(0.14, 1 - offset * 0.145);
  const brightness = offset < 0.35 ? 1 : Math.max(0.16, 0.82 - offset * 0.15);
  const zIndex = Math.max(1, 35 - Math.round(offset * 3));

  return { x, y, z, rotateY, scale, opacity, brightness, zIndex };
}

export default function StoryDeck() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const [floatProgress, setFloatProgress] = useState(0);

  const totalSteps = STORY_CARDS.length;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=9800`,
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        onUpdate: (self) => {
          setFloatProgress(self.progress * totalSteps);
        },
      });
      triggerRef.current = st;
    }, sectionRef);

    return () => ctx.revert();
  }, [totalSteps]);

  const isFinale = floatProgress >= totalSteps - 0.35;
  const activeIdx = Math.min(totalSteps - 1, Math.max(0, Math.round(floatProgress)));
  const activeCard = STORY_CARDS[activeIdx];
  const progressPct = Math.min(100, (floatProgress / totalSteps) * 100);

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
      {/* Dynamic Ambient Nebula Halo */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: isFinale
            ? 'radial-gradient(circle at 50% 50%, rgba(245,199,107,0.3) 0%, rgba(139,92,246,0.24) 38%, rgba(3,3,10,0.96) 78%)'
            : `radial-gradient(circle at 46% 52%, ${activeCard.glow} 0%, rgba(139,92,246,0.08) 42%, rgba(3,3,10,0.96) 78%)`,
        }}
      />

      {/* Top HUD */}
      <div className="absolute inset-x-0 top-24 z-30 flex items-center justify-between px-8 md:px-12">
        <div>
          <span className="font-hud text-[10px] tracking-[0.32em] text-[#22D3EE]">
            {activeIdx < 10 ? 'ACT I · THE ORIGINS' : 'ACT II · THE BUILDER'} · {totalSteps} CHAPTERS
          </span>
          <p className="mt-1 font-display text-lg font-semibold text-white">
            {isFinale
              ? 'RAHUL PRASAD DAS · 2027'
              : `${activeCard.id} / ${totalSteps} — ${activeCard.eyebrow}`}
          </p>
        </div>

        {/* Quick Act Switcher */}
        <div className="flex items-center gap-2">
          <div className="glass-pill hidden items-center gap-1 rounded-full p-1 md:flex">
            <button
              type="button"
              onClick={() => jumpTo(0)}
              className={`cursor-pointer rounded-full px-3 py-1 font-hud text-[9px] tracking-[0.2em] transition ${
                !isFinale && activeIdx < 10 ? 'bg-white/15 text-white' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              01–10
            </button>
            <button
              type="button"
              onClick={() => jumpTo(10)}
              className={`cursor-pointer rounded-full px-3 py-1 font-hud text-[9px] tracking-[0.2em] transition ${
                !isFinale && activeIdx >= 10 ? 'bg-white/15 text-white' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              11–20
            </button>
            <button
              type="button"
              onClick={() => jumpTo(totalSteps)}
              className={`cursor-pointer rounded-full px-3 py-1 font-hud text-[9px] tracking-[0.2em] transition ${
                isFinale ? 'bg-[#F5C76B]/25 text-[#F5C76B]' : 'text-[#94A3B8] hover:text-[#F5C76B]'
              }`}
            >
              2027
            </button>
          </div>

          <div className="glass-pill hidden items-center gap-2 rounded-full px-4 py-2 font-hud text-[9px] tracking-[0.24em] text-[#CBD5E1] lg:flex">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#F5C76B]" />
            <span>{isFinale ? 'TO BE CONTINUED' : 'SCROLL'}</span>
          </div>
        </div>
      </div>

      {/* 3D S-Curve Ribbon Stage */}
      <div
        className="relative flex h-[500px] w-full items-center justify-center"
        style={{ perspective: '1450px', transformStyle: 'preserve-3d' }}
      >
        {STORY_CARDS.map((card, idx) => {
          const offset = idx - floatProgress;
          if (offset < -1.8 || offset > 7.2) return null; // Keep DOM silky smooth at 60fps
          const t = getCardTransform(offset);
          const Icon = ICONS[card.iconKey] || Sparkles;
          const isCurrent = Math.abs(offset) < 0.45 && !isFinale;
          const fadeIntoGalaxy = isFinale
            ? Math.max(0, 1 - (floatProgress - (totalSteps - 0.65)) * 2.5)
            : 1;

          return (
            <article
              key={card.id}
              onClick={() => jumpTo(idx)}
              className="absolute w-[520px] max-w-[90vw] cursor-pointer select-none overflow-hidden rounded-3xl transition-[box-shadow,border-color] duration-300"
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
              <div
                className="h-1.5 w-full"
                style={{
                  background: `linear-gradient(90deg, ${card.accent}, ${card.secondary}, transparent)`,
                }}
              />

              <span
                className="pointer-events-none absolute -right-3 -top-6 font-display text-[9rem] font-bold leading-none opacity-[0.06]"
                style={{ color: card.accent }}
              >
                {card.id}
              </span>

              <div className="relative p-8">
                <div className="flex items-center justify-between">
                  <span
                    className="font-hud text-[10px] font-semibold tracking-[0.26em]"
                    style={{ color: card.accent }}
                  >
                    CHAPTER {card.id} · {card.eyebrow}
                  </span>
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]"
                    style={{ color: card.accent, boxShadow: `0 0 24px ${card.glow}` }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white">
                  {card.title}
                </h3>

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

                {card.signature && (
                  <p
                    className="mt-4 font-serif-editorial text-2xl italic"
                    style={{ color: card.accent }}
                  >
                    {card.signature}
                  </p>
                )}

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

        {/* Finale Reveal: RAHUL PRASAD DAS · 2027 */}
        <div
          className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-center px-6 text-center transition-all duration-700"
          style={{
            opacity: isFinale ? 1 : 0,
            transform: isFinale ? 'scale(1)' : 'scale(0.88)',
            pointerEvents: isFinale ? 'auto' : 'none',
          }}
        >
          <span className="font-hud text-xs tracking-[0.38em] text-[#F5C76B] drop-shadow-[0_0_24px_rgba(245,199,107,0.65)]">
            ✦ THE NEXT VERSION OF ME IS UNDER DEVELOPMENT ✦
          </span>
          <h2 className="mt-3 font-display text-5xl font-bold tracking-tight md:text-7xl">
            <span className="text-gradient-stellar drop-shadow-[0_0_70px_rgba(139,92,246,0.45)]">
              RAHUL PRASAD DAS
            </span>
          </h2>
          <p className="mt-4 max-w-xl font-serif-editorial text-3xl italic text-white/95">
            “Learn more. Build better. Dream bigger. To be continued... 🚀”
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

      {/* Bottom Interactive Progress Rail */}
      <div className="absolute bottom-7 z-40 flex w-[min(640px,92vw)] items-center gap-3 rounded-full px-5 py-2.5 glass-pill">
        <button
          type="button"
          onClick={() => jumpTo(Math.max(0, Math.round(floatProgress) - 1))}
          aria-label="Previous chapter"
          className="cursor-pointer rounded-full p-1 text-[#CBD5E1] transition hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="relative flex-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-150"
              style={{
                width: `${progressPct}%`,
                background: 'linear-gradient(90deg, #A78BFA, #22D3EE, #F5C76B)',
                boxShadow: `0 0 12px ${activeCard.accent}`,
              }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={totalSteps}
            step={0.05}
            value={floatProgress}
            onChange={(e) => jumpTo(Number(e.target.value))}
            aria-label="Scrub chapters"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>

        <span className="min-w-[54px] text-center font-hud text-[10px] tabular-nums tracking-widest text-white/85">
          {isFinale ? '2027' : `${activeCard.id}/${totalSteps}`}
        </span>

        <button
          type="button"
          onClick={() => jumpTo(Math.min(totalSteps, Math.round(floatProgress) + 1))}
          aria-label="Next chapter"
          className="cursor-pointer rounded-full p-1 text-[#CBD5E1] transition hover:bg-white/10 hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
