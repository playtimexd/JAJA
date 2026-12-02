// Pictures for zh-kitten-fishing (咪咪钓鱼): cover + 10 pages.
import { svg, rect, circ, ell, path, line, G, sky, SKY, cloud, sun, hills, ground, tufts, flowers, tree, river, stone, heart, spark, cat, dog, bird, table, rnd, O } from './all.js';

const duck = (x, y, s = 1, flip = false, mood = 'happy') => G(x, y, s, ell(0, -10, 16, 11, '#ffe066') + circ(14, -24, 9, '#ffe066') + path('M21 -25 L30 -22 L21 -19Z', '#f28c28', 2) + circ(16, -26, 1.8, O, 0) + path('M-14 -12 q-8 -6 -6 -14 q8 2 8 10Z', '#ffd23f', 2) + path('M-4 -14 q8 6 14 -2', 'none', 2, 'opacity=".5"') + (mood === 'mad' ? path('M11 -32 l9 4', 'none', 2.5) : ''), flip);
const rod = (x, y, tipX, tipY, hookX, hookY, s = 1) => path(`M${x} ${y} L${tipX} ${tipY}`, 'none', 4, 'stroke="#8a5a36"') + path(`M${tipX} ${tipY} L${hookX} ${hookY}`, 'none', 1.5, 'stroke="#fff"') + circ(hookX, hookY, 2.5, '#9aa3b5', 1.5);
const bucket = (x, y, s = 1, fish = false) => G(x, y, s, path('M-14 -26 L14 -26 L11 0 L-11 0Z', '#4f8fd6') + path('M-14 -26 Q0 -42 14 -26', 'none', 2.5) + ell(0, -26, 14, 3, '#2f5f9a', 2) + (fish ? path('M-8 -28 q8 -12 16 0 q-8 4 -16 0Z', '#e8433a', 2) : ''));
const boot = (x, y, s = 1, rot = 0) => G(x, y, s, path('M-10 -30 L8 -30 L8 -10 Q26 -8 26 4 L-10 4Z', '#8a5a36') + rect(-12, -34, 22, 6, '#6b4a32', 2, 2) + path('M-4 -2 q8 -4 16 0', 'none', 1.5, 'opacity=".5"') + path('M-14 4 q-6 8 0 14 q4 -6 2 -14Z', '#86cdf2', 1.5), false, rot);
const branch = (x, y, s = 1, rot = 0) => G(x, y, s, path('M-34 0 L34 -6 M10 -4 L26 -20 M-12 -2 L-24 -16', 'none', 6, 'stroke="#6b4a32"') + path('M-34 0 L34 -6 M10 -4 L26 -20 M-12 -2 L-24 -16', 'none', 3, 'stroke="#9a6a42"'), false, rot);
const fish = (x, y, s = 1, c = '#e8433a', flip = false) => G(x, y, s, path('M-22 0 Q-6 -16 14 -4 L28 -14 L26 0 L28 14 L14 4 Q-6 16 -22 0Z', c) + circ(-12, -2, 2.4, O, 0) + path('M-2 -8 q4 8 0 16', 'none', 2, 'opacity=".4"') + circ(-8, 8, 2, '#fff', 0, 'opacity=".6"'), flip);
const bank = () => sky(...SKY.day) + cloud(60, 40) + cloud(320, 55, 0.9) + hills(150) + ground(180) + tufts(186, 205, 6, 3) + river(205, 265) + ground(270, 'url(#gGrass)', 4);
const rock = (x, y) => stone(x, y, 26, '#9aa3b5');
const kit = (x, y, s = 1, o = {}) => cat(x, y, s, { c: '#f2a65a', ...o });

