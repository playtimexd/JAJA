// Pictures for zh-spring-festival (过春节): cover + 10 pages.
import { svg, yu, didi, mama, baba, yeye, nainai, rect, circ, ell, path, line, G, sky, SKY, cloud, room, win, table, lantern, heart, spark, star, stars, rnd, house, hills, ground, O } from './all.js';

const fu = (x, y, s = 1, flip = false) => G(x, y, s, path('M0 -26 L26 0 L0 26 L-26 0Z', '#e8433a', 3) + path('M-10 -2 h20 M0 -14 v24 M-8 8 l16 -16', 'none', 3.5, 'stroke="#ffd23f"') + circ(0, 0, 4, '#ffd23f', 0), false, flip ? 180 : 0);
const couplet = (x, y, h = 150, w = 28) => rect(x, y, w, h, '#e8433a', 3, 2) + path(`M${x + w / 2} ${y + 14} v14 M${x + w / 2} ${y + 44} v14 M${x + w / 2} ${y + 74} v14 M${x + w / 2} ${y + 104} v14`, 'none', 5, 'stroke="#ffd23f"');
const door = (x, y, w = 130, h = 200) => rect(x, y, w, h, '#9a3b2a', 3.5, 3) + rect(x + 10, y + 12, w / 2 - 14, h - 24, '#b04a35', 2) + rect(x + w / 2 + 4, y + 12, w / 2 - 14, h - 24, '#b04a35', 2) + circ(x + w / 2 - 8, y + h / 2, 5, '#ffd23f', 2) + circ(x + w / 2 + 8, y + h / 2, 5, '#ffd23f', 2);
const envelope = (x, y, s = 1, rot = 0) => G(x, y, s, rect(-14, -20, 28, 40, '#e8433a', 3, 3) + path('M-14 -20 L0 -4 L14 -20', 'none', 2.5) + circ(0, 4, 5, '#ffd23f', 2), false, rot);
const stool = (x, y, s = 1) => G(x, y, s, rect(-24, -34, 48, 8, '#c98d5a', 2.5, 2) + path('M-18 -26 L-24 0 M18 -26 L24 0', 'none', 4, 'stroke="#8a5a36"'));
const lion = (x, y, s = 1) => G(x, y, s, shadowE() + path('M-50 0 Q-60 -50 -30 -70 Q0 -90 30 -70 Q60 -50 50 0Z', '#e8433a') + path('M-50 0 Q-60 -50 -30 -70', 'none', 3) + [-36, -22, -8, 6, 20, 34].map((dx, i) => circ(dx, -76 + Math.abs(dx) * 0.18, 7, i % 2 ? '#ffd23f' : '#fff', 2)).join('')
  + circ(-20, -46, 13, '#fff', 3) + circ(20, -46, 13, '#fff', 3) + circ(-19, -45, 6, O, 0) + circ(21, -45, 6, O, 0) + circ(-17, -47, 2, '#fff', 0) + circ(23, -47, 2, '#fff', 0)
  + circ(0, -30, 8, '#ffd23f', 2.5) + path('M-24 -14 Q0 4 24 -14 L24 0 Q0 14 -24 0Z', '#fff', 2.5) + path('M-12 -90 Q0 -108 12 -90', 'none', 4, 'stroke="#ffd23f"') + circ(0, -104, 5, '#fff', 2.5));
function shadowE() { return ell(0, 2, 56, 8, '#2a3a4a', 0, 'opacity=".2"'); }
const drum = (x, y, s = 1) => G(x, y, s, rect(-22, -34, 44, 34, '#e8433a', 3, 6) + ell(0, -34, 22, 7, '#f4d9a8') + path('M-22 -24 h44 M-22 -10 h44', 'none', 2.5, 'stroke="#ffd23f"'));
const firework = (x, y, r, c) => Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, k = Math.cos(a), n = Math.sin(a); return path(`M${Math.round(x + k * r * 0.4)} ${Math.round(y + n * r * 0.4)}L${Math.round(x + k * r)} ${Math.round(y + n * r)}`, 'none', 3.5, `stroke="${c}"`) + circ(Math.round(x + k * r * 1.1), Math.round(y + n * r * 1.1), 2.5, c, 0); }).join('') + circ(x, y, 3, '#fff', 0);
const redRoom = () => room('#fde6c8', '#d9a877', 215) + lantern(40, 40, 1.1) + lantern(360, 40, 1.1) + line(0, 14, 400, 14, '#e8433a', 2);
const street = () => sky(...SKY.warm) + cloud(60, 40) + ground(200, '#d9c9a8', 4) + rect(0, 200, 400, 100, '#d9c9a8', 0) + lantern(30, 70, 1.1) + lantern(370, 70, 1.1) + lantern(120, 60, 0.9) + lantern(280, 60, 0.9) + line(0, 24, 400, 24, '#e8433a', 2);

