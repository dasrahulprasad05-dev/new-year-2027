import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import crypto from 'node:crypto';
import { readDb, mutateDb } from './config/store.js';
import {
  encryptMessage,
  decryptMessage,
  generateAccessKey,
  hashAccessKey,
} from './utils/crypto.js';
import {
  createWishSchema,
  createCapsuleSchema,
  unlockCapsuleSchema,
  createGreetingSchema,
  createGoalSchema,
} from './validators/schemas.js';

const app = express();

// Trust Render's reverse proxy so express-rate-limit reads real client IPs
app.set('trust proxy', 1);

const allowedOrigins = process.env.CLIENT_ORIGIN
  ? [
      ...process.env.CLIENT_ORIGIN.split(',').map((u) => u.trim().replace(/\/+$/, '')),
      'http://localhost:5173',
      'http://localhost:4173',
    ].filter(Boolean)
  : true;

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '64kb' }));

const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Cosmic traffic limit reached. Please pause a moment and try again.' },
});

function formatZodError(err) {
  return err.issues?.map((i) => i.message).join(', ') || 'Invalid request payload';
}

function generateStarCoords() {
  const angle = Math.random() * Math.PI * 2;
  const radius = 16 + Math.random() * 24;
  return {
    x: Number((Math.cos(angle) * radius).toFixed(2)),
    y: Number(((Math.random() - 0.5) * 26).toFixed(2)),
    z: Number((-18 - Math.random() * 24).toFixed(2)),
  };
}

// Root Welcome
app.get('/', (_req, res) => {
  res.json({
    service: 'GALAXY 2027 API',
    status: 'online',
    health: '/api/health',
    endpoints: ['/api/health', '/api/wishes', '/api/capsules', '/api/greetings', '/api/goals'],
  });
});

// Health & Stats
app.get('/api/health', async (_req, res) => {
  const db = await readDb();
  res.json({
    status: 'ok',
    service: 'galaxy-2027-api',
    storage: 'local-json-store (prisma-postgres-ready)',
    counts: {
      wishes: db.wishes.length,
      capsules: db.capsules.length,
      greetings: db.greetings.length,
      goals: db.goals.length,
    },
    serverTime: new Date().toISOString(),
  });
});

// ---- WISHES ----
app.get('/api/wishes', async (_req, res) => {
  const db = await readDb();
  const publicWishes = db.wishes
    .filter((w) => w.isPublic)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 80);
  res.json({ wishes: publicWishes, total: db.wishes.length });
});

app.post('/api/wishes', writeLimiter, async (req, res) => {
  const parsed = createWishSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: formatZodError(parsed.error) });
  }
  const wish = {
    id: crypto.randomUUID(),
    author: parsed.data.author,
    message: parsed.data.message,
    planet: parsed.data.planet,
    color: parsed.data.color,
    isPublic: parsed.data.isPublic,
    starCoords: generateStarCoords(),
    likes: 1,
    createdAt: new Date().toISOString(),
  };

  await mutateDb((db) => {
    db.wishes.unshift(wish);
  });

  res.status(201).json({ wish });
});

app.post('/api/wishes/:id/star', writeLimiter, async (req, res) => {
  const wishId = req.params.id;
  const updated = await mutateDb((db) => {
    const target = db.wishes.find((w) => w.id === wishId);
    if (!target) return null;
    target.likes = (target.likes || 0) + 1;
    return target;
  });

  if (!updated) {
    return res.status(404).json({ error: 'Wish star not found' });
  }
  res.json({ wish: updated });
});

