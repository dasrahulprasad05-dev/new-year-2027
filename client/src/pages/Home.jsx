import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles, Volume2 } from 'lucide-react';
import PortalScene from '../scenes/PortalScene';
import { useGalaxy } from '../context/GalaxyContext';
import { cosmicAudio } from '../utils/audio';
import { getCountdownTo2027, pad2 } from '../utils/time';

export default function Home() {
  const navigate = useNavigate();
  const { soundEnabled, toggleSound } = useGalaxy();
  const [warping, setWarping] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdownTo2027());

  useEffect(() => {
    const id = setInterval(() => setCountdown(getCountdownTo2027()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleEnter = () => {
    if (warping) return;
    if (!soundEnabled) {
      toggleSound();
    }
    cosmicAudio.playWarp();
    setWarping(true);
    setTimeout(() => {
      navigate('/explore');
    }, 1050);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#03030A]">
      {/* Full-screen 3D Event Horizon Galaxy Portal */}
      <div className="absolute inset-0 z-0">
        <PortalScene warping={warping} />
      </div>

      {/* Subtle radial readability vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at center, rgba(3,3,10,0.08) 0%, rgba(3,3,10,0.48) 72%, rgba(3,3,10,0.85) 100%)',
        }}
      />

      {/* Warp flash overlay */}
      <motion.div
        initial={false}
        animate={{ opacity: warping ? 0.92 : 0 }}
        transition={{ duration: 0.95, ease: 'easeIn' }}
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(167,139,250,0.75) 40%, rgba(3,3,10,1) 100%)',
        }}
      />

      {/* Editorial Hero Content Overlay */}
      <motion.div
        animate={{ opacity: warping ? 0 : 1, scale: warping ? 1.08 : 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 flex h-full flex-col items-center justify-between px-8 pb-10 pt-24 text-center"
      >
        {/* Top poetic eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="glass-pill flex items-center gap-3 rounded-full px-5 py-2"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F5C76B]" />
          <span className="font-hud text-[10px] tracking-[0.34em] text-[#E2E8F0]">
            THE UNIVERSE OF NEW BEGINNINGS
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
        </motion.div>

        {/* Center Monumental Portal Headline */}
        <div className="flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28 }}
            className="font-serif-editorial text-2xl italic tracking-wide text-[#F5C76B]/95 drop-shadow-[0_0_25px_rgba(245,199,107,0.4)] md:text-3xl"
          >
            Welcome beyond the stars
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.4 }}
            className="mt-2 font-display text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-7xl md:text-[7.2rem]"
          >
            <span className="text-gradient-stellar drop-shadow-[0_0_45px_rgba(139,92,246,0.38)]">
              GALAXY 2027
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.56 }}
            className="mt-4 max-w-xl px-2 text-sm font-light tracking-wide text-[#CBD5E1]/90 sm:mt-5 sm:text-base md:text-lg"
          >
            Explore the universe. Discover your possibilities. Begin again.
          </motion.p>

          {/* Primary Portal CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.72 }}
            className="pointer-events-auto mt-7 flex flex-col items-center gap-3 sm:mt-9 sm:flex-row sm:gap-4"
          >
            <button
              type="button"
              onClick={handleEnter}
              className="btn-cosmic group flex cursor-pointer items-center gap-3 rounded-full px-7 py-3.5 font-hud text-[11px] font-semibold tracking-[0.22em] text-white sm:px-9 sm:py-4 sm:text-xs sm:tracking-[0.26em]"
            >
              <span>ENTER THE GALAXY</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/celebration')}
              className="btn-ghost-glass flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 font-hud text-[10px] tracking-[0.22em] text-[#F5C76B] sm:py-4 sm:text-[11px]"
            >
              <span>2027 REVEAL</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom cinematic telemetry bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="pointer-events-auto flex flex-wrap items-center justify-center gap-6"
        >
          {/* Live countdown readout */}
          <div className="glass-pill flex items-center gap-4 rounded-2xl px-6 py-3">
            <span className="font-hud text-[9px] tracking-[0.26em] text-[#94A3B8]">
              {countdown.reached ? 'NEW YEAR ARRIVED' : 'UNTIL 2027 · IST'}
            </span>
            <div className="flex items-center gap-3 font-hud text-base font-semibold tabular-nums text-white">
              {countdown.reached ? (
                <span className="text-gradient-gold">HAPPY NEW YEAR 2027</span>
              ) : (
                <>
                  <span>
                    {pad2(countdown.days)}
                    <span className="ml-0.5 text-[9px] font-normal text-[#94A3B8]">D</span>
                  </span>
                  <span className="text-white/25">:</span>
                  <span>
                    {pad2(countdown.hours)}
                    <span className="ml-0.5 text-[9px] font-normal text-[#94A3B8]">H</span>
                  </span>
                  <span className="text-white/25">:</span>
                  <span>
                    {pad2(countdown.minutes)}
                    <span className="ml-0.5 text-[9px] font-normal text-[#94A3B8]">M</span>
                  </span>
                  <span className="text-white/25">:</span>
                  <span className="text-[#22D3EE]">
                    {pad2(countdown.seconds)}
                    <span className="ml-0.5 text-[9px] font-normal text-[#94A3B8]">S</span>
                  </span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={toggleSound}
            className="glass-pill flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-[11px] text-[#CBD5E1] transition hover:border-[#22D3EE]/45 hover:text-white"
          >
            <Volume2 className={`h-3.5 w-3.5 ${soundEnabled ? 'text-[#22D3EE]' : 'text-[#94A3B8]'}`} />
            <span>{soundEnabled ? 'Audio Active' : 'Best with Sound'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="glass-pill flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-[11px] text-[#CBD5E1] transition hover:border-[#8B5CF6]/45 hover:text-white"
          >
            <Compass className="h-3.5 w-3.5 text-[#A78BFA]" />
            <span>6 Interactive Worlds</span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
