import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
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
  ['#60A5FA', '#E879F9', '#FEF9C3'],
  ['#FB7185', '#FDE047', '#FFFFFF'],
];

function YearOdometerReveal({ replayKey, onLockSeven }) {
  const containerRef = useRef(null);
  const sixRef = useRef(null);
  const sevenRef = useRef(null);
  const flashRef = useRef(null);
  const eyebrowRef = useRef(null);
  const taglineRef = useRef(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(sixRef.current, { yPercent: 0, opacity: 1, scale: 1 });
      gsap.set(sevenRef.current, { yPercent: 125, opacity: 0, scale: 0.85 });
      gsap.set(flashRef.current, { opacity: 0, scale: 0.4 });
      gsap.set([eyebrowRef.current, taglineRef.current, controlsRef.current], {
        opacity: 0,
        y: 22,
      });

      const tl = gsap.timeline();

      // Dramatic entrance of 2026
      tl.fromTo(
        containerRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' }
      )
        // Hold breath on 2026 briefly
        .to({}, { duration: 0.55 })
        // 6 glides upward out of frame
        .to(
          sixRef.current,
          {
            yPercent: -125,
            opacity: 0,
            scale: 0.82,
            rotation: -6,
            duration: 1.05,
            ease: 'power3.inOut',
          },
          'flip'
        )
        // 7 rises gracefully from below & locks in with golden bounce
        .to(
          sevenRef.current,
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 1.15,
            ease: 'back.out(1.35)',
            onStart: () => {
              if (onLockSeven) onLockSeven();
            },
          },
          'flip+=0.08'
        )
        // Golden nova flash behind the 7 when it locks in
        .to(
          flashRef.current,
          { opacity: 0.95, scale: 1.65, duration: 0.38, ease: 'power2.out' },
          'flip+=0.55'
        )
        .to(
          flashRef.current,
          { opacity: 0, scale: 2.35, duration: 0.85, ease: 'power2.out' },
          'flip+=0.93'
        )
        // Reveal eyebrow, poetic tagline, and buttons
        .to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 'flip+=0.7')
        .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, 'flip+=0.85')
        .to(controlsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 'flip+=1.0');
    });

    return () => ctx.revert();
  }, [replayKey]);

  return { containerRef, sixRef, sevenRef, flashRef, eyebrowRef, taglineRef, controlsRef };
}

