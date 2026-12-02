// Extra picture kit (animals + props) shared by the new storybooks on the French and English shelves.
// Same flat style as ./kit.js. Pictures are isolated <img>s, so fixed ids are safe.
import { O, svg, ell, circ, rect, path, line, G, rnd, shadow, poly, vg } from './kit.js';

const KINDS = {
  bear: { c: '#9a6a43', b: '#d8b58a', ear: 'round', nose: '#3a2a22', snout: '#d8b58a' },
  fox: { c: '#e8873a', b: '#fff1dc', ear: 'point', nose: '#3a2a22', snout: '#fff1dc', tail: 'bush', tip: '#fff' },
  rabbit: { c: '#d9d4cc', b: '#fff', ear: 'long', nose: '#ff8fa3', snout: '#fff' },
  mouse: { c: '#b9b4ba', b: '#f3e4e4', ear: 'biground', nose: '#ff8fa3', snout: '#f3e4e4', tail: 'thin' },
  owl: { c: '#8a6a4a', b: '#e9d7b8', ear: 'tuft', nose: '#f2a93b', snout: null, beak: true },
  snowyowl: { c: '#f6f6fa', b: '#ffffff', ear: 'none', nose: '#f2a93b', snout: null, beak: true, spots: '#b9bccb' },
  raccoon: { c: '#8f9399', b: '#d8d9dc', ear: 'round', nose: '#2f2f38', snout: '#e9e9ec', mask: '#3a3f55', tail: 'ring' },
  frog: { c: '#6cc06a', b: '#d6f0a8', ear: 'none', nose: null, snout: null, frog: true },
  duck: { c: '#f6d84a', b: '#fbe98a', ear: 'none', nose: '#f2a93b', snout: null, duck: true },
  lynx: { c: '#c9a572', b: '#f1e3c6', ear: 'tuftpoint', nose: '#d77a7a', snout: '#f1e3c6', spots: '#8a6a44', tail: 'stub' },
  wolf: { c: '#8b8f9a', b: '#d8dae0', ear: 'point', nose: '#2f2f38', snout: '#d8dae0', tail: 'bush' },
  beaver: { c: '#8a5a36', b: '#d9a877', ear: 'round', nose: '#2f2f38', snout: '#d9a877', tail: 'flat' },
};

