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
    }, 950);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#020208]">
      {/* Refined Interstellar Horizon 3D Backdrop */}
      <div className="absolute inset-0 z-0">
        <PortalScene warping={warping} />
      </div>

      {/* Velvety readability vignette so typography stays razor sharp */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 42%, rgba(2,2,8,0.52) 0%, rgba(2,2,8,0.22) 56%, rgba(2,2,8,0.82) 100%)',
        }}
      />

      {/* Warp dive flash */}
      <motion.div
        initial={false}
        animate={{ opacity: warping ? 0.92 : 0 }}
        transition={{ duration: 0.9, ease: 'easeIn' }}
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background:
            'radial-gradient(circle, rgba(255,248,220,0.95) 0%, rgba(245,199,107,0.45) 38%, rgba(2,2,8,1) 100%)',
        }}
      />

      {/* Editorial Luxury Hero Layout */}
      <motion.div
        animate={{ opacity: warping ? 0 : 1, scale: warping ? 1.05 : 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 flex h-full flex-col items-center justify-between px-5 pb-8 pt-24 text-center sm:px-8 sm:pb-10"
      >
        {/* Minimal top eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5C76B] shadow-[0_0_8px_#F5C76B]" />
          <span className="font-hud text-[9px] tracking-[0.34em] text-[#E2E8F0] sm:text-[10px]">
            THE UNIVERSE OF NEW BEGINNINGS
          </span>
        </motion.div>

        {/* Center Monumental Ivory + Champagne Gold Title */}
        <div className="flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="font-serif-editorial text-2xl italic tracking-wide text-[#F5C76B] sm:text-3xl"
          >
            Welcome beyond the stars
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.32 }}
            className="mt-2 font-display text-5xl font-bold leading-[0.94] tracking-[-0.035em] sm:text-7xl md:text-[7.6rem]"
          >
            <span className="text-white drop-shadow-[0_12px_48px_rgba(0,0,0,0.85)]">GALAXY</span>{' '}
            <span
              className="text-gradient-gold drop-shadow-[0_12px_48px_rgba(245,199,107,0.28)]"
            >
              2027
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.48 }}
            className="mt-5 max-w-lg text-sm font-light tracking-wide text-[#CBD5E1] sm:text-base md:text-lg"
          >
            Explore six interactive worlds, seal your 2027 wish among the stars, and celebrate the midnight reveal.
          </motion.p>

          {/* High-Contrast Luxury CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.62 }}
            className="pointer-events-auto mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
          >
            <button
              type="button"
              onClick={handleEnter}
              className="btn-gold group flex cursor-pointer items-center gap-3 rounded-full px-8 py-4 font-hud text-[11px] font-bold tracking-[0.24em] sm:px-10 sm:text-xs"
            >
              <span>ENTER THE GALAXY</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/celebration')}
              className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-white/25 bg-[#070815]/80 px-7 py-4 font-hud text-[11px] font-medium tracking-[0.22em] text-white backdrop-blur-xl transition hover:border-[#F5C76B]/65 hover:bg-[#0D0F24] hover:text-[#F5C76B]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F5C76B]" />
              <span>2027 REVEAL</span>
            </button>
          </motion.div>
        </div>

        {/* Architectural Bottom Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.78 }}
          className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <div className="flex items-center gap-4 rounded-2xl border border-white/12 bg-[#060712]/78 px-5 py-3 backdrop-blur-xl sm:px-6">
            <span className="font-hud text-[9px] tracking-[0.26em] text-[#94A3B8]">
              {countdown.reached ? 'NEW YEAR ARRIVED' : 'UNTIL 2027 · IST'}
            </span>
            <span className="h-4 w-px bg-white/15" />
            <div className="flex items-center gap-2.5 font-hud text-sm font-semibold tabular-nums text-white sm:text-base">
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
                  <span className="text-[#F5C76B]">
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
            className="flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#060712]/78 px-4 py-3 text-[11px] text-[#CBD5E1] backdrop-blur-xl transition hover:border-[#F5C76B]/45 hover:text-white"
          >
            <Volume2 className={`h-3.5 w-3.5 ${soundEnabled ? 'text-[#F5C76B]' : 'text-[#94A3B8]'}`} />
            <span>{soundEnabled ? 'Audio On' : 'Audio'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="hidden cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#060712]/78 px-4 py-3 text-[11px] text-[#CBD5E1] backdrop-blur-xl transition hover:border-white/30 hover:text-white sm:flex"
          >
            <Compass className="h-3.5 w-3.5 text-[#F5C76B]" />
            <span>6 Interactive Worlds</span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
