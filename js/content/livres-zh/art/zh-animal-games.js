// Pictures for zh-animal-games (动物运动会): cover + 10 pages.
import { svg, rect, circ, ell, path, line, G, sky, SKY, cloud, sun, hills, ground, tufts, flowers, tree, heart, spark, rabbit, cow, monkey, frog, panda, bird, star, rnd } from './all.js';

const field = () => sky(...SKY.day) + cloud(70, 40) + cloud(300, 55, 0.9) + hills(170) + ground(205) + tufts(215, 290, 8, 2);
const flags = (y = 30) => line(0, y, 400, y, '#3a3f55', 2) + Array.from({ length: 14 }, (_, i) => path(`M${14 + i * 28} ${y} l12 0 l-6 14Z`, ['#e8433a', '#ffd23f', '#4f8fd6', '#6cbf55'][i % 4], 1.5)).join('');
const finish = (x, y) => rect(x - 4, y - 90, 8, 90, '#fff', 2.5) + rect(x + 150, y - 90, 8, 90, '#fff', 2.5) + rect(x - 4, y - 90, 162, 18, '#fff', 2.5) + Array.from({ length: 10 }, (_, i) => rect(x + 2 + i * 15.5, y - 88 + (i % 2) * 8, 15, 8, '#3a3f55', 0)).join('');
const medal = (x, y, c = '#ffd23f') => path(`M${x - 6} ${y - 14} l6 12 l6 -12`, 'none', 3, 'stroke="#e8433a"') + circ(x, y + 2, 7, c, 2.5);
const rope = (x1, x2, y) => path(`M${x1} ${y} Q${(x1 + x2) / 2} ${y + 8} ${x2} ${y}`, 'none', 7, 'stroke="#3a3f55"') + path(`M${x1} ${y} Q${(x1 + x2) / 2} ${y + 8} ${x2} ${y}`, 'none', 4, 'stroke="#d9a877"') + rect((x1 + x2) / 2 - 3, y - 2, 6, 14, '#e8433a', 2);
const peach = (x, y) => circ(x, y, 9, '#ffb38a', 2.5) + path(`M${x} ${y - 9} q6 -8 10 -4 q-4 6 -10 4Z`, '#6cbf55', 2);
const bottle = (x, y, s = 1) => G(x, y, s, rect(-9, -30, 18, 30, '#9fdcff', 2.5, 5) + rect(-5, -38, 10, 8, '#e8433a', 2, 2));
const stands = () => rect(0, 180, 400, 24, '#d9a877', 0) + Array.from({ length: 12 }, (_, i) => circ(14 + i * 34, 172 + (i % 3) * 3, 9, ['#ffb347', '#7fb6e6', '#ff8fa3', '#9bd58a'][i % 4], 2) + rect(6 + i * 34, 180, 16, 8, '#3a3f55', 0, 0, 'opacity=".2"')).join('');

export const pics = [
  svg(field() + flags(28) + finish(120, 235) + rabbit(80, 290, 1.4, { pose: 'run' }) + monkey(310, 288, 1.5, { arms: 'up', mood: 'laugh' }) + cow(230, 292, 0.9) + bird(290, 70, 1.6, '#4f8fd6', false, true) + bird(120, 70, 1.4, '#ffb347', true, true)),
  // 1 sports day opens
  svg(field() + flags(30) + stands() + panda(80, 288, 1.0, { arms: 'wave', mood: 'happy' }) + rabbit(160, 288, 1.1) + cow(250, 290, 0.85) + monkey(330, 288, 1.2, { arms: 'up' }) + bird(200, 80, 1.6, '#4f8fd6', false, true) + star(60, 90, 6, '#ffd23f') + star(340, 80, 6, '#ffd23f')),
  // 2 race
  svg(field() + flags(30) + finish(210, 245) + rabbit(190, 290, 1.5, { pose: 'run' }) + path('M60 270 l-24 0 M70 255 l-30 0', 'none', 3, 'stroke="#fff"') + cow(70, 292, 0.8) + medal(300, 220) + spark(310, 90, 1)),
  // 3 cow last, sad
  svg(field() + finish(180, 240) + cow(110, 290, 1.5) + path('M95 175 q10 14 6 24', 'none', 3, 'stroke="#9fdcff"') + rabbit(300, 290, 1.1, { mood: 'happy' }) + medal(320, 235) + path('M50 110 q10 -8 20 0', 'none', 3)),
  // 4 climbing tree
  svg(field() + tree(240, 270, 2.0) + peach(250, 100) + peach(214, 112) + monkey(255, 130, 1.0, { arms: 'up', mood: 'laugh' }) + cow(80, 290, 1.1) + path('M90 170 q10 -10 20 0', 'none', 3) + medal(340, 250)),
  // 5 long jump
  svg(field() + path('M20 262 L380 262', 'none', 3, 'stroke="#fff" opacity=".6"') + frog(300, 268, 2.2, { mood: 'laugh' }) + path('M60 255 Q180 140 300 250', 'none', 3, 'stroke="#fff" stroke-dasharray="6 8"') + cow(80, 292, 1.0) + ell(100, 296, 18, 4, '#8a6a46', 0, 'opacity=".5"') + spark(320, 150, 1)),
  // 6 panda comforts cow
  svg(field() + tree(60, 250, 1.4) + cow(250, 290, 1.5) + panda(130, 290, 1.2, { mood: 'happy', arms: 'hold', item: bottle(0, -34, 1.1) }) + heart(200, 90, 1) + path('M270 135 q10 12 6 22', 'none', 3, 'stroke="#9fdcff"')),
  // 7 tug of war start
  svg(field() + flags(30) + rope(70, 330, 245) + rabbit(110, 275, 1.0, { pose: 'run' }) + panda(160, 290, 0.9, { arms: 'hold' }) + frog(300, 280, 1.3) + monkey(340, 290, 1.1, { flip: true, arms: 'hold' }) + path('M200 200 l0 -30', 'none', 3, 'stroke="#e8433a"')),
  // 8 cow pulls
  svg(field() + flags(30) + rope(60, 340, 240) + cow(150, 292, 1.5, { flip: true }) + rabbit(80, 285, 1.0, { flip: true }) + monkey(310, 288, 1.1, { flip: true, arms: 'hold' }) + panda(350, 290, 0.9, { arms: 'hold' }) + spark(150, 100, 1.1) + path('M120 130 l20 -10 m10 20 l-20 -4', 'none', 3, 'stroke="#e8433a"')),
  // 9 win, lifted
  svg(field() + flags(30) + stands() + cow(200, 270, 1.4) + rabbit(110, 290, 1.1, { mood: 'happy' }) + monkey(300, 290, 1.2, { arms: 'up', mood: 'laugh' }) + panda(60, 290, 0.9, { arms: 'up' }) + spark(200, 80, 1.3) + spark(120, 100, 1) + spark(290, 100, 1) + heart(205, 60, 1.1)),
  // 10 flowers
  svg(field() + flags(30) + cow(205, 292, 1.5) + medal(222, 230, '#ffd23f') + flowers(240, 290, 8, 2) + rabbit(95, 290, 1.1) + monkey(320, 290, 1.2, { arms: 'up' }) + panda(40, 290, 0.9, { arms: 'wave' }) + frog(360, 290, 1.1) + heart(205, 120, 1.2)),
];
