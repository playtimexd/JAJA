// Pictures for zh-library-secret (图书馆的秘密): cover + 10 pages.
import { svg, rect, circ, ell, path, line, G, star, spark, heart, sweat, note, win, yu, didi, mama, friend } from './all.js';

const COL = ['#e8433a', '#4f8fd6', '#ffd23f', '#7cc36a', '#9b6fc7', '#ff9f43', '#3fb5a5'];
const lib = (floor = '#c9a06a') => rect(0, 0, 400, 205, '#f6e9cf', 0) + rect(0, 205, 400, 95, floor, 0) + line(0, 205, 400, 205, undefined, 3);
// a bookshelf: x,y = top-left, w wide, rows of colourful books
function shelf(x, y, w, rows = 3, seed = 0) {
  const h = rows * 40 + 8; let s = rect(x, y, w, h, '#a8703f', 3, 2);
  for (let r = 0; r < rows; r++) {
    const by = y + 6 + r * 40; s += rect(x + 5, by, w - 10, 34, '#7a4e2c', 0);
    let bx = x + 7, i = 0;
    while (bx < x + w - 14) { const bw = 8 + ((i * 7 + r * 3 + seed) % 3) * 3, bh = 24 + ((i * 5 + r + seed) % 4) * 3; s += rect(bx, by + 34 - bh, bw, bh, COL[(i + r * 2 + seed) % 7], 2, 1); bx += bw + 1; i++; }
    s += rect(x + 3, by + 34, w - 6, 4, '#8a5a34', 2, 1);
  }
  return s;
}
const book = (x, y, s = 1, c = '#4f8fd6', rot = 0) => G(x, y, s, rect(-16, -20, 32, 40, c, 3, 3) + rect(-12, -16, 24, 12, '#fff', 0, 2, 'opacity=".7"') + line(-16, 14, 16, 14, '#fff', 2), false, rot);
const slip = (x, y, s = 1, rot = 0) => G(x, y, s, rect(-10, -7, 20, 14, '#ffe27a', 2.5, 1) + line(-6, -2, 6, -2, '#b08a2a', 1.5) + line(-6, 3, 3, 3, '#b08a2a', 1.5), false, rot);
const plant = (x, y, s = 1) => G(x, y, s, path('M-22 0 L-18 -34 L18 -34 L22 0Z', '#c8553d') + [-50, -30, 0, 30, 50].map((a, i) => path(`M0 -34 Q${a} ${-70 - (i % 2) * 20} ${a * 1.6} ${-60 - (i % 2) * 24} Q${a * 0.5} ${-44} 0 -34Z`, i % 2 ? '#4f9a48' : '#6cbf55', 2.5)).join(''));
const bigBook = (x, y, s = 1) => G(x, y, s, rect(-38, -22, 76, 44, '#7a3f2a', 3, 3) + rect(-32, -16, 64, 32, '#f6e9cf', 2.5, 2) + rect(-24, -10, 48, 8, '#c8553d', 0, 2) + line(-24, 4, 24, 4, '#8a6a4a', 2) + line(-24, 10, 10, 10, '#8a6a4a', 2));
const counter = (x, y, w = 160) => rect(x - w / 2, y, w, 60, '#b98a5e', 3, 3) + rect(x - w / 2 - 6, y - 8, w + 12, 12, '#d9a877', 3, 3);
const rug = () => ell(200, 262, 150, 28, '#e8667a', 3) + ell(200, 262, 110, 18, '#ffd7dc', 2, 'opacity=".6"');
const cush = (x, y, c) => ell(x, y, 22, 14, c, 3);
const starLights = () => path('M30 60 Q110 90 200 60 T370 60', 'none', 2.5) + [60, 110, 160, 210, 260, 310].map((x, i) => star(x, 70 + (i % 2 ? 4 : 10) + (i === 2 || i === 3 ? 6 : 0), 7, '#ffd84d')).join('');
const glasses = { glasses: true };

