// Pictures for zh-birthday-gift (送给小美的礼物): cover + 10 pages.
import { svg, yu, didi, mama, friend, friend2, rect, circ, ell, path, line, G, room, win, table, heart, spark, star, rnd, O } from './all.js';

const balloon = (x, y, c = '#e8433a', s = 1) => G(x, y, s, line(0, 18, 2, 60, O, 1.8) + ell(0, 0, 14, 18, c) + path('M-3 18 L3 18 L0 23Z', c, 2) + ell(-5, -6, 3, 5, '#fff', 0, 'opacity=".5"'));
const balloons = (n = 6) => Array.from({ length: n }, (_, i) => balloon(30 + i * 62 + (i % 2) * 8, 40 + (i % 3) * 14, ['#e8433a', '#ffd23f', '#4f8fd6', '#7cc36a', '#ff8fa3', '#9b6fc7'][i % 6], 1)).join('');
const wallBg = () => room('#fff0d6', '#d9a877', 215);
const card = (x, y, s = 1, state = 'done', rot = 0) => G(x, y, s, rect(-60, -42, 120, 84, '#fff6dc', 3, 4) + rect(-60, -42, 120, 12, '#ff8fa3', 0)
  + (state === 'blank' ? '' : state === 'fat' ? circ(0, 2, 24, '#f2a65a') + path('M-12 -16 L-14 -30 L-2 -22Z M12 -16 L14 -30 L2 -22Z', '#f2a65a') + circ(-8, -2, 2.4, O, 0) + circ(8, -2, 2.4, O, 0) : state === 'tilt' ? G(0, 2, 1, ell(0, 8, 14, 16, '#f2a65a') + circ(14, -12, 12, '#f2a65a') + path('M6 -22 L4 -34 L14 -26Z M22 -22 L26 -34 L28 -20Z', '#f2a65a') + circ(11, -13, 2, O, 0) + circ(19, -13, 2, O, 0), false, 25) : circ(0, 6, 20, '#f2a65a') + path('M-16 -8 L-18 -26 L-4 -16Z M16 -8 L18 -26 L4 -16Z', '#f2a65a') + circ(-7, 2, 2.4, O, 0) + circ(7, 2, 2.4, O, 0) + path('M-2 8 L2 8 L0 11Z', '#ff8fa3', 1.5) + path('M-10 10 L-26 8 M-10 14 L-26 16 M10 10 L26 8 M10 14 L26 16', 'none', 1.2))
  + (state === 'done' ? star(-48, -18, 6, '#ffd23f') + star(46, 24, 6, '#ffd23f') + star(-46, 26, 5, '#ff8fa3') + star(48, -20, 5, '#7cc36a') : ''), false, rot);
const scissors = (x, y, s = 1) => G(x, y, s, path('M-12 -10 L12 12 M12 -10 L-12 12', 'none', 4) + circ(-12, 14, 6, 'none', 3, 'stroke="#e8433a"') + circ(12, 14, 6, 'none', 3, 'stroke="#e8433a"'));
const glue = (x, y, s = 1) => G(x, y, s, rect(-8, -26, 16, 26, '#4f8fd6', 2.5, 3) + rect(-5, -34, 10, 8, '#fff', 2, 2));
const paper = (x, y, c, rot = 0) => G(x, y, 1, rect(-24, -16, 48, 32, c, 2.5, 2), false, rot);
const cake = (x, y, s = 1, candles = true) => G(x, y, s, shadowC() + rect(-50, -34, 100, 34, '#f4d9a8', 3, 4) + path('M-50 -34 Q-40 -26 -30 -34 Q-20 -26 -10 -34 Q0 -26 10 -34 Q20 -26 30 -34 Q40 -26 50 -34 L50 -42 L-50 -42Z', '#ff8fa3', 2.5) + rect(-38, -66, 76, 26, '#fff6dc', 3, 4) + path('M-38 -66 Q-28 -58 -18 -66 Q-8 -58 2 -66 Q12 -58 22 -66 Q32 -58 38 -66 L38 -72 L-38 -72Z', '#ff8fa3', 2.5)
  + (candles ? [-20, 0, 20].map((dx) => rect(dx - 3, -92, 6, 20, '#ffd23f', 2) + path(`M${dx} -106 q-5 8 0 12 q5 -4 0 -12Z`, '#f28c28', 1.5)).join('') : '') + [-26, -6, 14, 30].map((dx) => circ(dx, -24, 4, '#e8433a', 1.5)).join(''));
function shadowC() { return ell(0, 2, 58, 7, '#2a3a4a', 0, 'opacity=".2"'); }
const smile = { mood: 'laugh' };

