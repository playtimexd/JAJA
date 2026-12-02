// Chinese (中文) units c25–c47 for Petit Hibou, part 4: enrichment for 二年级 (grade 2).
// py: c25 平舌/翘舌, c26 前后鼻音, c27 整体认读, c28 变调.   sz: c29 量词, c30 偏旁, c31 形声字, c32 近义词, c33 反义词, c34 ABB/AABB,
// c35 时间, c36 数字和钱, c37 方位, c38 颜色和形状, c39 动物, c40 家人称呼, c41 天气和季节.
// xz: c42 连词成句, c43 标点.   yd: c44 古诗(二), c45 儿歌(二), c46 小短文, c47 成语.
// Chinese zone: prompts, tips and stimuli are { hz, py } (pinyin with tone marks, one syllable per Han character);
// Chinese audio is say: { text, lang: 'zh-CN' }. fr/en titles stay for parents only.
// Rules kept: neutral tone = no mark, no audio-only question has two possible answers (homophones filtered),
// never show the answer in the stimulus (no pinyin for "pick the pinyin", no hanzi for "pick the hanzi from sound").

const Z = 'zh-CN';
const sayZ = (t) => ({ text: t, lang: Z });
const isHan = (c) => /\p{Script=Han}/u.test(c);
const hanLen = (s) => [...s].filter(isHan).length;
function chk(hz, py, where) {
  if (hanLen(hz) !== py.trim().split(/\s+/).filter(Boolean).length) throw new Error(`pinyin mismatch at ${where}: ${hz} / ${py}`);
}
const H = (hz, py) => { chk(hz, py, 'H'); return { hz, py }; };
// join pieces ({hz,py} or plain strings without Han) into one {hz,py}
const J = (...p) => {
  const o = { hz: p.map((x) => (typeof x === 'string' ? x : x.hz)).join(''), py: p.filter((x) => typeof x !== 'string' && x.py).map((x) => x.py).join(' ') };
  chk(o.hz, o.py, 'J');
  return o;
};
const take = (R, a, n) => R.sample(a, Math.min(n, a.length));
const nd = (L) => (L === 1 ? 2 : 3); // wrong options: 3 / 4 / 4 options
const uniq = (a) => [...new Set(a)];
const lab = (o) => (o.hz || '') + (o.emoji || '') + (o.svg || '') + (o.text ?? '') + (o.hz ? '' : o.py || '');
function mc(key, prompt, right, wrong, extra = {}) {
  const seen = new Set(), opts = [];
  for (const x of [right, ...wrong]) { const k = lab(x); if (seen.has(k)) continue; seen.add(k); opts.push(x); }
  const { allow2, ...rest } = extra;
  if (opts.length < (allow2 ? 2 : 3)) throw new Error('too few options for ' + key);
  return { type: 'choice', key, prompt, options: opts, answer: 0, ...rest };
}
const pyOpt = (py) => ({ py });
const oHz = (w, withPy) => (withPy ? { hz: w.hz, py: w.py } : { hz: w.hz });

// ---------- pinyin helpers ----------
const MARKS = { a: 'āáǎà', o: 'ōóǒò', e: 'ēéěè', i: 'īíǐì', u: 'ūúǔù', v: 'ǖǘǚǜ' };
const UNM = {};
for (const k of Object.keys(MARKS)) [...MARKS[k]].forEach((c, i) => { UNM[c] = [k, i + 1]; });
function split(syl) {
  let base = '', tone = 0;
  for (const c of syl) { if (UNM[c]) { base += UNM[c][0]; tone = UNM[c][1]; } else base += c === 'ü' ? 'v' : c; }
  return { base, tone };
}
function mark(base, tone) {
  const ch = [...base];
  if (tone) {
    let i = ch.indexOf('a'); if (i < 0) i = ch.indexOf('e'); if (i < 0) i = ch.indexOf('o');
    if (i < 0) for (let k = ch.length - 1; k >= 0; k--) if ('iuv'.includes(ch[k])) { i = k; break; }
    if (i >= 0) ch[i] = MARKS[ch[i]][tone - 1];
  }
  return ch.join('').replace(/v/g, 'ü');
}
const INI = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];
function parts(syl) {
  const { base, tone } = split(syl);
  const ini = INI.find((i) => base.startsWith(i)) || '';
  return { ini, fin: base.slice(ini.length), tone };
}
// tone variants of a multi-syllable pinyin string (one syllable changes)
function variants(py) {
  const s = py.split(' '), out = new Set();
  s.forEach((syl, i) => {
    const { base, tone } = split(syl);
    if (!tone) return;
    for (let t = 1; t <= 4; t++) if (t !== tone) { const c = s.slice(); c[i] = mark(base, t); out.add(c.join(' ')); }
  });
  out.delete(py);
  return [...out];
}

// ---------- common prompts ----------
const P = {
  hearPic: H('听一听，选出对的图。', 'tīng yì tīng xuǎn chū duì de tú'),
  seePic: H('这个词是哪张图？', 'zhè gè cí shì nǎ zhāng tú'),
  picWord: H('看图，选出对的词。', 'kàn tú xuǎn chū duì de cí'),
  hearWord: H('听一听，选出对的词。', 'tīng yì tīng xuǎn chū duì de cí'),
  readPic: H('读一读，选出对的图。', 'dú yì dú xuǎn chū duì de tú'),
  pyWord: H('这个词的拼音是什么？', 'zhè gè cí de pīn yīn shì shén me'),
  hearPy: H('听一听，选出对的拼音。', 'tīng yì tīng xuǎn chū duì de pīn yīn'),
  pyChar: H('这个字的拼音是什么？', 'zhè gè zì de pīn yīn shì shén me'),
  hearChar: H('听一听，选出对的字。', 'tīng yì tīng xuǎn chū duì de zì'),
  seePyChar: H('读拼音，选出对的字。', 'dú pīn yīn xuǎn chū duì de zì'),
};

// =====================================================================
// generic picture-word bank (like the vocabulary units of part 1)
// lines: hz|py|emoji|group   (group: items of the same group never appear together as wrong options)
// =====================================================================
function parseBank(txt, where) {
  const seen = new Set();
  return txt.trim().split('\n').map((l) => {
    const [hz, py, e, g] = l.split('|').map((s) => s.trim());
    chk(hz, py, `${where}: ${l}`);
    if (seen.has(hz)) throw new Error(`duplicate ${hz} in ${where}`);
    seen.add(hz);
    return { hz, py, e: e || '', g: g || '' };
  });
}
function bOthers(R, w, pool, n, o = {}) {
  const ok = (x) => x.hz !== w.hz && x.py !== w.py && (!x.g || x.g !== w.g) && (!o.pic || (x.e && x.e !== w.e)) && (!o.len || [...x.hz].length === [...w.hz].length);
  const res = [], seenE = new Set([w.e]);
  for (const x of R.shuffle(pool.filter(ok))) {
    if (o.pic && seenE.has(x.e)) continue;
    seenE.add(x.e); res.push(x);
    if (res.length === n) break;
  }
  return res;
}
const BT = {
  hearPic(R, w, pool, L) {
    if (!w.e) return null;
    return mc('hp:' + w.hz, P.hearPic, { emoji: w.e }, bOthers(R, w, pool, nd(L), { pic: true }).map((x) => ({ emoji: x.e })), { say: sayZ(w.hz) });
  },
  seePic(R, w, pool, L) {
    if (!w.e) return null;
    return mc('sp:' + w.hz, P.seePic, { emoji: w.e }, bOthers(R, w, pool, nd(L), { pic: true }).map((x) => ({ emoji: x.e })), { say: sayZ(w.hz), stimulus: { hz: w.hz, py: w.py } });
  },
  picWord(R, w, pool, L) {
    if (!w.e) return null;
    return mc('pw:' + w.hz, P.picWord, oHz(w, L < 3), bOthers(R, w, pool, nd(L), {}).map((x) => oHz(x, L < 3)), { stimulus: { emoji: w.e }, ...(L < 3 ? { say: sayZ(w.hz) } : {}) });
  },
  hearWord(R, w, pool, L) {
    return mc('hw:' + w.hz, P.hearWord, oHz(w, L === 1), bOthers(R, w, pool, nd(L), {}).map((x) => oHz(x, L === 1)), { say: sayZ(w.hz) });
  },
  readPic(R, w, pool, L) {
    if (!w.e) return null;
    return mc('rp:' + w.hz, P.readPic, { emoji: w.e }, bOthers(R, w, pool, nd(L), { pic: true }).map((x) => ({ emoji: x.e })), { stimulus: { hz: w.hz } });
  },
  pyWord(R, w, pool, L) {
    const wrong = uniq([...take(R, variants(w.py), L === 1 ? 1 : 2), ...bOthers(R, w, pool, 4, { len: true }).map((x) => x.py)]).filter((p) => p !== w.py).slice(0, nd(L));
    if (wrong.length < 2) return null;
    return mc('pyw:' + w.hz, P.pyWord, pyOpt(w.py), wrong.map(pyOpt), { stimulus: { hz: w.hz }, ...(L === 1 ? { say: sayZ(w.hz) } : {}) });
  },
  hearPy(R, w, pool, L) {
    const wrong = uniq([...take(R, variants(w.py), 2), ...bOthers(R, w, pool, 4, { len: true }).map((x) => x.py)]).filter((p) => p !== w.py).slice(0, nd(L));
    if (wrong.length < 3) return null;
    return mc('hpy:' + w.hz, P.hearPy, pyOpt(w.py), wrong.map(pyOpt), { say: sayZ(w.hz) });
  },
};
const BLEVELS = {
  1: ['hearPic', 'seePic', 'picWord', 'hearWord'],
  2: ['hearPic', 'picWord', 'hearWord', 'readPic', 'pyWord'],
  3: ['hearWord', 'readPic', 'pyWord', 'hearPy', 'picWord'],
};
function bankQ(R, pool, L) {
  for (let k = 0; k < 60; k++) {
    const q = BT[R.pick(BLEVELS[L])](R, R.pick(pool), pool, L);
    if (q) return q;
  }
  throw new Error('no bank question');
}
const T = (fr, en, hz, py) => ({ fr, en, zh: H(hz, py) });
// unit whose questions are bank questions, optionally mixed with custom ones: extra = [(L,R)=>q|null]
function bankUnit(id, icon, title, pfeq, pool, extra = [], pBank = 0.5) {
  return {
    id, icon, title, pfeq,
    generate(L, R) {
      if (extra.length && R.chance(1 - pBank)) {
        for (let k = 0; k < 10; k++) { const q = R.pick(extra)(L, R); if (q) return q; }
      }
      return bankQ(R, pool, L);
    },
  };
}

// =====================================================================
// c25 / c26 — minimal pairs of sounds (平舌/翘舌, 前鼻音/后鼻音)
// =====================================================================
function pairUnit(cfg) {
  const A = [], B = [], all = [];
  const seenPy = new Set();
  for (const [ha, pa, hb, pb] of cfg.pairs) {
    chk(ha, pa, cfg.id); chk(hb, pb, cfg.id);
    if (seenPy.has(pa) || seenPy.has(pb)) throw new Error(`${cfg.id}: homophone ${pa}/${pb}`);
    seenPy.add(pa); seenPy.add(pb);
    const a = { hz: ha, py: pa, cat: 0 }, b = { hz: hb, py: pb, cat: 1 };
    a.mate = b; b.mate = a;
    A.push(a); B.push(b); all.push(a, b);
  }
  const kindItems = all.filter((w) => cfg.kindOf(w.py));
  const kindWrong = (R, w, n) => {
    const right = cfg.kindOf(w.py), mate = cfg.kindOf(w.mate.py);
    const rest = R.shuffle(cfg.kindSet.filter((k) => k !== right && k !== mate));
    return uniq([...(mate && mate !== right ? [mate] : []), ...rest]).slice(0, n);
  };
  const wrongPy = (R, w, n) => uniq([w.mate.py, ...R.shuffle(all.filter((x) => x !== w && x !== w.mate)).map((x) => x.py)]).slice(0, n);
  const wrongHz = (R, w, n, L) => [w.mate, ...R.shuffle(all.filter((x) => x !== w && x !== w.mate))].slice(0, n).map((x) => oHz(x, L === 1));
  const T_ = {
    hearPy: (R, L) => { const w = R.pick(all); return mc(`${cfg.id}:hp:${w.hz}`, P.hearPy, pyOpt(w.py), wrongPy(R, w, nd(L)).map(pyOpt), { say: sayZ(w.hz) }); },
    seePy: (R, L) => { const w = R.pick(all); return mc(`${cfg.id}:sp:${w.hz}`, P.pyChar, pyOpt(w.py), wrongPy(R, w, nd(L)).map(pyOpt), { stimulus: { hz: w.hz }, ...(L === 1 ? { say: sayZ(w.hz) } : {}) }); },
    seeHz: (R, L) => { const w = R.pick(all); return mc(`${cfg.id}:sh:${w.hz}`, P.seePyChar, oHz(w, false), wrongHz(R, w, nd(L), 2), { stimulus: { text: w.py }, say: sayZ(w.hz) }); },
    hearHz: (R, L) => { const w = R.pick(all); return mc(`${cfg.id}:hh:${w.hz}`, P.hearChar, oHz(w, L === 1), wrongHz(R, w, nd(L), L), { say: sayZ(w.hz) }); },
    kind: (R, L) => {
      const w = R.pick(kindItems);
      const n = L === 1 ? 2 : 3;
      return mc(`${cfg.id}:k:${w.hz}`, cfg.kindPrompt, { text: cfg.kindOf(w.py) }, kindWrong(R, w, n).map((t) => ({ text: t })), {
        stimulus: L < 3 ? { hz: w.hz, py: w.py } : { hz: w.hz }, say: sayZ(w.hz), cols: 4,
      });
    },
    sortQ: (R, L) => {
      const pa = take(R, A, 3), pb = take(R, B, 3);
      const it = (w) => (L < 3 ? { hz: w.hz, py: w.py, bin: w.cat } : { hz: w.hz, say: sayZ(w.hz), bin: w.cat });
      const items = R.shuffle([...pa, ...pb]).map(it);
      return { type: 'sort', key: `${cfg.id}:s:${items.map((x) => x.hz).sort().join('')}`, prompt: cfg.sortPrompt, bins: cfg.bins, items };
    },
  };
  const LV = { 1: ['hearPy', 'hearHz', 'seeHz', 'kind'], 2: ['hearPy', 'seePy', 'seeHz', 'hearHz', 'kind', 'sortQ'], 3: ['hearPy', 'seePy', 'hearHz', 'kind', 'sortQ', 'seeHz'] };
  return {
    id: cfg.id, icon: cfg.icon, title: cfg.title, pfeq: cfg.pfeq,
    generate(L, R) { return T_[R.pick(LV[L])](R, L); },
  };
}

const c25 = pairUnit({
  id: 'c25', icon: '👅',
  title: T('S ou SH ? 平舌音和翘舌音', 'z c s or zh ch sh · 平舌音和翘舌音', '平舌音和翘舌音', 'píng shé yīn hé qiào shé yīn'),
  pfeq: 'Chinois — pinyin : initiales z/c/s et zh/ch/sh (2e année)',
  pairs: [['三', 'sān', '山', 'shān'], ['四', 'sì', '是', 'shì'], ['草', 'cǎo', '吵', 'chǎo'], ['村', 'cūn', '春', 'chūn'], ['早', 'zǎo', '找', 'zhǎo'],
    ['子', 'zǐ', '纸', 'zhǐ'], ['菜', 'cài', '柴', 'chái'], ['擦', 'cā', '插', 'chā'], ['丝', 'sī', '诗', 'shī'], ['祖', 'zǔ', '主', 'zhǔ']],
  kindSet: ['z', 'c', 's', 'zh', 'ch', 'sh'],
  kindOf: (py) => parts(py).ini,
  kindPrompt: H('这个字的声母是什么？', 'zhè gè zì de shēng mǔ shì shén me'),
  sortPrompt: H('哪些是平舌音，哪些是翘舌音？分一分。', 'nǎ xiē shì píng shé yīn nǎ xiē shì qiào shé yīn fēn yi fēn'),
  bins: [H('平舌音', 'píng shé yīn'), H('翘舌音', 'qiào shé yīn')],
});
const NASAL = ['an', 'ang', 'en', 'eng', 'in', 'ing'];
const c26 = pairUnit({
  id: 'c26', icon: '👃',
  title: T('N ou NG ? 前鼻音和后鼻音', 'n or ng · 前鼻音和后鼻音', '前鼻音和后鼻音', 'qián bí yīn hé hòu bí yīn'),
  pfeq: 'Chinois — pinyin : finales an/ang, en/eng, in/ing (2e année)',
  pairs: [['蓝', 'lán', '狼', 'láng'], ['半', 'bàn', '棒', 'bàng'], ['饭', 'fàn', '放', 'fàng'], ['万', 'wàn', '忘', 'wàng'], ['川', 'chuān', '床', 'chuáng'],
    ['完', 'wán', '王', 'wáng'], ['身', 'shēn', '生', 'shēng'], ['针', 'zhēn', '蒸', 'zhēng'], ['神', 'shén', '绳', 'shéng'], ['盆', 'pén', '朋', 'péng'],
    ['分', 'fēn', '风', 'fēng'], ['心', 'xīn', '星', 'xīng'], ['金', 'jīn', '京', 'jīng'], ['林', 'lín', '铃', 'líng'], ['亲', 'qīn', '青', 'qīng'],
    ['银', 'yín', '迎', 'yíng'], ['民', 'mín', '明', 'míng']],
  kindSet: NASAL,
  kindOf: (py) => { const f = parts(py).fin; return NASAL.includes(f) ? f : ''; },
  kindPrompt: H('这个字的韵母是什么？', 'zhè gè zì de yùn mǔ shì shén me'),
  sortPrompt: H('哪些是前鼻音，哪些是后鼻音？分一分。', 'nǎ xiē shì qián bí yīn nǎ xiē shì hòu bí yīn fēn yi fēn'),
  bins: [H('前鼻音', 'qián bí yīn'), H('后鼻音', 'hòu bí yīn')],
});

// =====================================================================
// c27 整体认读音节
// =====================================================================
const WHOLE = [['吃', 'chī'], ['十', 'shí'], ['日', 'rì'], ['字', 'zì'], ['四', 'sì'], ['次', 'cì'], ['纸', 'zhǐ'], ['一', 'yī'], ['五', 'wǔ'], ['鱼', 'yú'],
  ['叶', 'yè'], ['月', 'yuè'], ['远', 'yuǎn'], ['银', 'yín'], ['云', 'yún'], ['影', 'yǐng']].map(([hz, py]) => ({ hz, py }));
