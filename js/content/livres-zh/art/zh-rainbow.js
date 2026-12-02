// Pictures for zh-rainbow (彩虹): cover + 10 pages.
import { svg, yu, didi, rect, circ, ell, path, line, G, sky, SKY, cloud, sun, hills, ground, tufts, flowers, room, win, heart, spark, house, tree, rnd } from './all.js';

const RB = ['#e8433a', '#f28c28', '#ffd23f', '#6cbf55', '#3fc1b0', '#4f8fd6', '#9b6fc7'];
const rainbow = (cx, cy, r = 150, w = 11, op = 1) => RB.map((c, i) => path(`M${cx - r + i * w} ${cy} A${r - i * w} ${r - i * w} 0 0 1 ${cx + r - i * w} ${cy}`, 'none', w + 1, `stroke="${c}" opacity="${op}" stroke-linecap="butt"`)).join('');
const rain = (n = 24, seed = 3) => Array.from({ length: n }, (_, i) => { const x = Math.round(rnd(i + seed) * 400), y = Math.round(rnd(i + seed + 40) * 230); return path(`M${x} ${y} l-4 12`, 'none', 2.5, 'stroke="#6fb4e8"'); }).join('');
const grey = () => sky('#8a9bb8', '#c9d3e3') + cloud(80, 45, 1.4, '#7f8aa3') + cloud(260, 55, 1.5, '#7f8aa3') + cloud(360, 35, 1, '#8b95ab');
const out = () => sky(...SKY.day) + cloud(60, 40, 1) + hills(190) + ground(220) + tufts(230, 290, 8, 2);
const winView = (x, y, w, h) => rect(x, y, w, h, '#a9b8d2', 2.5) + rain(10, 5).replace(/M(\d+) (\d+)/g, (m, a, b) => `M${x + (+a % (w - 10)) + 4} ${y + (+b % (h - 14)) + 2}`);
const puddle = (x, y, w = 40) => ell(x, y, w, w * 0.2, '#86cdf2', 2) + path(`M${x - w * 0.4} ${y} q${w * 0.2} -4 ${w * 0.4} 0`, 'none', 1.5, 'stroke="#fff"');
const inRoom = () => room('#fbe7c6', '#d9a877', 220);

export const pics = [
  svg(out() + rainbow(200, 215, 170, 13) + cloud(40, 215, 0.9) + cloud(360, 215, 0.9) + yu(130, 292, 1.3, { mood: 'laugh', arms: 'up' }) + didi(260, 292, 1.3, { mood: 'laugh', arms: 'up' }) + sun(350, 40, 16)),
  // 1 rain, window
  svg(inRoom() + rect(90, 30, 220, 150, '#fff', 3, 4) + rect(98, 38, 204, 134, '#a9b8d2', 2.5) + rain(26, 7).replace(/M(\d+) (\d+)/g, (m, a, b) => `M${105 + (+a % 190)} ${40 + (+b % 120)}`) + line(200, 38, 200, 172, '#3a3f55', 3) + yu(150, 290, 1.25, { mood: 'calm', arms: 'hold' }) + didi(250, 290, 1.25, { mood: 'calm', arms: 'hold' })),
  // 2 want park
  svg(inRoom() + rect(240, 30, 130, 110, '#a9b8d2', 3) + rain(14, 9).replace(/M(\d+) (\d+)/g, (m, a, b) => `M${245 + (+a % 115)} ${34 + (+b % 95)}`) + didi(110, 290, 1.5, { mood: 'sad', arms: 'point' }) + yu(220, 292, 1.3, { mood: 'think', arms: 'hold' }) + tree(60, 140, 0.4)),
  // 3 pouting, wait
  svg(inRoom() + didi(130, 290, 1.5, { mood: 'sad', arms: 'hips' }) + yu(250, 290, 1.3, { mood: 'happy', arms: 'reach' }) + rect(300, 40, 70, 90, '#a9b8d2', 3) + heart(190, 120, 0.9, '#ff9fb2')),
  // 4 rain smaller, sun peeks
  svg(grey() + sun(210, 125, 20) + cloud(210, 130, 1.1, '#cfd6e6') + rain(8, 3) + ground(235) + puddle(100, 262, 40) + puddle(300, 270, 46) + house(60, 232, 0.7)),
  // 5 rainbow appears
  svg(out() + rainbow(200, 220, 175, 14) + cloud(35, 222, 1) + cloud(365, 222, 1) + yu(120, 292, 1.3, { mood: 'wow', arms: 'point' }) + didi(260, 292, 1.3, { mood: 'wow', arms: 'up' })),
  // 6 colours (red outside)
  svg(sky(...SKY.day) + rainbow(200, 245, 190, 20) + cloud(25, 247, 1.1) + cloud(375, 247, 1.1) + ground(262) + spark(60, 80, 1) + spark(340, 60, 1)),
  // 7 inner colours + counting
  svg(sky(...SKY.day) + rainbow(200, 235, 170, 14) + cloud(30, 237, 1) + cloud(370, 237, 1) + ground(250) + didi(150, 292, 1.3, { mood: 'happy', arms: 'point' }) + yu(260, 292, 1.3, { mood: 'laugh', arms: 'wave' }) + circ(120, 130, 0, 'none') + RB.map((c, i) => circ(40 + i * 21, 50, 8, c)).join('')),
  // 8 end of rainbow? sweets
  svg(out() + rainbow(200, 220, 175, 14) + cloud(35, 222, 1) + cloud(365, 222, 1) + yu(95, 292, 1.2, { mood: 'think', arms: 'reach' }) + didi(160, 292, 1.2, { mood: 'wow', arms: 'point' }) + thoughtCandy()),
  // 9 yard, splash, rainbow fading
  svg(out() + rainbow(200, 220, 175, 14, 0.4) + cloud(35, 222, 1) + cloud(365, 222, 1) + puddle(220, 275, 60) + didi(220, 285, 1.4, { mood: 'laugh', arms: 'up', legs: 'run' }) + yu(110, 292, 1.3, { mood: 'laugh', arms: 'wave' }) + Array.from({ length: 7 }, (_, i) => circ(190 + i * 8, 252 - (i % 3) * 8, 2.5, '#86cdf2', 0)).join('')),
  // 10 drawing a rainbow
  svg(inRoom() + win(280, 40, 90, 80, 'day') + rect(80, 90, 200, 120, '#fff', 3, 3) + rainbow(180, 190, 80, 8) + yu(140, 292, 1.3, { mood: 'laugh', arms: 'hold' }) + didi(310, 292, 1.2, { mood: 'laugh', arms: 'point' }) + heart(340, 160, 0.8)),
];
function thoughtCandy() { return path('M250 110 q30 -30 60 0 q30 -10 40 20 q10 25 -30 30 q-40 10 -70 -10 q-20 -20 0 -40Z', '#fff', 2.5) + [0, 1, 2, 3].map((i) => circ(262 + i * 24, 125 + (i % 2) * 8, 8, RB[i], 2)).join('') + circ(240, 168, 3, '#fff', 2) + circ(232, 182, 5, '#fff', 2); }
