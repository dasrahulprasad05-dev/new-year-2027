import 'dotenv/config';
import app from './app.js';

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`\n  ✦ Galaxy 2027 API running on http://localhost:${PORT}`);
  console.log(`  ✦ Storage mode: Atomic JSON store (Prisma/PostgreSQL schema ready)\n`);
});
