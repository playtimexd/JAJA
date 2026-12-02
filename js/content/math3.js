// Mathématique — 2e année — banque « Je résous » (lis la situation, puis réponds) m50 → m67.
// Chaque unité a 3 niveaux (1 Facile · 2 Moyen · 3 Difficile). Les questions sont générées avec R seulement.
// Une situation (texte) est affichée en grand; la question est l’énoncé; la réponse se tape au clavier (ou un choix).
// Placement dans les sections: voir ADD en bas.

const T = (fr, en) => ({ fr, en });
const SAY = (fr, en) => ({ text: { fr, en } });
const MINUS = '−';

const PEOPLE = [
  { n: 'Léa', g: 'f' }, { n: 'Félix', g: 'm' }, { n: 'Mia', g: 'f' }, { n: 'Zachary', g: 'm' },
  { n: 'Florence', g: 'f' }, { n: 'William', g: 'm' }, { n: 'Émile', g: 'm' }, { n: 'Rosalie', g: 'f' },
  { n: 'Noah', g: 'm' }, { n: 'Alice', g: 'f' }, { n: 'Jacob', g: 'm' }, { n: 'Chloé', g: 'f' },
  { n: 'Amir', g: 'm' }, { n: 'Fatima', g: 'f' }, { n: 'Mei', g: 'f' }, { n: 'Liam', g: 'm' },
  { n: 'Yasmine', g: 'f' }, { n: 'Mathis', g: 'm' }, { n: 'Anaïs', g: 'f' }, { n: 'Omar', g: 'm' },
  { n: 'Sofia', g: 'f' }, { n: 'Rayan', g: 'm' }, { n: 'Naomie', g: 'f' }, { n: 'Gabriel', g: 'm' },
  { n: 'Camille', g: 'f' }, { n: 'Kofi', g: 'm' }, { n: 'Inès', g: 'f' }, { n: 'Tao', g: 'm' },
];
const il = (p) => (p.g === 'f' ? 'elle' : 'il');
const Il = (p) => (p.g === 'f' ? 'Elle' : 'Il');
const he = (p) => (p.g === 'f' ? 'she' : 'he');
const He = (p) => (p.g === 'f' ? 'She' : 'He');
const hisE = (p) => (p.g === 'f' ? 'her' : 'his');
const vow = (s) => /^[aeiouyéèêâîôœ]/i.test(s);
const EL = (w) => (vow(w) ? 'd’' : 'de '); // « Combien d’œufs / de billes »
const dn = (n) => (vow(n) ? `d’${n}` : `de ${n}`);
const qn = (n) => (vow(n) ? `qu’${n}` : `que ${n}`);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const pl = (n, s, p = s + 's') => (n > 1 ? p : s);

// keypad question from a situation (sf/se, no emoji) + question (qf/qe) + tip (tf/te)
function kp(id, o) {
  return {
    type: 'keypad', key: `${id}|${o.k}`, prompt: T(o.qf, o.qe),
    say: SAY(`${o.sf} ${o.qf}`, `${o.se} ${o.qe}`),
    stimulus: { text: T(`${o.em} ${o.sf}`, `${o.em} ${o.se}`) },
    answer: o.a, tip: T(o.tf, o.te),
  };
}
// choice question (correct option FIRST in `opts`, the engine shuffles unless fixed)
function chq(id, o) {
  const opts = o.opts.map((x) => (typeof x === 'object' ? x : { text: String(x) }));
  return {
    type: 'choice', key: `${id}|${o.k}`, prompt: T(o.qf, o.qe),
    say: SAY(`${o.sf} ${o.qf}`, `${o.se} ${o.qe}`),
    stimulus: { text: T(`${o.em} ${o.sf}`, `${o.em} ${o.se}`) },
    options: opts, answer: 0, cols: o.cols || (opts.length === 3 ? 3 : 2),
    tip: T(o.tf, o.te),
  };
}

const units = [];
const unit = (id, icon, title, pfeq, G) => {
  units.push({ id, icon, title, pfeq, generate(level, R) { return R.pick(G[level])(R); } });
};
const two = (R) => R.sample(PEOPLE, 2);
const one = (R) => R.pick(PEOPLE);
const distinctInts = (R, n, lo, hi) => {
  const s = new Set();
  let g = 0;
  while (s.size < n && g++ < 500) s.add(R.int(lo, hi));
  return [...s];
};

// ---------- shared noun banks ----------
const COLL = [
  { fr: 'cartes de hockey', en: 'hockey cards', e: '🏒' }, { fr: 'autocollants', en: 'stickers', e: '⭐' },
  { fr: 'billes', en: 'marbles', e: '🔮' }, { fr: 'coquillages', en: 'shells', e: '🐚' },
  { fr: 'timbres', en: 'stamps', e: '📮' }, { fr: 'roches', en: 'rocks', e: '🪨' },
  { fr: 'figurines', en: 'toy figures', e: '🧸' }, { fr: 'crayons de couleur', en: 'coloured pencils', e: '🖍️' },
];

// =====================================================================================
// m50 — À l’épicerie : la monnaie
// =====================================================================================
const GOODS = [
  { fr: 'un pain', en: 'a loaf of bread' }, { fr: 'un litre de lait', en: 'a litre of milk' },
  { fr: 'une boîte d’œufs', en: 'a carton of eggs' }, { fr: 'un sac de pommes', en: 'a bag of apples' },
  { fr: 'un pot de sirop d’érable', en: 'a jar of maple syrup' }, { fr: 'une boîte de céréales', en: 'a box of cereal' },
  { fr: 'un bloc de fromage', en: 'a block of cheese' }, { fr: 'un melon', en: 'a melon' },
  { fr: 'un sac de carottes', en: 'a bag of carrots' }, { fr: 'un pot de confiture', en: 'a jar of jam' },
  { fr: 'un paquet de pâtes', en: 'a package of pasta' }, { fr: 'un pot de yogourt', en: 'a tub of yogurt' },
];
const GOODSP = [
  { fr: 'pains', en: 'loaves of bread' }, { fr: 'sacs de carottes', en: 'bags of carrots' },
  { fr: 'pots de yogourt', en: 'tubs of yogurt' }, { fr: 'melons', en: 'melons' },
  { fr: 'boîtes de céréales', en: 'boxes of cereal' }, { fr: 'paquets de pâtes', en: 'packages of pasta' },
  { fr: 'sacs de pommes', en: 'bags of apples' }, { fr: 'jus d’orange', en: 'orange juices' },
];
const costs = (g, a) => [`${cap(g.fr)} coûte ${a} $.`, `${cap(g.en)} costs $${a}.`];
unit('m50', '🛒', T('À l’épicerie : la monnaie', 'At the grocery store: change'),
  'Résoudre une situation-problème — argent canadien, prix, total et monnaie rendue (addition et soustraction)', {
    1: [
      (R) => {
        const p = one(R), g = R.pick(GOODS), a = R.int(2, 9), c = costs(g, a);
        return kp('m50a', { k: `${p.n}${g.fr}${a}`, em: '🛒', sf: `${c[0]} ${p.n} paie avec un billet de 10 $.`, se: `${c[1]} ${p.n} pays with a $10 bill.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: 10 - a, tf: `Je prends l’argent donné et j’enlève le prix : 10 ${MINUS} ${a} = ${10 - a}.`, te: `I take the money given and subtract the price: 10 ${MINUS} ${a} = ${10 - a}.` });
      },
      (R) => {
        const p = one(R), [g, h] = R.sample(GOODS, 2), a = R.int(5, 45), b = R.int(5, 50);
        return kp('m50b', { k: `${p.n}${g.fr}${h.fr}${a}_${b}`, em: '🧾', sf: `${costs(g, a)[0]} ${costs(h, b)[0]} ${p.n} achète les deux.`, se: `${costs(g, a)[1]} ${costs(h, b)[1]} ${p.n} buys both.`, qf: `Combien d’argent ${p.n} doit-${il(p)} payer en tout?`, qe: `How much does ${p.n} pay in all?`, a: a + b, tf: `Les deux ensemble : ${a} + ${b} = ${a + b}.`, te: `Both together: ${a} + ${b} = ${a + b}.` });
      },
      (R) => {
        const p = one(R), g = R.pick(GOODS), pay = R.pick([20, 50]), a = R.int(3, pay - 4), c = costs(g, a);
        return kp('m50c', { k: `${p.n}${g.fr}${pay}_${a}`, em: '👛', sf: `${p.n} a ${pay} $. ${c[0]} ${p.n} l’achète.`, se: `${p.n} has $${pay}. ${c[1]} ${p.n} buys it.`, qf: `Combien d’argent reste-t-il à ${p.n}?`, qe: `How much money does ${p.n} have left?`, a: pay - a, tf: `${pay} ${MINUS} ${a} = ${pay - a}.`, te: `${pay} ${MINUS} ${a} = ${pay - a}.` });
      },
    ],
    2: [
      (R) => {
        const p = one(R), [g, h] = R.sample(GOODS, 2), a = R.int(2, 9), b = R.int(2, 9);
        return kp('m50d', { k: `${p.n}${g.fr}${h.fr}${a}_${b}`, em: '🛒', sf: `${costs(g, a)[0]} ${costs(h, b)[0]} ${p.n} achète les deux et paie avec un billet de 20 $.`, se: `${costs(g, a)[1]} ${costs(h, b)[1]} ${p.n} buys both and pays with a $20 bill.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: 20 - a - b, tf: `Total : ${a} + ${b} = ${a + b}. Monnaie : 20 ${MINUS} ${a + b} = ${20 - a - b}.`, te: `Total: ${a} + ${b} = ${a + b}. Change: 20 ${MINUS} ${a + b} = ${20 - a - b}.` });
      },
      (R) => {
        const p = one(R), g = R.pick(GOODSP), n = R.int(2, 5), a = R.int(2, 9);
        return kp('m50e', { k: `${p.n}${g.fr}${n}_${a}`, em: '🛒', sf: `${p.n} achète ${n} ${g.fr} à ${a} $ chacun. ${Il(p)} paie avec un billet de 50 $.`, se: `${p.n} buys ${n} ${g.en} at $${a} each. ${He(p)} pays with a $50 bill.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: 50 - n * a, tf: `${n} fois ${a} = ${n * a} $ à payer. Puis 50 ${MINUS} ${n * a} = ${50 - n * a}.`, te: `${n} times ${a} = $${n * a} to pay. Then 50 ${MINUS} ${n * a} = ${50 - n * a}.` });
      },
      (R) => {
        const p = one(R), [g, h] = R.sample(GOODS, 2), a = R.int(8, 30), b = R.int(2, a - 1);
        return kp('m50f', { k: `${g.fr}${h.fr}${a}_${b}`, em: '🧐', sf: `${costs(g, a)[0]} ${costs(h, b)[0]}`, se: `${costs(g, a)[1]} ${costs(h, b)[1]}`, qf: `Combien de dollars de plus coûte ${g.fr} qu’${h.fr}?`, qe: `How many more dollars does ${g.en} cost than ${h.en}?`, a: a - b, tf: `Pour comparer, je soustrais : ${a} ${MINUS} ${b} = ${a - b}.`, te: `To compare, I subtract: ${a} ${MINUS} ${b} = ${a - b}.` });
      },
      (R) => {
        const p = one(R), g = R.pick(GOODS), pay = R.pick([20, 50]), a = R.int(3, pay - 3), c = pay - a;
        return kp('m50g', { k: `${p.n}${g.fr}${pay}_${c}`, em: '🤔', sf: `${p.n} achète ${g.fr}. ${Il(p)} paie avec ${pay} $. On lui rend ${c} $.`, se: `${p.n} buys ${g.en}. ${He(p)} pays with $${pay}. The cashier gives back $${c}.`, qf: `Combien coûtait ${g.fr}?`, qe: `How much did ${g.en} cost?`, a, tf: `Prix = argent donné ${MINUS} monnaie : ${pay} ${MINUS} ${c} = ${a}.`, te: `Price = money given ${MINUS} change: ${pay} ${MINUS} ${c} = ${a}.` });
      },
    ],
    3: [
      (R) => {
        const p = one(R), [g, h, i] = R.sample(GOODS, 3), pay = R.pick([50, 100]), mx = pay === 50 ? 15 : 30, a = R.int(5, mx), b = R.int(5, mx), c = R.int(5, mx);
        return kp('m50h', { k: `${p.n}${g.fr}${h.fr}${i.fr}${pay}_${a}_${b}_${c}`, em: '🧾', sf: `${costs(g, a)[0]} ${costs(h, b)[0]} ${costs(i, c)[0]} ${p.n} achète les trois et paie avec ${pay} $.`, se: `${costs(g, a)[1]} ${costs(h, b)[1]} ${costs(i, c)[1]} ${p.n} buys all three and pays with $${pay}.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: pay - a - b - c, tf: `${a} + ${b} + ${c} = ${a + b + c}. Puis ${pay} ${MINUS} ${a + b + c} = ${pay - a - b - c}.`, te: `${a} + ${b} + ${c} = ${a + b + c}. Then ${pay} ${MINUS} ${a + b + c} = ${pay - a - b - c}.` });
      },
      (R) => {
        const p = one(R), g = R.pick(GOODSP), h = R.pick(GOODS), n = R.int(2, 6), a = R.int(4, 12), b = R.int(5, 20);
        return kp('m50i', { k: `${p.n}${g.fr}${h.fr}${n}_${a}_${b}`, em: '🛒', sf: `${p.n} achète ${n} ${g.fr} à ${a} $ chacun et ${h.fr} à ${b} $. ${Il(p)} paie avec un billet de 100 $.`, se: `${p.n} buys ${n} ${g.en} at $${a} each and ${h.en} for $${b}. ${He(p)} pays with a $100 bill.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: 100 - n * a - b, tf: `${n} × ${a} = ${n * a}, puis ${n * a} + ${b} = ${n * a + b} $ à payer. Enfin 100 ${MINUS} ${n * a + b} = ${100 - n * a - b}.`, te: `${n} × ${a} = ${n * a}, then ${n * a} + ${b} = $${n * a + b} to pay. Finally 100 ${MINUS} ${n * a + b} = ${100 - n * a - b}.` });
      },
      (R) => {
        const p = one(R), [g, h] = R.sample(GOODS, 2), a = R.int(8, 25), b = R.int(8, 25), r = R.int(2, 6), pay = 50;
        return kp('m50j', { k: `${p.n}${g.fr}${h.fr}${a}_${b}_${r}`, em: '🎟️', sf: `${costs(g, a)[0]} ${costs(h, b)[0]} ${p.n} a un coupon de ${r} $ de rabais sur le total. ${Il(p)} paie avec ${pay} $.`, se: `${costs(g, a)[1]} ${costs(h, b)[1]} ${p.n} has a $${r} coupon off the total. ${He(p)} pays with $${pay}.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: pay - (a + b - r), tf: `Total : ${a} + ${b} = ${a + b}. Rabais : ${a + b} ${MINUS} ${r} = ${a + b - r}. Monnaie : ${pay} ${MINUS} ${a + b - r} = ${pay - a - b + r}.`, te: `Total: ${a} + ${b} = ${a + b}. Coupon: ${a + b} ${MINUS} ${r} = ${a + b - r}. Change: ${pay} ${MINUS} ${a + b - r} = ${pay - a - b + r}.` });
      },
      (R) => {
        const p = one(R), [g, h] = R.sample(GOODS, 2), a = R.int(10, 40), b = R.int(10, 40), pay = 100;
        return kp('m50k', { k: `${p.n}${g.fr}${h.fr}${a}_${b}k`, em: '👛', sf: `${p.n} a ${pay} $. ${Il(p)} veut acheter ${g.fr} à ${a} $ et ${h.fr} à ${b} $.`, se: `${p.n} has $${pay}. ${He(p)} wants to buy ${g.en} for $${a} and ${h.en} for $${b}.`, qf: `Combien d’argent lui restera-t-il après ses achats?`, qe: `How much money will ${he(p)} have left after shopping?`, a: pay - a - b, tf: `Je soustrais les deux prix : ${pay} ${MINUS} ${a} ${MINUS} ${b} = ${pay - a - b}.`, te: `I subtract both prices: ${pay} ${MINUS} ${a} ${MINUS} ${b} = ${pay - a - b}.` });
      },
    ],
  });