function Revealed2027Stage({
  replayKey,
  finaleActive,
  reached,
  onTriggerFinale,
  onReplayFlip,
  onBack,
  onLockSeven,
}) {
  const { containerRef, sixRef, sevenRef, flashRef, eyebrowRef, taglineRef, controlsRef } =
    YearOdometerReveal({ replayKey, onLockSeven });

  return (
    <div ref={containerRef} className="relative flex flex-col items-center">
      <span
        ref={eyebrowRef}
        className="font-hud text-xs tracking-[0.42em] text-[#F5C76B] drop-shadow-[0_0_20px_rgba(245,199,107,0.65)]"
      >
        ✦ WELCOME TO A NEW BEGINNING ✦
      </span>

      {/* Monumental GSAP 2026 -> 2027 Odometer */}
      <div className="relative mt-3 flex items-center justify-center font-display text-[4.8rem] font-bold leading-none tracking-[-0.04em] sm:text-[7.5rem] md:text-[12.5rem]">
        {/* Radial flash behind digit slot */}
        <div
          ref={flashRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-[-0.1em] top-1/2 h-[1.4em] w-[1.4em] -translate-y-1/2 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255,250,214,0.95) 0%, rgba(245,199,107,0.75) 38%, rgba(139,92,246,0.35) 68%, transparent 100%)',
          }}
        />

        <span className="text-gradient-stellar drop-shadow-[0_0_65px_rgba(139,92,246,0.35)]">
          202
        </span>

        {/* Masked Flip Slot: 6 exits upward, 7 rises from downward */}
        <span className="relative inline-block h-[1.08em] w-[0.68em] overflow-hidden align-top">
          <span
            ref={sixRef}
            className="absolute inset-0 flex items-center justify-center text-[#CBD5E1]/90"
          >
            6
          </span>
          <span
            ref={sevenRef}
            className="absolute inset-0 flex items-center justify-center text-gradient-gold drop-shadow-[0_0_65px_rgba(245,199,107,0.65)]"
          >
            7
          </span>
        </span>
      </div>

      <p
        ref={taglineRef}
        className="mt-3 font-serif-editorial text-3xl italic text-white/95 md:text-4xl"
      >
        Happy New Year — May your universe shine brighter than ever before.
      </p>

      <div
        ref={controlsRef}
        className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-4"
      >
        <button
          type="button"
          disabled={finaleActive}
          onClick={(e) => {
            e.stopPropagation();
            onTriggerFinale();
          }}
          className="btn-cosmic flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-4 font-hud text-xs font-semibold tracking-[0.22em] text-white disabled:opacity-60"
        >
          <Flame className="h-4 w-4" />
          <span>{finaleActive ? 'FINALE LAUNCHING...' : 'GRAND FINALE BARRAGE'}</span>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReplayFlip();
          }}
          className="btn-ghost-glass flex cursor-pointer items-center gap-2 rounded-full px-6 py-4 text-xs text-[#F5C76B]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Replay 6 → 7</span>
        </button>

        {!reached && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onBack();
            }}
            className="btn-ghost-glass flex cursor-pointer items-center gap-2 rounded-full px-6 py-4 text-xs text-[#CBD5E1]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Back to Countdown</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function Celebration() {
  const canvasRef = useRef(null);
  const rocketsRef = useRef([]);
  const particlesRef = useRef([]);
  const finaleTimerRef = useRef(null);
  const { soundEnabled, toggleSound } = useGalaxy();

  const [countdown, setCountdown] = useState(() => getCountdownTo2027());
  const [istClock, setIstClock] = useState(() => formatKolkataNow());
  const [revealed, setRevealed] = useState(() => getCountdownTo2027().reached);
  const [replayKey, setReplayKey] = useState(0);
  const [finaleActive, setFinaleActive] = useState(false);

  const spawnBurst = useCallback((x, y, style = 'sphere') => {
    const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    const isMobile = window.innerWidth < 768;
    const count = isMobile
      ? style === 'willow' ? 60 : style === 'double-ring' ? 56 : 64
      : style === 'willow' ? 105 : style === 'double-ring' ? 92 : 102;
    const maxParticles = isMobile ? 520 : 1250;
    if (particlesRef.current.length > maxParticles) {
      particlesRef.current.splice(0, particlesRef.current.length - maxParticles);
    }

    for (let i = 0; i < count; i++) {
      let angle;
      let speed;
      let gravity = 0.055;
      let friction = 0.978;
      let decay = 0.007 + Math.random() * 0.009;
      let color = palette[Math.floor(Math.random() * palette.length)];
      let size = 1.8 + Math.random() * 2.2;

      if (style === 'double-ring') {
        const outer = i % 2 === 0;
        angle = ((Math.floor(i / 2)) / (count / 2)) * Math.PI * 2;
        speed = outer ? 5.6 + Math.random() * 0.45 : 3.2 + Math.random() * 0.35;
        color = outer ? palette[0] : palette[1];
        size = outer ? 2.5 : 2.1;
      } else if (style === 'willow') {
        angle = Math.random() * Math.PI * 2;
        speed = 1.6 + Math.random() * 4.4;
        gravity = 0.072;
        friction = 0.962;
        decay = 0.0045 + Math.random() * 0.0055;
        color = i % 4 === 0 ? '#FFFBEB' : '#F5C76B';
        size = 2.0 + Math.random() * 1.4;
      } else if (style === 'crackler') {
        angle = Math.random() * Math.PI * 2;
        speed = (1.4 + Math.random() * 6.2) * (Math.random() < 0.3 ? 0.48 : 1);
        decay = 0.0065 + Math.random() * 0.011;
        color = i % 3 === 0 ? '#FFFFFF' : palette[Math.floor(Math.random() * palette.length)];
        size = 1.6 + Math.random() * 2.6;
      } else {
        angle = Math.random() * Math.PI * 2;
        speed = (1.5 + Math.random() * 5.8) * (Math.random() < 0.25 ? 0.52 : 1);
      }

      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay,
        size,
        color,
        gravity,
        friction,
        twinkle: style === 'crackler' && Math.random() < 0.55,
        trail: [],
      });
    }
    cosmicAudio.playFireworkBoom(style === 'double-ring' ? 1.15 : style === 'willow' ? 0.95 : 0.9);
  }, []);

  const launchRocket = useCallback((targetX, targetY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const tx = targetX ?? w * (0.08 + Math.random() * 0.84);
    const ty = targetY ?? h * (0.1 + Math.random() * 0.44);
    const startX = tx + (Math.random() - 0.5) * 180;
    const speedY = -11 - Math.random() * 4.5;
    const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    const styles = ['sphere', 'double-ring', 'willow', 'crackler'];

    rocketsRef.current.push({
      x: startX,
      y: h + 10,
      tx,
      ty,
      vx: (tx - startX) / 44,
      vy: speedY,
      color: palette[0],
      style: styles[Math.floor(Math.random() * styles.length)],
    });
  }, []);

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
      const interval = revealed ? 16 : 38;
      if (ambientTimer > interval) {
        ambientTimer = 0;
        launchRocket();
        if (Math.random() < (revealed ? 0.72 : 0.45)) launchRocket();
        if (revealed && Math.random() < 0.35) launchRocket();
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

        const flicker = p.twinkle ? 0.45 + Math.random() * 0.65 : 1;

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.48 * flicker;
          ctx.lineWidth = p.size * 0.9;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * flicker;
        ctx.shadowBlur = 14;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }
    };

    // Rich opening salvo (5 simultaneous shells across the sky)
    [0.16, 0.34, 0.52, 0.7, 0.84].forEach((xr, idx) => {
      setTimeout(
        () => launchRocket(window.innerWidth * xr, window.innerHeight * (0.18 + (idx % 2) * 0.12)),
        idx * 170 + 120
      );
    });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      if (finaleTimerRef.current) clearInterval(finaleTimerRef.current);
    };
  }, [launchRocket, spawnBurst, revealed]);

  const launchBarrage = useCallback(() => {
    setFinaleActive(true);
    let count = 0;
    if (finaleTimerRef.current) clearInterval(finaleTimerRef.current);
    finaleTimerRef.current = setInterval(() => {
      launchRocket();
      launchRocket();
      if (Math.random() < 0.75) launchRocket();
      count += 1;
      if (count >= 20) {
        clearInterval(finaleTimerRef.current);
        setFinaleActive(false);
      }
    }, 180);
  }, [launchRocket]);

  const triggerFinale = () => {
    if (!soundEnabled) toggleSound();
    if (!revealed) {
      setRevealed(true);
      setReplayKey((k) => k + 1);
    } else {
      cosmicAudio.playWishChime();
      launchBarrage();
    }
  };

  const handleReplayFlip = () => {
    if (!soundEnabled) toggleSound();
    setReplayKey((k) => k + 1);
  };

  const handleLockSeven = useCallback(() => {
    cosmicAudio.playWishChime();
    // Fire synchronized center fireworks right as the 7 locks in!
    const w = window.innerWidth;
    const h = window.innerHeight;
    launchRocket(w * 0.5, h * 0.25);
    setTimeout(() => launchRocket(w * 0.3, h * 0.22), 140);
    setTimeout(() => launchRocket(w * 0.7, h * 0.22), 140);
    setTimeout(() => launchBarrage(), 420);
  }, [launchRocket, launchBarrage]);

  const handleCanvasClick = (e) => {
    launchRocket(e.clientX, e.clientY);
    setTimeout(() => launchRocket(e.clientX + (Math.random() - 0.5) * 160, e.clientY + (Math.random() - 0.5) * 90), 90);
    setTimeout(() => launchRocket(e.clientX + (Math.random() - 0.5) * 180, e.clientY + (Math.random() - 0.5) * 90), 180);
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
              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-5 md:gap-6">
                {[
                  { label: 'DAYS', value: pad2(countdown.days) },
                  { label: 'HOURS', value: pad2(countdown.hours) },
                  { label: 'MINUTES', value: pad2(countdown.minutes) },
                  { label: 'SECONDS', value: pad2(countdown.seconds), accent: true },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="glass-panel flex h-28 w-28 flex-col items-center justify-center rounded-2xl sm:h-32 sm:w-32 sm:rounded-3xl md:h-40 md:w-40"
                    style={
                      unit.accent
                        ? { borderColor: 'rgba(34,211,238,0.55)', boxShadow: '0 0 50px rgba(34,211,238,0.22)' }
                        : {}
                    }
                  >
                    <span
                      className={`font-hud text-4xl font-bold tabular-nums sm:text-5xl md:text-6xl ${
                        unit.accent ? 'text-[#22D3EE]' : 'text-white'
                      }`}
                    >
                      {unit.value}
                    </span>
                    <span className="mt-1.5 font-hud text-[9px] tracking-[0.24em] text-[#94A3B8] sm:mt-2 sm:text-[10px] sm:tracking-[0.28em]">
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
              key={`revealed-${replayKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <Revealed2027Stage
                replayKey={replayKey}
                finaleActive={finaleActive}
                reached={countdown.reached}
                onTriggerFinale={triggerFinale}
                onReplayFlip={handleReplayFlip}
                onBack={() => setRevealed(false)}
                onLockSeven={handleLockSeven}
              />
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