// critter(x, y, s, { kind, face: 'happy'|'sad'|'wow'|'sleepy'|'mad'|'scared', flip, arms: 'down'|'up'|'wave', hat, scarf })
export function critter(x, y, s = 1, o = {}) {
  const k = KINDS[o.kind || 'bear'], f = o.face || 'happy';
  const body = o.kind === 'duck' || o.kind === 'snowyowl' || o.kind === 'owl' ? ell(0, -34, 28, 34, k.c) : ell(0, -32, 27, 32, k.c);
  const belly = ell(0, -28, 17, 22, k.b, 0);
  const hy = -72, hr = o.kind === 'owl' || o.kind === 'snowyowl' ? 28 : 27;
  let tail = '';
  if (k.tail === 'bush') tail = path('M18 -14 Q54 -8 50 -52 Q40 -30 22 -34Z', k.c) + (k.tip ? path('M46 -38 Q54 -50 50 -52 Q44 -48 42 -40Z', k.tip, 2) : '');
  if (k.tail === 'ring') tail = ell(34, -22, 14, 22, k.c, 3, 'transform="rotate(30 34 -22)"') + path('M26 -34 l16 8 M24 -22 l18 8', 'none', 4, 'stroke="#3a3f55"');
  if (k.tail === 'thin') tail = path('M20 -8 Q50 0 44 -30', 'none', 3);
  if (k.tail === 'stub') tail = ell(26, -10, 7, 5, k.c);
  if (k.tail === 'flat') tail = ell(32, -10, 18, 8, '#5a4636', 3, 'transform="rotate(-8 32 -10)"') + path('M22 -10 l8 -6 M32 -8 l10 -6 M30 -2 l10 4', 'none', 1.6, 'stroke="#8a7460"');
  let ears = '';
  const e = (px, rot) => ({
    round: circ(px * 20, hy - 22, 9, k.c) + circ(px * 20, hy - 22, 4.5, k.b, 0),
    biground: circ(px * 22, hy - 20, 13, k.c) + circ(px * 22, hy - 20, 7, '#ffb3c1', 0),
    point: path(`M${px * 8} ${hy - 22} L${px * 22} ${hy - 50} L${px * 28} ${hy - 12}Z`, k.c) + path(`M${px * 14} ${hy - 22} L${px * 22} ${hy - 40} L${px * 24} ${hy - 18}Z`, k.b, 0),
    tuftpoint: path(`M${px * 8} ${hy - 22} L${px * 20} ${hy - 54} L${px * 28} ${hy - 12}Z`, k.c) + line(px * 20, hy - 54, px * 20, hy - 64, O, 3),
    long: ell(px * 12, hy - 50, 7.5, 24, k.c, 3, `transform="rotate(${px * 8} ${px * 12} ${hy - 50})"`) + ell(px * 12, hy - 50, 3.5, 16, '#ffb3c1', 0, `transform="rotate(${px * 8} ${px * 12} ${hy - 50})"`),
    tuft: path(`M${px * 8} ${hy - 24} L${px * 22} ${hy - 44} L${px * 26} ${hy - 12}Z`, k.c),
    none: '',
  })[k.ear];
  ears = e(-1) + e(1);
  const head = ell(0, hy, hr, hr - 2, k.c) + (k.snout ? ell(0, hy + 9, 15, 10, k.snout, 0) : '') + (k.mask ? path(`M-24 ${hy - 6} Q0 ${hy - 14} 24 ${hy - 6} L20 ${hy + 6} Q0 ${hy - 2} -20 ${hy + 6}Z`, k.mask, 0) : '') + (k.owlface || k.beak ? circ(-11, hy - 2, 11, k.b, 2) + circ(11, hy - 2, 11, k.b, 2) : '');
  const eye = (px) => {
    const big = k.beak, r = big ? 5.5 : f === 'wow' || f === 'scared' ? 5 : 3.4;
    const ey = big ? hy - 2 : hy - 4;
    if (f === 'sleepy') return path(`M${px - 5} ${ey} q5 4 10 0`, 'none', 2.4);
    return (big || f === 'wow' || f === 'scared' ? circ(px, ey, r + 2, '#fff', 2) : '') + circ(px, ey, r, O, 0) + circ(px - 1.2, ey - 1.6, 1.4, '#fff', 0);
  };
  const ex = k.beak ? 11 : 10;
  let face = eye(-ex) + eye(ex);
  if (k.frog) face = circ(-14, hy - 24, 9, k.c) + circ(14, hy - 24, 9, k.c) + circ(-14, hy - 25, 5, '#fff', 2) + circ(14, hy - 25, 5, '#fff', 2) + circ(-14, hy - 25, 2.6, O, 0) + circ(14, hy - 25, 2.6, O, 0);
  if (k.beak) face += path(`M-5 ${hy + 4} L0 ${hy + 14} L5 ${hy + 4}Z`, k.nose, 2);
  else if (k.duck) face += path(`M-12 ${hy + 6} Q0 ${hy + 2} 12 ${hy + 6} Q10 ${hy + 16} 0 ${hy + 16} Q-10 ${hy + 16} -12 ${hy + 6}Z`, k.nose, 2.5);
  else if (k.nose) face += ell(0, hy + 4, 4.5, 3.4, k.nose, 0);
  const my = hy + (k.duck ? 20 : 12);
  if (!k.beak && !k.duck) face += { happy: path(`M-6 ${my} Q0 ${my + 6} 6 ${my}`, 'none', 2.4), sad: path(`M-6 ${my + 4} Q0 ${my - 2} 6 ${my + 4}`, 'none', 2.4), wow: ell(0, my + 2, 4, 5, '#b8434f', 2), sleepy: path(`M-4 ${my + 1} h8`, 'none', 2.2), mad: path(`M-6 ${my + 3} L6 ${my + 3}`, 'none', 2.4), scared: path(`M-6 ${my + 3} q3 -3 6 0 q3 3 6 0`, 'none', 2.2) }[f] || '';
  if (f === 'mad') face += path(`M-16 ${hy - 12} L-5 ${hy - 7} M16 ${hy - 12} L5 ${hy - 7}`, 'none', 2.8);
  if (f === 'sad') face += path(`M-16 ${hy - 8} L-5 ${hy - 12} M16 ${hy - 8} L5 ${hy - 12}`, 'none', 2.2);
  const cheeks = f === 'happy' && !k.beak ? ell(-17, hy + 6, 4, 2.6, '#ff8fa3', 0, 'opacity=".6"') + ell(17, hy + 6, 4, 2.6, '#ff8fa3', 0, 'opacity=".6"') : '';
  const spots = k.spots ? path('M-18 -52 l4 6 M-6 -56 l2 8 M8 -54 l-2 7 M18 -50 l-4 6 M-14 -36 l4 5 M12 -38 l-4 5', 'none', 2.4, `stroke="${k.spots}"`) : '';
  const feet = ell(-11, -2, 11, 5.5, k.duck || k.beak ? k.nose : k.c, 2.5) + ell(11, -2, 11, 5.5, k.duck || k.beak ? k.nose : k.c, 2.5);
  const arm = (px, up) => ell(px * 29, up ? -52 : -34, 6.5, 14, k.c, 3, `transform="rotate(${px * (up ? 150 : 14)} ${px * 29} ${up ? -52 : -34})"`);
  const A = { down: arm(-1, 0) + arm(1, 0), up: arm(-1, 1) + arm(1, 1), wave: arm(-1, 0) + arm(1, 1) }[o.arms || 'down'];
  const wings = k.beak ? '' : '';
  const scarf = o.scarf ? rect(-18, hy + 20, 36, 9, o.scarf, 2.5, 4) + path('M8 ' + (hy + 26) + ' l3 20 l9 -2 l-4 -19Z', o.scarf, 2.5) : '';
  const hat = o.hat ? path(`M-22 ${hy - 14} Q-22 ${hy - 40} 0 ${hy - 40} Q22 ${hy - 40} 22 ${hy - 14}Z`, o.hat) + rect(-24, hy - 20, 48, 9, o.hatBand || '#fff', 2.5, 4) + circ(0, hy - 42, 5, o.pom || '#fff', 2.5) : '';
  return G(x, y, s, shadow(0, 0, 32, 5) + tail + feet + A + body + belly + spots + ears + head + face + cheeks + scarf + hat + wings, !!o.flip);
}