// =====================================================================================
// m51 — Au dépanneur : la liste de prix
// =====================================================================================
const DEP = [
  { fr: 'jus', frp: 'jus', en: 'juice', enp: 'juices', e: '🧃' },
  { fr: 'barre de chocolat', frp: 'barres de chocolat', en: 'chocolate bar', enp: 'chocolate bars', e: '🍫' },
  { fr: 'sac de maïs soufflé', frp: 'sacs de maïs soufflé', en: 'bag of popcorn', enp: 'bags of popcorn', e: '🍿' },
  { fr: 'cornet de crème glacée', frp: 'cornets de crème glacée', en: 'ice cream cone', enp: 'ice cream cones', e: '🍦' },
  { fr: 'pomme', frp: 'pommes', en: 'apple', enp: 'apples', e: '🍎' },
  { fr: 'lait au chocolat', frp: 'laits au chocolat', en: 'chocolate milk', enp: 'chocolate milks', e: '🥛' },
];
const cnt = (n, it) => [`${n} ${n > 1 ? it.frp : it.fr}`, `${n} ${n > 1 ? it.enp : it.en}`];
function depList(R) {
  const its = R.sample(DEP, 4), prices = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
  const items = its.map((it, i) => ({ ...it, pr: prices[i] }));
  const fr = 'Au dépanneur — ' + items.map((x) => `${x.e} ${cap(x.fr)} : ${x.pr} $`).join(' · ') + '.';
  const en = 'At the corner store — ' + items.map((x) => `${x.e} ${cap(x.en)}: $${x.pr}`).join(' · ') + '.';
  return { items, fr, en };
}
unit('m51', '🏪', T('Au dépanneur : la liste de prix', 'At the corner store: the price list'),
  'Résoudre une situation-problème — lire une liste de prix, additionner, comparer, calculer la monnaie', {
    1: [
      (R) => {
        const p = one(R), L = depList(R), [x, y] = R.sample(L.items, 2);
        return kp('m51a', { k: `${p.n}${L.fr}${x.fr}${y.fr}`, em: '🏪', sf: `${L.fr} ${p.n} achète 1 ${x.fr} et 1 ${y.fr}.`, se: `${L.en} ${p.n} buys 1 ${x.en} and 1 ${y.en}.`, qf: 'Combien paie-t-' + il(p) + ' en tout?', qe: `How much does ${he(p)} pay in all?`, a: x.pr + y.pr, tf: `Je lis les deux prix : ${x.pr} + ${y.pr} = ${x.pr + y.pr}.`, te: `I read both prices: ${x.pr} + ${y.pr} = ${x.pr + y.pr}.` });
      },
      (R) => {
        const L = depList(R), [x, y] = R.sample(L.items, 2);
        return kp('m51b', { k: `${L.fr}${x.fr}${y.fr}`, em: '🏪', sf: L.fr, se: L.en, qf: `Quelle est la différence de prix entre 1 ${x.fr} et 1 ${y.fr}?`, qe: `What is the price difference between 1 ${x.en} and 1 ${y.en}?`, a: Math.abs(x.pr - y.pr), tf: `Je soustrais le petit prix du grand prix : ${Math.max(x.pr, y.pr)} ${MINUS} ${Math.min(x.pr, y.pr)} = ${Math.abs(x.pr - y.pr)}.`, te: `I subtract the small price from the big price: ${Math.max(x.pr, y.pr)} ${MINUS} ${Math.min(x.pr, y.pr)} = ${Math.abs(x.pr - y.pr)}.` });
      },
      (R) => {
        const p = one(R), L = depList(R), x = R.pick(L.items);
        return kp('m51c', { k: `${p.n}${L.fr}${x.fr}c`, em: '🏪', sf: `${L.fr} ${p.n} a 10 $ et achète 1 ${x.fr}.`, se: `${L.en} ${p.n} has $10 and buys 1 ${x.en}.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: 10 - x.pr, tf: `10 ${MINUS} ${x.pr} = ${10 - x.pr}.`, te: `10 ${MINUS} ${x.pr} = ${10 - x.pr}.` });
      },
    ],
    2: [
      (R) => {
        const p = one(R), L = depList(R), [x, y] = R.sample(L.items, 2), n = R.int(2, 4), cx = cnt(n, x), cy = cnt(1, y);
        return kp('m51d', { k: `${p.n}${L.fr}${x.fr}${y.fr}${n}`, em: '🏪', sf: `${L.fr} ${p.n} achète ${cx[0]} et ${cy[0]}.`, se: `${L.en} ${p.n} buys ${cx[1]} and ${cy[1]}.`, qf: 'Combien paie-t-' + il(p) + ' en tout?', qe: `How much does ${he(p)} pay in all?`, a: n * x.pr + y.pr, tf: `${n} × ${x.pr} = ${n * x.pr}, puis ${n * x.pr} + ${y.pr} = ${n * x.pr + y.pr}.`, te: `${n} × ${x.pr} = ${n * x.pr}, then ${n * x.pr} + ${y.pr} = ${n * x.pr + y.pr}.` });
      },
      (R) => {
        const p = one(R), L = depList(R), [x, y, z] = R.sample(L.items, 3);
        const t = x.pr + y.pr + z.pr;
        return kp('m51e', { k: `${p.n}${L.fr}${x.fr}${y.fr}${z.fr}`, em: '🏪', sf: `${L.fr} ${p.n} achète 1 ${x.fr}, 1 ${y.fr} et 1 ${z.fr}. ${Il(p)} paie avec 50 $.`, se: `${L.en} ${p.n} buys 1 ${x.en}, 1 ${y.en} and 1 ${z.en}. ${He(p)} pays with $50.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: 50 - t, tf: `${x.pr} + ${y.pr} + ${z.pr} = ${t}. Puis 50 ${MINUS} ${t} = ${50 - t}.`, te: `${x.pr} + ${y.pr} + ${z.pr} = ${t}. Then 50 ${MINUS} ${t} = ${50 - t}.` });
      },
      (R) => {
        const [p, q] = two(R), L = depList(R), [x, y, z] = R.sample(L.items, 3);
        return kp('m51f', { k: `${p.n}${q.n}${L.fr}${x.fr}${y.fr}${z.fr}`, em: '🏪', sf: `${L.fr} ${p.n} achète 1 ${x.fr}. ${q.n} achète 1 ${y.fr} et 1 ${z.fr}.`, se: `${L.en} ${p.n} buys 1 ${x.en}. ${q.n} buys 1 ${y.en} and 1 ${z.en}.`, qf: `Qui paie le plus cher : ${p.n} ou ${q.n}? Écris combien de dollars de plus.`, qe: `Who pays more, ${p.n} or ${q.n}? Write how many dollars more.`, a: Math.abs(x.pr - y.pr - z.pr), tf: `${p.n} : ${x.pr} $. ${q.n} : ${y.pr} + ${z.pr} = ${y.pr + z.pr} $. La différence est ${Math.abs(x.pr - y.pr - z.pr)}.`, te: `${p.n}: $${x.pr}. ${q.n}: ${y.pr} + ${z.pr} = $${y.pr + z.pr}. The difference is ${Math.abs(x.pr - y.pr - z.pr)}.` });
      },
    ],
    3: [
      (R) => {
        const p = one(R), L = depList(R), [x, y] = R.sample(L.items, 2), n = R.int(2, 5), m = R.int(2, 5);
        const t = n * x.pr + m * y.pr, cx = cnt(n, x), cy = cnt(m, y);
        return kp('m51g', { k: `${p.n}${L.fr}${x.fr}${y.fr}${n}_${m}`, em: '🏪', sf: `${L.fr} ${p.n} achète ${cx[0]} et ${cy[0]}. ${Il(p)} paie avec 100 $.`, se: `${L.en} ${p.n} buys ${cx[1]} and ${cy[1]}. ${He(p)} pays with $100.`, qf: 'Combien d’argent lui rend-on?', qe: 'How much change does the cashier give back?', a: 100 - t, tf: `${n} × ${x.pr} = ${n * x.pr} et ${m} × ${y.pr} = ${m * y.pr}. Total ${t}. Puis 100 ${MINUS} ${t} = ${100 - t}.`, te: `${n} × ${x.pr} = ${n * x.pr} and ${m} × ${y.pr} = ${m * y.pr}. Total ${t}. Then 100 ${MINUS} ${t} = ${100 - t}.` });
      },
      (R) => {
        const [p, q] = two(R), L = depList(R), [x, y] = R.sample(L.items, 2), n = R.int(2, 4), m = R.int(2, 4);
        const t = n * x.pr + m * y.pr, cx = cnt(n, x), cy = cnt(m, y);
        return kp('m51h', { k: `${p.n}${q.n}${L.fr}${x.fr}${y.fr}${n}_${m}`, em: '🏪', sf: `${L.fr} ${p.n} achète ${cx[0]}. ${q.n} achète ${cy[0]}.`, se: `${L.en} ${p.n} buys ${cx[1]}. ${q.n} buys ${cy[1]}.`, qf: 'Combien paient-ils en tout, ensemble?', qe: 'How much do they pay altogether?', a: t, tf: `${n} × ${x.pr} = ${n * x.pr}. ${m} × ${y.pr} = ${m * y.pr}. Ensemble : ${t}.`, te: `${n} × ${x.pr} = ${n * x.pr}. ${m} × ${y.pr} = ${m * y.pr}. Together: ${t}.` });
      },
      (R) => {
        const p = one(R), L = depList(R), x = R.pick(L.items);
        const cash = R.int(20, 40), n = Math.floor(cash / x.pr);
        const rest = cash - n * x.pr;
        return kp('m51i', { k: `${p.n}${L.fr}${x.fr}${cash}`, em: '🏪', sf: `${L.fr} ${p.n} a ${cash} $. ${Il(p)} achète autant de ${x.frp} que possible.`, se: `${L.en} ${p.n} has $${cash}. ${He(p)} buys as many ${x.enp} as possible.`, qf: `Combien d’argent lui reste-t-il?`, qe: `How much money is left over?`, a: rest, tf: `Avec ${cash} $, on peut en acheter ${n} (${n} × ${x.pr} = ${n * x.pr} $). Il reste ${cash} ${MINUS} ${n * x.pr} = ${rest}.`, te: `With $${cash}, ${he(p)} can buy ${n} (${n} × ${x.pr} = $${n * x.pr}). What is left: ${cash} ${MINUS} ${n * x.pr} = ${rest}.` });
      },
    ],
  });

// =====================================================================================
// m52 — À la cabane à sucre : groupes égaux
// =====================================================================================
const CAB = [
  { gs: 'table', gp: 'tables', ges: 'table', gep: 'tables', pf: 'chaises', pe: 'chairs', e: '🪑', setf: 'À la cabane à sucre,', sete: 'At the sugar shack,' },
  { gs: 'assiette', gp: 'assiettes', ges: 'plate', gep: 'plates', pf: 'crêpes', pe: 'pancakes', e: '🥞', setf: 'Au repas de la cabane à sucre,', sete: 'At the sugar shack meal,' },
  { gs: 'seau', gp: 'seaux', ges: 'bucket', gep: 'buckets', pf: 'litres de sève', pe: 'litres of sap', e: '🪣', setf: 'Dans l’érablière,', sete: 'In the maple grove,' },
  { gs: 'traîneau', gp: 'traîneaux', ges: 'sleigh', gep: 'sleighs', pf: 'enfants', pe: 'children', e: '🛷', setf: 'À la cabane à sucre,', sete: 'At the sugar shack,' },
  { gs: 'plateau', gp: 'plateaux', ges: 'tray', gep: 'trays', pf: 'bâtons de tire', pe: 'taffy sticks', e: '🍭', setf: 'Sur la neige,', sete: 'On the snow,' },
  { gs: 'boîte', gp: 'boîtes', ges: 'box', gep: 'boxes', pf: 'tartes au sucre', pe: 'sugar pies', e: '🥧', setf: 'Au comptoir de la cabane à sucre,', sete: 'At the sugar shack counter,' },
];
const groupsStory = (c, g, per) => [
  `${c.setf} il y a ${g} ${c.gp}. Chaque ${c.gs} a ${per} ${c.pf}.`,
  `${c.sete} there are ${g} ${c.gep}. Each ${c.ges} has ${per} ${c.pe}.`,
];
unit('m52', '🍁', T('À la cabane à sucre : groupes égaux', 'At the sugar shack: equal groups'),
  'Résoudre une situation-problème — groupes égaux, addition répétée, multiplication et partage équitable', {
    1: [
      (R) => {
        const c = R.pick(CAB), g = R.int(2, 5), per = R.pick([2, 5, 10]), s = groupsStory(c, g, per);
        return kp('m52a', { k: `${c.gs}${g}x${per}`, em: c.e, sf: s[0], se: s[1], qf: `Combien ${EL(c.pf)}${c.pf} y a-t-il en tout?`, qe: `How many ${c.pe} are there in all?`, a: g * per, tf: `${g} groupes de ${per} : ${Array(g).fill(per).join(' + ')} = ${g * per}.`, te: `${g} groups of ${per}: ${Array(g).fill(per).join(' + ')} = ${g * per}.` });
      },
      (R) => {
        const c = R.pick(CAB), g = R.int(2, 5), per = R.int(2, 6), s = groupsStory(c, g, per);
        return kp('m52b', { k: `${c.gs}${g}x${per}b`, em: c.e, sf: s[0], se: s[1], qf: `Combien ${EL(c.pf)}${c.pf} y a-t-il en tout?`, qe: `How many ${c.pe} are there in all?`, a: g * per, tf: `${g} × ${per} = ${g * per}. Je peux aussi additionner ${per} + ${per} + …`, te: `${g} × ${per} = ${g * per}. I can also add ${per} + ${per} + …` });
      },
      (R) => {
        const c = R.pick(CAB), g = R.int(2, 5), per = R.int(2, 5), tot = g * per;
        return kp('m52c', { k: `${c.gs}${g}x${per}c`, em: c.e, sf: `${c.setf} il y a ${tot} ${c.pf} à répartir également dans ${g} ${c.gp}.`, se: `${c.sete} there are ${tot} ${c.pe} to share equally into ${g} ${c.gep}.`, qf: `Combien ${EL(c.pf)}${c.pf} y a-t-il dans chaque ${c.gs}?`, qe: `How many ${c.pe} are in each ${c.ges}?`, a: per, tf: `${tot} partagé en ${g} : ${tot} ÷ ${g} = ${per}. (Car ${g} × ${per} = ${tot}.)`, te: `${tot} shared into ${g}: ${tot} ÷ ${g} = ${per}. (Because ${g} × ${per} = ${tot}.)` });
      },
    ],
    2: [
      (R) => {
        const c = R.pick(CAB), g = R.int(3, 9), per = R.int(3, 9), s = groupsStory(c, g, per);
        return kp('m52d', { k: `${c.gs}${g}x${per}d`, em: c.e, sf: s[0], se: s[1], qf: `Combien ${EL(c.pf)}${c.pf} y a-t-il en tout?`, qe: `How many ${c.pe} are there in all?`, a: g * per, tf: `${g} × ${per} = ${g * per}.`, te: `${g} × ${per} = ${g * per}.` });
      },
      (R) => {
        const c = R.pick(CAB), g = R.int(3, 8), per = R.int(2, 9), tot = g * per;
        return kp('m52e', { k: `${c.gs}${g}x${per}e`, em: c.e, sf: `${c.setf} il y a ${tot} ${c.pf} à répartir également dans ${g} ${c.gp}.`, se: `${c.sete} there are ${tot} ${c.pe} to share equally into ${g} ${c.gep}.`, qf: `Combien ${EL(c.pf)}${c.pf} y a-t-il dans chaque ${c.gs}?`, qe: `How many ${c.pe} are in each ${c.ges}?`, a: per, tf: `${tot} ÷ ${g} = ${per}, car ${g} × ${per} = ${tot}.`, te: `${tot} ÷ ${g} = ${per}, because ${g} × ${per} = ${tot}.` });
      },
      (R) => {
        const c = R.pick(CAB), g = R.int(3, 8), per = R.int(2, 9), tot = g * per;
        return kp('m52f', { k: `${c.gs}${g}x${per}f`, em: c.e, sf: `${c.setf} il y a ${tot} ${c.pf}. On en met ${per} dans chaque ${c.gs}.`, se: `${c.sete} there are ${tot} ${c.pe}. We put ${per} in each ${c.ges}.`, qf: `Combien de ${c.gp} faut-il?`, qe: `How many ${c.gep} do we need?`, a: g, tf: `Je cherche combien de groupes de ${per} font ${tot} : ${tot} ÷ ${per} = ${g}.`, te: `I look for how many groups of ${per} make ${tot}: ${tot} ÷ ${per} = ${g}.` });
      },
    ],
    3: [
      (R) => {
        const c = R.pick(CAB), g = R.int(3, 9), per = R.int(3, 9), ex = R.int(2, 12), s = groupsStory(c, g, per);
        return kp('m52g', { k: `${c.gs}${g}x${per}+${ex}`, em: c.e, sf: `${s[0]} On en ajoute ${ex} de plus.`, se: `${s[1]} We add ${ex} more.`, qf: `Combien ${EL(c.pf)}${c.pf} y a-t-il maintenant?`, qe: `How many ${c.pe} are there now?`, a: g * per + ex, tf: `${g} × ${per} = ${g * per}, puis ${g * per} + ${ex} = ${g * per + ex}.`, te: `${g} × ${per} = ${g * per}, then ${g * per} + ${ex} = ${g * per + ex}.` });
      },
      (R) => {
        const c = R.pick(CAB), g = R.int(4, 9), per = R.int(3, 9), ex = R.int(2, g * per - 2), s = groupsStory(c, g, per);
        return kp('m52h', { k: `${c.gs}${g}x${per}-${ex}`, em: c.e, sf: `${s[0]} On en enlève ${ex}.`, se: `${s[1]} We take away ${ex}.`, qf: `Combien ${EL(c.pf)}${c.pf} reste-t-il?`, qe: `How many ${c.pe} are left?`, a: g * per - ex, tf: `${g} × ${per} = ${g * per}, puis ${g * per} ${MINUS} ${ex} = ${g * per - ex}.`, te: `${g} × ${per} = ${g * per}, then ${g * per} ${MINUS} ${ex} = ${g * per - ex}.` });
      },
      (R) => {
        const c = R.pick(CAB), g1 = R.int(2, 6), g2 = R.int(2, 6), per = R.int(3, 9), p = one(R);
        return kp('m52i', { k: `${c.gs}${g1}_${g2}x${per}`, em: c.e, sf: `${c.setf} ${p.n} voit ${g1} ${c.gp} à gauche et ${g2} ${c.gp} à droite. Chaque ${c.gs} a ${per} ${c.pf}.`, se: `${c.sete} ${p.n} sees ${g1} ${c.gep} on the left and ${g2} ${c.gep} on the right. Each ${c.ges} has ${per} ${c.pe}.`, qf: `Combien ${EL(c.pf)}${c.pf} y a-t-il en tout?`, qe: `How many ${c.pe} are there in all?`, a: (g1 + g2) * per, tf: `${g1} + ${g2} = ${g1 + g2} ${c.gp}, puis ${g1 + g2} × ${per} = ${(g1 + g2) * per}.`, te: `${g1} + ${g2} = ${g1 + g2} ${c.gep}, then ${g1 + g2} × ${per} = ${(g1 + g2) * per}.` });
      },
    ],
  });

