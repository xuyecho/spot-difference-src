// shots.js — screenshot presets: real game states posed for the camera.
// ?shot=cover|market|garden|bakery starts mid-hunt with markers on the
// found differences, several still unfound and the LEFT counter showing,
// exactly the frame a player sees a minute into a scene.

export const SHOT_PRESETS = {
  cover: { scene: 0, found: [0, 1, 5], hint: 3, timeLeft: 134, score: 380, streak: 3, mistakes: 1 },
  market: { scene: 1, found: [0, 4], hint: 6, timeLeft: 151, score: 240, streak: 2, mistakes: 0 },
  garden: { scene: 2, found: [0, 2, 3, 5], hint: 1, timeLeft: 96, score: 520, streak: 4, mistakes: 1 },
  bakery: { scene: 5, found: [0, 1, 4], hint: 5, timeLeft: 118, score: 410, streak: 3, mistakes: 2 },
};

export function readShotPreset(search) {
  const params = new URLSearchParams(search);
  const name = params.get('shot');
  if (!name || !SHOT_PRESETS[name]) return null;
  return { name, ...SHOT_PRESETS[name] };
}

export function applyShotPreset(state, preset, now) {
  state.sceneIndex = preset.scene;
  state.found = new Set(preset.found);
  state.hintIdx = preset.hint;
  state.hintUntil = now + 60_000;
  state.hints = 2;
  state.timeLeft = preset.timeLeft;
  state.score = preset.score;
  state.streak = preset.streak;
  state.mistakes = preset.mistakes;
  state.mode = 'play';
  state.shotMode = true;
}
