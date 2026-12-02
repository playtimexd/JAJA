// Chinese (中文) units c48–c67 for Petit Hibou, part 5: 识字表 / 写字表 sets in the style of 部编版 一年级下, 二年级上, 二年级下.
// Ten themed character sets, easier → harder; each set gives TWO units: a 识字 (recognise) unit for section sz and a 写字 (write) unit for section xz.
//   c48/c49 大自然 · c50/c51 小动物 · c52/c53 身体和饭菜 · c54/c55 家和学校 · c56/c57 动作 · c58/c59 学习
//   c60/c61 心情 · c62/c63 大海 · c64/c65 城市 · c66/c67 好品德
// Question kinds: 听音选字 (no hanzi in stimulus), 看字选拼音 (no pinyin on the asked character), 选字组词, 词语填空 (short sentence),
// 偏旁 (radical) and 笔画 (strokes) facts, and `write` (Hanzi Writer) for the 写字表 characters.
// Chinese zone: prompts and stimuli are { hz, py } (one pinyin syllable per Han character, tone marks, neutral tone unmarked);
// Chinese audio is say: { text, lang: 'zh-CN' }. fr/en titles stay for parents only.
// Data line:  字|拼音|偏旁|笔画|w(=写字表)|句子，词语放在 [ ] 里|句子拼音|不能当错误选项的字（* = 本组全部）

const Z = 'zh-CN';
const sayZ = (t) => ({ text: t, lang: Z });
const isHan = (c) => /\p{Script=Han}/u.test(c);
const hanLen = (s) => [...s].filter(isHan).length;
function chk(hz, py, where) {
  if (hanLen(hz) !== py.trim().split(/\s+/).filter(Boolean).length) throw new Error(`pinyin mismatch at ${where}: ${hz} / ${py}`);
}
const H = (hz, py) => { chk(hz, py, 'H'); return { hz, py }; };
const take = (R, a, n) => R.sample(a, Math.min(n, a.length));
const nd = (L) => (L === 1 ? 2 : 3);
const uniq = (a) => [...new Set(a)];
const lab = (o) => (o.hz || '') + (o.emoji || '') + (o.svg || '') + (o.text ?? '') + (o.hz ? '' : o.py || '');
function mc(key, prompt, right, wrong, extra = {}) {
  const seen = new Set(), opts = [];
  for (const x of [right, ...wrong]) { const k = lab(x); if (seen.has(k)) continue; seen.add(k); opts.push(x); }
  if (opts.length < 3) throw new Error('too few options for ' + key);
  return { type: 'choice', key, prompt, options: opts, answer: 0, ...extra };
}

// ---------- pinyin helpers (tone variants) ----------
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
  let i = ch.indexOf('a'); if (i < 0) i = ch.indexOf('e'); if (i < 0) i = ch.indexOf('o');
  if (i < 0) for (let k = ch.length - 1; k >= 0; k--) if ('iuv'.includes(ch[k])) { i = k; break; }
  if (i >= 0) ch[i] = MARKS[ch[i]][tone - 1];
  return ch.join('').replace(/v/g, 'ü');
}
const toneVariants = (py) => { const { base, tone } = split(py); return [1, 2, 3, 4].filter((t) => t !== tone).map((t) => mark(base, t)); };
const baseOf = (py) => split(py).base;

// ---------- prompts ----------
const P = {
  hearChar: H('听一听，选出对的字。', 'tīng yì tīng xuǎn chū duì de zì'),
  seePy: H('这个字的拼音是什么？', 'zhè gè zì de pīn yīn shì shén me'),
  fillWord: H('少了哪个字？', 'shǎo le nǎ gè zì'),
  fillSent: H('选一选，补全句子。', 'xuǎn yi xuǎn bǔ quán jù zi'),
  radical: H('这个字的偏旁是哪个？', 'zhè gè zì de piān páng shì nǎ gè'),
  radicalInv: H('哪个字有这个偏旁？', 'nǎ gè zì yǒu zhè gè piān páng'),
  strokes: H('这个字有几画？', 'zhè gè zì yǒu jǐ huà'),
  write: H('先看笔顺，再跟着写这个字。', 'xiān kàn bǐ shùn zài gēn zhe xiě zhè gè zì'),
};