// =====================================================================================
// m53 — Sports : les pointages
// =====================================================================================
const TEAMS = [
  { fr: 'Castors', en: 'Beavers' }, { fr: 'Loups', en: 'Wolves' }, { fr: 'Aigles', en: 'Eagles' },
  { fr: 'Faucons', en: 'Falcons' }, { fr: 'Orignaux', en: 'Moose' }, { fr: 'Ours', en: 'Bears' },
];
const SPORTS = [
  { fr: 'hockey', en: 'hockey', pf: 'buts', pe: 'goals', e: '🏒' },
  { fr: 'soccer', en: 'soccer', pf: 'buts', pe: 'goals', e: '⚽' },
  { fr: 'basketball', en: 'basketball', pf: 'paniers', pe: 'baskets', e: '🏀' },
];
const nF = (n, s) => `${n} ${n > 1 ? s.pf : s.pf.slice(0, -1)}`;
const nE = (n, s) => `${n} ${n === 1 ? s.pe.slice(0, -1) : s.pe}`;
const teams2 = (R) => R.sample(TEAMS, 2);
unit('m53', '🏒', T('Sports : les pointages', 'Sports: the scores'),
  'Résoudre une situation-problème — pointages, additionner des buts, comparer, victoires et points', {
    1: [
      (R) => {
        const [A, B] = teams2(R), s = R.pick(SPORTS), a = R.int(1, 9), b = R.int(1, 9);
        return kp('m53a', { k: `${A.fr}${B.fr}${s.fr}${a}_${b}`, em: s.e, sf: `Dans un match de ${s.fr}, les ${A.fr} marquent ${nF(a, s)}. Les ${B.fr} marquent ${nF(b, s)}.`, se: `In a ${s.en} game, the ${A.en} score ${nE(a, s)}. The ${B.en} score ${nE(b, s)}.`, qf: `Combien de ${s.pf} y a-t-il eu en tout dans le match?`, qe: `How many ${s.pe} were scored in the whole game?`, a: a + b, tf: `Je réunis les deux équipes : ${a} + ${b} = ${a + b}.`, te: `I put both teams together: ${a} + ${b} = ${a + b}.` });
      },
      (R) => {
        const [A, B] = teams2(R), s = R.pick(SPORTS), [a, b] = distinctInts(R, 2, 1, 15).sort((x, y) => y - x);
        return kp('m53b', { k: `${A.fr}${B.fr}${s.fr}${a}_${b}b`, em: s.e, sf: `Les ${A.fr} gagnent leur match de ${s.fr} contre les ${B.fr} par ${a} ${s.pf} à ${b}.`, se: `The ${A.en} beat the ${B.en} in their ${s.en} game ${a} to ${b}.`, qf: `Combien de ${s.pf} de plus les ${A.fr} ont-ils marqués que les ${B.fr}? (Écris l’écart.)`, qe: `By how many ${s.pe} did the ${A.en} win?`, a: a - b, tf: `Pour trouver l’écart, je soustrais : ${a} ${MINUS} ${b} = ${a - b}.`, te: `To find the gap, I subtract: ${a} ${MINUS} ${b} = ${a - b}.` });
      },
      (R) => {
        const p = one(R), s = R.pick(SPORTS), a = R.int(8, 20), b = R.int(1, a - 1);
        return kp('m53c', { k: `${p.n}${s.fr}${a}_${b}c`, em: s.e, sf: `${p.n} veut marquer ${a} ${s.pf} cette saison. ${Il(p)} en a déjà marqué ${b}.`, se: `${p.n} wants to score ${a} ${s.pe} this season. ${He(p)} has already scored ${b}.`, qf: 'Combien de ' + s.pf + ' lui manque-t-il?', qe: `How many more ${s.pe} does ${he(p)} need?`, a: a - b, tf: `Il manque ${a} ${MINUS} ${b} = ${a - b}. (Ou ${b} + ? = ${a}.)`, te: `Missing: ${a} ${MINUS} ${b} = ${a - b}. (Or ${b} + ? = ${a}.)` });
      },
    ],
    2: [
      (R) => {
        const [A] = teams2(R), s = R.pick(SPORTS), a = R.int(0, 6), b = R.int(0, 6), c = R.int(0, 6);
        return kp('m53d', { k: `${A.fr}${s.fr}${a}_${b}_${c}d`, em: s.e, sf: `Les ${A.fr} marquent ${nF(a, s)} à la 1re période, ${b} à la 2e période et ${c} à la 3e période.`, se: `The ${A.en} score ${nE(a, s)} in the 1st period, ${b} in the 2nd period and ${c} in the 3rd period.`, qf: `Combien de ${s.pf} les ${A.fr} marquent-ils en tout?`, qe: `How many ${s.pe} do the ${A.en} score in all?`, a: a + b + c, tf: `${a} + ${b} + ${c} = ${a + b + c}.`, te: `${a} + ${b} + ${c} = ${a + b + c}.` });
      },
      (R) => {
        const [A, B] = teams2(R), s = R.pick(SPORTS), a1 = R.int(1, 6), a2 = R.int(1, 6), a3 = R.int(1, 6), b0 = R.int(3, 18), a = a1 + a2 + a3, b = b0 === a ? b0 + 1 : b0;
        return kp('m53e', { k: `${A.fr}${B.fr}${s.fr}${a1}_${a2}_${a3}_${b}e`, em: s.e, sf: `Au match de ${s.fr}, les ${A.fr} marquent ${a1}, ${a2} et ${a3} ${s.pf} dans les trois périodes. Les ${B.fr} marquent ${b} ${s.pf} en tout.`, se: `In the ${s.en} game, the ${A.en} score ${a1}, ${a2} and ${a3} ${s.pe} in the three periods. The ${B.en} score ${b} ${s.pe} in all.`, qf: `Quelle est la différence entre les deux pointages?`, qe: 'What is the difference between the two scores?', a: Math.abs(a - b), tf: `Les ${A.fr} : ${a1} + ${a2} + ${a3} = ${a}. Les ${B.fr} : ${b}. Différence : ${Math.max(a, b)} ${MINUS} ${Math.min(a, b)} = ${Math.abs(a - b)}.`, te: `${A.en}: ${a1} + ${a2} + ${a3} = ${a}. ${B.en}: ${b}. Difference: ${Math.max(a, b)} ${MINUS} ${Math.min(a, b)} = ${Math.abs(a - b)}.` });
      },
      (R) => {
        const p = one(R), s = R.pick(SPORTS), m = R.int(3, 6), per = R.int(2, 5);
        return kp('m53f', { k: `${p.n}${s.fr}${m}x${per}f`, em: s.e, sf: `${p.n} marque ${per} ${s.pf} dans chacun de ses ${m} derniers matchs de ${s.fr}.`, se: `${p.n} scores ${per} ${s.pe} in each of ${hisE(p)} last ${m} ${s.en} games.`, qf: `Combien de ${s.pf} a-t-${il(p)} marqués en tout?`, qe: `How many ${s.pe} did ${he(p)} score in all?`, a: m * per, tf: `${m} matchs avec ${per} ${s.pf} chacun : ${m} × ${per} = ${m * per}.`, te: `${m} games with ${per} ${s.pe} each: ${m} × ${per} = ${m * per}.` });
      },
    ],
    3: [
      (R) => {
        const [A] = teams2(R), tot = R.int(20, 40), w = R.int(8, tot - 12), l = R.int(3, tot - w - 3), n = tot - w - l;
        return kp('m53g', { k: `${A.fr}${tot}_${w}_${l}g`, em: '🏒', sf: `Les ${A.fr} ont joué ${tot} matchs cette saison. Ils en ont gagné ${w} et perdu ${l}. Les autres matchs sont des matchs nuls.`, se: `The ${A.en} played ${tot} games this season. They won ${w} and lost ${l}. The other games were ties.`, qf: 'Combien de matchs nuls ont-ils eus?', qe: 'How many ties did they have?', a: n, tf: `${w} + ${l} = ${w + l} matchs gagnés ou perdus. Puis ${tot} ${MINUS} ${w + l} = ${n}.`, te: `${w} + ${l} = ${w + l} games won or lost. Then ${tot} ${MINUS} ${w + l} = ${n}.` });
      },
      (R) => {
        const [A] = teams2(R), w = R.int(3, 12), n = R.int(1, 8);
        return kp('m53h', { k: `${A.fr}${w}_${n}h`, em: '🥇', sf: `Dans le classement, une victoire vaut 2 points et un match nul vaut 1 point. Les ${A.fr} ont ${w} victoires et ${n} ${pl(n, 'match nul', 'matchs nuls')}.`, se: `In the standings, a win is worth 2 points and a tie is worth 1 point. The ${A.en} have ${w} wins and ${n} ${pl(n, 'tie')}.`, qf: `Combien de points les ${A.fr} ont-ils?`, qe: `How many points do the ${A.en} have?`, a: 2 * w + n, tf: `${w} victoires : ${w} × 2 = ${2 * w}. Puis ${2 * w} + ${n} = ${2 * w + n}.`, te: `${w} wins: ${w} × 2 = ${2 * w}. Then ${2 * w} + ${n} = ${2 * w + n}.` });
      },
      (R) => {
        const p = one(R), s = R.pick(SPORTS), m = R.int(3, 8), per = R.int(2, 5), ex = R.int(2, 6);
        return kp('m53i', { k: `${p.n}${s.fr}${m}x${per}+${ex}i`, em: s.e, sf: `${p.n} marque ${per} ${s.pf} dans chacun de ses ${m} premiers matchs de ${s.fr}. Au dernier match, ${il(p)} en marque ${ex} de plus.`, se: `${p.n} scores ${per} ${s.pe} in each of ${hisE(p)} first ${m} ${s.en} games. In the last game, ${he(p)} scores ${ex} more.`, qf: `Combien de ${s.pf} ${p.n} a-t-${il(p)} marqués en tout?`, qe: `How many ${s.pe} did ${p.n} score in all?`, a: m * per + ex, tf: `${m} × ${per} = ${m * per}, puis ${m * per} + ${ex} = ${m * per + ex}.`, te: `${m} × ${per} = ${m * per}, then ${m * per} + ${ex} = ${m * per + ex}.` });
      },
      (R) => {
        const [A, B] = teams2(R), s = R.pick(SPORTS), a = R.int(30, 60), b = R.int(30, 60);
        if (a === b) return kp('m53j', { k: `eq${a}`, em: s.e, sf: `Les ${A.fr} ont marqué ${a} ${s.pf} cette saison.`, se: `The ${A.en} scored ${a} ${s.pe} this season.`, qf: 'Combien de ' + s.pf + ' en tout si les ' + B.fr + ' en ont marqué 10 de plus?', qe: `How many ${s.pe} in all if the ${B.en} scored 10 more?`, a: 2 * a + 10, tf: `${a + 10} pour les ${B.fr}, puis ${a} + ${a + 10} = ${2 * a + 10}.`, te: `${a + 10} for the ${B.en}, then ${a} + ${a + 10} = ${2 * a + 10}.` });
        return kp('m53j', { k: `${A.fr}${B.fr}${s.fr}${a}_${b}j`, em: s.e, sf: `Cette saison, les ${A.fr} ont marqué ${a} ${s.pf} et les ${B.fr} en ont marqué ${b}.`, se: `This season, the ${A.en} scored ${a} ${s.pe} and the ${B.en} scored ${b}.`, qf: `Combien de ${s.pf} les deux équipes ont-elles marqués ensemble?`, qe: `How many ${s.pe} did the two teams score together?`, a: a + b, tf: `${a} + ${b} = ${a + b}.`, te: `${a} + ${b} = ${a + b}.` });
      },
    ],
  });

// =====================================================================================
// m54 — À la fête : je partage
// =====================================================================================
const PARTY = [
  { fr: 'bonbons', en: 'candies', e: '🍬' }, { fr: 'biscuits', en: 'cookies', e: '🍪' },
  { fr: 'autocollants', en: 'stickers', e: '⭐' }, { fr: 'ballons', en: 'balloons', e: '🎈' },
  { fr: 'jujubes', en: 'jelly beans', e: '🍭' }, { fr: 'petits gâteaux', en: 'cupcakes', e: '🧁' },
];
unit('m54', '🎂', T('À la fête : je partage', 'At the party: sharing'),
  'Résoudre une situation-problème — partage équitable, division, reste, groupes', {
    1: [
      (R) => {
        const p = one(R), it = R.pick(PARTY), k = R.int(2, 5), per = R.int(2, 5), N = k * per;
        return kp('m54a', { k: `${p.n}${it.fr}${k}x${per}`, em: '🎂', sf: `À sa fête, ${p.n} a ${N} ${it.fr} à partager également entre ses ${k} amis.`, se: `At ${hisE(p)} party, ${p.n} has ${N} ${it.en} to share equally among ${hisE(p)} ${k} friends.`, qf: `Combien ${EL(it.fr)}${it.fr} chaque ami reçoit-il?`, qe: `How many ${it.en} does each friend get?`, a: per, tf: `${N} ÷ ${k} = ${per}, car ${k} × ${per} = ${N}.`, te: `${N} ÷ ${k} = ${per}, because ${k} × ${per} = ${N}.` });
      },
      (R) => {
        const p = one(R), it = R.pick(PARTY), k = R.int(2, 5), per = R.int(2, 5), N = k * per;
        return kp('m54b', { k: `${p.n}${it.fr}${k}x${per}b`, em: '🎂', sf: `${p.n} a ${N} ${it.fr}. ${Il(p)} en donne ${per} à chaque ami.`, se: `${p.n} has ${N} ${it.en}. ${He(p)} gives ${per} to each friend.`, qf: 'À combien d’amis peut-' + il(p) + ' en donner?', qe: `How many friends can ${he(p)} give some to?`, a: k, tf: `${N} ÷ ${per} = ${k}, car ${k} × ${per} = ${N}.`, te: `${N} ÷ ${per} = ${k}, because ${k} × ${per} = ${N}.` });
      },
      (R) => {
        const p = one(R), it = R.pick(PARTY), k = R.int(3, 8), per = R.int(2, 5);
        return kp('m54c', { k: `${p.n}${it.fr}${k}x${per}c`, em: '🎂', sf: `${p.n} invite ${k} amis. ${Il(p)} veut donner ${per} ${it.fr} à chaque ami.`, se: `${p.n} invites ${k} friends. ${He(p)} wants to give ${per} ${it.en} to each friend.`, qf: `Combien ${EL(it.fr)}${it.fr} faut-il en tout?`, qe: `How many ${it.en} does ${he(p)} need in all?`, a: k * per, tf: `${k} amis avec ${per} chacun : ${k} × ${per} = ${k * per}.`, te: `${k} friends with ${per} each: ${k} × ${per} = ${k * per}.` });
      },
    ],
    2: [
      (R) => {
        const p = one(R), it = R.pick(PARTY), k = R.int(3, 5), per = R.int(3, 8), r = R.int(1, k - 1), N = k * per + r;
        return kp('m54d', { k: `${p.n}${it.fr}${N}_${k}d`, em: '🎂', sf: `${p.n} partage ${N} ${it.fr} également entre ${k} amis. ${Il(p)} donne le plus possible à chacun.`, se: `${p.n} shares ${N} ${it.en} equally among ${k} friends, giving each as many as possible.`, qf: `Combien ${EL(it.fr)}${it.fr} reste-t-il?`, qe: `How many ${it.en} are left over?`, a: r, tf: `${k} × ${per} = ${k * per}. Il reste ${N} ${MINUS} ${k * per} = ${r}.`, te: `${k} × ${per} = ${k * per}. What is left: ${N} ${MINUS} ${k * per} = ${r}.` });
      },
      (R) => {
        const p = one(R), it = R.pick(PARTY), per = R.int(3, 6), g = R.int(3, 7), r = R.int(1, per - 1), N = g * per + r;
        return kp('m54e', { k: `${p.n}${it.fr}${N}_${per}e`, em: '🎂', sf: `${p.n} a ${N} ${it.fr}. ${Il(p)} fait des sacs de ${per} ${it.fr}.`, se: `${p.n} has ${N} ${it.en}. ${He(p)} makes bags of ${per} ${it.en}.`, qf: 'Combien de sacs complets peut-' + il(p) + ' faire?', qe: `How many full bags can ${he(p)} make?`, a: g, tf: `${per} × ${g} = ${g * per} et ${per} × ${g + 1} = ${(g + 1) * per} est trop. Donc ${g} sacs complets.`, te: `${per} × ${g} = ${g * per} and ${per} × ${g + 1} = ${(g + 1) * per} is too many. So ${g} full bags.` });
      },
      (R) => {
        const p = one(R), k = R.pick([2, 3, 4, 6]), pieces = R.pick([2, 3, 4]) * k, parts = pieces / k;
        return kp('m54f', { k: `${p.n}${k}pz${pieces}f`, em: '🍕', sf: `À la fête de ${p.n}, il y a ${k} enfants. On coupe une pizza en ${pieces} pointes. Chaque enfant en reçoit autant.`, se: `At ${p.n}’s party, there are ${k} children. A pizza is cut into ${pieces} slices. Each child gets the same number.`, qf: 'Combien de pointes chaque enfant reçoit-il?', qe: 'How many slices does each child get?', a: parts, tf: `${pieces} ÷ ${k} = ${parts}.`, te: `${pieces} ÷ ${k} = ${parts}.` });
      },
    ],
    3: [
      (R) => {
        const p = one(R), f = R.int(3, 14), m = R.int(3, 14), t = R.pick([2, 3, 4, 5]), tot = f + m;
        if (tot % t) return kp('m54g', { k: `${p.n}${f}_${m}_x`, em: '🎉', sf: `À la fête ${dn(p.n)}, il y a ${f} filles et ${m} garçons.`, se: `At ${p.n}’s party, there are ${f} girls and ${m} boys.`, qf: 'Combien d’enfants sont à la fête?', qe: 'How many children are at the party?', a: tot, tf: `${f} + ${m} = ${tot}.`, te: `${f} + ${m} = ${tot}.` });
        return kp('m54g', { k: `${p.n}${f}_${m}_${t}g`, em: '🎉', sf: `À la fête ${dn(p.n)}, il y a ${f} filles et ${m} garçons. Les enfants s’assoient ${t} par table.`, se: `At ${p.n}’s party, there are ${f} girls and ${m} boys. The children sit ${t} to a table.`, qf: 'Combien de tables faut-il?', qe: 'How many tables are needed?', a: tot / t, tf: `${f} + ${m} = ${tot} enfants. Puis ${tot} ÷ ${t} = ${tot / t}.`, te: `${f} + ${m} = ${tot} children. Then ${tot} ÷ ${t} = ${tot / t}.` });
      },
      (R) => {
        const p = one(R), parts = R.pick([8, 10, 12, 16]), k = R.int(3, parts - 2), per = 1;
        return kp('m54h', { k: `${p.n}${parts}_${k}h`, em: '🎂', sf: `Le gâteau d’anniversaire de ${p.n} est coupé en ${parts} parts. ${k} invités mangent ${per} part chacun.`, se: `${p.n}’s birthday cake is cut into ${parts} pieces. ${k} guests each eat ${per} piece.`, qf: 'Combien de parts reste-t-il?', qe: 'How many pieces are left?', a: parts - k * per, tf: `${parts} ${MINUS} ${k} = ${parts - k}.`, te: `${parts} ${MINUS} ${k} = ${parts - k}.` });
      },
      (R) => {
        const p = one(R), pz = R.int(2, 4), pointes = R.pick([6, 8]), k = R.pick([2, 3, 4, 6]);
        const tot = pz * pointes;
        if (tot % k) return kp('m54i', { k: `${p.n}${pz}x${pointes}z`, em: '🍕', sf: `${p.n} commande ${pz} pizzas de ${pointes} pointes.`, se: `${p.n} orders ${pz} pizzas with ${pointes} slices each.`, qf: 'Combien de pointes y a-t-il en tout?', qe: 'How many slices are there in all?', a: tot, tf: `${pz} × ${pointes} = ${tot}.`, te: `${pz} × ${pointes} = ${tot}.` });
        return kp('m54i', { k: `${p.n}${pz}x${pointes}_${k}i`, em: '🍕', sf: `${p.n} commande ${pz} pizzas de ${pointes} pointes. Les pointes sont partagées également entre ${k} enfants.`, se: `${p.n} orders ${pz} pizzas with ${pointes} slices each. The slices are shared equally among ${k} children.`, qf: 'Combien de pointes chaque enfant mange-t-il?', qe: 'How many slices does each child eat?', a: tot / k, tf: `${pz} × ${pointes} = ${tot} pointes. Puis ${tot} ÷ ${k} = ${tot / k}.`, te: `${pz} × ${pointes} = ${tot} slices. Then ${tot} ÷ ${k} = ${tot / k}.` });
      },
    ],
  });

