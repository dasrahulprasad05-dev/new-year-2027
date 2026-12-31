import { useEffect, useMemo, useRef, useState } from 'react';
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
      x: -d * 305,
      y: d * 46,
      z: d * 190,
      rotateY: 18 * Math.min(d, 1.5),
      rotateX: 4,
      scale: Math.max(0.75, 1 + d * 0.08),
      opacity: Math.max(0, 1 - d * 1.4),
      brightness: Math.max(0.3, 1 - d * 0.55),
      zIndex: 40 + Math.round((2 - d) * 10),
    };
  }

  const sWave = Math.sin(offset * 0.82) * 140;
  const x = offset * 126 + sWave;
  const y = -offset * 28 + Math.cos(offset * 0.58) * 14;
  const z = -offset * 195;
  const rotateY = -15 - Math.min(offset * 2.4, 14);
  const rotateX = Math.min(offset * 1.1, 6);
  const scale = Math.max(0.35, 1 - offset * 0.095);
  const opacity = offset > 6.5 ? 0 : Math.max(0.18, 1 - offset * 0.14);
  const brightness = offset < 0.35 ? 1 : Math.max(0.24, 0.86 - offset * 0.14);
  const zIndex = Math.max(1, 35 - Math.round(offset * 3));

  return { x, y, z, rotateY, rotateX, scale, opacity, brightness, zIndex };
}

