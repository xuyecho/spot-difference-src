// hud.js — the postcard frame around the two pictures: title, the big
// LEFT counter, timer bar, score and streak, the numbered checklist,
// control buttons, scene tabs, markers, hint pulse and end overlays.

import { rect, roundRect, circle, ellipse, ring, text, star } from './art.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_L = { x: 24, y: 104, w: 600, h: 450 };
export const PANEL_R = { x: 656, y: 104, w: 600, h: 450 };

export const BUTTONS = [
  { id: 'hint', x: 24, y: 612, w: 168, h: 46 },
  { id: 'zoom', x: 202, y: 612, w: 140, h: 46 },
  { id: 'pause', x: 352, y: 612, w: 140, h: 46 },
  { id: 'restart', x: 502, y: 612, w: 150, h: 46 },
  { id: 'sound', x: 662, y: 612, w: 150, h: 46 },
  { id: 'difficulty', x: 822, y: 612, w: 188, h: 46 },
];

export function sceneTab(i) {
  return { id: `scene-${i}`, x: 1024 + i * 40, y: 612, w: 36, h: 46 };
}

export function buttonAt(x, y) {
  for (const b of BUTTONS) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b.id;
  }
  for (let i = 0; i < 6; i++) {
    const b = sceneTab(i);
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b.id;
  }
  return null;
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function pill(g, x, y, w, h, color) {
  roundRect(g, x, y, w, h, h / 2, color);
}

export function drawFrame(g, state, scene, now) {
  rect(g, 0, 0, VIEW_W, VIEW_H, '#ffe9b8');
  rect(g, 0, 0, VIEW_W, 92, '#fff7e6');
  rect(g, 0, 92, VIEW_W, 6, '#e4572e');
  text(g, 'TWIN POSTCARDS', 24, 34, 40, '#274156', 'left', 900);
  text(g, 'Spot the difference · 6 scenes × 7 differences · 3 hints · zoom lens', 24, 70, 19, '#8a5a33', 'left', 700);
  // scene name + stars earned
  pill(g, 600, 14, 250, 40, '#dff4ff');
  text(g, scene.name.toUpperCase(), 725, 35, 21, '#274156');
  const earned = state.stars[scene.id] || 0;
  for (let i = 0; i < 3; i++) star(g, 690 + i * 36, 74, 13, i < earned ? '#ffb703' : '#e3d5bd');
  // the big remaining counter, readable at a glance
  const left = scene.diffs.length - state.found.size;
  pill(g, 872, 10, 196, 72, left === 0 ? '#2e9e5b' : '#e63946');
  text(g, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 970, 38, 40, '#ffffff', 'center', 900);
  text(g, `${state.found.size} of ${scene.diffs.length} found`, 970, 68, 17, '#ffe9b8');
  // timer + score + streak
  const timeColor = state.timeLeft <= 20 && state.mode === 'play' ? '#e63946' : '#274156';
  text(g, `TIME ${formatTime(state.timeLeft)}`, 1256, 30, 27, timeColor, 'right', 900);
  text(g, `SCORE ${state.score}`, 1256, 58, 21, '#274156', 'right');
  text(g, state.streak > 1 ? `STREAK ×${state.streak}` : `MISTAKES ${state.mistakes}`, 1256, 80, 17,
    state.streak > 1 ? '#e4572e' : '#8a5a33', 'right');
  // timer bar under the header
  const frac = Math.max(0, Math.min(1, state.timeLeft / state.timeLimit));
  rect(g, 0, 98, VIEW_W, 6, '#f2d492');
  rect(g, 0, 98, VIEW_W * frac, 6, frac < 0.15 ? '#e63946' : '#12b5a5');
  drawPanelChrome(g, PANEL_L, 'ORIGINAL');
  drawPanelChrome(g, PANEL_R, 'CHANGED — FIND 7');
  drawChecklist(g, state, scene);
  drawControls(g, state, scene);
  text(g, '6 SCENES · 42 DIFFERENCES · 3 HINTS · ZOOM LENS · STREAK BONUS · KEYBOARD CROSSHAIR (ARROWS + ENTER) · H HINT · P PAUSE',
    VIEW_W / 2, 690, 18, '#8a5a33');
  if (state.message && now < state.messageUntil) {
    pill(g, 415, 664, 450, 38, 'rgba(39,65,86,0.94)');
    text(g, state.message, 640, 684, 20, '#ffffff');
  }
}

