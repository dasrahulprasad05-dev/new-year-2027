import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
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

  useEffect(() => {
    const id = setInterval(() => setCountdown(getCountdownTo2027()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4">
      {/* Brand mark */}
      <Link
        to="/"
        className="pointer-events-auto glass-pill group flex items-center gap-2.5 rounded-full px-4 py-2 transition hover:border-[#F5C76B]/45"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22D3EE] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F5C76B]" />
        </span>
        <span className="font-hud text-xs font-semibold tracking-[0.26em] text-white">
          GALAXY <span className="text-[#F5C76B]">2027</span>
        </span>
      </Link>

      {/* Center floating navigation dock */}
      <nav className="pointer-events-auto glass-pill hidden items-center gap-1 rounded-full p-1.5 lg:flex">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-[#8B5CF6]/40 to-[#22D3EE]/30 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] border border-white/20'
                  : 'text-[#CBD5E1]/80 hover:bg-white/5 hover:text-white border border-transparent'
              }`
            }
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Right utility: Live IST Countdown Pill + Sound Toggle */}
      <div className="pointer-events-auto flex items-center gap-2.5">
        <Link
          to="/celebration"
          className="glass-pill flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] transition hover:border-[#F5C76B]/50"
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
          title={soundEnabled ? 'Sound On — Click to mute' : 'Enable Cosmic Soundscape'}
        >
          {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
