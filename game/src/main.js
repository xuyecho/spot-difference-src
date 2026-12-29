// main.js — Twin Postcards: spot 7 differences in each of 6 bright
// postcard scenes. Click either picture to mark a difference; hints,
// a 2x zoom lens, streak scoring, a countdown and keyboard play are
// all in the frame. This file owns state and input; scenes-a/b paint
// the pictures, hud.js paints the frame, audio.js chimes.

import { harborScene, marketScene, gardenScene } from './scenes-a.js';
import { trainScene, beachScene, bakeryScene } from './scenes-b.js';
import {
  VIEW_W, VIEW_H, PANEL_L, PANEL_R, buttonAt, drawFrame, drawMarkers,
  drawOverlay, drawZoomLens, NEXT_BUTTON, RETRY_BUTTON, inRect,
} from './hud.js';
import { readShotPreset, applyShotPreset } from './shots.js';
import {
  setMuted, playFind, playMiss, playHint, playClick, playWin, playTimeout,
} from './audio.js';

export const SCENES = [harborScene, marketScene, gardenScene, trainScene, beachScene, bakeryScene];

const DIFFICULTIES = {
  relaxed: { time: 240, radius: 1.15, missSeconds: 0 },
  classic: { time: 180, radius: 1.0, missSeconds: 3 },
  expert: { time: 120, radius: 0.8, missSeconds: 5 },
};

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const state = {
  sceneIndex: 0,
  sceneIds: SCENES.map((s) => s.id),
  found: new Set(),
  hints: 3,
  hintIdx: -1,
  hintUntil: 0,
  score: 0,
  streak: 0,
  mistakes: 0,
  timeLimit: DIFFICULTIES.classic.time,
  timeLeft: DIFFICULTIES.classic.time,
  mode: 'play',
  difficulty: 'classic',
  sound: true,
  zoom: false,
  mouse: { x: 0, y: 0, panel: 1, inside: false },
  crosshair: { x: 300, y: 225 },
  crosshairOn: false,
  bursts: [],
  misses: [],
  stars: {},
  lastStars: 0,
  message: '',
  messageUntil: 0,
  shotMode: false,
  emptySet: new Set(),
  changedSet: new Set([0, 1, 2, 3, 4, 5, 6]),
};

function scene() {
  return SCENES[state.sceneIndex];
}

function announce(msg) {
  statusEl.textContent = msg;
}

function toast(msg, now) {
  state.message = msg;
  state.messageUntil = now + 2200;
  announce(msg);
}

function loadStars() {
  try {
    state.stars = JSON.parse(localStorage.getItem('twin-postcards-stars') || '{}');
  } catch {
    state.stars = {};
  }
}

function saveStars() {
  try {
    localStorage.setItem('twin-postcards-stars', JSON.stringify(state.stars));
  } catch {
    // Private mode: stars simply do not persist.
  }
}

export function startScene(index, keepScore = true) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set();
  state.hints = 3;
  state.hintIdx = -1;
  state.streak = 0;
  state.mistakes = 0;
  state.timeLimit = DIFFICULTIES[state.difficulty].time;
  state.timeLeft = state.timeLimit;
  state.mode = 'play';
  state.bursts = [];
  state.misses = [];
  if (!keepScore) state.score = 0;
  announce(`${scene().name}: find 7 differences.`);
}

function starsForWin() {
  let stars = 1;
  if (state.mistakes <= 2) stars++;
  if (state.timeLeft >= state.timeLimit * 0.35 && state.mistakes <= 1) stars++;
  return stars;
}

function winScene(now) {
  state.mode = 'won';
  state.lastStars = starsForWin();
  const bonus = Math.ceil(state.timeLeft) * 2;
  state.score += bonus;
  const id = scene().id;
  state.stars[id] = Math.max(state.stars[id] || 0, state.lastStars);
  saveStars();
  playWin();
  toast(`All 7 found! Time bonus +${bonus}`, now);
}

