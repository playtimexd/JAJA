// Mathématique — 2e année (PFEQ, 1er cycle) — banque complémentaire m20 → m49.
// Chaque unité a 3 niveaux (1 Facile · 2 Moyen · 3 Difficile) et génère ses questions avec R seulement.
// Les `tip` sont de courtes explications affichées après la réponse. Placement dans les sections: voir ADD en bas.
import * as S from './svg.js';

const T = (fr, en) => ({ fr, en });
const SAY = (fr, en) => ({ text: { fr, en } });
const C = S.COLORS;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
const FONT = 'font-family="system-ui"';
const MINUS = '−';

// ---------- question builders ----------
const Q = (type, key, fr, en, o = {}) => ({ type, key, prompt: T(fr, en), say: SAY(fr, en), ...o });
const tip = (fr, en) => ({ tip: T(fr, en) });
const kp = (key, fr, en, ans, o = {}) => Q('keypad', key, fr, en, { answer: ans, ...o });
// choice with the correct option FIRST (the engine shuffles unless fixedOrder)
const ch = (key, fr, en, opts, o = {}) => Q('choice', key, fr, en, { options: opts, answer: 0, ...o });
const txt = (v) => ({ text: String(v) });
const numCh = (key, fr, en, ans, ds, o = {}) => ch(key, fr, en, [ans, ...ds].map(txt), { cols: 4, ...o });
const pl = (n, s, p = s + 's') => (n > 1 ? p : s); // français: 0 et 1 au singulier

// distinct numeric distractors around `ans`
function dis(R, ans, n, spread, lo = 0, hi = 1000, avoid = []) {
  const seen = new Set([ans, ...avoid]), out = [];
  let g = 0;
  while (out.length < n && g++ < 1000) {
    const v = ans + R.int(-spread, spread);
    if (v >= lo && v <= hi && !seen.has(v)) { seen.add(v); out.push(v); }
  }
  for (let v = lo; out.length < n && v <= hi; v++) if (!seen.has(v)) { seen.add(v); out.push(v); }
  return out;
}
const digitsOf = (n) => String(n).split('').map(Number);
const PEOPLE = [
  { n: 'Léa', g: 'f' }, { n: 'Félix', g: 'm' }, { n: 'Mia', g: 'f' }, { n: 'Zachary', g: 'm' },
  { n: 'Florence', g: 'f' }, { n: 'William', g: 'm' }, { n: 'Émile', g: 'm' }, { n: 'Rosalie', g: 'f' },
  { n: 'Noah', g: 'm' }, { n: 'Alice', g: 'f' }, { n: 'Jacob', g: 'm' }, { n: 'Chloé', g: 'f' },
];
const il = (p) => (p.g === 'f' ? 'elle' : 'il');
const Il = (p) => (p.g === 'f' ? 'Elle' : 'Il');
const he = (p) => (p.g === 'f' ? 'she' : 'he');
const He = (p) => (p.g === 'f' ? 'She' : 'He');
const vow = (n) => /^[AEIOUYÉÈÊ]/.test(n);
const dn = (n) => (vow(n) ? `d’${n}` : `de ${n}`);
const moneyT = (c) => {
  if (c < 100) return T(`${c} ¢`, `${c}¢`);
  if (c % 100 === 0) return T(`${c / 100} $`, `$${c / 100}`);
  const d = Math.floor(c / 100), r = String(c % 100).padStart(2, '0');
  return T(`${d},${r} $`, `$${d}.${r}`);
};
const DAYS = { fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const CIRC = ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠'];
const COLN = { '🔴': ['rouge', 'red'], '🔵': ['bleu', 'blue'], '🟢': ['vert', 'green'], '🟡': ['jaune', 'yellow'], '🟣': ['mauve', 'purple'], '🟠': ['orange', 'orange'] };

// ---------- shared SVG helpers ----------
const text = (x, y, s, size = 20, o = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" fill="${C.ink}" ${FONT} ${o}>${s}</text>`;
// vertical operation, right-aligned digits
function vert(a, b, op) {
  const sa = String(a), sb = String(b), n = Math.max(sa.length, sb.length), cw = 34, w = (n + 2) * cw + 20;
  let out = '';
  const put = (s, y) => [...s].forEach((ch2, i) => { out += text(10 + (n + 2 - s.length + i) * cw + cw / 2, y, ch2, 34); });
  put(sa, 40); put(sb, 82);
  out += text(10 + cw / 2, 82, op, 34);
  out += `<line x1="10" y1="96" x2="${w - 10}" y2="96" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  out += text(10 + (n + 1) * cw + cw / 2, 132, '?', 34, `fill="${C.orange}"`);
  return svg(w, 146, out);
}
// number machine: in → [rule] → out ; '?' allowed
function machine(inT, rule, outT) {
  let o = `<rect x="6" y="30" width="62" height="52" rx="14" fill="${C.light}" stroke="${C.blue}" stroke-width="4"/>${text(37, 66, inT, 28)}`;
  o += `<line x1="70" y1="56" x2="96" y2="56" stroke="${C.ink}" stroke-width="4"/><polygon points="96,46 112,56 96,66" fill="${C.ink}"/>`;
  o += `<rect x="114" y="8" width="130" height="96" rx="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>`;
  o += text(179, 36, '⚙️', 26) + text(179, 84, rule, rule.length > 6 ? 22 : 30);
  o += `<line x1="246" y1="56" x2="272" y2="56" stroke="${C.ink}" stroke-width="4"/><polygon points="272,46 288,56 272,66" fill="${C.ink}"/>`;
  o += `<rect x="290" y="30" width="62" height="52" rx="14" fill="${C.light}" stroke="${C.green}" stroke-width="4"/>${text(321, 66, outT, 28)}`;
  return svg(358, 112, o);
}
// ruler 0..15 cm with one or two bars (a..b)
function rulerBars(bars) {
  const cm = 26, W = 30 + 15 * cm, H = 30 + bars.length * 38 + 66;
  let o = '';
  bars.forEach((b, i) => {
    const y = 8 + i * 38, x = 15 + b.a * cm, w = (b.b - b.a) * cm;
    o += `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${[C.pink, C.blue][i % 2]}" stroke="${C.ink}" stroke-width="2.5"/>`;
    if (b.label) o += text(x + w / 2, y + 21, b.label, 18, 'fill="#fff"');
  });
  const y0 = 16 + bars.length * 38;
  o += `<rect x="5" y="${y0}" width="${W - 10}" height="56" rx="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2.5"/>`;
  for (let i = 0; i <= 15; i++) {
    const x = 15 + i * cm;
    o += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + (i % 5 ? 18 : 26)}" stroke="${C.ink}" stroke-width="2"/>`;
    o += text(x, y0 + 46, i, 14, 'font-weight="600"');
  }
  return svg(W, H, o);
}
// thermometer(s), range -20..40 ; temps = [t...]
function thermo(temps) {
  const per = 4, top = 20, base = top + 60 * per, W = 70 + temps.length * 110;
  let o = '';
  for (let v = -20; v <= 40; v += 5) {
    const y = base - (v + 20) * per, big = v % 10 === 0;
    temps.forEach((_, k) => { const x0 = 40 + k * 110; o += `<line x1="${x0 + 34}" y1="${y}" x2="${x0 + 34 + (big ? 18 : 10)}" y2="${y}" stroke="${C.ink}" stroke-width="2"/>`; });
    if (big) o += text(26, y + 5, `${v}`, 14, 'font-weight="600"');
  }
  temps.forEach((t, k) => {
    const x0 = 40 + k * 110, y = base - (t + 20) * per;
    o += `<rect x="${x0 + 10}" y="${top - 8}" width="24" height="${base - top + 28}" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="3"/>`;
    o += `<circle cx="${x0 + 22}" cy="${base + 24}" r="14" fill="#e63946" stroke="${C.ink}" stroke-width="3"/>`;
    o += `<rect x="${x0 + 17}" y="${y}" width="10" height="${base + 20 - y}" fill="#e63946"/>`;
    if (temps.length > 1) o += text(x0 + 22, base + 64, 'ABC'[k], 22);
  });
  return svg(W, base + 74, o);
}
// n-gon: rotated, optionally jittered (jit = array of [dr, da])
function poly(n, color = C.purple, rot = 0, jit = null) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const [dr, da] = jit ? jit[i] : [0, 0];
    const a = rot + (i / n) * 2 * Math.PI - Math.PI / 2 + da;
    pts.push(`${(70 + (52 + dr) * Math.cos(a)).toFixed(1)},${(70 + (52 + dr) * Math.sin(a)).toFixed(1)}`);
  }
  return svg(140, 140, `<polygon points="${pts.join(' ')}" fill="${color}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
}
const jitter = (R, n) => Array.from({ length: n }, () => [R.int(-6, 4), (R.int(-8, 8) * Math.PI) / 180]);
const COLS5 = [C.purple, C.orange, C.green, C.pink, C.blue];
// a single frieze tile
function tile(kind, color, rot = 0, s = 56) {
  const c = s / 2, r = s / 2 - 5, st = `fill="${color}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"`;
  let body;
  if (kind === 'sq') body = `<rect x="${c - r * 0.8}" y="${c - r * 0.8}" width="${r * 1.6}" height="${r * 1.6}" ${st}/>`;
  else if (kind === 'circ') body = `<circle cx="${c}" cy="${c}" r="${r * 0.85}" ${st}/>`;
  else if (kind === 'tri') body = `<polygon points="${c},${c - r} ${c + r},${c + r * 0.8} ${c - r},${c + r * 0.8}" ${st}/>`;
  else if (kind === 'arrow') body = `<polygon points="${c - r},${c - r * 0.35} ${c + r * 0.1},${c - r * 0.35} ${c + r * 0.1},${c - r * 0.8} ${c + r},${c} ${c + r * 0.1},${c + r * 0.8} ${c + r * 0.1},${c + r * 0.35} ${c - r},${c + r * 0.35}" ${st}/>`;
  else body = text(c, c + 12, '?', 36, `fill="${C.orange}"`);
  return `<g transform="rotate(${rot} ${c} ${c})">${body}</g>`;
}
const tileSvg = (t) => svg(56, 56, tile(t.k, t.c, t.r || 0));
function friezeSvg(tiles, qmark = true) {
  const n = tiles.length + (qmark ? 1 : 0), s = 56, g = 6;
  let o = `<rect x="0" y="0" width="${n * (s + g) + g}" height="${s + 2 * g}" rx="12" fill="${C.light}"/>`;
  tiles.forEach((t, i) => { o += `<g transform="translate(${g + i * (s + g)} ${g})">${tile(t.k, t.c, t.r || 0)}</g>`; });
  if (qmark) o += `<g transform="translate(${g + tiles.length * (s + g)} ${g})"><rect x="3" y="3" width="${s - 6}" height="${s - 6}" rx="10" fill="#fff" stroke="${C.orange}" stroke-width="3" stroke-dasharray="6 5"/>${text(s / 2, s / 2 + 12, '?', 34, `fill="${C.orange}"`)}</g>`;
  return svg(n * (s + g) + g, s + 2 * g, o);
}
// calendar page: dow0 = weekday index of the 1st (0 = Sunday)
function calSvg(monthFr, dow0, days) {
  const cw = 46, ch2 = 36, W = cw * 7 + 12, rows = Math.ceil((dow0 + days) / 7), H = 70 + rows * ch2;
  let o = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="3"/>`;
  o += `<rect x="2" y="2" width="${W - 4}" height="34" rx="14" fill="${C.blue}"/>` + text(W / 2, 28, monthFr, 22, 'fill="#fff"');
  'DLMMJVS'.split('').forEach((d, i) => { o += text(6 + i * cw + cw / 2, 56, d, 16, `fill="${C.purple}"`); });
  for (let d = 1; d <= days; d++) {
    const k = dow0 + d - 1, x = 6 + (k % 7) * cw + cw / 2, y = 62 + Math.floor(k / 7) * ch2 + 24;
    o += text(x, y, d, 19, 'font-weight="600"');
  }
  return svg(W, H, o);
}
function tallySvg(rows) {
  const rh = 52, W = 330, H = rows.length * rh + 12;
  let o = `<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="#fff"/>`;
  rows.forEach((r, i) => {
    const y = 8 + i * rh;
    o += text(30, y + 36, r.label, 28);
    let x = 66;
    for (let g = 0; g < Math.floor(r.value / 5); g++) {
      for (let k = 0; k < 4; k++) o += `<line x1="${x + k * 9}" y1="${y + 8}" x2="${x + k * 9}" y2="${y + 40}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
      o += `<line x1="${x - 5}" y1="${y + 34}" x2="${x + 32}" y2="${y + 12}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
      x += 52;
    }
    for (let k = 0; k < r.value % 5; k++) o += `<line x1="${x + k * 9}" y1="${y + 8}" x2="${x + k * 9}" y2="${y + 40}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  });
  return svg(W, H, o);
}
function tableSvg(rows, head = ['', '#']) {
  const rh = 46, W = 230, H = (rows.length + 1) * rh + 8;
  let o = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="3"/>`;
  o += `<rect x="2" y="2" width="${W - 4}" height="${rh}" rx="10" fill="${C.light}"/>`;
  o += text(60, 34, head[0], 22) + text(168, 34, head[1], 22);
  o += `<line x1="120" y1="2" x2="120" y2="${H - 2}" stroke="${C.ink}" stroke-width="2.5"/>`;
  rows.forEach((r, i) => {
    const y = 2 + (i + 1) * rh;
    o += `<line x1="2" y1="${y}" x2="${W - 2}" y2="${y}" stroke="${C.ink}" stroke-width="2"/>`;
    o += text(60, y + 33, r.label, 28) + text(168, y + 33, r.value, 26);
  });
  return svg(W, H, o);
}
function spinner(cols) {
  const n = cols.length, cx = 70, cy = 70, r = 60, fill = { '🔴': '#e63946', '🔵': '#4f8ef7', '🟢': '#3cc47c', '🟡': '#ffd23f' };
  let o = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    o += `<path d="M${cx},${cy} L${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r},${r} 0 0 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} Z" fill="${fill[cols[i]]}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
  }
  o += `<circle cx="${cx}" cy="${cy}" r="8" fill="${C.ink}"/><polygon points="${cx},${cy - 4} ${cx + 5},${cy - 22} ${cx - 5},${cy - 22}" fill="${C.ink}"/>`;
  return svg(140, 140, o);
}
function tower(layers) {
  const s = 30, W = Math.max(...layers) * s + 16, H = layers.length * s + 16;
  let o = '';
  layers.forEach((n, i) => {
    const y = 8 + i * s, x0 = (W - n * s) / 2;
    for (let k = 0; k < n; k++) o += `<rect x="${x0 + k * s}" y="${y}" width="${s}" height="${s}" fill="${C.orange}" stroke="${C.ink}" stroke-width="2.5" rx="3"/>`;
  });
  return svg(W, H, o);
}
function growSvg(a, d, steps = 3) {
  const s = 22, gap = 22; let x = 8, o = '', H = 0;
  for (let st = 1; st <= steps; st++) {
    const n = a + d * (st - 1), cols = Math.min(n, 3), rows = Math.ceil(n / cols);
    for (let k = 0; k < n; k++) o += `<rect x="${x + (k % cols) * s}" y="${34 + Math.floor(k / cols) * s}" width="${s}" height="${s}" fill="${C.blue}" stroke="${C.ink}" stroke-width="2" rx="3"/>`;
    o += text(x + (cols * s) / 2, 22, `${st}`, 18, `fill="${C.purple}"`);
    H = Math.max(H, 34 + rows * s + 8); x += cols * s + gap;
  }
  return svg(x, H, o);
}
// mirror strip of 10 cells with an axis after column k
function mirrorSvg(k, c) {
  const cs = 44, ox = 8;
  let o = '';
  for (let i = 1; i <= 10; i++) { o += `<rect x="${ox + (i - 1) * cs}" y="10" width="${cs}" height="${cs}" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>` + text(ox + (i - 1) * cs + cs / 2, 82, i, 18); }
  o += `<text x="${ox + (c - 1) * cs + cs / 2}" y="44" font-size="30" text-anchor="middle">⭐</text>`;
  o += `<line x1="${ox + k * cs}" y1="0" x2="${ox + k * cs}" y2="62" stroke="${C.orange}" stroke-width="5" stroke-dasharray="7 5"/>`;
  return svg(ox * 2 + 10 * cs, 92, o);
}
function balance(left, right, leftHeavier) {
  const a = leftHeavier ? 10 : -10;
  let o = `<polygon points="100,150 140,150 120,70" fill="${C.purple}" stroke="${C.ink}" stroke-width="3"/>`;
  o += `<g transform="rotate(${-a} 120 70)"><line x1="20" y1="70" x2="220" y2="70" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/></g>`;
  const ly = 70 + Math.sin((a * Math.PI) / 180) * 100, ry = 70 - Math.sin((a * Math.PI) / 180) * 100;
  const lx = 120 - Math.cos((a * Math.PI) / 180) * 100, rx = 120 + Math.cos((a * Math.PI) / 180) * 100;
  for (const [x, y, e] of [[lx, ly, left], [rx, ry, right]]) {
    o += `<line x1="${x}" y1="${y}" x2="${x - 30}" y2="${y + 40}" stroke="${C.ink}" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + 30}" y2="${y + 40}" stroke="${C.ink}" stroke-width="2"/>`;
    o += `<path d="M${x - 40},${y + 40} L${x + 40},${y + 40} Q${x},${y + 66} ${x - 40},${y + 40} Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>`;
    o += `<text x="${x}" y="${y + 34}" font-size="30" text-anchor="middle">${e}</text>`;
  }
  return svg(240, 200, o);
}