// ---- TIME CAPSULES ----
app.post('/api/capsules', writeLimiter, async (req, res) => {
  const parsed = createCapsuleSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: formatZodError(parsed.error) });
  }

  const accessKey = generateAccessKey();
  const accessKeyHash = hashAccessKey(accessKey);
  const { encryptedBody, iv, authTag } = encryptMessage(parsed.data.message);
  // Store unlock instant as end of chosen day in Asia/Kolkata (UTC+05:30)
  const unlockAt = new Date(`${parsed.data.unlockDate}T00:00:00+05:30`).toISOString();

  const capsule = {
    id: crypto.randomUUID(),
    title: parsed.data.title,
    senderName: parsed.data.senderName,
    mood: parsed.data.mood,
    unlockAt,
    unlockDate: parsed.data.unlockDate,
    hint: parsed.data.hint || '',
    encryptedBody,
    iv,
    authTag,
    accessKeyHash,
    createdAt: new Date().toISOString(),
  };

  await mutateDb((db) => {
    db.capsules.unshift(capsule);
  });

  res.status(201).json({
    capsule: {
      id: capsule.id,
      title: capsule.title,
      senderName: capsule.senderName,
      mood: capsule.mood,
      unlockAt: capsule.unlockAt,
      unlockDate: capsule.unlockDate,
      hint: capsule.hint,
      createdAt: capsule.createdAt,
    },
    accessKey,
  });
});

app.post('/api/capsules/unlock', writeLimiter, async (req, res) => {
  const parsed = unlockCapsuleSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: formatZodError(parsed.error) });
  }

  const keyHash = hashAccessKey(parsed.data.accessKey);
  const db = await readDb();
  const capsule = db.capsules.find((c) => c.accessKeyHash === keyHash);

  if (!capsule) {
    return res.status(404).json({ error: 'No time capsule matches that access key.' });
  }

  const now = Date.now();
  const unlockMs = new Date(capsule.unlockAt).getTime();
  const isReady = now >= unlockMs;

  if (!isReady && !parsed.data.preview) {
    return res.json({
      locked: true,
      capsule: {
        id: capsule.id,
        title: capsule.title,
        senderName: capsule.senderName,
        mood: capsule.mood,
        hint: capsule.hint,
        unlockAt: capsule.unlockAt,
        unlockDate: capsule.unlockDate,
        createdAt: capsule.createdAt,
      },
    });
  }

  try {
    const message = decryptMessage(capsule.encryptedBody, capsule.iv, capsule.authTag);
    return res.json({
      locked: false,
      previewMode: !isReady && parsed.data.preview,
      capsule: {
        id: capsule.id,
        title: capsule.title,
        senderName: capsule.senderName,
        mood: capsule.mood,
        hint: capsule.hint,
        unlockAt: capsule.unlockAt,
        unlockDate: capsule.unlockDate,
        createdAt: capsule.createdAt,
        message,
      },
    });
  } catch {
    return res.status(500).json({ error: 'Unable to decrypt capsule payload.' });
  }
});

// ---- GREETING RECORDS ----
app.post('/api/greetings', writeLimiter, async (req, res) => {
  const parsed = createGreetingSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: formatZodError(parsed.error) });
  }

  const record = {
    id: crypto.randomUUID(),
    ...parsed.data,
    createdAt: new Date().toISOString(),
  };

  await mutateDb((db) => {
    db.greetings.unshift(record);
    if (db.greetings.length > 500) db.greetings.length = 500;
  });

  res.status(201).json({ greeting: record });
});

// ---- PLANET GOALS ----
app.post('/api/goals', writeLimiter, async (req, res) => {
  const parsed = createGoalSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: formatZodError(parsed.error) });
  }

  const entry = {
    id: crypto.randomUUID(),
    ...parsed.data,
    createdAt: new Date().toISOString(),
  };

  await mutateDb((db) => {
    db.goals.unshift(entry);
    if (db.goals.length > 1000) db.goals.length = 1000;
  });

  res.status(201).json({ goal: entry });
});

app.use((err, _req, res, _next) => {
  console.error('[Galaxy API Error]', err);
  res.status(500).json({ error: 'An unexpected cosmic disturbance occurred.' });
});

export default app;
