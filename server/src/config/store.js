import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'galaxy-db.json');

const SEED_WISHES = [
  {
    id: 'seed-wish-01',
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
    id: 'seed-wish-02',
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
    id: 'seed-wish-03',
    author: 'Rohan',
    message: 'Ship my first indie product and stay consistent even on slow days.',
    planet: 'saturn',
    color: '#C4B5FD',
    isPublic: true,
    starCoords: { x: -29, y: -6, z: -22 },
    likes: 29,
    createdAt: '2026-12-31T04:10:00.000Z',
  },
  {
    id: 'seed-wish-04',
    author: 'Ananya',
    message: 'Write home more often and tell the people I love how much they matter.',
    planet: 'venus',
    color: '#F472B6',
    isPublic: true,
    starCoords: { x: 14, y: -8, z: -24 },
    likes: 51,
    createdAt: '2026-12-31T08:05:00.000Z',
  },
  {
    id: 'seed-wish-05',
    author: 'Kabir',
    message: 'Stop waiting for the perfect moment and take the leap I keep postponing.',
    planet: 'mars',
    color: '#FB923C',
    isPublic: true,
    starCoords: { x: 4, y: 17, z: -32 },
    likes: 33,
    createdAt: '2026-12-31T10:30:00.000Z',
  },
  {
    id: 'seed-wish-06',
    author: 'Diya',
    message: 'Laugh louder, worry softer, and collect more sunsets than screenshots.',
    planet: 'earth',
    color: '#38BDF8',
    isPublic: true,
    starCoords: { x: -11, y: -12, z: -28 },
    likes: 48,
    createdAt: '2026-12-31T12:15:00.000Z',
  },
];

const DEFAULT_DB = {
  wishes: SEED_WISHES,
  capsules: [],
  greetings: [],
  goals: [],
};

let writeLock = Promise.resolve();

async function ensureDbFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), 'utf8');
  }
}

export async function readDb() {
  await ensureDbFile();
  const raw = await fs.readFile(DB_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return {
      wishes: Array.isArray(parsed.wishes) ? parsed.wishes : SEED_WISHES,
      capsules: Array.isArray(parsed.capsules) ? parsed.capsules : [],
      greetings: Array.isArray(parsed.greetings) ? parsed.greetings : [],
      goals: Array.isArray(parsed.goals) ? parsed.goals : [],
    };
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

export function mutateDb(updater) {
  writeLock = writeLock.then(async () => {
    const db = await readDb();
    const result = await updater(db);
    const tmpFile = `${DB_FILE}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(db, null, 2), 'utf8');
    await fs.rename(tmpFile, DB_FILE);
    return result;
  });
  return writeLock;
}
