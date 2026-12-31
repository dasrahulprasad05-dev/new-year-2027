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

function getCardTransform(offset, isMobile) {
  if (offset < 0) {
    const d = Math.abs(offset);
    return {
      x: -d * (isMobile ? 210 : 300),
      y: d * 36,
      z: d * (isMobile ? 90 : 170),
      rotateY: isMobile ? 10 : 16 * Math.min(d, 1.5),
      rotateX: 3,
      scale: Math.max(0.75, 1 + d * 0.06),
      opacity: Math.max(0, 1 - d * 1.45),
      zIndex: 40 + Math.round((2 - d) * 10),
    };
  }

  const sWave = Math.sin(offset * 0.82) * (isMobile ? 38 : 135);
  const x = offset * (isMobile ? 42 : 124) + sWave;
  const y = -offset * (isMobile ? 18 : 26) + Math.cos(offset * 0.58) * 10;
  const z = -offset * (isMobile ? 110 : 190);
  const rotateY = isMobile ? -8 : -14 - Math.min(offset * 2.4, 14);
  const rotateX = Math.min(offset * 1, 5);
  const scale = Math.max(0.42, 1 - offset * (isMobile ? 0.12 : 0.095));
  const opacity = offset > (isMobile ? 3.4 : 5.2) ? 0 : Math.max(0.18, 1 - offset * (isMobile ? 0.24 : 0.16));
  const zIndex = Math.max(1, 35 - Math.round(offset * 3));

  return { x, y, z, rotateY, rotateX, scale, opacity, zIndex };
}

