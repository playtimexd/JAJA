// Pictures for zh-little-seed (小种子): cover + 10 pages.
import { svg, yu, mama, rect, circ, ell, path, line, G, sky, SKY, cloud, sun, hills, ground, tufts, flowers, room, win, heart, spark, table } from './all.js';

const pot = (x, y, s = 1, soil = true) => G(x, y, s, path('M-26 -40 L26 -40 L20 0 L-20 0Z', '#d9794a') + rect(-30, -50, 60, 14, '#e8905c', 3, 3) + (soil ? ell(0, -48, 25, 4, '#6b4a32', 0) : ''));
const seed = (x, y, s = 1) => G(x, y, s, ell(0, 0, 7, 5, '#5a4636', 2.5) + path('M-3 -1 q3 -2 6 0', 'none', 1.5, 'stroke="#c9a37a"'));
const sprout = (x, y, h = 20, s = 1) => G(x, y, s, path(`M0 0 L0 ${-h}`, 'none', 4, 'stroke="#4f9c43"') + path(`M0 ${-h} Q-16 ${-h - 4} -18 ${-h - 16} Q-4 ${-h - 14} 0 ${-h}Z`, '#7cc36a', 2.5) + path(`M0 ${-h * 0.8} Q14 ${-h * 0.8 - 4} 16 ${-h * 0.8 - 16} Q4 ${-h * 0.8 - 14} 0 ${-h * 0.8}Z`, '#8fd36f', 2.5));
const sunflower = (x, y, h = 120, s = 1) => G(x, y, s, path(`M0 0 L0 ${-h}`, 'none', 6, 'stroke="#3f8f4f"') + path(`M0 ${-h * 0.35} Q-30 ${-h * 0.4} -34 ${-h * 0.2} Q-14 ${-h * 0.2} 0 ${-h * 0.3}Z`, '#6cbf55', 2.5)
  + Array.from({ length: 12 }, (_, i) => { const a = i * 30; return `<g transform="translate(0 ${-h}) rotate(${a})">${ell(0, -24, 8, 14, '#ffd23f', 2.5)}</g>`; }).join('') + circ(0, -h, 15, '#8a5a36') + circ(-4, -h - 4, 4, '#a8703f', 0));
const can = (x, y, s = 1, rot = 0) => G(x, y, s, path('M-16 -26 L16 -26 L14 0 L-14 0Z', '#4f8fd6') + path('M16 -18 L34 -32 L36 -28 L18 -10', '#4f8fd6', 2.5) + path('M-16 -20 Q-30 -20 -26 -8 Q-22 -4 -14 -6', 'none', 3), false, rot);
const drops = (x, y, n = 5) => Array.from({ length: n }, (_, i) => path(`M${x + i * 11} ${y + (i % 2) * 10} q-3 6 0 9 q3 -3 0 -9Z`, '#9fdcff', 1.5)).join('');
const garden = (c = SKY.day) => sky(...c) + cloud(70, 45, 1) + cloud(320, 60, 0.8) + hills(190) + ground(215) + tufts(225, 290, 8, 4);

export const pics = [
  svg(garden() + sun(340, 50, 20) + pot(200, 250, 1.6) + sunflower(200, 205, 110, 1) + yu(95, 288, 1.3, { mood: 'laugh', arms: 'up' })),
  // 1 mama gives seed
  svg(room('#fbe7c6', '#d9a877', 220) + win(260, 40, 100, 90, 'day') + mama(110, 292, 0.95, { mood: 'happy', arms: 'reach' }) + yu(240, 286, 1.2, { mood: 'wow', arms: 'hold' }) + seed(180, 190, 2) + spark(180, 160, 0.9)),
  // 2 dig a hole
  svg(garden() + pot(250, 255, 1.5) + yu(120, 288, 1.3, { mood: 'happy', arms: [[10, -20], [30, -18]] }) + seed(318, 262, 1.2)),
  // 3 plant seed
  svg(garden() + pot(200, 258, 2) + seed(200, 213, 1.4) + yu(95, 290, 1.3, { mood: 'calm', arms: 'reach' }) + path('M300 150 h8 l-8 9 h8 M314 138 h6 l-6 7 h6', 'none', 2.5, 'stroke="#5f6b8a"')),
  // 4 water + sun
  svg(garden() + sun(335, 55, 22) + pot(190, 255, 1.5) + can(120, 190, 1.8, -25) + drops(150, 210, 4) + yu(55, 288, 1.3, { mood: 'happy', arms: 'reach' })),
  // 5 waiting
  svg(garden(SKY.warm) + pot(250, 258, 1.7) + yu(120, 288, 1.4, { mood: 'worried', arms: 'hips' }) + path('M160 105 q8 -14 24 -8 q8 12 -4 18', 'none', 3, 'stroke="#e8433a"') + circ(182, 128, 2, '#e8433a', 0)),
  // 6 rain
  svg(sky('#8a9bb8', '#c9d3e3') + cloud(90, 50, 1.3, '#7f8aa3') + cloud(280, 60, 1.3, '#7f8aa3') + Array.from({ length: 22 }, (_, i) => path(`M${20 + i * 17} ${100 + (i * 37) % 70} l-4 12`, 'none', 2.5, 'stroke="#6fb4e8"')).join('') + ground(225) + pot(200, 262, 1.7) + drops(150, 190, 6)),
  // 7 sprout
  svg(garden() + sun(340, 50, 20) + pot(230, 258, 1.7) + sprout(230, 212, 22, 1.4) + yu(110, 290, 1.4, { mood: 'wow', arms: 'up' }) + spark(285, 150, 1) + spark(175, 160, 0.8)),
  // 8 grows taller
  svg(garden() + pot(230, 258, 1.7) + sprout(230, 212, 60, 1.8) + yu(110, 290, 1.4, { mood: 'laugh', arms: 'point' }) + heart(320, 100, 0.9)),
  // 9 flower and bee
  svg(garden() + sun(60, 50, 20) + pot(230, 262, 1.5) + sunflower(230, 220, 120, 1.15) + ell(330, 110, 9, 7, '#ffd23f', 2.5) + path('M325 106 v8 M331 105 v9', 'none', 2) + ell(326, 103, 6, 4, '#e9f5ff', 1.5) + path('M300 120 q10 -8 18 -2', 'none', 2, 'stroke="#ffffff" stroke-dasharray="3 4"') + yu(100, 290, 1.3, { mood: 'wow', arms: 'point' })),
  // 10 gift to mama
  svg(room('#fbe7c6', '#d9a877', 220) + win(40, 40, 90, 80, 'day') + pot(250, 290, 1.5) + sunflower(250, 240, 105, 1) + yu(150, 288, 1.3, { mood: 'laugh', arms: 'up' }) + mama(335, 292, 0.9, { mood: 'laugh', arms: 'wave' }) + heart(190, 60, 1.2) + heart(300, 70, 0.9)),
];
