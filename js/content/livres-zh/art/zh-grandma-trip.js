// Pictures for zh-grandma-trip (去奶奶家): cover + 10 pages.
import { svg, yu, didi, mama, baba, nainai, rect, circ, ell, path, line, G, sky, SKY, cloud, sun, hills, ground, tufts, flowers, tree, river, house, room, win, heart, spark, star, stars, moon, bird, suitcase, cow, rnd, O } from './all.js';

const trainSide = (x, y, s = 1, c = '#3f8f6a', n = 3) => G(x, y, s, Array.from({ length: n }, (_, i) => G(i * 112, 0, 1, rect(-52, -52, 104, 48, c, 3, 8) + rect(-52, -30, 104, 5, '#ffd23f', 0) + [-34, -8, 18].map((dx) => rect(dx, -46, 20, 14, '#cfeaff', 2.5, 3)).join('') + circ(-30, 0, 7, '#5a6070', 2.5) + circ(30, 0, 7, '#5a6070', 2.5))).join('') + line(-60, 4, 60 + (n - 1) * 112, 4, '#5a6070', 3));
const track = (y) => rect(0, y, 400, 12, '#8a7a6a', 0) + line(0, y, 400, y, O, 3) + Array.from({ length: 22 }, (_, i) => rect(i * 19, y + 12, 8, 10, '#6b4a32', 0)).join('');
const station = () => sky(...SKY.warm) + cloud(70, 40) + rect(0, 200, 400, 100, '#cfc6b4', 0) + line(0, 200, 400, 200) + rect(20, 70, 360, 16, '#b5653a', 3, 3) + [60, 340].map((x) => rect(x - 5, 86, 10, 114, '#8a5a36', 2.5)).join('') + circ(200, 50, 20, '#fff', 3) + path('M200 50 L200 38 M200 50 L210 54', 'none', 3);
const fieldWin = (x, y, w, h, off = 0) => `<g>` + rect(x, y, w, h, '#a5dcf7', 2.5) + hills(y + h * 0.7, '#a9dc8a', '#86c76c').replace(/<path d="M-5/g, '<path d="M-5') + `</g>`;
const trainWin = (shift = 0) => rect(0, 0, 400, 300, '#6b8fa8', 0) + rect(40, 30, 320, 170, '#fff', 3.5, 8) + rect(50, 40, 300, 150, '#a5dcf7', 2.5, 4) + cloud(100 + shift, 80, 0.8) + cloud(280 - shift, 100, 0.7) + path('M50 160 Q130 120 200 150 T350 140 L350 190 L50 190Z', '#8fd36f', 0) + path('M50 175 Q130 150 200 170 T350 165 L350 190 L50 190Z', '#6db552', 0);
const seatRoom = () => rect(0, 0, 400, 300, '#cdd9e6', 0) + rect(0, 205, 400, 95, '#7a8aa5', 0) + line(0, 205, 400, 205);
const yard = () => sky(...SKY.warm) + cloud(70, 45) + hills(170, '#b5d98a', '#9cc470') + ground(200, 'url(#gGrass)', 5) + tufts(210, 290, 8, 4);
const jujube = (x, y, s = 1) => tree(x, y, s, '#6cbf55', circ(-20, -62, 4, '#c8553d', 1.5) + circ(18, -78, 4, '#c8553d', 1.5) + circ(2, -100, 4, '#c8553d', 1.5));
const chick = (x, y, s = 1, flip = false) => G(x, y, s, ell(0, -8, 9, 8, '#ffe066') + circ(7, -15, 5.5, '#ffe066') + path('M12 -15 L17 -14 L12 -12Z', '#f28c28', 1.5) + circ(9, -16, 1.2, O, 0) + path('M-2 0 v4 M3 0 v4', 'none', 2, 'stroke="#f28c28"'), flip);
const nightSky = () => sky('#1d2a5a', '#3d4f8c') + stars(24, 5, 160) + moon(320, 50, 16);

export const pics = [
  svg(sky(...SKY.day) + cloud(80, 40) + sun(340, 45, 18) + hills(185) + track(238) + trainSide(70, 238, 1.1, '#3f8f6a', 3) + yu(200, 298, 1.1, { mood: 'laugh', arms: 'wave' }) + heart(260, 190, 0.9) + bird(300, 90, 1.4, '#ffb347', false, true)),
  // 1 get up early, suitcase
  svg(room('#fbe7c6', '#d9a877', 220) + win(260, 40, 100, 90, 'night') + mama(100, 292, 0.95, { mood: 'happy', arms: 'wave' }) + yu(215, 292, 1.2, { mood: 'sleep', arms: 'hold' }) + suitcase(320, 292, 1.2, '#e8433a') + star(280, 70, 4)),
  // 2 station
  svg(station() + track(236) + trainSide(40, 232, 1.0, '#3f8f6a', 3).replace('translate(40 232)', 'translate(60 232)') + baba(160, 292, 1.0, { mood: 'happy', arms: 'wave', legs: 'walk' }) + didi(215, 292, 1.1, { mood: 'wow', legs: 'walk', arms: 'reach' }) + mama(270, 292, 1.0, { mood: 'happy', legs: 'walk', arms: 'reach' }) + yu(330, 292, 1.2, { mood: 'happy', legs: 'walk', arms: 'hold' }) + suitcase(60, 292, 1.0, '#4f8fd6')),
  // 3 window, land moving
  svg(trainWin(0) + yu(130, 292, 1.5, { mood: 'wow', arms: 'point' }) + didi(260, 292, 1.5, { mood: 'think', arms: 'reach' }) + path('M64 150 l-20 0 M64 165 l-26 0 M336 135 l20 0', 'none', 3, 'stroke="#fff"') + path('M110 120 q10 -8 20 0', 'none', 2.5, 'stroke="#5f6b8a"')),
  // 4 snack and count animals
  svg(trainWin(30) + cow(120, 190, 0.5) + cow(150, 192, 0.4) + yu(100, 292, 1.5, { mood: 'laugh', arms: 'point' }) + mama(290, 292, 1.0, { mood: 'happy', arms: 'hold' }) + G(215, 285, 1, circ(0, 0, 14, '#e8433a', 2.5) + path('M0 -14 q4 -8 10 -6', 'none', 2.5, 'stroke="#4f9c43"')) + didi(215, 292, 1.1, { mood: 'laugh', arms: 'reach' })),
  // 5 sleepy
  svg(seatRoom() + win(120, 40, 160, 100, 'day') + mama(260, 292, 1.1, { mood: 'sleep', legs: 'sit', arms: 'hold' }) + didi(210, 270, 1.1, { mood: 'sleep', legs: 'sit', arms: 'down' }) + yu(110, 292, 1.3, { mood: 'calm', legs: 'sit', arms: 'down' }) + path('M175 120 h8 l-8 9 h8 M188 108 h6 l-6 7 h6', 'none', 2.5, 'stroke="#5f6b8a"')),
  // 6 arrive; nainai on platform
  svg(station() + track(236) + trainSide(-70, 232, 1.0, '#3f8f6a', 3) + nainai(325, 292, 1.2, { mood: 'laugh', arms: 'wave' }) + yu(120, 292, 1.3, { mood: 'wow', arms: 'point' }) + heart(300, 100, 1) + spark(70, 80, 1)),
  // 7 hug
  svg(station() + nainai(200, 292, 1.5, { mood: 'laugh', arms: 'reach' }) + yu(110, 292, 1.3, { mood: 'laugh', arms: 'reach', legs: 'run' }) + didi(300, 292, 1.2, { mood: 'laugh', arms: 'reach', legs: 'run' }) + heart(200, 60, 1.4) + heart(120, 90, 0.9) + heart(300, 100, 0.9)),
  // 8 village yard dinner
  svg(yard() + house(300, 215, 1.2, { wall: '#f4d9a8', roof: '#b5653a', lit: false }) + jujube(90, 230, 1.5) + chick(190, 262, 1.4) + chick(230, 272, 1.2, true) + chick(150, 280, 1.0) + nainai(215, 235, 0.9, { mood: 'laugh', arms: 'hold' }) + yu(330, 292, 0.9, { mood: 'wow' })),
  // 9 stars
  svg(nightSky() + ground(235, '#2f5a43', 4) + rect(0, 235, 400, 65, '#2f5a43', 0) + nainai(110, 295, 1.2, { mood: 'happy', arms: 'point' }) + yu(215, 295, 1.1, { mood: 'wow', arms: 'up' }) + didi(280, 295, 1.1, { mood: 'wow', arms: 'up' }) + circ(60, 70, 0, 'none')),
  // 10 bedtime
  svg(room('#2d3b73', '#6b5a7a', 215) + win(240, 40, 110, 90, 'night') + rect(40, 160, 170, 50, '#f4d9a8', 3, 8) + rect(40, 195, 170, 25, '#e8905c', 3, 4) + yu(100, 175, 0.9, { mood: 'calm', legs: 'sit' }) + nainai(210, 175, 0.8, { mood: 'happy', legs: 'sit' }) + heart(150, 80, 1) + moon(300, 85, 12)),
];