const REG = ['bā', 'mā', 'dà', 'tā', 'nǐ', 'gē', 'hǎo', 'kǒu', 'lán', 'rén', 'shān', 'mǎ', 'lǜ', 'fēi', 'xiǎo', 'huā', 'tiān', 'shuǐ', 'cǎo', 'chuán'];
const WHOLE_SET = ['zhi', 'chi', 'shi', 'ri', 'zi', 'ci', 'si', 'yi', 'wu', 'yu', 'ye', 'yue', 'yuan', 'yin', 'yun', 'ying'];
const isWhole = (py) => WHOLE_SET.includes(split(py).base);
for (const w of WHOLE) if (!isWhole(w.py)) throw new Error('c27 not whole: ' + w.py);
for (const p of REG) if (isWhole(p)) throw new Error('c27 regular is whole: ' + p);
const c27 = {
  id: 'c27', icon: '🧱',
  title: T('Syllabes entières 整体认读音节', 'Whole syllables · 整体认读音节', '整体认读音节', 'zhěng tǐ rèn dú yīn jié'),
  pfeq: 'Chinois — pinyin : syllabes à lire d’un seul bloc (zhi chi shi ri zi ci si yi wu yu ye yue yuan yin yun ying) (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['hearPy', 'seePy', 'seeHz', 'hearHz'] : L === 2 ? ['hearPy', 'seePy', 'seeHz', 'whole', 'sortQ'] : ['hearPy', 'seePy', 'hearHz', 'whole', 'sortQ', 'whole']);
    const w = R.pick(WHOLE);
    const near = (n) => {
      const wr = take(R, variants(w.py), 2).concat(R.shuffle(WHOLE.filter((x) => x.py !== w.py)).map((x) => x.py));
      return uniq(wr).filter((p) => p !== w.py).slice(0, n);
    };
    if (t === 'hearPy') return mc(`c27:hp:${w.hz}`, P.hearPy, pyOpt(w.py), near(nd(L)).map(pyOpt), { say: sayZ(w.hz) });
    if (t === 'seePy') return mc(`c27:sp:${w.hz}`, P.pyChar, pyOpt(w.py), near(nd(L)).map(pyOpt), { stimulus: { hz: w.hz }, ...(L === 1 ? { say: sayZ(w.hz) } : {}) });
    if (t === 'seeHz') return mc(`c27:sh:${w.hz}`, P.seePyChar, oHz(w, false), take(R, WHOLE.filter((x) => x.hz !== w.hz), nd(L)).map((x) => oHz(x, false)), { stimulus: { text: w.py }, say: sayZ(w.hz) });
    if (t === 'hearHz') return mc(`c27:hh:${w.hz}`, P.hearChar, oHz(w, L === 1), take(R, WHOLE.filter((x) => x.hz !== w.hz), nd(L)).map((x) => oHz(x, L === 1)), { say: sayZ(w.hz) });
    if (t === 'whole') {
      return mc(`c27:w:${w.py}`, H('哪一个是整体认读音节？', 'nǎ yí gè shì zhěng tǐ rèn dú yīn jié'), pyOpt(w.py), take(R, REG, nd(L)).map(pyOpt), { cols: 2 });
    }
    const a = take(R, WHOLE, 3).map((x) => ({ text: x.py, bin: 0 })), b = take(R, REG, 3).map((x) => ({ text: x, bin: 1 }));
    const items = R.shuffle([...a, ...b]);
    return {
      type: 'sort', key: `c27:s:${items.map((x) => x.text).sort().join('')}`,
      prompt: H('哪些是整体认读音节？分一分。', 'nǎ xiē shì zhěng tǐ rèn dú yīn jié fēn yi fēn'),
      bins: [H('整体认读音节', 'zhěng tǐ rèn dú yīn jié'), H('不是', 'bú shì')], items,
    };
  },
};

// =====================================================================
// c28 “一”“不”的变调
// =====================================================================
const BU = [['不是', 'bú shì'], ['不去', 'bú qù'], ['不对', 'bú duì'], ['不要', 'bú yào'], ['不大', 'bú dà'], ['不看', 'bú kàn'], ['不好', 'bù hǎo'],
  ['不来', 'bù lái'], ['不高', 'bù gāo'], ['不行', 'bù xíng'], ['不吃', 'bù chī'], ['不小', 'bù xiǎo'], ['不多', 'bù duō'], ['不说', 'bù shuō']];
const YI = [['一个', 'yí gè'], ['一次', 'yí cì'], ['一样', 'yí yàng'], ['一半', 'yí bàn'], ['一定', 'yí dìng'], ['一块', 'yí kuài'], ['一起', 'yì qǐ'],
  ['一天', 'yì tiān'], ['一年', 'yì nián'], ['一只', 'yì zhī'], ['一本', 'yì běn'], ['一点', 'yì diǎn'], ['一直', 'yì zhí'], ['一边', 'yì biān']];
for (const [hz, py] of [...BU, ...YI]) chk(hz, py, 'c28');
const c28 = {
  id: 'c28', icon: '🎚️',
  title: T('« 一 » et « 不 » qui changent de ton 变调', 'Tone changes of 一 and 不 · 变调', '“一”和“不”的变调', 'yī hé bù de biàn diào'),
  pfeq: 'Chinois — pinyin : changement de ton de 一 et 不 (2e année)',
  generate(L, R) {
    const useYi = R.chance(0.55);
    const pool = (useYi ? YI : BU).map(([hz, py]) => ({ hz, py }));
    const w = R.pick(pool);
    const t = R.pick(L === 1 ? ['seePy', 'hearPy'] : L === 2 ? ['seePy', 'hearPy', 'which'] : ['seePy', 'hearPy', 'which', 'which']);
    const first = w.py.split(' ')[0], rest = w.py.split(' ').slice(1).join(' ');
    const base = useYi ? 'yi' : 'bu';
    const tones = useYi ? [1, 2, 3, 4] : [2, 4];
    const wrong = tones.map((x) => mark(base, x)).filter((p) => p !== first).map((p) => `${p} ${rest}`);
    if (t === 'seePy') return mc(`c28:sp:${w.hz}`, P.pyWord, pyOpt(w.py), take(R, wrong, nd(L)).map(pyOpt), { stimulus: { hz: w.hz }, ...(L === 1 ? { say: sayZ(w.hz) } : {}), allow2: true });
    if (t === 'hearPy') return mc(`c28:hp:${w.hz}`, P.hearPy, pyOpt(w.py), take(R, wrong, nd(L)).map(pyOpt), { say: sayZ(w.hz), allow2: true });
    // which word reads the given tone
    const diff = pool.filter((x) => x.py.split(' ')[0] !== first);
    const hzs = [w, ...take(R, diff, 3)];
    return mc(`c28:wh:${w.hz}`, useYi ? H('哪个词里的“一”读这个音？', 'nǎ gè cí lǐ de yī dú zhè gè yīn') : H('哪个词里的“不”读这个音？', 'nǎ gè cí lǐ de bù dú zhè gè yīn'),
      oHz(w, false), hzs.slice(1).map((x) => oHz(x, false)), { stimulus: { text: first }, cols: 2 });
  },
};

// =====================================================================
// c29 量词 (more measure words)
// =====================================================================
const yiPy = (nextPy) => (split(nextPy.split(' ')[0]).tone === 4 ? 'yí' : 'yì');
const MWL = `
纸|zhǐ|📄|张|zhāng|片
床|chuáng|🛏️|张|zhāng|
鞋|xié|👟|双|shuāng|只
筷子|kuài zi|🥢|双|shuāng|根,只
叶子|yè zi|🍃|片|piàn|
帽子|mào zi|🧢|顶|dǐng|
灯|dēng|💡|盏|zhǎn|
画|huà|🖼️|幅|fú|张
歌|gē|🎵|首|shǒu|
信|xìn|✉️|封|fēng|
葡萄|pú tao|🍇|串|chuàn|
糖|táng|🍬|颗|kē|棵
蛋糕|dàn gāo|🍰|块|kuài|片
椅子|yǐ zi|🪑|把|bǎ|张
钥匙|yào shi|🔑|把|bǎ|
桥|qiáo|🌉|座|zuò|
自行车|zì xíng chē|🚲|辆|liàng|
香蕉|xiāng jiāo|🍌|根|gēn|串
蛇|shé|🐍|条|tiáo|
河|hé|🏞️|条|tiáo|
蝴蝶|hú dié|🦋|只|zhī|
青蛙|qīng wā|🐸|只|zhī|
大象|dà xiàng|🐘|头|tóu|只
`.trim().split('\n').map((l) => {
  const [n, np, e, m, mp, av] = l.split('|');
  chk(n, np, 'MWL'); chk(m, mp, 'MWL');
  return { n, np, e, m, mp, avoid: av ? av.split(',') : [] };
});
const MWALL = [];
for (const [m, mp] of [...MWL.map((x) => [x.m, x.mp]), ['本', 'běn'], ['匹', 'pǐ'], ['朵', 'duǒ'], ['杯', 'bēi'], ['碗', 'wǎn'], ['扇', 'shàn'], ['件', 'jiàn']]) {
  if (!MWALL.some((x) => x.m === m)) MWALL.push({ m, mp });
}
const mwWrong2 = (R, x, k) => {
  const res = [], seenPy = new Set([x.mp]);
  for (const s of R.shuffle(MWALL)) {
    if (s.m === x.m || x.avoid.includes(s.m) || seenPy.has(s.mp)) continue;
    seenPy.add(s.mp); res.push(s);
    if (res.length === k) break;
  }
  return res;
};
const mwO = (z, L) => (L < 3 ? { hz: z.m, py: z.mp } : { hz: z.m });
const phrase = (x, m, mp, num) => (num ? J(num, { hz: m, py: mp }, { hz: x.n, py: x.np }) : J({ hz: '一', py: yiPy(mp) }, { hz: m, py: mp }, { hz: x.n, py: x.np }));
const NUMS = [[2, '两', 'liǎng'], [3, '三', 'sān'], [4, '四', 'sì'], [5, '五', 'wǔ']];
const c29 = {
  id: 'c29', icon: '🧺',
  title: T('Mots de mesure (2) 量词', 'Measure words 2 · 量词（二）', '量词（二）', 'liàng cí èr'),
  pfeq: 'Chinois — vocabulaire : classificateurs (张 双 片 顶 盏 幅 首 封 串 颗 块 把 座 辆 根 条 只 头) (2e année)',
  generate(L, R) {
    const x = R.pick(MWL);
    const t = R.pick(L === 1 ? ['fill', 'fill', 'hearPic', 'phrase', 'order'] : L === 2 ? ['fill', 'phrase', 'hearPic', 'order', 'phrase'] : ['fill', 'phrase', 'count', 'order', 'count']);
    if (t === 'fill') {
      return mc(`c29:f:${x.n}`, H('填一填，用哪个量词？', 'tián yi tián yòng nǎ gè liàng cí'), mwO(x, L), mwWrong2(R, x, nd(L)).map((z) => mwO(z, L)),
        { stimulus: { hz: '一＿' + x.n, py: 'yī ' + x.np }, ...(L === 1 ? { say: sayZ('一' + x.m + x.n) } : {}) });
    }
    if (t === 'phrase') {
      const wrong = mwWrong2(R, x, nd(L)).map((z) => phrase(x, z.m, z.mp));
      return mc(`c29:p:${x.n}`, H('哪个说法是对的？', 'nǎ gè shuō fǎ shì duì de'), phrase(x, x.m, x.mp), wrong, { stimulus: { emoji: x.e }, cols: 2 });
    }
    if (t === 'hearPic') {
      const d = R.shuffle(MWL.filter((y) => y.m !== x.m && y.e !== x.e && !y.avoid.includes(x.m) && !x.avoid.includes(y.m)));
      return mc(`c29:h:${x.n}`, P.hearPic, { emoji: x.e }, d.slice(0, nd(L)).map((y) => ({ emoji: y.e })), { say: sayZ('一' + x.m + x.n) });
    }
    if (t === 'count') {
      const [k, nh, np] = R.pick(NUMS);
      const right = phrase(x, x.m, x.mp, { hz: nh, py: np });
      const wrong = NUMS.filter((z) => z[0] !== k).map((z) => phrase(x, x.m, x.mp, { hz: z[1], py: z[2] }));
      return mc(`c29:c:${x.n}:${k}`, H('数一数，选对的说法。', 'shǔ yi shǔ xuǎn duì de shuō fǎ'), right, take(R, wrong, 3), { stimulus: { emojis: x.e, count: k }, cols: 2 });
    }
    const other = R.pick(mwWrong2(R, x, 4));
    return { type: 'order', key: `c29:o:${x.n}`, prompt: H('听一听，把字排好。', 'tīng yi tīng bǎ zì pái hǎo'), say: sayZ('一' + x.m + x.n),
      tiles: [{ hz: '一', py: yiPy(x.mp) }, { hz: x.m, py: x.mp }, { hz: x.n, py: x.np }], extra: [{ hz: other.m, py: other.mp }], joiner: '' };
  },
};

// =====================================================================
// c30 偏旁部首
// =====================================================================
const RAD_TXT = [
  ['氵', '三点水', 'sān diǎn shuǐ', '水', 'shuǐ', '💧', '河 hé,海 hǎi,洗 xǐ,游 yóu,汗 hàn,汽 qì,泪 lèi,泳 yǒng'],
  ['扌', '提手旁', 'tí shǒu páng', '手', 'shǒu', '✋', '打 dǎ,拍 pāi,抱 bào,拉 lā,推 tuī,把 bǎ,找 zhǎo,接 jiē'],
  ['艹', '草字头', 'cǎo zì tóu', '花草', 'huā cǎo', '🌿', '花 huā,草 cǎo,菜 cài,茶 chá,苹 píng,药 yào,苗 miáo'],
  ['讠', '言字旁', 'yán zì páng', '说话', 'shuō huà', '🗣️', '说 shuō,读 dú,讲 jiǎng,谢 xiè,认 rèn,让 ràng,记 jì'],
  ['亻', '单人旁', 'dān rén páng', '人', 'rén', '🧑', '你 nǐ,他 tā,们 men,休 xiū,作 zuò,住 zhù,体 tǐ,位 wèi'],
  ['忄', '竖心旁', 'shù xīn páng', '心', 'xīn', '❤️', '快 kuài,怕 pà,慢 màn,忙 máng,懂 dǒng,怪 guài,情 qíng'],
  ['木', '木字旁', 'mù zì páng', '树木', 'shù mù', '🌳', '树 shù,林 lín,桌 zhuō,村 cūn,校 xiào,板 bǎn,桥 qiáo,杯 bēi'],
  ['口', '口字旁', 'kǒu zì páng', '嘴巴', 'zuǐ ba', '👄', '吃 chī,叫 jiào,吧 ba,吗 ma,听 tīng,吹 chuī,呢 ne'],
  ['日', '日字旁', 'rì zì páng', '太阳', 'tài yáng', '☀️', '时 shí,早 zǎo,晚 wǎn,星 xīng,晒 shài,昨 zuó'],
  ['女', '女字旁', 'nǚ zì páng', '女孩', 'nǚ hái', '👧', '妈 mā,姐 jiě,奶 nǎi,好 hǎo,她 tā,姑 gū,姨 yí'],
  ['虫', '虫字旁', 'chóng zì páng', '虫子', 'chóng zi', '🐛', '虾 xiā,蛇 shé,蚂 mǎ,蜂 fēng,蚊 wén,蛙 wā,蜘 zhī,蛛 zhū'],
  ['饣', '食字旁', 'shí zì páng', '吃饭', 'chī fàn', '🍚', '饭 fàn,饱 bǎo,饿 è,饺 jiǎo,饮 yǐn'],
  ['钅', '金字旁', 'jīn zì páng', '金子', 'jīn zi', '🪙', '钱 qián,铁 tiě,针 zhēn,银 yín,铃 líng,钟 zhōng'],
  ['辶', '走之旁', 'zǒu zhī páng', '走路', 'zǒu lù', '🚶', '过 guò,近 jìn,远 yuǎn,送 sòng,进 jìn,这 zhè,还 hái,边 biān,道 dào'],
  ['足', '足字旁', 'zú zì páng', '脚', 'jiǎo', '🦶', '跑 pǎo,跳 tiào,路 lù,跟 gēn,踢 tī,跌 diē'],
  ['火', '火字旁', 'huǒ zì páng', '火', 'huǒ', '🔥', '灯 dēng,烧 shāo,烤 kǎo,烟 yān,炒 chǎo,炸 zhà,炮 pào'],
  ['月', '月字旁', 'yuè zì páng', '身体', 'shēn tǐ', '🧍', '脸 liǎn,脚 jiǎo,脑 nǎo,胖 pàng,背 bèi,腿 tuǐ,肚 dù,肥 féi'],
];
const RAD_CONFLICT = [['辶', '足'], ['讠', '口'], ['亻', '女'], ['饣', '口'], ['月', '足'], ['火', '日'], ['忄', '亻'], ['足', '月']];
const CONTAINERS = ['口', '日', '木', '月'];
// characters that hide another radical as a component (so that radical is never offered as a wrong answer / never a wrong character)
const CONT = {
  河: ['口'], 做: ['口'], 姑: ['口'], 蜘: ['口'], 钟: ['口'], 烟: ['口'], 脸: ['口'], 路: ['口'], 说: ['口'], 谢: ['口'], 吃: [], 跟: [],
  草: ['日'], 提: ['日'], 慢: ['日'], 桌: ['日'], 踢: ['日'], 昨: [], 情: ['月'], 清: ['月'], 晴: ['月'],
  菜: ['木'], 茶: ['木'], 休: ['木'], 体: ['木'], 妹: ['木'], 蛛: ['木'], 跌: [], 懂: ['艹'], 接: ['女'], 花: ['亻'], 腿: ['辶'],
};
const RAD = RAD_TXT.map(([r, nz, np, mz, mp, e, chs]) => ({
  r, name: H(nz, np), mean: { hz: mz, py: mp, e },
  ch: chs.split(',').map((s) => { const [hz, py] = s.split(' '); chk(hz, py, 'RAD'); return { hz, py, r }; }),
}));
{
  const seen = new Set();
  for (const g of RAD) for (const c of g.ch) { if (seen.has(c.hz)) throw new Error('dup radical char ' + c.hz); seen.add(c.hz); }
}
const radConflict = (a, b) => RAD_CONFLICT.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const hides = (c, r) => (CONT[c.hz] || []).includes(r);
// characters whose main radical is r and that do not hide a container radical: used as "right" characters
const c30RadMean = (R, L) => {
  const g = R.pick(RAD);
  const d = R.shuffle(RAD.filter((x) => x.r !== g.r && !radConflict(x.r, g.r) && x.mean.hz !== g.mean.hz));
  const o = (m) => (L === 1 ? { hz: m.mean.hz, py: m.mean.py, emoji: m.mean.e } : L === 2 ? { hz: m.mean.hz, py: m.mean.py } : { hz: m.mean.hz });
  return mc(`c30:m:${g.r}`, H('带这个偏旁的字，常常和什么有关？', 'dài zhè gè piān páng de zì cháng cháng hé shén me yǒu guān'), o(g), d.slice(0, nd(L)).map(o), { stimulus: { text: g.r }, cols: 2 });
};
const c30 = {
  id: 'c30', icon: '🧩',
  title: T('Les clés 偏旁部首', 'Radicals · 偏旁部首', '偏旁部首', 'piān páng bù shǒu'),
  pfeq: 'Chinois — écriture : clés / radicaux courants (氵 扌 艹 讠 亻 忄 木 口 日 女 虫 饣 钅 辶 足 火 月) (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['which', 'which', 'radOf', 'mean', 'sortQ'] : L === 2 ? ['which', 'radOf', 'mean', 'sortQ', 'radOf'] : ['which', 'radOf', 'mean', 'sortQ', 'odd', 'odd']);
    if (t === 'mean') return c30RadMean(R, L);
    if (t === 'which') {
      const g = R.pick(RAD), right = R.pick(g.ch.filter((c) => !hides(c, g.r)));
      const wrongPool = R.shuffle(RAD.filter((x) => x.r !== g.r).flatMap((x) => x.ch).filter((c) => !hides(c, g.r) && c.py !== right.py));
      const wrong = [], seenPy = new Set([right.py]);
      for (const c of wrongPool) { if (seenPy.has(c.py)) continue; seenPy.add(c.py); wrong.push(c); if (wrong.length === nd(L)) break; }
      return mc(`c30:w:${right.hz}`, H('哪个字有这个偏旁？', 'nǎ gè zì yǒu zhè gè piān páng'), oHz(right, L === 1), wrong.map((c) => oHz(c, L === 1)), { stimulus: { text: g.r }, cols: 2 });
    }
    if (t === 'radOf') {
      const g = R.pick(RAD), c = R.pick(g.ch);
      const wrong = R.shuffle(RAD.filter((x) => x.r !== g.r && !CONTAINERS.includes(x.r) && !(CONT[c.hz] || []).includes(x.r))).slice(0, nd(L));
      return mc(`c30:r:${c.hz}`, H('这个字有什么偏旁？', 'zhè gè zì yǒu shén me piān páng'), { text: g.r }, wrong.map((x) => ({ text: x.r })), { stimulus: L < 3 ? { hz: c.hz, py: c.py } : { hz: c.hz }, say: sayZ(c.hz), cols: 4 });
    }
    if (t === 'odd') {
      const g = R.pick(RAD), same = take(R, g.ch.filter((c) => !hides(c, g.r)), 3);
      const odd = R.pick(RAD.filter((x) => x.r !== g.r).flatMap((x) => x.ch).filter((c) => !hides(c, g.r) && !same.some((s) => s.py === c.py)));
      return mc(`c30:o:${g.r}:${odd.hz}`, H('哪个字的偏旁和别的不一样？', 'nǎ gè zì de piān páng hé bié de bù yí yàng'), oHz(odd, false), same.map((c) => oHz(c, false)), { cols: 2 });
    }
    const n = L === 1 ? 2 : 3;
    let gs = take(R, RAD, n);
    gs = gs.filter((g, i) => gs.every((h, j) => j === i || !radConflict(g.r, h.r)));
    while (gs.length < n) { const g = R.pick(RAD); if (!gs.includes(g) && gs.every((h) => !radConflict(g.r, h.r))) gs.push(g); }
    const per = L === 1 ? 3 : 2;
    const items = R.shuffle(gs.flatMap((g, bi) => take(R, g.ch.filter((c) => !hides(c, 'x') && !gs.some((h) => h !== g && hides(c, h.r))), per).map((c) => ({ ...(L < 3 ? { hz: c.hz, py: c.py } : { hz: c.hz, say: sayZ(c.hz) }), bin: bi }))));
    return { type: 'sort', key: `c30:s:${items.map((x) => x.hz).sort().join('')}`, prompt: H('按偏旁分一分。', 'àn piān páng fēn yi fēn'), bins: gs.map((g) => ({ text: g.r })), items };
  },
};

