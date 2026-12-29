// art.js — flat postcard shape helpers shared by every scene.
// Every scene is drawn twice from the same code: once plain, once with
// its seven differences switched on, so the two panels always match
// except exactly where a difference says they should not.

export function rect(g, x, y, w, h, color) {
  g.fillStyle = color;
  g.fillRect(x, y, w, h);
}

export function roundRect(g, x, y, w, h, r, color) {
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

export function circle(g, x, y, r, color) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

export function ellipse(g, x, y, rx, ry, color) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
}

export function tri(g, x1, y1, x2, y2, x3, y3, color) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.lineTo(x3, y3);
  g.closePath();
  g.fill();
}

export function line(g, x1, y1, x2, y2, width, color) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

export function ring(g, x, y, r, width, color) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
}

export function text(g, str, x, y, size, color, align = 'center', weight = 800) {
  g.fillStyle = color;
  g.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.fillText(str, x, y);
}

export function skyGradient(g, top, bottom, w = 600, h = 450) {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
}

export function sun(g, x, y, r, color = '#ffd23f') {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(g, x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6),
      x + Math.cos(a) * (r + 18), y + Math.sin(a) * (r + 18), 6, color);
  }
  circle(g, x, y, r, color);
  circle(g, x, y, r - 7, '#ffe66d');
}

export function cloud(g, x, y, s, color = '#ffffff') {
  ellipse(g, x, y, 42 * s, 20 * s, color);
  ellipse(g, x - 30 * s, y + 6 * s, 30 * s, 15 * s, color);
  ellipse(g, x + 32 * s, y + 6 * s, 32 * s, 16 * s, color);
  ellipse(g, x + 2 * s, y - 13 * s, 28 * s, 17 * s, color);
}

export function bird(g, x, y, s, color = '#274156') {
  g.strokeStyle = color;
  g.lineWidth = 4 * s;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
  g.stroke();
  g.beginPath();
  g.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
  g.stroke();
}

export function tree(g, x, y, s, leaf = '#2e9e5b', trunk = '#8a5a33') {
  rect(g, x - 6 * s, y - 52 * s, 12 * s, 52 * s, trunk);
  circle(g, x, y - 86 * s, 40 * s, leaf);
  circle(g, x - 30 * s, y - 62 * s, 28 * s, leaf);
  circle(g, x + 30 * s, y - 62 * s, 28 * s, leaf);
  circle(g, x - 12 * s, y - 96 * s, 7 * s, '#57c47e');
  circle(g, x + 18 * s, y - 74 * s, 6 * s, '#57c47e');
}

export function pineTree(g, x, y, s, color = '#1f7a4d') {
  rect(g, x - 5 * s, y - 26 * s, 10 * s, 26 * s, '#7a4a28');
  tri(g, x - 34 * s, y - 20 * s, x + 34 * s, y - 20 * s, x, y - 78 * s, color);
  tri(g, x - 27 * s, y - 58 * s, x + 27 * s, y - 58 * s, x, y - 108 * s, color);
  tri(g, x - 19 * s, y - 92 * s, x + 19 * s, y - 92 * s, x, y - 134 * s, color);
}

export function flower(g, x, y, s, petal, center = '#ffd23f') {
  line(g, x, y, x, y - 16 * s, 3 * s, '#2e9e5b');
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(g, x + Math.cos(a) * 8 * s, y - 20 * s + Math.sin(a) * 8 * s, 6.5 * s, petal);
  }
  circle(g, x, y - 20 * s, 5 * s, center);
}

export function bush(g, x, y, s, color = '#35a862') {
  circle(g, x - 22 * s, y, 20 * s, color);
  circle(g, x + 22 * s, y, 20 * s, color);
  circle(g, x, y - 14 * s, 24 * s, color);
}

export function house(g, x, y, w, h, wall, roof) {
  rect(g, x, y - h, w, h, wall);
  tri(g, x - 10, y - h, x + w + 10, y - h, x + w / 2, y - h - 42, roof);
  rect(g, x + w / 2 - 13, y - 52, 26, 52, '#7a4a28');
  circle(g, x + w / 2 + 7, y - 26, 3.5, '#ffd23f');
  rect(g, x + 14, y - h + 22, 30, 30, '#bfe8ff');
  rect(g, x + w - 44, y - h + 22, 30, 30, '#bfe8ff');
  line(g, x + 29, y - h + 22, x + 29, y - h + 52, 4, '#ffffff');
  line(g, x + w - 29, y - h + 22, x + w - 29, y - h + 52, 4, '#ffffff');
}

