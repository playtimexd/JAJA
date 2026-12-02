// Pictures for zh-old-photos (爷爷的老照片): cover + 10 pages.
import { svg, rect, circ, ell, path, line, G, heart, spark, sweat, star, win, yu, didi, baba, yeye, nainai, bowl } from './all.js';

const room = () => rect(0, 0, 400, 205, '#f4dcc0', 0) + rect(0, 205, 400, 95, '#c99a68', 0) + line(0, 205, 400, 205, undefined, 3) + rect(300, 40, 80, 70, '#9fdcff', 3, 3) + line(340, 40, 340, 110, undefined, 3) + rect(20, 50, 46, 56, '#fff', 2.5, 2) + rect(26, 56, 34, 44, '#d9c7a0', 0);
const sofa = (x, y, w = 170) => rect(x - w / 2, y - 62, w, 62, '#b8574a', 3, 8) + rect(x - w / 2 - 12, y - 46, 22, 46, '#a14a3f', 3, 6) + rect(x + w / 2 - 10, y - 46, 22, 46, '#a14a3f', 3, 6) + rect(x - w / 2 + 8, y - 30, w - 16, 30, '#cf6a5c', 3, 6);
const SEP = '#d9c7a0';
// an old photo: sepia card with inner scene
const photo = (x, y, s, inner, rot = 0) => G(x, y, s, rect(-50, -38, 100, 76, '#fffaf0', 3, 2) + rect(-44, -32, 88, 64, SEP, 2) + inner, false, rot);
const girlP = () => path('M-14 30 Q-14 8 0 8 Q14 8 14 30Z', '#8a7a62', 2) + circ(0, -2, 13, '#c9b48d', 2) + path('M-13 -4 Q-14 -18 0 -17 Q14 -18 13 -4 Q8 -10 0 -10 Q-8 -10 -13 -4Z', '#4a3a2a', 2) + path('M-13 -2 Q-18 14 -14 24 M13 -2 Q18 14 14 24', 'none', 5, 'stroke="#4a3a2a"') + path('M-4 2 Q0 6 4 2', 'none', 1.8);
const coupleP = () => G(-18, 0, 1, path('M-14 30 Q-14 6 0 6 Q14 6 14 30Z', '#555', 2) + circ(0, -4, 12, '#c9b48d', 2) + path('M-12 -6 Q-12 -17 0 -16 Q12 -17 12 -6 Q6 -11 0 -11 Q-6 -11 -12 -6Z', '#333', 2)) + G(18, 0, 1, path('M-14 30 Q-14 6 0 6 Q14 6 14 30Z', '#c8553d', 2) + circ(0, -4, 12, '#c9b48d', 2) + path('M-12 -6 Q-12 -17 0 -16 Q12 -17 12 -6 Q6 -11 0 -11 Q-6 -11 -12 -6Z', '#333', 2));
const boyP = () => path('M-30 28 h60', 'none', 3) + circ(-16, 18, 10, 'none', 3, 'stroke="#555"') + circ(18, 18, 10, 'none', 3, 'stroke="#555"') + path('M-16 18 L-2 4 L18 18 M-2 4 L8 2', 'none', 3, 'stroke="#555"') + circ(0, -10, 9, '#c9b48d', 2) + path('M-9 -12 Q0 -22 9 -12', '#333', 2) + path('M0 -2 L0 6', 'none', 6, 'stroke="#8a7a62"');
const fam = () => path('M-34 30 Q-34 8 -22 8 Q-10 8 -10 30Z', '#888', 2) + circ(-22, -2, 9, '#c9b48d', 2) + path('M4 30 Q4 10 14 10 Q24 10 24 30Z', '#aaa', 2) + circ(14, 0, 8, '#c9b48d', 2) + circ(-3, 18, 5, '#c9b48d', 2);
const album = (x, y, s = 1, open = true) => G(x, y, s, open ? rect(-56, -34, 112, 68, '#2f6b4f', 3, 4) + rect(-50, -28, 48, 56, '#f6efe0', 2.5, 2) + rect(2, -28, 48, 56, '#f6efe0', 2.5, 2) + rect(-44, -20, 36, 26, SEP, 2) + rect(8, -20, 36, 26, SEP, 2) + line(0, -34, 0, 34, undefined, 3) : rect(-34, -42, 68, 84, '#2f6b4f', 3, 4) + rect(-26, -30, 52, 20, '#e8c46a', 2, 2));
const cabinet = () => rect(30, 60, 150, 190, '#8a5a34', 3, 3) + rect(38, 68, 134, 70, '#a8703f', 2.5, 2) + rect(38, 150, 134, 92, '#a8703f', 2.5, 2) + circ(150, 103, 4, '#ffd23f', 0) + circ(150, 196, 4, '#ffd23f', 0);
const phone = (x, y) => G(x, y, 1, rect(-8, -14, 16, 28, '#3a3f55', 2.5, 3) + rect(-6, -10, 12, 18, '#9fdcff', 0));
const specs = { glasses: true };

