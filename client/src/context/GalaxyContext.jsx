import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { cosmicAudio } from '../utils/audio';
import { fetchWishes, savePlanetGoal } from '../services/api';

const GalaxyContext = createContext(null);

const GOALS_KEY = 'galaxy2027_planet_goals';
const VISITOR_KEY = 'galaxy2027_visitor_id';

function getOrCreateVisitorId() {
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = `visitor-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

export function GalaxyProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [wishes, setWishes] = useState([]);
  const [goalsByPlanet, setGoalsByPlanet] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(GOALS_KEY) || '{}');
    } catch {
      return {};
    }
  });
  const [visitorId] = useState(() => getOrCreateVisitorId());

  useEffect(() => {
    fetchWishes().then((res) => {
      if (Array.isArray(res.wishes)) setWishes(res.wishes);
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => cosmicAudio.setEnabled(!prev));
  }, []);

  const addGoal = useCallback(
    async (planetId, goalText) => {
      const cleaned = goalText.trim();
      if (!cleaned) return;
      const entry = {
        id: `goal-${Date.now()}`,
        text: cleaned,
        createdAt: new Date().toISOString(),
      };
      setGoalsByPlanet((prev) => {
        const next = {
          ...prev,
          [planetId]: [entry, ...(prev[planetId] || [])],
        };
        localStorage.setItem(GOALS_KEY, JSON.stringify(next));
        return next;
      });
      cosmicAudio.playWishChime();
      await savePlanetGoal({ planetId, goal: cleaned, visitorId });
    },
    [visitorId]
  );

  const removeGoal = useCallback((planetId, goalId) => {
    setGoalsByPlanet((prev) => {
      const next = {
        ...prev,
        [planetId]: (prev[planetId] || []).filter((g) => g.id !== goalId),
      };
      localStorage.setItem(GOALS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const addWishLocal = useCallback((wish) => {
    setWishes((prev) => [wish, ...prev]);
  }, []);

  const illuminatedCount = Object.values(goalsByPlanet).filter((arr) => arr?.length > 0).length;

  return (
    <GalaxyContext.Provider
      value={{
        soundEnabled,
        toggleSound,
        wishes,
        setWishes,
        addWishLocal,
        goalsByPlanet,
        addGoal,
        removeGoal,
        illuminatedCount,
        visitorId,
      }}
    >
      {children}
    </GalaxyContext.Provider>
  );
}

export function useGalaxy() {
  const ctx = useContext(GalaxyContext);
  if (!ctx) throw new Error('useGalaxy must be used within GalaxyProvider');
  return ctx;
}