// ---------- parse the data ----------
function parseSet(txt, where) {
  return txt.trim().split('\n').map((l) => {
    const [hz, py, r, n, w, sent, spy, x = ''] = l.split('|').map((s) => s.trim());
    const at = `${where}:${hz}`;
    if ([...hz].length !== 1 || !isHan(hz)) throw new Error('bad char ' + at);
    chk(hz, py, at);
    const a = sent.indexOf('['), b = sent.indexOf(']');
    if (a < 0 || b < a) throw new Error('no [word] ' + at);
    const word = sent.slice(a + 1, b), plain = sent.replace('[', '').replace(']', '');
    chk(plain, spy, at + ' sentence');
    const syl = spy.split(/\s+/);
    const before = hanLen(sent.slice(0, a)), wl = hanLen(word);
    if (!word.includes(hz)) throw new Error('word lacks char ' + at);
    if ([...plain].filter((c) => c === hz).length !== 1) throw new Error('char not exactly once in sentence ' + at);
    const wi = [...word].filter(isHan).indexOf(hz), si = before + wi;
    if (syl[si] !== py) throw new Error(`sentence pinyin for ${hz} is ${syl[si]} not ${py} at ${at}`);
    const wordPy = syl.slice(before, before + wl);
    const blank = (arr, i) => arr.filter((_, k) => k !== i).join(' ');
    return {
      hz, py, r: r || '', n: +n, w: w === 'w', word, wordPy: wordPy.join(' '), plain, spy,
      wBlank: { hz: [...word].map((c) => (c === hz ? '＿' : c)).join(''), py: blank(wordPy, wi) },
      sBlank: { hz: [...plain].map((c) => (c === hz ? '＿' : c)).join(''), py: blank(syl, si) },
      x: { star: x.includes('*'), list: [...x.replace(/[*,]/g, '')] },
    };
  });
}

