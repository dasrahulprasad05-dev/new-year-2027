# Project Galaxy 2027 — The Universe of New Beginnings

An interactive 3D New Year 2027 web experience built with React 19, Vite, Three.js / React Three Fiber, custom GLSL shaders, HDR post-processing bloom, procedural Web Audio synthesis, Tailwind CSS v4, and Express.

## Features
- **01 — The Galaxy Portal**: Full-screen relativistic Event Horizon portal shader, 13,000+ star & spiral galaxy particles, and warp-speed entrance transition.
- **02 & 03 — Explore the Universe**: Interactive 3D solar system with procedural textures, animated clouds, Fresnel atmospheric rim shaders, Saturn's Cassini-division rings, orbiting moons, asteroid belt, and smooth camera fly-to dossiers for **Earth (Happiness)**, **Mars (Courage)**, **Jupiter (Success)**, **Saturn (Discipline)**, **Neptune (Peace)**, and **Venus (Love)**.
- **04 — Make a Wish**: 3D wishing observatory with shooting-star comet launch animation, community constellation wall, and downloadable PNG Wish Star Cards.
- **05 — Time Capsule**: AES-256-GCM encrypted letters to your future self with cryptographic access keys, countdown lock screen, and unlock reveal ceremony preview.
- **06 — Send a Cosmic Greeting**: Interactive card studio with 4 luxury themes, 3D tilt sheen, 1200×675 HD PNG export, and WhatsApp sharing with personalized links.
- **07 — The Grand Celebration**: Live `Asia/Kolkata` countdown to midnight on 1 January 2027 (with `Temporal` support) and an interactive multi-shell fireworks symphony with synthesized audio.
- **08 — About the Creator**: Developer showcase with an interactive 3D wireframe hologram artifact.

## Running Locally
Everything is installed inside this folder on the `D:` drive.

```bash
# Start both the Express API (port 5000) and Vite client (port 5173)
npm run dev
```

Or run individually:
```bash
npm run dev:server
npm run dev:client
```

## Database & Production Notes
- Out of the box, the API uses an atomic persistent JSON store (`server/data/galaxy-db.json`) so wishes, time capsules, goals, and greetings work immediately with zero external setup.
- A full PostgreSQL Prisma schema is included at `server/prisma/schema.prisma` for deployment on Render / Supabase / Neon.
