// scenes-b.js — scenes 4 to 6: Village Train, Beach Picnic, Bakery Window.
// Same contract as scenes-a.js: draw(g, d) paints one 600x450 panel.

import {
  rect, roundRect, circle, ellipse, tri, line, ring, text, skyGradient,
  sun, cloud, bird, tree, pineTree, flower, bush, house, windowLit, flag,
  lantern, person, crate, waves, star,
} from './art.js';

export const trainScene = {
  id: 'train',
  name: '4 · Village Train',
  short: 'Train',
  diffs: [
    { x: 150, y: 292, r: 46, label: 'Engine colour' },
    { x: 330, y: 268, r: 42, label: 'Carriage window lit' },
    { x: 468, y: 128, r: 44, label: 'Station sign' },
    { x: 84, y: 150, r: 42, label: 'Missing pine' },
    { x: 516, y: 330, r: 42, label: 'Suitcase colour' },
    { x: 238, y: 176, r: 42, label: 'Smoke puff count' },
    { x: 404, y: 398, r: 40, label: 'Missing dog' },
  ],
  draw(g, d) {
    skyGradient(g, '#8fd8ff', '#fff7e6');
    sun(g, 66, 56, 25);
    cloud(g, 300, 48, 0.8);
    cloud(g, 510, 66, 0.65);
    bird(g, 180, 92, 0.8);
    // mountains + pines
    tri(g, -20, 262, 150, 92, 320, 262, '#7fb3d5');
    tri(g, 118, 132, 150, 92, 182, 132, '#ffffff');
    tri(g, 220, 262, 400, 110, 580, 262, '#5b9bd5');
    tri(g, 372, 140, 400, 110, 428, 140, '#ffffff');
    if (!d.has(3)) pineTree(g, 84, 252, 1.05);
    pineTree(g, 140, 258, 0.85);
    pineTree(g, 556, 256, 0.95);
    rect(g, 0, 252, 600, 198, '#8fd07a');
    // station building + sign
    house(g, 420, 300, 140, 96, '#fff3d6', '#c0392b');
    roundRect(g, 408, 106, 164, 40, 10, '#274156');
    text(g, d.has(2) ? 'STATION' : 'VILLAGE', 490, 127, 27, '#ffe66d');
    line(g, 428, 146, 428, 196, 7, '#5b4636');
    line(g, 552, 146, 552, 196, 7, '#5b4636');
    // platform
    rect(g, 380, 300, 220, 26, '#d9c7a7');
    person(g, 452, 300, 0.85, '#12b5a5', '#ffd23f');
    roundRect(g, 492, 306, 48, 38, 7, d.has(4) ? '#9b5de5' : '#e4572e');
    line(g, 504, 306, 504, 296, 6, '#5b4636');
    line(g, 528, 306, 528, 296, 6, '#5b4636');
    rect(g, 492, 320, 48, 7, '#ffffff');
    // track
    rect(g, 0, 352, 600, 12, '#8d99ae');
    rect(g, 0, 386, 600, 12, '#8d99ae');
    for (let i = 0; i < 13; i++) rect(g, 8 + i * 47, 348, 26, 56, '#a9713f');
    rect(g, 0, 404, 600, 46, '#69c24a');
    for (let i = 0; i < 8; i++) flower(g, 40 + i * 74, 440, 0.85, ['#ff5964', '#ffd23f', '#ffffff'][i % 3]);
    // smoke puffs
    circle(g, 196, 206, 17, 'rgba(255,255,255,0.95)');
    circle(g, 222, 184, 22, 'rgba(255,255,255,0.9)');
    if (!d.has(5)) circle(g, 256, 164, 26, 'rgba(255,255,255,0.85)');
    circle(g, 292, 148, 19, 'rgba(255,255,255,0.75)');
    // engine
    const engine = d.has(0) ? '#12b5a5' : '#e63946';
    roundRect(g, 56, 262, 176, 72, 14, engine);
    rect(g, 56, 262, 58, 72, engine);
    roundRect(g, 150, 216, 72, 58, 10, engine);
    windowLit(g, 164, 228, 42, 34, false);
    rect(g, 140, 204, 92, 16, '#274156');
    rect(g, 176, 226, 26, 40, '#274156');
    rect(g, 84, 232, 30, 34, '#274156');
    tri(g, 56, 334, 22, 358, 56, 358, '#ffd23f');
    circle(g, 96, 344, 27, '#274156');
    circle(g, 96, 344, 12, '#ffd23f');
    circle(g, 168, 344, 27, '#274156');
    circle(g, 168, 344, 12, '#ffd23f');
    circle(g, 216, 350, 19, '#274156');
    star(g, 120, 298, 17, '#ffe66d');
    // carriage
    roundRect(g, 244, 240, 150, 94, 12, '#2d9d8f');
    rect(g, 244, 240, 150, 20, '#ffffff');
    windowLit(g, 258, 272, 36, 36, false);
    windowLit(g, 306, 272, 36, 36, d.has(1));
    windowLit(g, 354, 272, 30, 36, false);
    circle(g, 278, 350, 20, '#274156');
    circle(g, 356, 350, 20, '#274156');
    line(g, 232, 320, 244, 320, 7, '#5b4636');
    // dog on the grass
    if (!d.has(6)) {
      ellipse(g, 404, 402, 27, 16, '#c98a4b');
      circle(g, 430, 390, 14, '#c98a4b');
      ellipse(g, 424, 380, 7, 13, '#8a5a33');
      circle(g, 434, 388, 3, '#274156');
      ellipse(g, 442, 396, 8, 6, '#e8c39a');
      line(g, 380, 394, 364, 380, 7, '#c98a4b');
      line(g, 390, 414, 390, 428, 7, '#c98a4b');
      line(g, 418, 414, 418, 428, 7, '#c98a4b');
      rect(g, 416, 398, 16, 8, '#e63946');
    }
  },
};