// ---------- question builders ----------
const ALL = []; // every character of every set (for filler wrong options)
const oC = (c, withPy) => (withPy ? { hz: c.hz, py: c.py } : { hz: c.hz });
function wrongChars(R, c, pool, n, test = () => true) {
  const ok = (y) => y.hz !== c.hz && !((c.x.star && pool.includes(y)) || c.x.list.includes(y.hz)) && test(y);
  const own = R.shuffle(pool.filter(ok));
  const rest = R.shuffle(ALL.filter((y) => ok(y) && !pool.includes(y)));
  return [...own, ...rest].slice(0, n);
}
// wrong options for sentence/word blanks: same-unit characters first (except excluded ones), filler from other sets
function fillQuestion(kind) {
  return (R, c, pool, L, uid) => {
    const word = kind === 'w';
    const st = word ? c.wBlank : c.sBlank;
    const wr = wrongChars(R, c, pool, nd(L), (y) => baseOf(y.py) !== baseOf(c.py));
    return mc(`${uid}:${kind}:${c.hz}`, word ? P.fillWord : P.fillSent, oC(c, L < 3), wr.map((y) => oC(y, L < 3)),
      { stimulus: L < 3 ? st : { hz: st.hz }, ...(L < 3 ? { say: sayZ(word ? c.word : c.plain) } : {}), cols: 4 });
  };
}
const Q = {
  hear(R, c, pool, L, uid) {
    const wr = wrongChars(R, { ...c, x: { star: false, list: [] } }, pool, nd(L), (y) => y.py !== c.py && baseOf(y.py) !== baseOf(c.py));
    return mc(`${uid}:h:${c.hz}`, P.hearChar, oC(c, L === 1), wr.map((y) => oC(y, L === 1)), { say: sayZ(c.hz), cols: 4 });
  },
  seePy(R, c, pool, L, uid) {
    const others = wrongChars(R, { ...c, x: { star: false, list: [] } }, pool, 3, (y) => y.py !== c.py).map((y) => y.py);
    const tv = L === 1 ? [] : take(R, toneVariants(c.py), 1);
    const wr = uniq([...tv, ...others]).slice(0, nd(L));
    return mc(`${uid}:p:${c.hz}`, P.seePy, { py: c.py }, wr.map((py) => ({ py })), { stimulus: { hz: c.hz }, ...(L === 1 ? { say: sayZ(c.hz) } : {}), cols: 4 });
  },
  fillWord: fillQuestion('w'),
  fillSent: fillQuestion('s'),
  radical(R, c, pool, L, uid) {
    if (!c.r) return null;
    const rads = uniq(ALL.filter((y) => y.r && y.r !== c.r).map((y) => y.r));
    const own = uniq(pool.filter((y) => y.r && y.r !== c.r).map((y) => y.r));
    const wr = uniq([...R.shuffle(own), ...R.shuffle(rads)]).slice(0, nd(L));
    return mc(`${uid}:r:${c.hz}`, P.radical, { hz: c.r }, wr.map((r) => ({ hz: r })), { stimulus: L < 3 ? { hz: c.hz, py: c.py } : { hz: c.hz }, say: sayZ(c.hz), cols: 4 });
  },
  radicalInv(R, c, pool, L, uid) {
    if (!c.r) return null;
    const wr = wrongChars(R, { ...c, x: { star: false, list: [] } }, pool, nd(L), (y) => (y.r || y.hz) !== c.r);
    return mc(`${uid}:i:${c.hz}`, P.radicalInv, oC(c, L < 3), wr.map((y) => oC(y, L < 3)), { stimulus: { hz: c.r }, cols: 4 });
  },
  strokes(R, c, pool, L, uid) {
    const base = { stimulus: L < 3 ? { hz: c.hz, py: c.py } : { hz: c.hz }, ...(L === 1 ? { say: sayZ(c.hz) } : {}) };
    if (L === 3) return { type: 'keypad', key: `${uid}:n:${c.hz}`, prompt: P.strokes, ...base, answer: c.n };
    const wr = take(R, [c.n - 2, c.n - 1, c.n + 1, c.n + 2].filter((v) => v >= 1), nd(L));
    return mc(`${uid}:n:${c.hz}`, P.strokes, { text: String(c.n) }, wr.map((v) => ({ text: String(v) })), { ...base, cols: 4 });
  },
  write(R, c, pool, L, uid) {
    return { type: 'write', key: `${uid}:w:${c.hz}`, prompt: P.write, say: sayZ(c.word), char: c.hz, py: c.py };
  },
};
const LEVELS_SZ = {
  1: ['hear', 'seePy', 'fillWord', 'hear', 'seePy', 'fillWord'],
  2: ['hear', 'seePy', 'fillWord', 'fillSent', 'radical', 'fillSent'],
  3: ['seePy', 'fillWord', 'fillSent', 'radical', 'radicalInv', 'strokes', 'fillSent'],
};
const LEVELS_XZ = {
  1: ['write', 'write', 'write', 'strokes', 'fillWord'],
  2: ['write', 'write', 'strokes', 'fillWord', 'fillSent', 'radical'],
  3: ['write', 'write', 'strokes', 'fillSent', 'radical', 'radicalInv'],
};
function makeGen(uid, pool, all, levels) {
  return (L, R) => {
    for (let k = 0; k < 80; k++) {
      const q = Q[R.pick(levels[L])](R, R.pick(pool), all, L, uid);
      if (q) return q;
    }
    throw new Error('no question for ' + uid);
  };
}
const SETS = [];
// theme: [zh, py, fr, en, iconSz, iconXz, grade]
function addSet(theme, txt) {
  const [zh, zpy, fr, en, i1, i2, grade] = theme;
  const chars = parseSet(txt, zh);
  chars.forEach((c) => ALL.push(c));
  SETS.push({ zh, zpy, fr, en, i1, i2, grade, chars });
}

