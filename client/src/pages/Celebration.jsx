import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { getCountdownTo2027, formatKolkataNow, pad2 } from '../utils/time';
import { cosmicAudio } from '../utils/audio';
import { useGalaxy } from '../context/GalaxyContext';

const FIREWORK_PALETTES = [
  ['#F5C76B', '#FDE68A', '#FFFBEB'],
  ['#22D3EE', '#67E8F9', '#A78BFA'],
  ['#F472B6', '#FBCFE8', '#F5C76B'],
  ['#A78BFA', '#C4B5FD', '#22D3EE'],
  ['#FB923C', '#FDBA74', '#FEF08A'],
  ['#34D399', '#6EE7B7', '#A7F3D0'],
];

export default function Celebration() {
  const canvasRef = useRef(null);
  const rocketsRef = useRef([]);
  const particlesRef = useRef([]);
  const finaleTimerRef = useRef(null);
  const { soundEnabled, toggleSound } = useGalaxy();

  const [countdown, setCountdown] = useState(() => getCountdownTo2027());
  const [istClock, setIstClock] = useState(() => formatKolkataNow());
  const [revealed, setRevealed] = useState(() => getCountdownTo2027().reached);
  const [finaleActive, setFinaleActive] = useState(false);

  const spawnBurst = useCallback((x, y, style = 'sphere') => {
    const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    const count = style === 'ring' ? 68 : 96;

    for (let i = 0; i < count; i++) {
      let angle;
      let speed;
      if (style === 'ring') {
        angle = (i / count) * Math.PI * 2;
        speed = 4.2 + Math.random() * 0.6;
      } else {
        angle = Math.random() * Math.PI * 2;
        speed = (1.2 + Math.random() * 5.2) * (Math.random() < 0.25 ? 0.55 : 1);
      }

      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.011,
        size: style === 'ring' ? 2.4 : 1.7 + Math.random() * 2.1,
        color: palette[Math.floor(Math.random() * palette.length)],
        gravity: 0.055,
        friction: 0.978,
        trail: [],
      });
    }
    cosmicAudio.playFireworkBoom(style === 'ring' ? 1.1 : 0.9);
  }, []);

  const launchRocket = useCallback(
    (targetX, targetY) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      const tx = targetX ?? w * (0.14 + Math.random() * 0.72);
      const ty = targetY ?? h * (0.14 + Math.random() * 0.38);
      const startX = tx + (Math.random() - 0.5) * 140;
      const speedY = -10.5 - Math.random() * 4;
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];

      rocketsRef.current.push({
        x: startX,
        y: h + 10,
        tx,
        ty,
        vx: (tx - startX) / 46,
        vy: speedY,
        color: palette[0],
        style: Math.random() < 0.32 ? 'ring' : 'sphere',
      });
    },
    []
  );

  // Live countdown ticker
  useEffect(() => {
    const id = setInterval(() => {
      const next = getCountdownTo2027();
      setCountdown(next);
      setIstClock(formatKolkataNow());
      if (next.reached && !revealed) {
        setRevealed(true);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [revealed]);

  // High-FPS Fireworks Canvas Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Subtle background star dots for the celebration sky
    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.6,
      a: 0.25 + Math.random() * 0.65,
    }));

    let raf = 0;
    let ambientTimer = 0;

    const loop = () => {
      raf = requestAnimationFrame(loop);
      ctx.fillStyle = 'rgba(3, 3, 10, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Gentle ambient stars
      for (const s of stars) {
        ctx.fillStyle = `rgba(238,242,255,${s.a * 0.45})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ambientTimer += 1;
      const interval = revealed ? 34 : 92;
      if (ambientTimer > interval) {
        ambientTimer = 0;
        launchRocket();
      }

      // Update rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.shadowBlur = 16;
        ctx.shadowColor = r.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (r.y <= r.ty || r.vy >= -0.8) {
          spawnBurst(r.x, r.y, r.style);
          rocketsRef.current.splice(i, 1);
        }
      }

      // Update particles with luminous willow trails
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 6) p.trail.shift();

        p.vx *= p.friction;
        p.vy *= p.friction;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.45;
          ctx.lineWidth = p.size * 0.85;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }
    };

    // Immediate opening salvo
    setTimeout(() => launchRocket(window.innerWidth * 0.3, window.innerHeight * 0.28), 250);
    setTimeout(() => launchRocket(window.innerWidth * 0.7, window.innerHeight * 0.24), 520);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      if (finaleTimerRef.current) clearInterval(finaleTimerRef.current);
    };
  }, [launchRocket, spawnBurst, revealed]);

  const triggerFinale = () => {
    if (!soundEnabled) toggleSound();
    setRevealed(true);
    setFinaleActive(true);
    cosmicAudio.playWishChime();
    let count = 0;
    if (finaleTimerRef.current) clearInterval(finaleTimerRef.current);
    finaleTimerRef.current = setInterval(() => {
      launchRocket();
      if (Math.random() < 0.7) launchRocket();
      count += 1;
      if (count >= 16) {
        clearInterval(finaleTimerRef.current);
        setFinaleActive(false);
      }
    }, 240);
  };

  const handleCanvasClick = (e) => {
    launchRocket(e.clientX, e.clientY);
  };

  return (
    <div
      className="relative h-screen w-full cursor-crosshair overflow-hidden bg-[#03030A]"
      onClick={handleCanvasClick}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 h-full w-full" />

      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <span className="glass-pill rounded-full px-5 py-2 font-hud text-[10px] tracking-[0.34em] text-[#F5C76B]">
                SECTOR 07 · GRAND CELEBRATION · ASIA/KOLKATA ({istClock} IST)
              </span>

              <h1 className="mt-6 font-serif-editorial text-4xl italic text-[#EEF2FF]/90 md:text-5xl">
                Countdown to the Dawn of 2027
              </h1>

              {/* Monumental Glass Countdown Units */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-6">
                {[
                  { label: 'DAYS', value: pad2(countdown.days) },
                  { label: 'HOURS', value: pad2(countdown.hours) },
                  { label: 'MINUTES', value: pad2(countdown.minutes) },
                  { label: 'SECONDS', value: pad2(countdown.seconds), accent: true },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="glass-panel flex h-32 w-32 flex-col items-center justify-center rounded-3xl md:h-40 md:w-40"
                    style={
                      unit.accent
                        ? { borderColor: 'rgba(34,211,238,0.55)', boxShadow: '0 0 50px rgba(34,211,238,0.22)' }
                        : {}
                    }
                  >
                    <span
                      className={`font-hud text-5xl font-bold tabular-nums md:text-6xl ${
                        unit.accent ? 'text-[#22D3EE]' : 'text-white'
                      }`}
                    >
                      {unit.value}
                    </span>
                    <span className="mt-2 font-hud text-[10px] tracking-[0.28em] text-[#94A3B8]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerFinale();
                  }}
                  className="btn-gold flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-4 font-hud text-xs font-semibold tracking-[0.24em]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>TRIGGER 2027 REVEAL</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSound();
                  }}
                  className="btn-ghost-glass flex cursor-pointer items-center gap-2 rounded-full px-6 py-4 text-xs text-white"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-[#22D3EE]" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-[#94A3B8]" />
                  )}
                  <span>{soundEnabled ? 'Firework Audio On' : 'Enable Firework Audio'}</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <span className="font-hud text-xs tracking-[0.42em] text-[#F5C76B] drop-shadow-[0_0_20px_rgba(245,199,107,0.6)]">
                ✦ WELCOME TO A NEW BEGINNING ✦
              </span>
              <h1 className="mt-2 font-display text-[7.5rem] font-bold leading-none tracking-[-0.04em] md:text-[12rem]">
                <span className="text-gradient-stellar drop-shadow-[0_0_80px_rgba(245,199,107,0.42)]">
                  2027
                </span>
              </h1>
              <p className="mt-2 font-serif-editorial text-3xl italic text-white/95 md:text-4xl">
                Happy New Year — May your universe shine brighter than ever before.
              </p>

              <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  disabled={finaleActive}
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerFinale();
                  }}
                  className="btn-cosmic flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-4 font-hud text-xs font-semibold tracking-[0.22em] text-white disabled:opacity-60"
                >
                  <Flame className="h-4 w-4" />
                  <span>{finaleActive ? 'FINALE LAUNCHING...' : 'GRAND FINALE BARRAGE'}</span>
                </button>
                {!countdown.reached && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setRevealed(false);
                    }}
                    className="btn-ghost-glass flex cursor-pointer items-center gap-2 rounded-full px-6 py-4 text-xs text-[#CBD5E1]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Back to Countdown</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="pointer-events-none fixed bottom-6 font-hud text-[10px] tracking-[0.3em] text-white/45">
          CLICK ANYWHERE IN THE SKY TO LAUNCH A FIREWORK
        </p>
      </div>
    </div>
  );
}