export const beachScene = {
  id: 'beach',
  name: '5 · Beach Picnic',
  short: 'Beach',
  diffs: [
    { x: 150, y: 190, r: 48, label: 'Umbrella stripes' },
    { x: 452, y: 128, r: 42, label: 'Missing gull' },
    { x: 330, y: 352, r: 44, label: 'Beach ball colour' },
    { x: 520, y: 300, r: 42, label: 'Sandcastle flag' },
    { x: 238, y: 402, r: 42, label: 'Picnic cake' },
    { x: 84, y: 322, r: 40, label: 'Crab missing' },
    { x: 392, y: 238, r: 42, label: 'Sailboat sail' },
  ],
  draw(g, d) {
    skyGradient(g, '#6fd3ff', '#e0fbff');
    sun(g, 84, 62, 29);
    cloud(g, 300, 52, 0.85);
    cloud(g, 520, 40, 0.6);
    bird(g, 392, 104, 0.9);
    if (!d.has(1)) bird(g, 452, 128, 1.05);
    bird(g, 500, 96, 0.8);
    // sea + sailboat
    rect(g, 0, 196, 600, 110, '#12a5c4');
    rect(g, 0, 196, 600, 12, '#57d6e8');
    waves(g, 282, 'rgba(255,255,255,0.6)', 9, 2);
    tri(g, 392, 176, 392, 232, 436, 232, d.has(6) ? '#ffd23f' : '#ffffff');
    tri(g, 386, 188, 386, 232, 352, 232, '#ff8fab');
    line(g, 392, 168, 392, 240, 5, '#7a4a28');
    g.fillStyle = '#e4572e';
    g.beginPath();
    g.moveTo(344, 234);
    g.lineTo(444, 234);
    g.lineTo(424, 254);
    g.lineTo(362, 254);
    g.closePath();
    g.fill();
    // sand
    rect(g, 0, 306, 600, 144, '#ffe3a3');
    ellipse(g, 300, 308, 340, 22, '#fff3d6');
    for (let i = 0; i < 14; i++) circle(g, 30 + i * 42, 330 + (i % 4) * 28, 4, '#f2cf8a');
    // umbrella
    line(g, 150, 210, 168, 356, 8, '#8a5a33');
    for (let i = 0; i < 6; i++) {
      const a1 = Math.PI + (i / 6) * Math.PI;
      const a2 = Math.PI + ((i + 1) / 6) * Math.PI;
      g.fillStyle = i % 2 ? '#ffffff' : (d.has(0) ? '#12b5a5' : '#ff5964');
      g.beginPath();
      g.moveTo(150, 210);
      g.arc(150, 210, 108, a1, a2);
      g.closePath();
      g.fill();
    }
    circle(g, 150, 100, 9, '#ffd23f');
    // picnic blanket + food
    g.fillStyle = '#ff5964';
    g.beginPath();
    g.moveTo(120, 450);
    g.lineTo(190, 368);
    g.lineTo(360, 368);
    g.lineTo(410, 450);
    g.closePath();
    g.fill();
    g.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) rect(g, 168 + i * 52, 368, 24, 82, 'rgba(255,255,255,0.55)');
    person(g, 196, 392, 0.92, '#12b5a5', '#ffd23f');
    person(g, 300, 394, 0.92, '#9b5de5', '#ff8fab');
    crate(g, 130, 398, 0.8, '#d9a05b');
    if (!d.has(4)) {
      roundRect(g, 216, 392, 46, 24, 6, '#fff7e6');
      roundRect(g, 216, 392, 46, 10, 5, '#ff8fab');
      circle(g, 239, 386, 8, '#e63946');
      line(g, 239, 386, 244, 376, 3, '#2e9e5b');
    } else {
      ellipse(g, 239, 406, 26, 9, '#ffffff');
    }
    circle(g, 330, 352, 30, d.has(2) ? '#9b5de5' : '#ffd23f');
    g.fillStyle = '#ff5964';
    g.beginPath();
    g.moveTo(330, 352);
    g.arc(330, 352, 30, -0.5, 0.7);
    g.closePath();
    g.fill();
    g.fillStyle = '#12b5a5';
    g.beginPath();
    g.moveTo(330, 352);
    g.arc(330, 352, 30, 1.8, 3.0);
    g.closePath();
    g.fill();
    circle(g, 330, 352, 8, '#ffffff');
    // crab
    if (!d.has(5)) {
      ellipse(g, 84, 330, 24, 16, '#e4572e');
      circle(g, 76, 314, 5, '#ffffff');
      circle(g, 92, 314, 5, '#ffffff');
      circle(g, 76, 314, 2.6, '#274156');
      circle(g, 92, 314, 2.6, '#274156');
      circle(g, 52, 312, 13, '#e4572e');
      circle(g, 116, 312, 13, '#e4572e');
      for (let i = 0; i < 3; i++) {
        line(g, 64, 340 + i * 6, 44, 350 + i * 8, 5, '#c0392b');
        line(g, 104, 340 + i * 6, 124, 350 + i * 8, 5, '#c0392b');
      }
    }
    // sandcastle
    rect(g, 470, 330, 104, 76, '#f2cf8a');
    rect(g, 462, 300, 36, 106, '#f7dc9f');
    rect(g, 546, 300, 36, 106, '#f7dc9f');
    rect(g, 502, 272, 40, 134, '#f2cf8a');
    for (let i = 0; i < 3; i++) rect(g, 502 + i * 15, 258, 10, 16, '#f2cf8a');
    roundRect(g, 510, 356, 24, 50, 10, '#c98a4b');
    windowLit(g, 512, 300, 20, 22, false);
    flag(g, 522, 214, 1.0, d.has(3) ? '#12b5a5' : '#ff5964');
    line(g, 522, 214, 522, 262, 5, '#8a5a33');
    circle(g, 448, 420, 13, '#ff8fab');
    star(g, 430, 392, 15, '#ff9f1c');
  },
};