export default function StoryDeck() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const [floatProgress, setFloatProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const [mouseTilt, setMouseTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const totalSteps = STORY_CARDS.length;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: 56 }, (_, i) => ({
        left: `${((i * 37.9 + 11) % 100).toFixed(2)}%`,
        top: `${((i * 61.3 + 7) % 100).toFixed(2)}%`,
        size: i % 6 === 0 ? 3 : i % 3 === 0 ? 2 : 1.2,
        opacity: 0.25 + ((i * 29) % 55) / 100,
      })),
    []
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: isMobile ? '+=6400' : '+=8800',
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          setFloatProgress(self.progress * totalSteps);
        },
      });
      triggerRef.current = st;
    }, sectionRef);

    return () => ctx.revert();
  }, [totalSteps, isMobile]);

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
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setMouseTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 11,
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
      {/* Crisp static starfield (zero CPU per frame!) */}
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
            }}
          />
        ))}
      </div>

      {/* Lightweight GPU-accelerated ambient nebula orbs */}
      <div
        className="animate-pulse-slow pointer-events-none absolute -left-24 top-1/4 h-[360px] w-[360px] rounded-full blur-[80px] transition-colors duration-700 md:h-[460px] md:w-[460px]"
        style={{ background: activeCard.accent, opacity: 0.24 }}
      />
      <div
        className="animate-pulse-slow pointer-events-none absolute -right-24 bottom-1/4 h-[320px] w-[320px] rounded-full blur-[80px] transition-colors duration-700 md:h-[420px] md:w-[420px]"
        style={{ background: activeCard.secondary, opacity: 0.2, animationDelay: '2s' }}
      />

      {/* Top HUD */}
      <div className="absolute inset-x-0 top-20 z-30 flex items-center justify-between gap-2 px-4 sm:top-24 sm:px-8 md:px-12">
        <div className="min-w-0">
          <span className="block truncate font-hud text-[9px] tracking-[0.24em] text-[#22D3EE] sm:text-[10px] sm:tracking-[0.32em]">
            {activeIdx < 10 ? 'ACT I · ORIGINS' : 'ACT II · BUILDER'} · {totalSteps} CHAPTERS
          </span>
          <p className="mt-0.5 truncate font-display text-sm font-semibold text-white sm:text-lg">
            {isFinale
              ? 'RAHUL PRASAD DAS · 2027'
              : `${activeCard.id}/${totalSteps} — ${activeCard.eyebrow}`}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="glass-pill hidden items-center gap-1 rounded-full p-1 sm:flex">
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
        className="relative flex h-[480px] w-full items-center justify-center sm:h-[520px]"
        style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
      >
        {STORY_CARDS.map((card, idx) => {
          const offset = idx - floatProgress;
          const maxAhead = isMobile ? 3.2 : 5.2;
          if (offset < -1.35 || offset > maxAhead) return null;
          const t = getCardTransform(offset, isMobile);
          const Icon = ICONS[card.iconKey] || Sparkles;
          const isCurrent = Math.abs(offset) < 0.45 && !isFinale;
          const fadeIntoGalaxy = isFinale
            ? Math.max(0, 1 - (floatProgress - (totalSteps - 0.65)) * 2.5)
            : 1;

          const tiltX = isCurrent && !isMobile ? mouseTilt.rx : 0;
          const tiltY = isCurrent && !isMobile ? mouseTilt.ry : 0;

          return (
            <div
              key={card.id}
              className="absolute will-change-transform"
              style={{
                transform: `translate3d(${t.x}px, ${t.y}px, ${t.z}px) rotateX(${t.rotateX + tiltX}deg) rotateY(${t.rotateY + tiltY}deg) scale(${t.scale * (isFinale ? 0.85 : 1)})`,
                opacity: t.opacity * fadeIntoGalaxy,
                zIndex: t.zIndex,
                pointerEvents: t.opacity > 0.25 ? 'auto' : 'none',
              }}
            >
              {/* Pure CSS GPU float loop — ZERO React re-renders per frame! */}
              <article
                onClick={() => jumpTo(idx)}
                className={`animate-float-card relative w-[min(520px,91vw)] cursor-pointer select-none overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]`}
                style={{
                  animationDelay: `${-(idx % 6) * 0.8}s`,
                  background: isCurrent
                    ? 'linear-gradient(142deg, rgba(255,255,255,0.14) 0%, rgba(18,16,44,0.62) 45%, rgba(8,9,24,0.78) 100%)'
                    : 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(12,11,30,0.68) 100%)',
                  backdropFilter: isMobile ? 'blur(12px) saturate(140%)' : 'blur(20px) saturate(165%)',
                  WebkitBackdropFilter: isMobile ? 'blur(12px) saturate(140%)' : 'blur(20px) saturate(165%)',
                  border: isCurrent
                    ? '1.5px solid rgba(255,255,255,0.38)'
                    : '1px solid rgba(255,255,255,0.14)',
                  boxShadow: isCurrent
                    ? `0 32px 90px rgba(0,0,0,0.7), 0 0 65px ${card.glow}, inset 0 1px 1px rgba(255,255,255,0.45), inset 0 0 32px ${card.accent}18`
                    : '0 22px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)',
                }}
              >
                {/* Specular mouse glare on desktop active card */}
                {isCurrent && !isMobile && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[2rem]"
                    style={{
                      background: `radial-gradient(circle at ${mouseTilt.gx}% ${mouseTilt.gy}%, rgba(255,255,255,0.18) 0%, ${card.accent}14 30%, transparent 62%)`,
                    }}
                  />
                )}

                <div
                  className="h-[2px] w-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${card.accent}, #FFFFFF, ${card.secondary}, transparent)`,
                  }}
                />

                <span
                  className="pointer-events-none absolute -right-2 -top-5 font-display text-[7rem] font-bold leading-none opacity-[0.06] sm:text-[9rem]"
                  style={{ color: card.accent }}
                >
                  {card.id}
                </span>

                <div className="relative p-5 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-hud text-[9px] font-semibold tracking-[0.2em] sm:px-3.5 sm:text-[10px] sm:tracking-[0.24em]"
                      style={{ color: card.accent }}
                    >
                      CH {card.id} · {card.eyebrow}
                    </span>
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/[0.08] sm:h-12 sm:w-12 sm:rounded-2xl"
                      style={{
                        color: card.accent,
                        boxShadow: `0 0 22px ${card.glow}, inset 0 1px 0 rgba(255,255,255,0.4)`,
                      }}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:mt-5 sm:text-3xl">
                    {card.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
                    {card.body.map((para, pi) => (
                      <p
                        key={pi}
                        className={`leading-relaxed ${
                          pi === 0
                            ? 'text-[13.5px] text-white/95 sm:text-[15px]'
                            : 'text-xs text-[#E2E8F0]/85 sm:text-sm'
                        }`}
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {card.signature && (
                    <p
                      className="mt-3 font-serif-editorial text-xl italic sm:mt-4 sm:text-2xl"
                      style={{ color: card.accent }}
                    >
                      {card.signature}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/15 pt-3.5 sm:mt-6 sm:gap-2 sm:pt-4">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/20 bg-white/[0.07] px-2.5 py-0.5 text-[10px] font-medium sm:px-3.5 sm:py-1 sm:text-[11px]"
                        style={{ color: card.accent }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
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
          <span className="font-hud text-[10px] tracking-[0.28em] text-[#F5C76B] sm:text-xs sm:tracking-[0.38em]">
            ✦ THE NEXT VERSION OF ME IS UNDER DEVELOPMENT ✦
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            <span className="text-gradient-stellar">RAHUL PRASAD DAS</span>
          </h2>
          <p className="mt-3 max-w-xl font-serif-editorial text-2xl italic text-white/95 sm:mt-4 sm:text-3xl">
            “Learn more. Build better. Dream bigger. To be continued... 🚀”
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <a
              href="https://github.com/dasrahulprasad05-dev/new-year-2027"
              target="_blank"
              rel="noreferrer"
              className="btn-cosmic flex items-center gap-2 rounded-full px-7 py-3.5 font-hud text-[11px] font-semibold tracking-[0.2em] text-white sm:text-xs"
            >
              <Github className="h-4 w-4" />
              <span>FOLLOW MY JOURNEY</span>
            </a>
            <Link
              to="/explore"
              className="btn-gold flex items-center gap-2 rounded-full px-7 py-3.5 font-hud text-[11px] font-semibold tracking-[0.2em] sm:text-xs"
            >
              <Compass className="h-4 w-4" />
              <span>EXPLORE GALAXY 2027</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Progress Rail */}
      <div className="glass-pill absolute bottom-5 z-40 flex w-[min(620px,92vw)] items-center gap-2.5 rounded-full px-4 py-2 sm:bottom-7 sm:gap-3 sm:px-5 sm:py-2.5">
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

        <span className="min-w-[50px] text-center font-hud text-[10px] tabular-nums tracking-widest text-white/85">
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
