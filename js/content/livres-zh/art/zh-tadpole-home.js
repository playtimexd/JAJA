// Pictures for zh-tadpole-home (圆圆回家): cover + 10 pages.
import { svg, rect, circ, ell, path, line, G, sky, SKY, cloud, sun, hills, ground, tufts, flowers, tree, stone, heart, spark, frog, bird, rnd, O } from './all.js';

const tad = (x, y, s = 1, mood = 'happy', flip = false) => G(x, y, s, path('M-8 0 Q-30 -10 -34 4 Q-22 4 -8 6Z', '#4a4a5a', 2.5) + ell(0, 0, 15, 12, '#4a4a5a') + circ(6, -3, 3.6, '#fff', 0) + circ(7, -3, 1.8, O, 0) + (mood === 'sad' ? path('M2 -10 L11 -7', 'none', 2, 'stroke="#fff"') + path('M4 7 q4 -3 8 0', 'none', 2, 'stroke="#fff"') : path('M4 6 q4 3 8 0', 'none', 2, 'stroke="#fff"')) + (mood === 'sad' ? path('M12 2 q3 7 0 10 q-3 -3 0 -10Z', '#9fdcff', 1.2) : ''), flip);
const duck = (x, y, s = 1, flip = false) => G(x, y, s, ell(0, -10, 16, 11, '#ffe066') + circ(14, -24, 9, '#ffe066') + path('M21 -25 L30 -22 L21 -19Z', '#f28c28', 2) + circ(16, -26, 1.8, O, 0) + path('M-14 -12 q-8 -6 -6 -14 q8 2 8 10Z', '#ffd23f', 2), flip);
const snail = (x, y, s = 1, flip = false) => G(x, y, s, path('M-24 0 Q-24 -8 -14 -8 L12 -8 Q22 -8 24 -2 L26 0Z', '#e9c9a0') + circ(-4, -18, 15, '#d9794a') + path('M-4 -18 m-8 0 a8 8 0 1 1 8 8 a4 4 0 1 1 -4 -4', 'none', 2) + path('M20 -8 L24 -22 M26 -8 L32 -20', 'none', 2.5) + circ(24, -23, 2.4, O, 0) + circ(32, -21, 2.4, O, 0), flip);
const lily = (x, y, s = 1) => G(x, y, s, ell(0, 0, 30, 9, '#6cbf55') + path('M0 0 L18 -3', 'none', 2, 'opacity=".5"'));
const pond = (y = 190) => path(`M-5 ${y} Q100 ${y - 8} 200 ${y} T405 ${y} L405 305 L-5 305Z`, 'url(#gWat)') + path(`M40 ${y + 24} q14 -5 28 0 M180 ${y + 50} q14 -5 28 0 M300 ${y + 30} q14 -5 28 0`, 'none', 2.5, 'stroke="#e8f7ff"');
const reeds = (x, y) => path(`M${x} ${y} L${x - 3} ${y - 60} M${x + 10} ${y} L${x + 12} ${y - 70} M${x + 20} ${y} L${x + 16} ${y - 50}`, 'none', 4, 'stroke="#4f9c43"') + ell(x + 12, y - 72, 4, 10, '#8a5a36', 2);
const road = (y = 225) => rect(0, y, 400, 300 - y, '#c9c3b5', 0) + path(`M0 ${y} L400 ${y}`, 'none', 3) + path(`M30 ${y + 40} h40 M170 ${y + 55} h40 M310 ${y + 38} h40`, 'none', 3, 'stroke="#fff"');
const puddleW = (x, y, w = 70) => ell(x, y, w, w * 0.28, 'url(#gWat)', 3);
const day = () => sky(...SKY.day) + cloud(70, 40) + cloud(310, 55, 0.9) + hills(165);
const grey = () => sky('#8a9bb8', '#c9d3e3') + cloud(80, 45, 1.4, '#7f8aa3') + cloud(280, 55, 1.5, '#7f8aa3');
const rainL = (n = 26, seed = 4) => Array.from({ length: n }, (_, i) => { const x = Math.round(rnd(i + seed) * 400), y = Math.round(rnd(i + seed + 40) * 260); return path(`M${x} ${y} l-4 12`, 'none', 2.5, 'stroke="#6fb4e8"'); }).join('');
const MF = '#7cc36a';

