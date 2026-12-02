// Pictures for zh-lost-puppy (迷路的小狗): cover + 11 pages.
import { svg, rect, circ, ell, path, line, G, sky, SKY, cloud, sun, hills, tree, ground, tufts, flowers, ball, heart, spark, sweat, bubble, yu, didi, mama, baba, nainai, friend, friend2, dog, tuft } from './all.js';

const MUD = '#b98a5e', WHITE = '#ffffff';
const park = (s = SKY.day) => sky(...s) + cloud(80, 45, 1) + cloud(320, 60, 0.8) + hills(165, '#a9dc8a', '#86c76c') + tree(50, 170, 0.8) + tree(350, 168, 0.9) + ground(200, 'url(#gGrass)', 6) + tufts(215, 295, 10, 5);
const dusk = () => sky(...SKY.dusk) + sun(320, 150, 20) + hills(175, '#8fc27a', '#6fae62') + tree(50, 175, 0.8) + tree(355, 172, 0.9) + ground(205, '#7db862', 6) + tufts(220, 295, 8, 6);
const bush = (x, y, s = 1) => G(x, y, s, circ(-26, -18, 22, '#4f9a48') + circ(4, -26, 28, '#5fae56') + circ(32, -16, 20, '#4f9a48') + tuft(-30, 0, 1.2, '#3f8a3a') + tuft(30, 0, 1.2, '#3f8a3a'));
const collar = (x, y) => G(x, y, 1, rect(-8, -4, 16, 6, '#e8433a', 2, 2));
const poster = (x, y, s = 1, r = 0) => G(x, y, s, rect(-22, -30, 44, 58, '#fff', 2.5, 2) + ell(0, -8, 12, 10, '#e8c48f', 2) + circ(8, -16, 6, '#e8c48f', 2) + line(-14, 12, 14, 12, '#888', 2) + line(-14, 19, 8, 19, '#888', 2), false, r);
const paper = (x, y) => rect(x - 40, y - 8, 80, 50, '#fff', 3, 2) + ell(x - 4, y + 14, 14, 9, '#e8c48f', 2) + circ(x + 8, y + 6, 7, '#e8c48f', 2) + path(`M${x - 28} ${y + 34} h40`, 'none', 2, 'stroke="#aaa"');
const phone = (x, y, s = 1) => G(x, y, s, rect(-8, -14, 16, 28, '#3a3f55', 2.5, 3) + rect(-6, -10, 12, 18, '#9fdcff', 0));

