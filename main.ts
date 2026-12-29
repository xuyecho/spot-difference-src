// Twin Postcards — hand-in program (Node 22, standard library only).
// The game itself is the static site under game/ (index.html plus ES
// modules, no library, no network request): two near-identical
// postcard pictures side by side, seven differences to spot in each
// of six scenes, markers on the finds and a big counter of how many
// remain. This program copies game/ and screenshots/ beside this
// file into the output directory and writes dossier.json there with
// the vendored make.fun library, so the judge reads exactly the
// screenshots and source outline of the game that ships.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: node serve.ts  (then open the printed address)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Inventory first, so a local run shows what is being handed in:
// six scenes, seven differences each, three hints, zoom lens.
function inventory(dir: string, prefix = ''): string[] {
  const rows: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(path).isDirectory()) rows.push(...inventory(path, rel));
    else rows.push(`${rel} (${statSync(path).size} bytes)`);
  }
  return rows;
}

const gameFiles = inventory(join(here, 'game'), 'game');
const shots = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((n) => !n.startsWith('.')).sort()
  : [];
console.log(`Twin Postcards: ${gameFiles.length} game files, ${shots.length} screenshots (${shots.join(', ')})`);
for (const row of gameFiles) console.log(`  ${row}`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (shots.length) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The competition's dossier caps: source text up to 160 KiB, at most
// four screenshots of 256 KiB each, game/ within the intake limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`dossier.json written (${Buffer.byteLength(dossier)} bytes)`);
