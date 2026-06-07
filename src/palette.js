/* ============================================================
   Palette Forge — Color Palette Generator
   ============================================================ */

// ─── Color Utilities ──────────────────────────────────────────

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function hexToHsl(hex) {
  let r = parseInt(hex.slice(1, 3), 16) / 255;
  let g = parseInt(hex.slice(3, 5), 16) / 255;
  let b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function randomHue() {
  return Math.floor(Math.random() * 360);
}

function randomSat() {
  return 55 + Math.floor(Math.random() * 40);
}

function randomLight() {
  return 40 + Math.floor(Math.random() * 30);
}

function hexToRgb(hex) {
  const v = parseInt(hex.slice(1), 16);
  return { r: (v >> 16) & 255, g: (v >> 8) & 255, b: v & 255 };
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const sr = r / 255;
  const sg = g / 255;
  const sb = b / 255;
  const wr = sr <= 0.03928 ? sr / 12.92 : Math.pow((sr + 0.055) / 1.055, 2.4);
  const wg = sg <= 0.03928 ? sg / 12.92 : Math.pow((sg + 0.055) / 1.055, 2.4);
  const wb = sb <= 0.03928 ? sb / 12.92 : Math.pow((sb + 0.055) / 1.055, 2.4);
  return 0.2126 * wr + 0.7152 * wg + 0.0722 * wb;
}

function contrast(hex) {
  return luminance(hex) > 0.5 ? '#111' : '#eee';
}

// ─── Color Name Lookup ────────────────────────────────────────

const colorNames = {
  '#ff0000': 'red', '#ff4500': 'orange red', '#ff8c00': 'dark orange',
  '#ffa500': 'orange', '#ffd700': 'gold', '#ffff00': 'yellow',
  '#adff2f': 'green yellow', '#00ff00': 'lime', '#32cd32': 'lime green',
  '#00fa9a': 'medium spring green', '#00ffff': 'cyan', '#008b8b': 'dark cyan',
  '#0000ff': 'blue', '#0000cd': 'medium blue', '#00008b': 'dark blue',
  '#4b0082': 'indigo', '#8a2be2': 'blue violet', '#9400d3': 'dark violet',
  '#ff00ff': 'magenta', '#ff1493': 'deep pink', '#ff69b4': 'hot pink',
  '#c0c0c0': 'silver', '#808080': 'gray', '#a0522d': 'sienna',
  '#8b4513': 'saddle brown', '#d2691e': 'chocolate', '#f5f5dc': 'beige',
};

function closestName(hex) {
  const { r: r1, g: g1, b: b1 } = hexToRgb(hex);
  let best = hex;
  let bestDist = Infinity;
  for (const [key, name] of Object.entries(colorNames)) {
    const { r: r2, g: g2, b: b2 } = hexToRgb(key);
    const d = Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
    if (d < bestDist) {
      bestDist = d;
      best = name;
    }
  }
  return best;
}

// ─── Harmony Generators ───────────────────────────────────────

const generators = {
  random(baseHue, count) {
    const colors = [];
    for (let i = 0; i < count; i++) {
      colors.push(hslToHex(randomHue(), randomSat(), randomLight()));
    }
    return colors;
  },

  analogous(baseHue, count) {
    const colors = [];
    const step = 25;
    const spread = step * (count - 1);
    const start = baseHue - spread / 2;
    for (let i = 0; i < count; i++) {
      const h = (((start + i * step) % 360) + 360) % 360;
      const s = randomSat();
      const l = randomLight();
      colors.push(hslToHex(h, s, l));
    }
    return colors;
  },

  complementary(baseHue, count) {
    const colors = [];
    const comp = (baseHue + 180) % 360;
    const halves = Math.ceil(count / 2);
    for (let i = 0; i < count; i++) {
      const h = i < halves ? baseHue + (i * 8) : comp + ((i - halves) * 8);
      colors.push(hslToHex(((h % 360) + 360) % 360, randomSat(), randomLight()));
    }
    return colors;
  },

  triadic(baseHue, count) {
    const angles = [baseHue, (baseHue + 120) % 360, (baseHue + 240) % 360];
    const colors = [];
    for (let i = 0; i < count; i++) {
      const h = angles[i % 3] + (Math.floor(i / 3) * 10);
      colors.push(hslToHex(((h % 360) + 360) % 360, randomSat(), randomLight()));
    }
    return colors;
  },

  monochromatic(baseHue, count) {
    const colors = [];
    const s = 55 + Math.floor(Math.random() * 20);
    for (let i = 0; i < count; i++) {
      const l = 25 + Math.floor((i * 45) / (count - 1));
      colors.push(hslToHex(baseHue, s, Math.min(l, 85)));
    }
    return colors;
  },

  tetradic(baseHue, count) {
    const angles = [baseHue, (baseHue + 90) % 360, (baseHue + 180) % 360, (baseHue + 270) % 360];
    const colors = [];
    for (let i = 0; i < count; i++) {
      const h = angles[i % 4] + (Math.floor(i / 4) * 12);
      colors.push(hslToHex(((h % 360) + 360) % 360, randomSat(), randomLight()));
    }
    return colors;
  },
};

// ─── State ─────────────────────────────────────────────────────

const state = {
  colors: [],
  locked: new Set(),
  mode: 'random',
  count: 5,
};

// ─── DOM Refs ──────────────────────────────────────────────────

const paletteEl = document.getElementById('palette');
const generateBtn = document.getElementById('generateBtn');
const modeSelect = document.getElementById('modeSelect');
const countSelect = document.getElementById('countSelect');
const exportCssBtn = document.getElementById('exportCssBtn');
const exportSvgBtn = document.getElementById('exportSvgBtn');
const toast = document.getElementById('toast');

let toastTimer = null;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2000);
}

