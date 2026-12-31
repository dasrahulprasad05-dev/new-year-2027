import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Globe,
  Code2,
  Sparkles,
  Compass,
  ShieldCheck,
  Play,
  RotateCcw,
  ArrowDown,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import TimeTravelScene, { TIME_ERAS } from '../scenes/TimeTravelScene';
import StoryDeck from '../components/about/StoryDeck';
import { cosmicAudio } from '../utils/audio';

const STACK = [
  'React 19',
  'Vite',
  'Three.js',
  'React Three Fiber',
  'Custom GLSL Shaders',
  'Postprocessing HDR Bloom',
  'Framer Motion',
  'Tailwind CSS v4',
  'Web Audio Synthesizer',
  'Express.js API',
  'Zod Validation',
  'AES-256-GCM Vault',
  'Prisma / PostgreSQL Ready',
];

export default function About() {
  const [progress, setProgress] = useState(0); // 0 (2027) -> 1 (2005)
  const [autoPlaying, setAutoPlaying] = useState(false);
  const progressRef = useRef(0);
  const chimePlayedRef = useRef(false);

  const updateProgress = (next) => {
    const clamped = Math.max(0, Math.min(1, next));
    progressRef.current = clamped;
    setProgress(clamped);
    if (clamped >= 0.96 && !chimePlayedRef.current) {
      chimePlayedRef.current = true;
      cosmicAudio.playWishChime();
    } else if (clamped < 0.85) {
      chimePlayedRef.current = false;
    }
  };

  // Auto-pilot time travel playback
  useEffect(() => {
    if (!autoPlaying) return;
    let raf = 0;
    let last = performance.now();
    const step = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const next = progressRef.current + dt * 0.14;
      if (next >= 1) {
        updateProgress(1);
        setAutoPlaying(false);
        return;
      }
      updateProgress(next);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [autoPlaying]);

  const handleWheel = (e) => {
    // Allow smooth scroll-to-time-travel inside the 3D viewport!
    e.preventDefault();
    setAutoPlaying(false);
    updateProgress(progressRef.current + e.deltaY * 0.00055);
  };

  const displayYear = Math.round(2027 - progress * (2027 - 2005));
  const eraIdx = Math.min(
    TIME_ERAS.length - 1,
    Math.floor(progress * (TIME_ERAS.length - 0.01))
  );
  const activeEra = TIME_ERAS[eraIdx];
  const arrived2005 = progress >= 0.94;

  const handleStartAuto = () => {
    if (progress >= 0.98) {
      updateProgress(0);
    }
    cosmicAudio.playWarp();
    setAutoPlaying(true);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#03030A] pt-28">
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 76% 32%, rgba(139,92,246,0.22) 0%, transparent 45%), radial-gradient(circle at 18% 72%, rgba(245,199,107,0.14) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Creator Intro */}
          <div className="lg:col-span-5">
            <span className="font-hud text-[10px] tracking-[0.32em] text-[#22D3EE]">
              SECTOR 08 · ABOUT THE CREATOR
            </span>
            <h1 className="mt-3 font-display text-5xl font-bold tracking-tight text-white">
              Built with craft by <span className="text-gradient-gold">Rahul</span>
            </h1>
            <p className="mt-4 font-serif-editorial text-2xl italic text-[#CBD5E1]">
              “A New Year deserves more than a static banner—it deserves an entire universe you can step inside.”
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#94A3B8]">
              Project Galaxy 2027 was crafted as an interactive celebration of new beginnings. Scroll inside the Time Portal beside you to travel backwards through glowing 3D mesh loops all the way to <span className="font-semibold text-[#F5C76B]">2005</span>—the year Rahul was born.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('rahul-story')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-gold flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 font-hud text-[11px] font-semibold tracking-[0.18em]"
              >
                <ArrowDown className="h-4 w-4" />
                <span>READ MY 10 CHAPTERS</span>
              </button>
              <a
                href="https://github.com/dasrahulprasad05-dev/new-year-2027"
                target="_blank"
                rel="noreferrer"
                className="btn-cosmic flex items-center gap-2 rounded-full px-6 py-3 font-hud text-[11px] font-semibold tracking-[0.18em] text-white"
              >
                <Github className="h-4 w-4" />
                <span>GITHUB</span>
              </a>
              <Link
                to="/explore"
                className="btn-ghost-glass flex items-center gap-2 rounded-full px-6 py-3 text-xs text-white"
              >
                <Compass className="h-4 w-4 text-[#22D3EE]" />
                <span>Return to Universe</span>
              </Link>
            </div>
          </div>

          {/* Right: Interactive Scroll-to-Time-Travel 3D Mesh Tunnel */}
          <div className="lg:col-span-7">
            <div
              onWheel={handleWheel}
              className="glass-panel relative h-[460px] w-full overflow-hidden rounded-3xl"
              style={{
                borderColor: `${activeEra.color}55`,
                boxShadow: `0 28px 90px rgba(0,0,0,0.75), 0 0 60px ${activeEra.color}22`,
              }}
            >
              <TimeTravelScene progressRef={progressRef} />

              {/* Top Overlay: Prompt + Year Counter */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5">
                <div className="glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5">
                  <ArrowDown
                    className={`h-3.5 w-3.5 ${arrived2005 ? 'text-[#F5C76B]' : 'animate-bounce text-[#22D3EE]'}`}
                  />
                  <span className="font-hud text-[9px] tracking-[0.26em] text-white/90">
                    {arrived2005 ? 'ORIGIN REACHED · 2005' : 'SCROLL TO TIME TRAVEL'}
                  </span>
                </div>

                <div className="text-right">
                  <span
                    className="font-hud text-4xl font-bold tabular-nums drop-shadow-[0_0_24px_rgba(0,0,0,0.9)]"
                    style={{ color: activeEra.color }}
                  >
                    {displayYear}
                  </span>
                  <span className="block font-hud text-[9px] tracking-[0.22em] text-white/60">
                    {arrived2005 ? 'THE ORIGIN' : 'REWINDING TIME'}
                  </span>
                </div>
              </div>

              {/* Bottom Era Caption + Scrubber + Play */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03030A]/95 via-[#03030A]/65 to-transparent p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEra.year}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mb-3"
                  >
                    <p
                      className="font-display text-xl font-bold"
                      style={{ color: arrived2005 ? '#F5C76B' : '#FFFFFF' }}
                    >
                      {arrived2005 ? '✦ 2005 — Developer Rahul Was Born ✦' : activeEra.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#CBD5E1]">{activeEra.subtitle}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={autoPlaying ? () => setAutoPlaying(false) : handleStartAuto}
                    className="btn-ghost-glass flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[11px] font-medium text-white"
                  >
                    {arrived2005 ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5 text-[#F5C76B]" />
                        <span>Replay</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#22D3EE]" />
                        <span>{autoPlaying ? 'Pause' : 'Auto'}</span>
                      </>
                    )}
                  </button>

                  {/* Interactive Year Scrubber Dots */}
                  <div className="relative flex flex-1 items-center justify-between px-1">
                    <div className="absolute inset-x-1 h-[2px] rounded-full bg-white/15" />
                    <div
                      className="absolute left-1 h-[2px] rounded-full transition-all duration-100"
                      style={{
                        width: `${progress * 98}%`,
                        background: 'linear-gradient(90deg, #A78BFA, #22D3EE, #F5C76B)',
                      }}
                    />
                    {TIME_ERAS.map((era, idx) => {
                      const stopProgress = idx / (TIME_ERAS.length - 1);
                      const reached = progress >= stopProgress - 0.04;
                      return (
                        <button
                          key={era.year}
                          type="button"
                          onClick={() => {
                            setAutoPlaying(false);
                            updateProgress(stopProgress);
                            cosmicAudio.playPlanetTone(320 + idx * 55);
                          }}
                          className="group relative z-10 flex cursor-pointer flex-col items-center"
                          title={`Jump to ${era.year}`}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full transition-transform group-hover:scale-125"
                            style={{
                              backgroundColor: reached ? era.color : 'rgba(255,255,255,0.28)',
                              boxShadow: reached ? `0 0 12px ${era.color}` : 'none',
                            }}
                          />
                          <span className="mt-1.5 font-hud text-[8px] text-white/60">
                            {era.year}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: 'Procedural 3D Universe',
              desc: 'Custom GLSL shaders power the Event Horizon portal, plasma Sol 2027 star, and Fresnel planetary atmospheres with selective HDR bloom.',
              accent: '#F5C76B',
            },
            {
              icon: ShieldCheck,
              title: 'Encrypted Time Capsules',
              desc: 'Messages to your future self are sealed with AES-256-GCM encryption and gated behind unique cryptographic access keys.',
              accent: '#22D3EE',
            },
            {
              icon: Code2,
              title: 'Production Architecture',
              desc: 'Clean React 19 + Vite frontend paired with a validated, rate-limited Express API and a PostgreSQL Prisma schema ready for deployment.',
              accent: '#A78BFA',
            },
          ].map(({ icon: Icon, title, desc, accent }) => (
            <motion.div
              key={title}
              whileHover={{ y: -4 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]"
                style={{ color: accent, boxShadow: `0 0 24px ${accent}25` }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech Constellation */}
        <div className="glass-panel mt-10 rounded-3xl p-8">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-hud text-[10px] tracking-[0.26em] text-[#94A3B8]">
              <Globe className="h-3.5 w-3.5 text-[#22D3EE]" /> TECHNOLOGY CONSTELLATION
            </span>
            <span className="font-hud text-[10px] tracking-[0.2em] text-[#F5C76B]">
              GALAXY 2027 · v1.0
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {STACK.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#E2E8F0]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Viewport Pinned GSAP ScrollTrigger 10-Card 3D Story Ribbon */}
      <div className="mt-20">
        <StoryDeck />
      </div>
    </div>
  );
}