export const pics = [
  svg(redRoom() + door(135, 55, 130, 165) + couplet(100, 60, 150) + couplet(272, 60, 150) + fu(200, 40, 1.3) + yu(70, 292, 1.3, { mood: 'laugh', arms: 'up' }) + didi(330, 292, 1.3, { mood: 'laugh', arms: 'up' }) + spark(60, 150, 1) + spark(345, 130, 1)),
  // 1 baba brings couplets
  svg(redRoom() + win(40, 70, 90, 80, 'day') + baba(260, 292, 1.0, { mood: 'happy', arms: 'hold', item: couplet(-12, -118, 80, 24) + couplet(14, -118, 80, 24) }) + yu(150, 292, 1.2, { mood: 'laugh', arms: 'up' }) + didi(95, 292, 1.2, { mood: 'happy', arms: 'wave' }) + heart(205, 70, 0.9)),
  // 2 sticking on door
  svg(sky(...SKY.warm) + rect(0, 215, 400, 85, '#d9c9a8', 0) + door(135, 40, 130, 175) + couplet(103, 40, 150) + couplet(269, 40, 150) + stool(330, 262, 1.4) + baba(330, 255, 1.0, { mood: 'happy', arms: 'up' }) + yu(80, 292, 1.2, { mood: 'happy', arms: 'reach' }) + didi(200, 292, 1.2, { mood: 'laugh', arms: 'up' })),
  // 3 fu upside down
  svg(sky(...SKY.warm) + rect(0, 215, 400, 85, '#d9c9a8', 0) + door(135, 40, 130, 175) + fu(200, 105, 1.5, true) + couplet(103, 40, 150) + couplet(269, 40, 150) + mama(60, 292, 0.95, { mood: 'laugh', arms: 'point' }) + yu(335, 292, 1.2, { mood: 'laugh', arms: 'up' }) + spark(120, 20, 0.8) + path('M170 5 q30 -10 60 0', 'none', 3, 'stroke="#ffd23f"')),
  // 4 new year morning
  svg(redRoom() + win(250, 50, 100, 90, 'day') + yu(150, 292, 1.3, { mood: 'laugh', arms: 'up', top: '#e8433a', bottom: '#f2b84b' }) + didi(250, 292, 1.3, { mood: 'laugh', arms: 'up', top: '#e8433a' }) + baba(55, 292, 0.9, { mood: 'happy' }) + mama(350, 292, 0.9, { mood: 'happy', arms: 'wave' }) + star(200, 70, 7, '#ffd23f')),
  // 5 red envelopes
  svg(redRoom() + baba(90, 292, 1.0, { mood: 'laugh', arms: 'reach' }) + mama(310, 292, 1.0, { mood: 'laugh', arms: 'reach' }) + yu(180, 292, 1.2, { mood: 'wow', arms: 'hold', top: '#e8433a' }) + didi(235, 292, 1.2, { mood: 'wow', arms: 'hold', top: '#e8433a' }) + envelope(205, 150, 1.6, -8) + envelope(130, 170, 1.1, 14) + envelope(270, 170, 1.1, -14) + spark(205, 100, 1)),
  // 6 visit grandparents
  svg(redRoom() + win(150, 40, 100, 90, 'day') + yeye(95, 292, 1.0, { mood: 'laugh', arms: 'wave' }) + nainai(305, 292, 1.0, { mood: 'laugh', arms: 'wave' }) + yu(180, 292, 1.2, { mood: 'happy', arms: 'hold', top: '#e8433a' }) + didi(225, 292, 1.2, { mood: 'happy', arms: 'hold', top: '#e8433a' }) + heart(205, 120, 0.9)),
  // 7 snacks
  svg(redRoom() + table(200, 205, 240) + G(150, 205, 1, ell(0, -6, 30, 8, '#fff') + circ(-12, -14, 7, '#e8433a', 2) + circ(4, -16, 7, '#ffd23f', 2) + circ(18, -12, 7, '#7cc36a', 2)) + G(250, 205, 1, ell(0, -6, 26, 8, '#fff') + path('M-18 -8 L18 -8 L18 -22 L-18 -22Z', '#f4d9a8', 2.5)) + didi(110, 292, 1.2, { mood: 'laugh', top: '#e8433a' }) + nainai(300, 292, 1.0, { mood: 'laugh', arms: 'reach' }) + heart(205, 90, 1)),
  // 8 lion dance
  svg(street() + lion(200, 235, 1.8) + drum(70, 270, 1.3) + yu(300, 292, 1.2, { mood: 'wow', arms: 'up', top: '#e8433a' }) + didi(345, 292, 1.1, { mood: 'wow', arms: 'hold', top: '#e8433a' }) + baba(40, 292, 0.8, { mood: 'happy' }) + star(130, 80, 6, '#ffd23f') + star(280, 90, 5, '#ffd23f')),
  // 9 fireworks
  svg(sky('#1d2a5a', '#3d4f8c') + stars(14, 3, 90) + firework(110, 90, 44, '#ff5a5f') + firework(250, 70, 54, '#ffd23f') + firework(335, 130, 34, '#7cc36a') + hills(235, '#27304f', '#1d2442') + ground(250, '#1d2442', 4) + yu(150, 295, 1.3, { mood: 'wow', arms: 'up', top: '#e8433a' }) + didi(220, 295, 1.2, { mood: 'wow', arms: 'up', top: '#e8433a' })),
  // 10 home
  svg(redRoom() + win(250, 50, 100, 90, 'night') + rect(100, 150, 90, 60, '#9a3b2a', 3, 4) + rect(108, 142, 74, 12, '#e8433a', 2, 3) + envelope(145, 120, 1.0, 0) + yu(130, 292, 1.2, { mood: 'happy', arms: 'hold', top: '#e8433a' }) + mama(290, 292, 1.0, { mood: 'laugh', arms: 'wave' }) + heart(205, 70, 1.2) + heart(330, 190, 0.8)),
];