export const pics = [
  svg(room() + sofa(200, 270, 190) + yeye(160, 262, 1.1, { mood: 'laugh', arms: 'hold', beard: true }) + yu(240, 262, 1.15, { mood: 'laugh', arms: 'hold' }) + album(200, 214, 1.0) + heart(200, 100, 1.2) + spark(90, 150, 1)),
  // 1 yu opens the cabinet, finds the album
  svg(room() + cabinet() + album(105, 215, 1.25, false) + yu(250, 296, 1.35, { mood: 'wow', arms: 'reach' }) + baba(350, 296, 1.1, { mood: 'happy', arms: 'wave' }) + spark(105, 160, 1.2)),
  // 2 on the sofa with yeye
  svg(room() + sofa(200, 275, 230) + yeye(150, 266, 1.15, { mood: 'laugh', arms: 'hold', beard: true, glasses: true }) + yu(255, 266, 1.2, { mood: 'happy', arms: 'hold' }) + album(215, 236, 0.9) + heart(200, 90, 1.2)),
  // 3 young grandma photo
  svg(room() + photo(200, 100, 1.6, girlP()) + yeye(100, 296, 1.35, { mood: 'happy', arms: 'point', beard: true, glasses: true }) + yu(300, 296, 1.3, { mood: 'wow', arms: 'up' }) + spark(300, 40, 1.2)),
  // 4 grandma blushes with fruit
  svg(room() + nainai(130, 296, 1.35, { mood: 'wow', arms: 'hold' }) + ell(130, 218, 0, 0, 'none') + bowl(130, 232, 1.2, '#fff', circ(-10, -22, 9, '#e8433a') + circ(10, -20, 9, '#ffd23f')) + yeye(270, 296, 1.35, { mood: 'laugh', arms: 'up', beard: true, glasses: true }) + yu(350, 296, 1.0, { mood: 'laugh', arms: 'up' }) + heart(150, 60, 1.4) + heart(110, 80, 0.9)),
  // 5 wedding photo
  svg(room() + photo(200, 100, 1.7, coupleP()) + nainai(90, 296, 1.2, { mood: 'laugh', arms: 'hold' }) + yu(310, 296, 1.3, { mood: 'laugh', arms: 'point' }) + yeye(200, 296, 1.1, { mood: 'laugh', arms: 'hold', beard: true, glasses: true }) + heart(250, 40, 1)),
  // 6 boy on a bike
  svg(room() + photo(200, 100, 1.7, boyP()) + yu(90, 296, 1.35, { mood: 'happy', arms: 'point' }) + didi(310, 296, 1.35, { mood: 'wow', arms: 'up' }) + spark(60, 60, 1.1)),
  // 7 dad tells of his bike
  svg(room() + baba(130, 296, 1.5, { mood: 'happy', arms: 'hold' }) + photo(290, 120, 1.3, boyP()) + yeye(330, 296, 1.0, { mood: 'laugh', arms: 'wave', beard: true, glasses: true }) + yu(220, 296, 1.05, { mood: 'happy', arms: 'up' }) + sweat(160, 90, 1.1)),
  // 8 many photos
  svg(rect(0, 0, 400, 300, '#2f6b4f', 0) + rect(14, 14, 372, 272, '#f6efe0', 3, 4) + photo(90, 80, 0.85, fam(), -6) + photo(205, 80, 0.85, girlP(), 5) + photo(318, 80, 0.85, boyP(), -4) + photo(90, 200, 0.85, coupleP(), 4) + photo(205, 200, 0.85, fam(), -5) + photo(318, 200, 0.85, girlP(), 6) + heart(205, 140, 1.2)),
  // 9 the empty last page
  svg(room() + rect(100, 40, 200, 140, '#f6efe0', 3, 3) + rect(112, 52, 176, 116, '#fffdf6', 2.5, 2) + path('M130 70 h140 M130 100 h140 M130 130 h140', 'none', 2, 'stroke="#eadfc6"') + yeye(90, 296, 1.35, { mood: 'laugh', arms: 'hold', beard: true, glasses: true }) + yu(310, 296, 1.3, { mood: 'laugh', arms: 'up' }) + spark(200, 20, 1.3)),
  // 10 family photo with the phone on the shelf
  svg(room() + rect(40, 150, 100, 8, '#8a5a34', 3, 2) + phone(90, 136) + yeye(150, 296, 1.15, { mood: 'laugh', arms: 'hold', beard: true, glasses: true }) + nainai(215, 296, 1.1, { mood: 'laugh', arms: 'hold' }) + baba(280, 296, 1.1, { mood: 'laugh', arms: 'hold' }) + yu(240, 296, 0.95, { mood: 'laugh', arms: 'up' }) + didi(335, 296, 1.05, { mood: 'laugh', arms: 'up' }) + spark(90, 100, 1.5) + spark(340, 60, 1.2) + heart(200, 50, 1.3)),
];