// =====================================================================
// c31 形声字
// =====================================================================
const FAM_TXT = `
青 qīng|氵 清 qīng|日 晴 qíng|讠 请 qǐng|忄 情 qíng|目 睛 jīng
马 mǎ|女 妈 mā|口 吗 ma|虫 蚂 mǎ
包 bāo|扌 抱 bào|饣 饱 bǎo|足 跑 pǎo|氵 泡 pào|火 炮 pào
巴 bā|口 吧 ba|父 爸 bà|扌 把 bǎ|爪 爬 pá
反 fǎn|饣 饭 fàn|木 板 bǎn|辶 返 fǎn
工 gōng|纟 红 hóng|氵 江 jiāng|力 功 gōng
古 gǔ|艹 苦 kǔ|女 姑 gū|口 咕 gū
乍 zhà|亻 作 zuò|日 昨 zuó|火 炸 zhà
令 lìng|冫 冷 lěng|钅 铃 líng|页 领 lǐng|雨 零 líng
每 měi|氵 海 hǎi|木 梅 méi|忄 悔 huǐ
良 liáng|米 粮 liáng|犭 狼 láng|氵 浪 làng
同 tóng|钅 铜 tóng|氵 洞 dòng|竹 筒 tǒng
寺 sì|讠 诗 shī|扌 持 chí|牛 特 tè|竹 等 děng
各 gè|足 路 lù|木 格 gé|宀 客 kè
合 hé|纟 给 gěi|扌 拾 shí|口 哈 hā|皿 盒 hé
方 fāng|攵 放 fàng|讠 访 fǎng|阝 防 fáng
`;
const FAM = FAM_TXT.trim().split('\n').map((l) => {
  const [head, ...kids] = l.split('|');
  const [phz, ppy] = head.split(' ');
  chk(phz, ppy, 'FAM');
  const members = kids.map((k) => { const [rad, hz, py] = k.split(' '); chk(hz, py, 'FAM'); return { rad, hz, py, part: phz }; });
  return { part: { hz: phz, py: ppy }, members };
});
const FAMMEM = FAM.flatMap((f) => f.members.map((m) => ({ ...m, fam: f })));
{
  const seen = new Set();
  for (const m of FAMMEM) { if (seen.has(m.hz)) throw new Error('dup FAM char ' + m.hz); seen.add(m.hz); }
}
const c31 = {
  id: 'c31', icon: '🔎',
  title: T('Caractères à deux parties 形声字', 'Sound-meaning characters · 形声字', '形声字', 'xíng shēng zì'),
  pfeq: 'Chinois — écriture : caractères phono-sémantiques (clé + partie phonétique) (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['compose', 'compose', 'same', 'compose'] : L === 2 ? ['compose', 'same', 'compose', 'same'] : ['compose', 'same', 'odd', 'odd']);
    const m = R.pick(FAMMEM), f = m.fam;
    if (t === 'compose') {
      const sib = f.members.filter((x) => x !== m && x.rad !== m.rad);
      const wrong = take(R, sib, Math.min(sib.length, nd(L)));
      const fill = R.shuffle(FAMMEM.filter((x) => x.fam !== f && x.py !== m.py)).slice(0, nd(L) - wrong.length);
      return mc(`c31:c:${m.hz}`, H('把偏旁和部件合起来，是哪个字？', 'bǎ piān páng hé bù jiàn hé qǐ lái shì nǎ gè zì'),
        oHz(m, L < 3), [...wrong, ...fill].map((x) => oHz(x, L < 3)), { stimulus: { text: `${m.rad} + ${f.part.hz}` }, cols: 2 });
    }
    if (t === 'same') {
      const mate = R.pick(f.members.filter((x) => x !== m));
      const wrong = R.shuffle(FAMMEM.filter((x) => x.fam !== f && x.rad !== m.rad && x.rad !== mate.rad)).slice(0, nd(L));
      return mc(`c31:s:${m.hz}:${mate.hz}`, H('哪个字和它有一样的部分？', 'nǎ gè zì hé tā yǒu yí yàng de bù fen'), oHz(mate, L === 1), wrong.map((x) => oHz(x, L === 1)),
        { stimulus: L < 3 ? { hz: m.hz, py: m.py } : { hz: m.hz }, cols: 2 });
    }
    const three = take(R, f.members, 3);
    const odd = R.pick(FAMMEM.filter((x) => x.fam !== f && !three.some((y) => y.rad === x.rad)));
    return mc(`c31:o:${f.part.hz}:${odd.hz}`, H('哪个字和别的不是一家？', 'nǎ gè zì hé bié de bú shì yì jiā'), oHz(odd, false), three.map((x) => oHz(x, false)), { cols: 2 });
  },
};

// =====================================================================
// c32 近义词
// =====================================================================
const SYN_TXT = [
  '高兴 gāo xìng|快乐 kuài lè|开心 kāi xīn',
  '漂亮 piào liang|美丽 měi lì',
  '爸爸 bà ba|父亲 fù qīn',
  '妈妈 mā ma|母亲 mǔ qīn',
  '马上 mǎ shàng|立刻 lì kè',
  '孩子 hái zi|小孩 xiǎo hái|儿童 ér tóng',
  '说话 shuō huà|讲话 jiǎng huà',
  '聪明 cōng míng|机灵 jī ling',
  '老师 lǎo shī|教师 jiào shī',
  '医生 yī shēng|大夫 dài fu',
  '马虎 mǎ hu|粗心 cū xīn',
  '喜欢 xǐ huan|喜爱 xǐ ài',
  '帮助 bāng zhù|帮忙 bāng máng',
  '认真 rèn zhēn|仔细 zǐ xì',
  '朋友 péng you|好友 hǎo yǒu',
  '西红柿 xī hóng shì|番茄 fān qié',
];
const SYN = SYN_TXT.map((g) => g.split('|').map((s) => { const i = s.indexOf(' '); const hz = s.slice(0, i), py = s.slice(i + 1); chk(hz, py, 'SYN'); return { hz, py }; }));
const SYNALL = SYN.flatMap((g, gi) => g.map((w) => ({ ...w, gi })));
const pairHz = (a, b, withPy) => (withPy ? J(a, '、', b) : { hz: a.hz + '、' + b.hz });
const c32 = {
  id: 'c32', icon: '🤝',
  title: T('Mots de sens proche 近义词', 'Synonyms · 近义词', '近义词', 'jìn yì cí'),
  pfeq: 'Chinois — vocabulaire : synonymes (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['pick', 'pick', 'hear'] : L === 2 ? ['pick', 'hear', 'pair'] : ['pick', 'hear', 'pair', 'odd']);
    const g = R.pick(SYN), w = R.pick(g), mate = R.pick(g.filter((x) => x !== w));
    const wrong = R.shuffle(SYNALL.filter((x) => x.gi !== SYNALL.find((y) => y.hz === w.hz).gi));
    const wp = (n) => { const res = [], seenPy = new Set([mate.py, w.py]); for (const x of wrong) { if (seenPy.has(x.py)) continue; seenPy.add(x.py); res.push(x); if (res.length === n) break; } return res; };
    if (t === 'pick') return mc(`c32:p:${w.hz}:${mate.hz}`, H('哪个词和它的意思差不多？', 'nǎ gè cí hé tā de yì si chà bu duō'), oHz(mate, L < 3), wp(nd(L)).map((x) => oHz(x, L < 3)), { stimulus: L < 3 ? { hz: w.hz, py: w.py } : { hz: w.hz }, say: sayZ(w.hz), cols: 2 });
    if (t === 'hear') return mc(`c32:h:${w.hz}:${mate.hz}`, H('听一听，哪个词和它的意思差不多？', 'tīng yi tīng nǎ gè cí hé tā de yì si chà bu duō'), oHz(mate, L < 3), wp(nd(L)).map((x) => oHz(x, L < 3)), { say: sayZ(w.hz), cols: 2 });
    if (t === 'pair') {
      const wrongPairs = [];
      for (let k = 0; k < 40 && wrongPairs.length < 3; k++) {
        const [a, b] = R.sample(SYNALL, 2);
        if (a.gi === b.gi || [a, b].some((x) => x.hz === w.hz || x.hz === mate.hz) || wrongPairs.some((p) => p.hz === a.hz + '、' + b.hz)) continue;
        wrongPairs.push(pairHz(a, b, true));
      }
      return mc(`c32:pr:${w.hz}${mate.hz}`, H('哪两个词的意思差不多？', 'nǎ liǎng gè cí de yì si chà bu duō'), pairHz(w, mate, true), wrongPairs, { cols: 1 });
    }
    const gs = SYN.filter((x) => x.length >= 3), g3 = R.pick(gs), same = take(R, g3, 3);
    const odd = R.pick(SYNALL.filter((x) => SYN[x.gi] !== g3));
    return mc(`c32:o:${g3[0].hz}:${odd.hz}`, H('哪个词和别的意思不一样？', 'nǎ gè cí hé bié de yì si bù yí yàng'), oHz(odd, false), same.map((x) => oHz(x, false)), { cols: 2 });
  },
};

// =====================================================================
// c33 反义词（词语）
// =====================================================================
const ANT_TXT = `
高兴 gāo xìng|难过 nán guò
长 cháng|短 duǎn
胖 pàng|瘦 shòu
轻 qīng|重 zhòng
深 shēn|浅 qiǎn
粗 cū|细 xì
真 zhēn|假 jiǎ
对 duì|错 cuò
干净 gān jìng|脏 zāng
安静 ān jìng|吵闹 chǎo nào
容易 róng yì|困难 kùn nan
满 mǎn|空 kōng
软 ruǎn|硬 yìng
苦 kǔ|甜 tián
晴 qíng|阴 yīn
喜欢 xǐ huan|讨厌 tǎo yàn
买 mǎi|卖 mài
美 měi|丑 chǒu
厚 hòu|薄 báo
宽 kuān|窄 zhǎi
睡 shuì|醒 xǐng
`;
const ANT2 = ANT_TXT.trim().split('\n').map((l) => l.split('|').map((s) => { const i = s.indexOf(' '); const hz = s.slice(0, i), py = s.slice(i + 1); chk(hz, py, 'ANT2'); return { hz, py }; }));
const ANT2ALL = ANT2.flatMap((p, i) => p.map((w, k) => ({ ...w, pi: i, mate: p[1 - k] })));
const c33 = {
  id: 'c33', icon: '🔄',
  title: T('Contraires (2) 反义词', 'Opposites 2 · 反义词（二）', '反义词（二）', 'fǎn yì cí èr'),
  pfeq: 'Chinois — vocabulaire : contraires (mots de 1 à 2 caractères) (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['pick', 'hear', 'pick'] : L === 2 ? ['pick', 'hear', 'pair', 'pick'] : ['pick', 'hear', 'pair', 'bad', 'bad']);
    const w = R.pick(ANT2ALL), mate = w.mate;
    const wrong = (n) => { const res = [], seenPy = new Set([mate.py, w.py]); for (const x of R.shuffle(ANT2ALL)) { if (x.pi === w.pi || seenPy.has(x.py)) continue; seenPy.add(x.py); res.push(x); if (res.length === n) break; } return res; };
    if (t === 'pick') return mc(`c33:p:${w.hz}`, H('它的反义词是什么？', 'tā de fǎn yì cí shì shén me'), oHz(mate, L < 3), wrong(nd(L)).map((x) => oHz(x, L < 3)), { stimulus: { hz: w.hz, py: w.py }, say: sayZ(w.hz), cols: 2 });
    if (t === 'hear') return mc(`c33:h:${w.hz}`, H('听一听，它的反义词是什么？', 'tīng yi tīng tā de fǎn yì cí shì shén me'), oHz(mate, L < 3), wrong(nd(L)).map((x) => oHz(x, L < 3)), { say: sayZ(w.hz), cols: 2 });
    const mk = (a, b) => J(a, '、', b);
    if (t === 'pair') {
      const wp = [];
      for (let k = 0; k < 60 && wp.length < nd(L); k++) {
        const [a, b] = R.sample(ANT2ALL, 2);
        if (a.pi === b.pi || a.pi === w.pi || b.pi === w.pi) continue;
        const o = mk(a, b);
        if (wp.some((x) => x.hz === o.hz)) continue;
        wp.push(o);
      }
      return mc(`c33:pr:${w.pi}`, H('哪两个词是一对反义词？', 'nǎ liǎng gè cí shì yí duì fǎn yì cí'), mk(ANT2[w.pi][0], ANT2[w.pi][1]), wp, { cols: 1 });
    }
    // which pair is NOT a pair of opposites
    const good = take(R, ANT2.filter((_, i) => i !== w.pi), 3).map((p) => mk(p[0], p[1]));
    const bad = (() => { for (let k = 0; k < 40; k++) { const [a, b] = R.sample(ANT2ALL, 2); if (a.pi !== b.pi) return { o: mk(a, b), key: a.hz + b.hz }; } return null; })();
    return mc(`c33:b:${bad.key}`, H('哪两个词不是一对反义词？', 'nǎ liǎng gè cí bú shì yí duì fǎn yì cí'), bad.o, good, { cols: 1 });
  },
};

// =====================================================================
// c34 ABB 和 AABB 词语
// =====================================================================
const ABB_TXT = `
红通通|hóng tōng tōng
绿油油|lǜ yōu yōu
黑乎乎|hēi hū hū
胖乎乎|pàng hū hū
白茫茫|bái máng máng
亮晶晶|liàng jīng jīng
毛茸茸|máo róng róng
圆溜溜|yuán liū liū
软绵绵|ruǎn mián mián
香喷喷|xiāng pēn pēn
笑眯眯|xiào mī mī
金灿灿|jīn càn càn
热乎乎|rè hū hū
甜蜜蜜|tián mì mì
`;
const AABB_TXT = `
高高兴兴|gāo gāo xìng xìng
干干净净|gān gān jìng jìng
快快乐乐|kuài kuài lè lè
漂漂亮亮|piào piào liàng liàng
大大小小|dà dà xiǎo xiǎo
蹦蹦跳跳|bèng bèng tiào tiào
开开心心|kāi kāi xīn xīn
来来往往|lái lái wǎng wǎng
说说笑笑|shuō shuō xiào xiào
清清楚楚|qīng qīng chǔ chǔ
整整齐齐|zhěng zhěng qí qí
认认真真|rèn rèn zhēn zhēn
平平安安|píng píng ān ān
老老实实|lǎo lǎo shí shí
`;
const mkR = (txt, kind) => txt.trim().split('\n').map((l) => {
  const [hz, py] = l.split('|'); chk(hz, py, 'ABB');
  const ps = py.split(' ');
  const stem = kind === 'ABB' ? { hz: hz[0], py: ps[0] } : { hz: hz.slice(0, 2), py: ps.slice(0, 2).join(' ') };
  const end = kind === 'ABB' ? { hz: hz.slice(1), py: ps.slice(1).join(' ') } : { hz: hz.slice(2), py: ps.slice(2).join(' ') };
  return { hz, py, kind, stem, end };
});
const ABB = mkR(ABB_TXT, 'ABB'), AABB = mkR(AABB_TXT, 'AABB'), ABBALL = [...ABB, ...AABB];
const c34 = {
  id: 'c34', icon: '🎶',
  title: T('Mots en ABB et AABB 词语', 'ABB and AABB words · ABB和AABB词语', '叠词', 'dié cí'),
  pfeq: 'Chinois — vocabulaire : mots à répétition (绿油油, 高高兴兴…) (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['fill', 'fill', 'hear', 'order'] : L === 2 ? ['fill', 'hear', 'order', 'fill'] : ['fill', 'hear', 'order', 'fill', 'fill']);
    const w = R.pick(L === 1 ? ABB.concat(AABB.slice(0, 5)) : ABBALL);
    if (t === 'fill') {
      const same = ABBALL.filter((x) => x.kind === w.kind && x.end.hz !== w.end.hz && x.end.py !== w.end.py && x.end.hz !== '乎乎');
      const o = (e) => (L < 3 ? { hz: e.hz, py: e.py } : { hz: e.hz });
      const ends = []; const seen = new Set([w.end.hz]);
      for (const x of R.shuffle(same)) { if (seen.has(x.end.hz)) continue; seen.add(x.end.hz); ends.push(x.end); if (ends.length === nd(L)) break; }
      return mc(`c34:f:${w.hz}`, L === 1 ? H('听一听，填一填，哪个词是对的？', 'tīng yi tīng tián yi tián nǎ gè cí shì duì de') : H('填一填，哪个词是对的？', 'tián yi tián nǎ gè cí shì duì de'), o(w.end), ends.map(o), { stimulus: { hz: w.stem.hz + '＿＿', py: w.stem.py }, ...(L === 1 ? { say: sayZ(w.hz) } : {}), cols: 2 });
    }
    if (t === 'hear') {
      const wrong = R.shuffle(ABBALL.filter((x) => x.kind === w.kind && x.hz !== w.hz && x.py !== w.py)).slice(0, nd(L)).map((x) => oHz(x, L < 3));
      return mc(`c34:h:${w.hz}`, P.hearWord, oHz(w, L < 3), wrong, { say: sayZ(w.hz), cols: 2 });
    }
    const chars = [...w.hz], ps = w.py.split(' ');
    const ex = R.pick(ABBALL.filter((x) => x.kind === w.kind && x.hz !== w.hz));
    const extra = [{ hz: ex.hz[w.kind === 'ABB' ? 1 : 2], py: ex.py.split(' ')[w.kind === 'ABB' ? 1 : 2] }].filter((x) => !chars.includes(x.hz));
    return { type: 'order', key: `c34:o:${w.hz}`, prompt: H('听一听，把字排好。', 'tīng yi tīng bǎ zì pái hǎo'), say: sayZ(w.hz), tiles: chars.map((c, i) => ({ hz: c, py: ps[i] })), extra, joiner: '' };
  },
};

