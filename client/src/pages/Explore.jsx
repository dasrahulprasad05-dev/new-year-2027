import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import UniverseScene from '../scenes/UniverseScene';
import PlanetDossier from '../components/planets/PlanetDossier';
import { PLANETS } from '../data/planets';
import { useGalaxy } from '../context/GalaxyContext';
import { cosmicAudio } from '../utils/audio';

export default function Explore() {
  const { goalsByPlanet, addGoal, removeGoal, illuminatedCount, wishes } = useGalaxy();
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [paused, setPaused] = useState(false);

  const handleSelectPlanet = (planet) => {
    setSelectedPlanet(planet);
    if (planet) {
      cosmicAudio.playPlanetTone(planet.toneHz);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#03030A]">
      {/* Full-viewport interactive 3D Solar System */}
      <div className="absolute inset-0 z-0">
        <UniverseScene
          selectedPlanet={selectedPlanet}
          goalsByPlanet={goalsByPlanet}
          wishes={wishes}
          onSelectPlanet={handleSelectPlanet}
          paused={paused}
        />
      </div>

      {/* Top-left atmospheric HUD title & progress */}
      <div className="pointer-events-none fixed left-4 top-20 z-20 max-w-[88vw] sm:left-7 sm:top-24 sm:max-w-sm">
        {!selectedPlanet && (
          <>
            <span className="font-hud text-[9px] tracking-[0.26em] text-[#22D3EE] sm:text-[10px] sm:tracking-[0.3em]">
              SECTOR 02 · SOL 2027 SYSTEM
            </span>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Explore Your Universe
            </h1>
            <p className="mt-1 hidden text-sm text-[#94A3B8] sm:block">
              Drag to orbit · Scroll to zoom · Click any planet to unlock its possibilities.
            </p>
          </>
        )}

        {/* Constellation illumination meter */}
        <div
          className={`glass-pill inline-flex items-center gap-3 rounded-full px-4 py-2 ${
            selectedPlanet ? 'mt-0' : 'mt-4'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F5C76B]" />
          <div className="flex items-center gap-1.5">
            {PLANETS.map((p) => {
              const lit = Boolean(goalsByPlanet[p.id]?.length);
              return (
                <span
                  key={p.id}
                  className="h-2 w-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: lit ? p.accent : 'rgba(255,255,255,0.16)',
                    boxShadow: lit ? `0 0 10px ${p.accent}` : 'none',
                  }}
                  title={`${p.name} — ${p.theme}${lit ? ' (Illuminated)' : ''}`}
                />
              );
            })}
          </div>
          <span className="font-hud text-[10px] tracking-widest text-white/80">
            {illuminatedCount}/6 LIT
          </span>
        </div>
      </div>

      {/* Top-right orbit control buttons */}
      {!selectedPlanet && (
        <div className="fixed right-7 top-24 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="glass-pill flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs text-[#CBD5E1] transition hover:border-[#22D3EE]/45 hover:text-white"
          >
            {paused ? <Play className="h-3.5 w-3.5 text-[#22D3EE]" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? 'Resume Orbits' : 'Pause Orbits'}</span>
          </button>
        </div>
      )}

      {/* Floating Glass Planet Dossier */}
      <AnimatePresence mode="wait">
        {selectedPlanet && (
          <PlanetDossier
            planet={selectedPlanet}
            goals={goalsByPlanet[selectedPlanet.id] || []}
            onAddGoal={addGoal}
            onRemoveGoal={removeGoal}
            onClose={() => setSelectedPlanet(null)}
            onNavigatePlanet={handleSelectPlanet}
          />
        )}
      </AnimatePresence>

      {/* Bottom orbital planet selector dock (horizontally scrollable on mobile) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="glass-pill no-scrollbar fixed bottom-4 left-1/2 z-30 flex max-w-[94vw] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full p-1.5 sm:bottom-6 sm:gap-1.5 sm:p-2"
      >
        {selectedPlanet && (
          <button
            type="button"
            onClick={() => setSelectedPlanet(null)}
            className="mr-1 flex cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[11px] font-medium text-white transition hover:bg-white/20"
            title="Return to Solar Overview"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Overview</span>
          </button>
        )}
        {PLANETS.map((p) => {
          const active = selectedPlanet?.id === p.id;
          const lit = Boolean(goalsByPlanet[p.id]?.length);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPlanet(p)}
              className="group relative flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 transition-all duration-300"
              style={{
                background: active ? `${p.accent}24` : 'transparent',
                border: active ? `1px solid ${p.accent}88` : '1px solid transparent',
                boxShadow: active ? `0 0 24px ${p.accent}35` : 'none',
              }}
            >
              <span
                className="h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                style={{
                  background: `radial-gradient(circle at 35% 35%, #ffffff, ${p.accent} 60%, ${p.secondary})`,
                  boxShadow: lit || active ? `0 0 12px ${p.accent}` : 'none',
                }}
              />
              <div className="flex flex-col items-start leading-none">
                <span className="font-hud text-[10px] tracking-[0.18em] text-white">
                  {p.name}
                </span>
                <span
                  className="mt-0.5 text-[10px] opacity-75"
                  style={{ color: active ? p.accent : '#94A3B8' }}
                >
                  {p.theme}
                </span>
              </div>
            </button>
          );
        })}
      </motion.div>
    </div>
  );
}
