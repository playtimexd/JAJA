// Pictures for zh-dress-myself (我会自己穿衣服): cover + 10 pages.
import { svg, yu, didi, mama, rect, circ, ell, path, line, G, room, win, heart, spark, sweat, O } from './all.js';

const shirt = (x, y, s = 1, c = '#e8433a', back = false, bear = true) => G(x, y, s, path('M-26 -30 L-14 -38 Q0 -30 14 -38 L26 -30 L36 -8 L24 -2 L20 -14 L20 22 L-20 22 L-20 -14 L-24 -2 L-36 -8Z', c)
  + (bear && !back ? circ(0, -2, 8, '#a8703f', 2) + circ(-6, -9, 3, '#a8703f', 2) + circ(6, -9, 3, '#a8703f', 2) : '') + (back ? path('M-14 -38 Q0 -26 14 -38', 'none', 2) : ''));
const pants = (x, y, s = 1, c = '#3f6fb5') => G(x, y, s, path('M-20 -26 L20 -26 L24 28 L8 28 L0 -4 L-8 28 L-24 28Z', c));
const sock = (x, y, s = 1, c = '#ffd23f', rot = 0) => G(x, y, s, path('M-8 -20 L8 -20 L8 2 Q22 4 20 14 L-10 14 Q-8 6 -8 0Z', c) + rect(-9, -24, 18, 6, '#fff', 2, 2), false, rot);
const shoe = (x, y, s = 1, c = '#e8433a', flip = false) => G(x, y, s, path('M-20 -4 Q-20 -18 -8 -18 L2 -18 Q4 -6 22 -4 Q26 0 22 6 L-20 6Z', c) + path('M-8 -18 l2 6 M-2 -18 l2 6', 'none', 2, 'stroke="#fff"'), flip);
const bed = (x, y, s = 1) => G(x, y, s, rect(-70, -40, 140, 36, '#9aa8dd', 3, 6) + rect(-72, -60, 30, 26, '#fff', 3, 8) + rect(-72, -10, 8, 14, '#8a5a36', 2) + rect(64, -10, 8, 14, '#8a5a36', 2));
const mirror = (x, y, s = 1) => G(x, y, s, rect(-30, -120, 60, 120, '#d9f0ff', 4, 26) + path('M-14 -100 L-2 -112 M-18 -80 L8 -108', 'none', 3, 'stroke="#fff"'));
const bg = () => room('#fff0d6', '#d9a877', 215) + win(250, 35, 110, 90, 'day');

export const pics = [
  svg(bg() + didi(200, 290, 1.9, { mood: 'laugh', arms: 'up' }) + shirt(90, 250, 1.3) + shoe(320, 285, 1.4) + heart(200, 60, 1.1)),
  // 1 wake up
  svg(bg() + bed(110, 240, 1.5) + didi(260, 290, 1.5, { mood: 'wow', arms: 'up' }) + mama(350, 292, 0.8, { mood: 'happy' })),
  // 2 pants
  svg(bg() + bed(110, 245, 1.4) + didi(110, 190, 1.2, { mood: 'think', legs: 'sit', arms: 'reach' }) + mama(310, 292, 1, { mood: 'laugh', arms: 'wave' }) + pants(230, 250, 1.3)),
  // 3 head stuck in shirt
  svg(bg() + shirt(200, 230, 3.2, '#e8433a', false, true) + circ(200, 90, 4, '#fff', 0) + path('M130 70 q10 -10 20 0 M250 70 q10 -10 20 0', 'none', 3, 'stroke="#e8433a"') + sweat(250, 100, 1.2)),
  // 4 shirt backwards: bear on back
  svg(bg() + didi(200, 292, 1.9, { mood: 'wow', arms: 'hips', top: '#e8433a' }) + shirt(320, 260, 1.4, '#e8433a', true) + path('M290 160 q12 -10 24 0', 'none', 3) + spark(100, 100, 1)),
  // 5 mama laughs
  svg(bg() + didi(120, 292, 1.6, { mood: 'wow', arms: 'hips', top: '#e8433a' }) + mama(280, 292, 1.0, { mood: 'laugh', arms: 'point' }) + shirt(345, 255, 0.9, '#e8433a', false, true) + path('M205 90 q8 -10 16 0 M225 80 q8 -10 16 0', 'none', 2.5, 'stroke="#ffd23f"')),
  // 6 again, bear in front
  svg(bg() + didi(200, 292, 1.9, { mood: 'laugh', arms: 'up', top: '#e8433a', item: circ(0, -40, 8, '#a8703f', 2) + circ(-6, -47, 3, '#a8703f', 2) + circ(6, -47, 3, '#a8703f', 2) }) + spark(100, 120, 1.2) + spark(310, 110, 1)),
  // 7 socks
  svg(bg() + bed(110, 245, 1.2) + didi(250, 190, 1.4, { mood: 'think', legs: 'sit', arms: 'reach', top: '#e8433a' }) + sock(330, 270, 1.5, '#ffd23f', 10) + sock(80, 275, 1.4, '#7cc36a', -10)),
  // 8 shoes on wrong feet
  svg(bg() + didi(200, 262, 1.6, { mood: 'wow', arms: 'hips', top: '#e8433a', shoes: '#e8433a' }) + shoe(110, 288, 1.5, '#4f8fd6') + shoe(300, 288, 1.5, '#4f8fd6', true) + path('M150 170 q-10 10 0 20', 'none', 3, 'stroke="#e8433a"')),
  // 9 swap shoes
  svg(bg() + shoe(150, 280, 2.2, '#e8433a') + shoe(260, 280, 2.2, '#e8433a', true) + heart(205, 215, 1.1) + didi(330, 292, 1.2, { mood: 'happy', arms: 'point', top: '#e8433a' }) + spark(205, 150, 1)),
  // 10 mirror
  svg(bg() + mirror(200, 255, 1.6) + didi(200, 292, 1.5, { mood: 'laugh', arms: 'up', top: '#e8433a' }) + yu(90, 292, 1.25, { mood: 'laugh', arms: 'wave' }) + mama(325, 292, 0.95, { mood: 'laugh', arms: 'wave' }) + heart(200, 40, 1.2)),
];