// ---------- units registry ----------
const defs = [];
const def = (sec, icon, title, pfeq, generate) => defs.push({ sec, icon, title, pfeq, generate });
const fmtT = (h, m) => (m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, '0')}`);

// =====================================================================================
// NOMBRES
// =====================================================================================
const PN = ['unités', 'dizaines', 'centaines'], PE = ['ones', 'tens', 'hundreds'];
def('nombres', '🔟', T('La valeur d’un chiffre', 'The value of a digit'), 'Arithmétique — valeur de position, décomposition, nombres < 1000', (level, R) => {
  const len = level === 1 ? 2 : 3;
  const dnum = (l = len) => { for (;;) { const ds = Array.from({ length: l }, () => R.int(1, 9)); if (new Set(ds).size === l) return Number(ds.join('')); } };
  const mk = (l, idx, d, forbid) => {
    const ds = Array.from({ length: l }, () => R.int(1, 9)); ds[idx] = d;
    if (forbid != null && ds[forbid] === d) ds[forbid] = (d % 9) + 1;
    return Number(ds.join(''));
  };
  const k = R.pick(level === 1 ? [0, 2, 3, 4, 6] : level === 2 ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 6, 7]);
  if (k === 0) {
    const n = dnum(), idx = R.int(0, len - 2), pos = len - 1 - idx, d = digitsOf(n)[idx], v = d * 10 ** pos;
    const ds = R.sample([...new Set([d, d * 10, d * 100, n])].filter((x) => x !== v), 3);
    return numCh(`vd${n}_${d}`, `Dans ${n}, quelle est la valeur du chiffre ${d}?`, `In ${n}, what is the value of the digit ${d}?`, v, ds, { stimulus: { text: String(n) }, ...tip(`Le ${d} est à la place des ${PN[pos]} : ${d} ${PN[pos]} valent ${v}.`, `The ${d} is in the ${PE[pos]} place: ${d} ${PE[pos]} is worth ${v}.`) });
  }
  if (k === 1) {
    const n = R.int(120, 999), t = Math.floor(n / 10);
    const ds = R.sample([...new Set([Math.floor(n / 10) % 10, Math.floor(n / 100), t + 1, t - 1, n % 100])].filter((x) => x !== t), 3);
    return numCh(`td${n}`, `Combien de dizaines y a-t-il en tout dans ${n}?`, `How many tens are there in all in ${n}?`, t, ds, { stimulus: { text: String(n) }, ...tip(`${n} = ${t} dizaines et ${n % 10} ${pl(n % 10, 'unité')}. Les centaines comptent aussi : 1 centaine = 10 dizaines.`, `${n} = ${t} tens and ${n % 10} ${n % 10 === 1 ? 'one' : 'ones'}. Hundreds count too: 1 hundred = 10 tens.`) });
  }
  if (k === 2) {
    let parts;
    if (level === 1) { const t = R.int(1, 9), u = R.chance(0.2) ? 0 : R.int(1, 9); parts = [0, t, u]; }
    else { const h = R.int(1, 9); parts = [h, R.chance(0.35) ? 0 : R.int(1, 9), R.chance(0.35) ? 0 : R.int(1, 9)]; }
    const n = parts[0] * 100 + parts[1] * 10 + parts[2];
    const W = [[parts[0], 'centaine', 'hundred'], [parts[1], 'dizaine', 'ten'], [parts[2], 'unité', 'one']];
    let used = level === 1 ? W.slice(1) : W.filter((w) => w[0] > 0 || level === 2);
    if (level === 3) used = R.shuffle(W.filter((w) => w[0] > 0));
    if (used.length < 2) used = W.filter((w) => w[0] > 0);
    const f = (w) => `${w[0]} ${pl(w[0], w[1])}`, e = (w) => `${w[0]} ${w[0] === 1 ? w[2] : w[2] + 's'}`;
    const lst = (arr, fn, and) => (arr.length === 1 ? fn(arr[0]) : arr.slice(0, -1).map(fn).join(', ') + ` ${and} ` + fn(arr[arr.length - 1]));
    return kp(`wd${n}_${used.map((w) => w[1][0]).join('')}`, 'Quel nombre est-ce?', 'Which number is it?', n, { stimulus: { text: T(lst(used, f, 'et'), lst(used, e, 'and')) }, ...tip(parts.includes(0) && level > 1 ? 'Un zéro veut dire « aucune dizaine » (ou aucune unité) : on le garde dans le nombre.' : 'Chaque chiffre vaut selon sa place : on les écrit côte à côte, centaines, dizaines, puis unités.', parts.includes(0) && level > 1 ? 'A zero means “no tens” (or no ones): we keep it in the number.' : 'Each digit’s value depends on its place: write them side by side, hundreds, tens, then ones.') });
  }
  if (k === 3) {
    const t = R.int(0, len - 1), d = R.int(1, 9), name = PN[len - 1 - t];
    const ans = mk(len, t, d, null), set = new Set([ans]);
    let g = 0;
    while (set.size < 4 && g++ < 300) { let p = R.int(0, len - 1); if (p === t) p = (p + 1) % len; set.add(mk(len, p, d, t)); }
    const opts = [...set];
    if (opts.length >= 3) return ch(`pl${[...set].sort().join('_')}_${d}${t}`, `Quel nombre a le chiffre ${d} à la place des ${name}?`, `Which number has the digit ${d} in the ${PE[len - 1 - t]} place?`, opts.map(txt), { cols: 4, ...tip(`Les unités sont tout à droite, puis les dizaines, puis les centaines. Cherche le ${d} à la place des ${name}.`, `Ones are on the far right, then tens, then hundreds. Look for the ${d} in the ${PE[len - 1 - t]} place.`) });
  }
  if (k === 4) {
    const l = level === 1 ? 2 : 3, set = new Set();
    while (set.size < l) set.add(level === 3 && set.size === 0 && R.chance(0.6) ? 0 : R.int(1, 9));
    const ds = [...set], big = R.chance(0.5);
    const asc = ds.slice().sort((a, b) => a - b), desc = asc.slice().reverse();
    let arr = big ? desc : asc;
    if (!big && arr[0] === 0) arr = [arr[1], 0, ...arr.slice(2)];
    const ans = Number(arr.join(''));
    return kp(`mm${ds.join('')}${big}`, big ? 'Quel est le plus grand nombre que tu peux former avec ces chiffres?' : 'Quel est le plus petit nombre que tu peux former avec ces chiffres?', big ? 'What is the biggest number you can make with these digits?' : 'What is the smallest number you can make with these digits?', ans, { stimulus: { text: R.shuffle(ds).join('   ') }, ...tip(big ? 'Pour le plus grand : le plus grand chiffre à la place la plus forte (à gauche).' : 'Pour le plus petit : le plus petit chiffre à gauche, mais un nombre ne commence pas par 0.', big ? 'For the biggest: put the biggest digit in the leftmost place.' : 'For the smallest: smallest digit on the left, but a number can’t start with 0.') });
  }
  if (k === 5) {
    const d = R.int(1, 9), nums = [];
    const other = () => R.pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== d));
    for (let p = 0; p < 3; p++) for (let i = 0; i < 2; i++) {
      let v, g = 0;
      do { const ds = [other(), other(), other()]; if (ds[0] === 0) ds[0] = d === 1 ? 2 : 1; ds[2 - p] = d; v = Number(ds.join('')); } while (nums.some((x) => x.v === v) && g++ < 50);
      nums.push({ v, bin: p });
    }
    return Q('sort', `vs${d}_${nums.map((x) => x.v).sort().join('')}`, `Classe les nombres selon la valeur du chiffre ${d}.`, `Sort the numbers by the value of the digit ${d}.`, { bins: [{ text: String(d) }, { text: String(d * 10) }, { text: String(d * 100) }], items: R.shuffle(nums).map((x) => ({ text: String(x.v), bin: x.bin })), ...tip(`Le ${d} vaut ${d}, ${d * 10} ou ${d * 100} selon sa place.`, `The ${d} is worth ${d}, ${d * 10} or ${d * 100} depending on its place.`) });
  }
  if (k === 6) {
    const n = level === 1 ? dnum(2) : dnum(3), ds = digitsOf(n), len2 = ds.length;
    const val = (i) => ds[i] * 10 ** (len2 - 1 - i);
    const right = ds.map((_, i) => val(i)).join(' + ');
    const swap = ds.map((d, i) => d * 10 ** i).reverse().join(' + ');
    const flat = ds.join(' + '), allBut = ds.map((d, i) => (i === len2 - 1 ? d : d * 10 ** (len2 - 1 - i + 1 > 100 ? 1 : len2 - i))).join(' + ');
    const cands = [...new Set([swap, flat, allBut])].filter((x) => x !== right);
    return ch(`ex${n}`, `Quelle égalité décompose bien ${n}?`, `Which sum breaks ${n} apart correctly?`, [right, ...R.sample(cands, 3)].map((s) => ({ text: `${n} = ${s}` })), { cols: 1, ...tip(`${n} se décompose selon la valeur de chaque chiffre : ${right}.`, `${n} breaks apart by the value of each digit: ${right}.`) });
  }
  const h = R.int(1, 7), t = R.int(10, 19), u = R.int(0, 9);
  const ans = h * 100 + t * 10 + u;
  return kp(`rg${h}_${t}_${u}`, `Quel nombre est-ce? ${h} centaines, ${t} dizaines et ${u} unités.`, `Which number is it? ${h} hundreds, ${t} tens and ${u} ones.`, ans, { tip: T('10 dizaines font 1 centaine : regroupe d’abord les dizaines.', '10 tens make 1 hundred: regroup the tens first.') });
});

def('nombres', '↔️', T('Avant, après, entre', 'Before, after, between'), 'Arithmétique — suite des nombres, +10 −10 +100 −100, droite numérique', (level, R) => {
  const lo = level === 1 ? 11 : 101, hi = level === 1 ? 98 : level === 2 ? 898 : 999;
  const base = () => R.int(lo, hi);
  const k = R.pick(level === 1 ? [0, 1, 2, 3, 6, 7] : [0, 1, 2, 3, 4, 5, 6, 7]);
  if (k === 0) { let n = base(); if (R.chance(0.4)) n = Math.floor(n / 10) * 10 + 9; return kp(`ap${n}`, `Quel nombre vient juste après ${n}?`, `Which number comes right after ${n}?`, n + 1, tip(`Après ${n}, on ajoute 1 : ${n + 1}.`, `After ${n}, add 1: ${n + 1}.`)); }
  if (k === 1) { let n = base(); if (R.chance(0.4)) n = Math.floor(n / 10) * 10; return kp(`av${n}`, `Quel nombre vient juste avant ${n}?`, `Which number comes right before ${n}?`, n - 1, tip(`Avant ${n}, on enlève 1 : ${n - 1}.`, `Before ${n}, take away 1: ${n - 1}.`)); }
  if (k === 2) { let n = base(); if (R.chance(0.35)) n = Math.floor(n / 10) * 10 + 9; return kp(`en${n}`, `Quel nombre est entre ${n} et ${n + 2}?`, `Which number is between ${n} and ${n + 2}?`, n + 1, tip(`${n}, ${n + 1}, ${n + 2} : le nombre du milieu est ${n + 1}.`, `${n}, ${n + 1}, ${n + 2}: the middle number is ${n + 1}.`)); }
  if (k === 3) {
    const n = base(), up = R.chance(0.5), a = up ? n + 10 : n - 10;
    return kp(`t10_${n}${up}`, up ? `Quel nombre est 10 de plus que ${n}?` : `Quel nombre est 10 de moins que ${n}?`, up ? `Which number is 10 more than ${n}?` : `Which number is 10 less than ${n}?`, a, tip('Quand on ajoute ou enlève 10, seul le chiffre des dizaines change (de 1).', 'When you add or take away 10, only the tens digit changes (by 1).'));
  }
  if (k === 4) {
    const n = R.int(1, 8) * 100 + R.int(0, 99), up = R.chance(0.5), a = up ? n + 100 : n - 100;
    return kp(`t100_${n}${up}`, up ? `Quel nombre est 100 de plus que ${n}?` : `Quel nombre est 100 de moins que ${n}?`, up ? `Which number is 100 more than ${n}?` : `Which number is 100 less than ${n}?`, a, tip('Quand on ajoute ou enlève 100, seul le chiffre des centaines change (de 1).', 'When you add or take away 100, only the hundreds digit changes (by 1).'));
  }
  if (k === 5) {
    const x = R.chance(0.6) ? R.int(1, 8) * 100 + R.int(95, 98) : base(), seq = [x, x + 1, x + 2, x + 3, x + 4], h = R.int(1, 3);
    return kp(`cs${x}_${h}`, 'Quel nombre manque?', 'Which number is missing?', seq[h], { stimulus: { text: seq.map((v, i) => (i === h ? '?' : v)).join(',  ') }, ...tip('Chaque nombre est 1 de plus que le précédent. Attention quand on passe à la centaine suivante !', 'Each number is 1 more than the one before. Careful when you reach the next hundred!') });
  }
  if (k === 6) {
    const up = R.chance(0.5);
    if (level === 1) { const x = R.int(1, 8) * 10, a = up ? x + 10 : x - 10; return Q('numberline', `nl10_${x}${up}`, up ? `Touche le nombre qui est 10 de plus que ${x}.` : `Touche le nombre qui est 10 de moins que ${x}.`, up ? `Tap the number that is 10 more than ${x}.` : `Tap the number that is 10 less than ${x}.`, { min: 0, max: 100, step: 10, answer: a, ...tip('Sur la droite, on avance (ou recule) d’un saut de 10.', 'On the line, jump forward (or back) by 10.') }); }
    if (level === 2) { const x = R.int(2, 8) * 100, a = up ? x + 100 : x - 100; return Q('numberline', `nl100_${x}${up}`, up ? `Touche le nombre qui est 100 de plus que ${x}.` : `Touche le nombre qui est 100 de moins que ${x}.`, up ? `Tap the number that is 100 more than ${x}.` : `Tap the number that is 100 less than ${x}.`, { min: 0, max: 1000, step: 100, answer: a, ...tip('Sur la droite, on avance (ou recule) d’un saut de 100.', 'On the line, jump forward (or back) by 100.') }); }
    const x = R.int(3, 7) * 10, a = up ? x + 20 : x - 20;
    return Q('numberline', `nl20_${x}${up}`, up ? `Touche le nombre qui est 20 de plus que ${x}.` : `Touche le nombre qui est 20 de moins que ${x}.`, up ? `Tap the number that is 20 more than ${x}.` : `Tap the number that is 20 less than ${x}.`, { min: 0, max: 100, step: 10, answer: a, ...tip('20 = 2 dizaines : fais deux sauts de 10.', '20 = 2 tens: make two jumps of 10.') });
  }
  const after = R.chance(0.5);
  if (after) { const n = Math.floor(base() / 10) * 10 + 9; return numCh(`ba${n}`, `Quel nombre vient juste après ${n}?`, `Which number comes right after ${n}?`, n + 1, [n + 10, n + 2, n - 1], tip(`Après ${n} : ${n + 1} (on change de dizaine).`, `After ${n}: ${n + 1} (we move to the next ten).`)); }
  const n = Math.floor(base() / 10) * 10;
  return numCh(`bb${n}`, `Quel nombre vient juste avant ${n}?`, `Which number comes right before ${n}?`, n - 1, [n - 10, n + 1, n - 9], tip(`Avant ${n} : ${n - 1}.`, `Before ${n}: ${n - 1}.`));
});

def('nombres', '🦘', T('Compter par bonds', 'Skip counting'), 'Arithmétique — dénombrer par bonds (2, 5, 10, …), compter à rebours', (level, R) => {
  const S = R.pick(level === 1 ? [2, 5, 10] : level === 2 ? [2, 3, 4, 5, 10] : [3, 4, 5, 6, 25, 50]);
  const A = level === 1 ? S * R.int(0, 6) : level === 2 ? R.int(0, 40) : R.int(0, 150);
  const k = R.pick(level === 1 ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 5]);
  if (k === 0) { const i = R.int(3, level === 3 ? 8 : 6); return kp(`kb${A}_${S}_${i}`, `Je compte par ${S} en partant de ${A}. Quel est le ${i}${i === 1 ? 'er' : 'e'} nombre que je dis?`, `I count by ${S}s starting at ${A}. What is number ${i} that I say?`, A + (i - 1) * S, tip(`${A} est le 1er nombre. Fais ${i - 1} bonds de ${S} : ${A} + ${i - 1} × ${S}.`, `${A} is the 1st number. Make ${i - 1} jumps of ${S}.`)); }
  if (k === 1) { const j = R.int(2, 9); return kp(`nb${A}_${S}_${j}`, `Combien de bonds de ${S} faut-il pour aller de ${A} à ${A + j * S}?`, `How many jumps of ${S} to go from ${A} to ${A + j * S}?`, j, tip(`On compte : ${A}, ${A + S}, ${A + 2 * S}… jusqu’à ${A + j * S}.`, `We count ${A}, ${A + S}, ${A + 2 * S}… up to ${A + j * S}.`)); }
  if (k === 2) {
    const j = R.int(2, 9), ans = A + j * S;
    const cands = [...new Set([ans - 1, ans + 1, ans - 2, ans + 2, ans + S + 1, ans - S - 1, ans + 3, ans - 3])].filter((v) => v >= 0 && (v - A) % S !== 0);
    return numCh(`ch${A}_${S}_${j}`, `Je compte par ${S} en partant de ${A}. Quel nombre vais-je dire?`, `I count by ${S}s starting at ${A}. Which number will I say?`, ans, R.sample(cands, 3), { tip: T(`Les nombres de la suite sont ${A}, ${A + S}, ${A + 2 * S}, ${A + 3 * S}…`, `The numbers are ${A}, ${A + S}, ${A + 2 * S}, ${A + 3 * S}…`) });
  }
  if (k === 3) {
    const mem = new Set(), non = new Set();
    while (mem.size < 3) mem.add(A + R.int(1, 9) * S);
    let g = 0;
    while (non.size < 3 && g++ < 300) { const v = A + R.int(1, 9 * S); if ((v - A) % S !== 0 && !mem.has(v)) non.add(v); }
    const items = R.shuffle([...[...mem].map((v) => ({ v, bin: 0 })), ...[...non].map((v) => ({ v, bin: 1 }))]);
    return Q('sort', `sb${A}_${S}_${items.map((x) => x.v).sort((a, b) => a - b).join(',')}`, `Je compte par ${S} en partant de ${A}. Classe les nombres.`, `I count by ${S}s starting at ${A}. Sort the numbers.`, { bins: [{ text: T('Je le dis', 'I say it'), emoji: '🗣️' }, { text: T('Je ne le dis pas', 'I don’t say it'), emoji: '🤐' }], items: items.map((x) => ({ text: String(x.v), bin: x.bin })), ...tip(`On dit ${A}, ${A + S}, ${A + 2 * S}… : chaque nombre est ${S} de plus.`, `We say ${A}, ${A + S}, ${A + 2 * S}…: each number is ${S} more.`) });
  }
  if (k === 4) {
    const per = R.pick(level === 1 ? [2, 5, 10] : level === 2 ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 10, 25]), n = R.int(3, 10);
    const OB = {
      2: [['🦉', `Combien d’yeux ont ${n} hiboux?`, `How many eyes do ${n} owls have?`], ['🧤', `Combien de mitaines y a-t-il dans ${n} paires?`, `How many mittens are there in ${n} pairs?`]],
      3: [['🔺', `Combien de côtés ont ${n} triangles?`, `How many sides do ${n} triangles have?`]],
      4: [['🐈', `Combien de pattes ont ${n} chats?`, `How many legs do ${n} cats have?`], ['🚗', `Combien de roues ont ${n} autos?`, `How many wheels do ${n} cars have?`]],
      5: [['🖐️', `Combien de doigts y a-t-il sur ${n} mains?`, `How many fingers are there on ${n} hands?`], ['🪙', `Combien de cents y a-t-il dans ${n} pièces de 5 ¢?`, `How many cents are there in ${n} 5¢ coins?`]],
      10: [['🪙', `Combien de cents y a-t-il dans ${n} pièces de 10 ¢?`, `How many cents are there in ${n} 10¢ coins?`], ['🔟', `Combien de dizaines… non : combien d’unités y a-t-il dans ${n} dizaines?`, `How many ones are there in ${n} tens?`]],
      25: [['🪙', `Combien de cents y a-t-il dans ${n} pièces de 25 ¢?`, `How many cents are there in ${n} 25¢ coins?`]],
    };
    const [e, fr, en] = R.pick(OB[per].filter((o) => !o[1].includes('non :')));
    return kp(`ob${per}_${n}${e}`, fr, en, per * n, { stimulus: { emoji: e }, ...tip(`Compte par ${per} : ${per}, ${per * 2}, ${per * 3}… (${n} bonds).`, `Count by ${per}s: ${per}, ${per * 2}, ${per * 3}… (${n} jumps).`) });
  }
  const S2 = R.pick(level === 2 ? [2, 5, 10] : [3, 4, 5, 10, 25]), m = R.int(8, 14), top = S2 * m, i = R.int(3, 6);
  return kp(`rv${top}_${S2}_${i}`, `Je compte à rebours par ${S2} en partant de ${top}. Quel est le ${i}e nombre que je dis?`, `I count backwards by ${S2}s starting at ${top}. What is number ${i} that I say?`, top - (i - 1) * S2, tip(`À rebours, on enlève ${S2} à chaque bond : ${top}, ${top - S2}, ${top - 2 * S2}…`, `Backwards, we take away ${S2} each jump: ${top}, ${top - S2}, ${top - 2 * S2}…`));
});

def('nombres', '🧩', T('Régularités', 'Patterns and rules'), 'Arithmétique — régularités, suites, règle d’une suite, motifs répétés et croissants', (level, R) => {
  const EM = ['🔴', '🔵', '🟢', '🟡', '⭐', '🌙', '❤️', '🍎', '🐟', '🌸'];
  const k = R.pick(level === 1 ? [0, 0, 1, 3, 3] : level === 2 ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5]);
  const repeats = (core, seq) => seq.every((x, i) => x === core[i % core.length]);
  if (k === 0 || k === 1) {
    const L = R.pick(level === 1 ? [2, 3] : [2, 3, 4]), ems = R.sample(EM, 3);
    let core = Array.from({ length: L }, () => R.pick(ems));
    while (new Set(core).size < 2 || (L === 4 && core[0] === core[2] && core[1] === core[3])) core = Array.from({ length: L }, () => R.pick(ems));
    const shown = Array.from({ length: L * 2 + (k === 0 ? 1 : 2) }, (_, i) => core[i % L]);
    if (k === 0) {
      const opts = [core];
      let g = 0;
      while (opts.length < 3 && g++ < 200) { const c = Array.from({ length: R.pick([2, 3]) }, () => R.pick(ems)); if (!repeats(c, shown) && !opts.some((o) => o.join('') === c.join(''))) opts.push(c); }
      if (opts.length === 3) return ch(`mo${shown.join('')}`, 'Quelle partie se répète?', 'Which part repeats?', opts.map((c) => ({ text: c.join(' ') })), { stimulus: { text: shown.join(' ') + ' …' }, cols: 1, ...tip('Le motif qui se répète, c’est le plus petit groupe qui revient toujours dans le même ordre.', 'The repeating part is the smallest group that comes back in the same order.') });
    }
    if (k === 1) {
      const n = level === 1 ? R.int(shown.length + 1, 9) : level === 2 ? R.int(9, 15) : R.int(14, 30);
      const ans = core[(n - 1) % L], opts = [...new Set([ans, ...ems, ...core])];
      return ch(`po${shown.join('')}_${n}`, `Quelle est la figure numéro ${n}?`, `What is shape number ${n}?`, opts.slice(0, 4).map((e) => ({ emoji: e })), { stimulus: { text: shown.join(' ') + ' …' }, cols: 4, ...tip(`Le motif a ${L} figures. La figure ${n} est à la place ${((n - 1) % L) + 1} du motif.`, `The pattern has ${L} shapes. Shape ${n} is at place ${((n - 1) % L) + 1} of the pattern.`) });
    }
  }
  if (k === 2) {
    const a = R.int(1, 4), d = R.int(1, level === 3 ? 4 : 3), n = level === 2 ? 4 : R.int(5, 7);
    return kp(`gr${a}_${d}_${n}`, `Combien de carrés y aura-t-il à l’étape ${n}?`, `How many squares will there be at step ${n}?`, a + d * (n - 1), { stimulus: { svg: growSvg(a, d) }, ...tip(`On part de ${a} ${pl(a, 'carré')} et on en ajoute ${d} à chaque étape.`, `We start with ${a} ${a === 1 ? 'square' : 'squares'} and add ${d} at each step.`) });
  }
  if (k === 3) {
    const d = R.pick(level === 1 ? [2, 3, 5, 10] : [2, 3, 4, 5, 6, 10]), up = R.chance(0.7);
    const s0 = up ? R.int(0, 20) : R.int(d * 5, d * 5 + 40), seq = Array.from({ length: 5 }, (_, i) => s0 + (up ? d : -d) * i);
    const word = (x) => T(up ? `On ajoute ${x}.` : `On enlève ${x}.`, up ? `Add ${x}.` : `Take away ${x}.`);
    const other = (x) => T(up ? `On enlève ${x}.` : `On ajoute ${x}.`, up ? `Take away ${x}.` : `Add ${x}.`);
    const opts = [word(d), word(d + 1), word(d * 2), other(d)].map((t) => ({ text: t }));
    return ch(`ru${seq.join(',')}`, 'Quelle est la règle de cette suite?', 'What is the rule of this sequence?', opts, { stimulus: { text: seq.join(',  ') }, cols: 2, ...tip(`Regarde l’écart entre deux nombres de suite : ${Math.abs(seq[1] - seq[0])}.`, `Look at the gap between two numbers in a row: ${Math.abs(seq[1] - seq[0])}.`) });
  }
  if (k === 4) {
    const d = R.pick([2, 3, 4, 5, 10]), s0 = R.int(0, 30), seq = Array.from({ length: 6 }, (_, i) => s0 + d * i), bad = R.int(1, 5);
    let wrong = seq[bad] + R.pick([-1, 1, 2, -2]); while (seq.includes(wrong) || wrong < 0) wrong = seq[bad] + R.pick([-1, 1, 3, -3, 4]);
    const shown = seq.slice(); shown[bad] = wrong;
    const others = R.sample(shown.filter((_, i) => i !== bad), 3);
    return numCh(`er${shown.join(',')}`, 'Quel nombre ne suit pas la règle?', 'Which number does not follow the rule?', wrong, others, { stimulus: { text: shown.join(',  ') }, tip: T(`La règle est « on ajoute ${d} ». Après ${shown[bad - 1]}, on attend ${seq[bad]}.`, `The rule is “add ${d}”. After ${shown[bad - 1]} we expect ${seq[bad]}.`) });
  }
  const d = R.int(2, 5), c = R.int(0, 4), n = R.int(level === 2 ? 5 : 7, level === 2 ? 8 : 12);
  const rows = [1, 2, 3].map((i) => ({ label: String(i), value: String(d * i + c) }));
  return kp(`tb${d}_${c}_${n}`, `Quel nombre va avec l’étape ${n}?`, `Which number goes with step ${n}?`, d * n + c, { stimulus: { svg: tableSvg(rows, [T('Étape', 'Step').fr, '#']) }, ...tip(`Le nombre augmente de ${d} à chaque étape.`, `The number grows by ${d} each step.`) });
});

def('nombres', '🎯', T('Arrondir et estimer', 'Rounding and estimating'), 'Arithmétique — arrondir à la dizaine, estimer une somme ou une différence', (level, R) => {
  const rnd = (n, b = 10) => Math.round(n / b + 1e-9) * b; // .5 monte
  const k = R.pick(level === 1 ? [0, 0, 1, 2] : level === 2 ? [0, 1, 2, 3, 4] : [0, 3, 4, 5, 6]);
  const noFive = (n) => n % 10 !== 5;
  if (k === 0) {
    let n = R.int(11, 98), g = 0;
    while ((n % 10 === 0 || (level === 1 && !noFive(n))) && g++ < 60) n = R.int(11, 98);
    const fl = Math.floor(n / 10) * 10, ans = rnd(n);
    return numCh(`rd${n}`, `Arrondis ${n} à la dizaine la plus proche.`, `Round ${n} to the nearest ten.`, ans, [...new Set([fl, fl + 10, fl - 10, fl + 20])].filter((v) => v !== ans).slice(0, 3), { cols: 4, ...tip(`${n} est entre ${fl} et ${fl + 10}. Si le chiffre des unités est 5 ou plus, on monte à ${fl + 10}; sinon on descend à ${fl}.`, `${n} is between ${fl} and ${fl + 10}. If the ones digit is 5 or more, round up; otherwise round down.`) });
  }
  if (k === 1) {
    let n = R.int(11, 94); if (n % 10 === 0 || (level === 1 && n % 10 === 5)) n++;
    return Q('numberline', `rn${n}`, `Touche la dizaine la plus proche de ${n}.`, `Tap the ten closest to ${n}.`, { min: 0, max: 100, step: 10, answer: rnd(n), ...tip(`Regarde si ${n} est plus près de ${Math.floor(n / 10) * 10} ou de ${Math.floor(n / 10) * 10 + 10}.`, `See whether ${n} is closer to ${Math.floor(n / 10) * 10} or ${Math.floor(n / 10) * 10 + 10}.`) });
  }
  if (k === 2) {
    const t = R.int(2, 8) * 10; let inn = R.int(t - 4, t + 4); if (inn === t) inn = t + R.pick([-3, -2, -1, 1, 2, 3]); const set = new Set([inn]);
    while (set.size < 4) { const v = R.int(t - 25, t + 25); if (Math.abs(v - t) >= 6 && v > 0) set.add(v); }
    return ch(`qa${t}_${[...set].join('')}`, `Quel nombre peut être arrondi à ${t}?`, `Which number can be rounded to ${t}?`, [...set].map(txt), { cols: 4, ...tip(`Les nombres de ${t - 5} à ${t + 4} s’arrondissent à ${t}.`, `Numbers from ${t - 5} to ${t + 4} round to ${t}.`) });
  }
  if (k === 3 || k === 5) {
    const sub = k === 5, b = level === 3 ? 10 : 10;
    let a = R.int(level === 3 ? 100 : 12, level === 3 ? 600 : 88), c = R.int(level === 3 ? 100 : 12, level === 3 ? 300 : 80);
    if (sub && a < c) [a, c] = [c, a];
    if (sub && a - c < 20) a += 30;
    if (a % 10 === 5 || c % 10 === 5) a++;
    const est = sub ? rnd(a, b) - rnd(c, b) : rnd(a, b) + rnd(c, b);
    const ds = [...new Set([est + 10, est - 10, est + 20, est - 20])].filter((v) => v > 0 && v !== est);
    return numCh(`es${a}${sub ? '-' : '+'}${c}`, sub ? `Estime ${a} ${MINUS} ${c}. Quel nombre est le plus près?` : `Estime ${a} + ${c}. Quel nombre est le plus près?`, sub ? `Estimate ${a} ${MINUS} ${c}. Which number is closest?` : `Estimate ${a} + ${c}. Which number is closest?`, est, R.sample(ds, 3), { stimulus: { text: `${a} ${sub ? MINUS : '+'} ${c} ≈ ?` }, tip: T(`On arrondit chaque nombre à la dizaine : ${rnd(a, b)} ${sub ? MINUS : '+'} ${rnd(c, b)} = ${est}.`, `Round each number to the nearest ten: ${rnd(a, b)} ${sub ? MINUS : '+'} ${rnd(c, b)} = ${est}.`) });
  }
  if (k === 4) {
    let n = R.int(23, 996); if (n % 10 === 0) n++; const ten = rnd(n);
    return kp(`rk${n}`, `Arrondis ${n} à la dizaine la plus proche.`, `Round ${n} to the nearest ten.`, ten, tip(`Regarde les unités de ${n} : ${n % 10 >= 5 ? '5 ou plus, on monte' : 'moins de 5, on descend'}.`, `Look at the ones of ${n}: ${n % 10 >= 5 ? '5 or more, round up' : 'less than 5, round down'}.`));
  }
  let n = R.int(120, 949); if (n % 100 === 0) n++;
  return kp(`rc${n}`, `Arrondis ${n} à la centaine la plus proche.`, `Round ${n} to the nearest hundred.`, rnd(n, 100), tip(`Regarde le chiffre des dizaines de ${n} : ${Math.floor(n / 10) % 10 >= 5 ? '5 ou plus, on monte à la centaine suivante' : 'moins de 5, on garde la centaine'}.`, `Look at the tens digit of ${n}: ${Math.floor(n / 10) % 10 >= 5 ? '5 or more, round up' : 'less than 5, keep the hundred'}.`));
});

// =====================================================================================
// CALCUL
// =====================================================================================
def('calcul', '❓', T('Le nombre manquant', 'The missing number'), 'Opérations — équivalences, terme manquant dans une addition ou une soustraction', (level, R) => {
  let a, b;
  if (level === 1) { a = R.int(2, 12); b = R.int(2, 9); }
  else if (level === 2) { a = R.int(11, 89); b = R.chance(0.5) ? R.int(1, 9) * 10 : R.int(2, 9); }
  else { a = R.int(10, 80) * 10 + (R.chance(0.4) ? R.int(1, 9) : 0); b = R.pick([R.int(1, 9) * 10, R.int(1, 9) * 100, R.int(2, 9)]); }
  const mx = level === 1 ? 20 : level === 2 ? 100 : 1000;
  if (a + b > mx) { b = Math.max(2, mx - a - R.int(0, 5)); if (a + b > mx) a = mx - b; }
  const c = a + b;
  const k = R.pick(level === 1 ? [0, 1, 2, 3, 5, 6] : level === 2 ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 7]);
  const Qm = 'Quel nombre manque?', Qe = 'Which number is missing?';
  if (k === 0) return kp(`ma?+${b}=${c}`, Qm, Qe, a, { stimulus: { text: `?  +  ${b}  =  ${c}` }, ...tip(`Pour trouver le nombre manquant, fais ${c} ${MINUS} ${b} = ${a}.`, `To find the missing number, do ${c} ${MINUS} ${b} = ${a}.`) });
  if (k === 1) return kp(`mb${a}+?=${c}`, Qm, Qe, b, { stimulus: { text: `${a}  +  ?  =  ${c}` }, ...tip(`Combien faut-il ajouter à ${a} pour avoir ${c}? ${c} ${MINUS} ${a} = ${b}.`, `How much must you add to ${a} to get ${c}? ${c} ${MINUS} ${a} = ${b}.`) });
  if (k === 2) return kp(`mc${c}-?=${a}`, Qm, Qe, b, { stimulus: { text: `${c}  ${MINUS}  ?  =  ${a}` }, ...tip(`${c} ${MINUS} ${b} = ${a}. On peut vérifier avec ${a} + ${b} = ${c}.`, `${c} ${MINUS} ${b} = ${a}. Check with ${a} + ${b} = ${c}.`) });
  if (k === 3) return kp(`md?-${b}=${a}`, Qm, Qe, c, { stimulus: { text: `?  ${MINUS}  ${b}  =  ${a}` }, ...tip(`On a enlevé ${b} et il reste ${a} : avant, il y avait ${a} + ${b} = ${c}.`, `We took away ${b} and ${a} is left: before, there were ${a} + ${b} = ${c}.`) });
  if (k === 4) {
    let d = R.int(2, Math.floor(c * 0.6)); if (d === b) d = d + 1; const ans = c - d;
    return kp(`me${a}+${b}=?+${d}`, 'Quel nombre rend l’égalité vraie?', 'Which number makes the equation true?', ans, { stimulus: { text: `${a}  +  ${b}  =  ?  +  ${d}` }, ...tip(`Le signe = veut dire « autant que ». ${a} + ${b} = ${c}, donc ? + ${d} doit faire ${c} : ? = ${ans}.`, `The = sign means “the same as”. ${a} + ${b} = ${c}, so ? + ${d} must make ${c}: ? = ${ans}.`) });
  }
  if (k === 5) {
    const plus = R.chance(0.5), x = plus ? a : a + b, y = b, r = plus ? c : a;
    return Q('choice', `mg${x}_${y}_${r}`, 'Quel signe va dans la case?', 'Which sign goes in the box?', { stimulus: { text: `${x}  ☐  ${y}  =  ${r}` }, options: [{ text: '+' }, { text: MINUS }], answer: plus ? 0 : 1, fixedOrder: true, cols: 2, ...tip(plus ? `${x} est plus petit que ${r} : on a ajouté.` : `${x} est plus grand que ${r} : on a enlevé.`, plus ? `${x} is smaller than ${r}: we added.` : `${x} is bigger than ${r}: we took away.`) });
  }
  if (k === 6) {
    const h = level === 1 ? R.int(3, 10) : R.int(6, 45), e = 2 * h;
    return kp(`mh?+?=${e}`, 'Les deux nombres manquants sont pareils. Quel est-il?', 'The two missing numbers are the same. What is it?', h, { stimulus: { text: `?  +  ?  =  ${e}` }, ...tip(`Deux nombres pareils : c’est un double. La moitié de ${e} est ${h}.`, `Two equal numbers make a double. Half of ${e} is ${h}.`) });
  }
  let x = R.int(10, 40) * 10, y = R.int(1, 20) * 10, z = x + y + R.int(1, 25) * 5;
  if (z - x - y === y) z += 5;
  return kp(`mi${x}+${y}+?=${z}`, Qm, Qe, z - x - y, { stimulus: { text: `${x}  +  ${y}  +  ?  =  ${z}` }, ...tip(`${x} + ${y} = ${x + y}. Il manque ${z} ${MINUS} ${x + y} = ${z - x - y}.`, `${x} + ${y} = ${x + y}. Missing: ${z} ${MINUS} ${x + y} = ${z - x - y}.`) });
});

def('calcul', '👪', T('Les familles de faits', 'Fact families'), 'Opérations — relation entre addition et soustraction, familles d’opérations', (level, R) => {
  const trio = (avoid = []) => {
    for (;;) {
      let a, b;
      if (level === 1) { a = R.int(2, 12); b = R.int(2, 12); }
      else if (level === 2) { a = R.int(11, 60); b = R.int(11, 60); }
      else { a = R.int(1, 50) * 10; b = R.int(1, 50) * 10; }
      const c = a + b, mx = level === 1 ? 20 : level === 2 ? 100 : 1000;
      if (a !== b && c <= mx && ![a, b, c].some((v) => avoid.includes(v))) return [a, b, c];
    }
  };
  const k = R.pick(level === 1 ? [0, 1, 2, 3, 0] : [0, 1, 2, 3, 3]);
  const [a, b, c] = trio();
  const eqs = (a, b, c) => [`${a} + ${b} = ${c}`, `${b} + ${a} = ${c}`, `${c} ${MINUS} ${a} = ${b}`, `${c} ${MINUS} ${b} = ${a}`];
  if (k === 0) {
    const a1 = R.int(2, 9), b1 = R.int(2, 9), mul = level === 3 ? 100 : 10, s1 = a1 + b1;
    return kp(`fk${a1}_${b1}x${mul}`, `Je sais que ${a1} + ${b1} = ${s1}. Combien font ${a1 * mul} + ${b1 * mul}?`, `I know that ${a1} + ${b1} = ${s1}. What is ${a1 * mul} + ${b1 * mul}?`, s1 * mul, tip(`${a1} dizaines + ${b1} dizaines = ${s1} dizaines, donc ${s1 * mul}. Un fait connu aide pour les grands nombres.`, `${a1} tens + ${b1} tens = ${s1} tens, so ${s1 * mul}. A known fact helps with big numbers.`));
  }
  if (k === 1) {
    const ok = R.sample(eqs(a, b, c), 1)[0];
    const wrong = [`${a} + ${b} = ${c + 1}`, `${c} + ${a} = ${b}`, `${a} ${MINUS} ${c} = ${b}`, `${b} ${MINUS} ${c} = ${a}`];
    return ch(`fe${a}_${b}`, `Quelle égalité est vraie avec ${a}, ${b} et ${c}?`, `Which equation is true with ${a}, ${b} and ${c}?`, [ok, ...R.sample(wrong, 3)].map(txt), { cols: 2, ...tip(`Le plus grand nombre (${c}) est le total de l’addition, et le point de départ de la soustraction.`, `The biggest number (${c}) is the total of the addition and the start of the subtraction.`) });
  }
  if (k === 2) {
    const [a2, b2, c2] = trio([a, b, c]);
    const inF = R.sample(eqs(a, b, c), 3), out = R.pick(eqs(a2, b2, c2).slice(0, 2));
    return ch(`fo${a}_${b}_${a2}_${b2}`, `Quelle égalité n’est PAS dans la famille de ${a}, ${b} et ${c}?`, `Which equation is NOT in the family of ${a}, ${b} and ${c}?`, [out, ...inF].map(txt), { cols: 2, ...tip(`Une famille de faits n’utilise que les trois mêmes nombres : ${a}, ${b} et ${c}.`, `A fact family only uses the same three numbers: ${a}, ${b} and ${c}.`) });
  }
  if (k === 3) {
    const [a2, b2, c2] = trio([a, b, c]);
    const items = [...R.sample(eqs(a, b, c), 3).map((t) => ({ text: t, bin: 0 })), ...R.sample(eqs(a2, b2, c2), 3).map((t) => ({ text: t, bin: 1 }))];
    return Q('sort', `fs${a}_${b}_${a2}_${b2}`, 'Dans quelle famille va chaque égalité?', 'Which family does each equation belong to?', { bins: [{ text: `${a} · ${b} · ${c}`, emoji: '🏠' }, { text: `${a2} · ${b2} · ${c2}`, emoji: '🏡' }], items: R.shuffle(items), ...tip('Regarde les trois nombres de chaque égalité : ils doivent être ceux de la famille.', 'Look at the three numbers in each equation: they must be the ones of the family.') });
  }
  return kp(`fc${a}_${b}`, 'Quel nombre manque?', 'Which number is missing?', c, { stimulus: { text: `${a} + ${b} = ${c}   →   ${b} + ${a} = ?` }, ...tip('On peut changer l’ordre des nombres dans une addition : le total reste pareil.', 'You can swap the numbers in an addition: the total stays the same.') });
});

def('calcul', '👯', T('Doubles et presque-doubles', 'Doubles and near doubles'), 'Opérations — stratégies de calcul mental : doubles, presque-doubles, moitiés', (level, R) => {
  const nn = () => (level === 1 ? R.int(2, 9) : level === 2 ? R.int(6, 25) : R.int(15, 49));
  const k = R.pick(level === 1 ? [0, 1, 2, 3, 4, 5, 7] : [0, 1, 2, 3, 4, 5, 6, 7]);
  if (k === 0) { const n = nn(); return kp(`dd${n}`, `Quel est le double de ${n}?`, `What is double ${n}?`, 2 * n, tip(`Le double de ${n}, c’est ${n} + ${n} = ${2 * n}.`, `Double ${n} is ${n} + ${n} = ${2 * n}.`)); }
  if (k === 1) { const n = nn(); return kp(`dp${n}`, 'Calcule.', 'Work it out.', 2 * n, { stimulus: { text: `${n} + ${n} = ?` }, ...tip(`Deux nombres pareils : c’est un double. ${n} + ${n} = ${2 * n}.`, `Two equal numbers: a double. ${n} + ${n} = ${2 * n}.`) }); }
  if (k === 2) { const n = nn(), d = R.chance(0.5); const x = n, y = d ? n + 1 : n - 1; return kp(`nd${x}_${y}`, `Pense au double de ${n} pour calculer ${x} + ${y}.`, `Think of double ${n} to work out ${x} + ${y}.`, x + y, { stimulus: { text: `${x} + ${y} = ?` }, ...tip(`${x} + ${y} est tout près du double de ${n} (${2 * n}) : ${d ? 'on ajoute 1' : 'on enlève 1'} → ${x + y}.`, `${x} + ${y} is close to double ${n} (${2 * n}): ${d ? 'add 1' : 'take away 1'} → ${x + y}.`) }); }
  if (k === 3) {
    const x = nn(), opts = [`${x} + ${x}`];
    const diffs = R.sample([2, 3, 4, 5], 3);
    for (const d of diffs) opts.push(`${x} + ${x + d}`);
    return ch(`wd${x}_${diffs.join('')}`, 'Quelle addition est un double?', 'Which addition is a double?', opts.map(txt), { cols: 2, ...tip('Un double, c’est la même quantité ajoutée deux fois.', 'A double is the same amount added twice.') });
  }
  if (k === 4) {
    const x = nn(), opts = [`${x} + ${x + 1}`];
    for (const d of R.sample([2, 3, 4, 5, 6], 3)) opts.push(`${x} + ${x + d}`);
    return ch(`wn${x}`, 'Quelle addition est un presque-double?', 'Which addition is a near double?', opts.map(txt), { cols: 2, ...tip('Un presque-double : deux nombres qui se suivent, comme 6 + 7.', 'A near double: two numbers that follow each other, like 6 + 7.') });
  }
  if (k === 5) { const h = nn(); return kp(`hf${h}`, `Quelle est la moitié de ${2 * h}?`, `What is half of ${2 * h}?`, h, tip(`La moitié de ${2 * h} : ${h} + ${h} = ${2 * h}, donc c’est ${h}.`, `Half of ${2 * h}: ${h} + ${h} = ${2 * h}, so it is ${h}.`)); }
  if (k === 6) {
    const n = level === 2 ? R.int(2, 45) * 10 : R.int(1, 20) * 25;
    return kp(`dt${n}`, `Quel est le double de ${n}?`, `What is double ${n}?`, 2 * n, tip(`Double ${n} : ${n} + ${n} = ${2 * n}.`, `Double ${n}: ${n} + ${n} = ${2 * n}.`));
  }
  const n = nn(), ans = 2 * n;
  return numCh(`ve${n}`, 'Quelle égalité est vraie?', 'Which equation is true?', `${n} + ${n} = ${ans}`, [`${n} + ${n} = ${ans + 1}`, `${n} + ${n} = ${ans - 2}`, `${n} + ${n} = ${ans + 10}`], { cols: 1, ...tip(`${n} + ${n} = ${ans}.`, `${n} + ${n} = ${ans}.`) });
});

// ---- regrouping pairs
function addPair(R, level) {
  for (;;) {
    let a, b;
    if (level === 1) { a = R.int(11, 59); b = R.int(11, 39); }
    else if (level === 2) { a = R.chance(0.5) ? R.int(35, 99) : R.int(100, 400); b = R.int(15, 99); }
    else { a = R.int(110, 700); b = R.int(110, 299); }
    const carry = (a % 10) + (b % 10) >= 10 || (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) >= 10;
    if (carry && a + b <= (level === 1 ? 99 : 999)) return [a, b];
  }
}
function subPair(R, level) {
  for (;;) {
    let a, b;
    if (level === 1) { a = R.int(32, 95); b = R.int(11, 39); }
    else if (level === 2) { a = R.int(100, 200); b = R.int(15, 99); }
    else { a = R.int(210, 999); b = R.int(110, 600); }
    const borrow = a % 10 < b % 10 || Math.floor(a / 10) % 10 < Math.floor(b / 10) % 10;
    if (borrow && a - b >= 5 && a - b !== b) return [a, b];
  }
}
const CTX = [
  ['Dans l’autobus 1, il y a {a} élèves. Dans l’autobus 2, il y en a {b}.', 'On bus 1 there are {a} students. On bus 2 there are {b}.', '🚌'],
  ['À la cabane à sucre, on sert {a} crêpes le matin et {b} crêpes l’après-midi.', 'At the sugar shack, {a} pancakes are served in the morning and {b} in the afternoon.', '🥞'],
  ['Léa a collé {a} autocollants dans son album et Félix en a collé {b}.', 'Léa stuck {a} stickers in her album and Félix stuck {b}.', '⭐'],
  ['Au dépanneur, on a vendu {a} sacs de chips lundi et {b} sacs mardi.', 'At the corner store, {a} bags of chips were sold Monday and {b} bags Tuesday.', '🛒'],
];

def('calcul', '➕', T('Additionner avec regroupement', 'Adding with regrouping'), 'Opérations — addition avec regroupement, calcul écrit et mental jusqu’à 1000', (level, R) => {
  const [a, b] = addPair(R, level), s = a + b;
  const k = R.pick([0, 0, 1, 2, 3, 4, 5, 6, 7].filter((x) => !(level > 1 && (x === 4 || x === 5))));
  if (k === 0) return kp(`ad${a}+${b}`, 'Calcule.', 'Work it out.', s, { stimulus: { text: `${a} + ${b} = ?` }, ...tip(`Additionne les unités, puis les dizaines${level > 1 ? ', puis les centaines' : ''} : quand on dépasse 9, on regroupe 10 unités en 1 dizaine.`, 'Add the ones, then the tens: when you pass 9, regroup 10 ones into 1 ten.') });
  if (k === 1) return Q('base10', `bd${a}+${b}`, `Calcule ${a} + ${b}, puis construis le résultat.`, `Work out ${a} + ${b}, then build the answer.`, { answer: s, ...tip(`${a} + ${b} = ${s}. On échange 10 petits cubes contre 1 barre.`, `${a} + ${b} = ${s}. Trade 10 small cubes for 1 rod.`) });
  if (k === 2) {
    const add = level === 3 ? R.pick([98, 99, 19]) : level === 2 ? R.pick([9, 19, 8]) : 9, up = Math.ceil((add + 1) / 10) * 10 === add + 1 ? add + 1 : add + 2 === 100 ? 100 : add + (10 - (add % 10)) % 10 || add + 1;
    const base = level === 1 ? R.int(12, 85) : level === 2 ? R.int(20, 160) : R.int(120, 800), rounded = add >= 98 ? 100 : add >= 19 ? 20 : 10, back = rounded - add;
    return kp(`cp${base}+${add}`, `Pour calculer ${base} + ${add}, ajoute ${rounded} puis enlève ${back}. Combien fait ${base} + ${add}?`, `To work out ${base} + ${add}, add ${rounded} then take away ${back}. What is ${base} + ${add}?`, base + add, tip(`${base} + ${rounded} = ${base + rounded}, puis ${base + rounded} ${MINUS} ${back} = ${base + add}.`, `${base} + ${rounded} = ${base + rounded}, then ${base + rounded} ${MINUS} ${back} = ${base + add}.`));
  }
  if (k === 3) {
    const ds = R.sample([1, -1, 10, -10, 2, -2], 3);
    return ch(`wa${a}_${b}_${ds.join('')}`, `Quelle addition donne ${s}?`, `Which addition makes ${s}?`, [[a, b], ...ds.map((d) => [a + d, b])].map(([x, y]) => txt(`${x} + ${y}`)), { cols: 2, ...tip(`${a} + ${b} = ${s}. Les autres additions donnent un autre total.`, `${a} + ${b} = ${s}. The other additions give a different total.`) });
  }
  if (k === 4) {
    const u = (a % 10) + (b % 10);
    return kp(`un${a}+${b}`, `En additionnant ${a} + ${b}, tu as ${u} unités. Tu fais un paquet de 10. Combien d’unités restent?`, `Adding ${a} + ${b}, you have ${u} ones. You make a bundle of 10. How many ones are left?`, u - 10, tip(`${u} unités = 1 dizaine et ${u - 10} unités.`, `${u} ones = 1 ten and ${u - 10} ones.`));
  }
  if (k === 5) {
    const t = (Math.floor(a / 10) + Math.floor(b / 10)) * 10, u = (a % 10) + (b % 10);
    return kp(`dc${a}+${b}`, `${a} + ${b} = ${t} + ?  Quel nombre manque?`, `${a} + ${b} = ${t} + ?  Which number is missing?`, u, tip(`On additionne les dizaines (${t}) et les unités (${a % 10} + ${b % 10} = ${u}).`, `Add the tens (${t}) and the ones (${a % 10} + ${b % 10} = ${u}).`));
  }
  if (k === 6) {
    const [fr, en, e] = R.pick(CTX), f = (s) => s.replace('{a}', a).replace('{b}', b);
    return kp(`ps${a}+${b}${e}`, `${f(fr)} Combien y en a-t-il en tout?`, `${f(en)} How many in all?`, s, { stimulus: { emoji: e }, ...tip(`${a} + ${b} = ${s}.`, `${a} + ${b} = ${s}.`) });
  }
  return kp(`vt${a}+${b}`, 'Calcule en colonnes.', 'Work it out in columns.', s, { stimulus: { svg: vert(a, b, '+') }, ...tip('En colonnes : unités avec unités, dizaines avec dizaines. On regroupe quand le total dépasse 9.', 'In columns: ones with ones, tens with tens. Regroup when the total goes over 9.') });
});

def('calcul', '➖', T('Soustraire avec échange', 'Subtracting with trading'), 'Opérations — soustraction avec échange, calcul écrit et mental jusqu’à 1000', (level, R) => {
  const [a, b] = subPair(R, level), d = a - b;
  const k = R.pick([0, 0, 1, 2, 3, 4, 5, 6, 7]);
  if (k === 0) return kp(`sd${a}-${b}`, 'Calcule.', 'Work it out.', d, { stimulus: { text: `${a} ${MINUS} ${b} = ?` }, ...tip('Si on n’a pas assez d’unités, on échange 1 dizaine contre 10 unités.', 'If there are not enough ones, trade 1 ten for 10 ones.') });
  if (k === 1) return Q('base10', `bs${a}-${b}`, `Calcule ${a} ${MINUS} ${b}, puis construis le résultat.`, `Work out ${a} ${MINUS} ${b}, then build the answer.`, { answer: d, ...tip(`${a} ${MINUS} ${b} = ${d}.`, `${a} ${MINUS} ${b} = ${d}.`) });
  if (k === 2) return kp(`up${b}_${a}`, `Combien faut-il ajouter à ${b} pour arriver à ${a}?`, `How much must you add to ${b} to reach ${a}?`, d, { tip: T(`Compter vers l’avant de ${b} à ${a}, c’est comme calculer ${a} ${MINUS} ${b}.`, `Counting up from ${b} to ${a} is the same as ${a} ${MINUS} ${b}.`) });
  if (k === 3) {
    const sub = level === 3 ? R.pick([98, 99, 19]) : level === 2 ? R.pick([9, 19, 8]) : 9, rounded = sub >= 98 ? 100 : sub >= 19 ? 20 : 10, back = rounded - sub;
    const base = level === 1 ? R.int(25, 95) : level === 2 ? R.int(120, 190) : R.int(220, 900);
    return kp(`cs${base}-${sub}`, `Pour calculer ${base} ${MINUS} ${sub}, enlève ${rounded} puis ajoute ${back}. Combien fait ${base} ${MINUS} ${sub}?`, `To work out ${base} ${MINUS} ${sub}, take away ${rounded} then add ${back}. What is ${base} ${MINUS} ${sub}?`, base - sub, tip(`${base} ${MINUS} ${rounded} = ${base - rounded}, puis ${base - rounded} + ${back} = ${base - sub}.`, `${base} ${MINUS} ${rounded} = ${base - rounded}, then ${base - rounded} + ${back} = ${base - sub}.`));
  }
  if (k === 4) {
    const wrongNo = Number(`${Math.abs(Math.floor(a / 10) % 10 - Math.floor(b / 10) % 10)}${Math.abs((a % 10) - (b % 10))}`);
    const hundreds = Math.floor(a / 100) - Math.floor(b / 100);
    const err = level === 1 ? wrongNo : hundreds * 100 + wrongNo;
    const ds = [...new Set([err, d + 10, d - 10, d + 1, d - 1])].filter((v) => v !== d && v > 0);
    return numCh(`ec${a}-${b}`, `Quelle est la bonne réponse pour ${a} ${MINUS} ${b}?`, `What is the right answer for ${a} ${MINUS} ${b}?`, d, ds.slice(0, 3), { tip: T(`${b} + ${d} = ${a}. L’erreur fréquente : soustraire le petit chiffre du grand sans échanger.`, `${b} + ${d} = ${a}. A common mistake: subtracting the smaller digit from the bigger without trading.`) });
  }
  if (k === 5) {
    const ok = `${d} + ${b} = ${a}`, bad = [...new Set([`${a} + ${b} = ${a + b}`, `${d} + ${a} = ${d + a}`, `${d} + ${b + 10} = ${a + 10}`, `${b} + ${b} = ${2 * b}`, `${d} + ${d} = ${2 * d}`])].slice(0, 3);
    return ch(`vf${a}-${b}`, `Quelle addition permet de vérifier ${a} ${MINUS} ${b} = ${d}?`, `Which addition checks ${a} ${MINUS} ${b} = ${d}?`, [ok, ...bad].map(txt), { cols: 1, ...tip(`${a} ${MINUS} ${b} = ${d} → on vérifie : ${d} + ${b} doit faire ${a}.`, `${a} ${MINUS} ${b} = ${d} → check: ${d} + ${b} must make ${a}.`) });
  }
  if (k === 6) {
    const m = level === 1 ? 100 : level === 2 ? 200 : 1000, y = level === 1 ? R.int(12, 88) : level === 2 ? R.int(105, 195) : R.int(110, 890);
    return kp(`co${m}-${y}`, 'Calcule.', 'Work it out.', m - y, { stimulus: { text: `${m} ${MINUS} ${y} = ?` }, ...tip(`Pense : combien faut-il ajouter à ${y} pour arriver à ${m}?`, `Think: how much must be added to ${y} to reach ${m}?`) });
  }
  return kp(`vs${a}-${b}`, 'Calcule en colonnes.', 'Work it out in columns.', d, { stimulus: { svg: vert(a, b, MINUS) }, ...tip('En colonnes, on commence par les unités. Si on n’en a pas assez, on échange 1 dizaine contre 10 unités.', 'In columns, start with the ones. If there are not enough, trade 1 ten for 10 ones.') });
});

def('calcul', '⚙️', T('La machine à nombres', 'The number machine'), 'Régularités — règle de transformation (ajouter, enlever, double, moitié)', (level, R) => {
  const RULES = level === 1
    ? [['+', 2], ['+', 3], ['+', 4], ['+', 5], ['+', 10], [MINUS, 2], [MINUS, 3], [MINUS, 5], ['dbl', 0]]
    : level === 2
      ? [['+', 6], ['+', 8], ['+', 9], ['+', 20], ['+', 30], [MINUS, 4], [MINUS, 6], [MINUS, 10], [MINUS, 20], ['dbl', 0], ['half', 0]]
      : [['+', 15], ['+', 25], ['+', 50], ['+', 100], [MINUS, 15], [MINUS, 25], [MINUS, 50], [MINUS, 100], ['dbl', 0], ['half', 0], ['dbl1', 0], ['dbl-1', 0]];
  const [op, v] = R.pick(RULES);
  const name = op === 'dbl' ? 'double' : op === 'half' ? T('moitié', 'half').fr : op === 'dbl1' ? 'double +1' : op === 'dbl-1' ? 'double −1' : `${op} ${v}`;
  const apply = (x) => (op === '+' ? x + v : op === MINUS ? x - v : op === 'dbl' ? 2 * x : op === 'half' ? x / 2 : op === 'dbl1' ? 2 * x + 1 : 2 * x - 1);
  const wordFr = op === '+' ? `ajoute ${v}` : op === MINUS ? `enlève ${v}` : op === 'dbl' ? 'double le nombre' : op === 'half' ? 'prend la moitié' : op === 'dbl1' ? 'double le nombre puis ajoute 1' : 'double le nombre puis enlève 1';
  const wordEn = op === '+' ? `adds ${v}` : op === MINUS ? `takes away ${v}` : op === 'dbl' ? 'doubles the number' : op === 'half' ? 'halves the number' : op === 'dbl1' ? 'doubles the number then adds 1' : 'doubles the number then takes away 1';
  const rng = () => (op === MINUS ? R.int(v + 1, v + (level === 1 ? 12 : level === 2 ? 40 : 200)) : op === 'half' ? 2 * R.int(2, level === 1 ? 10 : 30) : op === 'dbl' || op.startsWith('dbl') ? R.int(2, level === 1 ? 10 : level === 2 ? 30 : 100) : R.int(1, level === 1 ? 15 : level === 2 ? 70 : 600));
  const k = R.pick([0, 0, 1, 2, 3]), MT = tip('Applique la règle de la machine au nombre qui entre.', 'Apply the machine rule to the number that goes in.');
  const x = rng(), y = apply(x), ruleTxt = op === '+' || op === MINUS ? `${op}${v}` : op === 'dbl' ? '×2' : op === 'half' ? '÷2' : op === 'dbl1' ? '×2 +1' : '×2 −1';
  if (k === 0) return kp(`mx${op}${v}_${x}`, `La machine ${wordFr}. Quel nombre sort?`, `The machine ${wordEn}. Which number comes out?`, y, { stimulus: { svg: machine(String(x), ruleTxt, '?') }, ...tip(op === '+' ? `${x} + ${v} = ${y}.` : op === MINUS ? `${x} ${MINUS} ${v} = ${y}.` : op === 'dbl' ? `Le double de ${x} est ${y}.` : op === 'half' ? `La moitié de ${x} est ${y}.` : op === 'dbl1' ? `Le double de ${x} est ${2 * x}, plus 1 : ${y}.` : `Le double de ${x} est ${2 * x}, moins 1 : ${y}.`, op === '+' ? `${x} + ${v} = ${y}.` : op === MINUS ? `${x} ${MINUS} ${v} = ${y}.` : op === 'dbl' ? `Double ${x} is ${y}.` : op === 'half' ? `Half of ${x} is ${y}.` : op === 'dbl1' ? `Double ${x} is ${2 * x}, plus 1: ${y}.` : `Double ${x} is ${2 * x}, minus 1: ${y}.`) });
  if (k === 1) {
    const xs = R.sample([x, rng(), rng(), rng()].filter((val, i, arr) => arr.indexOf(val) === i), 3);
    if (xs.length < 3) return kp(`mx${op}${v}_${x}b`, `La machine ${wordFr}. Quel nombre sort?`, `The machine ${wordEn}. Which number comes out?`, y, { stimulus: { svg: machine(String(x), ruleTxt, '?') }, ...MT });
    const last = xs[2], pairs = `${xs[0]} ➜ ${apply(xs[0])}      ${xs[1]} ➜ ${apply(xs[1])}      ${last} ➜ ?`;
    return kp(`mp${op}${v}_${xs.join('_')}`, 'La machine suit toujours la même règle. Quel nombre sort à la fin?', 'The machine always follows the same rule. Which number comes out last?', apply(last), { stimulus: { text: pairs }, ...tip('Trouve ce que la machine fait aux deux premiers nombres, puis fais la même chose au dernier.', 'Find what the machine does to the first two numbers, then do the same to the last one.') });
  }
  if (k === 2) {
    const rules = [...new Set([`${op === '+' || op === MINUS ? op + v : name}`])];
    const mk = (o, vv) => (o === '+' || o === MINUS ? { text: T(o === '+' ? `ajoute ${vv}` : `enlève ${vv}`, o === '+' ? `add ${vv}` : `take away ${vv}`) } : { text: T(o === 'dbl' ? 'double' : 'moitié', o === 'dbl' ? 'double' : 'half') });
    const xs = [rng(), rng()];
    if (xs[0] === xs[1]) xs[1] += op === 'half' ? 2 : 1;
    const opts = [mk(op, v)];
    const decoys = (op === '+' ? [[MINUS, v], ['+', v + 1], ['+', v + 2]] : op === MINUS ? [['+', v], [MINUS, v + 1], [MINUS, v + 2]] : op === 'dbl' ? [['+', 2], ['+', 3], ['half', 0]] : [['+', 2], [MINUS, 2], ['dbl', 0]]);
    if (op === 'dbl1' || op === 'dbl-1') return kp(`mr${op}${xs[0]}`, `La machine ${wordFr}. Quel nombre sort?`, `The machine ${wordEn}. Which number comes out?`, apply(xs[0]), { stimulus: { svg: machine(String(xs[0]), ruleTxt, '?') }, ...MT });
    for (const [o2, v2] of decoys) opts.push(mk(o2, v2));
    const labels = new Set(opts.map((o) => o.text.fr));
    if (labels.size < 4) return kp(`mr${op}${v}_${xs[0]}`, `La machine ${wordFr}. Quel nombre sort?`, `The machine ${wordEn}. Which number comes out?`, apply(xs[0]), { stimulus: { svg: machine(String(xs[0]), ruleTxt, '?') }, ...MT });
    return ch(`mq${op}${v}_${xs.join('_')}`, 'Quelle est la règle de la machine?', 'What is the machine’s rule?', opts, { stimulus: { text: `${xs[0]} ➜ ${apply(xs[0])}      ${xs[1]} ➜ ${apply(xs[1])}` }, cols: 2, ...tip('Compare le nombre qui entre et celui qui sort. Que s’est-il passé?', 'Compare the number going in with the one coming out. What happened?') });
  }
  if (op === 'half' || op === 'dbl1' || op === 'dbl-1') return kp(`mx${op}${v}_${x}c`, `La machine ${wordFr}. Quel nombre sort?`, `The machine ${wordEn}. Which number comes out?`, y, { stimulus: { svg: machine(String(x), ruleTxt, '?') }, ...MT });
  return kp(`mu${op}${v}_${y}`, `La machine ${wordFr}. Un nombre sort : ${y}. Quel nombre est entré?`, `The machine ${wordEn}. The number ${y} came out. Which number went in?`, x, { stimulus: { svg: machine('?', ruleTxt, String(y)) }, ...tip('Pour trouver le nombre de départ, fais l’opération contraire.', 'To find the starting number, do the opposite operation.') });
});

// =====================================================================================
// MULTIPLICATION, DIVISION, FRACTIONS
// =====================================================================================
const MS = {
  2: [['🚲', (n) => `Combien de roues ont ${n} vélos?`, (n) => `How many wheels do ${n} bikes have?`], ['🧤', (n) => `Combien de mitaines y a-t-il dans ${n} paires?`, (n) => `How many mittens are there in ${n} pairs?`]],
  3: [['🔺', (n) => `Combien de côtés ont ${n} triangles?`, (n) => `How many sides do ${n} triangles have?`], ['🍀', (n) => `Un trèfle a 3 feuilles. Combien de feuilles ont ${n} trèfles?`, (n) => `A clover has 3 leaves. How many leaves do ${n} clovers have?`]],
  4: [['🐈', (n) => `Combien de pattes ont ${n} chats?`, (n) => `How many legs do ${n} cats have?`], ['🚗', (n) => `Combien de roues ont ${n} autos?`, (n) => `How many wheels do ${n} cars have?`]],
  5: [['🖐️', (n) => `Combien de doigts y a-t-il sur ${n} mains?`, (n) => `How many fingers are there on ${n} hands?`], ['⭐', (n) => `Une étoile de mer a 5 bras. Combien de bras ont ${n} étoiles de mer?`, (n) => `A starfish has 5 arms. How many arms do ${n} starfish have?`]],
  6: [['🥚', (n) => `Une boîte contient 6 œufs. Combien d’œufs y a-t-il dans ${n} boîtes?`, (n) => `A box holds 6 eggs. How many eggs are in ${n} boxes?`], ['🐝', (n) => `Une abeille a 6 pattes. Combien de pattes ont ${n} abeilles?`, (n) => `A bee has 6 legs. How many legs do ${n} bees have?`]],
  7: [['📅', (n) => `Combien de jours y a-t-il dans ${n} semaines?`, (n) => `How many days are there in ${n} weeks?`]],
  8: [['🕷️', (n) => `Une araignée a 8 pattes. Combien de pattes ont ${n} araignées?`, (n) => `A spider has 8 legs. How many legs do ${n} spiders have?`], ['🐙', (n) => `Une pieuvre a 8 bras. Combien de bras ont ${n} pieuvres?`, (n) => `An octopus has 8 arms. How many arms do ${n} octopuses have?`]],
  9: [['⚾', (n) => `Une équipe de baseball a 9 joueurs sur le terrain. Combien de joueurs y a-t-il pour ${n} équipes?`, (n) => `A baseball team has 9 players on the field. How many players are there for ${n} teams?`]],
  10: [['🪙', (n) => `Combien de cents y a-t-il dans ${n} pièces de 10 ¢?`, (n) => `How many cents are there in ${n} 10¢ coins?`], ['🔟', (n) => `Il y a ${n} sacs de 10 billes. Combien de billes y a-t-il?`, (n) => `There are ${n} bags of 10 marbles. How many marbles are there?`]],
};
def('multi', '✖️', T('Les tables de multiplication', 'Multiplication facts'), 'Opérations — multiplication : faits des tables de 2, 3, 4, 5 et 10 (puis 6 à 9), propriétés', (level, R) => {
  const facs = level === 1 ? [2, 5, 10] : level === 2 ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const f = R.pick(facs); let n = R.int(2, 10); if (n === f) n = n < 10 ? n + 1 : n - 1; const p = f * n, x = R.chance(0.5);
  const k = R.pick(level === 1 ? [0, 0, 1, 2, 3, 6] : level === 2 ? [0, 1, 2, 3, 4, 6] : [0, 1, 2, 3, 4, 5, 6, 7]);
  if (k === 0) return kp(`tb${x ? n : f}x${x ? f : n}`, 'Calcule.', 'Work it out.', p, { stimulus: { text: x ? `${n} × ${f} = ?` : `${f} × ${n} = ?` }, ...tip(`${n} groupes de ${f} : ${f} + ${f} + … (${n} fois) = ${p}.`, `${n} groups of ${f}: ${f} + ${f} + … (${n} times) = ${p}.`) });
  if (k === 1) { const n2 = n === f ? (n < 10 ? n + 1 : n - 1) : n, v = [`${n2} × ${f}`, `${n2} × ${f + 1}`, `${n2 + 1} × ${f + 1}`, `${f} + ${n2}`]; return ch(`tc${n2}x${f}`, `Quelle multiplication donne le même résultat que ${f} × ${n2}?`, `Which multiplication gives the same result as ${f} × ${n2}?`, v.map(txt), { cols: 2, ...tip('On peut changer l’ordre des nombres dans une multiplication : le résultat est pareil.', 'You can swap the numbers in a multiplication: the result is the same.') }); }
  if (k === 2) { const [e, fr, en] = R.pick(MS[f]); return kp(`ts${f}_${n}${e}`, fr(n), en(n), p, { stimulus: { emoji: e }, ...tip(`${n} × ${f} = ${p}.`, `${n} × ${f} = ${p}.`) }); }
  if (k === 3) {
    const m = R.int(3, level === 1 ? 6 : 8), fa = level === 1 ? R.pick([2, 5, 10]) : R.pick(facs);
    const v = m * fa, opts = [`${m} × ${fa}`, `${m + 1} × ${fa}`, `${m} × ${fa + 1}`, `${m} + ${fa}`];
    return ch(`tr${m}_${fa}`, 'Quelle multiplication donne le même résultat?', 'Which multiplication gives the same result?', opts.map(txt), { stimulus: { text: Array(m).fill(fa).join(' + ') }, cols: 2, ...tip(`${m} fois ${fa} : ${Array(m).fill(fa).join(' + ')} = ${v}.`, `${m} times ${fa}: ${Array(m).fill(fa).join(' + ')} = ${v}.`) });
  }
  if (k === 4) return kp(`tm${f}x?=${p}`, 'Quel nombre manque?', 'Which number is missing?', n, { stimulus: { text: `${f} × ?  =  ${p}` }, ...tip(`Combien de groupes de ${f} pour faire ${p}? ${p} ÷ ${f} = ${n}.`, `How many groups of ${f} make ${p}? ${p} ÷ ${f} = ${n}.`) });
  if (k === 5) return kp(`td${p}/${f}`, 'Calcule.', 'Work it out.', n, { stimulus: { text: `${p} ÷ ${f} = ?` }, ...tip(`Combien de fois ${f} dans ${p}? ${f} × ${n} = ${p}.`, `How many times does ${f} fit in ${p}? ${f} × ${n} = ${p}.`) });
  if (k === 7) { const q = R.int(2, 6), r = R.pick([2, 3, 5]); return kp(`tdb${q}x${r}`, `Si ${q} × ${r} = ${q * r}, alors ${q * 2} × ${r} = ?`, `If ${q} × ${r} = ${q * r}, then ${q * 2} × ${r} = ?`, q * r * 2, tip(`${q * 2} est le double de ${q} : le résultat double aussi.`, `${q * 2} is double ${q}: the result doubles too.`)); }
  const eqs = [];
  for (const m of R.sample([2, 3, 4, 5, 6, 7, 8, 9, 10].filter((v) => facs.includes(v)), 4)) { const q = R.int(2, 10); eqs.push([m, q]); }
  const bad = eqs[0], badV = bad[0] * bad[1] + R.pick([-1, 1, bad[0], -bad[0]]);
  return ch(`tf${eqs.map((e) => e.join('x')).join('_')}`, 'Quelle égalité est fausse?', 'Which equation is false?', [`${bad[0]} × ${bad[1]} = ${badV}`, ...eqs.slice(1).map(([a, b]) => `${a} × ${b} = ${a * b}`)].map(txt), { cols: 1, ...tip(`${bad[0]} × ${bad[1]} = ${bad[0] * bad[1]}, pas ${badV}.`, `${bad[0]} × ${bad[1]} = ${bad[0] * bad[1]}, not ${badV}.`) });
});

const TH = [
  { e: '🍪', fr: 'biscuits', en: 'cookies' }, { e: '🍎', fr: 'pommes', en: 'apples' }, { e: '🧁', fr: 'petits gâteaux', en: 'cupcakes' },
  { e: '🃏', fr: 'cartes de hockey', en: 'hockey cards' }, { e: '🍓', fr: 'fraises', en: 'strawberries' }, { e: '🎈', fr: 'ballons', en: 'balloons' },
];
def('multi', '🍪', T('Partager avec un reste', 'Sharing with leftovers'), 'Opérations — partage équitable, groupes égaux, reste, division', (level, R) => {
  const th = R.pick(TH), p = R.pick(PEOPLE);
  const kk = level === 1 ? R.pick([2, 3, 4, 5]) : R.pick([2, 3, 4, 5, 6]);
  let each = R.int(2, level === 1 ? 5 : level === 2 ? 8 : 12); if (each === kk) each += 1;
  const r0 = level === 1 ? R.int(0, kk - 1) : R.int(1, kk - 1);
  const n = kk * each + r0;
  const k = R.pick(level === 1 ? [0, 0, 1, 2, 7] : level === 2 ? [0, 1, 2, 3, 4, 5, 7] : [1, 2, 3, 4, 5, 6, 7]);
  if (k === 0) {
    const nn = R.chance(0.5) ? kk * each : kk * each + R.int(1, kk - 1);
    return Q('choice', `pq${nn}/${kk}${th.e}`, `On veut partager ${nn} ${th.fr} également entre ${kk} amis. Est-ce possible sans reste?`, `We want to share ${nn} ${th.en} equally between ${kk} friends. Is it possible with nothing left over?`, { stimulus: { emojis: th.e, count: Math.min(nn, 30) }, options: [{ text: T('Oui', 'Yes') }, { text: T('Non', 'No') }], answer: nn % kk === 0 ? 0 : 1, fixedOrder: true, cols: 2, ...tip(`${nn} = ${kk} × ${Math.floor(nn / kk)}${nn % kk ? ` + ${nn % kk}` : ''}${nn % kk ? ` : il en reste ${nn % kk}.` : ' : tout se partage.'}`, `${nn} = ${kk} × ${Math.floor(nn / kk)}${nn % kk ? ` + ${nn % kk}` : ''}${nn % kk ? `: ${nn % kk} left over.` : ': all shared.'}`) });
  }
  if (k === 1) return kp(`pe${n}/${kk}${th.e}`, `${p.n} partage ${n} ${th.fr} également entre ${kk} amis. Combien chaque ami en reçoit-il?`, `${p.n} shares ${n} ${th.en} equally between ${kk} friends. How many does each friend get?`, each, { stimulus: { emoji: th.e }, ...tip(`${n} ÷ ${kk} : ${kk} × ${each} = ${kk * each}${r0 ? `, il en reste ${r0}` : ''}.`, `${n} ÷ ${kk}: ${kk} × ${each} = ${kk * each}${r0 ? `, ${r0} left over` : ''}.`) });
  if (k === 2) return kp(`pr${n}/${kk}${th.e}`, `On partage ${n} ${th.fr} également entre ${kk} amis. Combien en reste-t-il?`, `We share ${n} ${th.en} equally between ${kk} friends. How many are left over?`, r0, { stimulus: { emoji: th.e }, ...tip(`Chaque ami en reçoit ${each} (${kk} × ${each} = ${kk * each}). ${n} ${MINUS} ${kk * each} = ${r0}.`, `Each friend gets ${each} (${kk} × ${each} = ${kk * each}). ${n} ${MINUS} ${kk * each} = ${r0}.`) });
  if (k === 3) return kp(`pp${n}/${kk}${th.e}`, `On fait des paquets de ${kk} avec ${n} ${th.fr}. Combien de paquets complets peut-on faire?`, `We make packs of ${kk} with ${n} ${th.en}. How many full packs can we make?`, each, { stimulus: { emoji: th.e }, ...tip(`${kk} × ${each} = ${kk * each} : ${each} paquets complets${r0 ? `, et ${r0} en trop` : ''}.`, `${kk} × ${each} = ${kk * each}: ${each} full packs${r0 ? `, and ${r0} extra` : ''}.`) });
  if (k === 4) {
    const d = level === 1 ? 2 : level === 2 ? 3 : 5;
    const rest = Array.from({ length: d }, (_, i) => i), items = [];
    for (let r = 0; r < d; r++) { const set = new Set(); while (set.size < 2) set.add(d * R.int(2, level === 3 ? 12 : 8) + r); set.forEach((v) => items.push({ v, r })); }
    const binOf = level === 3 ? (r) => (r === 0 ? 0 : r <= 2 ? 1 : 2) : (r) => r;
    const bins = level === 1 ? [T('Partage exact', 'Shares exactly'), T('Il reste 1', '1 left over')] : level === 2 ? [T('Partage exact', 'Shares exactly'), T('Il reste 1', '1 left over'), T('Il reste 2', '2 left over')] : [T('Reste 0', 'Remainder 0'), T('Reste 1 ou 2', 'Remainder 1 or 2'), T('Reste 3 ou 4', 'Remainder 3 or 4')];
    const its = items.slice(0, level === 1 ? 6 : 6);
    const use = level === 1 ? R.shuffle([...items.filter((x) => x.r === 0).slice(0, 3), ...items.filter((x) => x.r === 1).slice(0, 3)]) : R.shuffle(items);
    return Q('sort', `ps${d}_${use.map((x) => x.v).sort((a, b) => a - b).join(',')}`, `On partage chaque nombre entre ${d}. Classe les nombres.`, `We share each number between ${d}. Sort the numbers.`, { bins: bins.map((t) => ({ text: t })), items: use.map((x) => ({ text: String(x.v), bin: binOf(x.r) })), ...tip(`Regarde ce qui reste quand on forme des groupes de ${d}.`, `Look at what is left over when you make groups of ${d}.`) });
  }
  if (k === 5) { const f2 = R.pick([2, 3, 4, 5, 10]); let q = R.int(2, level === 2 ? 9 : 10); if (q === f2) q = q < 9 ? q + 1 : q - 1; return kp(`pd${f2 * q}/${f2}`, 'Calcule.', 'Work it out.', q, { stimulus: { text: `${f2 * q} ÷ ${f2} = ?` }, ...tip(`${f2} × ${q} = ${f2 * q}, donc ${f2 * q} ÷ ${f2} = ${q}.`, `${f2} × ${q} = ${f2 * q}, so ${f2 * q} ÷ ${f2} = ${q}.`) }); }
  if (k === 6) {
    const cap = R.pick([4, 5, 6, 8]), tot = cap * R.int(2, 6) + R.int(1, cap - 1);
    return kp(`pb${tot}/${cap}`, `${tot} élèves vont au musée. Une minifourgonnette peut transporter ${cap} élèves. Combien de minifourgonnettes faut-il?`, `${tot} students go to the museum. A minivan can carry ${cap} students. How many minivans are needed?`, Math.ceil(tot / cap), { stimulus: { emoji: '🚐' }, ...tip(`${tot} ÷ ${cap} donne ${Math.floor(tot / cap)} et il reste ${tot % cap} élèves : il faut une autre minifourgonnette.`, `${tot} ÷ ${cap} is ${Math.floor(tot / cap)} with ${tot % cap} students left: we need one more minivan.`) });
  }
  const d = R.pick(level === 1 ? [2, 5, 10] : [2, 3, 4, 5]), good = d * R.int(2, level === 1 ? 8 : 12), set = new Set([good]);
  while (set.size < 4) { const v = good + R.int(-9, 9); if (v > 3 && v % d !== 0) set.add(v); }
  return ch(`pc${d}_${[...set].join(',')}`, `Quel nombre peut-on partager également entre ${d} sans reste?`, `Which number can be shared equally between ${d} with nothing left over?`, [...set].map(txt), { cols: 4, ...tip(`${good} = ${d} × ${good / d} : il ne reste rien.`, `${good} = ${d} × ${good / d}: nothing left over.`) });
});

// ---- fractions: figures
function cutSvg(kind) {
  const x0 = 10, y0 = 10, w = 140, h = 90, st = `stroke="${C.ink}" stroke-width="4"`;
  let o = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${C.light}" ${st}/>`;
  const L = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${st} stroke-linecap="round"/>`;
  if (kind === 'half') o += L(x0 + w / 2, y0, x0 + w / 2, y0 + h);
  else if (kind === 'off') o += L(x0 + w * 0.3, y0, x0 + w * 0.3, y0 + h);
  else if (kind === 'offh') o += L(x0, y0 + h * 0.7, x0 + w, y0 + h * 0.7);
  else if (kind === 'diagmid') o += L(x0, y0, x0 + w, y0 + h / 2);
  else if (kind === 'thirds') o += L(x0 + w / 3, y0, x0 + w / 3, y0 + h) + L(x0 + (2 * w) / 3, y0, x0 + (2 * w) / 3, y0 + h);
  else if (kind === 'quarters') o += L(x0 + w / 4, y0, x0 + w / 4, y0 + h) + L(x0 + w / 2, y0, x0 + w / 2, y0 + h) + L(x0 + (3 * w) / 4, y0, x0 + (3 * w) / 4, y0 + h);
  else if (kind === 'unequal3') o += L(x0 + w * 0.15, y0, x0 + w * 0.15, y0 + h) + L(x0 + w * 0.6, y0, x0 + w * 0.6, y0 + h);
  return svg(w + 20, h + 20, o);
}
const FW = { '1/2': T('un demi', 'one half'), '1/3': T('un tiers', 'one third'), '2/3': T('deux tiers', 'two thirds'), '1/4': T('un quart', 'one quarter'), '2/4': T('deux quarts', 'two quarters'), '3/4': T('trois quarts', 'three quarters') };
const fval = (key) => { const [a, b] = key.split('/').map(Number); return a / b; };
def('multi', '🍕', T('Demi, tiers et quart', 'Halves, thirds and fourths'), 'Fractions — partage en parts égales, demi, tiers, quart, parts d’un tout', (level, R) => {
  const kind = R.pick(['rect', 'circle']);
  const k = R.pick(level === 1 ? [0, 1, 2, 5, 6, 3] : level === 2 ? [0, 1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4, 5, 7, 7, 8]);
  if (k === 0) { const bad = R.sample(['off', 'thirds', 'quarters', 'unequal3', 'offh'], 3); return ch(`h2${bad.join('')}`, 'Quelle figure est partagée en 2 parts égales (en demis)?', 'Which shape is split into 2 equal parts (halves)?', ['half', ...bad].map((t) => ({ svg: cutSvg(t) })), { cols: 2, ...tip('Des demis : 2 parts exactement pareilles.', 'Halves: 2 parts exactly the same size.') }); }
  if (k === 1) { const parts = R.int(2, level === 1 ? 4 : level === 2 ? 6 : 8); return kp(`np${parts}${kind}`, 'En combien de parts égales cette figure est-elle partagée?', 'How many equal parts is this shape split into?', parts, { stimulus: { svg: S.fraction(parts, 0, kind, true) }, ...tip('Compte chaque morceau de la figure.', 'Count each piece of the shape.') }); }
  if (k === 2) {
    const parts = R.pick(level === 1 ? [2, 3, 4] : [3, 4]), sh = level === 1 ? 1 : R.int(1, parts - 1), key = `${sh}/${parts}`;
    const pool = Object.keys(FW).filter((x) => Math.abs(fval(x) - fval(key)) > 1e-9);
    const options = [key, ...R.sample(pool, 3)].map((x) => ({ text: FW[x] }));
    return ch(`nf${key}${kind}`, 'Quelle fraction de la figure est coloriée?', 'What fraction of the shape is coloured?', options, { stimulus: { svg: S.fraction(parts, sh, kind, true) }, cols: 2, ...tip(`La figure a ${parts} parts égales et ${sh} ${sh > 1 ? 'sont coloriées' : 'est coloriée'} : ${FW[key].fr}.`, `The shape has ${parts} equal parts and ${sh} ${sh > 1 ? 'are' : 'is'} coloured: ${FW[key].en}.`) });
  }
  if (k === 3) {
    const n = R.pick(level === 3 ? [4, 8, 12] : [2, 4, 6]), t = R.pick(level === 3 ? ['half', 'quarter', 'left'] : ['half', 'left']), e = (() => { let v = R.int(1, n - 1); if (n - v === v) v = v === 1 ? 2 : v - 1; return v; })();
    if (t === 'half') return kp(`wh${n}h`, `Un gâteau est coupé en ${n} parts égales. Léa mange la moitié du gâteau. Combien de parts mange-t-elle?`, `A cake is cut into ${n} equal parts. Léa eats half of the cake. How many parts does she eat?`, n / 2, { stimulus: { emoji: '🎂' }, ...tip(`La moitié, c’est ${n} ÷ 2 = ${n / 2} parts.`, `Half is ${n} ÷ 2 = ${n / 2} parts.`) });
    if (t === 'quarter') return kp(`wh${n}q`, `Un gâteau est coupé en ${n} parts égales. Félix mange le quart du gâteau. Combien de parts mange-t-il?`, `A cake is cut into ${n} equal parts. Félix eats a quarter of the cake. How many parts does he eat?`, n / 4, { stimulus: { emoji: '🎂' }, ...tip(`Un quart, c’est ${n} ÷ 4 = ${n / 4} ${pl(n / 4, 'part')}.`, `A quarter is ${n} ÷ 4 = ${n / 4} ${n / 4 === 1 ? 'part' : 'parts'}.`) });
    return kp(`wh${n}l${e}`, `Un gâteau est coupé en ${n} parts égales. On mange ${e} ${e > 1 ? 'parts' : 'part'}. Combien de parts reste-t-il?`, `A cake is cut into ${n} equal parts. ${e} ${e > 1 ? 'parts are' : 'part is'} eaten. How many parts are left?`, n - e, { stimulus: { emoji: '🎂' }, ...tip(`${n} ${MINUS} ${e} = ${n - e}.`, `${n} ${MINUS} ${e} = ${n - e}.`) });
  }
  if (k === 4) {
    const n = R.pick([3, 4]), e = R.int(1, n - 1), rest = n - e, key = `${rest}/${n}`;
    const pool = Object.keys(FW).filter((x) => Math.abs(fval(x) - fval(key)) > 1e-9);
    const p = R.pick(PEOPLE);
    return ch(`rm${n}_${e}`, `Une pizza est coupée en ${n} parts égales. ${p.n} mange ${e} ${e > 1 ? 'parts' : 'part'}. Quelle fraction de la pizza reste-t-il?`, `A pizza is cut into ${n} equal parts. ${p.n} eats ${e} ${e > 1 ? 'parts' : 'part'}. What fraction of the pizza is left?`, [key, ...R.sample(pool, 3)].map((x) => ({ text: FW[x] })), { stimulus: { emoji: '🍕' }, cols: 2, ...tip(`${n} ${MINUS} ${e} = ${rest} parts restent sur ${n} : ${FW[key].fr}.`, `${n} ${MINUS} ${e} = ${rest} parts left out of ${n}: ${FW[key].en}.`) });
  }
  if (k === 5) {
    const bad = R.sample(['off', 'offh', 'diagmid'], 3);
    return ch(`ln${bad.join('')}`, 'Quel pli partage le rectangle en 2 parts égales?', 'Which fold splits the rectangle into 2 equal parts?', ['half', ...bad].map((t) => ({ svg: cutSvg(t) })), { cols: 2, ...tip('Les 2 morceaux doivent se superposer exactement : le pli doit passer au milieu.', 'The 2 pieces must match exactly: the fold must go through the middle.') });
  }
  if (k === 6) { const parts = R.int(3, level === 1 ? 5 : 8), sh = R.int(1, parts - 1); return kp(`cs${sh}/${parts}${kind}`, 'Combien de parts sont coloriées?', 'How many parts are coloured?', sh, { stimulus: { svg: S.fraction(parts, sh, kind, true) }, ...tip(`Compte les parts vertes : ${sh} sur ${parts}.`, `Count the green parts: ${sh} out of ${parts}.`) }); }
  if (k === 8) { const w = R.int(2, 6), u = R.pick([['demis', 'halves', 2], ['tiers', 'thirds', 3], ['quarts', 'quarters', 4]]); return kp(`ew${u[0]}${w}`, `Combien de ${u[0]} y a-t-il dans ${w} entiers?`, `How many ${u[1]} are there in ${w} wholes?`, u[2] * w, tip(`1 entier = ${u[2]} ${u[0]}, donc ${w} entiers = ${w} × ${u[2]} = ${u[2] * w} ${u[0]}.`, `1 whole = ${u[2]} ${u[1]}, so ${w} wholes = ${w} × ${u[2]} = ${u[2] * w} ${u[1]}.`)); }
  const Z = [['quarts', 'quarters', 'un demi', 'one half', 2], ['quarts', 'quarters', 'un entier', 'one whole', 4], ['tiers', 'thirds', 'un entier', 'one whole', 3], ['demis', 'halves', 'un entier', 'one whole', 2], ['demis', 'halves', 'deux entiers', 'two wholes', 4], ['quarts', 'quarters', 'deux entiers', 'two wholes', 8]];
  const [uf, ue, tf, te, ans] = R.pick(Z);
  return kp(`eq${uf}_${tf}`, `Combien de ${uf} faut-il pour faire ${tf}?`, `How many ${ue} does it take to make ${te}?`, ans, tip(`${ans} ${uf} font ${tf}.`, `${ans} ${ue} make ${te}.`));
});

def('multi', '🍬', T('Fractions d’un ensemble', 'Fractions of a set'), 'Fractions — partager une collection en parts égales (moitié, tiers, quart)', (level, R) => {
  const WORD = { 2: ['la moitié', 'half'], 3: ['le tiers', 'a third'], 4: ['le quart', 'a quarter'] };
  const th = R.pick(TH), p = R.pick(PEOPLE);
  const d = R.pick(level === 1 ? [2, 2, 4] : [2, 3, 4]), each = R.int(2, level === 1 ? 5 : level === 2 ? 8 : 12), n = d * each;
  const k = R.pick(level === 1 ? [0, 1, 2, 1] : level === 2 ? [0, 1, 2, 3, 4] : [1, 2, 3, 4, 5, 6]);
  const keyf = `${1}/${d}`;
  if (k === 0 || k === 5) {
    const dd2 = level < 3 ? d : R.pick([2, 3, 4, 5, 6]), kk2 = R.int(1, level === 1 ? 2 : 3), T0 = dd2 * kk2, e = R.pick(CIRC.slice(0, 3)), bl = R.pick(CIRC.filter((c) => c !== e).slice(0, 3));
    const r = level < 3 ? kk2 : R.int(1, T0 - 1), row = R.shuffle([...Array(r).fill(e), ...Array(T0 - r).fill(bl)]).join(''), plc = (c) => (COLN[c][0].endsWith('e') || COLN[c][0].endsWith('s') ? COLN[c][0] : COLN[c][0] + 's');
    const same = (x, y) => x[0] * y[1] === y[0] * x[1];
    let right, pool;
    if (level < 3) { right = FW[`1/${dd2}`]; pool = ['1/2', '1/3', '1/4', '2/3', '3/4'].filter((x) => !same(x.split('/').map(Number), [1, dd2])).map((x) => FW[x]); }
    else { right = txt(`${r}/${T0}`); pool = [[T0 - r, T0], [r, T0 + 1], [r + 1, T0], [r, T0 - 1], [r - 1, T0], [1, T0]].filter(([x, y]) => x > 0 && x < y && !same([x, y], [r, T0])).map(([x, y]) => txt(`${x}/${y}`)); const seen = new Set(); pool = pool.filter((o) => (seen.has(o.text) ? false : seen.add(o.text))); }
    if (pool.length >= 3) return ch(`fs${row}${level}`, `Quelle fraction des ronds sont ${plc(e)}?`, `What fraction of the circles are ${COLN[e][1]}?`, [level < 3 ? { text: right } : right, ...R.sample(pool, 3).map((o) => (level < 3 ? { text: o } : o))], { stimulus: { text: row }, cols: level < 3 ? 2 : 4, ...tip(`${r} ronds ${plc(e)} sur ${T0} en tout.`, `${r} ${COLN[e][1]} circles out of ${T0}.`) });
  }
  if (k === 1) {
    const e = th.e;
    return kp(`fo${d}_${n}`, `Quelle est ${WORD[d][0]} de ${n}?`, `What is ${WORD[d][1]} of ${n}?`, each, { stimulus: n <= 24 ? { emojis: e, count: n } : { text: String(n) }, ...tip(`${WORD[d][0].charAt(0).toUpperCase() + WORD[d][0].slice(1)} de ${n}, c’est ${n} ÷ ${d} = ${each}.`, `${WORD[d][1]} of ${n} is ${n} ÷ ${d} = ${each}.`) });
  }
  if (k === 2) {
    const eat = R.chance(0.5);
    return kp(`fm${d}_${n}${eat}${th.e}`, eat ? `${p.n} a ${n} ${th.fr}. ${Il(p)} en mange ${WORD[d][0]}. Combien en mange-t-${il(p)}?` : `${p.n} a ${n} ${th.fr}. ${Il(p)} en donne ${WORD[d][0]}. Combien lui en reste-t-il?`, eat ? `${p.n} has ${n} ${th.en}. ${He(p)} eats ${WORD[d][1]} of them. How many does ${he(p)} eat?` : `${p.n} has ${n} ${th.en}. ${He(p)} gives away ${WORD[d][1]} of them. How many are left?`, eat ? each : n - each, { stimulus: { emoji: th.e }, ...tip(eat ? `${n} ÷ ${d} = ${each}.` : `${WORD[d][0]} de ${n} = ${each}; ${n} ${MINUS} ${each} = ${n - each}.`, eat ? `${n} ÷ ${d} = ${each}.` : `${WORD[d][1]} of ${n} = ${each}; ${n} ${MINUS} ${each} = ${n - each}.`) });
  }
  if (k === 3) return kp(`fr${d}_${each}`, `${WORD[d][0].charAt(0).toUpperCase() + WORD[d][0].slice(1)} des billes ${dn(p.n)}, ce sont ${each} billes. Combien de billes a-t-${il(p)} en tout?`, `${WORD[d][1].charAt(0).toUpperCase() + WORD[d][1].slice(1)} of ${p.n}’s marbles is ${each} marbles. How many marbles does ${he(p)} have in all?`, n, { stimulus: { emoji: '🔮' }, ...tip(`Si ${WORD[d][0]} est ${each}, le tout est ${d} × ${each} = ${n}.`, `If ${WORD[d][1]} is ${each}, the whole is ${d} × ${each} = ${n}.`) });
  if (k === 4) {
    const t = R.pick([12, 24]), ds = R.sample([2, 3, 4, 6], 2).sort((a, b) => a - b), nm = { 2: ['la moitié', 'half'], 3: ['le tiers', 'a third'], 4: ['le quart', 'a quarter'], 6: ['le sixième', 'a sixth'] };
    return ch(`fc${t}_${ds.join('')}`, `Quel est le plus grand : ${nm[ds[0]][0]} de ${t} ou ${nm[ds[1]][0]} de ${t}?`, `Which is bigger: ${nm[ds[0]][1]} of ${t} or ${nm[ds[1]][1]} of ${t}?`, [{ text: T(`${nm[ds[0]][0]} de ${t}`, `${nm[ds[0]][1]} of ${t}`) }, { text: T(`${nm[ds[1]][0]} de ${t}`, `${nm[ds[1]][1]} of ${t}`) }], { cols: 1, ...tip(`${t} ÷ ${ds[0]} = ${t / ds[0]} et ${t} ÷ ${ds[1]} = ${t / ds[1]}. Plus on partage en parts, plus les parts sont petites.`, `${t} ÷ ${ds[0]} = ${t / ds[0]} and ${t} ÷ ${ds[1]} = ${t / ds[1]}. The more parts, the smaller each part.`) });
  }
  const m = R.pick([3, 4]), tt = m * R.int(2, 6), sh2 = tt / m;
  return kp(`f3q${m}_${tt}`, `Quels sont les ${m === 4 ? 'trois quarts' : 'deux tiers'} de ${tt}?`, `What is ${m === 4 ? 'three quarters' : 'two thirds'} of ${tt}?`, (m === 4 ? 3 : 2) * sh2, tip(`${m === 4 ? 'Le quart' : 'Le tiers'} de ${tt} est ${sh2}; ${m === 4 ? 3 : 2} fois ${sh2} = ${(m === 4 ? 3 : 2) * sh2}.`, `${m === 4 ? 'A quarter' : 'A third'} of ${tt} is ${sh2}; ${m === 4 ? 3 : 2} times ${sh2} = ${(m === 4 ? 3 : 2) * sh2}.`));
});

// =====================================================================================
// GÉOMÉTRIE, MESURE ET ARGENT
// =====================================================================================
const greedyCoins = (amt, coins = [200, 100, 25, 10, 5]) => { const out = []; let r = amt; for (const c of coins) while (r >= c) { out.push(c); r -= c; } return out; };
const minCoins = (amt, coins) => { const dp = [0]; for (let a = 1; a <= amt; a++) { dp[a] = Infinity; for (const c of coins) if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1; } return dp[amt]; };
function coinSet(R, amt, maxItems = 7) {
  const coins = [200, 100, 25, 10, 5];
  let rem = amt; const out = [];
  while (rem > 0) {
    const ok = coins.filter((c) => c <= rem), c = R.chance(0.6) ? ok[0] : R.pick(ok);
    out.push(c); rem -= c;
    if (out.length > maxItems) return greedyCoins(amt);
  }
  return out.sort((a, b) => b - a);
}
const SHOP = [
  { e: '🧸', fr: 'Un ourson en peluche', en: 'A teddy bear' }, { e: '✏️', fr: 'Un crayon à mine', en: 'A pencil' }, { e: '🍭', fr: 'Une sucette', en: 'A lollipop' },
  { e: '🎈', fr: 'Un ballon', en: 'A balloon' }, { e: '📒', fr: 'Un petit cahier', en: 'A small notebook' }, { e: '🥛', fr: 'Un lait au chocolat', en: 'A chocolate milk' },
  { e: '🍪', fr: 'Un biscuit', en: 'A cookie' }, { e: '🚗', fr: 'Une petite auto', en: 'A toy car' }, { e: '🖍️', fr: 'Une boîte de crayons', en: 'A box of crayons' },
];
def('geo', '🪙', T('Pièces et monnaie', 'Coins and change'), 'Mesure — argent canadien : composer un montant, rendre la monnaie, comparer', (level, R) => {
  const sh = R.pick(SHOP), pay = level === 1 ? 100 : level === 2 ? R.pick([100, 200]) : R.pick([200, 500]);
  const price = 5 * R.int(1, pay / 5 - 1), chg = pay - price;
  const payT = moneyT(pay), pt = moneyT(price);
  const payW = pay === 100 ? T('une pièce de 1 $', 'a $1 coin') : pay === 200 ? T('une pièce de 2 $', 'a $2 coin') : T('un billet de 5 $', 'a $5 bill');
  const k = R.pick([0, 0, 1, 2, 3, 4]);
  if (k === 0) {
    const sums = [...new Set([chg + 5, chg - 5, chg + 10, chg - 10, chg + 25, chg - 25, chg + 100])].filter((v) => v >= 5 && v !== chg);
    const sets = [coinSet(R, chg), ...R.sample(sums, 3).map((v) => coinSet(R, v))];
    return ch(`mc${sh.e}${price}_${pay}`, `${sh.fr} coûte ${pt.fr}. Tu paies avec ${payW.fr}. Quelles pièces la caissière doit-elle te rendre?`, `${sh.en} costs ${pt.en}. You pay with ${payW.en}. Which coins should the cashier give back?`, sets.map((s) => ({ svg: S.money(s, 330) })), { stimulus: { emoji: sh.e }, cols: 2, ...tip(`${payT.fr} ${MINUS} ${pt.fr} = ${moneyT(chg).fr}. Compte à partir du prix jusqu’à ${payT.fr}.`, `${payT.en} ${MINUS} ${pt.en} = ${moneyT(chg).en}. Count up from the price to ${payT.en}.`) });
  }
  if (k === 1) {
    const coins = level === 3 ? [200, 100, 25, 10, 5] : [25, 10, 5];
    const amt = level === 1 ? 5 * R.int(3, 8) : level === 2 ? 5 * R.int(6, 19) : 5 * R.int(20, 79);
    const m = moneyT(amt);
    return kp(`mn${amt}_${level === 3}`, `Quel est le plus petit nombre de pièces pour faire ${m.fr}?`, `What is the smallest number of coins that make ${m.en}?`, minCoins(amt, coins), { tip: T('Commence toujours par la plus grosse pièce possible.', 'Always start with the biggest coin you can.') });
  }
  if (k === 2) {
    const vals = [...new Set([chg + 5, chg - 5, chg + 10, chg - 10, chg + 25, chg - 25, chg + 100, chg - 100, chg + 50])].filter((v) => v > 0 && v < pay && v !== chg);
    return ch(`mr${price}_${pay}${sh.e}`, `${sh.fr} coûte ${pt.fr}. Tu paies avec ${payW.fr}. Combien la caissière te rend-elle?`, `${sh.en} costs ${pt.en}. You pay with ${payW.en}. How much does the cashier give back?`, [chg, ...R.sample(vals, 3)].map((v) => ({ text: moneyT(v) })), { stimulus: { emoji: sh.e }, cols: 2, ...tip(`${payT.fr} ${MINUS} ${pt.fr} = ${moneyT(chg).fr}.`, `${payT.en} ${MINUS} ${pt.en} = ${moneyT(chg).en}.`) });
  }
  const tot = level === 1 ? 5 * R.int(4, 14) : 5 * R.int(10, 50);
  const set = coinSet(R, tot, level === 1 ? 6 : 7), p2 = Math.max(5, tot + R.pick([-25, -10, -5, 0, 5, 10, 25])), m2 = moneyT(p2);
  if (k === 3) return Q('choice', `me${set.join('-')}_${p2}`, `${sh.fr} coûte ${m2.fr}. As-tu assez d’argent?`, `${sh.en} costs ${m2.en}. Do you have enough money?`, { stimulus: { svg: S.money(set, 330) }, options: [{ text: T('Oui', 'Yes') }, { text: T('Non', 'No') }], answer: tot >= p2 ? 0 : 1, fixedOrder: true, cols: 2, ...tip(`Tu as ${moneyT(tot).fr}. ${tot >= p2 ? 'C’est assez.' : `Il manque ${moneyT(p2 - tot).fr}.`}`, `You have ${moneyT(tot).en}. ${tot >= p2 ? 'That is enough.' : `You are ${moneyT(p2 - tot).en} short.`}`) });
  const price2 = tot + 5 * R.int(1, 12);
  return kp(`mm${set.join('-')}_${price2}`, `${sh.fr} coûte ${moneyT(price2).fr}. Combien de cents te manque-t-il?`, `${sh.en} costs ${moneyT(price2).en}. How many more cents do you need?`, price2 - tot, { stimulus: { svg: S.money(set, 330) }, ...tip(`${moneyT(price2).fr} ${MINUS} ${moneyT(tot).fr} = ${price2 - tot} ¢.`, `${moneyT(price2).en} ${MINUS} ${moneyT(tot).en} = ${price2 - tot}¢.`) });
});

// ---- time
const HW = ['', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'];
const HE = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const tkey = (h, m) => `${h}:${m}`;
function timeDistractors(R, h, m, n = 3) {
  const nxt = (x) => (x % 12) + 1, prv = (x) => ((x + 10) % 12) + 1;
  const cands = [[h, (m + 30) % 60], [nxt(h), m], [prv(h), m], [h, (m + 15) % 60], [h, (m + 45) % 60], [nxt(h), (m + 30) % 60], [h, m === 0 ? 30 : 0]];
  if (m > 0) cands.push([m / 5, (h % 12) * 5]);
  const seen = new Set([tkey(h, m)]), out = [];
  for (const c of R.shuffle(cands)) { const key = tkey(c[0], c[1]); if (!seen.has(key) && c[0] >= 1 && c[0] <= 12) { seen.add(key); out.push(c); } if (out.length >= n) break; }
  return out;
}
const EVENTS = [
  ['Je prends mon déjeuner à', 'I eat my breakfast at', 7, 0], ['Je monte dans l’autobus de l’école à', 'I get on the school bus at', 7, 0], ['Je joue dehors à la récréation à', 'I play outside at recess at', 10, 0],
  ['Je fais ma collation après l’école à', 'I have my after-school snack at', 3, 1], ['Je prends mon bain à', 'I take my bath at', 7, 2], ['Je me couche à', 'I go to bed at', 8, 2], ['Je soupe avec ma famille à', 'I eat supper with my family at', 6, 2], ['Je joue au parc après le dîner à', 'I play at the park after lunch at', 2, 1],
];
def('geo', '🕒', T('Lire l’heure', 'Telling time'), 'Mesure — lire l’heure sur une horloge (heure, demie, quart d’heure, 5 minutes), durées', (level, R) => {
  const h = R.int(1, 12), m = level === 1 ? R.pick([0, 30]) : level === 2 ? R.pick([0, 15, 30, 45]) : 5 * R.int(0, 11);
  const k = R.pick(level === 1 ? [0, 0, 1, 2, 5] : level === 2 ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4]);
  const T0 = fmtT(h, m);
  if (k === 0) return ch(`rt${h}:${m}`, 'Quelle heure est-il?', 'What time is it?', [[h, m], ...timeDistractors(R, h, m)].map(([a, b]) => txt(fmtT(a, b))), { stimulus: { svg: S.clock(h, m) }, cols: 2, ...tip(`La petite aiguille indique l’heure (${h}), la grande aiguille indique les minutes (${m}).`, `The short hand shows the hour (${h}), the long hand shows the minutes (${m}).`) });
  if (k === 1) return ch(`wc${h}:${m}`, `Quelle horloge montre ${T0}?`, `Which clock shows ${T0}?`, [[h, m], ...timeDistractors(R, h, m, 2)].map(([a, b]) => ({ svg: S.clock(a, b) })), { cols: 3, ...tip(`À ${T0}, la petite aiguille est sur le ${h}${m ? ' (ou juste après)' : ''} et la grande aiguille sur le ${m / 5 || 12}.`, `At ${T0}, the short hand is on ${h}${m ? ' (or just past it)' : ''} and the long hand on ${m / 5 || 12}.`) });
  if (k === 2) {
    const add = level === 1 ? 60 : level === 2 ? R.pick([30, 60]) : R.pick([15, 30, 45, 60]);
    const tot = (h - 1) * 60 + m + add, nh = (Math.floor(tot / 60) % 12) + 1, nm = tot % 60;
    const addT = add === 60 ? T('1 heure', '1 hour') : T(`${add} minutes`, `${add} minutes`);
    return ch(`la${h}:${m}+${add}`, `Il est ${T0}. Quelle heure sera-t-il dans ${addT.fr}?`, `It is ${T0}. What time will it be in ${addT.en}?`, [[nh, nm], ...timeDistractors(R, nh, nm)].map(([a, b]) => txt(fmtT(a, b))), { stimulus: { svg: S.clock(h, m) }, cols: 2, ...tip(`${T0} + ${addT.fr} = ${fmtT(nh, nm)}.`, `${T0} + ${addT.en} = ${fmtT(nh, nm)}.`) });
  }
  if (k === 3) {
    const m3 = level === 2 ? R.pick([30, 45]) : 5 * R.int(1, 11), ds = (level === 2 ? [30, 45] : [10, 15, 20, 25, 30, 35, 40, 45, 50]).filter((x) => m3 + x >= 60 && m3 + x < 120), d = R.pick(ds.length ? ds : [60 - m3 + 5]), tot = (h - 1) * 60 + m3 + d, nh = (Math.floor(tot / 60) % 12) + 1, nm = tot % 60;
    return kp(`du${h}:${m3}+${d}`, `Le film commence à ${fmtT(h, m3)} et finit à ${fmtT(nh, nm)}. Combien de minutes dure-t-il?`, `The movie starts at ${fmtT(h, m3)} and ends at ${fmtT(nh, nm)}. How many minutes long is it?`, d, { stimulus: { emoji: '🎬' }, ...tip('Compte les minutes entre les deux heures, par bonds de 5 ou de 15.', 'Count the minutes between the two times, by 5s or 15s.') });
  }
  if (k === 4) {
    const q = R.pick([15, 30, 45]), hh = (h % 12) + 1;
    const fr = q === 15 ? `${HW[h]} heure${h > 1 ? 's' : ''} et quart` : q === 30 ? `${HW[h]} heure${h > 1 ? 's' : ''} et demie` : `${HW[hh]} heure${hh > 1 ? 's' : ''} moins le quart`;
    const en = q === 15 ? `quarter past ${HE[h]}` : q === 30 ? `half past ${HE[h]}` : `quarter to ${HE[hh]}`;
    return ch(`wt${h}:${q}`, `Quelle heure est « ${fr} »?`, `Which time is “${en}”?`, [[h, q], ...timeDistractors(R, h, q)].map(([a, b]) => txt(fmtT(a, b))), { cols: 2, ...tip('« Et quart » = 15 minutes après l’heure, « et demie » = 30 minutes, « moins le quart » = 15 minutes avant l’heure suivante.', '“Et quart” = 15 minutes past, “et demie” = 30 minutes past, “moins le quart” = 15 minutes before the next hour.') });
  }
  const ev = R.pick(EVENTS), opts = [T('du matin', 'in the morning'), T('de l’après-midi', 'in the afternoon'), T('du soir', 'in the evening')];
  return Q('choice', `mm${ev[0]}${ev[2]}`, `${ev[0]} ${fmtT(ev[2], 0)}. C’est quel moment de la journée?`, `${ev[1]} ${ev[2]} o’clock. What part of the day is it?`, { options: opts.map((t) => ({ text: t })), answer: ev[3], fixedOrder: true, cols: 3, tip: T('Le matin : avant midi. L’après-midi : après midi jusqu’au souper. Le soir : après le souper.', 'Morning: before noon. Afternoon: from noon to supper. Evening: after supper.') });
});

def('geo', '📅', T('Le calendrier', 'The calendar'), 'Mesure — jours, semaines, mois ; lire et utiliser un calendrier', (level, R) => {
  const mi = R.int(0, 11), days = MDAYS[mi], dow0 = R.int(0, 6), mname = MONTHS.fr[mi], cal = calSvg(mname, dow0, days), p = R.pick(PEOPLE);
  const dayOf = (N) => (dow0 + N - 1) % 7;
  const k = R.pick(level === 1 ? [0, 1, 2, 6, 6] : level === 2 ? [0, 1, 2, 3, 5, 6, 7] : [0, 3, 4, 5, 6, 7, 2]);
  if (k === 0) {
    const N = R.int(1, days), ans = dayOf(N), set = [ans, ...R.sample([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== ans), 3)];
    return ch(`cw${mi}_${dow0}_${N}`, `Quel jour de la semaine est le ${N} ${mname}?`, `What day of the week is ${MONTHS.en[mi]} ${N}?`, set.map((x) => ({ text: T(DAYS.fr[x], DAYS.en[x]) })), { stimulus: { svg: cal }, cols: 2, ...tip('Trouve le numéro dans le calendrier, puis remonte jusqu’à la lettre du jour.', 'Find the number on the calendar, then look up to the day letter.') });
  }
  if (k === 1) { const N = R.int(1, days - 7); return kp(`c7${mi}_${dow0}_${N}`, `Aujourd’hui, c’est le ${N} ${mname}. Quelle sera la date dans 7 jours?`, `Today is ${MONTHS.en[mi]} ${N}. What will the date be in 7 days?`, N + 7, { stimulus: { svg: cal }, ...tip('Dans 7 jours, on retombe sur le même jour de la semaine, juste en dessous.', 'In 7 days it is the same day of the week, just below.') }); }
  if (k === 2) { let N = R.int(1, days - 3), M = R.int(N + 2, Math.min(days, N + (level === 1 ? 8 : 16))); if (M === 2 * N) M = Math.min(days, M + 1); if (M === 2 * N) N = Math.max(1, N - 1); return kp(`cd${mi}_${N}_${M}`, `${p.n} part en vacances le ${M}. Aujourd’hui, c’est le ${N}. Combien de dodos avant le départ?`, `${p.n} leaves on vacation on the ${M}th. Today is the ${N}th. How many sleeps until the trip?`, M - N, { stimulus: { svg: cal }, ...tip(`${M} ${MINUS} ${N} = ${M - N} nuits.`, `${M} ${MINUS} ${N} = ${M - N} nights.`) }); }
  if (k === 3) {
    const m30 = R.sample([3, 5, 8, 10], 2), m31 = R.sample([0, 2, 4, 6, 7, 9, 11], 3), items = [{ i: 1, bin: 0 }, ...m30.map((i) => ({ i, bin: 1 })), ...m31.map((i) => ({ i, bin: 2 }))];
    return Q('sort', `cm${items.map((x) => x.i).sort((a, b) => a - b).join('_')}`, 'Combien de jours y a-t-il dans chaque mois?', 'How many days are there in each month?', { bins: [{ text: T('28 jours', '28 days') }, { text: T('30 jours', '30 days') }, { text: T('31 jours', '31 days') }], items: R.shuffle(items).map((x) => ({ text: T(MONTHS.fr[x.i], MONTHS.en[x.i]), bin: x.bin })), ...tip('Avril, juin, septembre, novembre : 30 jours. Février : 28 jours. Les autres : 31 jours.', 'April, June, September, November: 30 days. February: 28 days. The others: 31 days.') });
  }
  if (k === 4) {
    const d = R.int(0, 6), n = R.int(2, 3), first = ((d - dow0 + 7) % 7) + 1, ans = first + 7 * (n - 1);
    if (ans <= days) return kp(`cn${mi}_${dow0}_${d}_${n}`, `Quelle est la date du ${n}e ${DAYS.fr[d]} de ce mois?`, `What is the date of the ${n === 2 ? '2nd' : '3rd'} ${DAYS.en[d]} of this month?`, ans, { stimulus: { svg: cal }, ...tip(`Trouve le 1er ${DAYS.fr[d]} (le ${first}), puis ajoute 7 pour chaque semaine.`, `Find the 1st ${DAYS.en[d]} (the ${first}th), then add 7 for each week.`) });
  }
  if (k === 5) { const N = R.int(1, days - 14); return kp(`c14${mi}_${dow0}_${N}`, `Aujourd’hui, c’est le ${N} ${mname}. Quelle sera la date dans 2 semaines?`, `Today is ${MONTHS.en[mi]} ${N}. What will the date be in 2 weeks?`, N + 14, { stimulus: { svg: cal }, ...tip('2 semaines = 14 jours : on ajoute 14.', '2 weeks = 14 days: add 14.') }); }
  if (k === 6) {
    const w = level === 1 ? R.int(2, 4) : R.int(2, 6), d = level === 3 ? R.int(1, 6) : 0;
    return kp(`cs${w}_${d}`, d ? `Combien de jours y a-t-il dans ${w} semaines et ${d} ${d > 1 ? 'jours' : 'jour'}?` : `Combien de jours y a-t-il dans ${w} semaines?`, d ? `How many days are there in ${w} weeks and ${d} ${d > 1 ? 'days' : 'day'}?` : `How many days are there in ${w} weeks?`, 7 * w + d, tip(`1 semaine = 7 jours : ${w} × 7${d ? ` + ${d}` : ''} = ${7 * w + d}.`, `1 week = 7 days: ${w} × 7${d ? ` + ${d}` : ''} = ${7 * w + d}.`));
  }
  const i = R.int(0, 6), n = R.int(2, level === 3 ? 12 : 6), back = level === 3 && R.chance(0.5), ans = (i + (back ? -n : n) + 7 * 3) % 7, set = [ans, ...R.sample([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== ans), 3)];
  return ch(`cj${i}_${n}${back}`, back ? `Aujourd’hui, c’est ${DAYS.fr[i]}. Quel jour était-ce il y a ${n} jours?` : `Aujourd’hui, c’est ${DAYS.fr[i]}. Quel jour sera-t-on dans ${n} jours?`, back ? `Today is ${DAYS.en[i]}. What day was it ${n} days ago?` : `Today is ${DAYS.en[i]}. What day will it be in ${n} days?`, set.map((x) => ({ text: T(DAYS.fr[x], DAYS.en[x]) })), { cols: 2, ...tip('Après 7 jours, on retombe sur le même jour de la semaine. Compte seulement les jours en trop.', 'After 7 days we are back on the same day of the week. Only count the extra days.') });
});

const OBJL = [
  { e: '✏️', fr: 'Un crayon neuf', en: 'A new pencil', ok: '15 cm', bad: ['15 m', '1 m', '150 cm'] },
  { e: '🚌', fr: 'Un autobus scolaire', en: 'A school bus', ok: '12 m', bad: ['12 cm', '2 m', '120 m'] },
  { e: '🚪', fr: 'La porte de la classe', en: 'The classroom door', ok: '2 m', bad: ['2 cm', '20 cm', '20 m'] },
  { e: '👟', fr: 'Un soulier d’enfant', en: 'A child’s shoe', ok: '20 cm', bad: ['20 m', '2 m', '2 cm'] },
  { e: '🛏️', fr: 'Un lit d’adulte', en: 'An adult bed', ok: '2 m', bad: ['20 cm', '20 m', '2 cm'] },
  { e: '⚽', fr: 'Un terrain de soccer', en: 'A soccer field', ok: '100 m', bad: ['100 cm', '10 cm', '1 m'] },
  { e: '👶', fr: 'Un bébé qui vient de naître', en: 'A newborn baby', ok: '50 cm', bad: ['50 m', '5 m', '5 cm'] },
  { e: '🧒', fr: 'Un enfant de 2e année', en: 'A 2nd grade child', ok: '125 cm', bad: ['125 m', '12 cm', '5 m'] },
];
def('geo', '📏', T('Centimètres et mètres', 'Centimetres and metres'), 'Mesure — mesurer en cm et en m, comparer des longueurs, relation m–cm', (level, R) => {
  const k = R.pick(level === 1 ? [0, 0, 1, 2, 3] : [0, 1, 2, 3, 4]);
  if (k === 0) {
    const a = R.int(1, level === 1 ? 4 : 7), len = R.int(2, Math.min(9, 15 - a));
    return kp(`ro${a}_${len}`, 'Combien de centimètres mesure la bande rose?', 'How many centimetres long is the pink strip?', len, { stimulus: { svg: rulerBars([{ a, b: a + len }]) }, ...tip(`La bande ne commence pas à 0 ! Elle va de ${a} à ${a + len} : ${a + len} ${MINUS} ${a} = ${len} cm.`, `The strip doesn’t start at 0! It goes from ${a} to ${a + len}: ${a + len} ${MINUS} ${a} = ${len} cm.`) });
  }
  if (k === 1) {
    const l1 = R.int(3, 11), l2 = R.int(3, 11), a1 = R.int(0, 15 - l1), a2 = R.int(0, 15 - l2);
    if (l1 === l2) return kp(`rc${a1}_${l1}b`, 'Combien de centimètres mesure la bande A?', 'How many centimetres long is strip A?', l1, { stimulus: { svg: rulerBars([{ a: a1, b: a1 + l1, label: 'A' }]) }, ...tip(`La bande va de ${a1} à ${a1 + l1} : ${l1} cm.`, `The strip goes from ${a1} to ${a1 + l1}: ${l1} cm.`) });
    const diff = R.chance(level === 1 ? 0.3 : 0.6), bars = [{ a: a1, b: a1 + l1, label: 'A' }, { a: a2, b: a2 + l2, label: 'B' }];
    if (!diff) return Q('choice', `rl${a1}_${l1}_${a2}_${l2}`, 'Quelle bande est la plus longue?', 'Which strip is the longest?', { stimulus: { svg: rulerBars(bars) }, options: [{ text: 'A' }, { text: 'B' }], answer: l1 > l2 ? 0 : 1, fixedOrder: true, cols: 2, ...tip(`A mesure ${l1} cm et B mesure ${l2} cm.`, `A is ${l1} cm and B is ${l2} cm.`) });
    return kp(`rd${a1}_${l1}_${a2}_${l2}`, 'De combien de centimètres la bande la plus longue dépasse-t-elle l’autre?', 'By how many centimetres is the longer strip longer than the other?', Math.abs(l1 - l2), { stimulus: { svg: rulerBars(bars) }, ...tip(`Mesure chaque bande : ${l1} cm et ${l2} cm. Puis soustrais.`, `Measure each strip: ${l1} cm and ${l2} cm. Then subtract.`) });
  }
  if (k === 2) {
    const o = R.pick(OBJL), opts = [o.ok, ...R.sample(o.bad, 3)];
    return ch(`re${o.e}${opts.slice(1).join('')}`, `${o.fr} : quelle mesure est la plus probable?`, `${o.en}: which measurement is the most likely?`, opts.map(txt), { stimulus: { emoji: o.e }, cols: 2, ...tip('Un centimètre, c’est la largeur d’un ongle; un mètre, c’est une grande enjambée.', 'A centimetre is about the width of a fingernail; a metre is a big stride.') });
  }
  if (k === 3) {
    if (level === 1) { const m = R.int(2, 5); return kp(`rm${m}`, `1 mètre = 100 centimètres. Combien de centimètres y a-t-il dans ${m} ${m > 1 ? 'mètres' : 'mètre'}?`, `1 metre = 100 centimetres. How many centimetres are there in ${m} ${m > 1 ? 'metres' : 'metre'}?`, m * 100, tip(`${m} × 100 = ${m * 100}.`, `${m} × 100 = ${m * 100}.`)); }
    if (level === 2) { const m = R.int(2, 9), toCm = R.chance(0.6); return toCm ? kp(`rn${m}`, `Combien de centimètres y a-t-il dans ${m} mètres?`, `How many centimetres are there in ${m} metres?`, m * 100, tip('1 m = 100 cm.', '1 m = 100 cm.')) : kp(`rp${m}`, `${m * 100} cm = ? m`, `${m * 100} cm = ? m`, m, tip('100 cm = 1 m.', '100 cm = 1 m.')); }
    const m = R.int(1, 5), c = 5 * R.int(1, 19);
    return kp(`rq${m}_${c}`, `${m} m et ${c} cm = ? cm`, `${m} m and ${c} cm = ? cm`, m * 100 + c, tip(`${m} m = ${m * 100} cm, puis ajoute ${c} cm.`, `${m} m = ${m * 100} cm, then add ${c} cm.`));
  }
  const pool = [30, 45, 60, 80, 90, 100, 120, 150, 200, 250, 300], vals = R.sample(pool, 4).sort((a, b) => a - b), f = (v) => (v % 100 === 0 ? `${v / 100} m` : `${v} cm`);
  return Q('order', `ro${vals.join('_')}`, 'Place ces longueurs de la plus courte à la plus longue.', 'Put these lengths from the shortest to the longest.', { tiles: vals.map(f), ...tip('Change tout en centimètres pour comparer : 1 m = 100 cm.', 'Change everything to centimetres to compare: 1 m = 100 cm.') });
});

const HEAVY = [['🐘', '🐭'], ['🚛', '🚲'], ['🪨', '🪶'], ['🍉', '🍇'], ['🐋', '🐟'], ['🏠', '🧱'], ['🎒', '✏️'], ['🚗', '🏍️']];
const BIG = [['🛁', '🥤'], ['🪣', '🥄'], ['🛢️', '🥛'], ['🍲', '🧪'], ['🛁', '🍼']];
const MASSU = [['un sac de pommes de terre', 'a bag of potatoes', 1], ['un élève de 2e année', 'a 2nd grade student', 1], ['un gros chien', 'a big dog', 1], ['une plume', 'a feather', 0], ['un raisin', 'a grape', 0], ['une gomme à effacer', 'an eraser', 0]];
const CAPU = [['une baignoire', 'a bathtub', 1], ['un seau d’eau', 'a bucket of water', 1], ['un aquarium', 'a fish tank', 1], ['une cuillère à thé', 'a teaspoon', 0], ['un bouchon de bouteille', 'a bottle cap', 0], ['une cuillère à soupe', 'a tablespoon', 0]];
const CTXT = [
  ['On fait un bonhomme de neige.', 'We build a snowman.', '❄️', '−5 °C', ['30 °C', '20 °C']],
  ['On se baigne dans la piscine en été.', 'We swim in the pool in summer.', '🏊', '30 °C', ['−10 °C', '5 °C']],
  ['L’eau gèle et devient de la glace.', 'Water freezes into ice.', '🧊', '0 °C', ['25 °C', '50 °C']],
  ['C’est une journée de printemps agréable.', 'It is a pleasant spring day.', '🌸', '15 °C', ['−20 °C', '40 °C']],
  ['La soupe est bien chaude.', 'The soup is nice and hot.', '🍲', '70 °C', ['20 °C', '0 °C']],
  ['C’est une journée de grand froid en janvier.', 'It is a very cold day in January.', '🥶', '−20 °C', ['10 °C', '25 °C']],
  ['Quelle est la température normale du corps d’une personne en santé?', 'What is the normal body temperature of a healthy person?', '🌡️', '37 °C', ['10 °C', '60 °C']],
];
def('geo', '⚖️', T('Masse, capacité et température', 'Mass, capacity and temperature'), 'Mesure — comparer des masses et des capacités, unités g/kg et mL/L, lire un thermomètre', (level, R) => {
  const k = R.pick(level === 1 ? [0, 1, 2, 3, 4, 8] : level === 2 ? [0, 1, 2, 3, 4, 6, 7, 8] : [3, 4, 5, 6, 7, 8]);
  if (k === 0) { const [a, b] = R.pick(HEAVY), heavy = R.chance(0.5); return ch(`mh${a}${b}${heavy}`, heavy ? 'Lequel est le plus lourd?' : 'Lequel est le plus léger?', heavy ? 'Which one is heavier?' : 'Which one is lighter?', (heavy ? [a, b] : [b, a]).map((e) => ({ emoji: e })), { cols: 2, ...tip(heavy ? 'Le plus lourd a la plus grande masse.' : 'Le plus léger a la plus petite masse.', heavy ? 'The heavier one has more mass.' : 'The lighter one has less mass.') }); }
  if (k === 1) { const [a, b] = R.pick(HEAVY), leftH = R.chance(0.5), l = leftH ? a : b, r = leftH ? b : a; return ch(`mb${a}${b}${leftH}`, 'Regarde la balance. Quel objet est le plus lourd?', 'Look at the scale. Which object is heavier?', [a, b].map((e) => ({ emoji: e })), { stimulus: { svg: balance(l, r, leftH) }, cols: 2, ...tip('Le plateau le plus bas porte l’objet le plus lourd.', 'The lower pan holds the heavier object.') }); }
  if (k === 2) { const [a, b] = R.pick(BIG), more = R.chance(0.6); return ch(`mk${a}${b}${more}`, more ? 'Quel contenant peut contenir le plus d’eau?' : 'Quel contenant peut contenir le moins d’eau?', more ? 'Which container can hold the most water?' : 'Which container can hold the least water?', (more ? [a, b] : [b, a]).map((e) => ({ emoji: e })), { cols: 2, ...tip('La capacité, c’est la quantité qu’un contenant peut contenir.', 'Capacity is how much a container can hold.') }); }
  if (k === 3) {
    const mass = R.chance(0.5), it = R.pick(mass ? MASSU : CAPU), opts = mass ? [T('des grammes (g)', 'grams (g)'), T('des kilogrammes (kg)', 'kilograms (kg)')] : [T('des millilitres (mL)', 'millilitres (mL)'), T('des litres (L)', 'litres (L)')];
    return Q('choice', `mu${it[0]}`, mass ? `Pour peser ${it[0]}, on utilise surtout…` : `Pour mesurer ce que contient ${it[0]}, on utilise surtout…`, mass ? `To weigh ${it[1]}, we mostly use…` : `To measure what ${it[1]} holds, we mostly use…`, { options: opts.map((t) => ({ text: t })), answer: it[2], fixedOrder: true, cols: 2, ...tip(mass ? 'Petit : grammes. Gros ou lourd : kilogrammes (1 kg = 1000 g).' : 'Petite quantité : millilitres. Grande quantité : litres (1 L = 1000 mL).', mass ? 'Small: grams. Big or heavy: kilograms (1 kg = 1000 g).' : 'Small amount: millilitres. Big amount: litres (1 L = 1000 mL).') });
  }
  if (k === 4) { const t = 5 * R.int(1, 8); return kp(`mt${t}`, 'Quelle température indique le thermomètre? (en °C)', 'What temperature does the thermometer show? (in °C)', t, { stimulus: { svg: thermo([t]) }, ...tip('Lis le chiffre le plus près du haut du liquide rouge. Entre deux nombres de 10, il y a une marque à 5.', 'Read the number closest to the top of the red liquid. Between two tens there is a mark at 5.') }); }
  if (k === 5) {
    const t = -5 * R.int(1, 4), vals = [`${MINUS}${-t} °C`, `${-t} °C`, `${MINUS}${-t + 5} °C`, `${MINUS}${-t + 10} °C`];
    return ch(`mn${t}`, 'Quelle température indique le thermomètre?', 'What temperature does the thermometer show?', vals.map(txt), { stimulus: { svg: thermo([t]) }, cols: 2, ...tip('Sous le 0, le liquide est plus bas : la température est négative (moins).', 'Below 0 the liquid is lower: the temperature is negative (minus).') });
  }
  if (k === 6) { const c = R.pick(CTXT), opts = [c[3], ...c[4]]; return ch(`mx${c[2]}`, c[0].endsWith('?') ? c[0] : c[0] + ' Quelle température est la plus probable?', c[1].endsWith('?') ? c[1] : c[1] + ' Which temperature is the most likely?', opts.map(txt), { stimulus: { emoji: c[2] }, cols: 3, ...tip('0 °C : l’eau gèle. 20 °C : il fait doux. 30 °C : il fait très chaud.', '0°C: water freezes. 20°C: mild. 30°C: very hot.') }); }
  if (k === 7) {
    const a = 5 * R.int(level === 3 ? -4 : 0, 8);
    let b = 5 * R.int(level === 3 ? -4 : 0, 8);
    if (a === b) b += 5;
    const colder = R.chance(0.5);
    return Q('choice', `mw${a}_${b}${colder}`, colder ? 'Quel thermomètre indique la température la plus froide?' : 'Quel thermomètre indique la température la plus chaude?', colder ? 'Which thermometer shows the coldest temperature?' : 'Which thermometer shows the hottest temperature?', { stimulus: { svg: thermo([a, b]) }, options: [{ text: 'A' }, { text: 'B' }], answer: (colder ? a < b : a > b) ? 0 : 1, fixedOrder: true, cols: 2, ...tip('Plus le liquide est haut, plus il fait chaud.', 'The higher the liquid, the warmer it is.') });
  }
  const items = [['−10 °C', 0], ['−2 °C', 0], ['3 °C', 0], ['28 °C', 1], ['33 °C', 1], ['38 °C', 1], ['0 °C', 0], ['40 °C', 1]];
  const cold = R.sample(items.filter((x) => x[1] === 0), 3), hot = R.sample(items.filter((x) => x[1] === 1), 3);
  return Q('sort', `mq${[...cold, ...hot].map((x) => x[0]).join('')}`, 'Il fait froid ou il fait chaud?', 'Is it cold or hot?', { bins: [{ text: T('froid', 'cold'), emoji: '🥶' }, { text: T('chaud', 'hot'), emoji: '🥵' }], items: R.shuffle([...cold, ...hot]).map((x) => ({ text: x[0], bin: x[1] })), ...tip('Sous 5 °C : froid. Plus de 25 °C : chaud.', 'Under 5°C: cold. Over 25°C: hot.') });
});

// ---- solides, polygones, symétrie, frises, repérage
const SOLG = {
  cube: { fr: 'ce cube', en: 'this cube', F: 6, E: 12, V: 8 },
  prisme: { fr: 'ce prisme à base rectangulaire', en: 'this rectangular prism', F: 6, E: 12, V: 8 },
  pyramide: { fr: 'cette pyramide à base carrée', en: 'this square-based pyramid', F: 5, E: 8, V: 5 },
};
const RIDDLES = [
  ['J’ai 5 sommets.', 'I have 5 vertices.', 'pyramide', []],
  ['J’ai 5 faces.', 'I have 5 faces.', 'pyramide', []],
  ['J’ai une pointe (un seul sommet) et une face courbe.', 'I have one point (one vertex) and a curved face.', 'cone', []],
  ['Mes 6 faces sont toutes des carrés.', 'My 6 faces are all squares.', 'cube', ['prisme']],
  ['Je n’ai aucune face plane.', 'I have no flat face.', 'sphere', []],
  ['J’ai 2 faces planes et 1 face courbe.', 'I have 2 flat faces and 1 curved face.', 'cylindre', []],
];
const SOLN = { cube: ['le cube', 'the cube'], prisme: ['le prisme', 'the prism'], pyramide: ['la pyramide', 'the pyramid'], cylindre: ['le cylindre', 'the cylinder'], cone: ['le cône', 'the cone'], sphere: ['la sphère', 'the sphere'] };
def('geo', '🧊', T('Faces, arêtes et sommets', 'Faces, edges and vertices'), 'Géométrie — solides : faces, arêtes, sommets, construire avec des cubes', (level, R) => {
  const k = R.pick(level === 1 ? [0, 1, 2, 3, 4, 6, 7, 8] : level === 2 ? [0, 1, 2, 3, 4, 6, 7, 8] : [0, 1, 3, 4, 5, 6, 7, 8]);
  const NAMES = { F: ['faces', 'faces'], E: ['arêtes', 'edges'], V: ['sommets', 'vertices'] };
  if (k === 0) {
    const s = R.pick(['cube', 'prisme', 'pyramide']), p = R.pick(level === 1 ? ['F', 'V'] : ['F', 'E', 'V']), g = SOLG[s];
    return kp(`so${s}${p}`, `Combien de ${NAMES[p][0]} a ${g.fr}?`, `How many ${NAMES[p][1]} does ${g.en} have?`, g[p], { stimulus: { svg: S.solid(s) }, ...tip(p === 'F' ? 'Une face est une surface plate du solide.' : p === 'E' ? 'Une arête est la ligne où deux faces se rencontrent.' : 'Un sommet est un coin : l’endroit où des arêtes se rencontrent.', p === 'F' ? 'A face is a flat surface of the solid.' : p === 'E' ? 'An edge is the line where two faces meet.' : 'A vertex is a corner where edges meet.') });
  }
  if (k === 1) {
    const [fr, en, ans, no] = R.pick(RIDDLES), pool = Object.keys(SOLN).filter((x) => x !== ans && !no.includes(x));
    return ch(`sr${ans}${fr.length}`, `Quel solide suis-je? ${fr}`, `Which solid am I? ${en}`, [ans, ...R.sample(pool, 3)].map((x) => ({ svg: S.solid(x) })), { cols: 2, ...tip(`C’est ${SOLN[ans][0]}.`, `It is ${SOLN[ans][1]}.`) });
  }
  if (k === 2) {
    const s = R.pick([['cylindre', 2, 'ce cylindre', 'this cylinder'], ['cone', 1, 'ce cône', 'this cone'], ['sphere', 0, 'cette sphère', 'this sphere']]);
    return kp(`sp${s[0]}`, `Combien de faces planes a ${s[2]}?`, `How many flat faces does ${s[3]} have?`, s[1], { stimulus: { svg: S.solid(s[0]) }, ...tip('Une face plane est plate : on peut y poser une règle. Une face courbe roule.', 'A flat face is flat: you can lay a ruler on it. A curved face rolls.') });
  }
  if (k === 3) {
    const p = R.pick(['F', 'V']), more = R.chance(0.5), a = SOLG.cube[p], b = SOLG.pyramide[p];
    const win = more ? (a > b ? 'cube' : 'pyramide') : (a < b ? 'cube' : 'pyramide'), lose = win === 'cube' ? 'pyramide' : 'cube';
    return ch(`sc${p}${more}`, `Quel solide a ${more ? 'le plus' : 'le moins'} de ${NAMES[p][0]}?`, `Which solid has the ${more ? 'most' : 'fewest'} ${NAMES[p][1]}?`, [win, lose].map((x) => ({ svg: S.solid(x) })), { cols: 2, ...tip(`Le cube a ${SOLG.cube[p]} ${NAMES[p][0]}, la pyramide en a ${SOLG.pyramide[p]}.`, `The cube has ${SOLG.cube[p]} ${NAMES[p][1]}, the pyramid has ${SOLG.pyramide[p]}.`) });
  }
  if (k === 4) {
    const n = level === 1 ? R.int(2, 3) : level === 2 ? 3 : 4, layers = [];
    let cur = R.int(1, 3);
    for (let i = 0; i < n; i++) { layers.push(cur); cur += R.int(1, 2); }
    return kp(`st${layers.join('')}`, 'Combien de petits cubes y a-t-il dans cette tour?', 'How many small cubes are there in this tower?', layers.reduce((a, b) => a + b, 0), { stimulus: { svg: tower(layers) }, ...tip(`Additionne chaque étage : ${layers.join(' + ')} = ${layers.reduce((a, b) => a + b, 0)}.`, `Add each layer: ${layers.join(' + ')} = ${layers.reduce((a, b) => a + b, 0)}.`) });
  }
  if (k === 6) {
    const r = R.int(2, level === 1 ? 4 : 5), c = R.int(2, level === 1 ? 4 : 6), f = level === 1 ? 1 : R.int(2, 3), tot = r * c * f;
    return kp(`sb${r}_${c}_${f}`, f === 1 ? `Une couche de cubes a ${r} rangées de ${c} cubes. Combien de cubes y a-t-il?` : `Une boîte en cubes a ${f} étages. Chaque étage a ${r} rangées de ${c} cubes. Combien de cubes y a-t-il en tout?`, f === 1 ? `A layer of cubes has ${r} rows of ${c} cubes. How many cubes are there?` : `A box made of cubes has ${f} floors. Each floor has ${r} rows of ${c} cubes. How many cubes are there in all?`, tot, { stimulus: { emoji: '🧊' }, ...tip(f === 1 ? `${r} × ${c} = ${tot}.` : `Un étage : ${r} × ${c} = ${r * c}. Puis ${f} étages : ${r * c} × ${f} = ${tot}.`, f === 1 ? `${r} × ${c} = ${tot}.` : `One floor: ${r} × ${c} = ${r * c}. Then ${f} floors: ${r * c} × ${f} = ${tot}.`) });
  }
  if (k === 7) {
    const p = R.pick(['F', 'E', 'V']), n = R.int(2, level === 1 ? 5 : 9);
    return kp(`sn${p}${n}`, `Un cube a ${SOLG.cube[p]} ${NAMES[p][0]}. Combien de ${NAMES[p][0]} ont ${n} cubes séparés?`, `A cube has ${SOLG.cube[p]} ${NAMES[p][1]}. How many ${NAMES[p][1]} do ${n} separate cubes have?`, SOLG.cube[p] * n, { stimulus: { svg: S.solid('cube') }, ...tip(`${n} × ${SOLG.cube[p]} = ${n * SOLG.cube[p]}.`, `${n} × ${SOLG.cube[p]} = ${n * SOLG.cube[p]}.`) });
  }
  if (k === 8) {
    const Z = [['faces triangulaires', 'triangular faces', 'une pyramide à base carrée', 'a square-based pyramid', 4, 'pyramide'], ['faces carrées', 'square faces', 'une pyramide à base carrée', 'a square-based pyramid', 1, 'pyramide'], ['faces carrées', 'square faces', 'un cube', 'a cube', 6, 'cube'], ['faces rectangulaires', 'rectangular faces', 'un prisme à base rectangulaire', 'a rectangular prism', 6, 'prisme']];
    const z = R.pick(Z);
    return kp(`sf${z[0]}${z[5]}`, `Combien de ${z[0]} a ${z[2]}?`, `How many ${z[1]} does ${z[3]} have?`, z[4], { stimulus: { svg: S.solid(z[5]) }, ...tip('Regarde la forme de chaque face du solide.', 'Look at the shape of each face of the solid.') });
  }
  const p = R.pick(['F', 'E', 'V']);
  return kp(`sd${p}`, `Combien de ${NAMES[p][0]} de plus le cube a-t-il que la pyramide à base carrée?`, `How many more ${NAMES[p][1]} does the cube have than the square-based pyramid?`, SOLG.cube[p] - SOLG.pyramide[p], { stimulus: { svg: S.solid('cube') }, ...tip(`${SOLG.cube[p]} ${MINUS} ${SOLG.pyramide[p]} = ${SOLG.cube[p] - SOLG.pyramide[p]}.`, `${SOLG.cube[p]} ${MINUS} ${SOLG.pyramide[p]} = ${SOLG.cube[p] - SOLG.pyramide[p]}.`) });
});

const PNAME = { 3: ['triangle', 'triangle'], 4: ['quadrilatère', 'quadrilateral'], 5: ['pentagone', 'pentagon'], 6: ['hexagone', 'hexagon'], 8: ['octogone', 'octagon'] };
const PQUAD = { carre: ['carré', 'square'], rectangle: ['rectangle', 'rectangle'], losange: ['losange', 'rhombus'] };
def('geo', '⬡', T('Polygones : côtés et sommets', 'Polygons: sides and vertices'), 'Géométrie — figures planes : côtés, sommets, polygones (triangle, quadrilatère, pentagone, hexagone, octogone)', (level, R) => {
  const sides = level === 1 ? [3, 4, 5, 6] : [3, 4, 5, 6, 8], n = R.pick(sides), col = R.pick(COLS5), rot = (R.int(0, 11) * Math.PI) / 6;
  const fig = (nn, c = col) => poly(nn, c, (R.int(0, 11) * Math.PI) / 6, level === 1 ? null : jitter(R, nn));
  const k = R.pick(level === 1 ? [0, 1, 2, 3] : level === 2 ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 5, 6]);
  if (k === 0) return kp(`pc${n}${level}_${R.int(0, 99)}`, 'Combien de côtés a cette figure?', 'How many sides does this shape have?', n, { stimulus: { svg: poly(n, col, rot, level === 1 ? null : jitter(R, n)) }, ...tip('Un côté est un segment droit. Compte-les en faisant le tour de la figure.', 'A side is a straight segment. Count them going around the shape.') });
  if (k === 1) return kp(`pv${n}${level}_${R.int(0, 99)}`, 'Combien de sommets (coins) a cette figure?', 'How many vertices (corners) does this shape have?', n, { stimulus: { svg: poly(n, col, rot, level === 1 ? null : jitter(R, n)) }, ...tip('Un polygone a autant de sommets que de côtés.', 'A polygon has as many vertices as sides.') });
  if (k === 2) { const ns = [n, ...R.sample(sides.filter((x) => x !== n), 3)]; return ch(`pn${n}_${R.int(0, 99)}`, 'Comment s’appelle cette figure?', 'What is this shape called?', ns.map((x) => txt(T(PNAME[x][0], PNAME[x][1]).fr)).map((o, i) => ({ text: T(PNAME[ns[i]][0], PNAME[ns[i]][1]) })), { stimulus: { svg: poly(n, col, rot, level === 1 ? null : jitter(R, n)) }, cols: 2, ...tip(`${PNAME[n][0]} : ${n} côtés. (tri = 3, quadri = 4, penta = 5, hexa = 6, octo = 8)`, `${PNAME[n][1]}: ${n} sides.`) }); }
  if (k === 3) { const ns = [n, ...R.sample(sides.filter((x) => x !== n), 2)]; return ch(`pq${ns.join('')}_${R.int(0, 99)}`, `Quelle figure a ${n} côtés?`, `Which shape has ${n} sides?`, ns.map((x) => ({ svg: fig(x, R.pick(COLS5)) })), { cols: 3, ...tip('Compte les côtés de chaque figure.', 'Count the sides of each shape.') }); }
  if (k === 4) {
    const NS = [['triangle', 'triangle', 0], ['carré', 'square', 1], ['rectangle', 'rectangle', 1], ['losange', 'rhombus', 1], ['pentagone', 'pentagon', 2], ['hexagone', 'hexagon', 2], ['octogone', 'octagon', 2]];
    const items = [...R.sample(NS.filter((x) => x[2] === 0), 1), ...R.sample(NS.filter((x) => x[2] === 1), 2), ...R.sample(NS.filter((x) => x[2] === 2), 3)];
    return Q('sort', `ps${items.map((x) => x[0]).join('')}`, 'Classe les figures selon leur nombre de côtés.', 'Sort the shapes by their number of sides.', { bins: [{ text: T('3 côtés', '3 sides') }, { text: T('4 côtés', '4 sides') }, { text: T('5 côtés ou plus', '5 sides or more') }], items: R.shuffle(items).map((x) => ({ text: T(x[0], x[1]), bin: x[2] })), ...tip('Triangle : 3. Carré, rectangle, losange : 4. Pentagone : 5, hexagone : 6, octogone : 8.', 'Triangle: 3. Square, rectangle, rhombus: 4. Pentagon: 5, hexagon: 6, octagon: 8.') });
  }
  if (k === 5) {
    const ps = R.sample([3, 4, 5, 6, 8], 3), figs = [{ svg: S.shape('cercle', col) }, ...ps.map((x) => ({ svg: fig(x, R.pick(COLS5)) }))];
    return ch(`pn${ps.join('')}_${R.int(0, 99)}`, 'Quelle figure n’est PAS un polygone?', 'Which shape is NOT a polygon?', figs, { cols: 2, ...tip('Un polygone n’a que des côtés droits. Le cercle est rond : il n’a pas de côté.', 'A polygon has only straight sides. The circle is round: it has no sides.') });
  }
  const q = R.pick(['carre', 'rectangle', 'losange']);
  const desc = { carre: ['J’ai 4 côtés égaux et 4 coins droits.', 'I have 4 equal sides and 4 right corners.'], losange: ['J’ai 4 côtés égaux, mais mes coins ne sont pas droits.', 'I have 4 equal sides, but my corners are not right angles.'], rectangle: ['J’ai 4 coins droits, mais mes côtés ne sont pas tous égaux.', 'I have 4 right corners, but my sides are not all equal.'] }[q];
  return ch(`pm${q}`, `Qui suis-je? ${desc[0]}`, `Who am I? ${desc[1]}`, ['carre', 'rectangle', 'losange', 'cercle'].filter((x) => x !== q).slice(0, 3).reduce((a, x) => [...a, x], [q]).map((x) => ({ text: x === 'cercle' ? T('un cercle', 'a circle') : T(`un ${PQUAD[x][0]}`, `a ${PQUAD[x][1]}`) })), { cols: 2, ...tip('Un carré a tout égal. Un rectangle a des coins droits. Un losange a des côtés égaux.', 'A square has everything equal. A rectangle has right corners. A rhombus has equal sides.') });
});

const LET_Y = 'AHIMOTUVWXY'.split(''), LET_N = 'FGJKLNPQRSZ'.split('');
const parallelogram = () => svg(140, 140, `<polygon points="28,108 100,108 126,34 54,34" fill="${C.green}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
function rectAxis(kind) {
  const x0 = 8, y0 = 30, w = 124, h = 70, ln = { v: [x0 + w / 2, y0 - 8, x0 + w / 2, y0 + h + 8], d: [x0, y0, x0 + w, y0 + h], off: [x0 + w * 0.3, y0 - 8, x0 + w * 0.3, y0 + h + 8], offh: [x0 - 6, y0 + h * 0.75, x0 + w + 6, y0 + h * 0.75] }[kind];
  return svg(140, 130, `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${C.light}" stroke="${C.ink}" stroke-width="4"/><line x1="${ln[0]}" y1="${ln[1]}" x2="${ln[2]}" y2="${ln[3]}" stroke="${C.orange}" stroke-width="5" stroke-dasharray="8 6"/>`);
}
def('geo', '🦋', T('Axes de symétrie', 'Lines of symmetry'), 'Géométrie — symétrie : axe de symétrie, figures et lettres symétriques, reflet', (level, R) => {
  const k = R.pick(level === 1 ? [0, 0, 1, 2, 3] : level === 2 ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 4]);
  if (k === 0) {
    const y = R.sample(LET_Y, 3), n = R.sample(LET_N, 3);
    return Q('sort', `ly${y.join('')}${n.join('')}`, 'Ces lettres ont-elles un axe de symétrie vertical (de haut en bas)?', 'Do these letters have a vertical line of symmetry (top to bottom)?', { bins: [{ text: T('Oui, symétrique', 'Yes, symmetrical'), emoji: '🦋' }, { text: T('Non', 'No'), emoji: '❌' }], items: R.shuffle([...y.map((l) => ({ text: l, bin: 0 })), ...n.map((l) => ({ text: l, bin: 1 }))]), ...tip('Plie la lettre en deux de haut en bas : si les deux moitiés se superposent, elle est symétrique.', 'Fold the letter in two from top to bottom: if the halves match, it is symmetrical.') });
  }
  if (k === 1) {
    const s = R.pick([['carre', 4, 'ce carré', 'this square'], ['rectangle', 2, 'ce rectangle', 'this rectangle'], ['losange', 2, 'ce losange', 'this rhombus']]);
    return kp(`sa${s[0]}`, `Combien d’axes de symétrie a ${s[2]}?`, `How many lines of symmetry does ${s[3]} have?`, s[1], { stimulus: { svg: S.shape(s[0]) }, ...tip(s[0] === 'carre' ? 'Le carré se plie en deux de 4 façons : 2 au milieu et 2 en diagonale.' : s[0] === 'rectangle' ? 'Le rectangle se plie en deux de 2 façons : au milieu, dans les deux sens (pas en diagonale).' : 'Le losange se plie en deux de 2 façons : suivant ses deux diagonales.', s[0] === 'carre' ? 'The square folds in two in 4 ways: 2 through the middle and 2 along the diagonals.' : s[0] === 'rectangle' ? 'The rectangle folds in 2 ways: through the middle, both directions (not along a diagonal).' : 'The rhombus folds in 2 ways: along its two diagonals.') });
  }
  if (k === 2) return ch(`sn${R.int(0, 99)}`, 'Quelle figure n’a PAS d’axe de symétrie?', 'Which shape has NO line of symmetry?', [parallelogram(), S.shape('carre', C.orange), S.shape('rectangle', C.blue), S.shape('losange', C.pink)].map((x) => ({ svg: x })), { cols: 2, ...tip('Le parallélogramme penché ne se plie pas en deux parties identiques.', 'The slanted parallelogram does not fold into two matching halves.') });
  if (k === 3) { const bad = R.sample(['d', 'off', 'offh'], 3); return ch(`sx${bad.join('')}`, 'Quelle ligne est un axe de symétrie de ce rectangle?', 'Which line is a line of symmetry of this rectangle?', ['v', ...bad].map((x) => ({ svg: rectAxis(x) })), { cols: 2, ...tip('Un axe de symétrie coupe la figure en deux moitiés qui se superposent exactement.', 'A line of symmetry cuts the shape into two halves that match exactly.') }); }
  if (k === 4) {
    const kk = R.int(3, 7), lo = Math.max(1, 2 * kk + 1 - 10), c = R.int(lo, kk);
    return kp(`sm${kk}_${c}`, 'La ligne orange est un axe de symétrie. Dans quelle colonne se trouve le reflet de l’étoile?', 'The orange line is a line of symmetry. In which column is the reflection of the star?', 2 * kk + 1 - c, { stimulus: { svg: mirrorSvg(kk, c) }, ...tip(`L’étoile est à ${kk - c + 1} case(s) de l’axe, donc son reflet est aussi à ${kk - c + 1} case(s), de l’autre côté.`, `The star is ${kk - c + 1} square(s) from the line, so its reflection is ${kk - c + 1} square(s) away on the other side.`) });
  }
  const y = R.pick(LET_Y), ns = R.sample(LET_N, 3);
  return ch(`sl${y}${ns.join('')}`, 'Quelle lettre a un axe de symétrie vertical?', 'Which letter has a vertical line of symmetry?', [y, ...ns].map(txt), { cols: 4, ...tip(`Plie la lettre ${y} de haut en bas : les deux moitiés sont pareilles.`, `Fold the letter ${y} from top to bottom: the halves match.`) });
});

