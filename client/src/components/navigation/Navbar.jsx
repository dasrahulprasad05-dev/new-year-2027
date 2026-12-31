import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Sparkles,
  BookOpen,
  Lock,
  Mail,
  PartyPopper,
  Terminal,
  User,
  Volume2,
  VolumeX,
  Menu,
  X,
} from 'lucide-react';
import { useGalaxy } from '../../context/GalaxyContext';
import { getCountdownTo2027, pad2 } from '../../utils/time';

const NAV_ITEMS = [
  { to: '/explore', label: 'Universe', icon: Compass },
  { to: '/wish', label: 'Wish', icon: Sparkles },
  { to: '/capsule', label: 'Capsule', icon: Lock },
  { to: '/greeting', label: 'Greeting', icon: Mail },
  { to: '/celebration', label: '2027 Reveal', icon: PartyPopper },
  { to: '/story', label: 'Story', icon: BookOpen },
  { to: '/developers', label: 'Developers', icon: Terminal },
  { to: '/about', label: 'Creator', icon: User },
];

export default function Navbar() {
  const { soundEnabled, toggleSound } = useGalaxy();
  const [countdown, setCountdown] = useState(() => getCountdownTo2027());
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const id = setInterval(() => setCountdown(getCountdownTo2027()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-4">
        {/* Brand mark */}
        <Link
          to="/"
          className="pointer-events-auto glass-pill group flex shrink-0 items-center gap-2 rounded-full px-3 py-2 transition hover:border-[#F5C76B]/45 sm:gap-2.5 sm:px-4"
        >
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22D3EE] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5C76B] sm:h-2.5 sm:w-2.5" />
          </span>
          <span className="font-hud text-[10px] font-semibold tracking-[0.22em] text-white sm:text-xs sm:tracking-[0.26em]">
            GALAXY <span className="text-[#F5C76B]">2027</span>
          </span>
        </Link>

        {/* Desktop floating navigation dock */}
        <nav className="pointer-events-auto glass-pill hidden items-center gap-1 rounded-full p-1.5 xl:flex">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'border border-white/20 bg-gradient-to-r from-[#8B5CF6]/40 to-[#22D3EE]/30 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                    : 'border border-transparent text-[#CBD5E1]/80 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Right utilities */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5">
          <Link
            to="/celebration"
            className="glass-pill hidden items-center gap-2 rounded-full px-3 py-2 text-[10px] transition hover:border-[#F5C76B]/50 sm:flex sm:px-3.5 sm:text-[11px]"
            title="Live Countdown — Asia/Kolkata"
          >
            <span className="font-hud text-[9px] tracking-[0.2em] text-[#F5C76B]">
              {countdown.reached ? 'IT IS 2027' : 'IST'}
            </span>
            {!countdown.reached && (
              <span className="font-hud tabular-nums tracking-wider text-white/95">
                {countdown.days > 0 ? `${countdown.days}d ` : ''}
                {pad2(countdown.hours)}:{pad2(countdown.minutes)}:{pad2(countdown.seconds)}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute cosmic audio' : 'Enable cosmic audio'}
            className={`glass-pill flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition ${
              soundEnabled
                ? 'border-[#22D3EE]/50 text-[#22D3EE] shadow-[0_0_18px_rgba(34,211,238,0.32)]'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="glass-pill flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition hover:border-[#8B5CF6]/50 xl:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile / Tablet Frosted Glass Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/65 backdrop-blur-md xl:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              initial={{ opacity: 0, y: -20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel mx-4 mt-20 rounded-3xl p-4"
            >
              <div className="mb-3 flex items-center justify-between border-b border-white/10 px-2 pb-3">
                <span className="font-hud text-[10px] tracking-[0.26em] text-[#F5C76B]">
                  {countdown.reached ? 'HAPPY NEW YEAR 2027' : 'COUNTDOWN · IST'}
                </span>
                {!countdown.reached && (
                  <span className="font-hud text-xs tabular-nums text-white">
                    {pad2(countdown.hours)}:{pad2(countdown.minutes)}:{pad2(countdown.seconds)}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'border-[#22D3EE]/50 bg-gradient-to-r from-[#8B5CF6]/35 to-[#22D3EE]/25 text-white'
                          : 'border-white/10 bg-white/[0.03] text-[#CBD5E1] hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 text-[#22D3EE]" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
