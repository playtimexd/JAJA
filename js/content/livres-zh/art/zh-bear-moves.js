// Pictures for zh-bear-moves (小熊搬家): cover + 10 pages.
import { svg, rect, circ, ell, path, line, limb, shadow, G, sky, SKY, cloud, sun, hills, ground, tufts, flowers, tree, river, stone, heart, spark, rabbit, squirrel, O } from './all.js';

// brown bear, front view. arms: 'down' | 'up' | 'hold'; item = svg in local coords
const bear = (x, y, s = 1, o = {}) => {
  const { mood = 'happy', arms = 'down', pack = false, flip = false, item = '' } = o, c = '#a8703f', f = '#e9c9a0';
  const A = { down: [[-30, -22], [30, -22]], up: [[-38, -80], [38, -80]], hold: [[-12, -44], [12, -44]] }[arms];
  const arm = (sx, [hx, hy]) => limb(`M${sx} -56 Q${(sx + hx) / 2} ${(-56 + hy) / 2} ${hx} ${hy}`, c, 13) + circ(hx, hy, 7, c, 2.5);
  const eyes = mood === 'sad' ? circ(-10, -90, 2.6, O, 0) + circ(10, -90, 2.6, O, 0) + path('M-15 -97 L-6 -94 M15 -97 L6 -94', 'none', 2.5) : mood === 'laugh' ? path('M-14 -90 q4 -5 8 0 M6 -90 q4 -5 8 0', 'none', 2.5) : circ(-10, -90, 3, O, 0) + circ(10, -90, 3, O, 0);
  const mouth = mood === 'sad' ? path('M-5 -72 Q0 -77 5 -72', 'none', 2.5) : mood === 'laugh' ? path('M-7 -75 Q0 -65 7 -75Z', '#d9534f', 2.5) : path('M-5 -75 Q0 -70 5 -75', 'none', 2.5);
  return G(x, y, s, shadow(0, 1, 32) + (pack ? rect(-24, -62, 48, 40, '#e8433a', 2.5, 8) : '') + ell(-13, -9, 11, 12, c) + ell(13, -9, 11, 12, c) + ell(0, -38, 29, 30, c) + ell(0, -33, 17, 18, f, 0)
    + circ(-24, -112, 10, c) + circ(24, -112, 10, c) + circ(-24, -112, 5, f, 0) + circ(24, -112, 5, f, 0) + ell(0, -88, 30, 26, c) + ell(0, -78, 13, 10, f) + ell(0, -82, 4.5, 3.2, O, 0) + eyes + mouth
    + arm(-22, A[0]) + arm(22, A[1]) + item, flip);
};
const cave = (x, y, s = 1) => G(x, y, s, path('M-90 0 Q-90 -90 0 -96 Q90 -90 90 0Z', '#8c8f9a') + path('M-50 0 Q-50 -60 0 -62 Q50 -60 50 0Z', '#3a3f4a') + stone(-70, 0, 14) + stone(72, 0, 12));
const cabin = (x, y, s = 1, done = true) => G(x, y, s, rect(-55, -62, 110, 62, '#c98d5a') + path(Array.from({ length: 5 }, (_, i) => `M-55 ${-52 + i * 12} L55 ${-52 + i * 12}`).join(''), 'none', 1.8, 'opacity=".4"') + path('M-68 -60 L0 -112 L68 -60Z', '#c8553d') + rect(-12, -36, 24, 36, '#7a4a2a', 3, 3) + rect(-44, -48, 22, 20, '#ffe08a', 2.5) + rect(22, -48, 22, 20, '#ffe08a', 2.5) + rect(34, -128, 14, 26, '#8a5a36', 2.5));
const jar = (x, y, s = 1) => G(x, y, s, path('M-12 -26 L12 -26 L14 0 L-14 0Z', '#f2b84b') + rect(-10, -32, 20, 7, '#c98d5a', 2, 2) + rect(-8, -16, 16, 8, '#fff6dc', 1.5));
const wild = () => sky(...SKY.day) + cloud(90, 50) + cloud(310, 40, 0.8) + hills(185) + ground(220) + tufts(230, 290, 8, 2);
const dusk = () => sky('#f7a97a', '#ffe2b8') + circ(340, 120, 34, '#ffbf6a') + hills(190, '#7fb06a', '#689a58') + ground(225, '#6fa65a') + tufts(235, 290, 6, 3, '#4f8a43');