// ===================== data =====================
// ---- 1 大自然 (一下 · 春夏秋冬) ----
addSet(['大自然', 'dà zì rán', 'La nature', 'Nature', '🌸', '🌷', '一年级下'], `
夏|xià|夂|10|w|[夏天]到了，我们去游泳。|xià tiān dào le wǒ men qù yóu yǒng|雪
风|fēng||4|w|今天刮[大风]，树叶沙沙响。|jīn tiān guā dà fēng shù yè shā shā xiǎng|雪
雪|xuě|雨|11|w|冬天下[大雪]，地上白白的。|dōng tiān xià dà xuě dì shàng bái bái de|风
飞|fēi||3|w|小鸟[飞走]了。|xiǎo niǎo fēi zǒu le|
桃|táo|木|10|w|春天，[桃花]开了。|chūn tiān táo huā kāi le|雪,夏
柳|liǔ|木|9||河边的[柳树]长出新芽。|hé biān de liǔ shù zhǎng chū xīn yá|桃
燕|yàn|灬|16||[燕子]飞回来了。|yàn zi fēi huí lái le|桃,池
蜂|fēng|虫|13||小[蜜蜂]在花丛里采蜜。|xiǎo mì fēng zài huā cóng lǐ cǎi mì|桃
池|chí|氵|6|w|小鱼在[池塘]里游。|xiǎo yú zài chí táng lǐ yóu|
阳|yáng|阝|6|w|[太阳]升起来了。|tài yáng shēng qǐ lái le|
`);
// ---- 2 小动物 (一下) ----
addSet(['小动物', 'xiǎo dòng wù', 'Les animaux', 'Animals', '🐔', '🐇', '一年级下'], `
鸡|jī|鸟|7|w|[母鸡]在下蛋。|mǔ jī zài xià dàn|*
鹅|é|鸟|12|w|一群[白鹅]在河里游。|yì qún bái é zài hé lǐ yóu|*
猪|zhū|犭|11|w|[小猪]在泥里打滚。|xiǎo zhū zài ní lǐ dǎ gǔn|*
狗|gǒu|犭|8|w|[小狗]在门口看家。|xiǎo gǒu zài mén kǒu kàn jiā|*
兔|tù|儿|8|w|[兔子]爱吃胡萝卜。|tù zi ài chī hú luó bo|虾
虾|xiā|虫|9|w|[大虾]在水里游。|dà xiā zài shuǐ lǐ yóu|*
蚂|mǎ|虫|9||[蚂蚁]搬着一粒米。|mǎ yǐ bān zhe yí lì mǐ|
蚁|yǐ|虫|9||一群[蚂蚁]在路上走。|yì qún mǎ yǐ zài lù shàng zǒu|
蛙|wā|虫|12|w|[青蛙]在荷叶上唱歌。|qīng wā zài hé yè shàng chàng gē|虾
蛇|shé|虫|11||草丛里有一条[小蛇]。|cǎo cóng lǐ yǒu yì tiáo xiǎo shé|*
`);
// ---- 3 身体和饭菜 (一下) ----
addSet(['身体和饭菜', 'shēn tǐ hé fàn cài', 'Le corps et les repas', 'Body and meals', '🍚', '🥢', '一年级下'], `
脸|liǎn|月|11|w|早上我[洗脸]刷牙。|zǎo shang wǒ xǐ liǎn shuā yá|脚
腿|tuǐ|月|13||小兔的[后腿]很有力。|xiǎo tù de hòu tuǐ hěn yǒu lì|脚,脑
脚|jiǎo|月|11|w|沙滩上留下一串[脚印]。|shā tān shàng liú xià yí chuàn jiǎo yìn|
肚|dù|月|7||我的[肚子]饿了。|wǒ de dù zi è le|脑,饺
脑|nǎo|月|10|w|他的[脑子]很聪明。|tā de nǎo zi hěn cōng míng|肚,饺
饭|fàn|饣|7|w|中午我吃了一碗[米饭]。|zhōng wǔ wǒ chī le yì wǎn mǐ fàn|
菜|cài|艹|11|w|妈妈去超市买[青菜]。|mā ma qù chāo shì mǎi qīng cài|
汤|tāng|氵|6|w|奶奶煮的[鱼汤]很鲜。|nǎi nai zhǔ de yú tāng hěn xiān|脑
饺|jiǎo|饣|9||过年我们包[饺子]。|guò nián wǒ men bāo jiǎo zi|肚,脑
饿|è|饣|10||小猫[饿坏]了，叫个不停。|xiǎo māo è huài le jiào gè bù tíng|
`);
// ---- 4 家和学校 (二上) ----
addSet(['家和学校', 'jiā hé xué xiào', 'La maison et l’école', 'Home and school', '🏫', '🏠', '二年级上'], `
校|xiào|木|10|w|我们每天去[学校]上课。|wǒ men měi tiān qù xué xiào shàng kè|院
室|shì|宀|9|w|同学们在[教室]里读书。|tóng xué men zài jiào shì lǐ dú shū|楼
椅|yǐ|木|12||我坐在[椅子]上写字。|wǒ zuò zài yǐ zi shàng xiě zì|院,房,窗,厨
灯|dēng|火|6|w|晚上[开灯]看书。|wǎn shang kāi dēng kàn shū|窗
床|chuáng|广|7|w|早上七点我[起床]。|zǎo shang qī diǎn wǒ qǐ chuáng|
窗|chuāng|穴|12|w|请把[窗户]打开。|qǐng bǎ chuāng hu dǎ kāi|
厨|chú|厂|12||妈妈在[厨房]做饭。|mā ma zài chú fáng zuò fàn|楼
房|fáng|户|8|w|我家的[房子]很大。|wǒ jiā de fáng zi hěn dà|椅,院,窗,厨
院|yuàn|阝|9|w|小鸟在[院子]里唱歌。|xiǎo niǎo zài yuàn zi lǐ chàng gē|椅,房,窗,厨
楼|lóu|木|13||对面有一栋高高的[楼房]。|duì miàn yǒu yí dòng gāo gāo de lóu fáng|厨
`);
// ---- 5 动作 (二上) ----
addSet(['动作', 'dòng zuò', 'Les actions', 'Actions', '🏃', '👏', '二年级上'], `
跑|pǎo|足|12|w|小朋友们在操场上[跑步]。|xiǎo péng you men zài cāo chǎng shàng pǎo bù|跳
跳|tiào|足|13|w|我会[跳绳]。|wǒ huì tiào shéng|拉,提,打
拍|pāi|扌|8|w|大家一起[拍手]唱歌。|dà jiā yì qǐ pāi shǒu chàng gē|*
推|tuī|扌|11|w|爸爸[推车]去超市。|bà ba tuī chē qù chāo shì|*
拉|lā|扌|8|w|我们[拉手]一起走。|wǒ men lā shǒu yì qǐ zǒu|*
抱|bào|扌|8|w|妈妈[抱着]小宝宝。|mā ma bào zhe xiǎo bǎo bao|*
打|dǎ|扌|5|w|我们去操场[打球]。|wǒ men qù cāo chǎng dǎ qiú|*
提|tí|扌|12||老师[提问]，我们认真听。|lǎo shī tí wèn wǒ men rèn zhēn tīng|*,问,答
洗|xǐ|氵|9|w|饭前要[洗手]。|fàn qián yào xǐ shǒu|*
擦|cā|扌|17||我用毛巾[擦脸]。|wǒ yòng máo jīn cā liǎn|*
`);
// ---- 6 学习 (二上) ----
addSet(['学习', 'xué xí', 'L’étude', 'Studying', '✏️', '📒', '二年级上'], `
铅|qiān|钅|10||我用[铅笔]写字。|wǒ yòng qiān bǐ xiě zì|钢
钢|gāng|钅|9||爸爸有一支[钢笔]。|bà ba yǒu yì zhī gāng bǐ|铅
纸|zhǐ|纟|7|w|我在[白纸]上画画。|wǒ zài bái zhǐ shàng huà huà|
尺|chǐ|尸|4|w|我有一把[尺子]。|wǒ yǒu yì bǎ chǐ zi|
读|dú|讠|10|w|同学们大声[读书]。|tóng xué men dà shēng dú shū|讲
讲|jiǎng|讠|6|w|老师在[讲课]。|lǎo shī zài jiǎng kè|
课|kè|讠|10|w|我们八点[上课]。|wǒ men bā diǎn shàng kè|
问|wèn|门|6|w|早上见到老师要[问好]。|zǎo shang jiàn dào lǎo shī yào wèn hǎo|
答|dá|竹|12||老师提问，我来[回答]。|lǎo shī tí wèn wǒ lái huí dá|
词|cí|讠|7|w|我会写这个[词语]。|wǒ huì xiě zhè gè cí yǔ|
`);
// ---- 7 心情 (二下) ----
addSet(['心情', 'xīn qíng', 'Les sentiments', 'Feelings', '😊', '😂', '二年级下'], `
喜|xǐ|口|12|w|我[喜欢]吃苹果。|wǒ xǐ huan chī píng guǒ|
欢|huān|欠|6|w|大家过得很[欢乐]。|dà jiā guò de hěn huān lè|
怕|pà|忄|8|w|夜里我不[害怕]。|yè lǐ wǒ bú hài pà|
急|jí|心|9|w|别[着急]，慢慢来。|bié zháo jí màn màn lái|
笑|xiào|竹|10|w|大家听了哈哈[大笑]。|dà jiā tīng le hā hā dà xiào|哭,爱
哭|kū|口|10|w|小宝宝[大哭]起来。|xiǎo bǎo bao dà kū qǐ lái|笑,爱
爱|ài||10|w|我们要有一颗[爱心]。|wǒ men yào yǒu yì kē ài xīn|欢
勇|yǒng|力|9||他很有[勇气]。|tā hěn yǒu yǒng qì|喜,笑
敢|gǎn|攵|11||她是一个[勇敢]的孩子。|tā shì yí gè yǒng gǎn de hái zi|
慢|màn|忄|14||请[慢点]走。|qǐng màn diǎn zǒu|笑,哭
`);
// ---- 8 大海 (二下) ----
addSet(['大海', 'dà hǎi', 'La mer', 'The sea', '🌊', '⛵', '二年级下'], `
海|hǎi|氵|10|w|周末我们去[海边]玩。|zhōu mò wǒ men qù hǎi biān wán|湖,船
岛|dǎo|山|7|w|海里有一座[小岛]。|hǎi lǐ yǒu yí zuò xiǎo dǎo|船,湖,帆,港
湖|hú|氵|12|w|[湖水]很清。|hú shuǐ hěn qīng|海
沙|shā|氵|7|w|孩子们在海边玩[沙子]。|hái zi men zài hǎi biān wán shā zi|
浪|làng|氵|10|w|海边的[浪花]真白。|hǎi biān de làng huā zhēn bái|
帆|fān|巾|6|w|[帆船]在海上走。|fān chuán zài hǎi shàng zǒu|
船|chuán|舟|11|w|我们[坐船]去小岛。|wǒ men zuò chuán qù xiǎo dǎo|
鲸|jīng|鱼|16||海里有一条大[鲸鱼]。|hǎi lǐ yǒu yì tiáo dà jīng yú|
鸥|ōu|鸟|9||[海鸥]在天上飞。|hǎi ōu zài tiān shàng fēi|岛,沙,浪,港,船
港|gǎng|氵|12||大船开进了[港口]。|dà chuán kāi jìn le gǎng kǒu|海,湖
`);
// ---- 9 城市 (二下) ----
addSet(['城市', 'chéng shì', 'La ville', 'The city', '🏙️', '🚏', '二年级下'], `
路|lù|足|13|w|过[马路]要看红绿灯。|guò mǎ lù yào kàn hóng lǜ dēng|
桥|qiáo|木|10|w|河上有一座[小桥]。|hé shàng yǒu yí zuò xiǎo qiáo|店,路
医|yī|匚|7|w|生病了要去看[医生]。|shēng bìng le yào qù kàn yī shēng|
超|chāo|走|12|w|妈妈带我去[超市]。|mā ma dài wǒ qù chāo shì|
市|shì|巾|5|w|北京是一座大[城市]。|běi jīng shì yí zuò dà chéng shì|
店|diàn|广|8|w|我去[书店]买书。|wǒ qù shū diàn mǎi shū|局
银|yín|钅|11||爸爸去[银行]。|bà ba qù yín háng|
邮|yóu|阝|7||我去[邮局]寄信。|wǒ qù yóu jú jì xìn|
局|jú|尸|7||叔叔在[邮局]工作。|shū shu zài yóu jú gōng zuò|
机|jī|木|6|w|爷爷坐[飞机]回来。|yé ye zuò fēi jī huí lái|桥
`);
// ---- 10 好品德 (二下) ----
addSet(['好品德', 'hǎo pǐn dé', 'Les bonnes qualités', 'Good character', '🤝', '🌟', '二年级下'], `
感|gǎn|心|13|w|我要[感谢]老师。|wǒ yào gǎn xiè lǎo shī|
谢|xiè|讠|12|w|他向我[道谢]。|tā xiàng wǒ dào xiè|
帮|bāng|巾|9|w|我来[帮忙]。|wǒ lái bāng máng|
助|zhù|力|7|w|同学们互相[帮助]。|tóng xué men hù xiāng bāng zhù|
努|nǔ|力|7|w|我要[努力]学习。|wǒ yào nǔ lì xué xí|助
认|rèn|讠|4|w|我[认识]很多字。|wǒ rèn shi hěn duō zì|
真|zhēn||10|w|他做作业很[认真]。|tā zuò zuò yè hěn rèn zhēn|
诚|chéng|讠|8||他是个[诚实]的孩子。|tā shì gè chéng shí de hái zi|真
实|shí|宀|8|w|我们要说[实话]。|wǒ men yào shuō shí huà|真
礼|lǐ|礻|5|w|小朋友要有[礼貌]。|xiǎo péng you yào yǒu lǐ mào|
`);