const FCOL = [C.blue, C.orange, C.green, C.pink, C.purple, C.yellow];
const tkeyT = (t) => `${t.k}${t.c}${t.r || 0}`;
const minPeriod = (arr) => { for (let p = 1; p <= arr.length; p++) if (arr.every((x, i) => tkeyT(x) === tkeyT(arr[i % p]))) return p; return arr.length; };
def('geo', '🎨', T('Frises et dallages', 'Friezes and tilings'), 'Géométrie — frises, dallages, transformations (translation, rotation), régularités géométriques', (level, R) => {
  const k = R.pick(level === 1 ? [0, 0, 0, 1, 5, 4] : level === 2 ? [0, 1, 2, 4, 5, 3] : [1, 2, 3, 3, 4, 5]);
  const rndTile = () => ({ k: R.pick(['sq', 'circ', 'tri']), c: R.pick(FCOL) });
  const mkCore = (L) => { for (;;) { const core = Array.from({ length: L }, rndTile); if (new Set(core.map(tkeyT)).size >= 2 && minPeriod(core) === L) return core; } };
  const opts4 = (right, n = 4) => {
    const out = [right], seen = new Set([tkeyT(right)]);
    let g = 0;
    while (out.length < n && g++ < 200) { const t = rndTile(); if (!seen.has(tkeyT(t))) { seen.add(tkeyT(t)); out.push(t); } }
    return out;
  };
  if (k === 0) {
    const L = R.pick(level === 1 ? [2, 3] : [3, 4]), core = mkCore(L), shown = Array.from({ length: L * 2 + R.int(0, 1) }, (_, i) => core[i % L]), right = core[shown.length % L];
    return ch(`fa${shown.map(tkeyT).join('')}`, 'Quelle tuile va dans la case vide?', 'Which tile goes in the empty box?', opts4(right).map((t) => ({ svg: tileSvg(t) })), { stimulus: { svg: friezeSvg(shown) }, cols: 4, ...tip(`Le motif de ${L} tuiles se répète. La suite de la frise est la ${(shown.length % L) + 1 === 1 ? "1re" : (shown.length % L) + 1 + "e"} tuile du motif.`, `The ${L}-tile pattern repeats. The next tile is tile ${(shown.length % L) + 1} of the pattern.`) });
  }
  if (k === 1) {
    const c = R.pick(FCOL), cw = R.chance(0.5), step = cw ? 90 : -90, start = R.pick([0, 90, 180, 270]), shown = Array.from({ length: R.int(3, 5) }, (_, i) => ({ k: 'arrow', c, r: (((start + step * i) % 360) + 360) % 360 })), nextR = (((start + step * shown.length) % 360) + 360) % 360;
    const opts = [0, 90, 180, 270].map((r) => ({ k: 'arrow', c, r }));
    const right = opts.find((o) => o.r === nextR);
    return ch(`fr${start}_${step}_${shown.length}`, 'La flèche tourne toujours de la même façon. Quelle tuile vient ensuite?', 'The arrow always turns the same way. Which tile comes next?', [right, ...opts.filter((o) => o !== right)].map((t) => ({ svg: tileSvg(t) })), { stimulus: { svg: friezeSvg(shown) }, cols: 4, ...tip(`La flèche tourne d’un quart de tour (90°) ${cw ? 'dans le sens des aiguilles d’une montre' : 'dans le sens contraire des aiguilles d’une montre'} à chaque tuile.`, `The arrow turns a quarter turn (90°) ${cw ? 'clockwise' : 'counter-clockwise'} each tile.`) });
  }
  if (k === 2) {
    const L = R.pick([2, 3, 4]), core = mkCore(L), n = L * 2 + R.int(0, 1), shown = Array.from({ length: n }, (_, i) => core[i % L]);
    return kp(`fl${shown.map(tkeyT).join('')}`, 'Combien de tuiles y a-t-il dans le motif qui se répète?', 'How many tiles are there in the repeating pattern?', minPeriod(shown), { stimulus: { svg: friezeSvg(shown, false) }, ...tip('Cherche le plus petit groupe de tuiles qui revient toujours dans le même ordre.', 'Look for the smallest group of tiles that keeps coming back in the same order.') });
  }
  if (k === 3) {
    const L = R.pick([3, 4]), core = mkCore(L), shown = Array.from({ length: 6 }, (_, i) => core[i % L]), n = R.int(9, 16), right = core[(n - 1) % L];
    return ch(`fn${shown.map(tkeyT).join('')}_${n}`, `Quelle est la ${n}e tuile de la frise?`, `What is tile number ${n} of the frieze?`, opts4(right).map((t) => ({ svg: tileSvg(t) })), { stimulus: { svg: friezeSvg(shown, false) }, cols: 4, ...tip(`Le motif a ${L} tuiles. ${n} = ${Math.floor((n - 1) / L)} × ${L} + ${((n - 1) % L) + 1} : la tuile ${n} est la ${((n - 1) % L) + 1}e du motif.`, `The pattern has ${L} tiles. Tile ${n} is tile ${((n - 1) % L) + 1} of the pattern.`) });
  }
  if (k === 4) {
    const tilers = ['carre', 'rectangle', 'triangle', 'hexagone', 'losange'], non = [() => S.shape('cercle', C.pink), () => S.shape('pentagone', C.orange), () => poly(8, C.blue)];
    if (level === 3 && R.chance(0.5)) {
      const t = R.sample(tilers, 3), bad = R.pick(non);
      return ch(`ft${t.join('')}`, 'Laquelle de ces figures ne peut PAS recouvrir une surface sans trous?', 'Which of these shapes can NOT cover a surface without gaps?', [{ svg: bad() }, ...t.map((x) => ({ svg: S.shape(x, R.pick(COLS5)) }))], { cols: 2, ...tip('Les figures rondes ou avec des angles qui ne s’emboîtent pas laissent des trous.', 'Round shapes or shapes with angles that don’t fit leave gaps.') });
    }
    const t = R.pick(tilers);
    return ch(`fy${t}`, 'Quelle figure peut recouvrir une surface sans trous ni chevauchements (un dallage)?', 'Which shape can cover a surface with no gaps or overlaps (a tiling)?', [{ svg: S.shape(t, R.pick(COLS5)) }, ...non.slice(0, level === 1 ? 1 : 3).map((f) => ({ svg: f() }))], { cols: 2, ...tip('Un carré, un rectangle, un triangle ou un hexagone s’emboîtent bien. Le cercle laisse des trous.', 'Squares, rectangles, triangles and hexagons fit together well. Circles leave gaps.') });
  }
  const rows = level === 1 ? 3 : level === 2 ? 4 : 5, cols = level === 1 ? 4 : level === 2 ? 5 : 6, pat = R.pick(level === 1 ? ['cols', 'rows'] : ['checker', 'cols', 'rows']), off = R.int(0, 1);
  const grid = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => ((pat === 'checker' ? r + c : pat === 'cols' ? c : r) + off) % 2 === 0 ? '#' : '.').join(''));
  const n = grid.join('').split('#').length - 1;
  return kp(`fg${grid.join('/')}`, 'Combien de carreaux sont colorés?', 'How many squares are coloured?', n, { stimulus: { svg: S.areaGrid(grid, C.purple) }, ...tip(pat === 'checker' ? 'Dans un damier, une case sur deux est colorée.' : 'Compte une rangée, puis multiplie : les rangées (ou colonnes) colorées se répètent.', pat === 'checker' ? 'On a checkerboard, every other square is coloured.' : 'Count one row, then multiply: the coloured rows (or columns) repeat.') });
});

