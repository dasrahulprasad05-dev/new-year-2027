import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Share2, Copy, Check, Sparkles, MessageCircle } from 'lucide-react';
import { GREETING_THEMES, downloadGreetingCard } from '../utils/cardCanvas';
import { saveGreetingRecord } from '../services/api';
import { cosmicAudio } from '../utils/audio';
import IndianCardArt from '../components/greeting/IndianCardArt';
import {
  TempleCardArt,
  IndiaGateCardArt,
  TirangaCardArt,
  Year2027CardArt,
} from '../components/greeting/CardArtCollection';

const TEMPLATES = [
  'Wishing you and your family a joyous, prosperous, and blessed New Year 2027 filled with peace, health, and warm celebrations.',
  'May the auspicious light of 2027 welcome endless happiness, abundance, and new beginnings into your home.',
  'May 2027 bring you bold adventures, peaceful mornings, and dreams that finally outgrow your doubts.',
  'Here is to laughter with loved ones, good health, success in every step, and unforgettable memories throughout 2027.',
];

export default function Greeting() {
  const [searchParams] = useSearchParams();
  const [sender, setSender] = useState(searchParams.get('from') || '');
  const [recipient, setRecipient] = useState(searchParams.get('to') || '');
  const [themeKey, setThemeKey] = useState(
    GREETING_THEMES[searchParams.get('theme')] ? searchParams.get('theme') : 'utsav'
  );
  const [message, setMessage] = useState(searchParams.get('msg') || TEMPLATES[0]);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const isIncoming = Boolean(searchParams.get('to') && searchParams.get('from'));

  const theme = GREETING_THEMES[themeKey] || GREETING_THEMES.utsav;
  const isIndian = theme.style === 'indian';

  const cardCopy = {
    indian: {
      badge: 'सुस्वागतम · WELCOME 2027',
      blessing: 'May 2027 bring auspicious beginnings, health & prosperity.',
      footer: 'SHUBH NAV VARSH 2027 · GALAXY 2027',
    },
    temple: {
      badge: 'SHUBH NAV VARSH · BLESSED 2027',
      blessing: 'May divine grace illuminate your home with peace & abundance.',
      footer: 'SACRED TEMPLE EDITION · GALAXY 2027',
    },
    indiagate: {
      badge: 'NEW DELHI · CELEBRATING 2027',
      blessing: 'From the heart of India — cheers to a bold & bright 2027.',
      footer: 'INDIA GATE EDITION · GALAXY 2027',
    },
    tiranga: {
      badge: 'PROUD INDIA · HAPPY NEW YEAR 2027',
      blessing: 'Unity, peace & bright new horizons across our nation in 2027.',
      footer: 'TIRANGA EDITION · JAI HIND',
    },
    year2027: {
      badge: 'GRAND CELEBRATION · WELCOME 2027',
      blessing: 'A bold new chapter begins beneath the midnight fireworks.',
      footer: '2027 SIGNATURE EDITION · GALAXY 2027',
    },
    cosmic: {
      badge: 'GALAXY 2027 · NEW YEAR TRANSMISSION',
      blessing: 'May 2027 unfold beyond every horizon you imagine.',
      footer: 'EXPLORE THE UNIVERSE · DISCOVER YOUR POSSIBILITIES · BEGIN AGAIN',
    },
  }[theme.style] || {
    badge: 'GALAXY 2027 · NEW YEAR TRANSMISSION',
    blessing: 'May 2027 unfold beyond every horizon you imagine.',
    footer: 'GALAXY 2027',
  };

  useEffect(() => {
    if (isIncoming) {
      cosmicAudio.playWishChime();
    }
  }, [isIncoming]);

  const buildShareUrl = () => {
    const params = new URLSearchParams({
      from: sender.trim() || 'A Friend',
      to: recipient.trim() || 'You',
      theme: themeKey,
      msg: message.trim(),
    });
    return `${window.location.origin}/greeting?${params.toString()}`;
  };

  const handleDownload = async () => {
    downloadGreetingCard({
      sender: sender.trim() || 'A Stargazer',
      recipient: recipient.trim() || 'Friend',
      message: message.trim(),
      themeKey,
    });
    cosmicAudio.playWishChime();
    await saveGreetingRecord({
      sender: sender.trim() || 'A Stargazer',
      recipient: recipient.trim() || 'Friend',
      theme: themeKey,
      message: message.trim(),
    });
  };

  const handleWhatsApp = async () => {
    const shareUrl = buildShareUrl();
    const text = `✨ Happy New Year 2027, ${recipient.trim() || 'Friend'}! ✨\n\n"${message.trim()}"\n\n— From ${sender.trim() || 'a friend'}\n\nOpen your glowing Galaxy 2027 card:\n${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    await saveGreetingRecord({
      sender: sender.trim() || 'A Stargazer',
      recipient: recipient.trim() || 'Friend',
      theme: themeKey,
      message: message.trim(),
    });
  };

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(buildShareUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#03030A] pb-24 pt-28">
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 70% 35%, ${theme.glow1} 0%, transparent 45%), radial-gradient(circle at 20% 78%, ${theme.glow2} 0%, transparent 48%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-10">
          <span className="font-hud text-[10px] tracking-[0.32em]" style={{ color: theme.accent }}>
            SECTOR 06 · COSMIC TRANSMISSIONS
          </span>
          <h1 className="mt-2 font-display text-5xl font-bold tracking-tight text-white">
            Send a Cosmic <span className="text-gradient-gold">Greeting</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#94A3B8]">
            {isIncoming
              ? `A personalized 2027 greeting has arrived for ${recipient} from ${sender}!`
              : 'Design a bespoke luxury New Year 2027 card, download it in crisp HD PNG, or share it instantly on WhatsApp.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Customization controls */}
          <div className="glass-panel rounded-3xl p-7 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-white">Personalize Card</h2>

            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs text-[#CBD5E1]">To (Recipient)</label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    maxLength={40}
                    placeholder="e.g., Priya"
                    className="input-cosmic w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-[#CBD5E1]">From (You)</label>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    maxLength={40}
                    placeholder="e.g., Rahul"
                    className="input-cosmic w-full rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs text-[#CBD5E1]">Card Theme</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(GREETING_THEMES).map(([key, t]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setThemeKey(key)}
                      className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                        themeKey === key ? 'bg-white/10 text-white' : 'border-white/10 text-[#94A3B8] hover:text-white'
                      }`}
                      style={
                        themeKey === key ? { borderColor: t.accent, boxShadow: `0 0 20px ${t.glow1}` } : {}
                      }
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: t.accent, boxShadow: `0 0 10px ${t.accent}` }}
                      />
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#CBD5E1]">Greeting Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={280}
                  className="input-cosmic w-full resize-none rounded-xl px-4 py-3 text-sm leading-relaxed"
                />
              </div>

              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-[#94A3B8]">
                  Poetic Presets
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TEMPLATES.map((tpl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setMessage(tpl)}
                      className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#CBD5E1] transition hover:border-white/30 hover:text-white"
                    >
                      Preset {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 py-3.5 font-hud text-xs font-semibold tracking-[0.18em] text-white shadow-[0_0_28px_rgba(16,185,129,0.35)] transition hover:scale-[1.015] hover:shadow-[0_0_38px_rgba(16,185,129,0.55)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>SHARE ON WHATSAPP</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="btn-gold flex cursor-pointer items-center justify-center gap-2 rounded-full py-3 font-hud text-[11px] font-semibold tracking-[0.14em]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>DOWNLOAD PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="btn-ghost-glass flex cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-xs text-white"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live 3D Tilt Preview Card */}
          <div className="flex flex-col items-center justify-center lg:col-span-7">
            <div className="w-full" style={{ perspective: '1200px' }}>
              <motion.div
                onMouseMove={handleCardMove}
                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                animate={{ rotateX: tilt.x, rotateY: tilt.y }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl p-4 shadow-[0_36px_120px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-10"
                style={{
                  background: `linear-gradient(135deg, ${theme.bg1} 0%, ${theme.bg2} 100%)`,
                  border: `1.5px solid ${theme.border}`,
                }}
              >
                {/* Internal nebula glows */}
                <div
                  className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl"
                  style={{ background: theme.glow1 }}
                />
                <div
                  className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl"
                  style={{ background: theme.glow2 }}
                />
                {/* Inner fine frame */}
                <div
                  className="pointer-events-none absolute inset-4 rounded-2xl border opacity-45"
                  style={{ borderColor: theme.border }}
                />
                {/* Custom Illustrated Backdrops for Each Card Design */}
                {theme.style === 'indian' && (
                  <IndianCardArt
                    accent={theme.accent}
                    secondary={theme.secondary}
                    leaf={theme.leaf}
                  />
                )}
                {theme.style === 'temple' && <TempleCardArt accent={theme.accent} />}
                {theme.style === 'indiagate' && <IndiaGateCardArt accent={theme.accent} />}
                {theme.style === 'tiranga' && <TirangaCardArt />}
                {theme.style === 'year2027' && <Year2027CardArt accent={theme.accent} />}
                {theme.style === 'cosmic' && (
                  <div
                    className="pointer-events-none absolute -right-14 top-8 h-28 w-72 -rotate-12 rounded-full border opacity-25"
                    style={{ borderColor: theme.accent }}
                  />
                )}

                <div
                  className={`relative z-10 flex h-full flex-col items-center justify-between text-center ${
                    isIndian
                      ? 'px-8 pb-3 pt-10 sm:px-16 sm:pb-6 sm:pt-16'
                      : theme.style === 'tiranga'
                      ? 'px-6 py-8 sm:px-12 sm:py-16'
                      : 'px-4 py-3 sm:px-10 sm:py-6'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 ${
                      theme.style === 'cosmic'
                        ? 'font-hud text-[10px] tracking-[0.34em]'
                        : 'font-display text-xs font-semibold tracking-[0.26em]'
                    }`}
                    style={{ color: theme.accent }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{cardCopy.badge}</span>
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>

                  <div>
                    <h3
                      className={`font-display font-bold tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] ${
                        isIndian ? 'text-xl sm:text-3xl md:text-4xl' : 'text-2xl sm:text-4xl md:text-5xl'
                      }`}
                      style={{ color: theme.text }}
                    >
                      Happy New Year, {recipient.trim() || 'Friend'}
                    </h3>
                    <p
                      className="mt-1 font-serif-editorial text-sm italic opacity-95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:mt-2 sm:text-xl"
                      style={{ color: theme.accent }}
                    >
                      {cardCopy.blessing}
                    </p>
                    <p
                      className={`mx-auto mt-2 hidden font-light leading-relaxed text-[#FFF8E7]/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] sm:mt-4 sm:block ${
                        isIndian ? 'max-w-md text-sm md:text-[15px]' : 'max-w-lg text-base'
                      }`}
                    >
                      “{message}”
                    </p>
                  </div>

                  <div>
                    <p
                      className="font-display text-sm font-semibold tracking-wide drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]"
                      style={{ color: theme.accent }}
                    >
                      With warm wishes & joy — {sender.trim() || 'Your Well-Wisher'}
                    </p>
                    <p className="mt-1 font-hud text-[8px] tracking-[0.28em] text-white/60">
                      {cardCopy.footer}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#94A3B8]">
              <Share2 className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>Move your cursor across the card to preview its cosmic sheen · Export renders at 1200×675 HD.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
