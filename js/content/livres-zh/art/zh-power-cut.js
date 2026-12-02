// Pictures for zh-power-cut (停电的晚上): cover + 10 pages.
import { svg, rect, circ, ell, path, line, G, stars, moon, heart, spark, sweat, win, table, yu, didi, mama, baba, plate, bowl } from './all.js';

const NIGHT = '#1b2250';
const dark = () => rect(0, 0, 400, 205, '#232b5c', 0) + rect(0, 205, 400, 95, '#3a3560', 0) + line(0, 205, 400, 205, '#12163a', 3);
const lit = () => rect(0, 0, 400, 205, '#fbe7c6', 0) + rect(0, 205, 400, 95, '#d9a877', 0) + line(0, 205, 400, 205, undefined, 3);
const windowNight = (x = 280, y = 40) => rect(x, y, 100, 90, '#0f1438', 3, 3) + line(x + 50, y, x + 50, y + 90, undefined, 3) + stars(8, 5, 60).replace(/<path/g, `<path transform="translate(${x} ${y}) scale(.25)"`);
const glowAt = (x, y, r = 110) => circ(x, y, r, '#ffd27a', 0, 'opacity=".28"') + circ(x, y, r * 0.55, '#ffd27a', 0, 'opacity=".3"');
const candle = (x, y, s = 1) => G(x, y, s, rect(-6, -26, 12, 26, '#fff4d6', 2.5, 2) + path('M0 -28 q-6 -9 0 -18 q6 9 0 18Z', '#ffb02e', 2) + path('M0 -30 q-2 -5 0 -9 q2 4 0 9Z', '#fff3a0', 0));
const flashlight = (x, y, s = 1, rot = 0) => G(x, y, s, rect(-6, -10, 36, 20, '#e8433a', 2.5, 4) + rect(30, -14, 12, 28, '#3a3f55', 2.5, 3), false, rot);
const beam = (x, y, rot = 0) => G(x, y, 1, path('M0 -6 L150 -48 L150 48 L0 6Z', '#fff3a0', 0, 'opacity=".5"'), false, rot);
const sdesk = () => table(200, 215, 190);
const tableSet = () => rect(95, 212, 210, 10, '#c98d5a', 3, 3) + rect(105, 222, 10, 50, '#c98d5a', 2.5) + rect(285, 222, 10, 50, '#c98d5a', 2.5);
// big monster shadow on a wall
const monster = (x, y, s = 1) => G(x, y, s, path('M-40 30 Q-60 -10 -30 -40 L-34 -64 L-16 -48 Q0 -56 16 -48 L34 -64 L30 -40 Q60 -10 40 30 Q0 44 -40 30Z', '#12163a', 0, 'opacity=".75"') + circ(-14, -14, 5, '#ffd27a', 0) + circ(14, -14, 5, '#ffd27a', 0));
const birdShadow = (x, y, s = 1) => G(x, y, s, path('M-34 6 Q-18 -22 0 -4 Q18 -22 34 6 Q16 -2 0 10 Q-16 -2 -34 6Z', '#12163a', 0, 'opacity=".75"'));
const bunnyShadow = (x, y, s = 1) => G(x, y, s, ell(0, 14, 22, 16, '#12163a', 0, 'opacity=".75"') + ell(-8, -20, 6, 22, '#12163a', 0, 'opacity=".75"') + ell(8, -20, 6, 22, '#12163a', 0, 'opacity=".75"') + circ(0, 0, 14, '#12163a', 0, 'opacity=".75"'));
const bolt = (x, y, s = 1) => G(x, y, s, path('M0 0 L-14 28 L-2 28 L-12 58 L14 20 L2 20 L12 0Z', '#fff3a0', 2));