function drawPanelChrome(g, panel, label) {
  roundRect(g, panel.x - 6, panel.y - 6, panel.w + 12, panel.h + 12, 18, '#ffffff');
  pill(g, panel.x + 14, panel.y + 12, label.length * 13 + 34, 34, 'rgba(39,65,86,0.88)');
  text(g, label, panel.x + 14 + (label.length * 13 + 34) / 2, panel.y + 30, 19, '#ffffff');
}

export function drawMarkers(g, state, scene, now) {
  scene.diffs.forEach((diff, i) => {
    if (!state.found.has(i)) return;
    for (const panel of [PANEL_L, PANEL_R]) {
      const x = panel.x + diff.x;
      const y = panel.y + diff.y;
      ring(g, x, y, diff.r, 7, '#2e9e5b');
      ring(g, x, y, diff.r, 3, '#ffffff');
      circle(g, x + diff.r * 0.72, y - diff.r * 0.72, 15, '#2e9e5b');
      text(g, '✓', x + diff.r * 0.72, y - diff.r * 0.72 + 1, 19, '#ffffff');
    }
  });
  // hint pulse rings on both panels
  if (state.hintIdx >= 0 && now < state.hintUntil) {
    const diff = scene.diffs[state.hintIdx];
    const pulse = diff.r + 12 + Math.sin(now / 160) * 8;
    for (const panel of [PANEL_L, PANEL_R]) {
      ring(g, panel.x + diff.x, panel.y + diff.y, pulse, 6, '#ffb703');
      ring(g, panel.x + diff.x, panel.y + diff.y, pulse + 12, 3, 'rgba(255,183,3,0.55)');
    }
  }
  // misclick X marks
  for (const miss of state.misses) {
    const age = now - miss.at;
    if (age > 700) continue;
    const panel = miss.panel === 0 ? PANEL_L : PANEL_R;
    const x = panel.x + miss.x;
    const y = panel.y + miss.y;
    const s = 16;
    g.strokeStyle = '#e63946';
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x - s, y - s); g.lineTo(x + s, y + s);
    g.moveTo(x + s, y - s); g.lineTo(x - s, y + s);
    g.stroke();
  }
  // find bursts
  for (const burst of state.bursts) {
    const age = (now - burst.at) / 650;
    if (age > 1) continue;
    for (const panel of [PANEL_L, PANEL_R]) {
      const x = panel.x + burst.x;
      const y = panel.y + burst.y;
      ring(g, x, y, 18 + age * 52, 6 * (1 - age) + 1, 'rgba(255,183,3,0.9)');
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + age;
        circle(g, x + Math.cos(a) * (24 + age * 46), y + Math.sin(a) * (24 + age * 46),
          5 * (1 - age) + 1, i % 2 ? '#ffd23f' : '#12b5a5');
      }
    }
  }
  // keyboard crosshair on the changed panel
  if (state.crosshairOn && state.mode === 'play') {
    const x = PANEL_R.x + state.crosshair.x;
    const y = PANEL_R.y + state.crosshair.y;
    ring(g, x, y, 26, 5, '#274156');
    ring(g, x, y, 26, 2, '#ffffff');
    circle(g, x, y, 4, '#e63946');
  }
}

function drawChecklist(g, state, scene) {
  scene.diffs.forEach((diff, i) => {
    const x = 24 + i * 176;
    const found = state.found.has(i);
    roundRect(g, x, 566, 164, 36, 12, found ? '#2e9e5b' : '#fff7e6');
    g.strokeStyle = found ? '#2e9e5b' : '#e3d5bd';
    g.lineWidth = 3;
    g.beginPath();
    g.roundRect(x, 566, 164, 36, 12);
    g.stroke();
    circle(g, x + 22, 584, 13, found ? '#ffffff' : '#f2d492');
    text(g, found ? '✓' : String(i + 1), x + 22, 585, 16, found ? '#2e9e5b' : '#8a5a33');
    // shrink long labels so the whole checklist stays readable
    let size = 16;
    g.font = `800 ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
    while (found && g.measureText(diff.label).width > 112 && size > 11) {
      size -= 1;
      g.font = `800 ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
    }
    text(g, found ? diff.label : '? ? ?', x + 44, 585, size, found ? '#ffffff' : '#b09a72', 'left');
  });
}