export default function StoryDeck() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const [floatProgress, setFloatProgress] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [levitate, setLevitate] = useState(0);

  const totalSteps = STORY_CARDS.length;

  // Deterministic floating star specks so frosted glass has crisp depth behind it
  const stars = useMemo(
    () =>
      Array.from({ length: 75 }, (_, i) => ({
        left: `${((i * 37.9 + 11) % 100).toFixed(2)}%`,
        top: `${((i * 61.3 + 7) % 100).toFixed(2)}%`,
        size: i % 6 === 0 ? 3.2 : i % 3 === 0 ? 2.1 : 1.3,
        opacity: 0.25 + ((i * 29) % 60) / 100,
      })),
    []
  );

  // Zero-gravity gentle levitation clock
  useEffect(() => {
    let raf = 0;
    const tick = (now) => {
      setLevitate(now * 0.0012);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=9800',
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

  const handleStageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setMouseTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <section
      id="rahul-story"
      ref={sectionRef}
      onMouseMove={handleStageMove}
      onMouseLeave={() => setMouseTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#03030A]"
    >
      {/* Crisp ambient starfield */}
      <div className="pointer-events-none absolute inset-0">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              boxShadow: s.size > 2.5 ? '0 0 8px rgba(255,255,255,0.8)' : 'none',
            }}
          />
        ))}
      </div>

      {/* Luminous Floating Refracting Orbs behind the glass cards */}
      <div
        className="pointer-events-none absolute h-[480px] w-[480px] rounded-full blur-[95px] transition-all duration-700"
        style={{
          background: activeCard.accent,
          opacity: isFinale ? 0.34 : 0.28,
          transform: `translate(${Math.sin(levitate * 0.5) * 35 - 120}px, ${Math.cos(levitate * 0.4) * 28 - 40}px)`,
        }}
      />
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-[95px] transition-all duration-700"
        style={{
          background: activeCard.secondary,
          opacity: 0.24,
          transform: `translate(${Math.cos(levitate * 0.45) * 40 + 180}px, ${Math.sin(levitate * 0.55) * 32 + 90}px)`,
        }}
      />
      <div
        className="pointer-events-none absolute h-[260px] w-[260px] rounded-full blur-[70px]"
        style={{
          background: '#F5C76B',
          opacity: isFinale ? 0.32 : 0.14,
          transform: `translate(${Math.sin(levitate * 0.7) * 25 + 30}px, ${Math.cos(levitate * 0.6) * 24 - 160}px)`,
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

      {/* 3D Floating Glassmorphism Ribbon Stage */}
      <div
        className="relative flex h-[540px] w-full items-center justify-center"
        style={{ perspective: '1500px', transformStyle: 'preserve-3d' }}
      >
        {STORY_CARDS.map((card, idx) => {
          const offset = idx - floatProgress;
          if (offset < -1.8 || offset > 7.2) return null;
          const t = getCardTransform(offset);
          const Icon = ICONS[card.iconKey] || Sparkles;
          const isCurrent = Math.abs(offset) < 0.45 && !isFinale;
          const fadeIntoGalaxy = isFinale
            ? Math.max(0, 1 - (floatProgress - (totalSteps - 0.65)) * 2.5)
            : 1;

          // Zero-gravity floating bob + subtle individual phase
          const bobY = Math.sin(levitate * 1.15 + idx * 0.9) * (isCurrent ? 9 : 6);
          const bobRotZ = Math.cos(levitate * 0.8 + idx * 0.7) * (isCurrent ? 0.55 : 0.8);
          const tiltX = isCurrent ? mouseTilt.rx : 0;
          const tiltY = isCurrent ? mouseTilt.ry : 0;

          return (
            <article
              key={card.id}
              onClick={() => jumpTo(idx)}
              className="absolute w-[530px] max-w-[90vw] cursor-pointer select-none overflow-hidden rounded-[2rem]"
              style={{
                transform: `translate3d(${t.x}px, ${t.y + bobY}px, ${t.z}px) rotateX(${t.rotateX + tiltX}deg) rotateY(${t.rotateY + tiltY}deg) rotateZ(${bobRotZ}deg) scale(${t.scale * (isFinale ? 0.85 : 1)})`,
                opacity: t.opacity * fadeIntoGalaxy,
                filter: `brightness(${t.brightness})`,
                zIndex: t.zIndex,
                background: isCurrent
                  ? `linear-gradient(140deg, rgba(255,255,255,0.14) 0%, rgba(18,16,44,0.46) 42%, rgba(8,9,24,0.62) 100%)`
                  : `linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(14,13,34,0.42) 100%)`,
                backdropFilter: 'blur(26px) saturate(185%)',
                WebkitBackdropFilter: 'blur(26px) saturate(185%)',
                border: isCurrent
                  ? `1.5px solid rgba(255,255,255,0.38)`
                  : '1px solid rgba(255,255,255,0.16)',
                boxShadow: isCurrent
                  ? `0 42px 120px rgba(0,0,0,0.68), 0 0 85px ${card.glow}, inset 0 1px 1px rgba(255,255,255,0.48), inset 0 -1px 1px ${card.accent}55, inset 0 0 42px ${card.accent}18`
                  : `0 26px 80px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.2)`,
                pointerEvents: t.opacity > 0.2 ? 'auto' : 'none',
                willChange: 'transform, opacity',
              }}
            >
              {/* Moving iridescent specular glare tracking cursor on active glass card */}
              {isCurrent && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem]"
                  style={{
                    background: `radial-gradient(circle at ${mouseTilt.gx}% ${mouseTilt.gy}%, rgba(255,255,255,0.22) 0%, ${card.accent}16 28%, transparent 62%)`,
                  }}
                />
              )}

              {/* Thin frosted top edge prism bar */}
              <div
                className="h-[2px] w-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${card.accent}, #FFFFFF, ${card.secondary}, transparent)`,
                }}
              />

              {/* Diagonal glass sheen reflection strip */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rotate-12 rounded-full opacity-20 blur-2xl"
                style={{
                  background: `linear-gradient(135deg, #FFFFFF, ${card.accent}, transparent)`,
                }}
              />

              {/* Floating chapter watermark */}
              <span
                className="pointer-events-none absolute -right-2 -top-6 font-display text-[9.5rem] font-bold leading-none opacity-[0.07]"
                style={{ color: card.accent }}
              >
                {card.id}
              </span>

              <div className="relative p-8">
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-hud text-[10px] font-semibold tracking-[0.24em] backdrop-blur-md"
                    style={{ color: card.accent }}
                  >
                    CHAPTER {card.id} · {card.eyebrow}
                  </span>
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/[0.08] backdrop-blur-md"
                    style={{
                      color: card.accent,
                      boxShadow: `0 0 28px ${card.glow}, inset 0 1px 0 rgba(255,255,255,0.45)`,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                  {card.title}
                </h3>

                <div className="mt-4 space-y-3">
                  {card.body.map((para, pi) => (
                    <p
                      key={pi}
                      className={`leading-relaxed ${
                        pi === 0 ? 'text-[15px] text-white/95' : 'text-sm text-[#E2E8F0]/85'
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {card.signature && (
                  <p
                    className="mt-4 font-serif-editorial text-2xl italic drop-shadow-[0_0_16px_rgba(245,199,107,0.45)]"
                    style={{ color: card.accent }}
                  >
                    {card.signature}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/15 pt-4">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/[0.07] px-3.5 py-1 text-[11px] font-medium backdrop-blur-md"
                      style={{
                        color: card.accent,
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2)',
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
