// Pictures for zh-space-dream (太空梦): cover + 10 pages.
import { svg, rect, circ, ell, path, line, G, sky, SKY, stars, star, moon, cloud, heart, spark, sweat, win, yu, mama, rnd } from './all.js';

const spaceBg = (seed = 3) => rect(0, 0, 400, 300, '#141b45', 0) + stars(40, seed, 280);
const earth = (x, y, r = 30) => circ(x, y, r, '#4f8fd6') + path(`M${x - r * 0.6} ${y - r * 0.3} q${r * 0.4} -${r * 0.5} ${r * 0.8} -${r * 0.1} q${-r * 0.2} ${r * 0.5} ${-r * 0.5} ${r * 0.4}Z`, '#6cbf55', 2) + path(`M${x + r * 0.1} ${y + r * 0.3} q${r * 0.4} -${r * 0.1} ${r * 0.5} ${r * 0.3} q${-r * 0.3} ${r * 0.2} ${-r * 0.5} -${r * 0.3}Z`, '#6cbf55', 2) + path(`M${x - r * 0.5} ${y + r * 0.5} q${r * 0.5} ${r * 0.1} ${r} -${r * 0.2}`, 'none', 4, 'stroke="#fff" opacity=".8"');
const rocket = (x, y, s = 1, rot = 0) => G(x, y, s, path('M-20 -10 L-34 20 L-20 12Z M20 -10 L34 20 L20 12Z', '#e8433a') + path('M-20 20 Q-20 -60 0 -90 Q20 -60 20 20Z', '#f4f6fa') + path('M-12 -58 Q0 -90 12 -58Z', '#e8433a', 2.5) + circ(0, -32, 9, '#9fdcff') + rect(-20, 4, 40, 8, '#e8433a', 2.5), false, rot);
const flame = (x, y, s = 1) => G(x, y, s, path('M-14 0 Q0 60 14 0Z', '#ff9f43') + path('M-7 0 Q0 34 7 0Z', '#ffe27a', 2));
const suit = (o = {}) => ({ top: '#f4f6fa', bottom: '#dfe4ee', shoes: '#9aa3b5', hat: 'helmet', hatC: '#dfe8f5', ...o });
const alien = (x, y, s = 1, mood = 'happy') => G(x, y, s, ell(0, 0, 18, 4, '#000', 0, 'opacity=".2"') + ell(0, -22, 18, 22, '#b99aee') + circ(0, -48, 22, '#b99aee') + circ(-9, -50, 6, '#fff', 2.5) + circ(9, -50, 6, '#fff', 2.5) + circ(0, -58, 5.5, '#fff', 2.5) + circ(-9, -50, 2.4, '#3a3f55', 0) + circ(9, -50, 2.4, '#3a3f55', 0) + circ(0, -58, 2.2, '#3a3f55', 0) + (mood === 'scared' ? path('M-6 -38 q3 -4 6 0 q3 4 6 0', 'none', 2.2) : path('M-8 -38 Q0 -30 8 -38', 'none', 2.4)) + path('M-6 -70 L-8 -82 M6 -70 L8 -82', 'none', 3) + circ(-8, -83, 3, '#ffd84d', 2) + circ(8, -83, 3, '#ffd84d', 2) + path('M-16 -26 Q-30 -22 -26 -8 M16 -26 Q30 -22 26 -8', 'none', 5, 'stroke="#b99aee"') + path('M-16 -26 Q-30 -22 -26 -8 M16 -26 Q30 -22 26 -8', 'none', 2.5, 'stroke="#b99aee"'));
const cookie = (x, y, s = 1) => G(x, y, s, star(0, 0, 13, '#f2b84b') + circ(0, 0, 2, '#a8703f', 0));
const moonGround = () => rect(0, 215, 400, 85, '#b9bfcc', 0) + path('M0 215 Q100 200 200 215 T400 210 L400 300 L0 300Z', '#c9cfdb') + ell(70, 255, 40, 9, '#a2a9b8', 2.5) + ell(320, 270, 50, 10, '#a2a9b8', 2.5) + ell(210, 240, 22, 5, '#a2a9b8', 2);
const rock = (x, y, s = 1) => G(x, y, s, path('M-34 0 Q-38 -30 -10 -36 Q22 -42 34 -10 L38 0Z', '#9aa3b5'));
const glow = (x, y) => circ(x, y, 22, '#fff3a0', 0, 'opacity=".4"') + path(`M${x} ${y - 9} l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1Z`, '#ffe27a', 2);
const bed = (c = '#4f8fd6') => rect(40, 190, 320, 110, c, 3, 6) + rect(40, 180, 100, 40, '#fff', 3, 14);