// =====================================================================================
// m55 — Horaires et durées
// =====================================================================================
const lc = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const when = (s) => (s <= 5 ? ['L’après-midi,', 'In the afternoon,'] : ['Le matin,', 'In the morning,']);
// start hour: morning (6 h → 12 h) or afternoon (1 h → 6 h), never overnight
const startFor = (R, d) => (R.chance(0.5) ? R.int(6, 12 - d) : R.int(1, 6 - d));
const ACT = [
  { fr: 'Le cours de natation', en: 'The swimming lesson', e: '🏊', il: 'il', Il: 'Il' }, { fr: 'Le spectacle de l’école', en: 'The school show', e: '🎭', il: 'il', Il: 'Il' },
  { fr: 'La pratique de hockey', en: 'The hockey practice', e: '🏒', il: 'elle', Il: 'Elle' }, { fr: 'Le camp de jour', en: 'The day camp', e: '⛺', il: 'il', Il: 'Il' },
  { fr: 'La sortie à la bibliothèque', en: 'The library trip', e: '📚', il: 'elle', Il: 'Elle' }, { fr: 'Le cours de dessin', en: 'The drawing class', e: '🎨', il: 'il', Il: 'Il' },
];
unit('m55', '🕗', T('Horaires et durées', 'Schedules and durations'),
  'Résoudre une situation-problème — durées en heures et en minutes, heure de début et de fin, horaires', {
    1: [
      (R) => {
        const a = R.pick(ACT), d = R.int(1, 4), s = startFor(R, d);
        return kp('m55a', { k: `${a.fr}${s}_${d}`, em: a.e, sf: `${when(s)[0]} ${lc(a.fr)} commence à ${s} h et se termine à ${s + d} h.`, se: `${when(s)[1]} ${lc(a.en)} starts at ${s} o’clock and ends at ${s + d} o’clock.`, qf: `Combien d’heures dure-t-${a.il}?`, qe: 'How many hours does it last?', a: d, tf: `De ${s} h à ${s + d} h : ${s + d} ${MINUS} ${s} = ${d} heures.`, te: `From ${s} to ${s + d}: ${s + d} ${MINUS} ${s} = ${d} hours.` });
      },
      (R) => {
        const a = R.pick(ACT), d = R.int(1, 4), s = startFor(R, d);
        return kp('m55b', { k: `${a.fr}${s}_${d}b`, em: a.e, sf: `${when(s)[0]} ${lc(a.fr)} commence à ${s} h. ${a.Il} dure ${d} ${pl(d, 'heure')}.`, se: `${when(s)[1]} ${lc(a.en)} starts at ${s} o’clock. It lasts ${d} ${pl(d, 'hour')}.`, qf: 'À quelle heure se termine-t-il? (Écris l’heure.)', qe: 'At what time does it end? (Write the hour.)', a: s + d, tf: `${s} + ${d} = ${s + d}. Il finit à ${s + d} h.`, te: `${s} + ${d} = ${s + d}. It ends at ${s + d} o’clock.` });
      },
      (R) => {
        const p = one(R), m = R.pick([10, 20, 30]), n = R.int(2, 4);
        return kp('m55c', { k: `${p.n}${m}x${n}`, em: '🚌', sf: `Le trajet en autobus de ${p.n} dure ${m} minutes. ${Il(p)} le fait ${n} fois cette semaine.`, se: `${p.n}’s bus ride takes ${m} minutes. ${He(p)} rides it ${n} times this week.`, qf: 'Combien de minutes dans l’autobus en tout?', qe: 'How many minutes on the bus in all?', a: m * n, tf: `${n} fois ${m} = ${m * n}.`, te: `${n} times ${m} = ${m * n}.` });
      },
    ],
    2: [
      (R) => {
        const a = R.pick(ACT), h = R.int(1, 3), m = R.pick([15, 30, 45]);
        return kp('m55d', { k: `${a.fr}${h}_${m}`, em: a.e, sf: `${a.fr} dure ${h} h ${m} minutes. (1 heure = 60 minutes.)`, se: `${a.en} lasts ${h} hour${h > 1 ? 's' : ''} ${m} minutes. (1 hour = 60 minutes.)`, qf: `Combien de minutes dure-t-${a.il} en tout?`, qe: 'How many minutes does it last in all?', a: 60 * h + m, tf: `${h} h = ${60 * h} minutes, puis ${60 * h} + ${m} = ${60 * h + m}.`, te: `${h} h = ${60 * h} minutes, then ${60 * h} + ${m} = ${60 * h + m}.` });
      },
      (R) => {
        const a = R.pick(ACT), d = R.int(2, 5), s = startFor(R, d), p = one(R);
        return kp('m55e', { k: `${a.fr}${p.n}${s}_${d}e`, em: a.e, sf: `${when(s)[0]} ${lc(a.fr)} commence à ${s} h et se termine à ${s + d} h. ${p.n} arrive à ${s + 1} h.`, se: `${when(s)[1]} ${lc(a.en)} starts at ${s} o’clock and ends at ${s + d} o’clock. ${p.n} arrives at ${s + 1} o’clock.`, qf: 'Combien d’heures dure l’activité?', qe: 'How many hours does the activity last?', a: d, tf: `Je regarde le début et la fin, pas l’arrivée de ${p.n} : ${s + d} ${MINUS} ${s} = ${d}.`, te: `I look at the start and the end, not when ${p.n} arrives: ${s + d} ${MINUS} ${s} = ${d}.` });
      },
      (R) => {
        const p = one(R), d1 = R.pick([20, 25, 30, 40]), d2 = R.pick([10, 15, 20, 30]);
        return kp('m55f', { k: `${p.n}${d1}_${d2}`, em: '⏱️', sf: `Le matin, ${p.n} met ${d1} minutes pour s’habiller et déjeuner, puis ${d2} minutes pour aller à l’école.`, se: `In the morning, ${p.n} takes ${d1} minutes to get dressed and eat breakfast, then ${d2} minutes to go to school.`, qf: 'Combien de minutes cela prend-il en tout?', qe: 'How many minutes does it take in all?', a: d1 + d2, tf: `${d1} + ${d2} = ${d1 + d2}.`, te: `${d1} + ${d2} = ${d1 + d2}.` });
      },
      (R) => {
        const p = one(R), w = R.int(2, 5), h = R.int(1, 3);
        return kp('m55g', { k: `${p.n}${w}_${h}g`, em: '🏊', sf: `${p.n} a ${w} cours de natation par semaine. Chaque cours dure ${h} ${pl(h, 'heure')}.`, se: `${p.n} has ${w} swimming lessons a week. Each lesson lasts ${h} ${pl(h, 'hour')}.`, qf: 'Combien d’heures de natation par semaine?', qe: 'How many hours of swimming a week?', a: w * h, tf: `${w} × ${h} = ${w * h}.`, te: `${w} × ${h} = ${w * h}.` });
      },
    ],
    3: [
      (R) => {
        const a = R.pick(ACT), h = R.int(1, 2), m = R.pick([15, 30, 45]), x = R.pick([10, 15, 20]);
        return kp('m55h', { k: `${a.fr}${h}_${m}_${x}h`, em: a.e, sf: `${a.fr} dure ${h} h ${m} minutes. Il y a aussi une pause de ${x} minutes. (1 heure = 60 minutes.)`, se: `${a.en} lasts ${h} h ${m} minutes. There is also a ${x}-minute break. (1 hour = 60 minutes.)`, qf: 'Combien de minutes cela fait-il en tout?', qe: 'How many minutes is that in all?', a: 60 * h + m + x, tf: `${h} h = ${60 * h} min. Puis ${60 * h} + ${m} + ${x} = ${60 * h + m + x}.`, te: `${h} h = ${60 * h} min. Then ${60 * h} + ${m} + ${x} = ${60 * h + m + x}.` });
      },
      (R) => {
        const a = R.pick(ACT), d = R.int(2, 5), s = startFor(R, d);
        return kp('m55i', { k: `${a.fr}${s}_${d}i`, em: a.e, sf: `${when(s)[0]} ${lc(a.fr)} commence à ${s} h 30 et se termine à ${s + d} h 30.`, se: `${when(s)[1]} ${lc(a.en)} starts at ${s}:30 and ends at ${s + d}:30.`, qf: `Combien d’heures dure-t-${a.il}?`, qe: 'How many hours does it last?', a: d, tf: `Les demi-heures sont pareilles : ${s + d} ${MINUS} ${s} = ${d} heures.`, te: `Both are half past: ${s + d} ${MINUS} ${s} = ${d} hours.` });
      },
      (R) => {
        const p = one(R), j = R.int(2, 5), h = R.pick([1, 2]), m = R.pick([0, 30]);
        const tot = j * (60 * h + m);
        return kp('m55j', { k: `${p.n}${j}_${h}_${m}j`, em: '🏒', sf: `${p.n} s’entraîne ${j} jours par semaine. Chaque jour, l’entraînement dure ${h} h${m ? ' 30' : ''}. (1 heure = 60 minutes.)`, se: `${p.n} trains ${j} days a week. Each day, training lasts ${h} h${m ? ' 30 min' : ''}. (1 hour = 60 minutes.)`, qf: 'Combien de minutes d’entraînement par semaine?', qe: 'How many minutes of training a week?', a: tot, tf: `Un jour : ${60 * h + m} min. Puis ${j} × ${60 * h + m} = ${tot}.`, te: `One day: ${60 * h + m} min. Then ${j} × ${60 * h + m} = ${tot}.` });
      },
      (R) => {
        const p = one(R), s = R.int(7, 8), d1 = R.pick([30, 45]), d2 = R.pick([15, 20, 30]);
        return kp('m55k', { k: `${p.n}${s}_${d1}_${d2}k`, em: '⏰', sf: `${p.n} se lève à ${s} h. ${Il(p)} prend ${d1} minutes pour se préparer, puis ${d2} minutes pour marcher jusqu’à l’école.`, se: `${p.n} gets up at ${s} o’clock. ${He(p)} takes ${d1} minutes to get ready, then ${d2} minutes to walk to school.`, qf: 'Combien de minutes s’écoulent entre son lever et son arrivée à l’école?', qe: 'How many minutes pass between getting up and arriving at school?', a: d1 + d2, tf: `${d1} + ${d2} = ${d1 + d2} minutes. (L’heure du lever ne sert pas.)`, te: `${d1} + ${d2} = ${d1 + d2} minutes. (The wake-up time is not needed.)` });
      },
    ],
  });

// =====================================================================================
// m56 — Au jardin : les rangées
// =====================================================================================
const GARD = [
  { fr: 'carottes', en: 'carrots', e: '🥕' }, { fr: 'radis', en: 'radishes', e: '🌱' },
  { fr: 'laitues', en: 'lettuces', e: '🥬' }, { fr: 'plants de tomates', en: 'tomato plants', e: '🍅' },
  { fr: 'fleurs', en: 'flowers', e: '🌻' }, { fr: 'plants de fraises', en: 'strawberry plants', e: '🍓' },
  { fr: 'betteraves', en: 'beets', e: '🌱' }, { fr: 'oignons', en: 'onions', e: '🧅' },
];
unit('m56', '🥕', T('Au jardin : les rangées', 'In the garden: rows'),
  'Résoudre une situation-problème — rangées et colonnes (tableaux), multiplication, addition répétée', {
    1: [
      (R) => {
        const p = one(R), v = R.pick(GARD), r = R.int(2, 5), c = R.pick([2, 3, 4, 5]);
        return kp('m56a', { k: `${p.n}${v.fr}${r}x${c}`, em: v.e, sf: `Dans son jardin, ${p.n} plante ${r} rangées de ${c} ${v.fr}.`, se: `In ${hisE(p)} garden, ${p.n} plants ${r} rows of ${c} ${v.en}.`, qf: `Combien ${EL(v.fr)}${v.fr} y a-t-il en tout?`, qe: `How many ${v.en} are there in all?`, a: r * c, tf: `${r} rangées de ${c} : ${r} × ${c} = ${r * c}.`, te: `${r} rows of ${c}: ${r} × ${c} = ${r * c}.` });
      },
      (R) => {
        const p = one(R), v = R.pick(GARD), r = R.int(2, 6), c = R.pick([2, 5, 10]);
        return kp('m56b', { k: `${p.n}${v.fr}${r}x${c}b`, em: v.e, sf: `${p.n} compte ${c} ${v.fr} dans chaque rangée du jardin. Il y a ${r} rangées.`, se: `${p.n} counts ${c} ${v.en} in each row of the garden. There are ${r} rows.`, qf: `Combien ${EL(v.fr)}${v.fr} y a-t-il en tout?`, qe: `How many ${v.en} are there in all?`, a: r * c, tf: `${r} fois ${c} = ${r * c}.`, te: `${r} times ${c} = ${r * c}.` });
      },
      (R) => {
        const p = one(R), v = R.pick(GARD), r = R.int(2, 5), c = R.int(2, 5), tot = r * c;
        return kp('m56c', { k: `${p.n}${v.fr}${r}x${c}c`, em: v.e, sf: `${p.n} a ${tot} ${v.fr} à planter en ${r} rangées égales.`, se: `${p.n} has ${tot} ${v.en} to plant in ${r} equal rows.`, qf: `Combien ${EL(v.fr)}${v.fr} y a-t-il dans chaque rangée?`, qe: `How many ${v.en} are in each row?`, a: c, tf: `${tot} ÷ ${r} = ${c}, car ${r} × ${c} = ${tot}.`, te: `${tot} ÷ ${r} = ${c}, because ${r} × ${c} = ${tot}.` });
      },
    ],
    2: [
      (R) => {
        const p = one(R), v = R.pick(GARD), r = R.int(3, 9), c = R.int(3, 9);
        return kp('m56d', { k: `${p.n}${v.fr}${r}x${c}d`, em: v.e, sf: `Le jardin ${dn(p.n)} a ${r} rangées de ${c} ${v.fr}.`, se: `${p.n}’s garden has ${r} rows of ${c} ${v.en}.`, qf: `Combien ${EL(v.fr)}${v.fr} y a-t-il en tout?`, qe: `How many ${v.en} are there in all?`, a: r * c, tf: `${r} × ${c} = ${r * c}.`, te: `${r} × ${c} = ${r * c}.` });
      },
      (R) => {
        const p = one(R), v = R.pick(GARD), r = R.int(3, 7), c = R.int(3, 8), x = R.int(2, r * c - 1);
        return kp('m56e', { k: `${p.n}${v.fr}${r}x${c}-${x}e`, em: v.e, sf: `${p.n} plante ${r} rangées de ${c} ${v.fr}. Les écureuils en mangent ${x}.`, se: `${p.n} plants ${r} rows of ${c} ${v.en}. Squirrels eat ${x} of them.`, qf: `Combien ${EL(v.fr)}${v.fr} reste-t-il?`, qe: `How many ${v.en} are left?`, a: r * c - x, tf: `${r} × ${c} = ${r * c}, puis ${r * c} ${MINUS} ${x} = ${r * c - x}.`, te: `${r} × ${c} = ${r * c}, then ${r * c} ${MINUS} ${x} = ${r * c - x}.` });
      },
      (R) => {
        const p = one(R), [v, w] = R.sample(GARD, 2), r1 = R.int(2, 5), r2 = R.int(2, 5), c = R.int(3, 8);
        return kp('m56f', { k: `${p.n}${v.fr}${w.fr}${r1}_${r2}x${c}f`, em: v.e, sf: `${p.n} plante ${r1} rangées de ${v.fr} et ${r2} rangées de ${w.fr}. Chaque rangée a ${c} plants.`, se: `${p.n} plants ${r1} rows of ${v.en} and ${r2} rows of ${w.en}. Each row has ${c} plants.`, qf: 'Combien de plants y a-t-il en tout?', qe: 'How many plants are there in all?', a: (r1 + r2) * c, tf: `${r1} + ${r2} = ${r1 + r2} rangées. Puis ${r1 + r2} × ${c} = ${(r1 + r2) * c}.`, te: `${r1} + ${r2} = ${r1 + r2} rows. Then ${r1 + r2} × ${c} = ${(r1 + r2) * c}.` });
      },
    ],
    3: [
      (R) => {
        const p = one(R), v = R.pick(GARD), r = R.int(4, 9), c = R.int(4, 9), tot = r * c, pr = R.int(2, 4);
        return kp('m56g', { k: `${p.n}${v.fr}${r}x${c}g${pr}`, em: v.e, sf: `Dans le jardin ${dn(p.n)}, il y a ${r} rangées de ${c} ${v.fr}. ${p.n} en cueille ${pr} par rangée.`, se: `In ${p.n}’s garden, there are ${r} rows of ${c} ${v.en}. ${p.n} picks ${pr} from each row.`, qf: `Combien ${EL(v.fr)}${v.fr} reste-t-il dans le jardin?`, qe: `How many ${v.en} are left in the garden?`, a: tot - r * pr, tf: `Au début : ${r} × ${c} = ${tot}. Cueillies : ${r} × ${pr} = ${r * pr}. Reste : ${tot} ${MINUS} ${r * pr} = ${tot - r * pr}.`, te: `At first: ${r} × ${c} = ${tot}. Picked: ${r} × ${pr} = ${r * pr}. Left: ${tot} ${MINUS} ${r * pr} = ${tot - r * pr}.` });
      },
      (R) => {
        const p = one(R), v = R.pick(GARD), r = R.int(3, 8), c = R.int(3, 9), n = R.int(2, 4);
        return kp('m56h', { k: `${p.n}${v.fr}${r}x${c}x${n}h`, em: v.e, sf: `${p.n} a ${n} jardins. Chaque jardin a ${r} rangées de ${c} ${v.fr}.`, se: `${p.n} has ${n} gardens. Each garden has ${r} rows of ${c} ${v.en}.`, qf: `Combien ${EL(v.fr)}${v.fr} y a-t-il dans les ${n} jardins?`, qe: `How many ${v.en} are there in the ${n} gardens?`, a: n * r * c, tf: `Un jardin : ${r} × ${c} = ${r * c}. Puis ${n} × ${r * c} = ${n * r * c}.`, te: `One garden: ${r} × ${c} = ${r * c}. Then ${n} × ${r * c} = ${n * r * c}.` });
      },
      (R) => {
        const p = one(R), v = R.pick(GARD), r = R.int(4, 8), c = R.int(4, 9), tot = r * c;
        return kp('m56i', { k: `${p.n}${v.fr}${r}x${c}i`, em: v.e, sf: `${p.n} a ${tot} ${v.fr}. ${Il(p)} veut les planter en rangées de ${c}.`, se: `${p.n} has ${tot} ${v.en}. ${He(p)} wants to plant them in rows of ${c}.`, qf: 'Combien de rangées faut-il?', qe: 'How many rows are needed?', a: r, tf: `${tot} ÷ ${c} = ${r}, car ${r} × ${c} = ${tot}.`, te: `${tot} ÷ ${c} = ${r}, because ${r} × ${c} = ${tot}.` });
      },
    ],
  });

