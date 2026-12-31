import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ExternalLink, ShieldCheck, Cpu, ArrowUpRight, Copy, Check } from 'lucide-react';
import HackerScene from '../scenes/HackerScene';

// Developer portfolio URL
const DEVELOPER_LINK_URL = 'https://rahul-protfolio-orcin.vercel.app/';

const TERMINAL_LINES = [
  { cmd: 'whoami', out: 'Rahul Prasad Das — Dreamer · Developer · AI Explorer' },
  { cmd: 'location --origin', out: 'Odisha, India · Est. 2005' },
  { cmd: 'stack --active', out: 'React · Three.js · GSAP · Node.js · Python · ML / Agentic AI' },
  { cmd: 'projects --status', out: 'Galaxy 2027 · CampusGrid · Swasthya Sathi AI · Krushi Sahayak · Examodia' },
];

export default function Developers() {
  const rainCanvasRef = useRef(null);
  const [visibleLines, setVisibleLines] = useState(1);
  const [copied, setCopied] = useState(false);

  // Classic crisp Matrix rain backdrop
  useEffect(() => {
    const canvas = rainCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const chars = '01アイウエオカキクケコサシスセソタチツテト<>/{}[]#$%';
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let tick = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      tick += 1;
      if (tick % 2 !== 0) return;

      ctx.fillStyle = 'rgba(2, 8, 6, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        ctx.fillStyle = Math.random() < 0.08 ? '#A7F3D0' : Math.random() < 0.25 ? '#22D3EE' : '#10B981';
        ctx.globalAlpha = 0.28;
        ctx.fillText(ch, x, y);
        ctx.globalAlpha = 1;

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Sequenced terminal reveal
  useEffect(() => {
    const id = setInterval(() => {
      setVisibleLines((n) => {
        if (n >= TERMINAL_LINES.length) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, 520);
    return () => clearInterval(id);
  }, []);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(DEVELOPER_LINK_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#020806]">
      {/* Matrix falling binary/code rain */}
      <canvas ref={rainCanvasRef} className="pointer-events-none fixed inset-0 z-0 opacity-85" />

      {/* Interactive 3D Hacking Cyber Core & Neon Grid */}
      <div className="fixed inset-0 z-10">
        <HackerScene />
      </div>

      {/* Subtle CRT scanline overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 opacity-15"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(16,185,129,0.22) 0px, rgba(16,185,129,0.22) 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Live Cyber HUD Telemetry Corners */}
      <div className="pointer-events-none fixed left-6 top-24 z-30 hidden space-y-1 font-mono text-[10px] tracking-[0.2em] text-emerald-400/65 lg:block">
        <p>NODE :: ODISHA-IN-01</p>
        <p>CIPHER :: AES-256-GCM</p>
        <p>UPLINK :: 99.98% STABLE</p>
      </div>
      <div className="pointer-events-none fixed right-6 top-24 z-30 hidden space-y-1 text-right font-mono text-[10px] tracking-[0.2em] text-cyan-300/65 lg:block">
        <p>PROTOCOL :: GALAXY-2027</p>
        <p>ACCESS :: PUBLIC-NODE</p>
        <p>HOST :: VERCEL // SECURE</p>
      </div>

      {/* Foreground Hacker Terminal Content */}
      <div className="relative z-30 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 pb-16 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full overflow-hidden rounded-3xl border border-emerald-400/45 bg-[#020C09]/78 shadow-[0_32px_120px_rgba(0,0,0,0.9),0_0_85px_rgba(16,185,129,0.28)] backdrop-blur-xl"
        >
          {/* Neon L-corner framing brackets */}
          <span className="pointer-events-none absolute left-2 top-2 h-5 w-5 border-l-2 border-t-2 border-emerald-300/90" />
          <span className="pointer-events-none absolute right-2 top-2 h-5 w-5 border-r-2 border-t-2 border-cyan-300/90" />
          <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b-2 border-l-2 border-cyan-300/90" />
          <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-emerald-300/90" />

          {/* Sweeping horizontal laser scan line */}
          <motion.div
            animate={{ y: ['0%', '620%'] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent"
          />
          {/* Terminal Window Chrome */}
          <div className="flex items-center justify-between border-b border-emerald-400/25 bg-emerald-950/45 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
              <span className="ml-3 flex items-center gap-1.5 font-mono text-xs text-emerald-300/90">
                <Terminal className="h-3.5 w-3.5" />
                root@galaxy-2027:~/developers
              </span>
            </div>
            <span className="flex items-center gap-1.5 font-hud text-[9px] tracking-[0.22em] text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399]" />
              ONLINE
            </span>
          </div>

          {/* Terminal Body */}
          <div className="p-8 md:p-10">
            <div className="space-y-3 font-mono text-xs sm:text-sm">
              {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
                <motion.div
                  key={line.cmd}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-emerald-400">
                    <span className="text-cyan-400">rahul@dev</span>
                    <span className="text-white/50">:~$</span> {line.cmd}
                  </p>
                  <p className="mt-0.5 pl-4 text-emerald-100/90">{line.out}</p>
                </motion.div>
              ))}
              <p className="text-emerald-400">
                <span className="text-cyan-400">rahul@dev</span>
                <span className="text-white/50">:~$</span>{' '}
                <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400 align-middle" />
              </p>
            </div>

            {/* Highlighted CTA Box */}
            <div className="mt-9 rounded-2xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/12 via-cyan-500/8 to-transparent p-7 text-center">
              <span className="inline-flex items-center gap-1.5 font-hud text-[10px] tracking-[0.3em] text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                DEVELOPER ACCESS PORTAL
              </span>

              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                Know more about <span className="text-emerald-300">developer</span>
              </h1>
              <p className="mt-2 font-mono text-xs text-emerald-100/75">
                Click the link below to open the developer profile & explore more builds.
              </p>

              {/* Clickable Hyperlink Button */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={DEVELOPER_LINK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-emerald-300/70 bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-3.5 font-hud text-xs font-bold tracking-[0.2em] text-[#02120B] shadow-[0_0_32px_rgba(16,185,129,0.5)] transition hover:scale-[1.03] hover:shadow-[0_0_48px_rgba(34,211,238,0.65)]"
                >
                  <span>CLICK THE LINK</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex cursor-pointer items-center gap-2 rounded-full border border-emerald-400/35 bg-black/50 px-5 py-3.5 font-mono text-xs text-emerald-200 transition hover:border-emerald-300 hover:text-white"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Link Copied' : 'Copy URL'}</span>
                </button>
              </div>

              {/* Explicit Hyperlink Display */}
              <a
                href={DEVELOPER_LINK_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 underline decoration-cyan-400/45 underline-offset-4 transition hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{DEVELOPER_LINK_URL}</span>
              </a>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 font-mono text-[11px] text-emerald-300/60">
              <Cpu className="h-3.5 w-3.5" />
              <span>SYSTEM: GALAXY 2027 · DEVELOPERS NODE</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