export const pics = [
  svg(day() + ground(165, 'url(#gGrass)', 4) + pond(170) + lily(90, 230, 1.1) + lily(310, 250, 1) + tad(190, 245, 2.2) + frog(300, 210, 1.8) + reeds(30, 200) + heart(230, 205, 0.9)),
  // 1 pond, with mama frog
  svg(day() + ground(165, 'url(#gGrass)', 4) + pond(170) + lily(120, 215, 1.2) + frog(125, 205, 1.9) + tad(260, 235, 2.0) + tad(320, 260, 1.3, 'happy', true) + reeds(30, 200) + reeds(360, 190)),
  // 2 rain, swept out
  svg(grey() + ground(165, '#6aa85a', 4) + pond(172) + rainL(30, 2) + tad(300, 160, 1.6, 'sad') + path('M240 190 q40 -40 60 -30', 'none', 3, 'stroke="#fff" stroke-dasharray="6 6"') + reeds(50, 195)),
  // 3 puddle, big road
  svg(day() + ground(175, 'url(#gGrass)', 4) + road(205) + puddleW(200, 262, 80) + tad(200, 258, 1.8, 'sad') + path('M130 80 q10 -10 20 0 M260 70 q10 -10 20 0', 'none', 2.5, 'stroke="#5f6b8a"')),
  // 4 bird asks
  svg(day() + ground(175, 'url(#gGrass)', 4) + road(205) + puddleW(150, 265, 70) + tad(150, 260, 1.7, 'sad') + bird(280, 235, 3.0, '#4f8fd6', true) + heart(230, 150, 0.8, '#9fdcff')),
  // 5 bird flies high, points
  svg(sky(...SKY.day) + cloud(60, 50) + cloud(330, 80) + hills(185) + ground(230, 'url(#gGrass)', 4) + bird(160, 80, 3.0, '#4f8fd6', false, true) + path('M210 110 q40 30 90 70', 'none', 3, 'stroke="#fff" stroke-dasharray="6 7"') + G(320, 200, 1, ell(0, 0, 36, 10, '#6cbf55') + ell(0, 22, 34, 8, '#86cdf2', 2)) + path('M40 270 q150 -20 330 -10', 'none', 8, 'stroke="#86cdf2"') + tad(80, 262, 1.4)),
  // 6 snail
  svg(day() + ground(190, 'url(#gGrass)', 4) + path('M-5 250 Q100 235 200 250 T405 250 L405 275 Q300 285 200 275 T-5 278Z', 'url(#gWat)') + tad(110, 258, 1.5) + snail(280, 235, 1.8, true) + path('M240 160 q-10 -8 -20 0 M255 148 q-10 -8 -20 0', 'none', 2.5, 'stroke="#5f6b8a"') + tufts(200, 220, 6, 3)),
  // 7 listening for guagua
  svg(day() + ground(185, 'url(#gGrass)', 4) + path('M-5 245 Q100 232 200 245 T405 245 L405 280 L-5 280Z', 'url(#gWat)') + tad(130, 255, 2.0) + path('M200 110 q20 0 20 20 M214 90 q36 0 36 40 M232 70 q56 0 56 60', 'none', 3, 'stroke="#ffd23f"') + frog(350, 210, 0.8) + spark(60, 90, 1)),
  // 8 swimming hard, duck offers
  svg(day() + ground(180, 'url(#gGrass)', 4) + path('M-5 215 Q100 205 200 215 T405 215 L405 285 L-5 285Z', 'url(#gWat)') + duck(250, 235, 2.3, true) + tad(110, 255, 1.7) + path('M60 255 l-26 0 M64 268 l-30 0', 'none', 3, 'stroke="#fff"') + path('M178 130 q8 -12 22 -6', 'none', 3, 'stroke="#ffd23f"')),
  // 9 duck carries across bridge
  svg(day() + ground(180, 'url(#gGrass)', 4) + path('M-5 230 Q100 222 200 230 T405 230 L405 285 L-5 285Z', 'url(#gWat)') + path('M60 232 Q200 160 340 232', 'none', 14, 'stroke="#3a3f55"') + path('M60 232 Q200 160 340 232', 'none', 9, 'stroke="#c98d5a"') + duck(190, 188, 1.8) + tad(185, 168, 1.0) + frog(358, 178, 0.9) + lily(40, 262, 1)),
  // 10 reunion
  svg(day() + ground(165, 'url(#gGrass)', 4) + pond(170) + lily(150, 235, 1.4) + frog(150, 222, 2.3, { mood: 'laugh' }) + tad(238, 252, 2.0, 'happy', true) + heart(195, 150, 1.4) + heart(240, 120, 0.9) + heart(120, 130, 0.9) + reeds(30, 200) + reeds(365, 195)),
];