// =====================================================================================
// m57 — À la bibliothèque : il manque combien?
// =====================================================================================
unit('m57', '📚', T('À la bibliothèque : il manque combien?', 'At the library: how many are missing?'),
  'Résoudre une situation-problème — ce qui manque (addition à trous), objectif, comparer, ajouter et retirer', {
    1: [
      (R) => {
        const p = one(R), N = R.int(8, 20), a = R.int(2, N - 2);
        return kp('m57a', { k: `${p.n}${N}_${a}`, em: '📚', sf: `${p.n} veut lire ${N} livres pendant l’été. ${Il(p)} en a déjà lu ${a}.`, se: `${p.n} wants to read ${N} books this summer. ${He(p)} has already read ${a}.`, qf: 'Combien de livres lui reste-t-il à lire?', qe: 'How many books does ' + he(p) + ' still have to read?', a: N - a, tf: `${N} ${MINUS} ${a} = ${N - a}. Ou ${a} + ? = ${N}.`, te: `${N} ${MINUS} ${a} = ${N - a}. Or ${a} + ? = ${N}.` });
      },
      (R) => {
        const p = one(R), a = R.int(3, 12), b = R.int(2, 12);
        return kp('m57b', { k: `${p.n}${a}_${b}b`, em: '📖', sf: `${p.n} emprunte ${a} livres à la bibliothèque. ${Il(p)} en avait déjà ${b} à la maison.`, se: `${p.n} borrows ${a} books from the library. ${He(p)} already had ${b} at home.`, qf: `Combien de livres a-t-${il(p)} maintenant?`, qe: `How many books does ${he(p)} have now?`, a: a + b, tf: `${a} + ${b} = ${a + b}.`, te: `${a} + ${b} = ${a + b}.` });
      },
      (R) => {
        const p = one(R), a = R.int(6, 18), b = R.int(2, a - 1);
        return kp('m57c', { k: `${p.n}${a}_${b}c`, em: '📚', sf: `${p.n} a emprunté ${a} livres. ${Il(p)} en rapporte ${b} à la bibliothèque.`, se: `${p.n} borrowed ${a} books. ${He(p)} brings ${b} back to the library.`, qf: `Combien de livres lui reste-t-il à la maison?`, qe: `How many books does ${he(p)} still have at home?`, a: a - b, tf: `${a} ${MINUS} ${b} = ${a - b}.`, te: `${a} ${MINUS} ${b} = ${a - b}.` });
      },
    ],
    2: [
      (R) => {
        const p = one(R), a = R.int(8, 30), b = R.int(8, 30), N = a + b + R.int(5, 40);
        return kp('m57d', { k: `${p.n}${N}_${a}_${b}`, em: '📚', sf: `${p.n} veut lire ${N} pages de son livre. Le matin, ${il(p)} lit ${a} pages. L’après-midi, ${il(p)} en lit ${b}.`, se: `${p.n} wants to read ${N} pages of ${hisE(p)} book. In the morning, ${he(p)} reads ${a} pages. In the afternoon, ${he(p)} reads ${b}.`, qf: 'Combien de pages lui reste-t-il à lire?', qe: 'How many pages does ' + he(p) + ' still have to read?', a: N - a - b, tf: `${a} + ${b} = ${a + b} pages lues. Puis ${N} ${MINUS} ${a + b} = ${N - a - b}.`, te: `${a} + ${b} = ${a + b} pages read. Then ${N} ${MINUS} ${a + b} = ${N - a - b}.` });
      },
      (R) => {
        const p = one(R), N = R.int(30, 90), a = R.int(10, N - 5);
        return kp('m57e', { k: `${p.n}${N}_${a}e`, em: '🏫', sf: `La classe ${dn(p.n)} veut ranger ${N} livres sur les étagères. Il y en a déjà ${a} de rangés.`, se: `${p.n}’s class wants to put ${N} books on the shelves. ${a} are already put away.`, qf: 'Combien de livres manque-t-il à ranger?', qe: 'How many books are still to be put away?', a: N - a, tf: `${N} ${MINUS} ${a} = ${N - a}.`, te: `${N} ${MINUS} ${a} = ${N - a}.` });
      },
      (R) => {
        const [p, q] = two(R), a = R.int(8, 40), b0 = R.int(8, 40), b = b0 === a ? b0 + 3 : b0;
        const w = a > b ? p : q, o = a > b ? q : p, hi = Math.max(a, b), lo = Math.min(a, b);
        return kp('m57f', { k: `${p.n}${q.n}${a}_${b}f`, em: '🏆', sf: `${p.n} a lu ${a} livres cette année. ${q.n} en a lu ${b}.`, se: `${p.n} has read ${a} books this year. ${q.n} has read ${b}.`, qf: `Combien de livres de plus ${w.n} a-t-${il(w)} lus ${qn(o.n)}?`, qe: `How many more books has ${w.n} read than ${o.n}?`, a: hi - lo, tf: `${hi} ${MINUS} ${lo} = ${hi - lo}.`, te: `${hi} ${MINUS} ${lo} = ${hi - lo}.` });
      },
    ],
    3: [
      (R) => {
        const p = one(R), a = R.int(40, 150), b = R.int(40, 150), N = a + b + R.int(20, 150);
        return kp('m57g', { k: `${p.n}${N}_${a}_${b}g`, em: '📚', sf: `${p.n} veut lire ${N} pages avant la fin du mois. ${Il(p)} en a lu ${a} la première semaine et ${b} la deuxième semaine.`, se: `${p.n} wants to read ${N} pages before the end of the month. ${He(p)} read ${a} the first week and ${b} the second week.`, qf: 'Combien de pages lui reste-t-il à lire?', qe: 'How many pages does ' + he(p) + ' still have to read?', a: N - a - b, tf: `${a} + ${b} = ${a + b}. Puis ${N} ${MINUS} ${a + b} = ${N - a - b}.`, te: `${a} + ${b} = ${a + b}. Then ${N} ${MINUS} ${a + b} = ${N - a - b}.` });
      },
      (R) => {
        const p = one(R), a = R.int(30, 90), b = R.int(10, 25), c = R.int(5, 20), x = R.int(2, 8);
        return kp('m57h', { k: `${p.n}${a}_${b}_${c}_${x}h`, em: '🏫', sf: `Il y a ${a} livres dans la bibliothèque de classe. ${p.n} en rapporte ${b} et ${c} élèves en empruntent un chacun. Il y a ${x} tables dans la classe.`, se: `There are ${a} books in the class library. ${p.n} brings back ${b} and ${c} students borrow one each. There are ${x} tables in the class.`, qf: 'Combien de livres y a-t-il maintenant dans la bibliothèque de classe?', qe: 'How many books are in the class library now?', a: a + b - c, tf: `${a} + ${b} = ${a + b}, puis ${a + b} ${MINUS} ${c} = ${a + b - c}. Le nombre de tables ne sert pas.`, te: `${a} + ${b} = ${a + b}, then ${a + b} ${MINUS} ${c} = ${a + b - c}. The number of tables is not needed.` });
      },
      (R) => {
        const [p, q] = two(R), a = R.int(100, 400), b = R.int(100, 400);
        return kp('m57i', { k: `${p.n}${q.n}${a}_${b}i`, em: '📚', sf: `${p.n} a lu ${a} pages et ${q.n} a lu ${b} pages.`, se: `${p.n} read ${a} pages and ${q.n} read ${b} pages.`, qf: 'Combien de pages ont-ils lues ensemble?', qe: 'How many pages did they read together?', a: a + b, tf: `${a} + ${b} = ${a + b}.`, te: `${a} + ${b} = ${a + b}.` });
      },
    ],
  });

// =====================================================================================
// m58 — Mon argent de poche
// =====================================================================================
const TOYS = [
  { fr: 'un jeu de société', en: 'a board game' }, { fr: 'un ballon de soccer', en: 'a soccer ball' },
  { fr: 'une trousse de peinture', en: 'a paint set' }, { fr: 'un casse-tête', en: 'a puzzle' },
  { fr: 'un livre de dinosaures', en: 'a dinosaur book' }, { fr: 'une corde à danser', en: 'a skipping rope' },
];
unit('m58', '🐷', T('Mon argent de poche', 'My allowance'),
  'Résoudre une situation-problème — économiser, argent canadien, objectif d’épargne, semaines', {
    1: [
      (R) => {
        const p = one(R), a = R.pick([2, 3, 4, 5, 10]), w = R.int(2, 5);
        return kp('m58a', { k: `${p.n}${a}x${w}`, em: '🐷', sf: `${p.n} met ${a} $ dans sa tirelire chaque semaine.`, se: `${p.n} puts $${a} in ${hisE(p)} piggy bank every week.`, qf: `Combien d’argent aura-t-${il(p)} après ${w} semaines?`, qe: `How much money will ${he(p)} have after ${w} weeks?`, a: a * w, tf: `${w} semaines de ${a} $ : ${w} × ${a} = ${a * w}.`, te: `${w} weeks of $${a}: ${w} × ${a} = ${a * w}.` });
      },
      (R) => {
        const p = one(R), t = R.pick(TOYS), N = R.int(10, 40), a = R.int(3, N - 2);
        return kp('m58b', { k: `${p.n}${t.fr}${N}_${a}`, em: '🎁', sf: `${cap(t.fr)} coûte ${N} $. ${p.n} a ${a} $ dans sa tirelire.`, se: `${cap(t.en)} costs $${N}. ${p.n} has $${a} in ${hisE(p)} piggy bank.`, qf: `Combien d’argent manque-t-il à ${p.n}?`, qe: `How much more money does ${p.n} need?`, a: N - a, tf: `${N} ${MINUS} ${a} = ${N - a}.`, te: `${N} ${MINUS} ${a} = ${N - a}.` });
      },
      (R) => {
        const p = one(R), a = R.int(10, 50), b = R.int(5, 40);
        return kp('m58c', { k: `${p.n}${a}_${b}c`, em: '🐷', sf: `${p.n} a ${a} $ dans sa tirelire. Pour son anniversaire, ${il(p)} reçoit ${b} $.`, se: `${p.n} has $${a} in ${hisE(p)} piggy bank. For ${hisE(p)} birthday, ${he(p)} gets $${b}.`, qf: `Combien d’argent a-t-${il(p)} maintenant?`, qe: `How much money does ${he(p)} have now?`, a: a + b, tf: `${a} + ${b} = ${a + b}.`, te: `${a} + ${b} = ${a + b}.` });
      },
    ],
    2: [
      (R) => {
        const p = one(R), t = R.pick(TOYS), a = R.pick([2, 3, 4, 5]), w = R.int(4, 9), N = a * w;
        return kp('m58d', { k: `${p.n}${t.fr}${a}x${w}d`, em: '🎁', sf: `${cap(t.fr)} coûte ${N} $. ${p.n} met ${a} $ de côté chaque semaine.`, se: `${cap(t.en)} costs $${N}. ${p.n} saves $${a} each week.`, qf: `Combien de semaines ${p.n} doit-${il(p)} économiser pour l’acheter?`, qe: `How many weeks must ${p.n} save to buy it?`, a: w, tf: `${N} ÷ ${a} = ${w}, car ${w} × ${a} = ${N}.`, te: `${N} ÷ ${a} = ${w}, because ${w} × ${a} = ${N}.` });
      },
      (R) => {
        const p = one(R), a = R.pick([3, 4, 5, 10]), w = R.int(3, 8), d = R.int(2, a * w - 1);
        return kp('m58e', { k: `${p.n}${a}x${w}-${d}e`, em: '🐷', sf: `${p.n} met ${a} $ par semaine dans sa tirelire pendant ${w} semaines. Puis ${il(p)} dépense ${d} $.`, se: `${p.n} puts $${a} a week in ${hisE(p)} piggy bank for ${w} weeks. Then ${he(p)} spends $${d}.`, qf: `Combien d’argent lui reste-t-il?`, qe: `How much money does ${he(p)} have left?`, a: a * w - d, tf: `${w} × ${a} = ${a * w}, puis ${a * w} ${MINUS} ${d} = ${a * w - d}.`, te: `${w} × ${a} = ${a * w}, then ${a * w} ${MINUS} ${d} = ${a * w - d}.` });
      },
      (R) => {
        const [p, q] = two(R), a = R.int(15, 60), b = R.int(15, 60);
        if (a === b) return kp('m58f', { k: `${p.n}${a}=f`, em: '🐷', sf: `${p.n} a ${a} $. ${q.n} a ${a} $ aussi.`, se: `${p.n} has $${a}. ${q.n} has $${a} too.`, qf: 'Combien d’argent ont-ils ensemble?', qe: 'How much money do they have together?', a: 2 * a, tf: `${a} + ${a} = ${2 * a}.`, te: `${a} + ${a} = ${2 * a}.` });
        return kp('m58f', { k: `${p.n}${q.n}${a}_${b}f`, em: '🐷', sf: `${p.n} a ${a} $ dans sa tirelire. ${q.n} a ${b} $.`, se: `${p.n} has $${a} in ${hisE(p)} piggy bank. ${q.n} has $${b}.`, qf: `Combien d’argent ont-ils ensemble?`, qe: 'How much money do they have together?', a: a + b, tf: `${a} + ${b} = ${a + b}.`, te: `${a} + ${b} = ${a + b}.` });
      },
    ],
    3: [
      (R) => {
        const p = one(R), t = R.pick(TOYS), a = R.pick([3, 4, 5, 10]), w = R.int(3, 8), s = R.int(5, 25), N = a * w + s + R.int(5, 30);
        return kp('m58g', { k: `${p.n}${t.fr}${N}_${a}x${w}_${s}g`, em: '🎁', sf: `${cap(t.fr)} coûte ${N} $. ${p.n} a déjà ${s} $ et ${il(p)} ajoute ${a} $ par semaine pendant ${w} semaines.`, se: `${cap(t.en)} costs $${N}. ${p.n} already has $${s} and adds $${a} a week for ${w} weeks.`, qf: `Combien d’argent manque-t-il à ${p.n} après ${w} semaines?`, qe: `How much money does ${p.n} still need after ${w} weeks?`, a: N - s - a * w, tf: `${w} × ${a} = ${a * w}. Avec le début : ${s} + ${a * w} = ${s + a * w}. Puis ${N} ${MINUS} ${s + a * w} = ${N - s - a * w}.`, te: `${w} × ${a} = ${a * w}. With the start: ${s} + ${a * w} = ${s + a * w}. Then ${N} ${MINUS} ${s + a * w} = ${N - s - a * w}.` });
      },
      (R) => {
        const p = one(R), a = R.int(20, 100), b = R.int(20, 100), c = R.int(10, Math.min(a + b - 1, 120));
        return kp('m58h', { k: `${p.n}${a}_${b}_${c}h`, em: '🐷', sf: `${p.n} a ${a} $ dans sa tirelire. ${Il(p)} reçoit ${b} $ de ses grands-parents, puis dépense ${c} $ au magasin.`, se: `${p.n} has $${a} in ${hisE(p)} piggy bank. ${He(p)} gets $${b} from ${hisE(p)} grandparents, then spends $${c} at the store.`, qf: 'Combien d’argent lui reste-t-il?', qe: `How much money does ${he(p)} have left?`, a: a + b - c, tf: `${a} + ${b} = ${a + b}, puis ${a + b} ${MINUS} ${c} = ${a + b - c}.`, te: `${a} + ${b} = ${a + b}, then ${a + b} ${MINUS} ${c} = ${a + b - c}.` });
      },
      (R) => {
        const p = one(R), a = R.pick([2, 5, 10]), w = R.int(5, 12), N = a * w, f = R.int(2, 6);
        return kp('m58i', { k: `${p.n}${a}x${w}_${f}i`, em: '🐷', sf: `${p.n} met ${a} $ de côté chaque semaine. Après ${w} semaines, ${il(p)} donne ${f} $ à un organisme qui aide les animaux.`, se: `${p.n} saves $${a} each week. After ${w} weeks, ${he(p)} gives $${f} to an animal charity.`, qf: 'Combien d’argent lui reste-t-il?', qe: `How much money does ${he(p)} have left?`, a: N - f, tf: `${w} × ${a} = ${N}, puis ${N} ${MINUS} ${f} = ${N - f}.`, te: `${w} × ${a} = ${N}, then ${N} ${MINUS} ${f} = ${N - f}.` });
      },
    ],
  });