// =====================================================================
// build the units: odd = 识字 (sz), even = 写字 (xz)
// =====================================================================
const mkTitle = (fr, en, zh, py) => ({ fr, en, zh: H(zh, py) });
export const units = [];
const SZ = [], XZ = [];
SETS.forEach((s, i) => {
  const idSz = 'c' + (48 + i * 2), idXz = 'c' + (49 + i * 2);
  const wchars = s.chars.filter((c) => c.w);
  if (wchars.length < 6) throw new Error('too few write chars in ' + s.zh);
  units.push({
    id: idSz, icon: s.i1,
    title: mkTitle(`Caractères : ${s.fr} 识字`, `Characters: ${s.en} · 识字`, `识字：${s.zh}`, `shí zì ${s.zpy}`),
    pfeq: `Chinois — caractères à reconnaître (识字表), ${s.grade} (部编版) : ${s.fr.toLowerCase()}`,
    generate: makeGen(idSz, s.chars, s.chars, LEVELS_SZ),
  });
  units.push({
    id: idXz, icon: s.i2,
    title: mkTitle(`Écrire : ${s.fr} 写字`, `Writing: ${s.en} · 写字`, `写字：${s.zh}`, `xiě zì ${s.zpy}`),
    pfeq: `Chinois — caractères à écrire (写字表), ${s.grade} (部编版) : ${s.fr.toLowerCase()}`,
    generate: makeGen(idXz, wchars, s.chars, LEVELS_XZ),
  });
  SZ.push(idSz); XZ.push(idXz);
});

// sections that receive the new units (integrate in js/main.js)
export const ADD = { sz: SZ, xz: XZ };
