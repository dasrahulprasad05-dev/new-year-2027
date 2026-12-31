import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, Download, Star, Globe, Lock } from 'lucide-react';
import WishConstellationScene from '../scenes/WishConstellationScene';
import { PLANETS } from '../data/planets';
import { useGalaxy } from '../context/GalaxyContext';
import { submitWish, starWish } from '../services/api';
import { downloadWishCard } from '../utils/cardCanvas';
import { cosmicAudio } from '../utils/audio';

const STAR_COLORS = [
  { label: 'Stellar Gold', value: '#F5C76B' },
  { label: 'Cosmic Cyan', value: '#22D3EE' },
  { label: 'Electric Violet', value: '#A78BFA' },
  { label: 'Rose Nova', value: '#F472B6' },
  { label: 'Solar Amber', value: '#FB923C' },
];

export default function Wish() {
  const { wishes, addWishLocal, setWishes } = useGalaxy();
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [planet, setPlanet] = useState('jupiter');
  const [color, setColor] = useState('#F5C76B');
  const [isPublic, setIsPublic] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [launchedWish, setLaunchedWish] = useState(null);
  const [launchTrigger, setLaunchTrigger] = useState(null);

  const handleLaunch = async (e) => {
    e.preventDefault();
    setError('');
    if (message.trim().length < 5) {
      setError('Write at least 5 characters for your 2027 wish.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        author: author.trim() || 'Stargazer',
        message: message.trim(),
        planet,
        color,
        isPublic,
      };
      const res = await submitWish(payload);
      const created = res.wish;
      if (created.isPublic) {
        addWishLocal(created);
      }
      setLaunchedWish(created);
      setLaunchTrigger({
        id: created.id || Date.now(),
        color: created.color,
        offsetX: (Math.random() - 0.5) * 10,
        targetX: (created.starCoords?.x ?? 6) * 0.55,
        targetY: (created.starCoords?.y ?? 6) * 0.55,
        targetZ: (created.starCoords?.z ?? -22) * 0.85,
      });
      cosmicAudio.playWishChime();
      setMessage('');
    } catch (err) {
      setError(err.message || 'Could not launch wish right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (id) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likes: (w.likes || 0) + 1 } : w))
    );
    cosmicAudio.playPlanetTone(659.25);
    await starWish(id);
  };

  const selectedPlanetObj = PLANETS.find((p) => p.id === planet) || PLANETS[2];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#03030A]">
      {/* Fixed 3D Constellation Background */}
      <div className="fixed inset-0 z-0">
        <WishConstellationScene wishes={wishes} launchTrigger={launchTrigger} />
      </div>

      {/* Subtle gradient vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at 28% 45%, rgba(3,3,10,0.45) 0%, rgba(3,3,10,0.78) 100%)',
        }}
      />

      {/* Content Grid */}
      <div className="relative z-20 mx-auto max-w-7xl px-8 pb-20 pt-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-hud text-[10px] tracking-[0.32em] text-[#F5C76B]">
              SECTOR 04 · THE WISHING OBSERVATORY
            </span>
            <h1 className="mt-2 font-display text-5xl font-bold tracking-tight text-white">
              Make a <span className="text-gradient-gold">2027 Wish</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#94A3B8]">
              Cast your intention into the cosmos. Watch a glowing star carry it into the galaxy and join a living constellation of hopes.
            </p>
          </div>
          <div className="glass-pill flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-[#CBD5E1]">
            <Star className="h-3.5 w-3.5 fill-[#F5C76B] text-[#F5C76B]" />
            <span className="font-hud tracking-widest">{wishes.length}</span>
            <span className="text-[#94A3B8]">stars ignited</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Wish Composer */}
          <div className="lg:col-span-5">
            <form onSubmit={handleLaunch} className="glass-panel rounded-3xl p-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-white">Compose Your Star</h2>
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: color, boxShadow: `0 0 18px ${color}` }}
                />
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#CBD5E1]">
                    Your Name or Alias
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    maxLength={40}
                    placeholder="e.g., Rahul · or leave blank for Stargazer"
                    className="input-cosmic w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wide text-[#CBD5E1]">
                    Your 2027 Wish
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={260}
                    placeholder="In 2027, I wish to..."
                    className="input-cosmic w-full resize-none rounded-xl px-4 py-3 text-sm leading-relaxed"
                  />
                  <div className="mt-1 flex justify-end text-[11px] text-[#94A3B8]/70">
                    {message.length}/260
                  </div>
                </div>

                {/* Guiding Planet Selector */}
                <div>
                  <label className="mb-2 block text-xs font-medium tracking-wide text-[#CBD5E1]">
                    Anchor Near Planet
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {PLANETS.map((p) => {
                      const active = planet === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPlanet(p.id)}
                          className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                            active
                              ? 'bg-white/10 text-white'
                              : 'border-white/10 bg-white/[0.025] text-[#94A3B8] hover:text-white'
                          }`}
                          style={
                            active ? { borderColor: p.accent, boxShadow: `0 0 18px ${p.accent}25` } : {}
                          }
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: p.accent }}
                          />
                          <span className="truncate font-medium">{p.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Starlight Hue */}
                <div>
                  <label className="mb-2 block text-xs font-medium tracking-wide text-[#CBD5E1]">
                    Starlight Color
                  </label>
                  <div className="flex items-center gap-3">
                    {STAR_COLORS.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => setColor(s.value)}
                        aria-label={s.label}
                        title={s.label}
                        className={`h-8 w-8 cursor-pointer rounded-full transition-transform ${
                          color === s.value ? 'scale-115 ring-2 ring-white ring-offset-2 ring-offset-[#070812]' : 'opacity-70 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: s.value, boxShadow: `0 0 16px ${s.value}88` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Visibility */}
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <div className="flex items-center gap-2.5 text-xs text-[#CBD5E1]">
                    {isPublic ? (
                      <Globe className="h-4 w-4 text-[#22D3EE]" />
                    ) : (
                      <Lock className="h-4 w-4 text-[#F5C76B]" />
                    )}
                    <span>{isPublic ? 'Display in public Wish Constellation' : 'Keep private (just launch the star)'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPublic((v) => !v)}
                    className={`relative h-6 w-11 cursor-pointer rounded-full transition ${
                      isPublic ? 'bg-[#8B5CF6]' : 'bg-white/15'
                    }`}
                    aria-label="Toggle wish visibility"
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                        isPublic ? 'left-6' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                {error && <p className="text-xs text-rose-400">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-cosmic flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full py-3.5 font-hud text-xs font-semibold tracking-[0.22em] text-white disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'LAUNCHING...' : 'LAUNCH INTO THE UNIVERSE'}</span>
                </button>
              </div>
            </form>

            {/* Launched Confirmation + Download Wish Card */}
            <AnimatePresence>
              {launchedWish && (
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-panel mt-5 rounded-3xl p-6"
                  style={{ borderColor: `${launchedWish.color}55` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="flex items-center gap-1.5 font-hud text-[10px] tracking-[0.24em]"
                        style={{ color: launchedWish.color }}
                      >
                        <Sparkles className="h-3.5 w-3.5" /> YOUR STAR IS LIVE
                      </span>
                      <p className="mt-2 font-serif-editorial text-xl italic text-white">
                        “{launchedWish.message}”
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        Orbiting near {selectedPlanetObj.name} · Signed {launchedWish.author}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      downloadWishCard({
                        author: launchedWish.author,
                        message: launchedWish.message,
                        planetName: launchedWish.planet,
                        color: launchedWish.color,
                      })
                    }
                    className="btn-gold mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-2.5 font-hud text-[11px] font-semibold tracking-[0.18em]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>DOWNLOAD WISH STAR CARD (PNG)</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Community Constellation Wall */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-hud text-[11px] tracking-[0.26em] text-[#94A3B8]">
                CONSTELLATION OF WISHES
              </span>
              <span className="text-xs text-[#94A3B8]">Tap a star to send it energy</span>
            </div>

            <div className="grid max-h-[680px] grid-cols-1 gap-4 overflow-y-auto pr-2 sm:grid-cols-2">
              {wishes.map((w, idx) => {
                const p = PLANETS.find((pl) => pl.id === w.planet);
                return (
                  <motion.div
                    key={w.id || idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
                    className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition hover:border-white/25"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: w.color || '#F5C76B',
                              boxShadow: `0 0 12px ${w.color || '#F5C76B'}`,
                            }}
                          />
                          <span className="font-hud text-[9px] tracking-[0.22em] text-white/60">
                            {p?.name || 'GALAXY'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleLike(w.id)}
                          className="flex cursor-pointer items-center gap-1 rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#CBD5E1] transition hover:bg-white/15 hover:text-[#F5C76B]"
                        >
                          <Star className="h-3 w-3 text-[#F5C76B]" />
                          <span className="tabular-nums">{w.likes || 1}</span>
                        </button>
                      </div>
                      <p className="mt-3.5 font-serif-editorial text-xl italic leading-snug text-[#EEF2FF]">
                        “{w.message}”
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[11px] text-[#94A3B8]">
                      <span>— {w.author}</span>
                      <span>
                        {new Date(w.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