export const pics = [
  svg(dark() + glowAt(200, 190) + windowNight(290, 40) + tableSet() + candle(200, 212, 1.4) + candle(150, 212, 1.0) + yu(110, 296, 1.3, { mood: 'laugh', arms: 'up' }) + didi(290, 296, 1.3, { mood: 'laugh', arms: 'up' }) + spark(60, 90, 1.2)),
  // 1 dinner, then the lights go out
  svg(lit() + rect(260, 40, 110, 90, '#27316b', 3, 3) + line(315, 40, 315, 130, undefined, 3) + path('M300 46 l-12 34 l10 0 l-8 30 l22 -40 l-12 0 l8 -24Z', '#fff3a0', 1.5) + tableSet() + bowl(150, 214, 0.8, '#fff') + bowl(250, 214, 0.8, '#fff') + yu(120, 296, 1.15, { mood: 'happy', arms: 'hold' }) + didi(290, 296, 1.15, { mood: 'happy', arms: 'hold' }) + mama(70, 296, 1.0, { mood: 'happy', arms: 'wave' }) + rect(0, 0, 400, 300, '#05071a', 0, 0, 'opacity=".28"')),
  // 2 dark, scared
  svg(dark() + windowNight(270, 40) + bolt(310, 50, 1.2) + yu(150, 296, 1.35, { mood: 'worried', arms: 'hold' }) + didi(235, 296, 1.35, { mood: 'cry', arms: 'hold' }) + baba(335, 296, 1.1, { mood: 'calm', arms: 'point' }) + sweat(190, 130, 1.2)),
  // 3 flashlight + candles
  svg(dark() + glowAt(190, 200, 120) + tableSet() + candle(170, 212, 1.4) + candle(215, 212, 1.2) + candle(250, 212, 1.0) + flashlight(80, 168, 1.0, -8) + beam(122, 162, -8) + baba(60, 296, 1.1, { mood: 'laugh', arms: 'point' }) + mama(320, 296, 1.15, { mood: 'happy', arms: 'wave' }) + yu(150, 296, 1.0, { mood: 'happy', arms: 'hold' }) + didi(270, 296, 1.0, { mood: 'happy', arms: 'hold' })),
  // 4 big shadow on the wall
  svg(rect(0, 0, 400, 205, '#ffe9bd', 0) + rect(0, 205, 400, 95, '#6a5a8a', 0) + line(0, 205, 400, 205, undefined, 3) + monster(150, 110, 1.6) + monster(285, 120, 1.1) + candle(60, 240, 1.2) + glowAt(60, 210, 70) + didi(130, 296, 1.35, { mood: 'laugh', arms: 'up' }) + yu(300, 296, 1.3, { mood: 'laugh', arms: 'up' }) + spark(220, 60, 1.2)),
  // 5 hand shadows
  svg(rect(0, 0, 400, 205, '#ffe9bd', 0) + rect(0, 205, 400, 95, '#6a5a8a', 0) + line(0, 205, 400, 205, undefined, 3) + birdShadow(100, 80, 1.2) + bunnyShadow(300, 100, 1.2) + flashlight(200, 250, 0.9, -20) + baba(80, 296, 1.1, { mood: 'laugh', arms: 'up' }) + yu(310, 296, 1.25, { mood: 'laugh', arms: 'up' }) + didi(200, 296, 1.0, { mood: 'laugh', arms: 'up' }) + spark(190, 60, 1.2)),
  // 6 candlelight dinner
  svg(dark() + glowAt(200, 190, 130) + windowNight(290, 30) + tableSet() + candle(200, 212, 1.5) + bowl(130, 216, 0.9, '#fff') + bowl(270, 216, 0.9, '#fff') + plate(200, 218, 56) + circ(190, 212, 7, '#e8433a') + circ(208, 212, 7, '#ffd23f') + mama(70, 296, 1.0, { mood: 'laugh', arms: 'wave' }) + yu(140, 296, 1.1, { mood: 'laugh', arms: 'hold' }) + didi(260, 296, 1.05, { mood: 'laugh', arms: 'hold' }) + baba(335, 296, 1.0, { mood: 'laugh', arms: 'wave' })),
  // 7 scary story with the flashlight under the chin
  svg(dark() + glowAt(200, 150, 100) + baba(200, 296, 1.5, { mood: 'wow', arms: 'hold' }) + flashlight(195, 160, 0.7, -90) + yu(80, 296, 1.1, { mood: 'wow', arms: 'hold' }) + didi(320, 296, 1.15, { mood: 'worried', arms: 'hold' }) + spark(60, 60, 1) + sweat(340, 150, 1)),
  // 8 looking out at the dark street full of stars
  svg(dark() + rect(60, 30, 280, 190, '#0f1438', 5, 4) + line(200, 30, 200, 220, undefined, 4) + stars(44, 9, 150).replace(/<path/g, '<path transform="translate(60 30) scale(.7)"') + rect(80, 190, 40, 28, '#2a2f5e', 2.5) + rect(140, 196, 50, 22, '#2a2f5e', 2.5) + rect(230, 186, 50, 32, '#2a2f5e', 2.5) + rect(290, 198, 36, 20, '#2a2f5e', 2.5) + rect(92, 200, 10, 10, '#ffb02e', 0) + rect(250, 196, 10, 10, '#ffb02e', 0) + yu(40, 296, 1.2, { mood: 'wow', arms: 'reach' })),
  // 9 dad explains the stars
  svg(dark() + rect(190, 30, 190, 150, '#0f1438', 4, 4) + stars(30, 4, 120).replace(/<path/g, '<path transform="translate(190 30) scale(.5)"') + baba(110, 296, 1.35, { mood: 'happy', arms: 'point' }) + yu(235, 296, 1.2, { mood: 'wow', arms: 'up' }) + didi(310, 296, 1.1, { mood: 'wow', arms: 'up' }) + mama(375, 296, 0.8, { mood: 'happy', arms: 'wave' }) + spark(300, 60, 1.2)),
  // 10 lights are back
  svg(lit() + rect(260, 40, 110, 90, '#9fdcff', 3, 3) + line(315, 40, 315, 130, undefined, 3) + circ(100, 70, 22, '#fff3a0', 3) + path('M100 48 L100 40 M122 70 L130 70 M78 70 L70 70 M116 54 L122 48 M84 54 L78 48', 'none', 3) + tableSet() + yu(110, 296, 1.25, { mood: 'wow', arms: 'up' }) + didi(250, 296, 1.25, { mood: 'sad', arms: 'down' }) + candle(180, 212, 1.0) + heart(120, 40, 1) + spark(330, 200, 1)),
];