const PLOB = ['🐶', '🐱', '🌳', '🏠', '⭐', '🍎', '🚗', '🐟', '🌸', '⚽'];
const ARW = { R: '➡️', L: '⬅️', U: '⬆️', D: '⬇️' };
const DELTA = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
const cell = (c, r) => `${'ABCDEFG'[c]}${r + 1}`;
def('geo', '🗺️', T('Se repérer sur un plan', 'Finding your way on a map'), 'Géométrie — repérage dans un quadrillage (colonnes, rangées), déplacements, gauche/droite/haut/bas', (level, R) => {
  const cols = R.int(3, level === 1 ? 4 : 5), rows = R.int(3, level === 1 ? 4 : 5);
  const spots = R.shuffle(Array.from({ length: cols * rows }, (_, i) => [i % cols, Math.floor(i / cols)])).slice(0, R.int(4, 6)), emos = R.sample(PLOB, spots.length);
  const cells = spots.map(([c, r], i) => ({ c, r, e: emos[i] }));
  const plan = S.plan(cols, rows, cells);
  const k = R.pick(level === 1 ? [0, 1, 3, 3, 4] : level === 2 ? [0, 1, 2, 4, 5] : [2, 2, 5, 0, 1]);
  if (k === 0) {
    const t = R.pick(cells), cand = [[t.c + 1, t.r], [t.c - 1, t.r], [t.c, t.r + 1], [t.c, t.r - 1], [t.r, t.c], [t.c + 1, t.r + 1]].filter(([c, r]) => c >= 0 && c < cols && r >= 0 && r < rows && !(c === t.c && r === t.r));
    const uniq = [...new Set(cand.map(([c, r]) => cell(c, r)))];
    if (uniq.length >= 3) return ch(`pw${t.e}${cols}${rows}_${cell(t.c, t.r)}_${emos.join('')}`, `Sur quelle case est ${t.e}? (lettre de la colonne, puis numéro de la rangée)`, `Which square is ${t.e} on? (column letter, then row number)`, [cell(t.c, t.r), ...R.sample(uniq, 3)].map(txt), { stimulus: { svg: plan }, cols: 4, ...tip('On lit d’abord la lettre en haut (colonne), puis le numéro à gauche (rangée).', 'First read the letter on top (column), then the number on the left (row).') });
  }
  if (k === 1) {
    const t = R.pick(cells), others = R.sample(cells.filter((x) => x !== t), 3);
    return ch(`po${cell(t.c, t.r)}_${emos.join('')}${cols}${rows}`, `Qu’y a-t-il sur la case ${cell(t.c, t.r)}?`, `What is on square ${cell(t.c, t.r)}?`, [t, ...others].map((x) => ({ emoji: x.e })), { stimulus: { svg: plan }, cols: 4, ...tip(`Colonne ${'ABCDEFG'[t.c]}, rangée ${t.r + 1}.`, `Column ${'ABCDEFG'[t.c]}, row ${t.r + 1}.`) });
  }
  if (k === 2 || k === 5) {
    const st = R.pick(cells), len = k === 2 ? (level === 2 ? 3 : level === 3 ? R.int(4, 5) : 2) : R.int(2, 4);
    let c = st.c, r = st.r;
    const mv = [];
    for (let i = 0; i < len; i++) {
      const ok = Object.keys(DELTA).filter((d) => { const nc = c + DELTA[d][0], nr = r + DELTA[d][1]; return nc >= 0 && nc < cols && nr >= 0 && nr < rows && !(mv.length && ({ R: 'L', L: 'R', U: 'D', D: 'U' }[mv[mv.length - 1]] === d)); });
      const d = R.pick(ok); mv.push(d); c += DELTA[d][0]; r += DELTA[d][1];
    }
    for (let g = 0; g < 8 && c === st.c && r === st.r; g++) { const ok = Object.keys(DELTA).filter((d) => { const nc = c + DELTA[d][0], nr = r + DELTA[d][1]; return nc >= 0 && nc < cols && nr >= 0 && nr < rows && ({ R: 'L', L: 'R', U: 'D', D: 'U' }[mv[mv.length - 1]] !== d); }); const d = R.pick(ok.length ? ok : Object.keys(DELTA).filter((q) => c + DELTA[q][0] >= 0 && c + DELTA[q][0] < cols && r + DELTA[q][1] >= 0 && r + DELTA[q][1] < rows)); mv.push(d); c += DELTA[d][0]; r += DELTA[d][1]; }
    if (k === 2) {
      const cand = [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1], [st.c, st.r]].filter(([a, b]) => a >= 0 && a < cols && b >= 0 && b < rows && !(a === c && b === r));
      const uniq = [...new Set(cand.map(([a, b]) => cell(a, b)))];
      if (uniq.length >= 3) return ch(`pp${st.e}${mv.join('')}${cols}${rows}_${emos.join('')}`, `Pars de ${st.e}. Suis les flèches : ${mv.map((d) => ARW[d]).join(' ')}. Sur quelle case arrives-tu?`, `Start at ${st.e}. Follow the arrows: ${mv.map((d) => ARW[d]).join(' ')}. Which square do you reach?`, [cell(c, r), ...R.sample(uniq, 3)].map(txt), { say: SAY('Suis les flèches. Sur quelle case arrives-tu?', 'Follow the arrows. Which square do you reach?'), stimulus: { svg: plan }, cols: 4, ...tip('Déplace ton doigt d’une case à la fois, dans le sens de chaque flèche.', 'Move your finger one square at a time, in the direction of each arrow.') });
    } else {
      const wrong = [];
      for (let g = 0; g < 80 && wrong.length < 3; g++) {
        const m2 = mv.slice(), i = R.int(0, m2.length - 1); m2[i] = R.pick(Object.keys(DELTA));
        let c2 = st.c, r2 = st.r; for (const d of m2) { c2 += DELTA[d][0]; r2 += DELTA[d][1]; }
        if ((c2 !== c || r2 !== r) && !wrong.some((w) => w.join('') === m2.join(''))) wrong.push(m2);
      }
      if (wrong.length === 3) return ch(`pc${st.e}${mv.join('')}${cols}${rows}_${emos.join('')}`, `Quelle suite de flèches mène de ${st.e} à la case ${cell(c, r)}?`, `Which arrows lead from ${st.e} to square ${cell(c, r)}?`, [mv, ...wrong].map((m) => ({ text: m.map((d) => ARW[d]).join(' ') })), { say: SAY('Quelle suite de flèches mène à la bonne case?', 'Which arrows lead to the right square?'), stimulus: { svg: plan }, cols: 2, ...tip('Compte combien de cases il faut avancer en colonne, puis en rangée.', 'Count how many squares to go across, then down.') });
    }
  }
  if (k === 3) {
    const row = R.sample(PLOB, 5), side = R.pick(['droite', 'gauche']), i = side === 'droite' ? R.int(0, 3) : R.int(1, 4), j = side === 'droite' ? i + 1 : i - 1;
    const stim = S.plan(5, 1, row.map((e, c) => ({ c, r: 0, e })), null, false), others = row.filter((_, x) => x !== j && x !== i);
    return ch(`pr${row.join('')}${side}${i}`, `Qui est juste à ${side} de ${row[i]}?`, `Who is right next to ${row[i]} on the ${side === 'droite' ? 'right' : 'left'}?`, [row[j], ...R.sample(others, 3)].map((e) => ({ emoji: e })), { stimulus: { svg: stim }, cols: 4, ...tip(`La droite est du côté de ta main droite, la gauche du côté de ta main gauche.`, 'Right is on the side of your right hand, left on the side of your left hand.') });
  }
  const a = R.pick(cells), same = cells.filter((x) => x !== a && (x.r === a.r || x.c === a.c));
  if (same.length) { const b = R.pick(same); return kp(`pd${a.e}${b.e}${cols}${rows}_${emos.join('')}`, `Combien de cases y a-t-il de ${a.e} à ${b.e}? (en allant tout droit)`, `How many squares is it from ${a.e} to ${b.e}? (going straight)`, Math.abs(a.c - b.c) + Math.abs(a.r - b.r), { stimulus: { svg: plan }, ...tip('Compte les déplacements d’une case à l’autre, sans compter la case de départ.', 'Count the moves from one square to the next, not counting the starting square.') }); }
  return kp(`pz${cols}${rows}${emos.join('')}`, 'Combien de cases y a-t-il en tout dans ce quadrillage?', 'How many squares are there in all in this grid?', cols * rows, { stimulus: { svg: plan }, ...tip(`${cols} colonnes × ${rows} rangées = ${cols * rows}.`, `${cols} columns × ${rows} rows = ${cols * rows}.`) });
});

