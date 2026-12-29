# Twin Postcards — Spot 7 Differences in 6 Scenes

![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ZyanMicky/spot-difference-src/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ZyanMicky/spot-difference-src/reward.svg)

A bright spot-the-difference game built for the
[make.fun best spot the difference game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
New to make.fun? Join with my referral: https://make.fun/r/3p4skphc

## The game

Two near-identical postcard pictures sit side by side — ORIGINAL and
CHANGED. Seven differences hide in each scene; click either picture
to mark one. Found differences get a green ring and check on both
panels, the numbered checklist fills in, and the big red counter
shows how many are LEFT.

- **6 scenes × 7 differences = 42 finds**: Harbor Morning, Market
  Noon, Garden Pond, Village Train, Beach Picnic, Bakery Window —
  every scene drawn twice from the same code, differing only where
  a difference says so.
- **3 hints** per scene: a pulsing golden ring on both panels.
- **2× zoom lens** that follows the mouse over either picture.
- **Streak scoring**: consecutive finds pay +20 more each; a
  misclick costs 25 points and a few seconds.
- **Countdown timer** with Relaxed / Classic / Expert modes.
- **Keyboard play**: arrow-key crosshair, Enter to mark, H hint,
  Z zoom, P pause, R restart, 1–6 scene select, M mute.
- **Stars per scene** (up to 3), saved between visits, plus
  WebAudio chimes with no audio files to load.

## Run it

Static files, no build step, no network requests:

```sh
node serve.ts          # then open http://localhost:8080/
```

Hand-in check (copies `game/` + `screenshots/` out and writes the
judge dossier):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the page; `game/src/main.js` — state + input
- `game/src/scenes-a.js` / `scenes-b.js` — the six postcard scenes
  and their seven difference zones each
- `game/src/art.js` — flat postcard shape helpers
- `game/src/hud.js` — counter, checklist, buttons, markers, overlays
- `game/src/audio.js` — WebAudio chimes; `game/src/shots.js` —
  screenshot presets (`?shot=cover|market|garden|bakery`)
- `main.ts` — hand-in program; `vendor/makefun-game.ts` — kit library
- `screenshots/` — four real renders of the game mid-hunt

MIT licensed. Original art, names and sounds throughout.
