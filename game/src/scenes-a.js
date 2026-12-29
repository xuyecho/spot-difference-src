// scenes-a.js — scenes 1 to 3: Harbor Morning, Market Noon, Garden Pond.
// draw(g, d) paints one 600x450 panel; d is the set of difference
// indexes switched on for the changed panel (empty for the original).

import {
  rect, roundRect, circle, ellipse, tri, line, ring, text, skyGradient,
  sun, cloud, bird, tree, flower, bush, house, windowLit, flag, lantern,
  person, boat, crate, waves,
} from './art.js';

export const harborScene = {
  id: 'harbor',
  name: '1 · Harbor Morning',
  short: 'Harbor',
  diffs: [
    { x: 505, y: 168, r: 42, label: 'Lighthouse stripe' },
    { x: 196, y: 282, r: 44, label: 'Big sail colour' },
    { x: 338, y: 78, r: 40, label: 'Missing gull' },
    { x: 392, y: 222, r: 40, label: 'Mast flag colour' },
    { x: 84, y: 398, r: 42, label: 'Missing crate' },
    { x: 272, y: 368, r: 42, label: 'Jumping fish' },
    { x: 92, y: 238, r: 40, label: 'Lit window' },
  ],
  draw(g, d) {
    skyGradient(g, '#7ec8f7', '#dff4ff');
    sun(g, 74, 66, 30);
    cloud(g, 210, 58, 0.9);
    cloud(g, 452, 44, 0.7);
    bird(g, 292, 104, 0.9);
    if (!d.has(2)) bird(g, 338, 78, 1.05);
    bird(g, 386, 112, 0.8);
    // distant headland + shore houses
    ellipse(g, 90, 306, 190, 42, '#8fd0a0');
    house(g, 26, 300, 104, 86, '#fff3d6', '#e4572e');
    house(g, 142, 302, 88, 72, '#ffe3ec', '#7b5ea7');
    windowLit(g, 76, 222, 32, 32, d.has(6));
    tree(g, 252, 304, 0.85);
    // sea
    rect(g, 0, 300, 600, 150, '#1b9aaa');
    rect(g, 0, 300, 600, 14, '#57c4d6');
    waves(g, 428, 'rgba(255,255,255,0.55)', 9, 1);
    waves(g, 392, 'rgba(255,255,255,0.35)', 7, 4);
    // boats
    boat(g, 172, 336, 1.05, '#c0392b', d.has(1) ? '#12b5a5' : '#ff5964');
    boat(g, 392, 318, 0.78, '#2d5da1', '#ffffff');
    flag(g, 392, 214, 0.9, d.has(3) ? '#9b5de5' : '#ffd23f');
    person(g, 150, 330, 0.62, '#ffd23f', '#e4572e');
    // jumping fish
    if (!d.has(5)) {
      ellipse(g, 272, 368, 26, 13, '#ffb703');
      tri(g, 294, 368, 314, 354, 314, 382, '#fb8500');
      circle(g, 258, 364, 4, '#274156');
      ring(g, 272, 392, 20, 4, 'rgba(255,255,255,0.8)');
    } else {
      ring(g, 272, 392, 20, 4, 'rgba(255,255,255,0.8)');
    }
    // lighthouse on rocks
    ellipse(g, 508, 330, 86, 30, '#8d99ae');
    ellipse(g, 470, 342, 52, 22, '#a8b4c4');
    rect(g, 478, 120, 54, 196, '#ffffff');
    rect(g, 478, 146, 54, 34, '#e63946');
    rect(g, 478, 214, 54, 34, d.has(0) ? '#ffffff' : '#e63946');
    rect(g, 478, 282, 54, 34, '#e63946');
    rect(g, 470, 104, 70, 18, '#274156');
    rect(g, 488, 76, 34, 30, '#ffe66d');
    tri(g, 482, 76, 528, 76, 505, 48, '#e63946');
    circle(g, 505, 91, 8, '#fff7ae');
    windowLit(g, 494, 188, 22, 24, false);
    // dock + crates
    rect(g, 0, 414, 300, 36, '#a9713f');
    for (let i = 0; i < 6; i++) line(g, 8 + i * 50, 414, 8 + i * 50, 450, 4, '#8a5a33');
    crate(g, 18, 372, 0.95);
    if (!d.has(4)) crate(g, 64, 372, 0.95, '#d9a05b');
    crate(g, 40, 330, 0.95, '#e0aa6e');
    circle(g, 196, 398, 17, '#ff5964');
    ring(g, 196, 398, 17, 6, '#ffffff');
    person(g, 244, 414, 0.8, '#2d5da1', '#ffd23f');
  },
};