// =====================================================================
// c35 时间：星期、月份、钟表
// =====================================================================
const DAYS = [['一', 'yī'], ['二', 'èr'], ['三', 'sān'], ['四', 'sì'], ['五', 'wǔ'], ['六', 'liù'], ['日', 'rì']];
const dayH = (i) => { const d = DAYS[((i % 7) + 7) % 7]; return H('星期' + d[0], 'xīng qī ' + d[1]); };
const MON = [['一', 'yī'], ['二', 'èr'], ['三', 'sān'], ['四', 'sì'], ['五', 'wǔ'], ['六', 'liù'], ['七', 'qī'], ['八', 'bā'], ['九', 'jiǔ'], ['十', 'shí'], ['十一', 'shí yī'], ['十二', 'shí èr']];
const monH = (i) => { const m = MON[((i % 12) + 12) % 12]; return H(m[0] + '月', m[1] + ' yuè'); };
const HOURS = [null, ['一', 'yì'], ['两', 'liǎng'], ['三', 'sān'], ['四', 'sì'], ['五', 'wǔ'], ['六', 'liù'], ['七', 'qī'], ['八', 'bā'], ['九', 'jiǔ'], ['十', 'shí'], ['十一', 'shí yī'], ['十二', 'shí èr']];
const timeH = (h, half) => H(HOURS[h][0] + '点' + (half ? '半' : ''), HOURS[h][1] + ' diǎn' + (half ? ' bàn' : ''));
function clockSvg(h, half) {
  const hourAng = (h % 12) * 30 + (half ? 15 : 0), minAng = half ? 180 : 0;
  const hand = (ang, len, w) => { const r = (ang * Math.PI) / 180; return `<line x1="50" y1="50" x2="${(50 + len * Math.sin(r)).toFixed(1)}" y2="${(50 - len * Math.cos(r)).toFixed(1)}" stroke="#334155" stroke-width="${w}" stroke-linecap="round"/>`; };
  let nums = '';
  for (let i = 1; i <= 12; i++) { const r = (i * 30 * Math.PI) / 180; nums += `<text x="${(50 + 35 * Math.sin(r)).toFixed(1)}" y="${(53.5 - 35 * Math.cos(r)).toFixed(1)}" font-size="9" text-anchor="middle" fill="#334155" font-family="sans-serif">${i}</text>`; }
  return `<svg viewBox="0 0 100 100" width="120" height="120"><circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#334155" stroke-width="3"/>${nums}${hand(hourAng, 21, 4)}${hand(minAng, 32, 2.5)}<circle cx="50" cy="50" r="3" fill="#334155"/></svg>`;
}
const TIMEBANK = parseBank(`
早上|zǎo shang|🌅
中午|zhōng wǔ|🌞
晚上|wǎn shang|🌙
今天|jīn tiān
明天|míng tiān
昨天|zuó tiān
前天|qián tiān
后天|hòu tiān
现在|xiàn zài
`, 'TIMEBANK');
const c35 = {
  id: 'c35', icon: '🕒',
  title: T('Le temps 时间', 'Time · 时间', '时间', 'shí jiān'),
  pfeq: 'Chinois — vocabulaire : jours de la semaine, mois, heures (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['bank', 'bank', 'dayNext', 'clockRead', 'clockHear', 'orderDays'] : L === 2 ? ['bank', 'dayNext', 'dayPrev', 'monNext', 'clockRead', 'clockHear', 'orderDays', 'orderMon'] : ['dayNext', 'dayPrev', 'monNext', 'monPrev', 'clockRead', 'clockHear', 'orderDays', 'orderMon', 'dayFar']);
    if (t === 'bank') return bankQ(R, TIMEBANK, L);
    const optsDay = (i, L2) => dayH(i);
    if (t === 'dayNext' || t === 'dayPrev' || t === 'dayFar') {
      const i = R.int(0, 6), far = t === 'dayFar', pk = t === 'dayPrev';
      const delta = far ? (R.chance(0.5) ? 2 : -2) : pk ? -1 : 1;
      const ans = i + delta;
      const wrong = [0, 1, 2, 3, 4, 5, 6].filter((x) => x !== ((ans % 7) + 7) % 7);
      const word = far ? (delta > 0 ? '后天' : '前天') : pk ? '昨天' : '明天';
      const wordPy = far ? (delta > 0 ? 'hòu tiān' : 'qián tiān') : pk ? 'zuó tiān' : 'míng tiān';
      const o = (k) => (L < 3 ? dayH(k) : { hz: dayH(k).hz });
      return mc(`c35:d:${t}:${i}:${delta}`, H(word + '是星期几？', wordPy + ' shì xīng qī jǐ'), o(ans), take(R, wrong, nd(L)).map(o),
        { stimulus: J(H('今天是', 'jīn tiān shì'), dayH(i), '。'), say: sayZ(`今天是${dayH(i).hz}。${word}是星期几？`), cols: 2 });
    }
    if (t === 'monNext' || t === 'monPrev') {
      const i = R.int(0, 11), nxt = t === 'monNext', ans = i + (nxt ? 1 : -1);
      const wrong = [...Array(12).keys()].filter((x) => x !== (((ans % 12) + 12) % 12));
      const o = (k) => (L < 3 ? monH(k) : { hz: monH(k).hz });
      return mc(`c35:m:${t}:${i}`, nxt ? H('下个月是几月？', 'xià gè yuè shì jǐ yuè') : H('上个月是几月？', 'shàng gè yuè shì jǐ yuè'), o(ans), take(R, wrong, nd(L)).map(o),
        { stimulus: J(H('这个月是', 'zhè gè yuè shì'), monH(i), '。'), say: sayZ(`这个月是${monH(i).hz}。`), cols: 4 });
    }
    if (t === 'orderDays' || t === 'orderMon') {
      const isD = t === 'orderDays', len = L === 3 ? 5 : 4, s = R.int(0, (isD ? 7 : 12) - len);
      const seq = Array.from({ length: len }, (_, k) => (isD ? dayH(s + k) : monH(s + k)));
      return { type: 'order', key: `c35:o:${t}:${s}:${len}`, prompt: isD ? H('听一听，把星期排好。', 'tīng yi tīng bǎ xīng qī pái hǎo') : H('听一听，把月份排好。', 'tīng yi tīng bǎ yuè fèn pái hǎo'),
        say: sayZ(seq.map((x) => x.hz).join('，')), tiles: seq.map((x) => ({ hz: x.hz, py: x.py })), joiner: ' ' };
    }
    const hrs = t === 'clockHear' ? [1, 2, 3, 4, 6, 7, 8, 10, 11, 12] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const h = R.pick(hrs), half = L === 3 ? R.chance(0.5) : false;
    const mkT = (x, hf) => ({ h: x, half: hf });
    const cands = [];
    for (const x of hrs) { cands.push(mkT(x, false)); if (L === 3) cands.push(mkT(x, true)); }
    const wrongT = R.shuffle(cands.filter((c) => !(c.h === h && c.half === half))).slice(0, nd(L));
    if (t === 'clockRead') {
      const o = (c) => (L < 3 ? timeH(c.h, c.half) : { hz: timeH(c.h, c.half).hz });
      return mc(`c35:cr:${h}:${half}`, H('现在几点？', 'xiàn zài jǐ diǎn'), o(mkT(h, half)), wrongT.map(o), { stimulus: { svg: clockSvg(h, half) }, cols: 2 });
    }
    return mc(`c35:ch:${h}:${half}`, H('听一听，哪个钟是这个时间？', 'tīng yi tīng nǎ gè zhōng shì zhè gè shí jiān'), { svg: clockSvg(h, half) }, wrongT.map((c) => ({ svg: clockSvg(c.h, c.half) })), { say: sayZ(timeH(h, half).hz), cols: 2 });
  },
};

// =====================================================================
// c36 数字和钱
// =====================================================================
const DIG = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
const nz = (n) => (n < 10 ? DIG[n] : n < 20 ? '十' + (n % 10 ? DIG[n % 10] : '') : DIG[Math.floor(n / 10)] + '十' + (n % 10 ? DIG[n % 10] : ''));
const amt = (n) => (n === 2 ? '两' : nz(n));
const GOODS = [['苹果', 'píng guǒ', '🍎', '个', 'gè'], ['香蕉', 'xiāng jiāo', '🍌', '根', 'gēn'], ['面包', 'miàn bāo', '🍞', '个', 'gè'], ['牛奶', 'niú nǎi', '🥛', '盒', 'hé'], ['雪糕', 'xuě gāo', '🍦', '根', 'gēn'],
  ['铅笔', 'qiān bǐ', '✏️', '支', 'zhī'], ['本子', 'běn zi', '📒', '本', 'běn'], ['皮球', 'pí qiú', '⚽', '个', 'gè'], ['气球', 'qì qiú', '🎈', '个', 'gè'], ['糖果', 'táng guǒ', '🍬', '颗', 'kē']].map(([hz, py, e, m, mp]) => { chk(hz, py, 'GOODS'); return { hz, py, e, m, mp }; });
const HZNUM = { 1: ['一', 'yì'], 2: ['两', 'liǎng'], 3: ['三', 'sān'], 4: ['四', 'sì'], 5: ['五', 'wǔ'], 6: ['六', 'liù'], 7: ['七', 'qī'], 8: ['八', 'bā'], 9: ['九', 'jiǔ'], 10: ['十', 'shí'] };
// a price like 3元 (digits) or 三元 (Chinese numerals, level 3)
const yuan = (n, hanzi) => (hanzi && HZNUM[n] ? J({ hz: HZNUM[n][0], py: HZNUM[n][1] }, { hz: '元', py: 'yuán' }) : J(String(n), { hz: '元', py: 'yuán' }));
const goodH = (g) => ({ hz: g.hz, py: g.py });
const sayAmt = (n) => amt(n) + '元';
const c36 = {
  id: 'c36', icon: '🪙',
  title: T('Les nombres et l’argent 数字和钱', 'Numbers and money · 数字和钱', '数字和钱', 'shù zì hé qián'),
  pfeq: 'Chinois — mathématiques en chinois : additions, soustractions et monnaie (元, 角) (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['add', 'add', 'change', 'compare'] : L === 2 ? ['add', 'change', 'compare', 'conv', 'buyChange'] : ['add3', 'change', 'compare', 'conv', 'buyChange', 'times']);
    const hz = L === 3;
    const [g1, g2, g3] = R.sample(GOODS, 3);
    if (t === 'add' || t === 'add3') {
      const hi = L === 1 ? 5 : 9, a = R.int(hz ? 2 : 1, hi), b = R.int(hz ? 2 : 1, hi), c = R.int(2, 9);
      const three = t === 'add3';
      const stim = three ? J(goodH(g1), yuan(a, hz), '，', goodH(g2), yuan(b, hz), '，', goodH(g3), yuan(c, hz), '。') : J(goodH(g1), yuan(a, hz), '，', goodH(g2), yuan(b, hz), '。');
      const sayT = `${g1.hz}${sayAmt(a)}，${g2.hz}${sayAmt(b)}${three ? `，${g3.hz}${sayAmt(c)}` : ''}。一共多少元？`;
      return { type: 'keypad', key: `c36:a:${g1.hz}${a}${g2.hz}${b}${three ? g3.hz + c : ''}:${hz}`, prompt: H('一共多少元？', 'yí gòng duō shǎo yuán'), say: sayZ(sayT), stimulus: stim, answer: a + b + (three ? c : 0) };
    }
    if (t === 'change') {
      const have = L === 1 ? R.int(5, 10) : R.int(8, 20), cost = R.int(hz ? 2 : 1, Math.min(have - 1, 9));
      const stim = J(H('我有', 'wǒ yǒu'), yuan(have, hz && have <= 10), '，', H('买', 'mǎi'), goodH(g1), H('花了', 'huā le'), yuan(cost, hz), '。');
      return { type: 'keypad', key: `c36:c:${have}:${cost}:${g1.hz}:${hz}`, prompt: H('还剩多少元？', 'hái shèng duō shǎo yuán'), say: sayZ(`我有${sayAmt(have)}，买${g1.hz}花了${sayAmt(cost)}。还剩多少元？`), stimulus: stim, answer: have - cost };
    }
    if (t === 'compare') {
      let a = R.int(1, 9), b = R.int(1, 9);
      while (b === a) b = R.int(1, 9);
      const big = a > b ? g1 : g2;
      const o = (g) => (L === 1 ? { hz: g.hz, py: g.py, emoji: g.e } : L === 2 ? { hz: g.hz, py: g.py } : { hz: g.hz });
      return mc(`c36:v:${g1.hz}${a}${g2.hz}${b}:${hz}`, H('哪个更贵？', 'nǎ gè gèng guì'), o(big), [o(big === g1 ? g2 : g1)], { stimulus: J(goodH(g1), yuan(a, hz), '，', goodH(g2), yuan(b, hz), '。'), say: sayZ(`${g1.hz}${sayAmt(a)}，${g2.hz}${sayAmt(b)}。哪个更贵？`), allow2: true });
    }
    if (t === 'conv') {
      if (R.chance(0.5)) {
        const n = R.int(2, 9);
        return { type: 'keypad', key: `c36:y:${n}`, prompt: H('一元是十角。', 'yì yuán shì shí jiǎo'), say: sayZ(`${amt(n)}元是多少角？`), stimulus: J(String(n), { hz: '元是多少角？', py: 'yuán shì duō shǎo jiǎo' }), answer: n * 10 };
      }
      const n = R.int(1, 9);
      return { type: 'keypad', key: `c36:j:${n}`, prompt: H('一元是十角。', 'yì yuán shì shí jiǎo'), say: sayZ(`${nz(n * 10)}角是多少元？`), stimulus: J(String(n * 10), { hz: '角是多少元？', py: 'jiǎo shì duō shǎo yuán' }), answer: n };
    }
    if (t === 'buyChange') {
      const p = R.int(2, 8), pay = R.pick([5, 10, 10, 20].filter((x) => x > p));
      return { type: 'keypad', key: `c36:b:${p}:${pay}:${g1.hz}`, prompt: H('要找回多少元？', 'yào zhǎo huí duō shǎo yuán'), say: sayZ(`买一${g1.m}${g1.hz}${sayAmt(p)}，我给了${sayAmt(pay)}。要找回多少元？`),
        stimulus: J({ hz: '一' + g1.m, py: yiPy(g1.mp) + ' ' + g1.mp }, goodH(g1), yuan(p, hz), '，', H('我给了', 'wǒ gěi le'), yuan(pay, hz && pay <= 10), '。'), answer: pay - p };
    }
    const p = R.int(2, 9), k = R.int(2, 4);
    return { type: 'keypad', key: `c36:t:${g1.hz}${p}x${k}`, prompt: H('一共多少元？', 'yí gòng duō shǎo yuán'), say: sayZ(`一${g1.m}${g1.hz}${sayAmt(p)}，买${amt(k)}${g1.m}。一共多少元？`), stimulus: J({ hz: '一' + g1.m, py: yiPy(g1.mp) + ' ' + g1.mp }, goodH(g1), yuan(p, true), '，', H('买', 'mǎi'), { hz: HZNUM[k][0], py: HZNUM[k][1] }, { hz: g1.m, py: g1.mp }, '。'), answer: p * k };
  },
};

// =====================================================================
// c37 方位词
// =====================================================================
const DIRBANK = parseBank(`
上面|shàng miàn|⬆️
下面|xià miàn|⬇️
左边|zuǒ biān|⬅️
右边|yòu biān|➡️
前面|qián miàn
后面|hòu miàn
里面|lǐ miàn
外面|wài miàn
中间|zhōng jiān
旁边|páng biān
`, 'DIRBANK');
const ANIMS = [['🐱', '小猫', 'xiǎo māo'], ['🐶', '小狗', 'xiǎo gǒu'], ['🐰', '小兔', 'xiǎo tù'], ['🐻', '小熊', 'xiǎo xióng'], ['🐷', '小猪', 'xiǎo zhū'],
  ['🐵', '小猴', 'xiǎo hóu'], ['🐑', '小羊', 'xiǎo yáng'], ['🦆', '小鸭', 'xiǎo yā']].map(([e, hz, py]) => { chk(hz, py, 'ANIMS'); return { e, h: H(hz, py) }; });
