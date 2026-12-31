// High-res PNG card generator for both Wish Star Cards & Cosmic Greeting Cards.

export const GREETING_THEMES = {
  utsav: {
    label: 'Royal Utsav',
    style: 'indian',
    bg1: '#26060F',
    bg2: '#4B0F1F',
    glow1: 'rgba(245, 199, 107, 0.3)',
    glow2: 'rgba(249, 115, 22, 0.25)',
    accent: '#F5C76B',
    secondary: '#FB923C',
    leaf: '#22C55E',
    border: 'rgba(245, 199, 107, 0.65)',
    text: '#FFF8E7',
  },
  kalyani: {
    label: 'Temple Emerald',
    style: 'indian',
    bg1: '#05211A',
    bg2: '#0E3B2E',
    glow1: 'rgba(245, 199, 107, 0.28)',
    glow2: 'rgba(34, 197, 94, 0.24)',
    accent: '#FACC15',
    secondary: '#F97316',
    leaf: '#4ADE80',
    border: 'rgba(250, 204, 21, 0.62)',
    text: '#FEFCE8',
  },
  supernova: {
    label: 'Supernova Gold',
    style: 'cosmic',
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
    style: 'cosmic',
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
    style: 'cosmic',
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
    style: 'cosmic',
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

function drawFlower(ctx, cx, cy, r = 12, color = '#F97316', center = '#FEF08A') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.48, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = center;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBananaTree(ctx, x, h, flip, leafColor) {
  ctx.save();
  ctx.translate(x, h);
  if (flip) ctx.scale(-1, 1);

  // Trunk
  ctx.fillStyle = '#14532D';
  ctx.beginPath();
  ctx.moveTo(-12, 0);
  ctx.quadraticCurveTo(-7, -210, -3, -375);
  ctx.lineTo(13, -375);
  ctx.quadraticCurveTo(17, -210, 22, 0);
  ctx.closePath();
  ctx.fill();

  const frond = (sx, sy, c1x, c1y, c2x, c2y, ex, ey, col) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey);
    ctx.bezierCurveTo(c2x * 0.65, ey + 28, c1x * 0.6, sy + 20, sx, sy + 18);
    ctx.closePath();
    ctx.fill();
  };

  frond(5, -365, -42, -415, -118, -395, -148, -340, leafColor);
  frond(5, -340, -60, -358, -142, -308, -162, -230, '#16A34A');
  frond(5, -302, -52, -290, -122, -238, -135, -168, leafColor);
  frond(5, -370, 52, -440, 134, -428, 168, -355, '#16A34A');
  frond(5, -345, 68, -378, 156, -325, 176, -246, leafColor);
  frond(5, -308, 60, -305, 132, -252, 148, -176, '#15803D');

  // Top shoot
  ctx.fillStyle = '#4ADE80';
  ctx.beginPath();
  ctx.moveTo(5, -365);
  ctx.bezierCurveTo(-10, -438, 0, -478, 18, -498);
  ctx.bezierCurveTo(28, -452, 22, -408, 5, -365);
  ctx.fill();

  // Golden brass kalash
  ctx.save();
  ctx.translate(32, -6);
  ctx.fillStyle = leafColor;
  ctx.beginPath(); ctx.ellipse(-18, -72, 9, 24, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(18, -72, 9, 24, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#92400E';
  ctx.beginPath(); ctx.ellipse(0, -60, 14, 15, 0, 0, Math.PI * 2); ctx.fill();
  const potGrad = ctx.createLinearGradient(-22, -48, 22, 0);
  potGrad.addColorStop(0, '#FEF08A');
  potGrad.addColorStop(0.5, '#F59E0B');
  potGrad.addColorStop(1, '#92400E');
  ctx.fillStyle = potGrad;
  ctx.beginPath();
  ctx.moveTo(-20, -48);
  ctx.quadraticCurveTo(-36, -22, -18, 0);
  ctx.lineTo(18, 0);
  ctx.quadraticCurveTo(36, -22, 20, -48);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function drawDiya(ctx, cx, cy, accent) {
  ctx.save();
  ctx.translate(cx, cy);
  const halo = ctx.createRadialGradient(0, -18, 2, 0, -18, 30);
  halo.addColorStop(0, 'rgba(253, 224, 71, 0.85)');
  halo.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(0, -18, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FEF08A';
  ctx.beginPath(); ctx.moveTo(0, -32); ctx.quadraticCurveTo(9, -16, 0, -7); ctx.quadraticCurveTo(-9, -16, 0, -32); ctx.fill();
  ctx.fillStyle = '#F97316';
  ctx.beginPath(); ctx.moveTo(0, -25); ctx.quadraticCurveTo(4.5, -14, 0, -9); ctx.quadraticCurveTo(-4.5, -14, 0, -25); ctx.fill();
  ctx.fillStyle = '#B45309';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-22, -2); ctx.quadraticCurveTo(0, 14, 22, -2); ctx.quadraticCurveTo(18, 12, 0, 15); ctx.quadraticCurveTo(-18, 12, -22, -2);
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawIndianBackdrop(ctx, w, h, theme) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, theme.bg1);
  bg.addColorStop(1, theme.bg2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Warm central halo
  const g1 = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.48, w * 0.5);
  g1.addColorStop(0, theme.glow1);
  g1.addColorStop(1, 'transparent');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  // Subtle golden mandala
  ctx.save();
  ctx.translate(w / 2, h * 0.52);
  ctx.strokeStyle = theme.accent;
  ctx.globalAlpha = 0.14;
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, 0, 235, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 195, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 16; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 16);
    ctx.beginPath();
    ctx.ellipse(0, -135, 22, 62, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Ornate double gold frame
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, w - 48, h - 48);
  ctx.lineWidth = 1.2;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  // Top marigold & mango-leaf toran
  const drops = [
    [130, 52], [206, 70], [282, 82], [362, 88], [444, 80], [525, 65],
    [600, 55], [675, 65], [756, 80], [838, 88], [918, 82], [994, 70], [1070, 52],
  ];
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(36, 34);
  ctx.quadraticCurveTo(318, 148, 600, 44);
  ctx.quadraticCurveTo(882, 148, 1164, 34);
  ctx.stroke();

  drops.forEach(([x, y], i) => {
    ctx.fillStyle = i % 2 === 0 ? theme.leaf : '#16A34A';
    ctx.beginPath();
    ctx.ellipse(x, y + 26, 10, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    drawFlower(ctx, x, y + 4, i % 2 === 0 ? 15 : 13, i % 2 === 0 ? '#F97316' : '#FACC15');
    if (i % 3 === 1) {
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x, y + 18); ctx.lineTo(x, y + 66); ctx.stroke();
      ctx.fillStyle = theme.accent;
      ctx.beginPath(); ctx.arc(x, y + 70, 6, 0, Math.PI * 2); ctx.fill();
    }
  });

  // Twin Banana Trees
  drawBananaTree(ctx, 72, h, false, theme.leaf);
  drawBananaTree(ctx, w - 72, h, true, theme.leaf);

  // Corner diyas & scattered blossoms
  drawDiya(ctx, 218, h - 55, theme.accent);
  drawDiya(ctx, w - 218, h - 55, theme.accent);
  drawFlower(ctx, 285, h - 46, 13, '#F97316');
  drawFlower(ctx, 322, h - 40, 10, '#FACC15');
  drawFlower(ctx, w - 285, h - 46, 13, '#F97316');
  drawFlower(ctx, w - 322, h - 40, 10, '#FACC15');
  drawFlower(ctx, 600, h - 38, 12, '#F43F5E', '#FDE047');
}

export function downloadGreetingCard({ sender, recipient, message, themeKey = 'utsav' }) {
  const theme = GREETING_THEMES[themeKey] || GREETING_THEMES.utsav;
  const isIndian = theme.style === 'indian';
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext('2d');

  if (isIndian) {
    drawIndianBackdrop(ctx, 1200, 675, theme);
  } else {
    drawCosmicBackdrop(ctx, 1200, 675, theme);
  }

  // Header badge
  ctx.font = isIndian ? '600 20px "Space Grotesk", sans-serif' : '600 18px Orbitron, sans-serif';
  ctx.fillStyle = theme.accent;
  ctx.textAlign = 'center';
  ctx.fillText(
    isIndian
      ? '✦  सुस्वागतम  ·  WELCOME 2027  ✦'
      : '✦   GALAXY 2027 · NEW YEAR TRANSMISSION   ✦',
    600,
    isIndian ? 168 : 108
  );

  // Recipient heading
  ctx.font = '700 54px "Space Grotesk", sans-serif';
  ctx.fillStyle = theme.text;
  ctx.fillText(`Happy New Year, ${recipient || 'Friend'}`, 600, isIndian ? 248 : 200);

  // Year blessing line
  ctx.font = 'italic 30px Georgia, serif';
  ctx.fillStyle = theme.accent;
  ctx.fillText(
    isIndian
      ? 'May 2027 bring auspicious beginnings, health & prosperity.'
      : 'May 2027 unfold beyond every horizon you imagine.',
    600,
    isIndian ? 298 : 250
  );

  // Message
  ctx.font = '400 26px Inter, sans-serif';
  ctx.fillStyle = 'rgba(255, 248, 231, 0.94)';
  const lines = wrapText(ctx, `“${message}”`, isIndian ? 720 : 860);
  const startY = isIndian ? 368 : 335;
  lines.slice(0, 5).forEach((ln, idx) => {
    ctx.fillText(ln, 600, startY + idx * 40);
  });

  // Footer signature
  ctx.font = '600 22px "Space Grotesk", sans-serif';
  ctx.fillStyle = theme.accent;
  ctx.fillText(
    isIndian
      ? `With warm blessings & joy — ${sender || 'Your Well-Wisher'}`
      : `With stardust & warmth — ${sender || 'A Stargazer'}`,
    600,
    isIndian ? 560 : 570
  );

  ctx.font = '500 13px Orbitron, sans-serif';
  ctx.fillStyle = 'rgba(255, 248, 231, 0.5)';
  ctx.fillText(
    isIndian
      ? 'SHUBH NAV VARSH 2027 · GALAXY 2027'
      : 'EXPLORE THE UNIVERSE · DISCOVER YOUR POSSIBILITIES · BEGIN AGAIN',
    600,
    isIndian ? 595 : 610
  );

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
