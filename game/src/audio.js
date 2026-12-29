// audio.js — tiny WebAudio chimes, no audio files to load.
// Sounds are made only after the first click or key press, the way
// browsers require, and the M key or SOUND button mutes them.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.001, t0 + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.02);
}

export function playFind(streak) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16, 'triangle', 0.2);
  tone(base * 1.335, 0.07, 0.18, 'triangle', 0.2);
  tone(base * 2, 0.14, 0.24, 'sine', 0.16);
}

export function playMiss() {
  tone(196, 0, 0.22, 'sawtooth', 0.07);
  tone(147, 0.1, 0.26, 'sawtooth', 0.07);
}

export function playHint() {
  tone(880, 0, 0.14, 'sine', 0.14);
  tone(1175, 0.1, 0.2, 'sine', 0.14);
}

export function playClick() {
  tone(523, 0, 0.08, 'triangle', 0.1);
}

export function playWin() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.18));
}

export function playTimeout() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.32, 'triangle', 0.14));
}