const emojiSvg = (items, w = 200, h = 200, extra = '') => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${extra}${items.map(([e, x, y]) => `<text x="${x}" y="${y + 14}" font-size="44" text-anchor="middle">${e}</text>`).join('')}</svg>`;
const c37 = {
  id: 'c37', icon: '🧭',
  title: T('Où est-ce ? 方位词', 'Positions · 方位词', '方位词', 'fāng wèi cí'),
  pfeq: 'Chinois — vocabulaire : position et direction (上 下 左 右 前 后 里 外 中间 旁边) (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['bank', 'row', 'row', 'rel'] : L === 2 ? ['bank', 'row', 'rel', 'inout', 'row'] : ['row', 'rel', 'inout', 'row', 'rel']);
    if (t === 'bank') return bankQ(R, DIRBANK, L);
    if (t === 'row') {
      const n = L === 1 ? 3 : L === 2 ? 4 : 5;
      const row = R.sample(ANIMS, n);
      const kinds = ['left', 'right', 'leftmost', 'rightmost'];
      if (n % 2 === 1) kinds.push('middle');
      const k = R.pick(kinds), i = k === 'left' ? R.int(1, n - 1) : k === 'right' ? R.int(0, n - 2) : 0;
      let ans, prompt;
      if (k === 'left') { ans = row[i - 1]; prompt = J(row[i].h, '的左边是谁？'.length ? { hz: '的左边是谁？', py: 'de zuǒ biān shì shéi' } : ''); }
      else if (k === 'right') { ans = row[i + 1]; prompt = J(row[i].h, { hz: '的右边是谁？', py: 'de yòu biān shì shéi' }); }
      else if (k === 'leftmost') { ans = row[0]; prompt = H('最左边的是谁？', 'zuì zuǒ biān de shì shéi'); }
      else if (k === 'rightmost') { ans = row[n - 1]; prompt = H('最右边的是谁？', 'zuì yòu biān de shì shéi'); }
      else { ans = row[(n - 1) / 2]; prompt = H('在中间的是谁？', 'zài zhōng jiān de shì shéi'); }
      const wrong = row.filter((x) => x !== ans);
      return mc(`c37:r:${row.map((x) => x.e).join('')}:${k}:${i}`, prompt, { emoji: ans.e }, take(R, wrong, nd(L)).map((x) => ({ emoji: x.e })), { stimulus: { text: row.map((x) => x.e).join(' ') }, cols: 4 });
    }
    if (t === 'rel') {
      const [a, b] = R.sample(ANIMS, 2);
      const dirs = [['上面', 'shàng miàn', 100, 40], ['下面', 'xià miàn', 100, 160], ['左边', 'zuǒ biān', 40, 100], ['右边', 'yòu biān', 160, 100]];
      const [dh, dp, bx, by] = R.pick(dirs);
      const o = (d) => (L < 3 ? { hz: d[0], py: d[1] } : { hz: d[0] });
      const wrong = R.shuffle(dirs.filter((d) => d[0] !== dh));
      return mc(`c37:l:${a.e}${b.e}:${dh}`, J(b.h, { hz: '在', py: 'zài' }, a.h, { hz: '的哪边？', py: 'de nǎ biān' }), o([dh, dp]), wrong.slice(0, nd(L)).map(o), { stimulus: { svg: emojiSvg([[a.e, 100, 100 - 22], [b.e, bx, by - 22]]) }, cols: 2 });
    }
    const a = R.pick(ANIMS);
    const spots = [['里面', 'lǐ miàn', 100, 144], ['外面', 'wài miàn', 28, 144], ['上面', 'shàng miàn', 100, 56]];
    const [dh, dp, x, y] = R.pick(spots);
    const o = (d) => (L < 3 ? { hz: d[0], py: d[1] } : { hz: d[0] });
    const box = '<rect x="62" y="84" width="76" height="62" rx="4" fill="#fde68a" fill-opacity="0.5" stroke="#b45309" stroke-width="4"/>';
    return mc(`c37:i:${a.e}:${dh}`, J(a.h, { hz: '在盒子的哪里？', py: 'zài hé zi de nǎ lǐ' }), o([dh, dp]), spots.filter((s) => s[0] !== dh).map(o), { stimulus: { svg: emojiSvg([[a.e, x, y - 20]], 200, 170, box) }, cols: 3 });
  },
};

// =====================================================================
// c38 颜色和形状
// =====================================================================
const COLORS = parseBank(`
红色|hóng sè|🔴
黄色|huáng sè|🟡
蓝色|lán sè|🔵
绿色|lǜ sè|🟢
白色|bái sè|⚪
黑色|hēi sè|⚫
橙色|chéng sè|🟠
紫色|zǐ sè|🟣
棕色|zōng sè|🟤
`, 'COLORS');
const OBJS = [['🍎', '苹果', 'píng guǒ', '红色'], ['🍌', '香蕉', 'xiāng jiāo', '黄色'], ['🍊', '橙子', 'chéng zi', '橙色'], ['🍇', '葡萄', 'pú tao', '紫色'], ['🥒', '黄瓜', 'huáng guā', '绿色'],
  ['🫐', '蓝莓', 'lán méi', '蓝色'], ['🍫', '巧克力', 'qiǎo kè lì', '棕色'], ['🐸', '青蛙', 'qīng wā', '绿色'], ['🍅', '西红柿', 'xī hóng shì', '红色'], ['🌻', '向日葵', 'xiàng rì kuí', '黄色'], ['🥛', '牛奶', 'niú nǎi', '白色']]
  .map(([e, hz, py, c]) => { chk(hz, py, 'OBJS'); return { e, hz, py, c }; });
const star = (() => { const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 17 : 41, a = (Math.PI * i) / 5; pts.push(`${(50 + r * Math.sin(a)).toFixed(1)},${(53 - r * Math.cos(a)).toFixed(1)}`); } return pts.join(' '); })();
const SHAPES = [
  ['圆形', 'yuán xíng', '<circle cx="50" cy="50" r="38"/>'],
  ['三角形', 'sān jiǎo xíng', '<polygon points="50,12 91,86 9,86"/>'],
  ['正方形', 'zhèng fāng xíng', '<rect x="16" y="16" width="68" height="68"/>'],
  ['长方形', 'cháng fāng xíng', '<rect x="6" y="27" width="88" height="46"/>'],
  ['五角星', 'wǔ jiǎo xīng', `<polygon points="${star}"/>`],
  ['心形', 'xīn xíng', '<path d="M50 86 C8 56 14 18 36 20 C45 21 50 29 50 36 C50 29 55 21 64 20 C86 18 92 56 50 86 Z"/>'],
].map(([hz, py, inner]) => { chk(hz, py, 'SHAPES'); return { hz, py, svg: `<svg viewBox="0 0 100 100" width="96" height="96" fill="#3b82f6">${inner}</svg>` }; });
const c38 = {
  id: 'c38', icon: '🎨',
  title: T('Couleurs et formes 颜色和形状', 'Colours and shapes · 颜色和形状', '颜色和形状', 'yán sè hé xíng zhuàng'),
  pfeq: 'Chinois — vocabulaire : couleurs (橙 紫 棕…) et formes géométriques (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['bank', 'colorOf', 'shapeName', 'hearShape', 'bank'] : L === 2 ? ['bank', 'colorOf', 'shapeName', 'shapePick', 'hearShape', 'whichIs'] : ['colorOf', 'shapeName', 'shapePick', 'whichIs', 'hearShape', 'bank']);
    if (t === 'bank') return bankQ(R, COLORS, L);
    if (t === 'colorOf') {
      const x = R.pick(OBJS), c = COLORS.find((z) => z.hz === x.c);
      const o = (z) => (L === 1 ? { hz: z.hz, py: z.py, emoji: z.e } : L === 2 ? { hz: z.hz, py: z.py } : { hz: z.hz });
      return mc(`c38:c:${x.hz}`, H('它是什么颜色的？', 'tā shì shén me yán sè de'), o(c), R.shuffle(COLORS.filter((z) => z !== c)).slice(0, nd(L)).map(o), { stimulus: { emoji: x.e }, say: sayZ(x.hz), cols: 2 });
    }
    if (t === 'whichIs') {
      const c = R.pick(COLORS.filter((z) => OBJS.some((x) => x.c === z.hz))), right = R.pick(OBJS.filter((x) => x.c === c.hz));
      const wrong = []; const seen = new Set([right.e]);
      for (const x of R.shuffle(OBJS.filter((z) => z.c !== c.hz))) { if (seen.has(x.e)) continue; seen.add(x.e); wrong.push({ emoji: x.e }); if (wrong.length === nd(L)) break; }
      return mc(`c38:w:${c.hz}:${right.hz}`, J(H('哪个东西是', 'nǎ gè dōng xi shì'), { hz: c.hz, py: c.py }, { hz: '的？', py: 'de' }), { emoji: right.e }, wrong, { cols: 2 });
    }
    const s = R.pick(SHAPES), others = R.shuffle(SHAPES.filter((x) => x !== s)).slice(0, nd(L));
    const o = (z) => (L < 3 ? { hz: z.hz, py: z.py } : { hz: z.hz });
    if (t === 'shapeName') return mc(`c38:n:${s.hz}`, H('这是什么形状？', 'zhè shì shén me xíng zhuàng'), o(s), others.map(o), { stimulus: { svg: s.svg }, ...(L === 1 ? { say: sayZ(s.hz) } : {}), cols: 2 });
    if (t === 'shapePick') return mc(`c38:p:${s.hz}`, H('哪个是这个形状？', 'nǎ gè shì zhè gè xíng zhuàng'), { svg: s.svg }, others.map((z) => ({ svg: z.svg })), { stimulus: L < 3 ? { hz: s.hz, py: s.py } : { hz: s.hz }, cols: 2 });
    return mc(`c38:h:${s.hz}`, P.hearPic, { svg: s.svg }, others.map((z) => ({ svg: z.svg })), { say: sayZ(s.hz), cols: 2 });
  },
};

// =====================================================================
// c39 动物
// =====================================================================
const ANIMBANK = parseBank(`
熊猫|xióng māo|🐼
大象|dà xiàng|🐘
猴子|hóu zi|🐒
老虎|lǎo hǔ|🐯
狮子|shī zi|🦁
青蛙|qīng wā|🐸
蜜蜂|mì fēng|🐝
蝴蝶|hú dié|🦋
乌龟|wū guī|🐢
长颈鹿|cháng jǐng lù|🦒
蛇|shé|🐍
狐狸|hú li|🦊
鸽子|gē zi|🕊️
老鼠|lǎo shǔ|🐭
螃蟹|páng xiè|🦀
企鹅|qǐ é|🐧
`, 'ANIMBANK');
const CRY = [['狗', 'gǒu', '🐶', '汪汪', 'wāng wāng'], ['猫', 'māo', '🐱', '喵喵', 'miāo miāo'], ['鸭子', 'yā zi', '🦆', '嘎嘎', 'gā gā'], ['青蛙', 'qīng wā', '🐸', '呱呱', 'guā guā'],
  ['羊', 'yáng', '🐑', '咩咩', 'miē miē'], ['牛', 'niú', '🐮', '哞哞', 'mōu mōu'], ['猪', 'zhū', '🐷', '哼哼', 'hēng hēng'], ['公鸡', 'gōng jī', '🐓', '喔喔', 'wō wō'], ['小鸟', 'xiǎo niǎo', '🐦', '叽叽喳喳', 'jī jī zhā zhā']]
  .map(([n, np, e, c, cp]) => { chk(n, np, 'CRY'); chk(c, cp, 'CRY'); return { n, np, e, c, cp }; });
const EAT = [['兔子', 'tù zi', '🐰', '萝卜', 'luó bo', '🥕'], ['猫', 'māo', '🐱', '鱼', 'yú', '🐟'], ['猴子', 'hóu zi', '🐒', '香蕉', 'xiāng jiāo', '🍌'], ['熊猫', 'xióng māo', '🐼', '竹子', 'zhú zi', '🎋'],
  ['狗', 'gǒu', '🐶', '骨头', 'gǔ tou', '🦴'], ['小鸟', 'xiǎo niǎo', '🐦', '虫子', 'chóng zi', '🐛']]
  .map(([n, np, e, f, fp, fe]) => { chk(n, np, 'EAT'); chk(f, fp, 'EAT'); return { n, np, e, f, fp, fe }; });
const c39 = {
  id: 'c39', icon: '🦁',
  title: T('Le monde animal 动物乐园', 'Animal park · 动物乐园', '动物乐园', 'dòng wù lè yuán'),
  pfeq: 'Chinois — vocabulaire : animaux, cris et nourriture (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['bank', 'bank', 'cry', 'hearCry', 'eat'] : L === 2 ? ['bank', 'cry', 'hearCry', 'eat', 'bank'] : ['bank', 'cry', 'hearCry', 'eat', 'bank']);
    if (t === 'bank') return bankQ(R, ANIMBANK, L);
    if (t === 'cry' || t === 'hearCry') {
      const x = R.pick(CRY);
      if (t === 'cry') {
        const o = (z) => (L < 3 ? { hz: z.c, py: z.cp } : { hz: z.c });
        return mc(`c39:c:${x.n}`, H('它怎么叫？', 'tā zěn me jiào'), o(x), R.shuffle(CRY.filter((z) => z !== x)).slice(0, nd(L)).map(o), { stimulus: { emoji: x.e }, cols: 2 });
      }
      return mc(`c39:h:${x.n}`, H('听一听，是谁在叫？', 'tīng yi tīng shì shéi zài jiào'), { emoji: x.e }, R.shuffle(CRY.filter((z) => z !== x)).slice(0, nd(L)).map((z) => ({ emoji: z.e })), { say: sayZ(x.c) });
    }
    const x = R.pick(EAT);
    const o = (z) => (L === 1 ? { hz: z.f, py: z.fp, emoji: z.fe } : L === 2 ? { hz: z.f, py: z.fp } : { hz: z.f });
    const wrong = R.shuffle(EAT.filter((z) => z !== x && !(x.f === '骨头' && z.f === '鱼') && !(x.f === '鱼' && z.f === '骨头') && !(x.f === '虫子' && z.f === '鱼'))).slice(0, nd(L)).map(o);
    return mc(`c39:e:${x.n}`, H('它爱吃什么？', 'tā ài chī shén me'), o(x), wrong, { stimulus: { emoji: x.e }, cols: 2 });
  },
};

// =====================================================================
// c40 家人称呼
// =====================================================================
const KIN = [
  ['爷爷', 'yé ye', '爸爸的爸爸', 'bà ba de bà ba'], ['奶奶', 'nǎi nai', '爸爸的妈妈', 'bà ba de mā ma'],
  ['外公', 'wài gōng', '妈妈的爸爸', 'mā ma de bà ba'], ['外婆', 'wài pó', '妈妈的妈妈', 'mā ma de mā ma'],
  ['伯伯', 'bó bo', '爸爸的哥哥', 'bà ba de gē ge'], ['叔叔', 'shū shu', '爸爸的弟弟', 'bà ba de dì di'],
  ['姑姑', 'gū gu', '爸爸的姐姐', 'bà ba de jiě jie'], ['舅舅', 'jiù jiu', '妈妈的弟弟', 'mā ma de dì di'],
  ['阿姨', 'ā yí', '妈妈的姐姐', 'mā ma de jiě jie'],
].map(([t, tp, d, dp]) => { chk(t, tp, 'KIN'); chk(d, dp, 'KIN'); return { t: { hz: t, py: tp }, d: { hz: d, py: dp } }; });
const c40 = {
  id: 'c40', icon: '👪',
  title: T('Les membres de la famille 家人称呼', 'Family names · 家人称呼', '家人称呼', 'jiā rén chēng hu'),
  pfeq: 'Chinois — vocabulaire : termes de parenté (爷爷 奶奶 外公 外婆 伯伯 叔叔 姑姑 舅舅 阿姨) (2e année)',
  generate(L, R) {
    const pool = L === 1 ? KIN.slice(0, 6) : KIN;
    const k = R.pick(pool);
    const t = R.pick(L === 1 ? ['who', 'desc', 'hearWho'] : ['who', 'desc', 'hearWho', 'hearDesc']);
    const others = R.shuffle(pool.filter((z) => z !== k));
    const oT = (z) => (L < 3 ? z.t : { hz: z.t.hz });
    if (t === 'who') return mc(`c40:w:${k.t.hz}`, H('他是谁？', 'tā shì shéi'), oT(k), others.slice(0, nd(L)).map(oT), { stimulus: { hz: k.d.hz, py: k.d.py }, say: sayZ(k.d.hz), cols: 2 });
    if (t === 'hearWho') return mc(`c40:hw:${k.t.hz}`, H('听一听，他是谁？', 'tīng yi tīng tā shì shéi'), oT(k), others.slice(0, nd(L)).map(oT), { say: sayZ(k.d.hz + '。'), cols: 2 });
    const oD = (z) => (L < 3 ? z.d : { hz: z.d.hz });
    if (t === 'desc') return mc(`c40:d:${k.t.hz}`, H('他是谁的什么人？选对的一句。', 'tā shì shéi de shén me rén xuǎn duì de yí jù'), oD(k), others.slice(0, nd(L)).map(oD), { stimulus: L < 3 ? { hz: k.t.hz, py: k.t.py } : { hz: k.t.hz }, say: sayZ(k.t.hz), cols: 1 });
    return mc(`c40:hd:${k.t.hz}`, H('听一听，他是谁？选对的一句。', 'tīng yi tīng tā shì shéi xuǎn duì de yí jù'), oD(k), others.slice(0, nd(L)).map(oD), { say: sayZ(k.t.hz), cols: 1 });
  },
};

// =====================================================================
// c41 天气和季节
// =====================================================================
const WXBANK = parseBank(`
晴天|qíng tiān|☀️
阴天|yīn tiān|☁️
下雨|xià yǔ|🌧️|rain
打雷|dǎ léi|⛈️|rain
下雪|xià xuě|❄️|snow
刮风|guā fēng|🌬️
彩虹|cǎi hóng|🌈
春天|chūn tiān|🌷
夏天|xià tiān|🍉
秋天|qiū tiān|🍂
冬天|dōng tiān|⛄|snow
`, 'WXBANK');
const WXUSE = parseBank(`
下雨了|xià yǔ le|☂️
太阳很大|tài yáng hěn dà|😎|hot
天很热|tiān hěn rè|🍦|hot
天很冷|tiān hěn lěng|🧥|cold
下大雪了|xià dà xuě le|🧤|cold
天黑了|tiān hēi le|🔦
`, 'WXUSE');
const SEASONS = [['春天', 'chūn tiān'], ['夏天', 'xià tiān'], ['秋天', 'qiū tiān'], ['冬天', 'dōng tiān']];
const sH = (i) => { const s = SEASONS[((i % 4) + 4) % 4]; return H(s[0], s[1]); };
const c41 = {
  id: 'c41', icon: '🌦️',
  title: T('La météo et les saisons 天气和季节', 'Weather and seasons · 天气和季节', '天气和季节', 'tiān qì hé jì jié'),
  pfeq: 'Chinois — vocabulaire : météo, saisons et vêtements (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['bank', 'bank', 'use', 'after'] : L === 2 ? ['bank', 'use', 'after', 'before', 'orderS'] : ['bank', 'use', 'after', 'before', 'orderS', 'use']);
    if (t === 'bank') return bankQ(R, WXBANK, L);
    if (t === 'use') {
      const w = R.pick(WXUSE);
      return mc(`c41:u:${w.hz}`, H('遇到这样的天气，你想要什么？', 'yù dào zhè yàng de tiān qì nǐ xiǎng yào shén me'), { emoji: w.e }, bOthers(R, w, WXUSE, nd(L), { pic: true }).map((x) => ({ emoji: x.e })), { stimulus: L < 3 ? { hz: w.hz, py: w.py } : { hz: w.hz }, say: sayZ(w.hz) });
    }
    if (t === 'orderS') {
      const s = R.int(0, 1), len = L === 2 ? 3 : 4, seq = Array.from({ length: len }, (_, k) => sH(s * (len === 4 ? 0 : 1) + k));
      return { type: 'order', key: `c41:o:${s}:${len}`, prompt: H('听一听，把四季排好。', 'tīng yi tīng bǎ sì jì pái hǎo'), say: sayZ(seq.map((x) => x.hz).join('，')), tiles: seq.map((x) => ({ hz: x.hz, py: x.py })), joiner: ' ' };
    }
    const i = R.int(0, 3), nxt = t === 'after', ans = i + (nxt ? 1 : -1);
    const wrong = [0, 1, 2, 3].filter((x) => x !== (((ans % 4) + 4) % 4) && x !== i);
    const o = (k) => (L < 3 ? sH(k) : { hz: sH(k).hz });
    return mc(`c41:s:${t}:${i}`, J(sH(i), { hz: nxt ? '后面是哪个季节？' : '前面是哪个季节？', py: nxt ? 'hòu miàn shì nǎ gè jì jié' : 'qián miàn shì nǎ gè jì jié' }), o(ans), wrong.map(o).concat(L > 1 ? [o(i)] : []), { cols: 2 });
  },
};

// =====================================================================
// c42 连词成句
// =====================================================================
// tokens separated by "/" in both hanzi and pinyin; punctuation sticks to the token; no pinyin for punctuation
function parseTok(txt, where) {
  return txt.trim().split('\n').map((l, i) => {
    const [a, b] = l.split('|');
    const hz = a.split('/'), py = b.split('/');
    if (hz.length !== py.length) throw new Error(`token count mismatch ${where}:${i}`);
    hz.forEach((h, k) => chk(h, py[k], `${where}:${i}:${k}`));
    return { i, tokens: hz.map((h, k) => ({ hz: h, py: py[k] })), hz: hz.join(''), py: py.join(' ') };
  });
}
const SENT1 = parseTok(`
我/爱/妈妈。|wǒ/ài/mā ma
弟弟/在/玩。|dì di/zài/wán
小鸟/会/飞。|xiǎo niǎo/huì/fēi
我/有/朋友。|wǒ/yǒu/péng you
妹妹/喜欢/小狗。|mèi mei/xǐ huan/xiǎo gǒu
小猫/喝/牛奶。|xiǎo māo/hē/niú nǎi
爸爸/去/上班。|bà ba/qù/shàng bān
我们/在/学校。|wǒ men/zài/xué xiào
月亮/像/小船。|yuè liang/xiàng/xiǎo chuán
奶奶/做/饭。|nǎi nai/zuò/fàn
哥哥/在/看书。|gē ge/zài/kàn shū
鱼/在/水里。|yú/zài/shuǐ lǐ
天上/有/白云。|tiān shàng/yǒu/bái yún
我/会/写字。|wǒ/huì/xiě zì
小狗/在/跑。|xiǎo gǒu/zài/pǎo
我/看/电视。|wǒ/kàn/diàn shì
妈妈/在/洗/衣服。|mā ma/zài/xǐ/yī fu
小鸡/吃/小虫。|xiǎo jī/chī/xiǎo chóng
老师/在/上课。|lǎo shī/zài/shàng kè
爷爷/在/看报。|yé ye/zài/kàn bào
我/有/一本/书。|wǒ/yǒu/yì běn/shū
小猴/爱/吃/香蕉。|xiǎo hóu/ài/chī/xiāng jiāo
花/开/了。|huā/kāi/le
风/吹/树。|fēng/chuī/shù
我/在/家里/画画。|wǒ/zài/jiā lǐ/huà huà
小兔/爱吃/萝卜。|xiǎo tù/ài chī/luó bo
姐姐/会/唱歌。|jiě jie/huì/chàng gē
我们/去/公园。|wǒ men/qù/gōng yuán
小朋友/在/跳舞。|xiǎo péng you/zài/tiào wǔ
爸爸/开/汽车。|bà ba/kāi/qì chē
小熊/喜欢/蜂蜜。|xiǎo xióng/xǐ huan/fēng mì
我/是/小学生。|wǒ/shì/xiǎo xué shēng
我/的/书/很/新。|wǒ/de/shū/hěn/xīn
月亮/在/天上。|yuè liang/zài/tiān shàng
鸭子/在/水里/游。|yā zi/zài/shuǐ lǐ/yóu
弟弟/在/睡觉。|dì di/zài/shuì jiào
小猫/爱/吃鱼。|xiǎo māo/ài/chī yú
哥哥/在/跑步。|gē ge/zài/pǎo bù
太阳/出来/了。|tài yáng/chū lái/le
我/爱/读书。|wǒ/ài/dú shū
`, 'SENT1');
const SENT2 = parseTok(`
小明/和/妹妹/去公园。|xiǎo míng/hé/mèi mei/qù gōng yuán
妈妈/给我/买了/一本书。|mā ma/gěi wǒ/mǎi le/yì běn shū
小鸟/在/树上/唱歌。|xiǎo niǎo/zài/shù shàng/chàng gē
我们/一起/去/游泳。|wǒ men/yì qǐ/qù/yóu yǒng
爸爸/在/厨房/做饭。|bà ba/zài/chú fáng/zuò fàn
弟弟/吃了/两个/苹果。|dì di/chī le/liǎng gè/píng guǒ
今天/天气/真/好。|jīn tiān/tiān qì/zhēn/hǎo
我/喜欢/红色的/气球。|wǒ/xǐ huan/hóng sè de/qì qiú
老师/在/教室里/讲课。|lǎo shī/zài/jiào shì lǐ/jiǎng kè
小朋友们/在/草地上/玩。|xiǎo péng you men/zài/cǎo dì shàng/wán
妹妹/坐在/椅子上/画画。|mèi mei/zuò zài/yǐ zi shàng/huà huà
我/的/书包/是/蓝色的。|wǒ/de/shū bāo/shì/lán sè de
春天/到了/花儿/开了。|chūn tiān/dào le/huā ér/kāi le
小狗/在/院子里/跑。|xiǎo gǒu/zài/yuàn zi lǐ/pǎo
我/想/去/动物园/玩。|wǒ/xiǎng/qù/dòng wù yuán/wán
妈妈/在/商店/买/菜。|mā ma/zài/shāng diàn/mǎi/cài
小猫/躺在/沙发上/睡觉。|xiǎo māo/tǎng zài/shā fā shàng/shuì jiào
我/每天/七点/起床。|wǒ/měi tiān/qī diǎn/qǐ chuáng
爷爷/在/公园里/散步。|yé ye/zài/gōng yuán lǐ/sàn bù
夏天/到了/天气/很热。|xià tiān/dào le/tiān qì/hěn rè
小鱼/在/河里/游来游去。|xiǎo yú/zài/hé lǐ/yóu lái yóu qù
我/用/铅笔/写字。|wǒ/yòng/qiān bǐ/xiě zì
同学们/在/操场上/跑步。|tóng xué men/zài/cāo chǎng shàng/pǎo bù
姐姐/给/我/讲/故事。|jiě jie/gěi/wǒ/jiǎng/gù shi
冬天/到了/下雪了。|dōng tiān/dào le/xià xuě le
小明/的/帽子/是/黄色的。|xiǎo míng/de/mào zi/shì/huáng sè de
我们/都/爱/祖国。|wǒ men/dōu/ài/zǔ guó
天上/飘着/白云。|tiān shàng/piāo zhe/bái yún
大象/用/鼻子/喝水。|dà xiàng/yòng/bí zi/hē shuǐ
小蜜蜂/在/花丛中/采蜜。|xiǎo mì fēng/zài/huā cóng zhōng/cǎi mì
我/看见/一只/小松鼠。|wǒ/kàn jiàn/yì zhī/xiǎo sōng shǔ
哥哥/会/骑/自行车。|gē ge/huì/qí/zì xíng chē
弟弟/正在/客厅里/看书。|dì di/zhèng zài/kè tīng lǐ/kàn shū
爸爸/下班/回到/家里。|bà ba/xià bān/huí dào/jiā lǐ
我/最/喜欢/吃/饺子。|wǒ/zuì/xǐ huan/chī/jiǎo zi
`, 'SENT2');
const SENT3 = parseTok(`
下雨了，/小明/打着/红雨伞/去/上学。|xià yǔ le/xiǎo míng/dǎ zhe/hóng yǔ sǎn/qù/shàng xué
秋天到了，/树叶/变黄了，/一片一片/落下来。|qiū tiān dào le/shù yè/biàn huáng le/yí piàn yí piàn/luò xià lái
妈妈/在/厨房里/给我/做/好吃的/饭菜。|mā ma/zài/chú fáng lǐ/gěi wǒ/zuò/hǎo chī de/fàn cài
我们/在/公园里/放/红色的/大风筝。|wǒ men/zài/gōng yuán lǐ/fàng/hóng sè de/dà fēng zheng
小白兔/爱吃/胡萝卜/和/新鲜的/青菜。|xiǎo bái tù/ài chī/hú luó bo/hé/xīn xiān de/qīng cài
太阳/从/东边/慢慢/升起来了。|tài yáng/cóng/dōng biān/màn màn/shēng qǐ lái le
放学后，/我/和/同学们/一起/踢足球。|fàng xué hòu/wǒ/hé/tóng xué men/yì qǐ/tī zú qiú
夜晚，/天上/有/很多/亮晶晶的/星星。|yè wǎn/tiān shàng/yǒu/hěn duō/liàng jīng jīng de/xīng xing
我/的/好朋友/小华/很爱/帮助/别人。|wǒ/de/hǎo péng you/xiǎo huá/hěn ài/bāng zhù/bié ren
周末，/我们/全家/去/动物园/看/大象。|zhōu mò/wǒ men/quán jiā/qù/dòng wù yuán/kàn/dà xiàng
我/和/爸爸/去/海边/玩/沙子。|wǒ/hé/bà ba/qù/hǎi biān/wán/shā zi
早上，/我/和/妈妈/一起/去/菜市场。|zǎo shang/wǒ/hé/mā ma/yì qǐ/qù/cài shì chǎng
春天来了，/小草/从/土里/钻出来。|chūn tiān lái le/xiǎo cǎo/cóng/tǔ lǐ/zuān chū lái
小明/不小心/摔倒了，/同学们/马上/扶起/他。|xiǎo míng/bù xiǎo xīn/shuāi dǎo le/tóng xué men/mǎ shàng/fú qǐ/tā
晚上，/爸爸/给我/讲了/一个/有趣的/故事。|wǎn shang/bà ba/gěi wǒ/jiǎng le/yí gè/yǒu qù de/gù shi
小蝌蚪/慢慢/长大/变成了/小青蛙。|xiǎo kē dǒu/màn màn/zhǎng dà/biàn chéng le/xiǎo qīng wā
下课了，/同学们/都/跑到/操场上/玩。|xià kè le/tóng xué men/dōu/pǎo dào/cāo chǎng shàng/wán
我/的/书包里/有/一个/文具盒。|wǒ/de/shū bāo lǐ/yǒu/yí gè/wén jù hé
小花猫/抓到了/一只/调皮的/小老鼠。|xiǎo huā māo/zhuā dào le/yì zhī/tiáo pí de/xiǎo lǎo shǔ
大雨/过后，/天空/出现了/美丽的/彩虹。|dà yǔ/guò hòu/tiān kōng/chū xiàn le/měi lì de/cǎi hóng
过年了，/我们/全家/围坐在/一起/包饺子。|guò nián le/wǒ men/quán jiā/wéi zuò zài/yì qǐ/bāo jiǎo zi
小猴子/爬到/高高的/树上/摘/桃子。|xiǎo hóu zi/pá dào/gāo gāo de/shù shàng/zhāi/táo zi
森林里/住着/许多/可爱的/小动物。|sēn lín lǐ/zhù zhe/xǔ duō/kě ài de/xiǎo dòng wù
星期天，/我/和/弟弟/去/爷爷家/玩。|xīng qī tiān/wǒ/hé/dì di/qù/yé ye jiā/wán
月亮/升起来了，/星星/也/出来了。|yuè liang/shēng qǐ lái le/xīng xing/yě/chū lái le
`, 'SENT3');
const c42 = {
  id: 'c42', icon: '🧵',
  title: T('Faire une phrase 连词成句', 'Build a sentence · 连词成句', '连词成句', 'lián cí chéng jù'),
  pfeq: 'Chinois — écriture : remettre les mots dans l’ordre pour faire une phrase (2e année)',
  generate(L, R) {
    const s = R.pick(L === 1 ? SENT1 : L === 2 ? SENT2 : SENT3);
    return { type: 'order', key: `c42:${L}:${s.i}`, prompt: H('听一听，把词排成一句话。', 'tīng yi tīng bǎ cí pái chéng yí jù huà'), say: sayZ(s.hz),
      tiles: s.tokens.map((t) => (L < 3 ? { hz: t.hz, py: t.py } : { hz: t.hz })), joiner: '' };
  },
};

// =====================================================================
// c43 标点符号
// =====================================================================
const PUNCT_SENT = `
我是小明|wǒ shì xiǎo míng|。
今天天气很好|jīn tiān tiān qì hěn hǎo|。
妈妈在做饭|mā ma zài zuò fàn|。
小鸟在树上唱歌|xiǎo niǎo zài shù shàng chàng gē|。
我家有四口人|wǒ jiā yǒu sì kǒu rén|。
弟弟在睡觉|dì di zài shuì jiào|。
我喜欢吃苹果|wǒ xǐ huan chī píng guǒ|。
春天来了|chūn tiān lái le|。
爸爸去上班|bà ba qù shàng bān|。
秋天的叶子是黄色的|qiū tiān de yè zi shì huáng sè de|。
你叫什么名字|nǐ jiào shén me míng zi|？
你几岁了|nǐ jǐ suì le|？
你吃饭了吗|nǐ chī fàn le ma|？
他是谁|tā shì shéi|？
你喜欢什么颜色|nǐ xǐ huan shén me yán sè|？
今天是星期几|jīn tiān shì xīng qī jǐ|？
你在做什么|nǐ zài zuò shén me|？
这是你的书包吗|zhè shì nǐ de shū bāo ma|？
你为什么哭了|nǐ wèi shén me kū le|？
太好了|tài hǎo le|！
真漂亮|zhēn piào liang|！
小心|xiǎo xīn|！
快跑|kuài pǎo|！
加油|jiā yóu|！
你真棒|nǐ zhēn bàng|！
这朵花多香啊|zhè duǒ huā duō xiāng a|！
生日快乐|shēng rì kuài lè|！
`.trim().split('\n').map((l) => { const [hz, py, p] = l.split('|'); chk(hz, py, 'PUNCT'); return { hz, py, p }; });
const PNAMES = { '。': ['句号', 'jù hào'], '？': ['问号', 'wèn hào'], '！': ['感叹号', 'gǎn tàn hào'], '，': ['逗号', 'dòu hào'] };
const CLAUSES = `
天/黑了//我们/回家吧|tiān/hēi le//wǒ men/huí jiā ba
下雨了//我/带着/雨伞|xià yǔ le//wǒ/dài zhe/yǔ sǎn
春天来了//花/开了|chūn tiān lái le//huā/kāi le
妈妈/去买菜//我/在家/看书|mā ma/qù mǎi cài//wǒ/zài jiā/kàn shū
小明/喜欢/跑步//小红/喜欢/跳绳|xiǎo míng/xǐ huan/pǎo bù//xiǎo hóng/xǐ huan/tiào shéng
今天/很冷//我/穿上/大衣|jīn tiān/hěn lěng//wǒ/chuān shàng/dà yī
雪停了//我们/去/玩雪|xuě tíng le//wǒ men/qù/wán xuě
太阳/出来了//天/亮了|tài yáng/chū lái le//tiān/liàng le
弟弟/哭了//妈妈/抱起/他|dì di/kū le//mā ma/bào qǐ/tā
我/吃了/饭//就/去/上学|wǒ/chī le/fàn//jiù/qù/shàng xué
`.trim().split('\n').map((l, i) => {
  const [a, b] = l.split('|');
  const ha = a.split('//'), pb = b.split('//');
  const toks = [];
  ha.forEach((cl, ci) => { const hs = cl.split('/'), ps = pb[ci].split('/'); hs.forEach((h, k) => { chk(h, ps[k], 'CLAUSES'); toks.push({ hz: h, py: ps[k], end: k === hs.length - 1 && ci === 0 }); }); });
  return { i, toks, cut: toks.findIndex((t) => t.end) };
});
const withComma = (c, j, tail) => J(...c.toks.flatMap((t, k) => [{ hz: t.hz, py: t.py }, ...(k === j ? ['，'] : [])]), tail);
const c43 = {
  id: 'c43', icon: '❗',
  title: T('Les signes de ponctuation 标点符号', 'Punctuation · 标点符号', '标点符号', 'biāo diǎn fú hào'),
  pfeq: 'Chinois — écriture : 。 ， ？ ！ (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['end', 'end', 'name', 'unname'] : L === 2 ? ['end', 'name', 'unname', 'correct', 'correct'] : ['end', 'correct', 'comma', 'comma', 'name', 'correct']);
    if (t === 'end' || t === 'correct') {
      const s = R.pick(PUNCT_SENT);
      if (t === 'end') {
        const wrong = R.shuffle(['。', '？', '！', ...(L === 3 ? ['，'] : [])].filter((x) => x !== s.p)).slice(0, L === 3 ? 3 : 2);
        return mc(`c43:e:${s.hz}`, H('句子的最后，用哪个标点？', 'jù zi de zuì hòu yòng nǎ gè biāo diǎn'), { text: s.p }, wrong.map((x) => ({ text: x })),
          { stimulus: L < 3 ? { hz: s.hz + '＿', py: s.py } : { hz: s.hz + '＿' }, ...(L === 1 ? { say: sayZ(s.hz + s.p) } : {}), cols: 4 });
      }
      const wrong = R.shuffle(['。', '？', '！', '，'].filter((x) => x !== s.p)).slice(0, nd(L));
      const o = (p) => (L < 3 ? { hz: s.hz + p, py: s.py } : { hz: s.hz + p });
      return mc(`c43:c:${s.hz}`, H('哪一句话的标点是对的？', 'nǎ yí jù huà de biāo diǎn shì duì de'), o(s.p), wrong.map(o), { ...(L === 1 ? { say: sayZ(s.hz + s.p) } : {}), cols: 2 });
    }
    if (t === 'comma') {
      const c = R.pick(CLAUSES), n = c.toks.length;
      const wrongJ = R.shuffle([...Array(n - 1).keys()].filter((j) => j !== c.cut)).slice(0, nd(L));
      return mc(`c43:m:${c.i}`, H('逗号应该放在哪里？', 'dòu hào yīng gāi fàng zài nǎ lǐ'), withComma(c, c.cut, '。'), wrongJ.map((j) => withComma(c, j, '。')), { cols: 1, allow2: true });
    }
    const ps = ['。', '？', '！', '，'], p = R.pick(ps);
    if (t === 'name') {
      const wrong = R.shuffle(ps.filter((x) => x !== p)).slice(0, nd(L));
      return mc(`c43:n:${p}`, H('这是什么标点？', 'zhè shì shén me biāo diǎn'), H(...PNAMES[p]), wrong.map((x) => H(...PNAMES[x])), { stimulus: { text: p }, cols: 2 });
    }
    const wrong = R.shuffle(ps.filter((x) => x !== p)).slice(0, nd(L));
    return mc(`c43:u:${p}`, H('哪个是这个标点？', 'nǎ gè shì zhè gè biāo diǎn'), { text: p }, wrong.map((x) => ({ text: x })), { stimulus: { hz: PNAMES[p][0], py: PNAMES[p][1] }, say: sayZ(PNAMES[p][0]), cols: 4 });
  },
};

// =====================================================================
// c44 古诗（二） / c45 儿歌（二）
// =====================================================================
function parseL(arr, where) {
  return arr.map((s, i) => {
    const [hz, py] = s.split('|').map((x) => x.trim());
    chk(hz, py, `${where}:${i}`);
    return { hz, py, chars: [...hz].map((c, k) => ({ hz: c, py: py.split(' ')[k] })) };
  });
}
const AU2 = { 李白: 'lǐ bái', 李峤: 'lǐ qiáo', 杜甫: 'dù fǔ', 柳宗元: 'liǔ zōng yuán', 白居易: 'bái jū yì', 邵雍: 'shào yōng', 杜牧: 'dù mù', 王维: 'wáng wéi', 孟浩然: 'mèng hào rán', 骆宾王: 'luò bīn wáng' };
for (const [k, v] of Object.entries(AU2)) chk(k, v, 'AU2');
const mkTexts = (arr, kind) => arr.map((t) => { chk(t.t, t.tp, 'title ' + t.t); return { id: t.id, t: t.t, tp: t.tp, a: t.a || '', e: t.e, lines: parseL(t.L, t.id), kind }; });
const POEMS2 = mkTexts([
  { id: 'q1', t: '赠汪伦', tp: 'zèng wāng lún', a: '李白', e: '🛶', L: ['李白乘舟将欲行|lǐ bái chéng zhōu jiāng yù xíng', '忽闻岸上踏歌声|hū wén àn shàng tà gē shēng', '桃花潭水深千尺|táo huā tán shuǐ shēn qiān chǐ', '不及汪伦送我情|bù jí wāng lún sòng wǒ qíng'] },
  { id: 'q2', t: '风', tp: 'fēng', a: '李峤', e: '🌬️', L: ['解落三秋叶|jiě luò sān qiū yè', '能开二月花|néng kāi èr yuè huā', '过江千尺浪|guò jiāng qiān chǐ làng', '入竹万竿斜|rù zhú wàn gān xié'] },
  { id: 'q3', t: '绝句', tp: 'jué jù', a: '杜甫', e: '🐦', L: ['两个黄鹂鸣翠柳|liǎng gè huáng lí míng cuì liǔ', '一行白鹭上青天|yì háng bái lù shàng qīng tiān', '窗含西岭千秋雪|chuāng hán xī lǐng qiān qiū xuě', '门泊东吴万里船|mén bó dōng wú wàn lǐ chuán'] },
  { id: 'q4', t: '江雪', tp: 'jiāng xuě', a: '柳宗元', e: '🎣', L: ['千山鸟飞绝|qiān shān niǎo fēi jué', '万径人踪灭|wàn jìng rén zōng miè', '孤舟蓑笠翁|gū zhōu suō lì wēng', '独钓寒江雪|dú diào hán jiāng xuě'] },
  { id: 'q5', t: '草', tp: 'cǎo', a: '白居易', e: '🌱', L: ['离离原上草|lí lí yuán shàng cǎo', '一岁一枯荣|yí suì yì kū róng', '野火烧不尽|yě huǒ shāo bú jìn', '春风吹又生|chūn fēng chuī yòu shēng'] },
  { id: 'q6', t: '山村咏怀', tp: 'shān cūn yǒng huái', a: '邵雍', e: '🏘️', L: ['一去二三里|yí qù èr sān lǐ', '烟村四五家|yān cūn sì wǔ jiā', '亭台六七座|tíng tái liù qī zuò', '八九十枝花|bā jiǔ shí zhī huā'] },
  { id: 'q7', t: '夜宿山寺', tp: 'yè sù shān sì', a: '李白', e: '🌟', L: ['危楼高百尺|wēi lóu gāo bǎi chǐ', '手可摘星辰|shǒu kě zhāi xīng chén', '不敢高声语|bù gǎn gāo shēng yǔ', '恐惊天上人|kǒng jīng tiān shàng rén'] },
  { id: 'q8', t: '古朗月行', tp: 'gǔ lǎng yuè xíng', a: '李白', e: '🌙', L: ['小时不识月|xiǎo shí bù shí yuè', '呼作白玉盘|hū zuò bái yù pán', '又疑瑶台镜|yòu yí yáo tái jìng', '飞在青云端|fēi zài qīng yún duān'] },
], 'poem');
const RHYMES2 = mkTexts([
  { id: 'y1', t: '洗手歌', tp: 'xǐ shǒu gē', e: '🧼', L: ['小手小手洗一洗|xiǎo shǒu xiǎo shǒu xǐ yi xǐ', '搓搓手心和手背|cuō cuo shǒu xīn hé shǒu bèi', '冲走泡泡擦干净|chōng zǒu pào pao cā gān jìng', '干干净净真开心|gān gān jìng jìng zhēn kāi xīn'] },
  { id: 'y2', t: '红绿灯', tp: 'hóng lǜ dēng', e: '🚦', L: ['红灯停来绿灯行|hóng dēng tíng lái lǜ dēng xíng', '黄灯亮了等一等|huáng dēng liàng le děng yi děng', '过马路时要看灯|guò mǎ lù shí yào kàn dēng', '安全回家妈妈笑|ān quán huí jiā mā ma xiào'] },
  { id: 'y3', t: '小蜗牛', tp: 'xiǎo wō niú', e: '🐌', L: ['小小蜗牛慢慢爬|xiǎo xiǎo wō niú màn màn pá', '背着房子去哪儿|bēi zhe fáng zi qù nǎ ér', '爬呀爬呀爬上树|pá ya pá ya pá shàng shù', '太阳公公笑哈哈|tài yáng gōng gong xiào hā hā'] },
  { id: 'y4', t: '好朋友', tp: 'hǎo péng you', e: '🤝', L: ['你拉着我我拉着你|nǐ lā zhe wǒ wǒ lā zhe nǐ', '我们一起去玩耍|wǒ men yì qǐ qù wán shuǎ', '分享玩具分享笑|fēn xiǎng wán jù fēn xiǎng xiào', '好朋友手拉手|hǎo péng you shǒu lā shǒu'] },
  { id: 'y5', t: '四季歌', tp: 'sì jì gē', e: '🍁', L: ['春天花儿红|chūn tiān huā ér hóng', '夏天树叶绿|xià tiān shù yè lǜ', '秋天果子黄|qiū tiān guǒ zi huáng', '冬天雪花白|dōng tiān xuě huā bái'] },
  { id: 'y6', t: '小蚂蚁', tp: 'xiǎo mǎ yǐ', e: '🐜', L: ['小小蚂蚁力气大|xiǎo xiǎo mǎ yǐ lì qi dà', '搬着食物回家去|bān zhe shí wù huí jiā qù', '排好队伍慢慢走|pái hǎo duì wu màn màn zǒu', '大家一起不怕累|dà jiā yì qǐ bú pà lèi'] },
  { id: 'y7', t: '小汽车', tp: 'xiǎo qì chē', e: '🚗', L: ['小汽车嘀嘀嘀|xiǎo qì chē dī dī dī', '跑得快跑得稳|pǎo de kuài pǎo de wěn', '载着爸爸和妈妈|zài zhe bà ba hé mā ma', '去公园去海边|qù gōng yuán qù hǎi biān'] },
  { id: 'y8', t: '小书包', tp: 'xiǎo shū bāo', e: '🎒', L: ['我有一个小书包|wǒ yǒu yí gè xiǎo shū bāo', '里面有书也有笔|lǐ miàn yǒu shū yě yǒu bǐ', '每天背着去上学|měi tiān bēi zhe qù shàng xué', '回家放好不丢掉|huí jiā fàng hǎo bù diū diào'] },
], 'rhyme');
const allChars = (texts) => texts.flatMap((t) => t.lines.flatMap((l) => l.chars));
function textUnit(id, icon, title, pfeq, texts) {
  const CH_ALL = allChars(texts);
  const O = (l, L) => (L < 3 ? { hz: l.hz, py: l.py } : { hz: l.hz });
  const wrongLines = (R, t, exclude, n) => {
    const len = exclude[exclude.length - 1].chars.length;
    const same = (l) => l.chars.length === len;
    const own = R.shuffle(t.lines.filter((l) => !exclude.includes(l) && same(l)));
    const others = R.shuffle(texts.filter((x) => x !== t).flatMap((x) => x.lines).filter(same));
    const pool = [...own.slice(0, Math.max(1, n - 1)), ...others];
    if (pool.length < n) pool.push(...R.shuffle([...t.lines, ...texts.flatMap((x) => x.lines)].filter((l) => !exclude.includes(l) && !pool.includes(l))).sort((a, b) => Math.abs(a.chars.length - len) - Math.abs(b.chars.length - len)));
    return pool.slice(0, n);
  };
  const T_ = {
    heard: (R, L, t) => { const i = R.int(0, 3), l = t.lines[i]; return mc(`${id}:h:${t.id}:${i}`, H('听一听，你听到的是哪一句？', 'tīng yi tīng nǐ tīng dào de shì nǎ yí jù'), O(l, L), t.lines.filter((x) => x !== l).slice(0, 2).map((x) => O(x, L)), { say: sayZ(l.hz), cols: 1 }); },
    next: (R, L, t) => {
      const i = R.int(0, 2), cur = t.lines[i], nxt = t.lines[i + 1], n = L === 3 ? 3 : 2;
      return mc(`${id}:n:${t.id}:${i}`, H('下一句是什么？', 'xià yí jù shì shén me'), O(nxt, L), wrongLines(R, t, [cur, nxt], n).map((x) => O(x, L)), { stimulus: { hz: cur.hz, py: cur.py }, say: sayZ(cur.hz), cols: 1 });
    },
    prev: (R, L, t) => {
      const i = R.int(1, 3), cur = t.lines[i], pv = t.lines[i - 1];
      return mc(`${id}:p:${t.id}:${i}`, H('上一句是什么？', 'shàng yí jù shì shén me'), O(pv, L), wrongLines(R, t, [cur, pv], 3).map((x) => O(x, L)), { stimulus: { hz: cur.hz, py: cur.py }, say: sayZ(cur.hz), cols: 1 });
    },
    pic: (R, L, t) => {
      const i = R.int(0, 3), l = t.lines[i], w = R.sample(texts.filter((x) => x !== t), 2);
      return mc(`${id}:e:${t.id}:${i}`, t.kind === 'poem' ? H('哪张图和这首诗有关？', 'nǎ zhāng tú hé zhè shǒu shī yǒu guān') : H('哪张图和这首儿歌有关？', 'nǎ zhāng tú hé zhè shǒu ér gē yǒu guān'), { emoji: t.e }, w.map((x) => ({ emoji: x.e })), { stimulus: { hz: l.hz, py: l.py }, say: sayZ(l.hz), cols: 3 });
    },
    title: (R, L, t) => {
      const w = R.sample(texts.filter((x) => x !== t), 2);
      return mc(`${id}:t:${t.id}`, H('哪张图和它有关？', 'nǎ zhāng tú hé tā yǒu guān'), { emoji: t.e }, w.map((x) => ({ emoji: x.e })), { stimulus: { hz: t.t, py: t.tp }, say: sayZ(t.t), cols: 3 });
    },
    blank: (R, L, t) => {
      const i = R.int(0, 3), l = t.lines[i], k = R.int(0, l.chars.length - 1), c = l.chars[k];
      const wrong = [], seen = new Set([c.hz, c.py, ...l.chars.map((z) => z.hz)]);
      for (const x of R.shuffle(CH_ALL)) { if (seen.has(x.hz) || seen.has(x.py)) continue; seen.add(x.hz); seen.add(x.py); wrong.push(x); if (wrong.length === nd(L)) break; }
      const shown = l.chars.map((x, j) => (j === k ? '＿' : x.hz)).join(''), shownPy = l.chars.filter((_, j) => j !== k).map((x) => x.py).join(' ');
      const o = (x) => (L < 3 ? { hz: x.hz, py: x.py } : { hz: x.hz });
      return mc(`${id}:b:${t.id}:${i}:${k}`, H('少了哪个字？', 'shǎo le nǎ gè zì'), o(c), wrong.map(o), { stimulus: L < 3 ? { hz: shown, py: shownPy } : { hz: shown }, ...(L < 3 ? { say: sayZ(l.hz) } : {}), cols: 4 });
    },
    author: (R, L, t) => {
      const wrong = R.shuffle(Object.keys(AU2).filter((n) => n !== t.a)).slice(0, nd(L));
      return mc(`${id}:a:${t.id}`, H('这首诗是谁写的？', 'zhè shǒu shī shì shéi xiě de'), H(t.a, AU2[t.a]), wrong.map((n) => H(n, AU2[n])), { stimulus: { hz: t.t, py: t.tp }, say: sayZ(t.t), cols: 2 });
    },
    order: (R, L, t) => ({ type: 'order', key: `${id}:o:${t.id}`, prompt: H('把句子按顺序排好。', 'bǎ jù zi àn shùn xù pái hǎo'), say: sayZ(t.lines.map((l) => l.hz).join('，')), tiles: t.lines.map((l) => O(l, L)), joiner: ' ' }),
  };
  const isPoem = texts[0].kind === 'poem';
  const LV = isPoem
    ? { 1: ['heard', 'next', 'title', 'pic'], 2: ['next', 'blank', 'author', 'heard', 'title', 'blank'], 3: ['order', 'blank', 'next', 'prev', 'author', 'blank'] }
    : { 1: ['heard', 'next', 'title', 'pic'], 2: ['next', 'blank', 'heard', 'title', 'blank'], 3: ['order', 'blank', 'next', 'prev', 'blank', 'prev'] };
  return { id, icon, title, pfeq, generate(L, R) { return T_[R.pick(LV[L])](R, L, R.pick(texts)); } };
}
const c44 = textUnit('c44', '📜', T('Poèmes anciens (2) 古诗', 'Classic poems 2 · 古诗（二）', '古诗（二）', 'gǔ shī èr'),
  'Chinois — lecture : poèmes classiques supplémentaires (赠汪伦, 风, 绝句, 江雪, 草, 山村咏怀, 夜宿山寺, 古朗月行) (2e année)', POEMS2);
const c45 = textUnit('c45', '🎵', T('Comptines (2) 儿歌', 'Nursery rhymes 2 · 儿歌（二）', '儿歌（二）', 'ér gē èr'),
  'Chinois — lecture : comptines originales (洗手歌, 红绿灯, 小蜗牛, 好朋友, 四季歌, 小蚂蚁, 小汽车, 小书包) (2e année)', RHYMES2);

// =====================================================================
// c46 小短文
// =====================================================================
const hp = (s) => { const [hz, py] = s.split('|'); chk(hz, py, 'STORY ' + hz); return { hz, py }; };
const STORY = [
  { id: 's1', lv: 1, sents: ['小明有一只小狗。|xiǎo míng yǒu yì zhī xiǎo gǒu', '小狗是白色的。|xiǎo gǒu shì bái sè de', '他们每天一起去公园玩。|tā men měi tiān yì qǐ qù gōng yuán wán'],
    qs: [['小明有什么？|xiǎo míng yǒu shén me', '小狗|xiǎo gǒu', '小猫|xiǎo māo;小鸟|xiǎo niǎo;小鱼|xiǎo yú'], ['小狗是什么颜色的？|xiǎo gǒu shì shén me yán sè de', '白色|bái sè', '黑色|hēi sè;黄色|huáng sè;红色|hóng sè'], ['他们去哪里玩？|tā men qù nǎ lǐ wán', '公园|gōng yuán', '学校|xué xiào;商店|shāng diàn;海边|hǎi biān']] },
  { id: 's2', lv: 1, sents: ['今天下雨了。|jīn tiān xià yǔ le', '妈妈给我一把红伞。|mā ma gěi wǒ yì bǎ hóng sǎn', '我打着伞去上学。|wǒ dǎ zhe sǎn qù shàng xué'],
    qs: [['今天天气怎么样？|jīn tiān tiān qì zěn me yàng', '下雨|xià yǔ', '下雪|xià xuě;晴天|qíng tiān;刮风|guā fēng'], ['妈妈给我什么？|mā ma gěi wǒ shén me', '一把红伞|yì bǎ hóng sǎn', '一本书|yì běn shū;一个球|yí gè qiú;一件衣服|yí jiàn yī fu'], ['我去哪里？|wǒ qù nǎ lǐ', '学校|xué xiào', '公园|gōng yuán;医院|yī yuàn;超市|chāo shì']] },
  { id: 's3', lv: 1, sents: ['小鸟在树上唱歌。|xiǎo niǎo zài shù shàng chàng gē', '小鱼在水里游。|xiǎo yú zài shuǐ lǐ yóu', '小花在草地上笑。|xiǎo huā zài cǎo dì shàng xiào'],
    qs: [['谁在树上唱歌？|shéi zài shù shàng chàng gē', '小鸟|xiǎo niǎo', '小鱼|xiǎo yú;小花|xiǎo huā;小狗|xiǎo gǒu'], ['小鱼在哪里游？|xiǎo yú zài nǎ lǐ yóu', '水里|shuǐ lǐ', '树上|shù shàng;草地上|cǎo dì shàng;天上|tiān shàng']] },
  { id: 's4', lv: 1, sents: ['我家有四口人。|wǒ jiā yǒu sì kǒu rén', '有爸爸、妈妈、姐姐和我。|yǒu bà ba mā ma jiě jie hé wǒ', '姐姐喜欢画画。|jiě jie xǐ huan huà huà'],
    qs: [['我家有几口人？|wǒ jiā yǒu jǐ kǒu rén', '四口人|sì kǒu rén', '三口人|sān kǒu rén;五口人|wǔ kǒu rén;六口人|liù kǒu rén'], ['谁喜欢画画？|shéi xǐ huan huà huà', '姐姐|jiě jie', '爸爸|bà ba;妈妈|mā ma;弟弟|dì di']] },
  { id: 's5', lv: 2, sents: ['星期六，爸爸带我去海边。|xīng qī liù bà ba dài wǒ qù hǎi biān', '我们在沙滩上玩球。|wǒ men zài shā tān shàng wán qiú', '晚上，我们吃了好吃的鱼。|wǎn shang wǒ men chī le hǎo chī de yú'],
    qs: [['他们星期几去海边？|tā men xīng qī jǐ qù hǎi biān', '星期六|xīng qī liù', '星期一|xīng qī yī;星期三|xīng qī sān;星期日|xīng qī rì'], ['他们在沙滩上做什么？|tā men zài shā tān shàng zuò shén me', '玩球|wán qiú', '睡觉|shuì jiào;画画|huà huà;看书|kàn shū'], ['晚上他们吃了什么？|wǎn shang tā men chī le shén me', '鱼|yú', '面包|miàn bāo;苹果|píng guǒ;米饭|mǐ fàn']] },
  { id: 's6', lv: 2, sents: ['小兔子饿了。|xiǎo tù zi è le', '它找到一根大萝卜。|tā zhǎo dào yì gēn dà luó bo', '它把萝卜分给小熊一半。|tā bǎ luó bo fēn gěi xiǎo xióng yí bàn'],
    qs: [['小兔子找到了什么？|xiǎo tù zi zhǎo dào le shén me', '大萝卜|dà luó bo', '大苹果|dà píng guǒ;大西瓜|dà xī guā;大鱼|dà yú'], ['它把萝卜分给了谁？|tā bǎ luó bo fēn gěi le shéi', '小熊|xiǎo xióng', '小猫|xiǎo māo;小狗|xiǎo gǒu;小鸟|xiǎo niǎo'], ['小兔子怎么了？|xiǎo tù zi zěn me le', '它饿了|tā è le', '它冷了|tā lěng le;它困了|tā kùn le;它累了|tā lèi le']] },
  { id: 's7', lv: 2, sents: ['秋天到了。|qiū tiān dào le', '树叶黄了，一片一片落下来。|shù yè huáng le yí piàn yí piàn luò xià lái', '小朋友们在树下捡树叶。|xiǎo péng you men zài shù xià jiǎn shù yè'],
    qs: [['现在是什么季节？|xiàn zài shì shén me jì jié', '秋天|qiū tiān', '春天|chūn tiān;夏天|xià tiān;冬天|dōng tiān'], ['树叶是什么颜色的？|shù yè shì shén me yán sè de', '黄色|huáng sè', '蓝色|lán sè;紫色|zǐ sè;白色|bái sè'], ['小朋友们在做什么？|xiǎo péng you men zài zuò shén me', '捡树叶|jiǎn shù yè', '打雪仗|dǎ xuě zhàng;游泳|yóu yǒng;吃雪糕|chī xuě gāo']] },
  { id: 's8', lv: 2, sents: ['今天是妈妈的生日。|jīn tiān shì mā ma de shēng rì', '我给妈妈画了一幅画。|wǒ gěi mā ma huà le yì fú huà', '妈妈很高兴，亲了我一下。|mā ma hěn gāo xìng qīn le wǒ yí xià'],
    qs: [['今天是谁的生日？|jīn tiān shì shéi de shēng rì', '妈妈|mā ma', '爸爸|bà ba;姐姐|jiě jie;奶奶|nǎi nai'], ['我送给妈妈什么？|wǒ sòng gěi mā ma shén me', '一幅画|yì fú huà', '一本书|yì běn shū;一束花|yí shù huā;一个蛋糕|yí gè dàn gāo'], ['妈妈怎么样？|mā ma zěn me yàng', '很高兴|hěn gāo xìng', '很生气|hěn shēng qì;很难过|hěn nán guò;很害怕|hěn hài pà']] },
  { id: 's9', lv: 3, sents: ['天黑了，小猫还没有回家。|tiān hēi le xiǎo māo hái méi yǒu huí jiā', '小狗在门口等它。|xiǎo gǒu zài mén kǒu děng tā', '过了一会儿，小猫跑回来了，它的嘴里有一条小鱼。|guò le yí huì ér xiǎo māo pǎo huí lái le tā de zuǐ lǐ yǒu yì tiáo xiǎo yú', '小狗和小猫一起吃了鱼。|xiǎo gǒu hé xiǎo māo yì qǐ chī le yú'],
    qs: [['谁在门口等小猫？|shéi zài mén kǒu děng xiǎo māo', '小狗|xiǎo gǒu', '小鸟|xiǎo niǎo;妈妈|mā ma;弟弟|dì di'], ['小猫的嘴里有什么？|xiǎo māo de zuǐ lǐ yǒu shén me', '一条小鱼|yì tiáo xiǎo yú', '一只小鸟|yì zhī xiǎo niǎo;一个苹果|yí gè píng guǒ;一块面包|yí kuài miàn bāo'], ['它们一起做了什么？|tā men yì qǐ zuò le shén me', '吃鱼|chī yú', '睡觉|shuì jiào;玩球|wán qiú;唱歌|chàng gē']] },
  { id: 's10', lv: 3, sents: ['我有一个好朋友，他叫小华。|wǒ yǒu yí gè hǎo péng you tā jiào xiǎo huá', '小华很爱帮助别人。|xiǎo huá hěn ài bāng zhù bié ren', '下雨了，他把伞借给了同学。|xià yǔ le tā bǎ sǎn jiè gěi le tóng xué', '他自己跑回了家。|tā zì jǐ pǎo huí le jiā'],
    qs: [['我的好朋友叫什么？|wǒ de hǎo péng you jiào shén me', '小华|xiǎo huá', '小明|xiǎo míng;小美|xiǎo měi;小红|xiǎo hóng'], ['小华把什么借给了同学？|xiǎo huá bǎ shén me jiè gěi le tóng xué', '伞|sǎn', '书|shū;笔|bǐ;球|qiú'], ['小华是怎样的孩子？|xiǎo huá shì zěn yàng de hái zi', '爱帮助别人|ài bāng zhù bié ren', '爱哭|ài kū;爱睡觉|ài shuì jiào;爱生气|ài shēng qì'], ['小华自己怎么回家的？|xiǎo huá zì jǐ zěn me huí jiā de', '跑回家|pǎo huí jiā', '坐车回家|zuò chē huí jiā;骑车回家|qí chē huí jiā;走路回家|zǒu lù huí jiā']] },
  { id: 's11', lv: 1, sents: ['我有一个小书包。|wǒ yǒu yí gè xiǎo shū bāo', '书包是蓝色的。|shū bāo shì lán sè de', '里面有一本书。|lǐ miàn yǒu yì běn shū'],
    qs: [['我有什么？|wǒ yǒu shén me', '小书包|xiǎo shū bāo', '小帽子|xiǎo mào zi;小雨伞|xiǎo yǔ sǎn;小皮球|xiǎo pí qiú'], ['书包是什么颜色的？|shū bāo shì shén me yán sè de', '蓝色|lán sè', '红色|hóng sè;绿色|lǜ sè;黄色|huáng sè'], ['书包里面有什么？|shū bāo lǐ miàn yǒu shén me', '一本书|yì běn shū', '一支笔|yì zhī bǐ;一个苹果|yí gè píng guǒ;一只猫|yì zhī māo']] },
  { id: 's12', lv: 1, sents: ['春天到了。|chūn tiān dào le', '花开了，草绿了。|huā kāi le cǎo lǜ le', '小燕子飞回来了。|xiǎo yàn zi fēi huí lái le'],
    qs: [['现在是什么季节？|xiàn zài shì shén me jì jié', '春天|chūn tiān', '冬天|dōng tiān;夏天|xià tiān;秋天|qiū tiān'], ['谁飞回来了？|shéi fēi huí lái le', '小燕子|xiǎo yàn zi', '小松鼠|xiǎo sōng shǔ;小兔子|xiǎo tù zi;小蚂蚁|xiǎo mǎ yǐ'], ['草是什么颜色的？|cǎo shì shén me yán sè de', '绿色|lǜ sè', '黄色|huáng sè;白色|bái sè;红色|hóng sè']] },
  { id: 's13', lv: 1, sents: ['弟弟四岁了。|dì di sì suì le', '他爱吃糖。|tā ài chī táng', '妈妈说，吃糖要刷牙。|mā ma shuō chī táng yào shuā yá'],
    qs: [['弟弟几岁了？|dì di jǐ suì le', '四岁|sì suì', '三岁|sān suì;五岁|wǔ suì;六岁|liù suì'], ['弟弟爱吃什么？|dì di ài chī shén me', '糖|táng', '菜|cài;饭|fàn;鱼|yú'], ['吃糖以后要做什么？|chī táng yǐ hòu yào zuò shén me', '刷牙|shuā yá', '洗手|xǐ shǒu;睡觉|shuì jiào;跑步|pǎo bù']] },
  { id: 's14', lv: 1, sents: ['小猫在睡觉。|xiǎo māo zài shuì jiào', '小狗在门口玩球。|xiǎo gǒu zài mén kǒu wán qiú', '小鸟在窗外唱歌。|xiǎo niǎo zài chuāng wài chàng gē'],
    qs: [['谁在睡觉？|shéi zài shuì jiào', '小猫|xiǎo māo', '小狗|xiǎo gǒu;小鸟|xiǎo niǎo;小鱼|xiǎo yú'], ['小狗在做什么？|xiǎo gǒu zài zuò shén me', '玩球|wán qiú', '睡觉|shuì jiào;唱歌|chàng gē;吃饭|chī fàn'], ['小鸟在哪里唱歌？|xiǎo niǎo zài nǎ lǐ chàng gē', '窗外|chuāng wài', '门口|mén kǒu;屋里|wū lǐ;水里|shuǐ lǐ']] },
  { id: 's15', lv: 1, sents: ['星期天，我去外婆家。|xīng qī tiān wǒ qù wài pó jiā', '外婆给我做了面条。|wài pó gěi wǒ zuò le miàn tiáo', '面条很好吃。|miàn tiáo hěn hǎo chī'],
    qs: [['我去谁家？|wǒ qù shéi jiā', '外婆家|wài pó jiā', '奶奶家|nǎi nai jiā;老师家|lǎo shī jiā;同学家|tóng xué jiā'], ['外婆做了什么？|wài pó zuò le shén me', '面条|miàn tiáo', '饺子|jiǎo zi;米饭|mǐ fàn;蛋糕|dàn gāo'], ['面条怎么样？|miàn tiáo zěn me yàng', '很好吃|hěn hǎo chī', '很难吃|hěn nán chī;很冷|hěn lěng;很咸|hěn xián']] },
  { id: 's16', lv: 1, sents: ['太阳出来了。|tài yáng chū lái le', '天很蓝，云很白。|tiān hěn lán yún hěn bái', '我和哥哥去放风筝。|wǒ hé gē ge qù fàng fēng zheng'],
    qs: [['天是什么颜色的？|tiān shì shén me yán sè de', '蓝色|lán sè', '红色|hóng sè;黑色|hēi sè;绿色|lǜ sè'], ['谁和我去放风筝？|shéi hé wǒ qù fàng fēng zheng', '哥哥|gē ge', '姐姐|jiě jie;弟弟|dì di;爸爸|bà ba'], ['他们去做什么？|tā men qù zuò shén me', '放风筝|fàng fēng zheng', '游泳|yóu yǒng;踢球|tī qiú;画画|huà huà']] },
  { id: 's17', lv: 1, sents: ['我养了一条金鱼。|wǒ yǎng le yì tiáo jīn yú', '金鱼是红色的。|jīn yú shì hóng sè de', '它住在鱼缸里。|tā zhù zài yú gāng lǐ'],
    qs: [['我养了什么？|wǒ yǎng le shén me', '一条金鱼|yì tiáo jīn yú', '一只小猫|yì zhī xiǎo māo;一只小鸟|yì zhī xiǎo niǎo;一只小狗|yì zhī xiǎo gǒu'], ['金鱼是什么颜色的？|jīn yú shì shén me yán sè de', '红色|hóng sè', '黑色|hēi sè;白色|bái sè;蓝色|lán sè'], ['金鱼住在哪里？|jīn yú zhù zài nǎ lǐ', '鱼缸里|yú gāng lǐ', '树上|shù shàng;草地上|cǎo dì shàng;盒子里|hé zi lǐ']] },
  { id: 's18', lv: 1, sents: ['下课了。|xià kè le', '同学们跑到操场上。|tóng xué men pǎo dào cāo chǎng shàng', '有的跳绳，有的踢球。|yǒu de tiào shéng yǒu de tī qiú'],
    qs: [['下课了，同学们跑到哪里？|xià kè le tóng xué men pǎo dào nǎ lǐ', '操场|cāo chǎng', '教室|jiào shì;食堂|shí táng;家里|jiā lǐ'], ['他们在操场上做什么？|tā men zài cāo chǎng shàng zuò shén me', '跳绳和踢球|tiào shéng hé tī qiú', '看书和写字|kàn shū hé xiě zì;吃饭和睡觉|chī fàn hé shuì jiào;画画和唱歌|huà huà hé chàng gē']] },
  { id: 's19', lv: 2, sents: ['周末，我和爸爸去爬山。|zhōu mò wǒ hé bà ba qù pá shān', '山上有很多树和花。|shān shàng yǒu hěn duō shù hé huā', '我们在山顶吃了面包。|wǒ men zài shān dǐng chī le miàn bāo'],
    qs: [['我和谁去爬山？|wǒ hé shéi qù pá shān', '爸爸|bà ba', '妈妈|mā ma;哥哥|gē ge;老师|lǎo shī'], ['山上有什么？|shān shàng yǒu shén me', '很多树和花|hěn duō shù hé huā', '很多房子和车|hěn duō fáng zi hé chē;很多鱼和虾|hěn duō yú hé xiā;很多书和笔|hěn duō shū hé bǐ'], ['他们在山顶吃了什么？|tā men zài shān dǐng chī le shén me', '面包|miàn bāo', '苹果|píng guǒ;米饭|mǐ fàn;饺子|jiǎo zi']] },
  { id: 's20', lv: 2, sents: ['小蜗牛慢慢地往树上爬。|xiǎo wō niú màn màn de wǎng shù shàng pá', '小鸟说，你爬不上去。|xiǎo niǎo shuō nǐ pá bú shàng qù', '蜗牛不回答，还是一步一步爬。|wō niú bù huí dá hái shì yí bù yí bù pá', '秋天，它吃到了红红的果子。|qiū tiān tā chī dào le hóng hóng de guǒ zi'],
    qs: [['蜗牛往哪里爬？|wō niú wǎng nǎ lǐ pá', '树上|shù shàng', '水里|shuǐ lǐ;草地上|cǎo dì shàng;天上|tiān shàng'], ['小鸟说了什么？|xiǎo niǎo shuō le shén me', '你爬不上去|nǐ pá bú shàng qù', '你真快|nǐ zhēn kuài;你真漂亮|nǐ zhēn piào liang;你饿了吗|nǐ è le ma'], ['蜗牛是怎么爬的？|wō niú shì zěn me pá de', '一步一步爬|yí bù yí bù pá', '飞上去|fēi shàng qù;跳上去|tiào shàng qù;跑上去|pǎo shàng qù'], ['蜗牛吃到了什么？|wō niú chī dào le shén me', '红红的果子|hóng hóng de guǒ zi', '绿绿的草|lǜ lǜ de cǎo;白白的云|bái bái de yún;黄黄的沙|huáng huáng de shā']] },
  { id: 's21', lv: 2, sents: ['我的同桌叫小美。|wǒ de tóng zhuō jiào xiǎo měi', '她有一双大眼睛。|tā yǒu yì shuāng dà yǎn jing', '她唱歌很好听。|tā chàng gē hěn hǎo tīng'],
    qs: [['我的同桌叫什么？|wǒ de tóng zhuō jiào shén me', '小美|xiǎo měi', '小华|xiǎo huá;小明|xiǎo míng;小红|xiǎo hóng'], ['小美有什么？|xiǎo měi yǒu shén me', '一双大眼睛|yì shuāng dà yǎn jing', '一顶红帽子|yì dǐng hóng mào zi;一把新伞|yì bǎ xīn sǎn;一条小狗|yì tiáo xiǎo gǒu'], ['小美唱歌怎么样？|xiǎo měi chàng gē zěn me yàng', '很好听|hěn hǎo tīng', '很难听|hěn nán tīng;很小声|hěn xiǎo shēng;很吵|hěn chǎo']] },
  { id: 's22', lv: 2, sents: ['今天我值日。|jīn tiān wǒ zhí rì', '我擦黑板，扫地，还浇了花。|wǒ cā hēi bǎn sǎo dì hái jiāo le huā', '老师夸我是个勤快的孩子。|lǎo shī kuā wǒ shì gè qín kuài de hái zi'],
    qs: [['今天我做什么？|jīn tiān wǒ zuò shén me', '值日|zhí rì', '考试|kǎo shì;画画|huà huà;唱歌|chàng gē'], ['我擦了什么？|wǒ cā le shén me', '黑板|hēi bǎn', '桌子|zhuō zi;窗户|chuāng hu;书|shū'], ['我给什么浇了水？|wǒ gěi shén me jiāo le shuǐ', '花|huā', '树|shù;菜|cài;草|cǎo'], ['老师夸我什么？|lǎo shī kuā wǒ shén me', '勤快|qín kuài', '懒|lǎn;调皮|tiáo pí;胆小|dǎn xiǎo']] },
  { id: 's23', lv: 3, sents: ['小明的鞋带松了。|xiǎo míng de xié dài sōng le', '他蹲下来，想自己系好。|tā dūn xià lái xiǎng zì jǐ jì hǎo', '试了三次，终于系好了。|shì le sān cì zhōng yú jì hǎo le', '他开心地笑了。|tā kāi xīn de xiào le'],
    qs: [['什么松了？|shén me sōng le', '鞋带|xié dài', '书包带|shū bāo dài;帽子|mào zi;衣服|yī fu'], ['他试了几次？|tā shì le jǐ cì', '三次|sān cì', '一次|yí cì;两次|liǎng cì;五次|wǔ cì'], ['他是怎么系好的？|tā shì zěn me jì hǎo de', '自己系好|zì jǐ jì hǎo', '妈妈帮他系|mā ma bāng tā jì;老师帮他系|lǎo shī bāng tā jì;同学帮他系|tóng xué bāng tā jì'], ['最后他怎么样？|zuì hòu tā zěn me yàng', '开心地笑了|kāi xīn de xiào le', '难过地哭了|nán guò de kū le;生气地走了|shēng qì de zǒu le;害怕地跑了|hài pà de pǎo le']] },
  { id: 's24', lv: 3, sents: ['夏天的晚上很热。|xià tiān de wǎn shang hěn rè', '我们全家坐在院子里乘凉。|wǒ men quán jiā zuò zài yuàn zi lǐ chéng liáng', '奶奶摇着扇子，给我讲牛郎织女的故事。|nǎi nai yáo zhe shàn zi gěi wǒ jiǎng niú láng zhī nǚ de gù shi', '天上的星星一闪一闪的。|tiān shàng de xīng xing yì shǎn yì shǎn de'],
    qs: [['夏天的晚上怎么样？|xià tiān de wǎn shang zěn me yàng', '很热|hěn rè', '很冷|hěn lěng;下大雪|xià dà xuě;刮大风|guā dà fēng'], ['全家坐在哪里乘凉？|quán jiā zuò zài nǎ lǐ chéng liáng', '院子里|yuàn zi lǐ', '教室里|jiào shì lǐ;车里|chē lǐ;海边|hǎi biān'], ['谁给我讲故事？|shéi gěi wǒ jiǎng gù shi', '奶奶|nǎi nai', '爷爷|yé ye;爸爸|bà ba;姐姐|jiě jie'], ['奶奶手里拿着什么？|nǎi nai shǒu lǐ ná zhe shén me', '扇子|shàn zi', '书|shū;帽子|mào zi;雨伞|yǔ sǎn']] },
  { id: 's25', lv: 3, sents: ['小熊想吃蜂蜜，可是蜂蜜在高高的树上。|xiǎo xióng xiǎng chī fēng mì kě shì fēng mì zài gāo gāo de shù shàng', '它爬不上去，急得直哭。|tā pá bú shàng qù jí de zhí kū', '小猴看见了，爬上树摘下蜂窝。|xiǎo hóu kàn jiàn le pá shàng shù zhāi xià fēng wō', '小熊吃到了甜甜的蜂蜜，说，谢谢你。|xiǎo xióng chī dào le tián tián de fēng mì shuō xiè xie nǐ'],
    qs: [['小熊想吃什么？|xiǎo xióng xiǎng chī shén me', '蜂蜜|fēng mì', '苹果|píng guǒ;桃子|táo zi;香蕉|xiāng jiāo'], ['谁帮了小熊？|shéi bāng le xiǎo xióng', '小猴|xiǎo hóu', '小兔|xiǎo tù;小鸟|xiǎo niǎo;小狗|xiǎo gǒu'], ['小熊为什么哭？|xiǎo xióng wèi shén me kū', '爬不上去|pá bú shàng qù', '摔倒了|shuāi dǎo le;没有朋友|méi yǒu péng you;肚子疼|dù zi téng'], ['蜂蜜是什么味道的？|fēng mì shì shén me wèi dào de', '甜甜的|tián tián de', '酸酸的|suān suān de;苦苦的|kǔ kǔ de;辣辣的|là là de']] },
].map((s) => ({
  id: s.id, lv: s.lv,
  hz: s.sents.map((x) => hp(x).hz).join(''), py: s.sents.map((x) => hp(x).py).join(' '),
  qs: s.qs.map(([q, r, w]) => ({ q: hp(q), r: hp(r), w: w.split(';').map(hp) })),
}));
const STORY_LV = { 1: STORY.filter((s) => s.lv === 1), 2: STORY.filter((s) => s.lv <= 2), 3: STORY.filter((s) => s.lv >= 2) };
const c46 = {
  id: 'c46', icon: '📖',
  title: T('Petits textes 小短文', 'Short texts · 小短文', '小短文', 'xiǎo duǎn wén'),
  pfeq: 'Chinois — lecture : courts textes de 3 à 4 phrases, compréhension (2e année)',
  generate(L, R) {
    const s = R.pick(STORY_LV[L]), qi = R.int(0, s.qs.length - 1), q = s.qs[qi];
    const o = (x) => (L < 3 ? { hz: x.hz, py: x.py } : { hz: x.hz });
    return mc(`c46:${s.id}:${qi}`, q.q, o(q.r), take(R, q.w, nd(L)).map(o), { stimulus: L < 3 ? { hz: s.hz, py: s.py } : { hz: s.hz }, say: sayZ(s.hz), cols: 2 });
  },
};

// =====================================================================
// c47 成语入门
// =====================================================================
const IDIOMS = [
  ['一心一意', 'yì xīn yí yì', '做事情很专心。', 'zuò shì qing hěn zhuān xīn'],
  ['七上八下', 'qī shàng bā xià', '心里很紧张。', 'xīn lǐ hěn jǐn zhāng'],
  ['五颜六色', 'wǔ yán liù sè', '颜色很多很多。', 'yán sè hěn duō hěn duō'],
  ['四面八方', 'sì miàn bā fāng', '到处都是。', 'dào chù dōu shì'],
  ['千山万水', 'qiān shān wàn shuǐ', '路很远很远。', 'lù hěn yuǎn hěn yuǎn'],
  ['三三两两', 'sān sān liǎng liǎng', '几个人在一起走。', 'jǐ gè rén zài yì qǐ zǒu'],
  ['十全十美', 'shí quán shí měi', '什么都很好。', 'shén me dōu hěn hǎo'],
  ['一石二鸟', 'yì shí èr niǎo', '做一件事，有两个好处。', 'zuò yí jiàn shì yǒu liǎng gè hǎo chù'],
  ['万紫千红', 'wàn zǐ qiān hóng', '花开得多又美。', 'huā kāi de duō yòu měi'],
  ['一模一样', 'yì mú yí yàng', '两个东西完全同样。', 'liǎng gè dōng xi wán quán tóng yàng'],
  ['鸟语花香', 'niǎo yǔ huā xiāng', '春天很美，有鸟叫，有花香。', 'chūn tiān hěn měi yǒu niǎo jiào yǒu huā xiāng'],
  ['虎头虎脑', 'hǔ tóu hǔ nǎo', '小孩子结实又可爱。', 'xiǎo hái zi jiē shi yòu kě ài'],
  ['小心翼翼', 'xiǎo xīn yì yì', '做事非常小心。', 'zuò shì fēi cháng xiǎo xīn'],
  ['津津有味', 'jīn jīn yǒu wèi', '吃得很香，很爱吃。', 'chī de hěn xiāng hěn ài chī'],
  ['欢天喜地', 'huān tiān xǐ dì', '非常非常高兴。', 'fēi cháng fēi cháng gāo xìng'],
  ['马到成功', 'mǎ dào chéng gōng', '一做就成功。', 'yí zuò jiù chéng gōng'],
].map(([hz, py, m, mp]) => { chk(hz, py, 'IDIOM'); chk(m, mp, 'IDIOM m'); return { hz, py, m: { hz: m, py: mp }, chars: [...hz].map((c, i) => ({ hz: c, py: py.split(' ')[i] })) }; });
const IDCH = uniq(IDIOMS.flatMap((x) => x.chars.map((c) => c.hz))).map((h) => IDIOMS.flatMap((x) => x.chars).find((c) => c.hz === h));
const c47 = {
  id: 'c47', icon: '🐉',
  title: T('Premiers proverbes 成语入门', 'First idioms · 成语入门', '成语入门', 'chéng yǔ rù mén'),
  pfeq: 'Chinois — lecture : premiers chengyu très simples (2e année)',
  generate(L, R) {
    const t = R.pick(L === 1 ? ['mean', 'mean', 'hearMean', 'fill'] : L === 2 ? ['mean', 'hearMean', 'fill', 'order', 'fill'] : ['pickIdiom', 'hearMean', 'fill', 'order', 'pickIdiom']);
    const x = R.pick(IDIOMS), others = R.shuffle(IDIOMS.filter((z) => z !== x));
    const oM = (z) => (L < 3 ? z.m : { hz: z.m.hz });
    if (t === 'mean') return mc(`c47:m:${x.hz}`, H('这个成语是什么意思？', 'zhè gè chéng yǔ shì shén me yì si'), oM(x), others.slice(0, nd(L)).map(oM), { stimulus: { hz: x.hz, py: x.py }, say: sayZ(x.hz), cols: 1 });
    if (t === 'hearMean') return mc(`c47:hm:${x.hz}`, H('听一听，这个成语是什么意思？', 'tīng yi tīng zhè gè chéng yǔ shì shén me yì si'), oM(x), others.slice(0, nd(L)).map(oM), { say: sayZ(x.hz), cols: 1 });
    if (t === 'pickIdiom') return mc(`c47:pi:${x.hz}`, H('哪个成语是这个意思？', 'nǎ gè chéng yǔ shì zhè gè yì si'), { hz: x.hz }, others.slice(0, nd(L)).map((z) => ({ hz: z.hz })), { stimulus: { hz: x.m.hz, py: x.m.py }, cols: 2 });
    if (t === 'fill') {
      const k = R.int(0, 3), c = x.chars[k];
      const wrong = []; const seen = new Set([c.hz, c.py]);
      for (const z of R.shuffle(IDCH)) { if (seen.has(z.hz) || seen.has(z.py)) continue; seen.add(z.hz); seen.add(z.py); wrong.push(z); if (wrong.length === nd(L)) break; }
      const o = (z) => (L < 3 ? { hz: z.hz, py: z.py } : { hz: z.hz });
      const shown = x.chars.map((z, j) => (j === k ? '＿' : z.hz)).join(''), shownPy = x.chars.filter((_, j) => j !== k).map((z) => z.py).join(' ');
      return mc(`c47:f:${x.hz}:${k}`, H('少了哪个字？', 'shǎo le nǎ gè zì'), o(c), wrong.map(o), { stimulus: L < 3 ? { hz: shown, py: shownPy } : { hz: shown }, ...(L < 3 ? { say: sayZ(x.hz) } : {}), cols: 4 });
    }
    const ex = R.pick(IDCH.filter((z) => !x.chars.some((c) => c.hz === z.hz)));
    return { type: 'order', key: `c47:o:${x.hz}`, prompt: H('听一听，把成语排好。', 'tīng yi tīng bǎ chéng yǔ pái hǎo'), say: sayZ(x.hz), tiles: x.chars.map((c) => ({ hz: c.hz, py: c.py })), extra: [{ hz: ex.hz, py: ex.py }], joiner: '' };
  },
};

export const units = [c25, c26, c27, c28, c29, c30, c31, c32, c33, c34, c35, c36, c37, c38, c39, c40, c41, c42, c43, c44, c45, c46, c47];

// sections of grade-2 Chinese that receive the new units (integrate in js/main.js)
export const ADD = {
  py: ['c25', 'c26', 'c27', 'c28'],
  sz: ['c29', 'c30', 'c31', 'c32', 'c33', 'c34', 'c35', 'c36', 'c37', 'c38', 'c39', 'c40', 'c41'],
  xz: ['c42', 'c43'],
  yd: ['c44', 'c45', 'c46', 'c47'],
};