function marketStall(g, x, awningA, awningB, goods) {
  rect(g, x, 268, 150, 118, '#fff7e6');
  rect(g, x, 352, 150, 34, '#8a5a33');
  line(g, x + 8, 386, x + 8, 268, 8, '#7a4a28');
  line(g, x + 142, 386, x + 142, 268, 8, '#7a4a28');
  // striped awning: slanted band with a scalloped front edge
  for (let i = 0; i < 6; i++) {
    const sx = x - 8 + i * 28;
    g.fillStyle = i % 2 ? awningB : awningA;
    g.beginPath();
    g.moveTo(sx + 10, 222);
    g.lineTo(sx + 38, 222);
    g.lineTo(sx + 28, 266);
    g.lineTo(sx, 266);
    g.closePath();
    g.fill();
    ellipse(g, sx + 14, 266, 14, 9, i % 2 ? awningB : awningA);
  }
  rect(g, x + 2, 214, 146, 10, '#7a4a28');
  goods(g, x);
}

function fruitPile(g, x, y, color, rows = 3) {
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < rows - r + 2; i++) {
      circle(g, x + i * 24 + r * 12, y - r * 19, 13, color);
      circle(g, x + i * 24 + r * 12 - 4, y - r * 19 - 5, 4, 'rgba(255,255,255,0.55)');
    }
  }
}

export const marketScene = {
  id: 'market',
  name: '2 · Market Noon',
  short: 'Market',
  diffs: [
    { x: 300, y: 246, r: 46, label: 'Middle awning' },
    { x: 118, y: 150, r: 40, label: 'Lantern colour' },
    { x: 492, y: 330, r: 44, label: 'Fruit pile colour' },
    { x: 540, y: 404, r: 40, label: 'Missing cat' },
    { x: 452, y: 104, r: 42, label: 'Balloon colour' },
    { x: 208, y: 96, r: 42, label: 'Missing bunting flag' },
    { x: 300, y: 128, r: 42, label: 'Clock hands' },
  ],
  draw(g, d) {
    skyGradient(g, '#8fd8ff', '#fff3d6');
    sun(g, 536, 58, 26);
    cloud(g, 120, 52, 0.75);
    // town backdrop + clock tower
    rect(g, 0, 150, 600, 150, '#f6d8a8');
    house(g, 8, 300, 110, 108, '#ffe3ec', '#c0392b');
    house(g, 472, 300, 112, 100, '#dff4ff', '#2d5da1');
    rect(g, 262, 84, 76, 216, '#fff7e6');
    tri(g, 252, 84, 348, 84, 300, 34, '#7b5ea7');
    circle(g, 300, 128, 30, '#ffffff');
    ring(g, 300, 128, 30, 6, '#274156');
    line(g, 300, 128, 300, 106, 6, '#274156');
    if (d.has(6)) line(g, 300, 128, 282, 140, 6, '#274156');
    else line(g, 300, 128, 318, 138, 6, '#274156');
    windowLit(g, 284, 196, 32, 40, false);
    // bunting across the square
    const flagColors = ['#ff5964', '#ffd23f', '#12b5a5', '#9b5de5', '#ff9f1c'];
    g.strokeStyle = '#5b4636';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(10, 78);
    g.quadraticCurveTo(300, 132, 590, 78);
    g.stroke();
    for (let i = 0; i < 13; i++) {
      if (d.has(5) && i === 4) continue;
      const t = i / 12;
      const x = 18 + t * 564;
      const y = 80 + Math.sin(t * Math.PI) * 30;
      tri(g, x, y, x + 24, y + 2, x + 12, y + 26, flagColors[i % 5]);
    }
    lantern(g, 118, 150, 1.05, d.has(1) ? '#12b5a5' : '#ff5964');
    lantern(g, 482, 150, 1.05, '#ffd23f');
    // balloon seller balloon
    line(g, 452, 150, 470, 226, 3, '#5b4636');
    ellipse(g, 452, 104, 30, 38, d.has(4) ? '#12b5a5' : '#ff5964');
    ellipse(g, 442, 90, 10, 16, 'rgba(255,255,255,0.5)');
    // ground
    rect(g, 0, 386, 600, 64, '#e8b06e');
    for (let i = 0; i < 10; i++) line(g, i * 66, 450, i * 66 + 40, 386, 4, '#d99a52');
    // three stalls
    marketStall(g, 24, '#ff5964', '#ffffff', (gg, x) => {
      fruitPile(gg, x + 34, 338, '#ff9f1c');
      fruitPile(gg, x + 96, 338, '#e63946', 2);
    });
    marketStall(g, 225, d.has(0) ? '#12b5a5' : '#ffd23f', '#ffffff', (gg, x) => {
      for (let i = 0; i < 4; i++) {
        roundRect(gg, x + 18 + i * 32, 296, 26, 44, 6, ['#9b5de5', '#ff5964', '#12b5a5', '#ff9f1c'][i]);
        circle(gg, x + 31 + i * 32, 288, 9, '#ffe66d');
      }
    });
    marketStall(g, 426, '#2d9d8f', '#ffffff', (gg, x) => {
      fruitPile(gg, x + 40, 338, d.has(2) ? '#9b5de5' : '#7bc950');
      fruitPile(gg, x + 104, 338, '#ffd23f', 2);
    });
    person(g, 206, 430, 0.95, '#e4572e', '#12b5a5');
    person(g, 404, 432, 0.95, '#7b5ea7', '#ffd23f');
    person(g, 476, 424, 0.85, '#2d5da1', '#ff5964');
    // cat on the right
    if (!d.has(3)) {
      ellipse(g, 540, 412, 26, 16, '#3a3a4a');
      circle(g, 564, 398, 14, '#3a3a4a');
      tri(g, 554, 390, 556, 376, 564, 388, '#3a3a4a');
      tri(g, 566, 388, 574, 376, 576, 392, '#3a3a4a');
      circle(g, 560, 397, 2.6, '#ffe66d');
      circle(g, 570, 397, 2.6, '#ffe66d');
      g.strokeStyle = '#3a3a4a';
      g.lineWidth = 7;
      g.beginPath();
      g.arc(512, 404, 16, Math.PI * 0.4, Math.PI * 1.5);
      g.stroke();
    }
    text(g, 'MARKET', 300, 366, 19, '#7a4a28');
  },
};