// =====================================================================================
// m59 — En cuisine : doubler la recette
// =====================================================================================
const IG = {
  farine: { fr: 'tasses de farine', en: 'cups of flour' }, oeufs: { fr: 'œufs', en: 'eggs' }, lait: { fr: 'tasses de lait', en: 'cups of milk' },
  bananes: { fr: 'bananes', en: 'bananas' }, sirop: { fr: 'cuillères de sirop d’érable', en: 'spoons of maple syrup' },
  sucre: { fr: 'tasses de sucre', en: 'cups of sugar' }, pommes: { fr: 'pommes', en: 'apples' }, carottes: { fr: 'carottes', en: 'carrots' },
  patates: { fr: 'pommes de terre', en: 'potatoes' }, oignons: { fr: 'oignons', en: 'onions' }, bouillon: { fr: 'tasses de bouillon', en: 'cups of broth' },
  pepites: { fr: 'poignées de pépites de chocolat', en: 'handfuls of chocolate chips' },
};
const DISH = [
  { fr: 'la recette de crêpes', en: 'the pancake recipe', e: '🥞', ing: [IG.farine, IG.oeufs, IG.lait, IG.sirop] }, { fr: 'la recette de muffins', en: 'the muffin recipe', e: '🧁', ing: [IG.farine, IG.oeufs, IG.bananes, IG.sucre, IG.lait] },
  { fr: 'la recette de biscuits', en: 'the cookie recipe', e: '🍪', ing: [IG.farine, IG.sucre, IG.oeufs, IG.pepites] }, { fr: 'la recette de tarte', en: 'the pie recipe', e: '🥧', ing: [IG.pommes, IG.sucre, IG.farine, IG.sirop] },
  { fr: 'la recette de soupe', en: 'the soup recipe', e: '🍲', ing: [IG.carottes, IG.patates, IG.oignons, IG.bouillon] },
];
unit('m59', '🥞', T('En cuisine : doubler la recette', 'In the kitchen: doubling the recipe'),
  'Résoudre une situation-problème — double, moitié, triple, groupes égaux, recettes', {
    1: [
      (R) => {
        const p = one(R), d = R.pick(DISH), i = R.pick(d.ing), a = R.int(2, 9);
        return kp('m59a', { k: `${p.n}${d.fr}${i.fr}${a}`, em: d.e, sf: `Pour ${d.fr}, il faut ${a} ${i.fr}. ${p.n} veut faire le double de la recette.`, se: `For ${d.en}, you need ${a} ${i.en}. ${p.n} wants to make a double recipe.`, qf: `Combien ${EL(i.fr)}${i.fr} lui faut-il?`, qe: `How many ${i.en} does ${he(p)} need?`, a: 2 * a, tf: `Le double : ${a} + ${a} = ${2 * a}.`, te: `Double: ${a} + ${a} = ${2 * a}.` });
      },
      (R) => {
        const p = one(R), d = R.pick(DISH), i = R.pick(d.ing), h = R.int(1, 8), a = 2 * h;
        return kp('m59b', { k: `${p.n}${d.fr}${i.fr}${a}b`, em: d.e, sf: `Pour ${d.fr}, il faut ${a} ${i.fr}. ${p.n} veut faire seulement la moitié de la recette.`, se: `For ${d.en}, you need ${a} ${i.en}. ${p.n} wants to make only half the recipe.`, qf: `Combien ${EL(i.fr)}${i.fr} lui faut-il?`, qe: `How many ${i.en} does ${he(p)} need?`, a: h, tf: `La moitié de ${a} : ${a} ÷ 2 = ${h}.`, te: `Half of ${a}: ${a} ÷ 2 = ${h}.` });
      },
      (R) => {
        const p = one(R), d = R.pick(DISH), i = R.pick(d.ing), a = R.int(2, 5), n = R.int(2, 4);
        return kp('m59c', { k: `${p.n}${d.fr}${i.fr}${a}x${n}c`, em: d.e, sf: `${cap(d.fr)} demande ${a} ${i.fr}. ${p.n} fait la recette ${n} fois.`, se: `${cap(d.en)} calls for ${a} ${i.en}. ${p.n} makes the recipe ${n} times.`, qf: `Combien ${EL(i.fr)}${i.fr} lui faut-il en tout?`, qe: `How many ${i.en} does ${he(p)} need in all?`, a: a * n, tf: `${n} fois ${a} = ${a * n}.`, te: `${n} times ${a} = ${a * n}.` });
      },
    ],
    2: [
      (R) => {
        const p = one(R), d = R.pick(DISH), [i, j] = R.sample(d.ing, 2), a = R.int(2, 9), b = R.int(2, 9);
        return kp('m59d', { k: `${p.n}${d.fr}${i.fr}${j.fr}${a}_${b}d`, em: d.e, sf: `Pour ${d.fr}, il faut ${a} ${i.fr} et ${b} ${j.fr}. ${p.n} fait la recette doublée.`, se: `For ${d.en}, you need ${a} ${i.en} and ${b} ${j.en}. ${p.n} makes a double recipe.`, qf: `Combien ${EL(j.fr)}${j.fr} lui faut-il?`, qe: `How many ${j.en} does ${he(p)} need?`, a: 2 * b, tf: `Je double le nombre de la recette : ${b} + ${b} = ${2 * b}.`, te: `I double the recipe number: ${b} + ${b} = ${2 * b}.` });
      },
      (R) => {
        const p = one(R), d = R.pick(DISH), i = R.pick(d.ing), a = R.int(2, 5), n = R.int(3, 5), ex = R.int(1, 4);
        return kp('m59e', { k: `${p.n}${d.fr}${i.fr}${a}x${n}+${ex}e`, em: d.e, sf: `${cap(d.fr)} demande ${a} ${i.fr}. ${p.n} fait la recette ${n} fois et en ajoute ${ex} de plus.`, se: `${cap(d.en)} calls for ${a} ${i.en}. ${p.n} makes the recipe ${n} times and adds ${ex} more.`, qf: `Combien ${EL(i.fr)}${i.fr} utilise-t-${il(p)} en tout?`, qe: `How many ${i.en} does ${he(p)} use in all?`, a: a * n + ex, tf: `${n} × ${a} = ${a * n}, puis ${a * n} + ${ex} = ${a * n + ex}.`, te: `${n} × ${a} = ${a * n}, then ${a * n} + ${ex} = ${a * n + ex}.` });
      },
      (R) => {
        const p = one(R), d = R.pick(DISH), i = R.pick(d.ing), per = R.int(2, 6), a = R.int(2, 6), tot = per * a;
        return kp('m59f', { k: `${p.n}${d.fr}${i.fr}${per}x${a}f`, em: d.e, sf: `Avec ${per} ${i.fr}, on fait une recette. ${p.n} veut faire ${a} recettes.`, se: `With ${per} ${i.en}, you make one recipe. ${p.n} wants to make ${a} recipes.`, qf: `Combien ${EL(i.fr)}${i.fr} lui faut-il?`, qe: `How many ${i.en} does ${he(p)} need?`, a: tot, tf: `${a} × ${per} = ${tot}.`, te: `${a} × ${per} = ${tot}.` });
      },
    ],
    3: [
      (R) => {
        const p = one(R), d = R.pick(DISH), [i, j] = R.sample(d.ing, 2), a = R.int(2, 9), b = R.int(2, 9);
        return kp('m59g', { k: `${p.n}${d.fr}${i.fr}${j.fr}${a}_${b}g`, em: d.e, sf: `${cap(d.fr)} demande ${a} ${i.fr} et ${b} ${j.fr}. ${p.n} fait la recette doublée.`, se: `${cap(d.en)} calls for ${a} ${i.en} and ${b} ${j.en}. ${p.n} makes a double recipe.`, qf: `Combien ${EL(i.fr)}${i.fr} et ${EL(j.fr)}${j.fr} faut-il en tout?`, qe: `How many ${i.en} and ${j.en} are needed in all?`, a: 2 * (a + b), tf: `${a} + ${b} = ${a + b} dans une recette. Doublé : ${2 * (a + b)}.`, te: `${a} + ${b} = ${a + b} in one recipe. Doubled: ${2 * (a + b)}.` });
      },
      (R) => {
        const p = one(R), d = R.pick(DISH), i = R.pick(d.ing), per = R.int(2, 6), n = R.int(3, 5), have = R.int(1, per * n - 1);
        return kp('m59h', { k: `${p.n}${d.fr}${i.fr}${per}x${n}-${have}h`, em: d.e, sf: `${cap(d.fr)} demande ${per} ${i.fr}. ${p.n} veut la faire ${n} fois. ${Il(p)} a déjà ${have} ${i.fr}.`, se: `${cap(d.en)} calls for ${per} ${i.en}. ${p.n} wants to make it ${n} times. ${He(p)} already has ${have} ${i.en}.`, qf: `Combien ${EL(i.fr)}${i.fr} lui manque-t-il?`, qe: `How many ${i.en} is ${he(p)} missing?`, a: per * n - have, tf: `${n} × ${per} = ${per * n}. Puis ${per * n} ${MINUS} ${have} = ${per * n - have}.`, te: `${n} × ${per} = ${per * n}. Then ${per * n} ${MINUS} ${have} = ${per * n - have}.` });
      },
      (R) => {
        const p = one(R), d = R.pick(DISH), i = R.pick(d.ing), h = R.int(2, 6), a = 4 * h;
        return kp('m59i', { k: `${p.n}${d.fr}${i.fr}${a}i`, em: d.e, sf: `Pour ${d.fr}, il faut ${a} ${i.fr}. ${p.n} fait la moitié de la recette, puis ${il(p)} double le résultat.`, se: `For ${d.en}, you need ${a} ${i.en}. ${p.n} makes half the recipe, then doubles that.`, qf: `Combien ${EL(i.fr)}${i.fr} lui faut-il à la fin?`, qe: `How many ${i.en} does ${he(p)} need in the end?`, a, tf: `La moitié de ${a} est ${a / 2}. Le double de ${a / 2} est ${a}. On revient au début!`, te: `Half of ${a} is ${a / 2}. Double ${a / 2} is ${a}. Back to the start!` });
      },
    ],
  });

// =====================================================================================
// m60 — Collections : qui en a le plus?
// =====================================================================================
unit('m60', '🔮', T('Collections : qui en a le plus?', 'Collections: who has more?'),
  'Résoudre une situation-problème — comparer des quantités, de plus que, de moins que, réunir', {
    1: [
      (R) => {
        const [p, q] = two(R), c = R.pick(COLL), a = R.int(8, 20), b = R.int(2, a - 2);
        return kp('m60a', { k: `${p.n}${q.n}${c.fr}${a}_${b}`, em: c.e, sf: `${p.n} a ${a} ${c.fr}. ${q.n} en a ${b}.`, se: `${p.n} has ${a} ${c.en}. ${q.n} has ${b}.`, qf: `Combien ${EL(c.fr)}${c.fr} ${p.n} a-t-${il(p)} de plus ${qn(q.n)}?`, qe: `How many more ${c.en} does ${p.n} have than ${q.n}?`, a: a - b, tf: `Pour comparer, je soustrais : ${a} ${MINUS} ${b} = ${a - b}.`, te: `To compare, I subtract: ${a} ${MINUS} ${b} = ${a - b}.` });
      },
      (R) => {
        const [p, q] = two(R), c = R.pick(COLL), a = R.int(3, 15), b = R.int(3, 15);
        return kp('m60b', { k: `${p.n}${q.n}${c.fr}${a}_${b}b`, em: c.e, sf: `${p.n} a ${a} ${c.fr}. ${q.n} en a ${b}.`, se: `${p.n} has ${a} ${c.en}. ${q.n} has ${b}.`, qf: `Combien ${EL(c.fr)}${c.fr} ont-ils ensemble?`, qe: `How many ${c.en} do they have together?`, a: a + b, tf: `${a} + ${b} = ${a + b}.`, te: `${a} + ${b} = ${a + b}.` });
      },
      (R) => {
        const [p, q] = two(R), c = R.pick(COLL), a = R.int(5, 20), b = R.int(2, 8);
        return kp('m60c', { k: `${p.n}${q.n}${c.fr}${a}_${b}c`, em: c.e, sf: `${p.n} a ${a} ${c.fr}. ${q.n} en a ${b} de plus ${qn(p.n)}.`, se: `${p.n} has ${a} ${c.en}. ${q.n} has ${b} more than ${p.n}.`, qf: `Combien ${EL(c.fr)}${c.fr} ${q.n} a-t-${il(q)}?`, qe: `How many ${c.en} does ${q.n} have?`, a: a + b, tf: `“De plus” : on additionne. ${a} + ${b} = ${a + b}.`, te: `“More”: we add. ${a} + ${b} = ${a + b}.` });
      },
    ],
    2: [
      (R) => {
        const [p, q] = two(R), c = R.pick(COLL), a = R.int(20, 60), b = R.int(3, 15);
        return kp('m60d', { k: `${p.n}${q.n}${c.fr}${a}_${b}d`, em: c.e, sf: `${p.n} a ${a} ${c.fr}. ${q.n} en a ${b} de moins ${qn(p.n)}.`, se: `${p.n} has ${a} ${c.en}. ${q.n} has ${b} fewer than ${p.n}.`, qf: `Combien ${EL(c.fr)}${c.fr} ${q.n} a-t-${il(q)}?`, qe: `How many ${c.en} does ${q.n} have?`, a: a - b, tf: `“De moins” : on soustrait. ${a} ${MINUS} ${b} = ${a - b}.`, te: `“Fewer”: we subtract. ${a} ${MINUS} ${b} = ${a - b}.` });
      },
      (R) => {
        const [p, q] = two(R), c = R.pick(COLL), a = R.int(20, 70), b = R.int(3, 18);
        return kp('m60e', { k: `${p.n}${q.n}${c.fr}${a}_${b}e`, em: c.e, sf: `${p.n} a ${a} ${c.fr}. ${q.n} en a ${b} de plus ${qn(p.n)}.`, se: `${p.n} has ${a} ${c.en}. ${q.n} has ${b} more than ${p.n}.`, qf: `Combien ${EL(c.fr)}${c.fr} ont-ils ensemble?`, qe: `How many ${c.en} do they have together?`, a: 2 * a + b, tf: `${q.n} a ${a} + ${b} = ${a + b}. Ensemble : ${a} + ${a + b} = ${2 * a + b}.`, te: `${q.n} has ${a} + ${b} = ${a + b}. Together: ${a} + ${a + b} = ${2 * a + b}.` });
      },
      (R) => {
        const [p, q] = two(R), c = R.pick(COLL), a = R.int(20, 80), b = R.int(5, a - 5);
        return kp('m60f', { k: `${p.n}${q.n}${c.fr}${a}_${b}f`, em: c.e, sf: `${p.n} a ${a} ${c.fr}. ${q.n} en a ${b}. ${q.n} veut en avoir autant ${qn(p.n)}.`, se: `${p.n} has ${a} ${c.en}. ${q.n} has ${b}. ${q.n} wants to have as many as ${p.n}.`, qf: `Combien ${EL(c.fr)}${c.fr} manque-t-il à ${q.n}?`, qe: `How many ${c.en} does ${q.n} need?`, a: a - b, tf: `${a} ${MINUS} ${b} = ${a - b}. Ou ${b} + ? = ${a}.`, te: `${a} ${MINUS} ${b} = ${a - b}. Or ${b} + ? = ${a}.` });
      },
    ],
    3: [
      (R) => {
        const [p, q, r] = R.sample(PEOPLE, 3), c = R.pick(COLL), a = R.int(30, 90), b = R.int(5, 20), d = R.int(5, 25);
        return kp('m60g', { k: `${p.n}${q.n}${r.n}${c.fr}${a}_${b}_${d}g`, em: c.e, sf: `${p.n} a ${a} ${c.fr}. ${q.n} en a ${b} de moins ${qn(p.n)}. ${r.n} en a ${d} de plus ${qn(q.n)}.`, se: `${p.n} has ${a} ${c.en}. ${q.n} has ${b} fewer than ${p.n}. ${r.n} has ${d} more than ${q.n}.`, qf: `Combien ${EL(c.fr)}${c.fr} ${r.n} a-t-${il(r)}?`, qe: `How many ${c.en} does ${r.n} have?`, a: a - b + d, tf: `${q.n} : ${a} ${MINUS} ${b} = ${a - b}. ${r.n} : ${a - b} + ${d} = ${a - b + d}.`, te: `${q.n}: ${a} ${MINUS} ${b} = ${a - b}. ${r.n}: ${a - b} + ${d} = ${a - b + d}.` });
      },
      (R) => {
        const [p, q, r] = R.sample(PEOPLE, 3), c = R.pick(COLL), a = R.int(20, 80), b = R.int(20, 80), d = R.int(20, 80);
        return kp('m60h', { k: `${p.n}${q.n}${r.n}${c.fr}${a}_${b}_${d}h`, em: c.e, sf: `${p.n} a ${a} ${c.fr}, ${q.n} en a ${b} et ${r.n} en a ${d}.`, se: `${p.n} has ${a} ${c.en}, ${q.n} has ${b} and ${r.n} has ${d}.`, qf: 'Combien en ont-ils tous les trois ensemble?', qe: 'How many do the three of them have together?', a: a + b + d, tf: `${a} + ${b} + ${d} = ${a + b + d}.`, te: `${a} + ${b} + ${d} = ${a + b + d}.` });
      },
      (R) => {
        const [p, q] = two(R), c = R.pick(COLL), a = R.int(100, 400), b = R.int(30, 90), d = R.int(10, Math.min(50, a - b - 1));
        return kp('m60i', { k: `${p.n}${q.n}${c.fr}${a}_${b}_${d}i`, em: c.e, sf: `${p.n} a ${a} ${c.fr}. ${q.n} en a ${b} de moins ${qn(p.n)}. ${q.n} en donne ${d} à un ami.`, se: `${p.n} has ${a} ${c.en}. ${q.n} has ${b} fewer than ${p.n}. ${q.n} gives ${d} to a friend.`, qf: `Combien ${EL(c.fr)}${c.fr} reste-t-il à ${q.n}?`, qe: `How many ${c.en} does ${q.n} have left?`, a: a - b - d, tf: `${q.n} avait ${a} ${MINUS} ${b} = ${a - b}. Puis ${a - b} ${MINUS} ${d} = ${a - b - d}.`, te: `${q.n} had ${a} ${MINUS} ${b} = ${a - b}. Then ${a - b} ${MINUS} ${d} = ${a - b - d}.` });
      },
    ],
  });