export const bakeryScene = {
  id: 'bakery',
  name: '6 · Bakery Window',
  short: 'Bakery',
  diffs: [
    { x: 300, y: 96, r: 46, label: 'Shop sign' },
    { x: 140, y: 268, r: 44, label: 'Cupcake cherry' },
    { x: 452, y: 268, r: 44, label: 'Bread count' },
    { x: 84, y: 150, r: 42, label: 'Lantern colour' },
    { x: 520, y: 150, r: 42, label: 'Missing plant' },
    { x: 300, y: 386, r: 44, label: 'Cat in the window' },
    { x: 214, y: 168, r: 40, label: 'Bunting flag colour' },
  ],
  draw(g, d) {
    skyGradient(g, '#ffe9c9', '#fff7e6');
    rect(g, 0, 402, 600, 48, '#d9a05b');
    for (let i = 0; i < 9; i++) line(g, i * 72, 450, i * 72 + 34, 402, 4, '#c98a4b');
    // shop front
    rect(g, 52, 120, 496, 288, '#fff3d6');
    rect(g, 52, 120, 496, 18, '#e4572e');
    // awning stripes
    for (let i = 0; i < 10; i++) {
      const x = 62 + i * 48;
      rect(g, x, 138, 48, 34, i % 2 ? '#ffffff' : '#ff5964');
      ellipse(g, x + 24, 172, 24, 11, i % 2 ? '#ffffff' : '#ff5964');
    }
    // sign
    roundRect(g, 140, 58, 320, 58, 16, '#7a4a28');
    circle(g, 168, 87, 11, '#ffb703');
    circle(g, 432, 87, 11, '#ffb703');
    text(g, d.has(0) ? 'BAKERY' : 'SUNNY BAKERY', 300, 88, d.has(0) ? 40 : 33, '#ffe66d');
    // bunting under awning
    const cols = ['#ff5964', '#ffd23f', '#12b5a5', '#9b5de5', '#ff9f1c', '#ff8fab'];
    for (let i = 0; i < 9; i++) {
      const x = 84 + i * 54;
      const color = d.has(6) && i === 2 ? '#274156' : cols[i % 6];
      tri(g, x, 186, x + 34, 186, x + 17, 214, color);
    }
    lantern(g, 84, 150, 1.0, d.has(3) ? '#9b5de5' : '#ffd23f');
    // window plant
    rect(g, 494, 176, 52, 30, '#c0392b');
    if (!d.has(4)) {
      bush(g, 520, 158, 0.85, '#2e9e5b');
      flower(g, 506, 168, 0.8, '#ff8fab');
      flower(g, 534, 166, 0.8, '#ffd23f');
    }
    // big display window
    roundRect(g, 76, 222, 448, 168, 14, '#dff4ff');
    g.strokeStyle = '#7a4a28';
    g.lineWidth = 8;
    g.beginPath();
    g.roundRect(76, 222, 448, 168, 14);
    g.stroke();
    line(g, 300, 222, 300, 390, 7, '#7a4a28');
    rect(g, 84, 308, 432, 12, '#a9713f');
    // cupcakes on the left shelf
    const cupcake = (x, y, frosting, cherry) => {
      tri(g, x - 22, y, x + 22, y, x + 15, y + 34, '#c98a4b');
      circle(g, x - 14, y - 6, 15, frosting);
      circle(g, x + 14, y - 6, 15, frosting);
      circle(g, x, y - 18, 16, frosting);
      if (cherry) circle(g, x, y - 36, 8, '#e63946');
    };
    cupcake(140, 262, '#ff8fab', !d.has(1));
    cupcake(216, 262, '#9b5de5', true);
    cupcake(140, 348, '#12b5a5', true);
    cupcake(216, 348, '#ffd23f', true);
    // bread loaves on the right shelf
    const loaf = (x, y) => {
      ellipse(g, x, y, 34, 20, '#e0aa6e');
      line(g, x - 16, y - 12, x - 6, y - 2, 5, '#c98a4b');
      line(g, x - 2, y - 15, x + 8, y - 4, 5, '#c98a4b');
      line(g, x + 12, y - 12, x + 22, y - 2, 5, '#c98a4b');
    };
    loaf(388, 282);
    if (!d.has(2)) loaf(472, 282);
    loaf(388, 362);
    loaf(472, 362);
    // croissants bottom middle
    ellipse(g, 300, 356, 30, 15, '#ffb703');
    ellipse(g, 282, 356, 14, 11, '#fb8500');
    ellipse(g, 318, 356, 14, 11, '#fb8500');
    // cat sitting in the window
    if (!d.has(5)) {
      ellipse(g, 300, 398, 24, 13, '#3a3a4a');
      circle(g, 300, 378, 15, '#3a3a4a');
      tri(g, 288, 370, 290, 356, 298, 368, '#3a3a4a');
      tri(g, 302, 368, 310, 356, 312, 370, '#3a3a4a');
      circle(g, 294, 377, 2.8, '#ffe66d');
      circle(g, 306, 377, 2.8, '#ffe66d');
    }
    person(g, 120, 440, 0.8, '#e4572e', '#12b5a5');
    person(g, 486, 440, 0.8, '#2d5da1', '#ff5964');
    bush(g, 44, 400, 0.9);
    bush(g, 562, 400, 0.9);
  },
};