// =====================================================================================
// STATISTIQUE ET PROBABILITÉ
// =====================================================================================
const VSETS = [
  { em: ['🍎', '🍌', '🍓', '🍇', '🍊'], fr: 'leur fruit préféré', en: 'their favourite fruit' },
  { em: ['⚽', '🏒', '🏊', '🚲', '⛸️'], fr: 'leur sport préféré', en: 'their favourite sport' },
  { em: ['🐱', '🐶', '🐰', '🐟', '🐦'], fr: 'leur animal préféré', en: 'their favourite animal' },
  { em: ['🥞', '🥧', '🍩', '🍦', '🍫'], fr: 'leur dessert préféré', en: 'their favourite dessert' },
  { em: ['☀️', '🍂', '❄️', '🌸'], fr: 'leur saison préférée', en: 'their favourite season' },
];
function voteData(R, n, per, maxSym) {
  const syms = R.sample(Array.from({ length: maxSym }, (_, i) => i + 1), n), set = R.pick(VSETS), em = R.sample(set.em, Math.min(n, set.em.length));
  return { set, rows: em.map((e, i) => ({ label: e, value: syms[i] * per })) };
}
def('stats', '📋', T('Tableaux et pictogrammes', 'Tables and pictographs'), 'Statistique — lire des données dans un tableau, un tableau de pointage (traits) ou un pictogramme', (level, R) => {
  const n = level === 1 ? R.int(3, 4) : R.int(3, 5), kind = R.pick(level === 1 ? ['picto', 'tally', 'table'] : ['picto', 'tally', 'table']);
  const per = kind === 'picto' ? (level === 1 ? 2 : R.pick([2, 5, 5, 10])) : 1, maxSym = kind === 'picto' ? 6 : kind === 'tally' ? (level === 1 ? 9 : 14) : (level === 1 ? 9 : 18);
  const { set, rows } = voteData(R, n, per, maxSym), tot = rows.reduce((a, r) => a + r.value, 0);
  const sym = R.pick(['🙂', '⭐', '🧒']);
  const svgOf = (rs) => (kind === 'picto' ? S.pictogram(rs, per, sym) : kind === 'tally' ? tallySvg(rs) : tableSvg(rs, [T('Choix', 'Choice').fr, '#']));
  const intro = `Des élèves ont voté pour ${set.fr}.`, introEn = `Students voted for ${set.en}.`;
  const key = `${kind}${per}_${rows.map((r) => r.label + r.value).join('')}`;
  const k = R.pick(level === 1 ? [0, 0, 1, 2, 4] : level === 2 ? [0, 1, 2, 3, 4, 5] : [0, 2, 3, 5, 6, 3]);
  const rr = R.sample(rows, 2);
  const topOf = (arr) => arr.reduce((a, b) => (b.value > a.value ? b : a));
  const botOf = (arr) => arr.reduce((a, b) => (b.value < a.value ? b : a));
  const hint = kind === 'picto' ? `Chaque ${sym} vaut ${per}.` : kind === 'tally' ? 'Chaque groupe barré vaut 5.' : 'Lis le nombre à côté de chaque choix.';
  const hintEn = kind === 'picto' ? `Each ${sym} is worth ${per}.` : kind === 'tally' ? 'Each crossed group is worth 5.' : 'Read the number next to each choice.';
  if (k === 0) { const t = R.pick(rows); return kp(`vr${key}${t.label}`, `${intro} Combien d’élèves ont choisi ${t.label}?`, `${introEn} How many students chose ${t.label}?`, t.value, { stimulus: { svg: svgOf(rows) }, ...tip(`${hint} ${t.label} : ${t.value}.`, `${hintEn} ${t.label}: ${t.value}.`) }); }
  if (k === 1 || k === 4) {
    const best = k === 1, win = best ? topOf(rows) : botOf(rows);
    return ch(`vp${key}${best}`, `${intro} Quel choix est ${best ? 'le plus populaire' : 'le moins populaire'}?`, `${introEn} Which choice is the ${best ? 'most' : 'least'} popular?`, [win, ...R.sample(rows.filter((r) => r !== win), 2)].map((r) => ({ emoji: r.label })), { stimulus: { svg: svgOf(rows) }, cols: 3, ...tip(`${hint} ${win.label} a ${win.value}.`, `${hintEn} ${win.label} has ${win.value}.`) });
  }
  if (k === 2) return kp(`vt${key}`, `${intro} Combien d’élèves ont voté en tout?`, `${introEn} How many students voted in all?`, tot, { stimulus: { svg: svgOf(rows) }, ...tip(`${rows.map((r) => r.value).join(' + ')} = ${tot}.`, `${rows.map((r) => r.value).join(' + ')} = ${tot}.`) });
  if (k === 3) { const [a, b] = rr, hi = a.value > b.value ? a : b, lo = hi === a ? b : a; return kp(`vd${key}${hi.label}${lo.label}`, `${intro} Combien d’élèves de plus ont choisi ${hi.label} que ${lo.label}?`, `${introEn} How many more students chose ${hi.label} than ${lo.label}?`, hi.value - lo.value, { stimulus: { svg: svgOf(rows) }, ...tip(`${hi.value} ${MINUS} ${lo.value} = ${hi.value - lo.value}.`, `${hi.value} ${MINUS} ${lo.value} = ${hi.value - lo.value}.`) }); }
  if (k === 5) {
    const t = R.pick(rows), shown = rows.map((r) => (r === t ? { ...r, value: '?' } : r)), sh = kind === 'picto' || kind === 'tally' ? tableSvg(shown.map((r) => ({ ...r })), [T('Choix', 'Choice').fr, '#']) : tableSvg(shown, [T('Choix', 'Choice').fr, '#']);
    return kp(`vm${key}${t.label}`, `${intro} Il y a ${tot} élèves en tout. Combien ont choisi ${t.label}?`, `${introEn} There are ${tot} students in all. How many chose ${t.label}?`, t.value, { stimulus: { svg: sh }, ...tip(`${tot} ${MINUS} (les autres) = ${t.value}.`, `${tot} ${MINUS} (the others) = ${t.value}.`) });
  }
  const sorted = rows.slice().sort((a, b) => b.value - a.value), x = sorted[0], y = sorted[sorted.length - 1], z = sorted[1];
  const stm = [[`Plus d’élèves ont choisi ${x.label} que ${y.label}.`, `More students chose ${x.label} than ${y.label}.`], [`Plus d’élèves ont choisi ${y.label} que ${z.label}.`, `More students chose ${y.label} than ${z.label}.`], [`Moins d’élèves ont choisi ${x.label} que ${z.label}.`, `Fewer students chose ${x.label} than ${z.label}.`]];
  return ch(`vv${key}`, 'Quelle phrase est vraie?', 'Which sentence is true?', stm.map((s) => ({ text: T(s[0], s[1]) })), { stimulus: { svg: svgOf(rows) }, cols: 1, ...tip(`${x.label} : ${x.value}, ${z.label} : ${z.value}, ${y.label} : ${y.value}.`, `${x.label}: ${x.value}, ${z.label}: ${z.value}, ${y.label}: ${y.value}.`) });
});