// ---- props ----
export const logPile = (x, y, s = 1) => G(x, y, s, [0, 1, 2].map((i) => rect(-30 + i * 8, -12 - (i === 2 ? 20 : 0), 60 - i * 16 + (i === 1 ? 0 : 0), 16, '#a8704a', 3, 6)).join('') + circ(-30, -4, 6, '#d9a877', 2));
export const rock = (x, y, s = 1, c = '#a9adb8') => G(x, y, s, shadow(0, 0, 30, 5) + path('M-30 0 Q-34 -26 -10 -30 Q12 -38 28 -18 Q36 -6 30 0Z', c) + path('M-10 -24 q8 -6 16 0', 'none', 2, 'stroke="#fff" opacity=".6"'));
export const crate = (x, y, s = 1, c = '#c98f5c') => G(x, y, s, rect(-30, -26, 60, 26, c, 3, 3) + line(-30, -13, 30, -13, O, 2) + line(-10, -26, -10, 0, O, 2) + line(10, -26, 10, 0, O, 2));
export const basket = (x, y, s = 1, fruit = '') => G(x, y, s, path('M-24 -18 L-20 0 L20 0 L24 -18Z', '#d9a35a') + path('M-20 -10 h40 M-22 -4 h44', 'none', 1.6, 'stroke="#a8702a"') + fruit + path('M-24 -18 Q0 -48 24 -18', 'none', 3));
export const apple = (x, y, s = 1, c = '#e6493f') => G(x, y, s, circ(0, 0, 10, c, 2.5) + path('M0 -9 q2 -6 6 -7', 'none', 2.2, 'stroke="#5a8a3a"') + path('M-5 -4 q2 -3 4 -2', 'none', 1.6, 'stroke="#fff" opacity=".7"'));
export const pumpkin = (x, y, s = 1, c = '#f08a2c') => G(x, y, s, shadow(0, 2, 30, 5) + ell(-14, -16, 18, 18, c) + ell(14, -16, 18, 18, c) + ell(0, -17, 18, 20, '#f6a24a') + path('M0 -37 q2 -8 8 -10', 'none', 4, 'stroke="#5a8a3a"') + path('M-8 -34 q-8 18 0 34 M8 -34 q8 18 0 34', 'none', 1.8, 'stroke="#c96a1c"'));
export const tent = (x, y, s = 1, c = '#4a90d9') => G(x, y, s, shadow(0, 0, 60, 6) + path('M-60 0 L0 -74 L60 0Z', c) + path('M-14 0 L0 -50 L14 0Z', '#2a3a6a', 2.5) + path('M0 -74 L60 0 L24 0Z', '#000', 0, 'opacity=".14"'));
export const campfire = (x, y, s = 1) => G(x, y, s, line(-22, 0, 18, -10, '#7a5236', 8) + line(22, 0, -18, -10, '#8a5a3b', 8) + path('M0 -8 Q-20 -22 -6 -42 Q-2 -30 6 -34 Q4 -48 14 -52 Q28 -30 18 -14 Q10 -6 0 -8Z', '#f2762e') + path('M0 -10 Q-8 -20 0 -30 Q10 -22 6 -12Z', '#ffd84d', 2));
export const bubbleSpeech = (x, y, w, h, inner = '') => G(x, y, 1, rect(-w / 2, -h / 2, w, h, '#fff', 2.5, 12) + inner);
export const boat = (x, y, s = 1, c = '#e6493f', sail = '#fff') => G(x, y, s, path('M-50 -14 L50 -14 L36 10 L-36 10Z', c) + line(0, -14, 0, -78, O, 4) + path('M4 -76 L40 -22 L4 -22Z', sail) + path('M-4 -70 L-30 -22 L-4 -22Z', '#ffe9a0') + path('M0 -78 l10 4 l-10 4Z', '#e6493f', 2));
export const water = (y = 190, a = '#86cdf2', b = '#4c97cf') => vg('gW2', a, b) + `<rect x="-5" y="${y}" width="410" height="${305 - y}" fill="url(#gW2)" stroke="none"/>` + line(-5, y, 405, y, O, 3) + [0, 1, 2, 3, 4, 5, 6].map((i) => path(`M${Math.round(rnd(i + 2) * 360)} ${Math.round(y + 14 + rnd(i + 9) * (270 - y))} q8 -6 16 0 t16 0`, 'none', 2, 'stroke="#fff" opacity=".75"')).join('');
export const lily = (x, y, s = 1) => G(x, y, s, ell(0, 0, 20, 7, '#4fa85a', 2.5) + path('M0 0 L14 -4', 'none', 2) + circ(-4, -5, 4, '#ff9bb8', 1.5));
export const reeds = (x, y, s = 1) => G(x, y, s, [-10, 0, 10].map((p, i) => line(p, 0, p + (i - 1) * 3, -50 - i * 6, '#5a8a3a', 3) + ell(p + (i - 1) * 3, -56 - i * 6, 4, 10, '#8a5a36', 2)).join(''));
export const puddle = (x, y, rx = 40) => ell(x, y, rx, rx * .22, '#7fb6e6', 2.5) + path(`M${x - rx * .5} ${y} q${rx * .2} -3 ${rx * .4} 0`, 'none', 1.6, 'stroke="#fff"');
export const umbrella = (x, y, s = 1, c = '#e6493f') => G(x, y, s, line(0, -10, 0, -70, O, 3) + path('M-40 -70 Q0 -110 40 -70 Q30 -78 20 -70 Q10 -78 0 -70 Q-10 -78 -20 -70 Q-30 -78 -40 -70Z', c));
export const cakeP = (x, y, s = 1, candles = 3) => G(x, y, s, shadow(0, 0, 44, 5) + rect(-38, -24, 76, 24, '#f4c27a', 3, 4) + path('M-38 -24 q10 14 19 0 q10 14 19 0 q10 14 19 0 q10 14 19 0 L38 -34 Q0 -42 -38 -34Z', '#fff', 2.5) + rect(-30, -50, 60, 18, '#ff8fa3', 3, 4) + Array.from({ length: candles }, (_, i) => { const cx = -18 + i * (36 / Math.max(1, candles - 1)); return rect(cx - 2.5, -68, 5, 18, ['#4a90d9', '#f2c94c', '#3fb55f'][i % 3], 2, 1) + path(`M${cx} -70 q-4 -6 0 -12 q4 6 0 12Z`, '#ffb02e', 1.5); }).join(''));
export const bike = (x, y, s = 1, c = '#e6493f') => G(x, y, s, circ(-34, -22, 22, 'none', 4) + circ(34, -22, 22, 'none', 4) + circ(-34, -22, 3, O, 0) + circ(34, -22, 3, O, 0) + path('M-34 -22 L-8 -50 L22 -50 L34 -22 M-8 -50 L2 -22 L-34 -22 M2 -22 L22 -50', 'none', 5, `stroke="${c}"`) + line(-12, -58, -4, -50, O, 5) + path('M22 -50 L28 -66 L40 -68', 'none', 4) + rect(-20, -62, 20, 6, '#3a3f55', 2, 3));
export const moonBig = (x, y, r = 34) => circ(x, y, r * 1.5, '#fff6c8', 0, 'opacity=".25"') + circ(x, y, r, '#fff1a8') + circ(x - 10, y - 6, 6, '#f2dc7a', 0) + circ(x + 12, y + 10, 8, '#f2dc7a', 0) + circ(x + 8, y - 14, 4, '#f2dc7a', 0);
export const stand = (x, y, s = 1, c = '#e6493f') => G(x, y, s, shadow(0, 0, 70, 6) + rect(-56, -50, 112, 50, '#c98f5c', 3, 3) + path('M-66 -50 L-56 -86 L56 -86 L66 -50Z', c) + [0, 1, 2, 3].map((i) => path(`M${-56 + i * 28} -86 L${-66 + i * 33} -50`, 'none', 2, 'stroke="#fff"')).join('') + rect(-50, -44, 100, 8, '#a8704a', 0));
export const bookP = (x, y, s = 1, c = '#4a90d9') => G(x, y, s, rect(-14, -18, 28, 20, c, 2.5, 2) + rect(-12, -16, 22, 4, '#fff', 0) + line(-14, -4, 14, -4, O, 1.5));
export const flag = (x, y, s = 1, c = '#e6493f') => G(x, y, s, line(0, 0, 0, -60, O, 4) + path('M2 -60 L34 -50 L2 -40Z', c, 2.5));
export const star2 = (x, y, r = 8, c = '#ffd84d') => path(`M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3}Z`, c, 2);
export { svg };