export const pics = [
  svg(spaceBg(2) + moonGround() + earth(320, 70, 28) + rocket(110, 250, 1.1, -6) + yu(250, 292, 1.2, suit({ mood: 'laugh', arms: 'up' })) + alien(330, 280, 0.9) + spark(60, 60, 1.2)),
  // 1 night, window, bedtime
  svg(rect(0, 0, 400, 205, '#27316b', 0) + rect(0, 205, 400, 95, '#6a5acd', 0, 0, 'opacity=".5"') + line(0, 205, 400, 205, undefined, 3) + stars(14, 3, 90) + rect(240, 40, 120, 100, '#1d2a5a', 3, 3) + stars(10, 8, 60).replace(/<path/g, '<path transform="translate(240 40) scale(.3)"') + moon(300, 80, 14) + rect(30, 150, 160, 100, '#4f8fd6', 3, 6) + rect(30, 142, 50, 30, '#fff', 3, 12) + yu(120, 192, 0.8, { mood: 'sleep', arms: 'down' }) + rect(30, 188, 160, 62, '#4f8fd6', 3, 6) + mama(300, 296, 1.15, { mood: 'happy', arms: 'wave' })),
  // 2 in a spacesuit in front of the rocket
  svg(sky('#9fd3f7', '#e6f4ff') + cloud(70, 55, 1) + cloud(330, 40, 0.8) + rect(0, 235, 400, 65, '#9aa3b5', 0) + line(0, 235, 400, 235, undefined, 3) + rocket(270, 250, 1.8) + rect(238, 150, 8, 100, '#c9ced8', 2.5) + yu(110, 296, 1.5, suit({ mood: 'happy', arms: 'up' })) + star(60, 90, 8) + spark(180, 120, 1.2)),
  // 3 launch
  svg(sky('#5aa8ef', '#cfe9ff') + cloud(70, 90, 1.1) + cloud(330, 150, 1.2) + rocket(200, 160, 1.9, 0) + flame(200, 188, 2.4) + circ(120, 265, 36, '#fff', 0, 'opacity=".85"') + circ(290, 270, 40, '#fff', 0, 'opacity=".85"') + circ(200, 280, 34, '#fff', 0, 'opacity=".9"') + rect(0, 282, 400, 18, '#9aa3b5', 0)),
  // 4 weightless in the cabin
  svg(rect(0, 0, 400, 300, '#cfd6e6', 0) + rect(40, 30, 140, 110, '#141b45', 4, 12) + stars(14, 6, 100).replace(/<path/g, '<path transform="translate(40 30) scale(.35)"') + circ(310, 70, 38, '#141b45', 4) + earth(310, 70, 28) + G(205, 180, 1, yu(0, 0, 1.4, suit({ mood: 'laugh', arms: 'up', hat: null })), false, 25) + G(90, 230, 1, rect(-14, -3, 28, 6, '#c9ced8', 2.5, 3) + circ(14, 0, 8, '#c9ced8', 2.5), false, -30) + rect(300, 190, 40, 6, '#ffd23f', 2.5, 3) + spark(150, 190, 1.2) + spark(280, 150, 1)),
  // 5 first step on the moon
  svg(spaceBg(9) + earth(320, 60, 26) + moonGround() + rocket(95, 250, 1.1, 4) + ell(190, 262, 18, 5, '#8a92a5', 2.5) + ell(150, 270, 18, 5, '#8a92a5', 2.5) + yu(240, 270, 1.5, suit({ mood: 'wow', arms: 'up', legs: 'walk' })) + spark(300, 150, 1.2)),
  // 6 the little purple alien appears
  svg(spaceBg(4) + earth(60, 55, 24) + moonGround() + rock(300, 262, 1.6) + alien(315, 240, 1.2, 'scared') + yu(100, 292, 1.5, suit({ mood: 'wow', arms: 'wave' })) + sweat(340, 140, 1) + sweat(285, 150, 0.8)),
  // 7 they wave to each other
  svg(spaceBg(5) + moonGround() + yu(120, 292, 1.5, suit({ mood: 'laugh', arms: 'wave' })) + alien(290, 285, 1.4, 'happy') + note2(200, 110) + heart(205, 150, 1.2) + spark(60, 110, 1.1)),
  // 8 sharing the cookie, getting a moonstone
  svg(spaceBg(7) + moonGround() + yu(105, 292, 1.5, suit({ mood: 'laugh', arms: 'reach' })) + cookie(185, 232, 1.2) + cookie(205, 252, 1.0) + alien(295, 285, 1.4, 'happy') + glow(250, 200) + heart(200, 80, 1.3)),
  // 9 earth from the window
  svg(rect(0, 0, 400, 300, '#cfd6e6', 0) + circ(200, 140, 100, '#141b45', 5) + stars(24, 4, 280).replace(/<path/g, '<path transform="translate(100 40) scale(.5)"') + earth(200, 140, 70) + yu(80, 296, 1.5, suit({ mood: 'wow', arms: 'point', hat: null })) + heart(330, 90, 1.2) + spark(320, 200, 1)),
  // 10 waking up, morning
  svg(rect(0, 0, 400, 205, '#fbe7c6', 0) + rect(0, 205, 400, 95, '#d9a877', 0) + line(0, 205, 400, 205, undefined, 3) + rect(250, 40, 110, 100, '#9fdcff', 3, 3) + line(305, 40, 305, 140, undefined, 3) + path('M250 40 L240 150 M360 40 L370 150', 'none', 7, 'stroke="#ffd7dc"') + rect(30, 160, 190, 100, '#4f8fd6', 3, 6) + rect(30, 150, 56, 34, '#fff', 3, 12) + yu(130, 198, 0.9, { mood: 'wow', arms: 'up' }) + rect(30, 192, 190, 68, '#4f8fd6', 3, 6) + glow(60, 190) + mama(310, 296, 1.15, { mood: 'laugh', arms: 'wave' }) + spark(180, 90, 1.3)),
];
function note2(x, y) { return G(x, y, 1, path('M-28 -16 q0 -14 14 -14 h28 q14 0 14 14 q0 12 -12 14 l-6 12 l-2 -12 h-22 q-14 0 -14 -14Z', '#fff', 2.5) + circ(-14, -16, 3, '#6a5acd', 0) + circ(0, -16, 3, '#6a5acd', 0) + circ(14, -16, 3, '#6a5acd', 0)); }