// =====================================================================================
// m61 — L’information inutile
// =====================================================================================
const EXTRA = [
  { f: 'Il y a {x} élèves dans la classe.', e: 'There are {x} students in the class.' },
  { f: 'L’école compte {x} classes.', e: 'The school has {x} classes.' },
  { f: 'Il est {x} h.', e: 'It is {x} o’clock.', lo: 1, hi: 11 },
  { f: 'Il reste {x} jours avant les vacances.', e: 'There are {x} days left before the holidays.' },
  { f: 'Dans la cour de l’école, il y a {x} arbres.', e: 'There are {x} trees in the schoolyard.' },
  { f: 'Le chien de la voisine a {x} ans.', e: 'The neighbour’s dog is {x} years old.', lo: 2, hi: 12 },
];
function withExtras(R, base, nExtra, used) {
  // base: [[fr,en], ...] sentences; returns [fr, en] strings with extras inserted
  const ex = R.sample(EXTRA, nExtra).map((t) => {
    let x, g = 0;
    do x = R.int(t.lo ?? 3, t.hi ?? 40); while (used.includes(x) && g++ < 50);
    return [t.f.replace('{x}', x), t.e.replace('{x}', x), x];
  });
  const all = [...base];
  for (const e of ex) all.splice(R.int(0, all.length), 0, e);
  return { fr: all.map((s) => s[0]).join(' '), en: all.map((s) => s[1]).join(' '), xs: ex.map((e) => e[2]) };
}
function usefulQ(id, R, L) {
  const [p, q] = two(R), c = R.pick(COLL), kind = R.int(0, 3);
  const m = L === 1 ? 15 : 60;
  let a, b, c3, base, qf, qe, ans, tf, te, em = '🧐';
  if (kind === 0) {
    a = R.int(4, m); b = R.int(2, m);
    base = [[`${p.n} a ${a} ${c.fr}.`, `${p.n} has ${a} ${c.en}.`], [`${q.n} lui en donne ${b}.`, `${q.n} gives ${b} more.`]];
    qf = `Combien ${EL(c.fr)}${c.fr} ${p.n} a-t-${il(p)} maintenant?`; qe = `How many ${c.en} does ${p.n} have now?`;
    ans = a + b; tf = `Seulement ${a} + ${b} = ${ans}. L’autre nombre ne sert pas.`; te = `Only ${a} + ${b} = ${ans}. The other number is not needed.`;
    if (L === 3) { c3 = R.int(2, Math.min(a + b - 1, 30)); base.push([`${p.n} en perd ${c3}.`, `${p.n} loses ${c3}.`]); ans -= c3; qf = `Combien ${EL(c.fr)}${c.fr} ${p.n} a-t-${il(p)} à la fin?`; qe = `How many ${c.en} does ${p.n} have in the end?`; tf = `${a} + ${b} = ${a + b}, puis ${a + b} ${MINUS} ${c3} = ${ans}. Les autres nombres ne servent pas.`; te = `${a} + ${b} = ${a + b}, then ${a + b} ${MINUS} ${c3} = ${ans}. The other numbers are not needed.`; }
  } else if (kind === 1) {
    a = R.int(8, m); b = R.int(2, a - 2);
    base = [[`${p.n} a ${a} ${c.fr}.`, `${p.n} has ${a} ${c.en}.`], [`${p.n} en donne ${b} à ${q.n}.`, `${p.n} gives ${b} to ${q.n}.`]];
    qf = `Combien ${EL(c.fr)}${c.fr} reste-t-il à ${p.n}?`; qe = `How many ${c.en} does ${p.n} have left?`;
    ans = a - b; tf = `${a} ${MINUS} ${b} = ${ans}. Les autres nombres ne servent pas.`; te = `${a} ${MINUS} ${b} = ${ans}. The other numbers are not needed.`;
    if (L === 3) { c3 = R.int(2, 20); base.push([`${q.n} lui en redonne ${c3} le lendemain.`, `${q.n} gives ${c3} back the next day.`]); ans += c3; qf = `Combien ${EL(c.fr)}${c.fr} ${p.n} a-t-${il(p)} à la fin?`; qe = `How many ${c.en} does ${p.n} have in the end?`; tf = `${a} ${MINUS} ${b} = ${a - b}, puis ${a - b} + ${c3} = ${ans}. Les autres nombres ne servent pas.`; te = `${a} ${MINUS} ${b} = ${a - b}, then ${a - b} + ${c3} = ${ans}. The other numbers are not needed.`; }
  } else if (kind === 2) {
    const g = R.pick(GOODS);
    if (L === 3) {
      a = R.int(8, 40); b = R.int(5, 40);
      base = [[`${cap(g.fr)} coûte ${a} $.`, `${cap(g.en)} costs $${a}.`], [`Un cahier coûte ${b} $.`, `A notebook costs $${b}.`], [`${p.n} paie avec un billet de 100 $.`, `${p.n} pays with a $100 bill.`]];
      qf = 'Combien d’argent lui rend-on?'; qe = 'How much change does the cashier give back?'; ans = 100 - a - b;
      tf = `${a} + ${b} = ${a + b}, puis 100 ${MINUS} ${a + b} = ${ans}. Les autres nombres ne servent pas.`; te = `${a} + ${b} = ${a + b}, then 100 ${MINUS} ${a + b} = ${ans}. The other numbers are not needed.`;
    } else {
      a = R.int(2, L === 1 ? 9 : 40); b = R.int(2, L === 1 ? 9 : 40);
      base = [[`${cap(g.fr)} coûte ${a} $.`, `${cap(g.en)} costs $${a}.`], [`${p.n} achète aussi un cahier à ${b} $.`, `${p.n} also buys a notebook for $${b}.`]];
      qf = `Combien d’argent ${p.n} doit-${il(p)} payer en tout?`; qe = `How much does ${p.n} pay in all?`;
      ans = a + b; tf = `${a} + ${b} = ${ans}. Les autres nombres ne servent pas.`; te = `${a} + ${b} = ${ans}. The other numbers are not needed.`;
    }
    em = '🛒';
  } else {
    a = R.int(6, m); b = R.int(2, a - 2);
    base = [[`Dans l’autobus, il y a ${a} élèves.`, `There are ${a} students on the bus.`], [`${b} élèves descendent à l’arrêt de l’école.`, `${b} students get off at the school stop.`]];
    qf = 'Combien d’élèves restent dans l’autobus?'; qe = 'How many students stay on the bus?';
    ans = a - b; tf = `${a} ${MINUS} ${b} = ${ans}. Les autres nombres ne servent pas.`; te = `${a} ${MINUS} ${b} = ${ans}. The other numbers are not needed.`;
    em = '🚌';
    if (L === 3) { c3 = R.int(2, 15); base.push([`Puis ${c3} élèves montent.`, `Then ${c3} students get on.`]); ans += c3; qf = 'Combien d’élèves y a-t-il dans l’autobus maintenant?'; qe = 'How many students are on the bus now?'; tf = `${a} ${MINUS} ${b} = ${a - b}, puis ${a - b} + ${c3} = ${ans}. Les autres nombres ne servent pas.`; te = `${a} ${MINUS} ${b} = ${a - b}, then ${a - b} + ${c3} = ${ans}. The other numbers are not needed.`; }
  }
  const nums = base.join(' ').match(/\d+/g).map(Number);
  const ex = withExtras(R, base, L === 3 ? 2 : 1, nums);
  return kp(id, { k: `${p.n}${q.n}${c.fr}${kind}${a}_${b}_${c3 ?? ''}_${ex.xs.join(',')}`, em, sf: ex.fr, se: ex.en, qf, qe, a: ans, tf, te });
}
unit('m61', '🧐', T('L’information inutile', 'Extra information'),
  'Résoudre une situation-problème — repérer l’information utile, ignorer l’information inutile, une ou deux étapes', {
    1: [(R) => usefulQ('m61a', R, 1)],
    2: [(R) => usefulQ('m61b', R, 2)],
    3: [(R) => usefulQ('m61c', R, 3)],
  });

// =====================================================================================
// m62 — Choisis la bonne question
// =====================================================================================
const PAIRS = [
  { a: ['pommes', 'apples'], b: ['poires', 'pears'], t: ['fruits', 'fruits'] },
  { a: ['chats', 'cats'], b: ['chiens', 'dogs'], t: ['animaux', 'animals'] },
  { a: ['tuques', 'winter hats'], b: ['mitaines', 'pairs of mittens'], t: ['vêtements d’hiver', 'winter clothes'] },
  { a: ['carottes', 'carrots'], b: ['patates', 'potatoes'], t: ['légumes', 'vegetables'] },
  { a: ['crayons', 'pencils'], b: ['gommes à effacer', 'erasers'], t: ['fournitures', 'school supplies'] },
];
const MISSING = [
  (p, it) => [`Quel âge a ${p.n}?`, `How old is ${p.n}?`],
  () => ['Combien cela a-t-il coûté?', 'How much did it cost?'],
  () => ['Quelle heure est-il?', 'What time is it?'],
  () => ['Combien de temps cela a-t-il pris?', 'How long did it take?'],
  (p) => [`Quelle est la couleur préférée de ${p.n}?`, `What is ${p.n}’s favourite colour?`],
  () => ['Quel est le prénom de l’enseignante?', 'What is the teacher’s first name?'],
  () => ['Quel jour de la semaine est-ce?', 'What day of the week is it?'],
  (p) => [`Combien de frères et sœurs ${p.n} a-t-${p.g === 'f' ? 'elle' : 'il'}?`, `How many brothers and sisters does ${p.n} have?`],
];
unit('m62', '❓', T('Choisis la bonne question', 'Pick the right question'),
  'Résoudre une situation-problème — relier une question à une situation, repérer ce qu’on peut calculer', {
    1: [(R) => chooseQ(R, 1)], 2: [(R) => chooseQ(R, 2)], 3: [(R) => chooseQ(R, 3)],
  });
function chooseQ(R, L) {
  const p = one(R), kind = R.int(0, L === 1 ? 1 : 2);
  const nOpt = L === 1 ? 3 : 4;
  let sf, se, good, note;
  if (kind === 0) {
    const pr = R.pick(PAIRS), a = R.int(3, 20), b = R.int(3, 20);
    sf = `${p.n} a ${a} ${pr.a[0]} et ${b} ${pr.b[0]}.`; se = `${p.n} has ${a} ${pr.a[1]} and ${b} ${pr.b[1]}.`;
    good = [`Combien ${EL(pr.t[0])}${pr.t[0]} ${p.n} a-t-${il(p)} en tout?`, `How many ${pr.t[1]} does ${p.n} have in all?`];
    note = [`On connaît ${a} et ${b}. On peut les additionner : ${a} + ${b}.`, `We know ${a} and ${b}. We can add them: ${a} + ${b}.`];
    if (L >= 2 && R.chance(0.5)) { const c = R.int(2, 9); sf += ` ${il(p) === 'elle' ? 'Elle' : 'Il'} en donne ${c} à un ami.`; se += ` ${He(p)} gives ${c} to a friend.`; good = [`Combien ${EL(pr.t[0])}${pr.t[0]} ${p.n} a-t-${il(p)} après en avoir donné ${c}?`, `How many ${pr.t[1]} does ${p.n} have after giving ${c} away?`]; note = ['On connaît tous les nombres : on peut additionner puis soustraire.', 'We know all the numbers: we can add, then subtract.']; }
  } else if (kind === 1) {
    const c = R.pick(COLL), a = R.int(8, 30), b = R.int(2, 7);
    sf = `${p.n} a ${a} ${c.fr}. ${Il(p)} en perd ${b}.`; se = `${p.n} has ${a} ${c.en}. ${He(p)} loses ${b}.`;
    good = [`Combien ${EL(c.fr)}${c.fr} reste-t-il à ${p.n}?`, `How many ${c.en} does ${p.n} have left?`];
    note = [`On connaît ${a} et ${b}. On peut soustraire : ${a} ${MINUS} ${b}.`, `We know ${a} and ${b}. We can subtract: ${a} ${MINUS} ${b}.`];
  } else {
    const c = R.pick(COLL), a = R.int(4, 9), per = R.int(3, 9);
    sf = `${p.n} range ses ${c.fr} en ${a} piles. Chaque pile a ${per} ${c.fr}.`; se = `${p.n} puts ${hisE(p)} ${c.en} in ${a} piles. Each pile has ${per} ${c.en}.`;
    good = [`Combien ${EL(c.fr)}${c.fr} ${p.n} a-t-${il(p)} en tout?`, `How many ${c.en} does ${p.n} have in all?`];
    note = [`On connaît ${a} piles de ${per}. On peut multiplier : ${a} × ${per}.`, `We know ${a} piles of ${per}. We can multiply: ${a} × ${per}.`];
  }
  const bad = R.sample(MISSING, nOpt - 1).map((f) => f(p));
  return {
    type: 'choice', key: `m62|${L}|${sf}|${bad.map((b) => b[0]).join(',')}`,
    prompt: T('Quelle question peut-on répondre avec les nombres de l’histoire?', 'Which question can be answered with the numbers in the story?'),
    say: SAY(`${sf} Quelle question peut-on répondre avec les nombres de l’histoire?`, `${se} Which question can be answered with the numbers in the story?`),
    stimulus: { text: T(`❓ ${sf}`, `❓ ${se}`) },
    options: [good, ...bad].map((x) => ({ text: T(x[0], x[1]) })), answer: 0, cols: 2,
    tip: T(`${note[0]} Les autres questions demandent des renseignements qui ne sont pas dans l’histoire.`, `${note[1]} The other questions ask for information that is not in the story.`),
  };
}

// =====================================================================================
// m63 — Ma réponse est-elle raisonnable?
// =====================================================================================
function reasonable(R, L) {
  const p = one(R), c = R.pick(COLL), kind = R.int(0, L === 3 ? 2 : 1);
  let sf, se, ans, opts, tf, te, qk;
  const near = (x) => (x < 10 ? x : Math.round(x / 10) * 10);
  if (kind === 0) { // add
    const lo = L === 1 ? 8 : L === 2 ? 20 : 120, hi = L === 1 ? 30 : L === 2 ? 70 : 480;
    const a = R.int(lo, hi), b = R.int(lo, hi); ans = a + b;
    sf = `${p.n} a ${a} ${c.fr}. ${Il(p)} en reçoit ${b} de plus.`; se = `${p.n} has ${a} ${c.en}. ${He(p)} gets ${b} more.`;
    const wrong1 = Math.abs(a - b) || a + b + 7, wrong2 = ans * 10 > 999 ? ans + 500 : ans * 10;
    opts = [ans, wrong1, wrong2];
    tf = `Environ ${near(a)} + ${near(b)} = ${near(a) + near(b)}. Avec ${ans}, c’est raisonnable. Quand on ajoute, la réponse est plus grande que chaque nombre.`;
    te = `About ${near(a)} + ${near(b)} = ${near(a) + near(b)}. ${ans} is reasonable. When we add, the answer is bigger than each number.`;
    qk = `a${a}_${b}`;
  } else if (kind === 1) { // sub
    const lo = L === 1 ? 10 : L === 2 ? 40 : 200, hi = L === 1 ? 30 : L === 2 ? 99 : 600;
    const a = R.int(lo, hi), b = R.int(Math.floor(lo / 4) + 2, Math.floor(a / 2)); ans = a - b;
    sf = `${p.n} a ${a} ${c.fr}. ${Il(p)} en perd ${b}.`; se = `${p.n} has ${a} ${c.en}. ${He(p)} loses ${b}.`;
    opts = [ans, a + b, a + b + R.int(11, 40)];
    tf = `Environ ${near(a)} ${MINUS} ${near(b)} = ${near(a) - near(b)}. Quand on perd des objets, il en reste moins qu’au début (moins que ${a}).`;
    te = `About ${near(a)} ${MINUS} ${near(b)} = ${near(a) - near(b)}. When we lose some, fewer remain than at the start (less than ${a}).`;
    qk = `s${a}_${b}`;
  } else { // groups
    const g = R.int(4, 9), pr = R.int(4, 9); ans = g * pr;
    sf = `${p.n} range ses ${c.fr} dans ${g} boîtes. Chaque boîte a ${pr} ${c.fr}.`; se = `${p.n} puts ${hisE(p)} ${c.en} in ${g} boxes. Each box has ${pr} ${c.en}.`;
    opts = [ans, g + pr, ans * 10 + 20];
    tf = `Environ ${g} groupes de ${pr} : ${g} × ${pr} = ${ans}. Le total est plus grand que ${g + pr}, mais pas dix fois plus grand.`;
    te = `About ${g} groups of ${pr}: ${g} × ${pr} = ${ans}. The total is bigger than ${g + pr}, but not ten times bigger.`;
    qk = `g${g}_${pr}`;
  }
  if (new Set(opts).size < 3) return reasonable(R, L);
  return {
    type: 'choice', key: `m63|${p.n}${c.fr}${qk}`, prompt: T('Quelle réponse est raisonnable? Je pense avant de calculer.', 'Which answer is reasonable? I think before I calculate.'),
    say: SAY(`${sf} Quelle réponse est raisonnable?`, `${se} Which answer is reasonable?`),
    stimulus: { text: T(`🎯 ${sf} ${kind === 2 ? `Combien en a-t-${il(p)} en tout?` : `Combien en a-t-${il(p)} maintenant?`}`, `🎯 ${se} ${kind === 2 ? `How many does ${he(p)} have in all?` : `How many does ${he(p)} have now?`}`) },
    options: opts.map((o) => ({ text: String(o) })), answer: 0, cols: 3,
    tip: T(tf, te),
  };
}
unit('m63', '🎯', T('Ma réponse est-elle raisonnable?', 'Is my answer reasonable?'),
  'Résoudre une situation-problème — estimer un résultat, juger si une réponse est raisonnable', {
    1: [(R) => reasonable(R, 1)], 2: [(R) => reasonable(R, 2)], 3: [(R) => reasonable(R, 3)],
  });

// =====================================================================================
// m64 — Tenues et combinaisons
// =====================================================================================
const COMBO = [
  { f: (p, a, b) => `Dans la garde-robe ${dn(p.n)}, il y a ${a} chandails et ${b} pantalons. Une tenue, c’est 1 chandail et 1 pantalon.`, e: (p, a, b) => `In ${p.n}’s closet, there are ${a} shirts and ${b} pairs of pants. An outfit is 1 shirt and 1 pair of pants.`, qf: (p) => `Combien de tenues différentes ${p.n} peut-${il(p)} faire?`, qe: (p) => `How many different outfits can ${p.n} make?`, em: '👕', n: 'tenues' },
  { f: (p, a, b) => `Au kiosque, il y a ${a} saveurs de crème glacée et ${b} sortes de cornets. Une glace, c’est 1 saveur dans 1 cornet.`, e: (p, a, b) => `At the stand, there are ${a} ice cream flavours and ${b} kinds of cones. One treat is 1 flavour in 1 cone.`, qf: () => 'Combien de glaces différentes peut-on faire?', qe: () => 'How many different ice cream treats can be made?', em: '🍦', n: 'glaces' },
  { f: (p, a, b) => `Au restaurant, ${p.n} peut choisir parmi ${a} plats principaux et ${b} desserts. Un repas, c’est 1 plat et 1 dessert.`, e: (p, a, b) => `At the restaurant, ${p.n} can choose from ${a} main dishes and ${b} desserts. A meal is 1 main dish and 1 dessert.`, qf: () => 'Combien de repas différents peut-on composer?', qe: () => 'How many different meals can be put together?', em: '🍽️', n: 'repas' },
  { f: (p, a, b) => `${p.n} a ${a} tuques et ${b} foulards. Elle ou il met 1 tuque et 1 foulard pour sortir.`.replace('Elle ou il', il(p) === 'elle' ? 'Elle' : 'Il'), e: (p, a, b) => `${p.n} has ${a} winter hats and ${b} scarves. ${He(p)} wears 1 hat and 1 scarf to go outside.`, qf: (p) => `Combien d’ensembles différents ${p.n} peut-${il(p)} porter?`, qe: (p) => `How many different sets can ${p.n} wear?`, em: '🧣', n: 'ensembles' },
  { f: (p, a, b) => `Pour sa collation, ${p.n} choisit 1 fruit parmi ${a} fruits et 1 boisson parmi ${b} boissons.`, e: (p, a, b) => `For ${hisE(p)} snack, ${p.n} chooses 1 fruit from ${a} fruits and 1 drink from ${b} drinks.`, qf: (p) => `Combien de collations différentes ${p.n} peut-${il(p)} se faire?`, qe: (p) => `How many different snacks can ${p.n} make?`, em: '🍎', n: 'collations' },
];
unit('m64', '👕', T('Tenues et combinaisons', 'Outfits and combinations'),
  'Résoudre une situation-problème — liste organisée, dénombrement, combinaisons, multiplication', {
    1: [(R) => { const p = one(R), t = R.pick(COMBO), a = R.int(2, 3), b = R.int(2, 3); return kp('m64a', { k: `${p.n}${t.n}${a}x${b}`, em: t.em, sf: t.f(p, a, b), se: t.e(p, a, b), qf: t.qf(p), qe: t.qe(p), a: a * b, tf: `Je fais une liste organisée : chaque choix du premier groupe va avec chaque choix du deuxième. ${a} × ${b} = ${a * b}.`, te: `I make an organized list: each choice from the first group goes with each choice from the second. ${a} × ${b} = ${a * b}.` }); }],
    2: [(R) => { const p = one(R), t = R.pick(COMBO), a = R.int(3, 6), b = R.int(3, 6); return kp('m64b', { k: `${p.n}${t.n}${a}x${b}`, em: t.em, sf: t.f(p, a, b), se: t.e(p, a, b), qf: t.qf(p), qe: t.qe(p), a: a * b, tf: `Chaque choix du premier groupe va avec les ${b} choix de l’autre : ${a} × ${b} = ${a * b}.`, te: `Each choice from the first group goes with the ${b} choices of the other: ${a} × ${b} = ${a * b}.` }); }],
    3: [
      (R) => { const p = one(R), t = R.pick(COMBO), a = R.int(4, 8), b = R.int(4, 8); return kp('m64c', { k: `${p.n}${t.n}${a}x${b}`, em: t.em, sf: t.f(p, a, b), se: t.e(p, a, b), qf: t.qf(p), qe: t.qe(p), a: a * b, tf: `${a} × ${b} = ${a * b}.`, te: `${a} × ${b} = ${a * b}.` }); },
      (R) => { const p = one(R), a = R.int(2, 4), b = R.int(2, 4), c = R.int(2, 3); return kp('m64d', { k: `${p.n}${a}x${b}x${c}d`, em: '👕', sf: `${p.n} a ${a} chandails, ${b} pantalons et ${c} paires de souliers. Une tenue, c’est 1 chandail, 1 pantalon et 1 paire de souliers.`, se: `${p.n} has ${a} shirts, ${b} pairs of pants and ${c} pairs of shoes. An outfit is 1 shirt, 1 pair of pants and 1 pair of shoes.`, qf: `Combien de tenues différentes ${p.n} peut-${il(p)} faire?`, qe: `How many different outfits can ${p.n} make?`, a: a * b * c, tf: `D’abord ${a} × ${b} = ${a * b}, puis ${a * b} × ${c} = ${a * b * c}.`, te: `First ${a} × ${b} = ${a * b}, then ${a * b} × ${c} = ${a * b * c}.` }); },
      (R) => { const p = one(R), a = R.int(3, 5), b = R.int(2, 4), c = R.int(2, 3); return kp('m64e', { k: `${p.n}${a}x${b}x${c}e`, em: '🥪', sf: `Au dîner, ${p.n} choisit 1 sandwich parmi ${a}, 1 jus parmi ${b} et 1 fruit parmi ${c}.`, se: `For lunch, ${p.n} picks 1 sandwich from ${a}, 1 juice from ${b} and 1 fruit from ${c}.`, qf: `Combien de dîners différents ${p.n} peut-${il(p)} composer?`, qe: `How many different lunches can ${p.n} put together?`, a: a * b * c, tf: `${a} × ${b} = ${a * b}, puis ${a * b} × ${c} = ${a * b * c}.`, te: `${a} × ${b} = ${a * b}, then ${a * b} × ${c} = ${a * b * c}.` }); },
    ],
  });