export const gardenScene = {
  id: 'garden',
  name: '3 · Garden Pond',
  short: 'Garden',
  diffs: [
    { x: 128, y: 118, r: 46, label: 'Missing apples' },
    { x: 452, y: 356, r: 44, label: 'Duckling count' },
    { x: 318, y: 402, r: 40, label: 'Flower colour' },
    { x: 520, y: 238, r: 42, label: 'Missing butterfly' },
    { x: 232, y: 272, r: 42, label: 'Bench cushion' },
    { x: 66, y: 330, r: 40, label: 'Frog on the rock' },
    { x: 404, y: 92, r: 42, label: 'Kite colour' },
  ],
  draw(g, d) {
    skyGradient(g, '#9fe3ff', '#eaffea');
    sun(g, 540, 56, 25);
    cloud(g, 300, 52, 0.8);
    cloud(g, 96, 40, 0.6);
    bird(g, 210, 84, 0.85);
    // kite
    line(g, 404, 118, 356, 238, 2.5, '#5b4636');
    tri(g, 404, 58, 436, 92, 404, 126, d.has(6) ? '#12b5a5' : '#ff5964');
    tri(g, 404, 58, 372, 92, 404, 126, '#ffd23f');
    for (let i = 0; i < 3; i++) tri(g, 398 - i * 14, 128 + i * 30, 414 - i * 14, 134 + i * 30, 404 - i * 14, 146 + i * 30, '#9b5de5');
    // rolling lawn + path
    rect(g, 0, 252, 600, 198, '#69c24a');
    ellipse(g, 120, 268, 220, 40, '#7ed957');
    ellipse(g, 510, 262, 200, 36, '#7ed957');
    g.fillStyle = '#f2d492';
    g.beginPath();
    g.moveTo(258, 450);
    g.quadraticCurveTo(286, 350, 250, 282);
    g.lineTo(330, 282);
    g.quadraticCurveTo(340, 360, 372, 450);
    g.closePath();
    g.fill();
    // apple tree
    tree(g, 128, 300, 1.55);
    const apples = [[92, 150], [128, 128], [164, 152], [106, 188], [152, 190], [128, 168]];
    apples.forEach(([x, y], i) => {
      if (d.has(0) && i % 2 === 0) return;
      circle(g, x, y, 10, '#e63946');
      circle(g, x - 3, y - 4, 3.5, 'rgba(255,255,255,0.6)');
    });
    tree(g, 548, 292, 1.0, '#2f9e44');
    bush(g, 36, 316, 1.0);
    bush(g, 470, 300, 0.9);
    // fence
    for (let i = 0; i < 8; i++) {
      rect(g, 356 + i * 30, 258, 12, 44, '#fff7e6');
      tri(g, 356 + i * 30, 258, 368 + i * 30, 258, 362 + i * 30, 246, '#fff7e6');
    }
    rect(g, 352, 272, 244, 8, '#f2e2c4');
    // bench with cushion
    rect(g, 176, 252, 112, 14, '#8a5a33');
    rect(g, 176, 276, 112, 12, '#a9713f');
    roundRect(g, 196, 258, 72, 20, 8, d.has(4) ? '#12b5a5' : '#ff5964');
    line(g, 188, 288, 188, 316, 8, '#5b4636');
    line(g, 276, 288, 276, 316, 8, '#5b4636');
    person(g, 232, 316, 0.78, '#ffd23f', '#e4572e');
    // pond with ducks
    ellipse(g, 452, 380, 138, 56, '#57c4d6');
    ellipse(g, 452, 374, 122, 46, '#7fd8e8');
    const duck = (x, y, s) => {
      ellipse(g, x, y, 24 * s, 15 * s, '#ffffff');
      circle(g, x + 20 * s, y - 14 * s, 11 * s, '#ffffff');
      tri(g, x + 29 * s, y - 14 * s, x + 42 * s, y - 10 * s, x + 29 * s, y - 6 * s, '#ff9f1c');
      circle(g, x + 23 * s, y - 16 * s, 2.6 * s, '#274156');
      tri(g, x - 22 * s, y - 4 * s, x - 36 * s, y - 16 * s, x - 14 * s, y + 2 * s, '#e8f4f8');
    };
    duck(408, 366, 1.0);
    duck(466, 388, 0.62);
    if (!d.has(1)) duck(506, 372, 0.62);
    ellipse(g, 356, 402, 20, 9, '#2e9e5b');
    flower(g, 356, 404, 0.7, '#ff8fab');
    // frog on rock
    ellipse(g, 66, 352, 44, 20, '#a8b4c4');
    if (!d.has(5)) {
      ellipse(g, 66, 330, 20, 15, '#57c47e');
      circle(g, 56, 316, 7, '#57c47e');
      circle(g, 76, 316, 7, '#57c47e');
      circle(g, 56, 315, 3, '#274156');
      circle(g, 76, 315, 3, '#274156');
      ellipse(g, 66, 336, 12, 8, '#d8f3dc');
    }
    // butterfly
    if (!d.has(3)) {
      ellipse(g, 506, 228, 16, 11, '#9b5de5');
      ellipse(g, 534, 228, 16, 11, '#9b5de5');
      ellipse(g, 508, 246, 12, 9, '#c77dff');
      ellipse(g, 532, 246, 12, 9, '#c77dff');
      ellipse(g, 520, 238, 5, 15, '#3a3a4a');
    }
    // flower beds
    const petals = ['#ff5964', '#ffd23f', '#ff8fab', '#ffffff', '#c77dff'];
    for (let i = 0; i < 9; i++) flower(g, 36 + i * 34, 436 - (i % 2) * 14, 0.95, petals[i % 5]);
    flower(g, 318, 416, 1.25, d.has(2) ? '#12b5a5' : '#ff5964');
    flower(g, 282, 430, 1.0, '#ffd23f');
    flower(g, 356, 432, 1.0, '#ff8fab');
    for (let i = 0; i < 5; i++) flower(g, 470 + i * 30, 442, 0.9, petals[(i + 2) % 5]);
  },
};
