// Pictures for zh-learn-swim (小雨学游泳): cover + 10 pages.
import { svg, rect, circ, ell, path, line, G, sky, SKY, cloud, sun, tufts, heart, spark, sweat, motion, bubble, yu, didi, baba, friend, friend2 } from './all.js';

const BLU = '#4c97cf';
// pool scene: sky, building, deck, water (lane rope + tiles). Characters are drawn after, then wl() puts water in front of their lower bodies.
const pool = () => sky(...SKY.day) + cloud(80, 40, 1) + cloud(310, 55, 0.8) + sun(350, 40, 18) + rect(0, 70, 400, 60, '#f4d9a8', 0) + rect(20, 85, 40, 34, '#bfe6ff', 2.5) + rect(100, 85, 40, 34, '#bfe6ff', 2.5) + rect(260, 85, 40, 34, '#bfe6ff', 2.5)
  + rect(0, 128, 400, 52, '#f1e6cf', 0) + line(0, 128, 400, 128, undefined, 3) + rect(0, 180, 400, 120, 'url(#gWat)', 0) + line(0, 180, 400, 180, undefined, 3)
  + path('M0 205 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0', 'none', 2, 'stroke="#fff" opacity=".6"');
const wl = (y = 235) => rect(0, y, 400, 300 - y, BLU, 0, 0, 'opacity=".55"') + path(`M0 ${y} q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`, 'none', 2.5, 'stroke="#fff" opacity=".8"');
const goggles = (x, y) => G(x, y, 1, rect(-14, -5, 12, 10, '#7fd3ff', 2.5, 4) + rect(2, -5, 12, 10, '#7fd3ff', 2.5, 4) + line(-2, 0, 2, 0, undefined, 2.5));
const board = (x, y, s = 1, rot = 0) => G(x, y, s, rect(-30, -6, 60, 12, '#ffd23f', 3, 5), false, rot);
const duckRing = (x, y, s = 1) => G(x, y, s, ell(0, 0, 34, 12, '#ffd23f') + ell(0, 0, 18, 6, BLU, 2.5, 'opacity=".5"') + circ(36, -10, 9, '#ffd23f') + path('M44 -10 l8 2 l-8 3Z', '#f28c28', 2) + circ(38, -12, 1.6, '#3a3f55', 0));
const bubbles = (x, y) => circ(x, y, 5, '#fff', 2, 'opacity=".8"') + circ(x + 12, y - 14, 3.5, '#fff', 2, 'opacity=".8"') + circ(x - 6, y - 24, 4, '#fff', 2, 'opacity=".8"');
const splash = (x, y, s = 1) => G(x, y, s, path('M-18 0 q-6 -16 -2 -24 M-6 -2 q-2 -22 2 -30 M8 -2 q4 -20 0 -28 M20 0 q8 -14 4 -22', 'none', 4, 'stroke="#fff"') + circ(-24, -28, 3, '#fff', 0) + circ(24, -30, 3, '#fff', 0));
const ladder = () => path('M350 150 L350 215 M368 150 L368 215', 'none', 5, 'stroke="#c9ced8"') + path('M350 165 h18 M350 185 h18', 'none', 4, 'stroke="#c9ced8"');
const towel = (x, y, s = 1) => G(x, y, s, path('M-30 -6 Q-34 -50 0 -52 Q34 -50 30 -6Z', '#ff9f43') + path('M-30 -26 h60 M-30 -14 h60', 'none', 3, 'stroke="#fff" opacity=".8"'));