export const pics = [
  svg(wild() + sun(340, 45, 18) + cabin(270, 232, 1.2) + bear(120, 285, 1.4, { mood: 'laugh', arms: 'up' }) + flowers(240, 285, 6)),
  // 1 small cave
  svg(wild() + cave(200, 245, 1.9) + bear(200, 250, 1.1, { mood: 'sad' }) + path('M165 120 l10 12 M235 120 l-10 12', 'none', 3, 'stroke="#e8433a"')),
  // 2 pack and go
  svg(wild() + cave(70, 225, 0.9) + bear(235, 288, 1.5, { mood: 'happy', pack: true, arms: 'hold' }) + path('M300 160 l30 -10 m0 0 l-9 -3 m9 3 l-5 8', 'none', 3, 'stroke="#e8433a"')),
  // 3 squirrel tree
  svg(wild() + tree(270, 250, 1.6) + circ(268, 138, 14, '#6b4a32') + squirrel(268, 160, 1.4, { flip: true, mood: 'wow' }) + bear(105, 290, 1.4, { mood: 'happy', pack: true })),
  // 4 rabbit cabin
  svg(wild() + river(236, 262) + cabin(285, 232, 1) + rabbit(235, 250, 1.3, { flip: true }) + bear(100, 288, 1.4, { mood: 'sad', pack: true })),
  // 5 dusk, tired
  svg(dusk() + stone(250, 262, 36, '#9aa3b5') + bear(250, 250, 1.4, { mood: 'sad', pack: true }) + path('M170 120 q10 -10 20 0', 'none', 2, 'stroke="#5f6b8a"')),
  // 6 friends come
  svg(dusk() + squirrel(90, 285, 1.5, { mood: 'happy' }) + rabbit(160, 285, 1.4, { pose: 'run' }) + bear(300, 290, 1.4, { mood: 'wow', pack: true }) + path('M60 140 q10 -14 24 -8', 'none', 3, 'stroke="#ffd23f"')),
  // 7 new field
  svg(wild() + sun(60, 45, 18) + tree(310, 238, 1.5) + flowers(225, 290, 12, 5) + bear(140, 290, 1.5, { mood: 'laugh', arms: 'up' }) + squirrel(215, 288, 1.2) + rabbit(250, 286, 1.1) + heart(150, 100, 1)),
  // 8 building
  svg(wild() + rect(130, 150, 150, 78, '#c98d5a') + path('M120 150 L205 95 L290 150Z', '#c8553d') + bear(80, 290, 1.5, { mood: 'laugh', arms: 'up' }) + squirrel(310, 250, 1.3, { flip: true }) + rabbit(345, 285, 1.1, { flip: true }) + rect(300, 262, 30, 12, '#8a5a36', 2) + stone(60, 292, 12)),
  // 9 new house, bed and honey
  svg(wild() + cabin(240, 235, 1.5) + bear(90, 290, 1.5, { mood: 'laugh', arms: 'hold', item: jar(0, -30, 1.4) }) + heart(170, 100, 1) + spark(330, 80, 1)),
  // 10 honey party
  svg(sky('#2d3b73', '#5a6aa8') + Array.from({ length: 8 }, (_, i) => circ(30 + i * 48, 30 + (i * 53) % 70, 2, '#fff6c8', 0)).join('') + ground(225, '#4f8a56') + cabin(200, 215, 1.6) + bear(110, 292, 1.4, { mood: 'laugh', arms: 'up' }) + squirrel(300, 290, 1.3, { flip: true }) + rabbit(345, 288, 1.1, { flip: true }) + jar(250, 292, 1.4) + heart(120, 80, 1)),
];