export const pics = [
  svg(lib() + shelf(20, 40, 130, 3, 1) + shelf(250, 40, 130, 3, 4) + yu(200, 296, 1.4, { mood: 'laugh', arms: 'hold' }) + book(200, 232, 1.0, '#3f6fb5') + star(200, 218, 7) + spark(100, 220, 1.2) + spark(310, 210, 1.1) + heart(160, 150, 1)),
  // 1 arriving, tall shelves
  svg(lib() + shelf(15, 30, 120, 4, 0) + shelf(265, 30, 120, 4, 2) + rect(145, 40, 110, 90, '#9fdcff', 3, 3) + line(200, 40, 200, 130, undefined, 3) + yu(150, 296, 1.35, { mood: 'happy', arms: 'hold', legs: 'walk' }) + didi(250, 296, 1.3, { mood: 'wow', arms: 'down', legs: 'walk' })),
  // 2 the old book, a note falls
  svg(lib() + shelf(40, 25, 320, 4, 3) + yu(130, 296, 1.5, { mood: 'wow', arms: 'up' }) + book(210, 215, 0.9, '#c8553d', 10) + slip(225, 250, 1.3, 25) + spark(300, 200, 1.2) + sweat(190, 150, 1)),
  // 3 brother reads the note
  svg(lib() + shelf(20, 30, 120, 3, 5) + shelf(270, 30, 110, 3, 1) + didi(110, 296, 1.5, { mood: 'happy', arms: [[-34, -78], [28, -96]] }) + slip(135, 218, 1.8, -6) + yu(280, 296, 1.4, { mood: 'think', arms: 'hold' }) + path('M300 110 q10 -20 24 -8 q10 14 -10 20 M314 134 l0 4', 'none', 4, 'stroke="#c8553d"')),
  // 4 music corner, notes everywhere
  svg(lib('#bda07a') + shelf(30, 40, 140, 3, 6) + note(220, 80, '#e8433a') + note(260, 60, '#4f8fd6') + note(300, 90, '#7cc36a') + note(340, 70, '#9b6fc7') + yu(210, 296, 1.4, { mood: 'laugh', arms: 'up' }) + didi(310, 296, 1.25, { mood: 'wow', arms: 'point' }) + book(120, 252, 0.9, '#ffd23f', -8) + slip(120, 222, 1, 12) + spark(80, 190, 1)),
  // 5 the riddle on the second note
  svg(lib() + shelf(260, 30, 120, 3, 3) + didi(90, 296, 1.35, { mood: 'worried', arms: 'think' }) + yu(190, 296, 1.4, { mood: 'happy', arms: 'up' }) + slip(190, 90, 2.2, -4) + star(190, 55, 8) + sweat(70, 175, 1)),
  // 6 the big dictionary on the counter
  svg(lib() + shelf(15, 30, 120, 3, 4) + counter(270, 190, 170) + bigBook(270, 188, 1.4) + yu(120, 296, 1.45, { mood: 'laugh', arms: 'reach' }) + slip(270, 150, 1.3, -6) + spark(170, 150, 1.2) + spark(360, 150, 1)),
  // 7 the plant and the little door
  svg(rect(0, 0, 400, 205, '#f6e9cf', 0) + rect(0, 205, 400, 95, '#c9a06a', 0) + line(0, 205, 400, 205, undefined, 3) + rect(20, 30, 360, 100, '#9fdcff', 3, 3) + line(200, 30, 200, 130, undefined, 3) + rect(155, 195, 40, 68, '#9a5b3a', 3, 3) + circ(185, 232, 3, '#ffd23f', 0) + plant(110, 290, 2) + plant(300, 290, 1.3) + yu(250, 296, 1.1, { mood: 'wow', arms: 'reach' }) + didi(60, 296, 1.1, { mood: 'wow', arms: 'up' }) + spark(190, 160, 1.3)),
  // 8 the secret reading nook
  svg(rect(0, 0, 400, 210, '#ffe9c2', 0) + rect(0, 210, 400, 90, '#d9a877', 0) + line(0, 210, 400, 210, undefined, 3) + shelf(10, 90, 90, 2, 2) + shelf(300, 90, 90, 2, 5) + starLights() + rug() + cush(120, 270, '#4f8fd6') + cush(285, 268, '#7cc36a') + cush(200, 282, '#ffd23f') + mama(200, 296, 1.05, { mood: 'laugh', arms: 'wave', glasses: true, top: '#9b6fc7' }) + yu(80, 296, 1.1, { mood: 'wow', arms: 'up' }) + didi(335, 296, 0.95, { mood: 'wow', arms: 'up' })),
  // 9 Auntie Li welcomes them
  svg(rect(0, 0, 400, 210, '#ffe9c2', 0) + rect(0, 210, 400, 90, '#d9a877', 0) + line(0, 210, 400, 210, undefined, 3) + starLights() + rug() + mama(110, 296, 1.35, { mood: 'laugh', arms: 'wave', glasses: true, top: '#9b6fc7' }) + yu(235, 296, 1.25, { mood: 'laugh', arms: 'up' }) + didi(315, 296, 1.1, { mood: 'laugh', arms: 'up' }) + heart(180, 80, 1.3) + spark(60, 90, 1.1) + spark(350, 110, 1)),
  // 10 bookmark + reading on the cushions
  svg(rect(0, 0, 400, 210, '#ffe9c2', 0) + rect(0, 210, 400, 90, '#d9a877', 0) + line(0, 210, 400, 210, undefined, 3) + starLights() + rug() + cush(150, 268, '#4f8fd6') + cush(260, 268, '#7cc36a') + yu(150, 296, 1.2, { mood: 'happy', arms: 'hold' }) + book(150, 232, 0.9, '#3f6fb5') + didi(265, 296, 1.1, { mood: 'laugh', arms: 'hold' }) + rect(180, 180, 14, 30, '#ff6b8a', 2, 1) + star(187, 195, 5, '#fff') + heart(210, 120, 1.4) + spark(90, 160, 1.2)),
];