export function markAt(panelIndex, px, py, now) {
  if (state.mode !== 'play') return false;
  const radiusScale = DIFFICULTIES[state.difficulty].radius;
  const diffs = scene().diffs;
  for (let i = 0; i < diffs.length; i++) {
    if (state.found.has(i)) continue;
    const d = diffs[i];
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist <= d.r * radiusScale) {
      state.found.add(i);
      state.streak++;
      const gain = 100 + (state.streak - 1) * 20;
      state.score += gain;
      state.bursts.push({ x: d.x, y: d.y, at: now });
      if (state.hintIdx === i) state.hintIdx = -1;
      playFind(state.streak);
      const left = diffs.length - state.found.size;
      toast(left ? `Found: ${d.label} +${gain} · ${left} left` : `Found: ${d.label} +${gain}`, now);
      if (left === 0) winScene(now);
      return true;
    }
  }
  state.mistakes++;
  state.streak = 0;
  state.score = Math.max(0, state.score - 25);
  state.timeLeft = Math.max(0, state.timeLeft - DIFFICULTIES[state.difficulty].missSeconds);
  state.misses.push({ panel: panelIndex, x: px, y: py, at: now });
  playMiss();
  toast('Not a difference — −25', now);
  return false;
}

export function useHint(now) {
  if (state.mode !== 'play' || state.hints <= 0) return false;
  const remaining = scene().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!remaining.length) return false;
  state.hints--;
  state.score = Math.max(0, state.score - 50);
  state.hintIdx = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintUntil = now + 3500;
  playHint();
  toast(`Hint: watch the golden ring · ${state.hints} hints left`, now);
  return true;
}

function cycleDifficulty(now) {
  const order = ['relaxed', 'classic', 'expert'];
  const next = order[(order.indexOf(state.difficulty) + 1) % order.length];
  state.difficulty = next;
  startScene(state.sceneIndex);
  toast(`${next[0].toUpperCase() + next.slice(1)} mode: ${DIFFICULTIES[next].time}s per scene`, now);
}

function handleButton(id, now) {
  playClick();
  if (id === 'hint') useHint(now);
  else if (id === 'zoom') { state.zoom = !state.zoom; toast(state.zoom ? 'Zoom lens on — hover a picture' : 'Zoom lens off', now); }
  else if (id === 'pause') {
    if (state.mode === 'play') state.mode = 'paused';
    else if (state.mode === 'paused') state.mode = 'play';
  } else if (id === 'restart') startScene(state.sceneIndex);
  else if (id === 'sound') { state.sound = !state.sound; setMuted(!state.sound); }
  else if (id === 'difficulty') cycleDifficulty(now);
  else if (id.startsWith('scene-')) startScene(Number(id.slice(6)));
}

function viewCoords(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
  const ox = (rect.width - VIEW_W * scale) / 2;
  const oy = (rect.height - VIEW_H * scale) / 2;
  return {
    x: (event.clientX - rect.left - ox) / scale,
    y: (event.clientY - rect.top - oy) / scale,
  };
}

function panelAt(x, y) {
  for (const [index, panel] of [[0, PANEL_L], [1, PANEL_R]]) {
    if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
      return { index, px: x - panel.x, py: y - panel.y };
    }
  }
  return null;
}

canvas.addEventListener('pointermove', (event) => {
  const { x, y } = viewCoords(event);
  const hit = panelAt(x, y);
  state.mouse.inside = Boolean(hit);
  if (hit) {
    state.mouse.panel = hit.index;
    state.mouse.x = hit.px;
    state.mouse.y = hit.py;
  }
});