// ─── Generate ──────────────────────────────────────────────────

function generatePalette() {
  const gen = generators[state.mode] || generators.random;
  const baseHue = randomHue();
  const newColors = gen(baseHue, state.count);

  // Preserve locked colors
  state.colors = state.colors.map((c, i) =>
    state.locked.has(i) ? c : newColors[i] || newColors[newColors.length - 1]
  );

  // Pad or trim
  while (state.colors.length < state.count) {
    const extra = generators.random(randomHue(), 1);
    state.colors.push(extra[0]);
  }
  state.colors = state.colors.slice(0, state.count);

  renderPalette();
}

// ─── Render ────────────────────────────────────────────────────

function renderPalette() {
  paletteEl.innerHTML = '';

  state.colors.forEach((hex, i) => {
    const card = document.createElement('div');
    card.className = 'color-card';
    card.style.background = hex;
    card.dataset.index = i;

    const name = closestName(hex);
    const isLocked = state.locked.has(i);

    // Color name
    const nameEl = document.createElement('span');
    nameEl.className = 'color-name';
    nameEl.textContent = name;

    // Hex label
    const hexEl = document.createElement('span');
    hexEl.className = 'color-hex';
    hexEl.textContent = hex.toUpperCase();
    hexEl.style.color = contrast(hex);

    // Actions
    const actions = document.createElement('div');
    actions.className = 'color-actions';

    const lockBtn = document.createElement('button');
    lockBtn.className = 'lock-btn' + (isLocked ? ' locked' : '');
    lockBtn.innerHTML = isLocked ? '🔒' : '🔓';
    lockBtn.title = isLocked ? 'Unlock' : 'Lock';
    lockBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLock(i);
    });
    actions.appendChild(lockBtn);

    card.appendChild(actions);
    card.appendChild(hexEl);
    card.appendChild(nameEl);

    // Click to copy
    card.addEventListener('click', () => {
      navigator.clipboard.writeText(hex).then(() => {
        showToast(`Copied ${hex.toUpperCase()}`);
      });
    });

    paletteEl.appendChild(card);
  });
}

// ─── Lock / Unlock ─────────────────────────────────────────────

function toggleLock(index) {
  if (state.locked.has(index)) {
    state.locked.delete(index);
  } else {
    state.locked.add(index);
  }
  renderPalette();
}

// ─── Export: CSS Variables ─────────────────────────────────────

function exportCss() {
  const vars = state.colors
    .map((hex, i) => `  --color-${i + 1}: ${hex};`)
    .join('\n');
  const css = `:root {\n${vars}\n}`;
  navigator.clipboard.writeText(css).then(() => {
    showToast('CSS variables copied to clipboard');
  });
}

// ─── Export: SVG Swatch ────────────────────────────────────────

function exportSvg() {
  const w = state.colors.length * 120;
  const swatches = state.colors
    .map((hex, i) => {
      const x = i * 120;
      const label = hex.toUpperCase();
      return `  <rect x="${x}" y="0" width="120" height="120" fill="${hex}" rx="4"/>
  <text x="${x + 60}" y="112" text-anchor="middle" font-family="monospace" font-size="14" fill="${contrast(hex)}">${label}</text>`;
    })
    .join('\n');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="140" viewBox="0 0 ${w} 140">
${swatches}
</svg>`;

  navigator.clipboard.writeText(svg).then(() => {
    showToast('SVG swatch copied to clipboard');
  });
}

// ─── Event Listeners ───────────────────────────────────────────

generateBtn.addEventListener('click', generatePalette);

modeSelect.addEventListener('change', () => {
  state.mode = modeSelect.value;
  generatePalette();
});

countSelect.addEventListener('change', () => {
  state.count = parseInt(countSelect.value, 10);
  // Unlock out-of-range indices
  for (const idx of state.locked) {
    if (idx >= state.count) state.locked.delete(idx);
  }
  generatePalette();
});

exportCssBtn.addEventListener('click', exportCss);
exportSvgBtn.addEventListener('click', exportSvg);

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.code === 'Space') {
    e.preventDefault();
    generatePalette();
  }
});

// ─── Boostrap ──────────────────────────────────────────────────

state.mode = modeSelect.value;
state.count = parseInt(countSelect.value, 10);
generatePalette();