def('stats', '📊', T('Lire un diagramme à bandes', 'Reading a bar graph'), 'Statistique — diagramme à bandes : lire une échelle, comparer, additionner les données', (level, R) => {
  const cfg = level === 1 ? { max: 10, step: 2, pool: [2, 4, 6, 8, 10] } : level === 2 ? { max: 20, step: 5, pool: [5, 10, 15, 20] } : { max: 50, step: 10, pool: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50] };
  const set = R.pick(VSETS), n = level === 1 ? R.int(3, 4) : Math.min(R.int(3, 4), cfg.pool.length), vals = R.sample(cfg.pool, n), em = R.sample(set.em, n);
  const rows = em.map((e, i) => ({ label: e, emoji: e, value: vals[i] })), chart = S.barChartScaled(rows, { max: cfg.max, step: cfg.step });
  const key = rows.map((r) => r.label + r.value).join(''), intro = `Des élèves ont voté pour ${set.fr}.`, introEn = `Students voted for ${set.en}.`;
  const topOf = rows.reduce((a, b) => (b.value > a.value ? b : a)), botOf = rows.reduce((a, b) => (b.value < a.value ? b : a));
  const k = R.pick(level === 1 ? [0, 0, 1, 2, 5] : level === 2 ? [0, 1, 2, 3, 4, 5, 6] : [0, 3, 4, 5, 6, 7, 2]);
  if (k === 0) { const t = R.pick(rows); return kp(`br${key}${t.label}`, `${intro} Combien d’élèves ont choisi ${t.label}?`, `${introEn} How many students chose ${t.label}?`, t.value, { stimulus: { svg: chart }, ...tip(`Regarde où s’arrête la bande ${t.label} sur l’échelle (de ${cfg.step} en ${cfg.step}) : ${t.value}.`, `Look where the ${t.label} bar stops on the scale (by ${cfg.step}s): ${t.value}.`) }); }
  if (k === 1 || k === 2) { const best = k === 1, win = best ? topOf : botOf; return ch(`bm${key}${best}`, `${intro} Quel choix a ${best ? 'la bande la plus haute' : 'la bande la plus courte'}?`, `${introEn} Which choice has the ${best ? 'tallest' : 'shortest'} bar?`, [win, ...R.sample(rows.filter((r) => r !== win), 2)].map((r) => ({ emoji: r.label })), { stimulus: { svg: chart }, cols: 3, ...tip(`${win.label} : ${win.value} élèves.`, `${win.label}: ${win.value} students.`) }); }
  if (k === 3) { const tot = rows.reduce((a, r) => a + r.value, 0); return kp(`bt${key}`, `${intro} Combien d’élèves ont voté en tout?`, `${introEn} How many students voted in all?`, tot, { stimulus: { svg: chart }, ...tip(`${rows.map((r) => r.value).join(' + ')} = ${tot}.`, `${rows.map((r) => r.value).join(' + ')} = ${tot}.`) }); }
  if (k === 4) { const [a, b] = R.sample(rows, 2), hi = a.value > b.value ? a : b, lo = hi === a ? b : a; return kp(`bd${key}${hi.label}${lo.label}`, `${intro} Combien d’élèves de plus ont choisi ${hi.label} que ${lo.label}?`, `${introEn} How many more students chose ${hi.label} than ${lo.label}?`, hi.value - lo.value, { stimulus: { svg: chart }, ...tip(`${hi.value} ${MINUS} ${lo.value} = ${hi.value - lo.value}.`, `${hi.value} ${MINUS} ${lo.value} = ${hi.value - lo.value}.`) }); }
  if (k === 5) { const t = R.pick(rows), others = R.sample(rows.filter((r) => r !== t), 2); return ch(`bv${key}${t.value}`, `${intro} Quel choix a exactement ${t.value} votes?`, `${introEn} Which choice has exactly ${t.value} votes?`, [t, ...others].map((r) => ({ emoji: r.label })), { stimulus: { svg: chart }, cols: 3, ...tip(`La bande ${t.label} monte jusqu’à ${t.value}.`, `The ${t.label} bar goes up to ${t.value}.`) }); }
  if (k === 6) { const thr = cfg.step * R.int(1, cfg.max / cfg.step - 1); return kp(`bc${key}${thr}`, `${intro} Combien de choix ont plus de ${thr} votes?`, `${introEn} How many choices have more than ${thr} votes?`, rows.filter((r) => r.value > thr).length, { stimulus: { svg: chart }, ...tip(`Compte les bandes qui dépassent la ligne ${thr}.`, `Count the bars that go above the ${thr} line.`) }); }
  const srt = rows.slice().sort((a, b) => b.value - a.value), x = srt[0], y = srt[srt.length - 1], z = srt[1];
  const stm = [[`Plus d’élèves ont choisi ${x.label} que ${y.label}.`, `More students chose ${x.label} than ${y.label}.`], [`Plus d’élèves ont choisi ${y.label} que ${z.label}.`, `More students chose ${y.label} than ${z.label}.`], [`Moins d’élèves ont choisi ${x.label} que ${z.label}.`, `Fewer students chose ${x.label} than ${z.label}.`]];
  return ch(`bs${key}`, 'Quelle phrase est vraie?', 'Which sentence is true?', stm.map((s) => ({ text: T(s[0], s[1]) })), { stimulus: { svg: chart }, cols: 1, ...tip(`${x.label} : ${x.value}, ${z.label} : ${z.value}, ${y.label} : ${y.value}.`, `${x.label}: ${x.value}, ${z.label}: ${z.value}, ${y.label}: ${y.value}.`) });
});