export const pics = [
  svg(bank() + sun(345, 45, 16) + rock(90, 200) + kit(95, 170, 1.8) + rod(120, 150, 230, 80, 255, 215) + fish(270, 232, 1.2) + bucket(330, 205, 1.2, true) + spark(290, 190, 1)),
  // 1 arrives with rod and bucket
  svg(bank() + kit(140, 285, 2.0) + path('M170 220 L250 150', 'none', 5, 'stroke="#8a5a36"') + bucket(250, 285, 1.4) + flowers(275, 295, 5, 3) + heart(100, 120, 0.9)),
  // 2 something heavy
  svg(bank() + rock(120, 205) + kit(125, 178, 1.8, { mood: 'wow' }) + rod(150, 150, 250, 70, 300, 235) + path('M300 240 q-6 -10 0 -20 q6 10 0 20', '#fff', 2) + spark(300, 130, 1.2) + path('M262 215 q20 -10 40 0', 'none', 2, 'stroke="#fff"')),
  // 3 boot
  svg(bank() + rock(90, 205) + kit(95, 178, 1.7, { mood: 'sad' }) + rod(120, 150, 200, 90, 220, 140) + boot(222, 170, 1.7, 8) + path('M160 120 q8 -10 16 0', 'none', 3)),
  // 4 branch
  svg(bank() + rock(90, 205) + kit(95, 178, 1.7, { mood: 'sad' }) + rod(120, 150, 200, 90, 225, 135) + branch(245, 168, 1.4, 10) + path('M190 60 l8 6 M198 52 l8 6', 'none', 2.5, 'stroke="#5f6b8a"')),
  // 5 duck advises
  svg(bank() + rock(80, 205) + kit(85, 178, 1.7, { mood: 'wow' }) + duck(255, 250, 2.0, true, 'mad') + path('M140 130 q10 -10 20 0 M150 110 q10 -10 20 0', 'none', 2.5, 'stroke="#5f6b8a"') + fish(330, 245, 0.7, '#7fb6e6') + fish(100, 255, 0.6, '#f2a65a')),
  // 6 quiet sitting
  svg(sky('#a5dcf7', '#eaf6ff') + cloud(90, 55, 1.2) + cloud(300, 70, 1.4) + hills(165) + ground(190) + river(210, 268) + rock(150, 212) + kit(155, 184, 1.8, { mood: 'happy' }) + rod(180, 160, 270, 100, 300, 240) + bird(330, 100, 1.6, '#ffb347', false, true) + tree(60, 195, 0.9)),
  // 7 nibble
  svg(bank() + rock(120, 205) + kit(125, 178, 1.9, { mood: 'wow' }) + rod(150, 150, 260, 80, 290, 220) + path('M285 230 q5 -8 10 0', 'none', 2, 'stroke="#fff"') + circ(292, 226, 6, 'none', 2, 'stroke="#fff"') + circ(292, 226, 11, 'none', 1.5, 'stroke="#fff"') + path('M70 100 l10 6 m-10 -22 l12 4', 'none', 2.5, 'stroke="#5f6b8a"')),
  // 8 big red carp
  svg(bank() + rock(80, 205) + kit(85, 178, 1.7, { mood: 'laugh' }) + fish(250, 140, 2.6, '#e8433a') + path('M185 230 L250 160', 'none', 1.5, 'stroke="#fff"') + bucket(330, 245, 1.5) + spark(200, 80, 1.3) + spark(320, 100, 1) + circ(250, 232, 14, 'none', 2, 'stroke="#fff"')),
  // 9 invite friends
  svg(sky(...SKY.warm) + cloud(80, 45) + hills(180, '#a9dc8a', '#86c76c') + ground(215) + G(280, 215, 1, rect(-60, -80, 120, 80, '#f4d9a8') + path('M-72 -78 L0 -130 L72 -78Z', '#c8553d') + rect(-14, -46, 28, 46, '#9a5b3a', 3, 3)) + kit(120, 285, 1.9, { mood: 'happy' }) + fish(120, 190, 1.3, '#e8433a') + duck(215, 288, 1.4) + dog(330, 292, 1.2, { flip: true }) + heart(210, 130, 1)),
  // 10 fish soup dinner
  svg(rect(0, 0, 400, 215, '#fbe7c6', 0) + path('M0 215 L400 215 L400 300 L0 300Z', '#d9a877', 0) + line(0, 215, 400, 215) + table(200, 205, 250) + kit(105, 215, 1.4, { mood: 'laugh' }) + duck(200, 205, 1.3) + dog(300, 215, 1.1, { flip: true }) + G(200, 200, 1.4, ell(0, 0, 30, 8, '#fff') + path('M-22 -2 Q0 -22 22 -2Z', '#f4d9a8', 2.5) + path('M-8 -18 q-4 -8 0 -12 M6 -18 q-4 -8 0 -12', 'none', 2, 'opacity=".5"')) + heart(200, 60, 1.2) + circ(80, 80, 30, '#ffe08a', 2.5) + path('M80 50 L80 40 M60 56 L52 48 M100 56 L108 48', 'none', 3)),
];