canvas.addEventListener('pointerdown', (event) => {
  const now = performance.now();
  const { x, y } = viewCoords(event);
  if (state.mode === 'won' && inRect(x, y, NEXT_BUTTON)) {
    playClick();
    startScene(state.sceneIndex + 1, state.sceneIndex < 5);
    return;
  }
  if (state.mode === 'timeout' && inRect(x, y, RETRY_BUTTON)) {
    playClick();
    startScene(state.sceneIndex);
    return;
  }
  const button = buttonAt(x, y);
  if (button) {
    handleButton(button, now);
    return;
  }
  const hit = panelAt(x, y);
  if (hit) markAt(hit.index, hit.px, hit.py, now);
});

window.addEventListener('keydown', (event) => {
  const now = performance.now();
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 6 : 18;
  if (key.startsWith('arrow')) {
    state.crosshairOn = true;
    if (key === 'arrowleft') state.crosshair.x -= step;
    if (key === 'arrowright') state.crosshair.x += step;
    if (key === 'arrowup') state.crosshair.y -= step;
    if (key === 'arrowdown') state.crosshair.y += step;
    state.crosshair.x = Math.max(8, Math.min(592, state.crosshair.x));
    state.crosshair.y = Math.max(8, Math.min(442, state.crosshair.y));
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    state.crosshairOn = true;
    markAt(1, state.crosshair.x, state.crosshair.y, now);
    event.preventDefault();
  } else if (key === 'h') useHint(now);
  else if (key === 'z') state.zoom = !state.zoom;
  else if (key === 'p') handleButton('pause', now);
  else if (key === 'r') startScene(state.sceneIndex);
  else if (key === 'm') handleButton('sound', now);
  else if (key >= '1' && key <= '6') startScene(Number(key) - 1);
});

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}

window.addEventListener('resize', resize);
resize();
loadStars();
startScene(0, false);

const preset = readShotPreset(window.location.search);
if (preset) {
  startScene(preset.scene, false);
  applyShotPreset(state, preset, performance.now());
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (state.mode === 'play' && !state.shotMode) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.mode = 'timeout';
      playTimeout();
      announce("Time's up.");
    }
  }
  state.bursts = state.bursts.filter((b) => now - b.at < 700);
  state.misses = state.misses.filter((m) => now - m.at < 750);

  const scale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#ffe9b8';
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.setTransform(scale, 0, 0, scale, (canvas.width - VIEW_W * scale) / 2, (canvas.height - VIEW_H * scale) / 2);

  drawFrame(g, state, scene(), now);
  for (const [panel, diffSet] of [[PANEL_L, state.emptySet], [PANEL_R, state.changedSet]]) {
    g.save();
    g.beginPath();
    g.roundRect(panel.x, panel.y, panel.w, panel.h, 14);
    g.clip();
    g.translate(panel.x, panel.y);
    scene().draw(g, diffSet);
    g.restore();
  }
  // panel labels sit above the pictures, markers above everything
  drawFrameLabels(g);
  drawMarkers(g, state, scene(), now);
  drawZoomLens(g, state, scene());
  drawOverlay(g, state, scene());
  requestAnimationFrame(frame);
}

function drawFrameLabels(gg) {
  // Re-stamp the two panel tabs over the scene art.
  for (const [panel, label] of [[PANEL_L, 'ORIGINAL'], [PANEL_R, 'CHANGED — FIND 7']]) {
    const w = label.length * 13 + 34;
    gg.fillStyle = 'rgba(39,65,86,0.88)';
    gg.beginPath();
    gg.roundRect(panel.x + 14, panel.y + 12, w, 34, 17);
    gg.fill();
    gg.fillStyle = '#ffffff';
    gg.font = '800 19px "Trebuchet MS", "Segoe UI", system-ui, sans-serif';
    gg.textAlign = 'center';
    gg.textBaseline = 'middle';
    gg.fillText(label, panel.x + 14 + w / 2, panel.y + 30);
  }
}

requestAnimationFrame(frame);

// Playtest hook: lets a local test read state and mark differences
// without guessing pixel positions. Harmless in normal play.
window.__twinPostcards = { state, SCENES, markAt, useHint, startScene };
