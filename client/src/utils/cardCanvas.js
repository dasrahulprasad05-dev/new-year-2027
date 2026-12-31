// High-res PNG card generator for both Wish Star Cards & Cosmic Greeting Cards.

export const GREETING_THEMES = {
  supernova: {
    label: 'Supernova Gold',
    bg1: '#05040d',
    bg2: '#1a1129',
    glow1: 'rgba(245, 199, 107, 0.34)',
    glow2: 'rgba(139, 92, 246, 0.28)',
    accent: '#F5C76B',
    border: 'rgba(245, 199, 107, 0.45)',
    text: '#FFF8E7',
  },
  aurora: {
    label: 'Aurora Nebula',
    bg1: '#030815',
    bg2: '#0f1f3d',
    glow1: 'rgba(34, 211, 238, 0.32)',
    glow2: 'rgba(139, 92, 246, 0.3)',
    accent: '#22D3EE',
    border: 'rgba(34, 211, 238, 0.45)',
    text: '#ECFEFF',
  },
  rose: {
    label: 'Rose Eclipse',
    bg1: '#0d0414',
    bg2: '#2c1030',
    glow1: 'rgba(244, 114, 182, 0.34)',
    glow2: 'rgba(253, 230, 138, 0.22)',
    accent: '#F472B6',
    border: 'rgba(244, 114, 182, 0.45)',
    text: '#FDF2F8',
  },
  prism: {
    label: 'Midnight Prism',
    bg1: '#050612',
    bg2: '#17103b',
    glow1: 'rgba(167, 139, 250, 0.36)',
    glow2: 'rgba(34, 211, 238, 0.24)',
    accent: '#C4B5FD',
    border: 'rgba(167, 139, 250, 0.45)',
    text: '#F5F3FF',
  },
};

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCosmicBackdrop(ctx, w, h, theme) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, theme.bg1);
  bg.addColorStop(1, theme.bg2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Nebula glow orbs
  const g1 = ctx.createRadialGradient(w * 0.22, h * 0.24, 10, w * 0.22, h * 0.24, w * 0.55);
  g1.addColorStop(0, theme.glow1);
  g1.addColorStop(1, 'transparent');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  const g2 = ctx.createRadialGradient(w * 0.82, h * 0.78, 10, w * 0.82, h * 0.78, w * 0.55);
  g2.addColorStop(0, theme.glow2);
  g2.addColorStop(1, 'transparent');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);

  // Subtle orbital ring arcs
  ctx.save();
  ctx.strokeStyle = theme.border;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(w * 0.82, h * 0.18, 220, 75, -0.35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(w * 0.14, h * 0.85, 260, 90, 0.25, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Procedural starfield
  for (let i = 0; i < 160; i++) {
    const sx = ((i * 197.3) % 1) * w;
    const sy = ((i * 419.7) % 1) * h;
    const r = (i % 7 === 0 ? 2.1 : i % 3 === 0 ? 1.3 : 0.75);
    ctx.beginPath();
    ctx.fillStyle = i % 9 === 0 ? theme.accent : '#FFFFFF';
    ctx.globalAlpha = 0.25 + ((i * 53) % 100) / 150;
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Inner luxury border
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, w - 56, h - 56);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 40, w - 80, h - 80);
}

function downloadCanvas(canvas, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function downloadGreetingCard({ sender, recipient, message, themeKey = 'supernova' }) {
  const theme = GREETING_THEMES[themeKey] || GREETING_THEMES.supernova;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext('2d');

  drawCosmicBackdrop(ctx, 1200, 675, theme);

  // Header badge
  ctx.font = '600 18px Orbitron, sans-serif';
  ctx.fillStyle = theme.accent;
  ctx.textAlign = 'center';
  ctx.fillText('✦   GALAXY 2027 · NEW YEAR TRANSMISSION   ✦', 600, 108);

  // Recipient heading
  ctx.font = '700 54px "Space Grotesk", sans-serif';
  ctx.fillStyle = theme.text;
  ctx.fillText(`Happy New Year, ${recipient || 'Friend'}`, 600, 200);

  // Year stamp line
  ctx.font = 'italic 32px Georgia, serif';
  ctx.fillStyle = theme.accent;
  ctx.fillText('May 2027 unfold beyond every horizon you imagine.', 600, 250);

  // Message
  ctx.font = '400 28px Inter, sans-serif';
  ctx.fillStyle = 'rgba(238, 242, 255, 0.92)';
  const lines = wrapText(ctx, `“${message}”`, 860);
  const startY = 335;
  lines.slice(0, 5).forEach((ln, idx) => {
    ctx.fillText(ln, 600, startY + idx * 42);
  });

  // Footer signature
  ctx.font = '600 22px "Space Grotesk", sans-serif';
  ctx.fillStyle = theme.accent;
  ctx.fillText(`With stardust & warmth — ${sender || 'A Stargazer'}`, 600, 570);

  ctx.font = '500 14px Orbitron, sans-serif';
  ctx.fillStyle = 'rgba(238, 242, 255, 0.45)';
  ctx.fillText('EXPLORE THE UNIVERSE · DISCOVER YOUR POSSIBILITIES · BEGIN AGAIN', 600, 610);

  downloadCanvas(canvas, `galaxy-2027-greeting-${(recipient || 'friend').toLowerCase().replace(/\s+/g, '-')}.png`);
}

export function downloadWishCard({ author, message, planetName, color = '#F5C76B' }) {
  const theme = {
    bg1: '#04040e',
    bg2: '#140e29',
    glow1: `${color}55`,
    glow2: 'rgba(139, 92, 246, 0.28)',
    accent: color,
    border: `${color}80`,
    text: '#EEF2FF',
  };
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  drawCosmicBackdrop(ctx, 1080, 1080, theme);

  // Glowing star emblem
  const starGlow = ctx.createRadialGradient(540, 290, 4, 540, 290, 130);
  starGlow.addColorStop(0, '#FFFFFF');
  starGlow.addColorStop(0.25, color);
  starGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = starGlow;
  ctx.beginPath();
  ctx.arc(540, 290, 130, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 84px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('✦', 540, 318);

  ctx.font = '600 20px Orbitron, sans-serif';
  ctx.fillStyle = color;
  ctx.fillText(`WISH STAR · ORBITING ${String(planetName || 'GALAXY').toUpperCase()}`, 540, 455);

  ctx.font = 'italic 44px Georgia, serif';
  ctx.fillStyle = '#EEF2FF';
  const lines = wrapText(ctx, `“${message}”`, 780);
  lines.slice(0, 6).forEach((ln, idx) => {
    ctx.fillText(ln, 540, 560 + idx * 58);
  });

  ctx.font = '600 24px "Space Grotesk", sans-serif';
  ctx.fillStyle = color;
  ctx.fillText(`— ${author || 'Stargazer'}`, 540, 910);

  ctx.font = '500 16px Orbitron, sans-serif';
  ctx.fillStyle = 'rgba(238,242,255,0.45)';
  ctx.fillText('GALAXY 2027 · SEALED AMONG THE STARS', 540, 965);

  downloadCanvas(canvas, `galaxy-2027-wish-${Date.now()}.png`);
}