// =====================================================================================
// m65 — Combien de façons de payer?
// =====================================================================================
function ways(total, coins, i = 0) {
  if (total === 0) return 1;
  if (total < 0 || i >= coins.length) return 0;
  return ways(total - coins[i], coins, i) + ways(total, coins, i + 1);
}
const coinT = (c) => (c >= 100 ? [`${c / 100} $`, `$${c / 100}`] : [`${c} ¢`, `${c}¢`]);
function coinList(cs, L) {
  const f = cs.map((c) => coinT(c)[0]), e = cs.map((c) => coinT(c)[1]);
  const jf = f.length === 2 ? `${f[0]} et de ${f[1]}` : `${f.slice(0, -1).join(', de ')} et de ${f[f.length - 1]}`;
  const je = e.length === 2 ? `${e[0]} and ${e[1]}` : `${e.slice(0, -1).join(', ')} and ${e[e.length - 1]}`;
  void L;
  return [jf, je];
}
const SMALL = [
  { fr: 'une gomme', en: 'a piece of gum' }, { fr: 'un petit jouet', en: 'a small toy' }, { fr: 'un autocollant', en: 'a sticker' },
  { fr: 'une bille géante', en: 'a giant marble' }, { fr: 'un signet', en: 'a bookmark' },
];
function wayQ(R, L) {
  const p = one(R), it = R.pick(SMALL);
  let cs, amt;
  if (L === 1) { if (R.chance(0.3)) { cs = [1, 5]; amt = R.pick([10, 12, 15]); } else { cs = [5, 10]; amt = R.pick([10, 15, 20, 25, 30, 35, 40]); } }
  else if (L === 2) { cs = R.pick([[5, 10, 25], [1, 5, 10], [100, 200]]); amt = cs[0] === 1 ? R.pick([10, 11, 12, 15]) : cs[0] === 100 ? R.pick([3, 4, 5, 6]) * 100 : R.pick([25, 30, 35]); }
  else { cs = R.pick([[5, 10, 25], [100, 200], [1, 5, 10]]); amt = cs[0] === 1 ? R.pick([13, 16, 17, 18, 20]) : cs[0] === 100 ? R.pick([7, 8, 9, 10]) * 100 : R.pick([40, 45, 50, 55, 60]); }
  const n = ways(amt, [...cs].sort((a, b) => b - a));
  const cl = coinList(cs, L), am = coinT(amt);
  return kp('m65', { k: `${p.n}${it.fr}${amt}_${cs.join('-')}`, em: '🪙', sf: `${p.n} veut payer ${it.fr} qui coûte ${am[0]}. ${Il(p)} a seulement des pièces de ${cl[0]}. On ne compte pas deux fois la même combinaison.`, se: `${p.n} wants to pay for ${it.en} that costs ${am[1]}. ${He(p)} has only ${cl[1]} coins. We do not count the same combination twice.`, qf: `De combien de façons différentes ${p.n} peut-${il(p)} payer le montant exact?`, qe: `In how many different ways can ${p.n} pay the exact amount?`, a: n, tf: `Je fais une liste organisée en commençant par la plus grosse pièce, puis j’en enlève une à la fois. Il y a ${n} façons.`, te: `I make an organized list starting with the biggest coin, then take one away at a time. There are ${n} ways.` });
}
unit('m65', '🪙', T('Combien de façons de payer?', 'How many ways to pay?'),
  'Résoudre une situation-problème — argent canadien, liste organisée, combinaisons de pièces', {
    1: [(R) => wayQ(R, 1)], 2: [(R) => wayQ(R, 2)], 3: [(R) => wayQ(R, 3)],
  });

// =====================================================================================
// m66 — Régularités dans les histoires
// =====================================================================================
const DAYSF = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const DAYSE = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const PAT = [
  { fr: 'pages', en: 'pages', v: 'lit', inv: (p) => `lit-${il(p)}`, ve: 'reads', vb: 'read', e: '📖' },
  { fr: 'grues en papier', en: 'paper cranes', v: 'plie', inv: (p) => `plie-t-${il(p)}`, ve: 'folds', vb: 'fold', e: '🕊️' },
  { fr: 'dessins', en: 'drawings', v: 'fait', inv: (p) => `fait-${il(p)}`, ve: 'makes', vb: 'make', e: '🎨' },
  { fr: 'châteaux de sable', en: 'sandcastles', v: 'construit', inv: (p) => `construit-${il(p)}`, ve: 'builds', vb: 'build', e: '🏰' },
];
function patQ(R, L) {
  const p = one(R), it = R.pick(PAT), kind = R.int(0, L === 1 ? 0 : L === 2 ? 1 : 3);
  if (kind === 0 || kind === 1) {
    const s = L === 1 ? R.int(2, 6) : R.int(5, 25), d = L === 1 ? R.int(1, 3) : R.int(2, 8), n = L === 1 ? R.int(3, 5) : R.int(5, 7);
    const sentF = `Lundi, ${p.n} ${it.v} ${s} ${it.fr}. Chaque jour, ${il(p)} en ${it.v} ${d} de plus que la veille.`;
    const sentE = `On Monday, ${p.n} ${it.ve} ${s} ${it.en}. Each day, ${he(p)} ${it.ve} ${d} more than the day before.`;
    const seqv = Array.from({ length: n }, (_, i) => s + d * i);
    return kp('m66a', { k: `${p.n}${it.fr}${s}_${d}_${n}`, em: it.e, sf: sentF, se: sentE, qf: `Combien ${EL(it.fr)}${it.fr} ${it.inv(p)} le ${DAYSF[n - 1]}?`, qe: `How many ${it.en} does ${p.n} ${it.vb} on ${DAYSE[n - 1]}?`, a: s + d * (n - 1), tf: `Je compte de ${d} en ${d} : ${seqv.join(', ')}. Le ${DAYSF[n - 1]}, c’est ${s + d * (n - 1)}.`, te: `I count up by ${d}: ${seqv.join(', ')}. On ${DAYSE[n - 1]}, it is ${s + d * (n - 1)}.` });
  }
  if (kind === 2) { // listed sequence
    const s = R.int(1, 10), d = R.int(2, 6), n = R.int(7, 9);
    const seq = [0, 1, 2].map((i) => s + d * i);
    return kp('m66b', { k: `${p.n}${it.fr}${s}_${d}_${n}b`, em: it.e, sf: `${p.n} ${it.v} ${seq[0]} ${it.fr} le jour 1, ${seq[1]} le jour 2 et ${seq[2]} le jour 3. Si ça continue ainsi…`, se: `${p.n} ${it.ve} ${seq[0]} ${it.en} on day 1, ${seq[1]} on day 2 and ${seq[2]} on day 3. If it keeps going like this…`, qf: `Combien ${EL(it.fr)}${it.fr} ${p.n} ${it.v}-t-${il(p)} le jour ${n}?`.replace(`${p.n} ${it.v}-t-${il(p)}`, it.inv(p)), qe: `How many ${it.en} does ${p.n} ${it.vb} on day ${n}?`, a: s + d * (n - 1), tf: `Chaque jour, on ajoute ${d}. Du jour 1 au jour ${n}, on ajoute ${n - 1} fois ${d} : ${s} + ${(n - 1) * d} = ${s + d * (n - 1)}.`, te: `Each day we add ${d}. From day 1 to day ${n}, we add ${n - 1} times ${d}: ${s} + ${(n - 1) * d} = ${s + d * (n - 1)}.` });
  }
  // doubling
  const n = R.int(5, 6), s = R.pick([1, 2, 3]);
  return kp('m66c', { k: `${p.n}x2_${s}_${n}`, em: '🌱', sf: `Une plante magique a ${s} ${pl(s, 'feuille')} le jour 1. Chaque jour, le nombre de feuilles double.`, se: `A magic plant has ${s} ${pl(s, 'leaf', 'leaves')} on day 1. Each day, the number of leaves doubles.`, qf: `Combien de feuilles a-t-elle le jour ${n}?`, qe: `How many leaves does it have on day ${n}?`, a: s * 2 ** (n - 1), tf: `Jour 1 : ${s}. ${Array.from({ length: n - 1 }, (_, i) => `Jour ${i + 2} : ${s * 2 ** (i + 1)}`).join('. ')}.`, te: `Day 1: ${s}. ${Array.from({ length: n - 1 }, (_, i) => `Day ${i + 2}: ${s * 2 ** (i + 1)}`).join('. ')}.` });
}
unit('m66', '🔁', T('Régularités dans les histoires', 'Patterns in stories'),
  'Résoudre une situation-problème — régularités numériques croissantes, suites, doubler', {
    1: [(R) => patQ(R, 1)], 2: [(R) => patQ(R, 2)], 3: [(R) => patQ(R, 3)],
  });

// =====================================================================================
// m67 — Je lis un graphique
// =====================================================================================
const GSETS = [
  { tf: 'la collation préférée', te: 'favourite snack', cats: [['🍎', 'pommes', 'apples'], ['🍌', 'bananes', 'bananas'], ['🍇', 'raisins', 'grapes'], ['🍓', 'fraises', 'strawberries'], ['🥕', 'carottes', 'carrots']] },
  { tf: 'le sport préféré', te: 'favourite sport', cats: [['⚽', 'le soccer', 'soccer'], ['🏒', 'le hockey', 'hockey'], ['🏊', 'la natation', 'swimming'], ['🚴', 'le vélo', 'cycling'], ['🏀', 'le basketball', 'basketball']] },
  { tf: 'l’animal préféré', te: 'favourite animal', cats: [['🐶', 'les chiens', 'dogs'], ['🐱', 'les chats', 'cats'], ['🐰', 'les lapins', 'rabbits'], ['🐠', 'les poissons', 'fish'], ['🐦', 'les oiseaux', 'birds']] },
];
function barSvg(cats, vals, step) {
  const maxV = Math.max(...vals), W = 340, rowH = 38, left = 48, scale = (W - left - 50) / maxV;
  const rows = cats.map((c, i) => {
    const y = 8 + i * rowH, w = Math.max(4, vals[i] * scale);
    return `<text x="6" y="${y + 24}" font-size="26" font-family="system-ui">${c[0]}</text><rect x="${left}" y="${y + 4}" width="${w.toFixed(1)}" height="26" rx="6" fill="#4d8fd6"/><text x="${(left + w + 8).toFixed(1)}" y="${y + 24}" font-size="20" font-weight="700" fill="#243b53" font-family="system-ui">${vals[i]}</text>`;
  }).join('');
  void step;
  return `<svg viewBox="0 0 ${W} ${cats.length * rowH + 16}" xmlns="http://www.w3.org/2000/svg" role="img">${rows}</svg>`;
}
function picSvg(cats, vals, per) {
  const rows = cats.map((c, i) => {
    const y = 8 + i * 40, n = vals[i] / per;
    return `<text x="6" y="${y + 26}" font-size="26" font-family="system-ui">${c[0]}</text><text x="50" y="${y + 26}" font-size="22" font-family="system-ui">${'⭐'.repeat(n)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 340 ${cats.length * 40 + 16}" xmlns="http://www.w3.org/2000/svg" role="img">${rows}</svg>`;
}
function graphQ(R, L) {
  const set = R.pick(GSETS), nC = L === 1 ? 4 : 5;
  const cats = R.sample(set.cats, nC);
  const per = L === 3 ? R.pick([2, 5]) : 1;
  const vals = (L === 3 ? Array.from({ length: nC }, () => per * R.int(2, 8)) : Array.from({ length: nC }, () => R.int(2, L === 1 ? 9 : 14)));
  // make values distinct so "most" is unambiguous
  const sset = new Set(vals);
  if (sset.size < vals.length) return graphQ(R, L);
  const svg = L === 3 ? picSvg(cats, vals, per) : barSvg(cats, vals);
  const i = R.int(0, nC - 1);
  let j = R.int(0, nC - 1);
  while (j === i) j = R.int(0, nC - 1);
  const [ci, cj] = [cats[i], cats[j]];
  const head = [`Le graphique montre ${set.tf} des élèves.`, `The graph shows the students’ ${set.te}.`];
  const kinds = L === 1 ? [0, 1, 2] : L === 2 ? [1, 2, 3, 4] : [0, 1, 3, 4, 5];
  const kind = R.pick(kinds);
  const star = L === 3 ? [` Chaque ⭐ représente ${per} élèves.`, ` Each ⭐ stands for ${per} students.`] : ['', ''];
  const pfx = [head[0] + star[0] + ' ', head[1] + star[1] + ' '];
  let qf, qe, a, tf, te;
  const mx = Math.max(...vals), mn = Math.min(...vals);
  if (kind === 0) { qf = `Combien d’élèves ont choisi ${ci[0]}?`; qe = `How many students chose ${ci[0]}?`; a = vals[i]; tf = L === 3 ? `Je compte les ⭐ et je multiplie : ${vals[i] / per} × ${per} = ${a}.` : `Je lis le nombre à côté de ${ci[0]} : ${a}.`; te = L === 3 ? `I count the ⭐ and multiply: ${vals[i] / per} × ${per} = ${a}.` : `I read the number next to ${ci[0]}: ${a}.`; }
  else if (kind === 1) { qf = `Combien d’élèves ont choisi ${ci[0]} ou ${cj[0]} en tout?`; qe = `How many students chose ${ci[0]} or ${cj[0]} in all?`; a = vals[i] + vals[j]; tf = `${vals[i]} + ${vals[j]} = ${a}.`; te = `${vals[i]} + ${vals[j]} = ${a}.`; }
  else if (kind === 2) { qf = 'Quel choix a reçu le plus de votes? (Écris son nombre de votes.)'; qe = 'Which choice got the most votes? (Write its number of votes.)'; a = mx; tf = `Je cherche la plus longue barre : ${mx}.`; te = `I look for the longest bar: ${mx}.`; }
  else if (kind === 3) { qf = `Quel est l’écart entre le nombre de votes de ${ci[0]} et de ${cj[0]}?`; qe = `What is the gap between the number of votes for ${ci[0]} and ${cj[0]}?`; a = Math.abs(vals[i] - vals[j]); tf = `${Math.max(vals[i], vals[j])} ${MINUS} ${Math.min(vals[i], vals[j])} = ${a}.`; te = `${Math.max(vals[i], vals[j])} ${MINUS} ${Math.min(vals[i], vals[j])} = ${a}.`; }
  else if (kind === 4) { const t = vals.reduce((x, y) => x + y, 0); qf = 'Combien d’élèves ont voté en tout?'; qe = 'How many students voted in all?'; a = t; tf = `J’additionne toutes les barres : ${vals.join(' + ')} = ${t}.`; te = `I add all the bars: ${vals.join(' + ')} = ${t}.`; }
  else { qf = 'Quelle est la différence entre le choix le plus populaire et le moins populaire?'; qe = 'What is the difference between the most and the least popular choice?'; a = mx - mn; tf = `${mx} ${MINUS} ${mn} = ${a}.`; te = `${mx} ${MINUS} ${mn} = ${a}.`; }
  return {
    type: 'keypad', key: `m67|${L}|${cats.map((c) => c[0]).join('')}${vals.join(',')}|${kind}${i}${j}`,
    prompt: T(pfx[0] + qf, pfx[1] + qe), say: SAY(pfx[0] + qf, pfx[1] + qe),
    stimulus: { svg }, answer: a, tip: T(tf, te),
  };
}
unit('m67', '📊', T('Je lis un graphique', 'I read a graph'),
  'Lire un diagramme à bandes ou un pictogramme (légende 2 ou 5), répondre à une question sur les données', {
    1: [(R) => graphQ(R, 1)], 2: [(R) => graphQ(R, 2)], 3: [(R) => graphQ(R, 3)],
  });

// ---------- exports ----------
export { units };
export const ADD = {
  probl: ['m51', 'm52', 'm53', 'm54', 'm55', 'm56', 'm57', 'm58', 'm59', 'm60', 'm61', 'm62', 'm63', 'm64', 'm65', 'm66'],
  calcul: ['m50'],
  stats: ['m67'],
};
