const API_BASE = import.meta.env.VITE_API_URL || '/api';

const LOCAL_WISHES_KEY = 'galaxy2027_wishes';
const LOCAL_CAPSULES_KEY = 'galaxy2027_capsules';

const FALLBACK_WISHES = [
  {
    id: 'local-seed-1',
    author: 'Aarav',
    message: 'Build something bold that makes strangers smile when they open it.',
    planet: 'jupiter',
    color: '#F5C76B',
    isPublic: true,
    starCoords: { x: -18, y: 11, z: -26 },
    likes: 42,
    createdAt: '2026-12-30T14:20:00.000Z',
  },
  {
    id: 'local-seed-2',
    author: 'Meera',
    message: 'Protect quiet mornings, read twenty books, and visit the mountains.',
    planet: 'neptune',
    color: '#22D3EE',
    isPublic: true,
    starCoords: { x: 22, y: 14, z: -30 },
    likes: 37,
    createdAt: '2026-12-30T18:45:00.000Z',
  },
  {
    id: 'local-seed-3',
    author: 'Ananya',
    message: 'Write home more often and tell the people I love how much they matter.',
    planet: 'venus',
    color: '#F472B6',
    isPublic: true,
    starCoords: { x: 14, y: -8, z: -24 },
    likes: 51,
    createdAt: '2026-12-31T08:05:00.000Z',
  },
];

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchWishes() {
  try {
    return await request('/wishes');
  } catch {
    const local = JSON.parse(localStorage.getItem(LOCAL_WISHES_KEY) || 'null');
    const wishes = local || FALLBACK_WISHES;
    return { wishes, total: wishes.length, offline: true };
  }
}

export async function submitWish(payload) {
  try {
    return await request('/wishes', { method: 'POST', body: JSON.stringify(payload) });
  } catch {
    const wish = {
      id: `local-${Date.now()}`,
      ...payload,
      starCoords: {
        x: (Math.random() - 0.5) * 44,
        y: (Math.random() - 0.5) * 24,
        z: -18 - Math.random() * 20,
      },
      likes: 1,
      createdAt: new Date().toISOString(),
    };
    const prev = JSON.parse(localStorage.getItem(LOCAL_WISHES_KEY) || 'null') || FALLBACK_WISHES;
    localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify([wish, ...prev]));
    return { wish, offline: true };
  }
}

export async function starWish(id) {
  try {
    return await request(`/wishes/${id}/star`, { method: 'POST' });
  } catch {
    return null;
  }
}

export async function createCapsule(payload) {
  try {
    return await request('/capsules', { method: 'POST', body: JSON.stringify(payload) });
  } catch {
    const seg = () => Math.random().toString(16).slice(2, 6).toUpperCase();
    const accessKey = `G27-${seg()}-${seg()}-${seg()}`;
    const capsule = {
      id: `local-cap-${Date.now()}`,
      title: payload.title,
      senderName: payload.senderName,
      mood: payload.mood,
      hint: payload.hint || '',
      unlockDate: payload.unlockDate,
      unlockAt: new Date(`${payload.unlockDate}T00:00:00+05:30`).toISOString(),
      message: payload.message,
      createdAt: new Date().toISOString(),
      accessKey,
    };
    const prev = JSON.parse(localStorage.getItem(LOCAL_CAPSULES_KEY) || '[]');
    localStorage.setItem(LOCAL_CAPSULES_KEY, JSON.stringify([capsule, ...prev]));
    return { capsule, accessKey, offline: true };
  }
}

export async function unlockCapsule({ accessKey, preview = false }) {
  try {
    return await request('/capsules/unlock', {
      method: 'POST',
      body: JSON.stringify({ accessKey, preview }),
    });
  } catch (err) {
    const prev = JSON.parse(localStorage.getItem(LOCAL_CAPSULES_KEY) || '[]');
    const found = prev.find((c) => c.accessKey === accessKey.trim().toUpperCase());
    if (found) {
      const ready = Date.now() >= new Date(found.unlockAt).getTime();
      if (!ready && !preview) {
        return { locked: true, capsule: { ...found, message: undefined } };
      }
      return { locked: false, previewMode: !ready && preview, capsule: found };
    }
    throw err;
  }
}

export async function saveGreetingRecord(payload) {
  try {
    return await request('/greetings', { method: 'POST', body: JSON.stringify(payload) });
  } catch {
    return null;
  }
}

export async function savePlanetGoal(payload) {
  try {
    return await request('/goals', { method: 'POST', body: JSON.stringify(payload) });
  } catch {
    return null;
  }
}