function drawControls(g, state, scene) {
  const labels = {
    hint: `HINT ×${state.hints}`,
    zoom: state.zoom ? 'ZOOM ON' : 'ZOOM',
    pause: state.mode === 'paused' ? 'RESUME' : 'PAUSE',
    restart: 'RESTART',
    sound: state.sound ? 'SOUND ON' : 'SOUND OFF',
    difficulty: state.difficulty.toUpperCase(),
  };
  for (const b of BUTTONS) {
    const active = (b.id === 'zoom' && state.zoom) || (b.id === 'hint' && state.hints > 0);
    roundRect(g, b.x, b.y, b.w, b.h, 14, active ? '#12b5a5' : '#274156');
    text(g, labels[b.id], b.x + b.w / 2, b.y + b.h / 2 + 1, 20, '#ffffff');
  }
  for (let i = 0; i < 6; i++) {
    const b = sceneTab(i);
    const current = state.sceneIndex === i;
    roundRect(g, b.x, b.y, b.w, b.h, 12, current ? '#e4572e' : '#fff7e6');
    text(g, String(i + 1), b.x + b.w / 2, b.y + 17, 19, current ? '#ffffff' : '#274156');
    const earned = state.stars[state.sceneIds[i]] || 0;
    text(g, earned ? '★'.repeat(earned) : '·', b.x + b.w / 2, b.y + 36, 13, current ? '#ffe66d' : '#ffb703');
  }
}

export function drawOverlay(g, state, scene) {
  if (state.mode === 'play') return;
  rect(g, 0, 98, VIEW_W, 462, 'rgba(39,65,86,0.45)');
  roundRect(g, 390, 190, 500, 300, 26, '#fff7e6');
  if (state.mode === 'paused') {
    text(g, 'PAUSED', 640, 280, 54, '#274156', 'center', 900);
    text(g, 'Press P or RESUME to keep hunting.', 640, 340, 22, '#8a5a33');
    text(g, `${scene.diffs.length - state.found.size} differences still hiding`, 640, 380, 22, '#274156');
    return;
  }
  if (state.mode === 'won') {
    text(g, 'SCENE COMPLETE!', 640, 244, 44, '#2e9e5b', 'center', 900);
    for (let i = 0; i < 3; i++) star(g, 584 + i * 56, 306, 26, i < state.lastStars ? '#ffb703' : '#e3d5bd');
    text(g, `Time left ${formatTime(state.timeLeft)} · Mistakes ${state.mistakes} · Score ${state.score}`, 640, 360, 22, '#274156');
    pill(g, 490, 392, 300, 58, '#e4572e');
    text(g, state.sceneIndex < 5 ? 'NEXT SCENE →' : 'PLAY AGAIN →', 640, 422, 26, '#ffffff');
    return;
  }
  if (state.mode === 'timeout') {
    text(g, "TIME'S UP!", 640, 260, 50, '#e63946', 'center', 900);
    text(g, `You found ${state.found.size} of ${scene.diffs.length} in ${scene.short}.`, 640, 326, 24, '#274156');
    pill(g, 490, 372, 300, 58, '#e4572e');
    text(g, 'TRY AGAIN →', 640, 402, 26, '#ffffff');
  }
}

export const NEXT_BUTTON = { x: 490, y: 392, w: 300, h: 58 };
export const RETRY_BUTTON = { x: 490, y: 372, w: 300, h: 58 };

export function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function drawZoomLens(g, state, scene) {
  if (!state.zoom || !state.mouse.inside || state.mode !== 'play') return;
  const panel = state.mouse.panel === 0 ? PANEL_L : PANEL_R;
  const mx = state.mouse.x;
  const my = state.mouse.y;
  const lensR = 96;
  const cx = panel.x + mx;
  const cy = panel.y + my;
  g.save();
  g.beginPath();
  g.arc(cx, cy, lensR, 0, Math.PI * 2);
  g.clip();
  g.translate(cx, cy);
  g.scale(2, 2);
  g.translate(-mx, -my);
  scene.draw(g, state.mouse.panel === 1 ? state.changedSet : state.emptySet);
  g.restore();
  ring(g, cx, cy, lensR, 8, '#274156');
  ring(g, cx, cy, lensR, 3, '#ffffff');
  ellipse(g, cx + lensR * 0.72, cy + lensR * 0.72, 12, 12, '#274156');
  text(g, '2×', cx, cy - lensR - 16, 20, '#274156');
}