export const pics = [
  svg(wallBg() + balloons(6) + table(200, 225, 200) + cake(200, 225, 1.1) + friend(110, 292, 1.3, { mood: 'laugh', arms: 'up' }) + yu(300, 292, 1.3, { mood: 'laugh', arms: 'hold', item: card(0, -52, 0.3) }) + spark(60, 150, 1) + spark(340, 140, 1)),
  // 1 invitation
  svg(wallBg() + win(250, 40, 110, 90, 'day') + yu(130, 292, 1.3, { mood: 'think', arms: 'hold' }) + G(260, 275, 1, rect(-40, -44, 80, 44, '#ff8fa3', 3, 4) + path('M-40 -44 L0 -20 L40 -44', 'none', 3)) + heart(200, 90, 0.9) + path('M95 100 q8 -14 24 -8', 'none', 3, 'stroke="#e8433a"')),
  // 2 small purse, five coins
  svg(wallBg() + table(210, 205, 260) + G(210, 205, 1, rect(-30, -22, 60, 22, '#c98d5a', 3, 5) + [-14, 0, 14, -7, 7].map((dx, i) => circ(dx, -26 - (i > 2 ? 8 : 0), 7, '#ffd23f', 2.5)).join('')) + yu(100, 292, 1.4, { mood: 'sad', arms: 'hold' }) + didi(330, 292, 1.1, { mood: 'wow' })),
  // 3 brother's idea
  svg(wallBg() + didi(110, 292, 1.5, { mood: 'laugh', arms: 'point' }) + yu(260, 292, 1.5, { mood: 'wow', arms: 'up' }) + spark(255, 75, 1.3) + circ(300, 90, 18, '#fff3a0', 2.5) + path('M292 108 h16 M295 114 h10', 'none', 2.5)),
  // 4 craft supplies
  svg(wallBg() + table(200, 190, 300) + paper(110, 188, '#ffd23f', -8) + paper(150, 184, '#4f8fd6', 6) + paper(190, 186, '#7cc36a', -4) + scissors(260, 186, 1) + glue(305, 190, 1) + card(210, 150, 0.8, 'blank') + yu(95, 292, 1.4, { mood: 'happy', arms: 'reach' })),
  // 5 failed drawings
  svg(wallBg() + table(200, 190, 300) + card(120, 150, 0.8, 'fat', -6) + card(260, 148, 0.8, 'tilt', 5) + yu(200, 292, 1.5, { mood: 'sad', arms: 'hips' }) + path('M180 80 q10 -8 20 0 M205 70 q10 -8 20 0', 'none', 3) + circ(310, 90, 3, '#9fdcff', 0)),
  // 6 brother brings milk
  svg(wallBg() + table(200, 190, 300) + card(210, 150, 0.8, 'blank') + yu(120, 292, 1.4, { mood: 'happy', arms: 'hold' }) + didi(290, 292, 1.3, { mood: 'laugh', arms: 'hold', item: G(0, -48, 1, path('M-12 -18 L12 -18 L9 0 L-9 0Z', '#fff') + path('M12 -14 q10 2 0 10', 'none', 3) + ell(0, -18, 12, 3, '#fff6dc', 2)) }) + heart(205, 70, 1)),
  // 7 card done
  svg(wallBg() + table(200, 190, 300) + card(200, 120, 1.5, 'done') + yu(100, 292, 1.4, { mood: 'laugh', arms: 'up' }) + didi(320, 292, 1.2, { mood: 'laugh', arms: 'up' }) + spark(60, 130, 1) + spark(350, 110, 1.1)),
  // 8 party arrive
  svg(wallBg() + balloons(6) + table(250, 225, 190) + cake(250, 225, 0.9, true) + friend2(330, 292, 1.2, { mood: 'happy', arms: 'wave' }) + friend(100, 292, 1.3, { mood: 'laugh', arms: 'wave' }) + yu(185, 292, 1.3, { mood: 'happy', arms: 'hold', item: card(0, -54, 0.35) })),
  // 9 she receives
  svg(wallBg() + balloons(5) + friend(130, 292, 1.5, { mood: 'laugh', arms: 'up', item: '' }) + card(130, 95, 0.9, 'done') + yu(290, 292, 1.4, { mood: 'laugh', arms: 'point' }) + heart(210, 80, 1.2) + heart(60, 120, 0.8) + friend2(350, 292, 0.9, { mood: 'laugh' })),
  // 10 cake and wish
  svg(room('#3a2f55', '#6b5a7a', 215) + table(200, 225, 220) + cake(200, 225, 1.4, true) + friend(100, 292, 1.3, { mood: 'calm', arms: 'hold' }) + yu(300, 292, 1.3, { mood: 'laugh', arms: 'up' }) + friend2(55, 292, 0.9, { mood: 'laugh', arms: 'up' }) + star(60, 60, 6, '#ffd23f') + star(340, 70, 6, '#ffd23f') + heart(200, 50, 1.2)),
];