def('stats', '🎲', T('Le hasard : sacs, roues et dés', 'Chance: bags, spinners and dice'), 'Probabilité — expériences aléatoires : possible, certain, impossible, plus ou moins probable', (level, R) => {
  const COL4 = CIRC.slice(0, 4), cn = (c) => COLN[c];
  const mkBag = (nc, lo, hi) => { const cs = R.sample(COL4, nc), cnt = R.sample(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), nc); return { cs, cnt }; };
  const bagTxt = (b) => R.shuffle(b.cs.flatMap((c, i) => Array(b.cnt[i]).fill(c))).join('');
  const hi = level === 1 ? 5 : level === 2 ? 7 : 9;
  const k = R.pick(level === 1 ? [0, 1, 2, 2, 3, 4] : level === 2 ? [0, 1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4, 5, 6, 7]);
  if (k === 0 || k === 1) {
    const b = mkBag(R.int(2, 3), 1, hi), best = k === 0, idx = b.cnt.indexOf(best ? Math.max(...b.cnt) : Math.min(...b.cnt)), txtBag = bagTxt(b);
    return ch(`hb${txtBag.length}${b.cs.join('')}${b.cnt.join('')}${best}`, `Je pige une bille sans regarder. Quelle couleur est ${best ? 'la plus probable' : 'la moins probable'}?`, `I pick a marble without looking. Which colour is ${best ? 'the most likely' : 'the least likely'}?`, [b.cs[idx], ...b.cs.filter((_, i) => i !== idx)].map((c) => ({ emoji: c })), { stimulus: { text: txtBag }, cols: 3, ...tip(best ? 'La couleur la plus probable est celle qui a le plus de billes.' : 'La couleur la moins probable est celle qui a le moins de billes.', best ? 'The most likely colour is the one with the most marbles.' : 'The least likely colour is the one with the fewest marbles.') });
  }
  if (k === 2) {
    const type = R.pick([0, 1, 2]), b = mkBag(type === 0 ? 1 : 2, 1, hi), target = type === 2 ? R.pick(COL4.filter((c) => !b.cs.includes(c))) : b.cs[0];
    const ans = type === 0 ? 0 : type === 1 ? 1 : 2, txtBag = bagTxt(b);
    return Q('choice', `hc${txtBag.length}${b.cs.join('')}${b.cnt.join('')}${target}`, `Je pige une bille sans regarder. Piger ${target} est…`, `I pick a marble without looking. Picking ${target} is…`, { stimulus: { text: txtBag }, options: [{ text: T('certain', 'certain') }, { text: T('possible', 'possible') }, { text: T('impossible', 'impossible') }], answer: ans, fixedOrder: true, cols: 3, ...tip(ans === 0 ? 'Toutes les billes sont de cette couleur : c’est certain.' : ans === 1 ? 'Il y en a, mais il y a d’autres couleurs aussi : c’est possible.' : 'Il n’y en a aucune dans le sac : c’est impossible.', ans === 0 ? 'Every marble is that colour: it is certain.' : ans === 1 ? 'There are some, but also other colours: it is possible.' : 'There are none in the bag: it is impossible.') });
  }
  if (k === 3) {
    const N = R.pick([4, 6, 8]), reds = R.sample(Array.from({ length: N - 1 }, (_, i) => i + 1), 3), more = R.chance(0.5), win = more ? Math.max(...reds) : Math.min(...reds);
    const spin = (r) => spinner(R.shuffle([...Array(r).fill('🔴'), ...Array(N - r).fill('🔵')]));
    return ch(`hs${N}_${reds.join('')}${more}`, more ? 'Sur quelle roue est-il le plus probable de tomber sur 🔴?' : 'Sur quelle roue est-il le moins probable de tomber sur 🔴?', more ? 'On which spinner is it the most likely to land on 🔴?' : 'On which spinner is it the least likely to land on 🔴?', [win, ...reds.filter((r) => r !== win)].map((r) => ({ svg: spin(r) })), { cols: 3, ...tip(more ? 'Plus il y a de parts rouges, plus c’est probable.' : 'Moins il y a de parts rouges, moins c’est probable.', more ? 'The more red sections, the more likely.' : 'The fewer red sections, the less likely.') });
  }
  if (k === 4) {
    const cs = R.sample(COL4, 2), nA = R.int(1, hi), nB = R.int(1, hi), out = COL4.filter((c) => !cs.includes(c)), bag = R.shuffle([...Array(nA).fill(cs[0]), ...Array(nB).fill(cs[1])]).join('');
    const items = [[`Piger ${cs[0]}`, `Pick ${cs[0]}`, 1], [`Piger ${cs[1]}`, `Pick ${cs[1]}`, 1], [`Piger ${out[0]}`, `Pick ${out[0]}`, 2], [`Piger ${out[1]}`, `Pick ${out[1]}`, 2], [`Piger ${cs[0]} ou ${cs[1]}`, `Pick ${cs[0]} or ${cs[1]}`, 0]];
    return Q('sort', `hp${bag.length}${cs.join('')}${nA}_${nB}`, `Dans le sac, il y a : ${bag}. Je pige sans regarder. Classe chaque événement.`, `In the bag there are: ${bag}. I pick without looking. Sort each event.`, { bins: [{ text: T('certain', 'certain'), emoji: '✅' }, { text: T('possible', 'possible'), emoji: '🤔' }, { text: T('impossible', 'impossible'), emoji: '🚫' }], items: R.shuffle(items).map((x) => ({ text: T(x[0], x[1]), bin: x[2] })), ...tip('Certain : ça arrive toujours. Impossible : ça n’arrive jamais. Possible : ça peut arriver.', 'Certain: it always happens. Impossible: it never happens. Possible: it can happen.') });
  }
  if (k === 5) {
    const b = R.int(4, hi + 3), a = R.int(1, b - 1), [c1, c2] = R.sample(COL4, 2), bag = R.shuffle([...Array(a).fill(c1), ...Array(b).fill(c2)]).join('');
    return kp(`ha${a}_${b}${c1}${c2}`, `Combien de ${c1} faut-il ajouter pour avoir autant de ${c1} que de ${c2}?`, `How many ${c1} must be added to have as many ${c1} as ${c2}?`, b - a, { stimulus: { text: bag }, ...tip(`${c2} : ${b}, ${c1} : ${a}. ${b} ${MINUS} ${a} = ${b - a}.`, `${c2}: ${b}, ${c1}: ${a}. ${b} ${MINUS} ${a} = ${b - a}.`) });
  }
  if (k === 6) {
    const T6 = [
      ['Obtenir 7', 'Rolling a 7', 2], ['Obtenir 0', 'Rolling a 0', 2], ['Obtenir 3', 'Rolling a 3', 1], ['Obtenir 6', 'Rolling a 6', 1], ['Obtenir un nombre plus petit que 7', 'Rolling a number smaller than 7', 0], ['Obtenir un nombre de 1 à 6', 'Rolling a number from 1 to 6', 0],
    ];
    const ask = R.pick([0, 1, 2]), good = R.pick(T6.filter((x) => x[2] === ask)), others = [0, 1, 2].filter((x) => x !== ask).map((t) => R.pick(T6.filter((x) => x[2] === t)));
    const nm = ['certain', 'possible mais pas certain', 'impossible'], nmEn = ['certain', 'possible but not certain', 'impossible'];
    return ch(`hd${good[0]}${others.map((o) => o[0]).join('')}`, `Je lance un dé à 6 faces (de 1 à 6). Quel événement est ${nm[ask]}?`, `I roll a 6-sided die (1 to 6). Which event is ${nmEn[ask]}?`, [good, ...others].map((x) => ({ text: T(x[0], x[1]) })), { stimulus: { emoji: '🎲' }, cols: 1, ...tip('Un dé a seulement les nombres 1, 2, 3, 4, 5 et 6.', 'A die only has the numbers 1, 2, 3, 4, 5 and 6.') });
  }
  const eq = R.chance(0.35), [c1, c2] = R.sample(COL4, 2), a = R.int(1, hi), b = eq ? a : R.pick(Array.from({ length: hi }, (_, i) => i + 1).filter((v) => v !== a)), bag = R.shuffle([...Array(a).fill(c1), ...Array(b).fill(c2)]).join('');
  const ansIdx = a === b ? 2 : a > b ? 0 : 1;
  return Q('choice', `he${a}_${b}${c1}${c2}`, 'Je pige une bille sans regarder. Quelle couleur a le plus de chances de sortir?', 'I pick a marble without looking. Which colour has the best chance of coming out?', { stimulus: { text: bag }, options: [{ emoji: c1 }, { emoji: c2 }, { text: T('autant de chances', 'the same chance') }], answer: ansIdx, fixedOrder: true, cols: 3, ...tip(a === b ? `Il y en a autant de chaque : ${a} et ${b}.` : `Il y a ${a} ${c1} et ${b} ${c2} : la plus grande quantité a le plus de chances.`, a === b ? `There are as many of each: ${a} and ${b}.` : `There are ${a} ${c1} and ${b} ${c2}: the bigger amount has the better chance.`) });
});

