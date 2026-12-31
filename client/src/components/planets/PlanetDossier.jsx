import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Sparkles, CheckCircle2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { PLANETS } from '../../data/planets';

export default function PlanetDossier({
  planet,
  goals = [],
  onAddGoal,
  onRemoveGoal,
  onClose,
  onNavigatePlanet,
}) {
  const [draft, setDraft] = useState('');

  if (!planet) return null;

  const idx = PLANETS.findIndex((p) => p.id === planet.id);
  const prevPlanet = PLANETS[(idx - 1 + PLANETS.length) % PLANETS.length];
  const nextPlanet = PLANETS[(idx + 1) % PLANETS.length];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onAddGoal(planet.id, draft);
    setDraft('');
  };

  return (
    <motion.aside
      key={planet.id}
      initial={{ opacity: 0, x: 64, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 64, scale: 0.97 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel fixed inset-x-3 bottom-20 z-30 flex max-h-[56vh] flex-col overflow-hidden rounded-3xl md:inset-x-auto md:bottom-24 md:right-7 md:top-24 md:max-h-none md:w-[430px]"
      style={{
        borderColor: `${planet.accent}44`,
        boxShadow: `0 28px 90px rgba(0,0,0,0.75), 0 0 60px ${planet.accent}1a`,
      }}
    >
      {/* Accent top glow line */}
      <div
        className="h-[2px] w-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${planet.accent}, ${planet.secondary}, transparent)`,
        }}
      />

      {/* Header */}
      <div className="flex items-start justify-between px-6 pb-4 pt-5">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="font-hud text-[10px] tracking-[0.28em]"
              style={{ color: planet.accent }}
            >
              WORLD {planet.roman} · {planet.coordinates}
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white">
            {planet.name}
          </h2>
          <p
            className="font-serif-editorial text-xl italic leading-snug"
            style={{ color: planet.accent }}
          >
            Planet of {planet.theme}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="btn-ghost-glass flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#CBD5E1] hover:text-white"
          aria-label="Close planet panel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable dossier content */}
      <div className="flex-1 space-y-5 overflow-y-auto px-6 pb-6">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
            {planet.tagline}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">{planet.manifesto}</p>
        </div>

        {/* Reflection prompt + Goal Writer */}
        <div>
          <label className="block font-serif-editorial text-lg italic text-[#EEF2FF]/90">
            “{planet.prompt}”
          </label>
          <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={180}
              placeholder={`Write your 2027 ${planet.theme.toLowerCase()} goal...`}
              className="input-cosmic flex-1 rounded-xl px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="btn-cosmic flex cursor-pointer items-center justify-center rounded-xl px-4 text-white disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Add personal goal"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          {/* One-click Inspiration Sparks */}
          <div className="mt-3">
            <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#94A3B8]">
              <Sparkles className="h-3 w-3 text-[#F5C76B]" /> Quick Goal Sparks
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {planet.sparks.map((spark) => (
                <button
                  key={spark}
                  type="button"
                  onClick={() => onAddGoal(planet.id, spark)}
                  className="cursor-pointer rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-left text-[11px] text-[#CBD5E1] transition hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
                >
                  + {spark}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Saved personal goals */}
        <div>
          <div className="flex items-center justify-between">
            <span className="font-hud text-[10px] tracking-[0.22em] text-[#94A3B8]">
              YOUR ILLUMINATED GOALS ({goals.length})
            </span>
            {goals.length > 0 && (
              <span
                className="flex items-center gap-1 text-[10px] font-medium"
                style={{ color: planet.accent }}
              >
                <CheckCircle2 className="h-3 w-3" /> Beacon Lit
              </span>
            )}
          </div>

          {goals.length === 0 ? (
            <div className="mt-2.5 rounded-xl border border-dashed border-white/12 px-4 py-5 text-center text-xs text-[#94A3B8]/80">
              Add a goal above to ignite this planet’s beacon ring in the 3D universe.
            </div>
          ) : (
            <ul className="mt-2.5 space-y-2">
              {goals.map((g) => (
                <li
                  key={g.id}
                  className="group flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: planet.accent, boxShadow: `0 0 8px ${planet.accent}` }}
                    />
                    <span className="text-sm leading-snug text-[#EEF2FF]">{g.text}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveGoal(planet.id, g.id)}
                    className="cursor-pointer opacity-0 transition group-hover:opacity-100 text-[#94A3B8] hover:text-rose-400"
                    aria-label="Remove goal"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer Prev / Next Planet */}
      <div className="flex items-center justify-between border-t border-white/10 bg-black/25 px-4 py-3">
        <button
          type="button"
          onClick={() => onNavigatePlanet(prevPlanet)}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-[#CBD5E1] transition hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>{prevPlanet.name}</span>
        </button>
        <span className="font-hud text-[9px] tracking-[0.2em] text-white/40">
          {idx + 1} / {PLANETS.length}
        </span>
        <button
          type="button"
          onClick={() => onNavigatePlanet(nextPlanet)}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-[#CBD5E1] transition hover:bg-white/10 hover:text-white"
        >
          <span>{nextPlanet.name}</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.aside>
  );
}