export function windowLit(g, x, y, w, h, lit) {
  rect(g, x, y, w, h, lit ? '#ffe66d' : '#9fd4f2');
  line(g, x + w / 2, y, x + w / 2, y + h, 4, '#ffffff');
  line(g, x, y + h / 2, x + w, y + h / 2, 4, '#ffffff');
}

export function flag(g, x, y, s, color) {
  line(g, x, y, x, y + 44 * s, 4 * s, '#5b4636');
  tri(g, x, y, x + 34 * s, y + 10 * s, x, y + 20 * s, color);
}

export function lantern(g, x, y, s, color) {
  line(g, x, y - 26 * s, x, y - 12 * s, 3 * s, '#5b4636');
  ellipse(g, x, y, 15 * s, 18 * s, color);
  ellipse(g, x, y, 8 * s, 18 * s, 'rgba(255,255,255,0.35)');
  rect(g, x - 7 * s, y - 20 * s, 14 * s, 6 * s, '#c0392b');
  rect(g, x - 7 * s, y + 14 * s, 14 * s, 6 * s, '#c0392b');
}

export function person(g, x, y, s, shirt, hat) {
  circle(g, x, y - 58 * s, 13 * s, '#f2c49b');
  ellipse(g, x, y - 68 * s, 19 * s, 7 * s, hat);
  rect(g, x - 11 * s, y - 80 * s, 22 * s, 13 * s, hat);
  roundRect(g, x - 15 * s, y - 46 * s, 30 * s, 34 * s, 8 * s, shirt);
  line(g, x - 8 * s, y - 12 * s, x - 10 * s, y, 8 * s, '#33526b');
  line(g, x + 8 * s, y - 12 * s, x + 10 * s, y, 8 * s, '#33526b');
  line(g, x - 15 * s, y - 40 * s, x - 26 * s, y - 18 * s, 7 * s, shirt);
  line(g, x + 15 * s, y - 40 * s, x + 26 * s, y - 18 * s, 7 * s, shirt);
}

export function boat(g, x, y, s, hull, sail) {
  tri(g, x, y - 96 * s, x, y - 18 * s, x + 52 * s, y - 18 * s, sail);
  tri(g, x - 6 * s, y - 84 * s, x - 6 * s, y - 18 * s, x - 44 * s, y - 18 * s, '#ffffff');
  line(g, x, y - 104 * s, x, y - 8 * s, 5 * s, '#7a4a28');
  g.fillStyle = hull;
  g.beginPath();
  g.moveTo(x - 58 * s, y - 14 * s);
  g.lineTo(x + 62 * s, y - 14 * s);
  g.lineTo(x + 42 * s, y + 14 * s);
  g.lineTo(x - 38 * s, y + 14 * s);
  g.closePath();
  g.fill();
  rect(g, x - 58 * s, y - 20 * s, 120 * s, 8 * s, '#ffffff');
}

export function crate(g, x, y, s, color = '#c98a4b') {
  rect(g, x, y, 44 * s, 44 * s, color);
  line(g, x, y, x + 44 * s, y + 44 * s, 4 * s, '#9c652f');
  line(g, x + 44 * s, y, x, y + 44 * s, 4 * s, '#9c652f');
  g.strokeStyle = '#9c652f';
  g.lineWidth = 4 * s;
  g.strokeRect(x, y, 44 * s, 44 * s);
}

export function star(g, x, y, r, color) {
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath();
  g.fill();
}

export function waves(g, y, color, count = 9, seed = 0) {
  g.strokeStyle = color;
  g.lineWidth = 5;
  g.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = 36 + i * 64 + ((seed * 37 + i * 13) % 22);
    g.beginPath();
    g.arc(x, y + (i % 3) * 16, 17, Math.PI * 1.08, Math.PI * 1.92);
    g.stroke();
  }
}