// =====================================================================================
// JE RÉSOUS DES PROBLÈMES
// =====================================================================================
const ST = {
  add: [
    (p, a, b) => [`${p.n} a ${a} billes. ${Il(p)} en gagne ${b}. Combien de billes a-t-${il(p)} maintenant?`, `${p.n} has ${a} marbles. ${He(p)} wins ${b} more. How many marbles does ${he(p)} have now?`],
    (p, a, b) => [`Il y a ${a} oiseaux dans un arbre. ${b} autres oiseaux arrivent. Combien d’oiseaux y a-t-il maintenant?`, `There are ${a} birds in a tree. ${b} more birds arrive. How many birds are there now?`],
    (p, a, b) => [`${p.n} lit ${a} pages lundi et ${b} pages mardi. Combien de pages a-t-${il(p)} lues en tout?`, `${p.n} reads ${a} pages on Monday and ${b} pages on Tuesday. How many pages does ${he(p)} read in all?`],
  ],
  sub: [
    (p, a, b) => [`${p.n} a ${a} autocollants. ${Il(p)} en donne ${b}. Combien lui en reste-t-il?`, `${p.n} has ${a} stickers. ${He(p)} gives away ${b}. How many does ${he(p)} have left?`],
    (p, a, b) => [`Il y avait ${a} élèves dans la cour. ${b} élèves rentrent. Combien d’élèves restent dehors?`, `There were ${a} students in the yard. ${b} students go inside. How many students are still outside?`],
    (p, a, b) => [`${p.n} avait ${a} $. ${Il(p)} dépense ${b} $. Combien d’argent lui reste-t-il?`, `${p.n} had $${a}. ${He(p)} spends $${b}. How much money does ${he(p)} have left?`],
  ],
  cmp: [
    (p, a, b, q) => [`${p.n} a ${a} cartes de hockey et ${q.n} en a ${b}. Combien de cartes de plus ${p.n} a-t-${il(p)}?`, `${p.n} has ${a} hockey cards and ${q.n} has ${b}. How many more cards does ${p.n} have?`],
    (p, a, b, q) => [`Dans la classe de ${p.n}, il y a ${a} élèves. Dans la classe de ${q.n}, il y en a ${b}. Combien d’élèves de plus y a-t-il dans la classe de ${p.n}?`, `In ${p.n}’s class there are ${a} students. In ${q.n}’s class there are ${b}. How many more students are there in ${p.n}’s class?`],
  ],
  miss: [
    (p, a, b) => [`${p.n} a ${b} pommes. ${Il(p)} veut en avoir ${a}. Combien de pommes doit-${il(p)} encore trouver?`, `${p.n} has ${b} apples. ${He(p)} wants ${a}. How many more apples must ${he(p)} find?`],
    (p, a, b) => [`Il y a ${b} places occupées dans l’autobus. L’autobus a ${a} places. Combien de places sont libres?`, `${b} seats on the bus are taken. The bus has ${a} seats. How many seats are free?`],
  ],
};
def('probl', '✍️', T('Quelle phrase mathématique?', 'Which number sentence?'), 'Résoudre une situation-problème — choisir l’opération (addition, soustraction, multiplication, division) qui correspond à l’histoire', (level, R) => {
  const [p, q] = R.sample(PEOPLE, 2);
  const type = R.pick(level === 1 ? ['add', 'sub'] : level === 2 ? ['add', 'sub', 'cmp', 'miss'] : ['add', 'sub', 'cmp', 'miss', 'mul', 'div']);
  const hi2 = level === 1 ? 12 : level === 2 ? 40 : 90;
  const a = R.int(6, hi2), b = R.int(2, a - 2), ti = R.int(0, 1);
  const rev = R.chance(level === 1 ? 0.3 : 0.4);
  if (rev && (type === 'add' || type === 'sub')) {
    const sentence = type === 'add' ? `${a} + ${b} = ?` : `${a} ${MINUS} ${b} = ?`;
    const good = type === 'add' ? ST.add[0](p, a, b) : ST.sub[0](p, a, b);
    const wr = type === 'add' ? [ST.sub[1](p, a, b), ST.sub[2](q, a, b)] : [ST.add[1](p, a, b), ST.add[2](q, a, b)];
    return ch(`ph${type}${a}_${b}${p.n}${q.n}`, `Quelle histoire va avec ${sentence.replace(' = ?', '')}?`, `Which story goes with ${sentence.replace(' = ?', '')}?`, [good, ...wr].map((s) => ({ text: T(s[0], s[1]) })), { cols: 1, ...tip(type === 'add' ? 'On ajoute quand on réunit ou qu’on reçoit plus.' : 'On enlève quand on donne, perd ou dépense.', type === 'add' ? 'We add when we put together or get more.' : 'We take away when we give, lose or spend.') });
  }
  let story, good, bad;
  const A = (x, y) => `${x} + ${y} = ?`, Sb = (x, y) => `${x} ${MINUS} ${y} = ?`;
  if (type === 'add') { story = ST.add[ti % 3 + (ti >= 2 ? 0 : 0)](p, a, b); good = A(a, b); bad = [Sb(a, b), Sb(b, a), `${a} + ? = ${b}`]; }
  else if (type === 'sub') { story = ST.sub[R.int(0, 2)](p, a, b); good = Sb(a, b); bad = [A(a, b), Sb(b, a), `${a} + ? = ${b}`]; }
  else if (type === 'cmp') { story = ST.cmp[ti](p, a, b, q); good = Sb(a, b); bad = [A(a, b), Sb(b, a), `${a} × ${b} = ?`]; }
  else if (type === 'miss') { story = ST.miss[ti](p, a, b); good = `${b} + ? = ${a}`; bad = [A(b, a), `${a} + ? = ${b}`, `? ${MINUS} ${a} = ${b}`]; }
  else if (type === 'mul') { const g = R.int(2, 9), per = R.int(2, 9); story = [`${p.n} range ${g} sacs de ${per} pommes chacun. Combien de pommes y a-t-il en tout?`, `${p.n} packs ${g} bags with ${per} apples each. How many apples are there in all?`]; good = `${g} × ${per} = ?`; bad = [A(g, per), Sb(g * per, g), `${g * per} ÷ ${g} = ?`].slice(0, 3); return ch(`pm${g}x${per}${p.n}`, story[0], story[1], [good, ...bad].map(txt), { stimulus: { emoji: '🍎' }, cols: 2, ...tip('Des groupes égaux : on multiplie.', 'Equal groups: we multiply.') }); }
  else { const g = R.int(2, 6), per = R.int(2, 9), tot = g * per; story = [`${p.n} partage ${tot} bonbons également entre ${g} amis. Combien de bonbons chaque ami reçoit-il?`, `${p.n} shares ${tot} candies equally between ${g} friends. How many candies does each friend get?`]; good = `${tot} ÷ ${g} = ?`; bad = [`${tot} × ${g} = ?`, A(tot, g), Sb(tot, g)]; return ch(`pd${tot}/${g}${p.n}`, story[0], story[1], [good, ...bad].map(txt), { stimulus: { emoji: '🍬' }, cols: 2, ...tip('Partager également : on divise.', 'Sharing equally: we divide.') }); }
  return ch(`pw${type}${a}_${b}${ti}${p.n}${q.n}`, story[0], story[1], [good, ...bad].map(txt), { stimulus: { emoji: '🧠' }, cols: 2, ...tip(type === 'add' ? 'On réunit : addition.' : type === 'miss' ? 'On cherche ce qui manque : un nombre manquant dans une addition.' : 'On enlève ou on compare : soustraction.', type === 'add' ? 'Putting together: addition.' : type === 'miss' ? 'We look for what is missing: a missing number in an addition.' : 'Taking away or comparing: subtraction.') });
});

const XS = [
  { a: ['pommes', 'apples'], b: ['oranges', 'oranges'], tot: ['fruits', 'fruits'], x: ['tuques', 'winter hats'] },
  { a: ['chats', 'cats'], b: ['chiens', 'dogs'], tot: ['animaux', 'animals'], x: ['peluches', 'stuffed toys'] },
  { a: ['tuques', 'winter hats'], b: ['mitaines', 'mittens'], tot: ['vêtements d’hiver', 'winter clothes'], x: ['livres', 'books'] },
  { a: ['carottes', 'carrots'], b: ['patates', 'potatoes'], tot: ['légumes', 'vegetables'], x: ['fraises', 'strawberries'] },
];
def('probl', '🕵️', T('Problèmes en deux étapes', 'Two-step problems'), 'Résoudre une situation-problème — deux étapes, information inutile, argent, semaines et jours, comparaison', (level, R) => {
  const [p, q] = R.sample(PEOPLE, 2), k = R.pick(level === 1 ? [0, 1, 2, 3, 4] : level === 2 ? [0, 1, 2, 3, 4, 5, 6, 7] : [3, 4, 5, 6, 7, 8, 1, 0]);
  const m = level === 1 ? 12 : level === 2 ? 40 : 90;
  const key = (s) => `${s}${p.n}${q.n}`;
  if (k === 0) { let a, b, c; for (let g = 0; g < 40; g++) { a = R.int(5, m); b = R.int(3, m / 2 | 0); c = R.int(2, Math.min(a + b - 1, m)); if (![a, b, c].includes(a + b - c)) break; } return kp(key(`q0${a}_${b}_${c}`), `${p.n} a ${a} billes. ${Il(p)} en gagne ${b}, puis en perd ${c}. Combien de billes a-t-${il(p)} à la fin?`, `${p.n} has ${a} marbles. ${He(p)} wins ${b}, then loses ${c}. How many marbles does ${he(p)} have at the end?`, a + b - c, { stimulus: { emoji: '🔮' }, ...tip(`D’abord ${a} + ${b} = ${a + b}, puis ${a + b} ${MINUS} ${c} = ${a + b - c}.`, `First ${a} + ${b} = ${a + b}, then ${a + b} ${MINUS} ${c} = ${a + b - c}.`) }); }
  if (k === 1) { let a, b, c; for (let g = 0; g < 40; g++) { a = R.int(10, m + 5); b = R.int(2, a - 3); c = R.int(2, m / 2 | 0 || 4); if (![a, b, c].includes(a - b + c)) break; } return kp(key(`q1${a}_${b}_${c}`), `Il y a ${a} élèves dans l’autobus. ${b} élèves descendent, puis ${c} élèves montent. Combien d’élèves y a-t-il maintenant?`, `There are ${a} students on the bus. ${b} get off, then ${c} get on. How many students are on the bus now?`, a - b + c, { stimulus: { emoji: '🚌' }, ...tip(`${a} ${MINUS} ${b} = ${a - b}, puis ${a - b} + ${c} = ${a - b + c}.`, `${a} ${MINUS} ${b} = ${a - b}, then ${a - b} + ${c} = ${a - b + c}.`) }); }
  if (k === 2) { const a = R.int(3, m / 2 | 0 || 6), b = R.int(3, m / 2 | 0 || 6), c = R.int(2, m / 2 | 0 || 6); return kp(key(`q2${a}_${b}_${c}`), `Dans l’autobus, il y a ${a} filles, ${b} garçons et ${c} adultes. Combien de personnes y a-t-il en tout?`, `On the bus there are ${a} girls, ${b} boys and ${c} adults. How many people are there in all?`, a + b + c, { stimulus: { emoji: '🚌' }, ...tip(`${a} + ${b} + ${c} = ${a + b + c}.`, `${a} + ${b} + ${c} = ${a + b + c}.`) }); }
  if (k === 3) { const s = R.pick(XS), a = R.int(3, m / 2 | 0 || 6), b = R.int(3, m / 2 | 0 || 6), c = R.int(3, m / 2 | 0 || 6); return kp(key(`q3${s.a[0]}${a}_${b}_${c}`), `${p.n} a ${a} ${s.a[0]}, ${b} ${s.b[0]} et ${c} ${s.x[0]}. Combien de ${s.tot[0]} a-t-${il(p)}?`, `${p.n} has ${a} ${s.a[1]}, ${b} ${s.b[1]} and ${c} ${s.x[1]}. How many ${s.tot[1]} does ${he(p)} have?`, a + b, { stimulus: { emoji: '🧐' }, ...tip(`Attention : les ${s.x[0]} ne sont pas des ${s.tot[0]}. On ne les compte pas : ${a} + ${b} = ${a + b}.`, `Careful: ${s.x[1]} are not ${s.tot[1]}. Don’t count them: ${a} + ${b} = ${a + b}.`) }); }
  if (k === 4) {
    const pay = level === 1 ? 10 : level === 2 ? R.pick([20, 50]) : R.pick([50, 100]), a = R.int(2, Math.min(25, Math.floor(pay / 3))), b = R.int(2, Math.min(25, Math.floor(pay / 3)));
    if (a + b < pay) return kp(key(`q4${a}_${b}_${pay}`), `Un cahier coûte ${a} $ et un livre coûte ${b} $. ${p.n} paie avec ${pay} $. Combien d’argent lui rend-on?`, `A notebook costs $${a} and a book costs $${b}. ${p.n} pays with $${pay}. How much change does ${he(p)} get?`, pay - a - b, { stimulus: { emoji: '📚' }, ...tip(`${a} + ${b} = ${a + b} $ à payer. ${pay} ${MINUS} ${a + b} = ${pay - a - b}.`, `${a} + ${b} = $${a + b} to pay. ${pay} ${MINUS} ${a + b} = ${pay - a - b}.`) });
  }
  if (k === 5) { const a = R.int(2, level === 2 ? 5 : 9), b = R.pick(level === 2 ? [2, 5, 10] : [3, 4, 5, 6, 8, 10]), c = R.int(2, 20); return kp(key(`q5${a}_${b}_${c}`), `${p.n} a ${a} sacs de ${b} bonbons. ${Il(p)} en reçoit ${c} de plus. Combien de bonbons a-t-${il(p)} en tout?`, `${p.n} has ${a} bags of ${b} candies. ${He(p)} gets ${c} more. How many candies does ${he(p)} have in all?`, a * b + c, { stimulus: { emoji: '🍬' }, ...tip(`${a} × ${b} = ${a * b}, puis ${a * b} + ${c} = ${a * b + c}.`, `${a} × ${b} = ${a * b}, then ${a * b} + ${c} = ${a * b + c}.`) }); }
  if (k === 6) { const w = R.int(1, level === 2 ? 4 : 8), d = R.int(1, 6); return kp(key(`q6${w}_${d}`), `${p.n} part en voyage pendant ${w} ${w > 1 ? 'semaines' : 'semaine'} et ${d} ${d > 1 ? 'jours' : 'jour'}. Combien de jours dure le voyage?`, `${p.n} goes on a trip for ${w} ${w > 1 ? 'weeks' : 'week'} and ${d} ${d > 1 ? 'days' : 'day'}. How many days is the trip?`, 7 * w + d, { stimulus: { emoji: '🧳' }, ...tip(`${w} × 7 = ${7 * w}, puis ${7 * w} + ${d} = ${7 * w + d}.`, `${w} × 7 = ${7 * w}, then ${7 * w} + ${d} = ${7 * w + d}.`) }); }
  if (k === 7) {
    const a = R.int(8, level === 2 ? 30 : 60), b = R.int(2, 9), more = R.chance(0.5);
    return kp(key(`q7${a}_${b}${more}`), more ? `${p.n} a ${a} billes. ${q.n} en a ${b} de plus que ${p.n}. Combien de billes ont-ils ensemble?` : `${p.n} a ${a} billes. ${q.n} en a ${b} de moins que ${p.n}. Combien de billes ont-ils ensemble?`, more ? `${p.n} has ${a} marbles. ${q.n} has ${b} more than ${p.n}. How many marbles do they have together?` : `${p.n} has ${a} marbles. ${q.n} has ${b} fewer than ${p.n}. How many marbles do they have together?`, more ? 2 * a + b : 2 * a - b, { stimulus: { emoji: '🔮' }, ...tip(more ? `${q.n} a ${a} + ${b} = ${a + b}. Ensemble : ${a} + ${a + b} = ${2 * a + b}.` : `${q.n} a ${a} ${MINUS} ${b} = ${a - b}. Ensemble : ${a} + ${a - b} = ${2 * a - b}.`, more ? `${q.n} has ${a} + ${b} = ${a + b}. Together: ${a} + ${a + b} = ${2 * a + b}.` : `${q.n} has ${a} ${MINUS} ${b} = ${a - b}. Together: ${a} + ${a - b} = ${2 * a - b}.`) });
  }
  const half = R.int(5, 25), c = R.int(1, half - 1), n = half * 2;
  return kp(key(`q8${n}_${c}`), `${p.n} et ${q.n} partagent ${n} biscuits également. Chacun en mange ${c}. Combien de biscuits reste-t-il à chacun?`, `${p.n} and ${q.n} share ${n} cookies equally. Each eats ${c}. How many cookies does each have left?`, half - c, { stimulus: { emoji: '🍪' }, ...tip(`${n} ÷ 2 = ${half}, puis ${half} ${MINUS} ${c} = ${half - c}.`, `${n} ÷ 2 = ${half}, then ${half} ${MINUS} ${c} = ${half - c}.`) });
});

export const units = defs.map((d, i) => ({ id: `m${20 + i}`, icon: d.icon, title: d.title, pfeq: d.pfeq, generate: d.generate }));
export const ADD = {};
defs.forEach((d, i) => { (ADD[d.sec] ||= []).push(`m${20 + i}`); });