export const pics = [
  svg(pool() + yu(130, 300, 1.4, { mood: 'happy', arms: 'up' }) + goggles(130, 217) + board(290, 262, 1.4, -12) + spark(60, 150, 1.2) + spark(340, 150, 1)),
  // 1 yu on the deck watching friends swim
  svg(pool() + friend(260, 290, 0.9, { mood: 'laugh', arms: 'up' }) + friend2(340, 290, 0.9, { mood: 'laugh', arms: 'up' }) + wl(236) + yu(90, 190, 1.3, { mood: 'sad', arms: 'down' }) + splash(300, 238, 1) + sweat(130, 90, 1)),
  // 2 swimsuit and goggles at the pool with dad
  svg(pool() + baba(250, 190, 1.0, { mood: 'laugh', arms: 'wave', top: '#3fa07a' }) + yu(130, 200, 1.35, { mood: 'worried', arms: 'hold', top: '#e8433a', bottom: '#e8433a' }) + goggles(130, 124) + heart(200, 80, 1)),
  // 3 feet in the water
  svg(pool() + yu(120, 192, 1.35, { mood: 'wow', arms: 'down' }) + baba(260, 290, 1.0, { mood: 'laugh', arms: 'point' }) + wl(236) + ell(112, 236, 22, 6, '#fff', 0, 'opacity=".6"')),
  // 4 blowing bubbles
  svg(pool() + baba(110, 300, 1.2, { mood: 'laugh', arms: [[-34, -50], [34, -50]] }) + yu(250, 300, 1.35, { mood: 'laugh', arms: [[-34, -50], [34, -50]] }) + wl(228) + bubbles(240, 222) + bubbles(270, 210) + spark(330, 130, 1)),
  // 5 board, kicking, swallowing water
  svg(pool() + yu(190, 300, 1.35, { mood: 'worried', arms: 'hold' }) + board(190, 232, 1.5) + wl(236) + splash(130, 246, 1) + splash(255, 250, 1.2) + sweat(240, 160, 1.1)),
  // 6 sad on the edge, dad comforts
  svg(pool() + yu(110, 192, 1.35, { mood: 'sad', arms: 'down' }) + baba(260, 192, 1.1, { mood: 'calm', arms: 'reach', top: '#3fa07a' }) + wl(246) + heart(190, 90, 1.1)),
  // 7 little brother with duck ring, yu laughs
  svg(pool() + yu(100, 192, 1.3, { mood: 'laugh', arms: 'down' }) + didi(285, 300, 1.4, { mood: 'laugh', arms: 'up' }) + wl(236) + duckRing(285, 244, 1.2) + splash(215, 240, 1) + splash(350, 242, 1)),
  // 8 floating on her back, dad's hand under her belly
  svg(pool() + baba(95, 300, 1.2, { mood: 'laugh', arms: 'point' }) + G(265, 258, 1, yu(0, 0, 1.15, { mood: 'laugh', arms: 'down' }), false, -88) + wl(244) + spark(320, 150, 1.3) + spark(200, 130, 1)),
  // 9 swimming, friends cheering on the edge
  svg(pool() + friend(60, 192, 1.0, { mood: 'laugh', arms: 'up' }) + friend2(140, 192, 1.0, { mood: 'laugh', arms: 'up' }) + didi(335, 192, 1.0, { mood: 'wow', arms: 'up' }) + G(240, 258, 1, yu(0, 0, 1.0, { mood: 'laugh', arms: 'up' }), false, -78) + wl(250) + motion(160, 238, 1.4, false) + spark(250, 130, 1.3) + heart(300, 120, 1)),
  // 10 towel, dusk, dad and yu
  svg(sky(...SKY.warm) + cloud(90, 50, 1) + sun(330, 60, 22) + rect(0, 190, 400, 110, '#f1e6cf', 0) + line(0, 190, 400, 190, undefined, 3) + tufts(260, 300, 6, 3) + baba(110, 298, 1.3, { mood: 'laugh', arms: 'point', top: '#3fa07a' }) + yu(250, 298, 1.35, { mood: 'laugh', arms: 'up', top: '#e8433a', bottom: '#e8433a' }) + towel(250, 232, 1.2) + heart(180, 70, 1.3) + spark(60, 120, 1.1)),
];