export const pics = [
  svg(park() + yu(120, 292, 1.3, { mood: 'laugh', arms: 'up' }) + didi(290, 292, 1.3, { mood: 'laugh', arms: 'up' }) + dog(205, 286, 1.5, { c: WHITE, mood: 'laugh' }) + heart(205, 120, 1.2) + spark(70, 120, 1.1)),
  // 1 playing ball in the park, brother finds something
  svg(park() + friend(60, 195, 0.55, { mood: 'happy', legs: 'walk' }) + friend2(335, 198, 0.55, { mood: 'happy', legs: 'walk' }) + yu(110, 292, 1.25, { mood: 'laugh', arms: 'up' }) + ball(160, 270, 12) + bush(300, 262, 1.2) + didi(250, 292, 1.3, { mood: 'wow', arms: 'point' }) + spark(300, 150, 1.2)),
  // 2 puppy hiding in the bush
  svg(park() + bush(230, 285, 2.3) + dog(215, 280, 1.3, { c: MUD, mood: 'sad' }) + bush(300, 290, 1.5) + didi(70, 292, 1.45, { mood: 'wow', arms: 'point' }) + yu(145, 292, 1.35, { mood: 'wow', arms: 'hold' }) + sweat(255, 160, 1.2)),
  // 3 yu comes close, puppy licks her hand
  svg(park() + yu(120, 292, 1.6, { mood: 'happy', arms: 'reach' }) + dog(260, 288, 1.9, { c: MUD, mood: 'laugh' }) + collar(268, 238) + heart(200, 130, 1.3) + spark(330, 130, 1)),
  // 4 feeding bread
  svg(park() + yu(110, 292, 1.55, { mood: 'happy', arms: 'reach' }) + ell(190, 258, 10, 6, '#f2cf6b', 2.5) + dog(270, 288, 1.8, { c: MUD, mood: 'laugh' }) + collar(278, 242) + didi(60, 292, 1.2, { mood: 'worried', arms: 'hold' }) + heart(240, 120, 1)),
  // 5 asking people
  svg(park() + rect(285, 215, 70, 40, '#ffd23f', 3, 4) + rect(275, 207, 90, 10, '#e8433a', 3, 3) + circ(295, 258, 8, '#9aa3b5') + circ(345, 258, 8, '#9aa3b5') + baba(320, 215, 0.8, { mood: 'calm', arms: 'point', top: '#4f8fd6' }) + yu(110, 292, 1.35, { mood: 'worried', arms: 'hold' }) + dog(195, 288, 1.3, { c: MUD, mood: 'sad' }) + didi(250, 292, 1.1, { mood: 'worried', arms: 'down' }) + sweat(140, 150, 1.1)),
  // 6 dusk, dad arrives
  svg(dusk() + yu(95, 292, 1.35, { mood: 'worried', arms: 'hold' }) + dog(190, 288, 1.3, { c: MUD, mood: 'sad' }) + baba(285, 292, 1.2, { mood: 'happy', arms: 'wave' }) + didi(345, 292, 1.1, { mood: 'calm', arms: 'down' }) + sweat(130, 150, 1.1)),
  // 7 washed, white puppy; making the poster
  svg(rect(0, 0, 400, 215, '#fbe7c6', 0) + rect(0, 215, 400, 85, '#d9a877', 0) + line(0, 215, 400, 215, undefined, 3) + rect(30, 150, 340, 14, '#c98d5a', 3, 3) + paper(200, 110) + yu(120, 150, 0.0001, {}) + yu(100, 292, 1.25, { mood: 'happy', arms: 'reach' }) + didi(300, 292, 1.35, { mood: 'laugh', arms: 'point' }) + dog(205, 296, 1.1, { c: WHITE, mood: 'laugh' }) + heart(205, 60, 1.2)),
  // 8 posting the posters on a tree
  svg(park() + tree(250, 255, 2.0) + poster(248, 150, 1.2) + poster(222, 175, 0.9, -8) + yu(120, 292, 1.35, { mood: 'happy', arms: 'point' }) + dog(70, 288, 1.0, { c: WHITE, mood: 'happy' }) + didi(335, 292, 1.35, { mood: 'laugh', arms: 'up' }) + spark(300, 100, 1.2)),
  // 9 phone rings
  svg(rect(0, 0, 400, 215, '#fbe7c6', 0) + rect(0, 215, 400, 85, '#d9a877', 0) + line(0, 215, 400, 215, undefined, 3) + rect(250, 40, 110, 80, '#9fdcff', 3, 3) + baba(130, 296, 1.5, { mood: 'wow', arms: [[-30, -140], [18, -100]] }) + phone(138, 150, 1.2) + yu(260, 296, 1.15, { mood: 'wow', arms: 'up' }) + dog(340, 292, 1.0, { c: WHITE, mood: 'happy' }) + spark(60, 90, 1.2) + spark(210, 60, 1)),
  // 10 reunion
  svg(dusk() + nainai(100, 292, 1.35, { mood: 'laugh', arms: 'reach' }) + dog(215, 286, 1.7, { c: WHITE, mood: 'laugh' }) + yu(310, 292, 1.2, { mood: 'laugh', arms: 'up' }) + didi(365, 292, 0.95, { mood: 'laugh', arms: 'up' }) + heart(150, 80, 1.4) + heart(230, 90, 1) + spark(60, 130, 1.2)),
  // 11 cookies and farewell
  svg(dusk() + nainai(110, 292, 1.35, { mood: 'laugh', arms: 'hold' }) + dog(150, 262, 0.9, { c: WHITE, mood: 'happy', flip: true }) + yu(245, 292, 1.3, { mood: 'happy', arms: 'wave' }) + didi(320, 292, 1.1, { mood: 'happy', arms: 'wave' }) + rect(205, 225, 24, 18, '#e8b06a', 2.5, 3) + heart(190, 90, 1.5)),
];
