// Petit Hibou — English zone, extra units e40–e64: feelings, weather, likes, rooms, this/that, prepositions,
// can/can't, animals, shapes, numbers to 100, calendar, routines, question words, he/she/they, have/has,
// rhymes, sounds, sight words, Simon says, polite phrases, mini-stories, spelling, sentence building,
// helpers, -ing. Everything the child sees or hears is English (plain strings). Original content, Canadian spelling.

const EN = 'en-CA';
const say = (text) => ({ text, lang: EN });
const art = (w) => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const uniq = (a) => [...new Set(a)];
const PF = 'Anglais langue seconde, 2e année — ';

// Multiple choice with text options: `right` first (the engine shuffles).
function mc(key, prompt, right, wrong, o = {}) {
  const w = uniq(wrong).filter((x) => x !== right);
  const { speak, stim, ...extra } = o;
  const mk = (t) => (speak ? { text: t, say: say(t) } : { text: t });
  const q = { type: 'choice', key, prompt, options: [right, ...w].map(mk), answer: 0, ...extra };
  if (stim) q.stimulus = stim;
  return q;
}
// Multiple choice with emoji options.
function pics(key, prompt, right, pool, R, o = {}) {
  const { n = 2, stim, ...extra } = o;
  const w = R.sample(uniq(pool).filter((x) => x !== right), n);
  const q = { type: 'choice', key, prompt, options: [right, ...w].map((e) => ({ emoji: e })), answer: 0, ...extra };
  if (stim) q.stimulus = stim;
  return q;
}
const YES = { text: 'Yes', emoji: '✅' }, NO = { text: 'No', emoji: '❌' };
const yn = (key, prompt, truth, o = {}) => ({
  type: 'choice', key, prompt, options: [{ ...YES, say: say('Yes') }, { ...NO, say: say('No') }], answer: truth ? 0 : 1, fixedOrder: true, ...o,
});
const ordq = (key, prompt, tiles, o = {}) => ({ type: 'order', key, prompt, tiles, joiner: ' ', ...o });

// gen(tag, items, f): picks one item at random; key = tag + index.
const gen = (tag, items, f) => (R) => {
  const i = R.int(0, items.length - 1);
  return f(items[i], R, `${tag}${i}`, i);
};
// Text question/answer items: [q, right, wrong1, wrong2, ...]
const qaGen = (tag, items, o = {}) => gen(tag, items, ([q, a, ...w], R, k) => mc(k, q, a, w, { say: say(q), speak: true, ...o }));
// Same, with a picture stimulus: [emoji, q, right, wrong...]
const qaPicGen = (tag, items, o = {}) => gen(tag, items, ([e, q, a, ...w], R, k) => mc(k, q, a, w, { say: say(q), speak: true, stim: { emoji: e }, ...o }));
// Listening: hear a sentence, tap the picture. vocab [{w,e}], tpls [(x)=>sentence]
const hearGen = (tag, vocab, tpls, excl = []) => (R) => {
  const ti = R.int(0, tpls.length - 1), vi = R.int(0, vocab.length - 1), x = vocab[vi];
  const clash = (y) => y.e === x.e || excl.some((g) => g.includes(y.e) && g.includes(x.e));
  return pics(`${tag}${ti}.${vi}`, 'Listen. Tap the right picture.', x.e, vocab.filter((y) => !clash(y)).map((y) => y.e), R, { say: say(tpls[ti](x)) });
};
// See a picture, tap the word.
const seeGen = (tag, vocab, prompt = 'What is this? Tap the word.') =>
  gen(tag, vocab, (x, R, k) => mc(k, prompt, x.w, R.sample(vocab.filter((y) => y.w !== x.w), 2).map((y) => y.w), { stim: { emoji: x.e }, say: say(prompt), speak: true }));
const levelUnit = (id, icon, titleFr, titleEn, pfeq, gens) => ({
  id, icon, title: { fr: titleFr, en: titleEn }, pfeq: PF + pfeq,
  generate(level, R) { return R.pick(gens[[1, 2, 3].includes(level) ? level : 2])(R); },
});

/* ================================================================== */
/*  e40 — Feelings                                                     */
/* ================================================================== */
const FEEL = [
  { w: 'happy', e: '😀' }, { w: 'sad', e: '😢' }, { w: 'angry', e: '😠' }, { w: 'scared', e: '😨' }, { w: 'tired', e: '😴' },
  { w: 'sick', e: '🤒' }, { w: 'excited', e: '🤩' }, { w: 'surprised', e: '😮' }, { w: 'bored', e: '😑' }, { w: 'cold', e: '🥶' },
  { w: 'hot', e: '🥵' }, { w: 'silly', e: '🤪' },
];
const FEEL_X = [['😀', '🤩', '🤪']];
const FEEL_SIT = [
  ['It is my birthday. I get a big gift.', 'happy', 'sad', 'angry', 'sick'],
  ['I lose my favourite toy.', 'sad', 'happy', 'excited', 'silly'],
  ['A big dog runs at me.', 'scared', 'happy', 'bored', 'silly'],
  ['I played all day. Now it is bedtime.', 'tired', 'excited', 'surprised', 'angry'],
  ['My friend breaks my toy on purpose.', 'angry', 'happy', 'tired', 'excited'],
  ['I have a fever and a sore tummy.', 'sick', 'happy', 'excited', 'silly'],
  ['Tomorrow we go to the zoo!', 'excited', 'sad', 'sick', 'scared'],
  ['Surprise! My friends are at my door!', 'surprised', 'sad', 'sick', 'bored'],
  ['I have nothing to do. I look out the window.', 'bored', 'excited', 'angry', 'scared'],
  ['It is snowing. I have no coat.', 'cold', 'hot', 'excited', 'silly'],
  ['It is a very hot day in July. I run in the sun.', 'hot', 'cold', 'sad', 'scared'],
  ['I make a funny face and a funny noise.', 'silly', 'sick', 'angry', 'scared'],
  ['I get a new puppy!', 'happy', 'angry', 'sick', 'bored'],
  ['I hear a loud noise in the dark.', 'scared', 'silly', 'excited', 'hot'],
  ['I did not win the game.', 'sad', 'excited', 'silly', 'hot'],
  ['I yawn and my eyes are closing.', 'tired', 'excited', 'angry', 'cold'],
];
const FEEL_WHY = [
  ['Sam is sad. Why?', 'His ice cream fell on the ground.', 'He won a prize.', 'He has a new bike.'],
  ['Mia is excited. Why?', 'Her cousins are coming to play.', 'She lost her hat.', 'She has a fever.'],
  ['Leo is scared. Why?', 'He hears loud thunder.', 'He eats a cookie.', 'He plays with his friend.'],
  ['Ana is angry. Why?', 'Her brother broke her drawing.', 'She got a gift.', 'She is in bed.'],
  ['Ben is tired. Why?', 'He ran and played all day.', 'He has a new toy.', 'He is eating lunch.'],
  ['Zoe is cold. Why?', 'She has no mittens in the snow.', 'She sits by the fire.', 'She is in a warm bed.'],
  ['Max is bored. Why?', 'He has nothing to do.', 'He is at a big party.', 'He is riding a bike.'],
  ['Lily is surprised. Why?', 'Her grandpa is at the door.', 'She is in her bed.', 'She is eating soup.'],
  ['Tom is sick. Why?', 'He has a fever.', 'He won a game.', 'He found a toy.'],
  ['Eva is happy. Why?', 'She gets a puppy.', 'She loses her mitten.', 'She has a headache.'],
  ['Jack is hot. Why?', 'It is summer and the sun is strong.', 'It is snowing.', 'He is in the fridge.'],
  ['Nina is sad. Why?', 'Her best friend moves away.', 'She is at a party.', 'She is eating pizza.'],
  ['Omar is proud. Why?', 'He can tie his shoes now.', 'He lost his bag.', 'He is sleepy.'],
  ['Kim is worried. Why?', 'Her cat is not home.', 'She is on a swing.', 'She has a new hat.'],
];
const e40 = levelUnit('e40', '😀', 'Comment je me sens', 'How do I feel?', 'les émotions (happy, sad, scared…) à l’écoute, en images et en situations', {
  1: [
    hearGen('f1h', FEEL, [(x) => `I am ${x.w}.`, (x) => `He is ${x.w}.`, (x) => `She is ${x.w}.`], FEEL_X),
    seeGen('f1s', FEEL, 'How does he feel? Tap the word.'),
  ],
  2: [
    gen('f2a', FEEL_SIT, ([s, a, ...w], R, k) => mc(k, `${s} How do I feel?`, a, w, { say: say(`${s} How do I feel?`), speak: true })),
    gen('f2w', FEEL_WHY, ([q, a, ...w], R, k) => mc(k, q, a, w, { say: say(q), speak: true })),
    gen('f2b', FEEL, (x, R, k) => mc(k, 'Which sentence fits the face?', `I am ${x.w}.`, R.sample(FEEL.filter((y) => y.w !== x.w), 2).map((y) => `I am ${y.w}.`), { stim: { emoji: x.e }, speak: true })),
  ],
  3: [
    gen('f3a', FEEL_WHY, ([q, a, ...w], R, k) => mc(k, q, a, w, { say: say(q), speak: true })),
    gen('f3c', FEEL_SIT, ([s, a, ...w], R, k) => mc(k, `${s} How do I feel?`, a, w, { say: say(`${s} How do I feel?`), speak: true })),
    gen('f3b', FEEL_SIT, ([s, a], R, k) => {
      const e = FEEL.find((x) => x.w === a).e;
      return pics(k, `${s} How do I feel?`, e, FEEL.filter((x) => x.e !== e && !FEEL_X[0].includes(x.e)).map((x) => x.e), R, { say: say(`${s} How do I feel?`) });
    }),
  ],
});

/* ================================================================== */
/*  e41 — Weather and what I need                                      */
/* ================================================================== */
const WX = [
  { w: 'sunny', e: '☀️' }, { w: 'rainy', e: '🌧️' }, { w: 'snowy', e: '❄️' }, { w: 'windy', e: '💨' },
  { w: 'cloudy', e: '☁️' }, { w: 'stormy', e: '⛈️' }, { w: 'foggy', e: '🌫️' }, { w: 'hot', e: '🥵' }, { w: 'cold', e: '🥶' },
];
const WX_NEED = [
  ['rainy', 'umbrella', '☂️'], ['snowy', 'mittens', '🧤'], ['sunny', 'sunglasses', '🕶️'], ['cold', 'scarf', '🧣'],
  ['hot', 'shorts', '🩳'], ['windy', 'kite', '🪁'], ['stormy', 'raincoat', '🧥'],
];
const WX_NEED4 = [['rainy', 'umbrella'], ['snowy', 'mittens'], ['windy', 'kite'], ['sunny', 'sunglasses']];
const WX_GEAR = ['☂️', '🧤', '🕶️', '🧣', '🩳', '🪁', '🧥', '🩴', '👢'];
const WX_QA = [
  ['What do you wear when it is snowy?', 'A coat, a hat and mittens', 'Shorts and sandals', 'A swimsuit and a towel'],
  ['What do you take when it is rainy?', 'An umbrella', 'A snow shovel', 'Sunglasses'],
  ['What do you wear on a hot, sunny day?', 'Shorts and a sun hat', 'Boots and a scarf', 'A big winter coat'],
  ['It is windy. What can you fly?', 'A kite', 'A snowman', 'An umbrella boat'],
  ['It is snowy. What can you build?', 'A snowman', 'A sandcastle', 'A kite'],
  ['It is rainy. What can you jump in?', 'Puddles', 'Snow castles', 'Sand'],
  ['It is sunny and hot. What do you eat?', 'Ice cream', 'Hot soup', 'Hot chocolate'],
  ['It is cold. What do you drink?', 'Hot chocolate', 'Cold juice with ice', 'Ice water'],
  ['Which season is the coldest?', 'Winter', 'Summer', 'Spring'],
  ['Which season is the hottest?', 'Summer', 'Winter', 'Fall'],
  ['In which season do leaves turn red and orange?', 'Fall', 'Summer', 'Spring'],
  ['In which season do flowers come out?', 'Spring', 'Winter', 'Fall'],
  ['Where does the sun come from?', 'The sky', 'The ground', 'The sea'],
  ['What do you see after the rain and the sun?', 'A rainbow', 'A snowman', 'A kite'],
  ['What do you hear in a storm?', 'Thunder', 'Birds in a nest', 'A quiet song'],
  ['What is white and falls from the sky in winter?', 'Snow', 'Sand', 'Leaves'],
];
const WX_LOGIC = [
  ['Mia puts on her boots and takes her umbrella. What is the weather?', 'Rainy', 'Sunny', 'Snowy'],
  ['Leo puts on sunglasses and a sun hat. What is the weather?', 'Sunny', 'Snowy', 'Stormy'],
  ['Ana puts on a hat, a scarf and mittens. What is the weather?', 'Cold and snowy', 'Hot and sunny', 'Warm and sunny'],
  ['Ben flies his kite. What is the weather?', 'Windy', 'Foggy', 'Stormy'],
  ['Zoe hears thunder and sees lightning. What is the weather?', 'Stormy', 'Sunny', 'Windy'],
  ['It is a day in July. The sun is out. Which season is it?', 'Summer', 'Winter', 'Fall'],
  ['It is January. Snow is on the ground. Which season is it?', 'Winter', 'Summer', 'Spring'],
  ['The leaves are red and orange. Which season is it?', 'Fall', 'Spring', 'Winter'],
  ['The flowers come out and baby birds sing. Which season is it?', 'Spring', 'Fall', 'Winter'],
  ['Sam cannot see the tree across the street. What is the weather?', 'Foggy', 'Sunny', 'Windy'],
  ['It is a grey sky but there is no rain. What is the weather?', 'Cloudy', 'Sunny', 'Snowy'],
  ['Tom wears shorts and eats ice cream. Which weather is it?', 'Hot', 'Cold', 'Snowy'],
  ['Lily wears a big coat and her nose is red. What is the weather?', 'Cold', 'Hot', 'Sunny'],
  ['Max plays at the beach and swims. Which season is it?', 'Summer', 'Winter', 'Fall'],
];
const e41 = levelUnit('e41', '🌦️', 'La météo et ce qu’il me faut', 'Weather and what I need', 'la météo, les saisons et ce qu’on porte ou prend selon le temps', {
  1: [
    hearGen('w1h', WX, [(x) => `It is ${x.w}.`, (x) => `Look! It is ${x.w} today.`, (x) => `Today is a ${x.w} day.`], [['🥶', '❄️'], ['🥵', '☀️'], ['☁️', '🌫️'], ['💨', '🌫️']]),
    seeGen('w1s', WX, 'What is the weather? Tap the word.'),
    gen('w1n', WX_NEED, ([w, g, e], R, k) => pics(k, `It is ${w}. What do I need?`, e, WX_GEAR, R, { say: say(`It is ${w}. What do I need?`) })),
    gen('w1t', WX, (x, R, k) => {
      const t = R.chance(0.5), other = R.pick(WX.filter((y) => y.w !== x.w && !['hot', 'cold'].includes(y.w) === !['hot', 'cold'].includes(x.w)));
      const s = `It is ${t ? x.w : other.w}.`;
      return yn(`${k}${t ? 't' : 'f'}${t ? '' : other.w}`, 'Listen. Does it match the picture?', t, { say: say(s), stimulus: { emoji: x.e } });
    }),
  ],
  2: [
    qaGen('w2a', WX_QA),
    qaGen('w2l', WX_LOGIC.slice(0, 8)),
    gen('w2c', WX, (x, R, k) => mc(k, 'Which sentence is true?', `It is ${x.w} today.`, R.sample(WX.filter((y) => y.w !== x.w), 2).map((y) => `It is ${y.w} today.`), { stim: { emoji: x.e }, speak: true })),
    gen('w2b', WX_NEED, ([w, g, e], R, k) => mc(k, `It is ${w}. I need my ___.`, g, WX_NEED.filter((y) => y[1] !== g).map((y) => y[1]), { speak: true })),
  ],
  3: [
    qaGen('w3a', WX_LOGIC),
    qaGen('w3q', WX_QA),
    gen('w3n', WX_NEED4, ([w, g], R, k) => mc(k, `Mia says: I need my ${g}. What is the weather?`, cap(w), R.sample(WX_NEED4.filter((y) => y[0] !== w), 2).map((y) => cap(y[0])), { speak: true })),
    gen('w3b', WX, (x, R, k) => mc(k, 'Which sentence is true?', `It is ${x.w} today.`, R.sample(WX.filter((y) => y.w !== x.w), 2).map((y) => `It is ${y.w} today.`), { stim: { emoji: x.e }, speak: true })),
  ],
});

/* ================================================================== */
/*  e42 — I like / I do not like                                       */
/* ================================================================== */
const FOOD = [
  ['pizza', '🍕'], ['apples', '🍎'], ['bananas', '🍌'], ['carrots', '🥕'], ['cheese', '🧀'], ['milk', '🥛'], ['cookies', '🍪'],
  ['ice cream', '🍦'], ['bread', '🍞'], ['eggs', '🥚'], ['soup', '🍲'], ['fish', '🐟'], ['grapes', '🍇'], ['popcorn', '🍿'],
  ['french fries', '🍟'], ['spaghetti', '🍝'],
].map(([w, e]) => ({ w, e }));
const LIKE_FILL = [
  ['She ___ ice cream.', 'likes', 'like'], ['I ___ pizza.', 'like', 'likes'], ['He ___ apples.', 'likes', 'like'],
  ['They ___ cookies.', 'like', 'likes'], ['We ___ soup.', 'like', 'likes'], ['My dog ___ bones.', 'likes', 'like'],
  ['I do not ___ carrots.', 'like', 'likes'], ['She does not ___ fish.', 'like', 'likes'], ['He does not ___ eggs.', 'like', 'likes'],
  ['You ___ bananas.', 'like', 'likes'], ['My sister ___ popcorn.', 'likes', 'like'], ['The children ___ milk.', 'like', 'likes'],
  ['My mom ___ soup.', 'likes', 'like'], ['We do not ___ spaghetti.', 'like', 'likes'], ['Ben ___ french fries.', 'likes', 'like'],
  ['My cat ___ fish.', 'likes', 'like'], ['I ___ not like grapes.', 'do', 'does', 'is'], ['She ___ not like cheese.', 'does', 'do', 'is'],
  ['Tom and Max ___ not like soup.', 'do', 'does', 'is'], ['Dad ___ not like pizza.', 'does', 'do', 'are'],
];
const LIKE_STORY = [
  ['Ben likes apples. He does not like carrots. What does Ben like?', 'Apples', 'Carrots', 'Fish'],
  ['Ben likes apples. He does not like carrots. What does Ben not like?', 'Carrots', 'Apples', 'Milk'],
  ['Mia likes pizza and ice cream. Does Mia like pizza?', 'Yes, she does.', 'No, she does not.', 'Yes, she is.'],
  ['Mia likes pizza and ice cream. Does Mia like soup?', 'We do not know.', 'Yes, she does.', 'No, she is not.'],
  ['Sam does not like fish. Does Sam like fish?', 'No, he does not.', 'Yes, he does.', 'Yes, he is.'],
  ['Leo and Ana like cookies. Do they like cookies?', 'Yes, they do.', 'No, they do not.', 'Yes, they are.'],
  ['Mom likes tea. Dad likes milk. Who likes milk?', 'Dad', 'Mom', 'Tea'],
  ['Mom likes tea. Dad likes milk. Who likes tea?', 'Mom', 'Dad', 'Milk'],
  ['Zoe likes bananas. She does not like grapes. Which fruit does Zoe like?', 'Bananas', 'Grapes', 'Pizza'],
  ['The rabbit likes carrots. It does not like fish. What does the rabbit eat?', 'Carrots', 'Fish', 'Pizza'],
  ['I like soup when it is cold. When do I like soup?', 'When it is cold', 'When it is hot', 'When it is sunny'],
  ['Kim likes to swim. She does not like to run. What does Kim like?', 'To swim', 'To run', 'To sleep'],
  ['Tom likes to read. He does not like to paint. What does Tom not like?', 'To paint', 'To read', 'To sing'],
  ['The twins like hockey. They do not like soccer. What do the twins like?', 'Hockey', 'Soccer', 'Tennis'],
];
const e42 = levelUnit('e42', '👍', 'J’aime / je n’aime pas', 'I like / I do not like', 'exprimer ses goûts : I like, I do not like, she likes, does not like', {
  1: [
    gen('l1h', FOOD, (x, R, k) => {
      const neg = R.chance(0.5);
      return pics(`${k}${neg ? 'n' : 'p'}`, 'Listen. Tap the right picture.', x.e, FOOD.map((y) => y.e), R, { say: say(neg ? `I do not like ${x.w}.` : `I like ${x.w}.`) });
    }),
    gen('l1s', FOOD, (x, R, k) => {
      const neg = R.chance(0.5), y = R.pick(FOOD.filter((z) => z.w !== x.w));
      const right = neg ? `I do not like ${x.w}.` : `I like ${x.w}.`;
      return mc(`${k}${neg ? 'n' : 'p'}`, 'Which sentence matches the picture?', right, [neg ? `I like ${x.w}.` : `I do not like ${x.w}.`, neg ? `I do not like ${y.w}.` : `I like ${y.w}.`], { stim: { text: `${x.e} ${neg ? '👎' : '👍'}` }, speak: true });
    }),
  ],
  2: [
    gen('l2f', LIKE_FILL, ([s, a, ...w], R, k) => mc(k, s, a, w, { speak: true })),
    gen('l2q', FOOD, (x, R, k) => {
      const yes = R.chance(0.5), q = `Do you like ${x.w}?`;
      return mc(`${k}${yes ? 'y' : 'n'}`, q, yes ? 'Yes, I do.' : 'No, I do not.', [yes ? 'No, I do not.' : 'Yes, I do.', 'Yes, I am.'], { stim: { text: `${x.e} ${yes ? '👍' : '👎'}` }, say: say(q), speak: true });
    }),
  ],
  3: [
    qaGen('l3s', LIKE_STORY),
    gen('l3p', FOOD, (x, R, k) => {
      const who = R.pick([['Mia', 'she', 'Does', 'She'], ['Leo', 'he', 'Does', 'He'], ['The kids', 'they', 'Do', 'They']]);
      const yes = R.chance(0.5);
      return mc(`${k}${who[0]}${yes ? 'y' : 'n'}`, `Look at the picture. Which sentence is true?`,
        yes ? `${who[0]} ${who[2] === 'Do' ? 'like' : 'likes'} ${x.w}.` : `${who[0]} ${who[2] === 'Do' ? 'do not like' : 'does not like'} ${x.w}.`,
        [yes ? `${who[0]} ${who[2] === 'Do' ? 'do not like' : 'does not like'} ${x.w}.` : `${who[0]} ${who[2] === 'Do' ? 'like' : 'likes'} ${x.w}.`, `${who[0]} ${who[2] === 'Do' ? 'like' : 'likes'} fish.`],
        { stim: { text: `${who[0] === 'Mia' ? '👧' : who[0] === 'Leo' ? '👦' : '👧👦'} ${yes ? '👍' : '👎'} ${x.e}` }, speak: true });
    }),
  ],
});

/* ================================================================== */
/*  e43 — Rooms of the house                                           */
/* ================================================================== */
const ROOM = [
  { w: 'bedroom', e: '🛏️' }, { w: 'kitchen', e: '🍳' }, { w: 'bathroom', e: '🚿' }, { w: 'living room', e: '🛋️' },
  { w: 'garden', e: '🌷' }, { w: 'garage', e: '🚗' },
];
const ROOM_DO = [
  ['Where do you sleep?', 0], ['Where do you cook dinner?', 1], ['Where do you take a shower?', 2], ['Where do you watch TV?', 3],
  ['Where do you plant flowers?', 4], ['Where do you park the car?', 5], ['Where do you keep your pyjamas?', 0],
  ['Where do you wash your hands?', 2], ['Where is the fridge?', 1], ['Where is the sofa?', 3], ['Where is the bathtub?', 2],
  ['Where is the stove?', 1], ['Where do you brush your teeth?', 2], ['Where do you bake a cake?', 1], ['Where do you dream?', 0],
  ['Where do you read on the sofa?', 3], ['Where do you pick flowers and play outside?', 4], ['Where is the bed?', 0],
];
const ROOM_TXT = [
  ['Which room has a fridge?', 'The kitchen', 'The bedroom', 'The garage'],
  ['Which room has a bed?', 'The bedroom', 'The kitchen', 'The garden'],
  ['Which room has a bathtub?', 'The bathroom', 'The living room', 'The garage'],
  ['Which room has a sofa and a TV?', 'The living room', 'The bathroom', 'The garden'],
  ['Which room has flowers and a tree?', 'The garden', 'The kitchen', 'The bedroom'],
  ['Which room has a car in it?', 'The garage', 'The living room', 'The bathroom'],
  ['In which room do you eat breakfast?', 'The kitchen', 'The garage', 'The garden'],
  ['In which room do you brush your teeth?', 'The bathroom', 'The garage', 'The kitchen'],
  ['In which room do you put on your pyjamas?', 'The bedroom', 'The garden', 'The garage'],
  ['Which room has a toilet?', 'The bathroom', 'The bedroom', 'The living room'],
  ['Which room has a stove and a sink?', 'The kitchen', 'The bedroom', 'The garden'],
  ['Which room has a desk and a lamp for homework?', 'The bedroom', 'The garage', 'The bathroom'],
  ['In which room do you play board games with your family?', 'The living room', 'The garage', 'The bathroom'],
  ['In which room do you wash the dishes?', 'The kitchen', 'The bedroom', 'The garden'],
  ['Which room do you not need a roof for?', 'The garden', 'The kitchen', 'The bathroom'],
  ['Which room has a shower and a sink?', 'The bathroom', 'The living room', 'The kitchen'],
];
const ROOM_RIDDLE = [
  ['Mom is cooking dinner. Where is she?', 'In the kitchen', 'In the garage', 'In the bathroom'],
  ['Dad is washing the car. Where is he?', 'In the garage', 'In the bedroom', 'In the kitchen'],
  ['The baby is sleeping. Where is the baby?', 'In the bedroom', 'In the garden', 'In the kitchen'],
  ['Grandma is watching TV. Where is she?', 'In the living room', 'In the bathroom', 'In the garage'],
  ['I am in the bath with a rubber duck. Where am I?', 'In the bathroom', 'In the garden', 'In the living room'],
  ['I smell the flowers and the bees buzz. Where am I?', 'In the garden', 'In the kitchen', 'In the bedroom'],
  ['I am eating cereal and drinking milk. Where am I?', 'In the kitchen', 'In the bedroom', 'In the garage'],
  ['I am putting on my pyjamas and my slippers. Where am I?', 'In the bedroom', 'In the garage', 'In the garden'],
  ['We sit on the sofa and read a book. Where are we?', 'In the living room', 'In the bathroom', 'In the garden'],
  ['The dog plays with a ball on the grass. Where is it?', 'In the garden', 'In the kitchen', 'In the bathroom'],
  ['I brush my teeth and wash my face. Where am I?', 'In the bathroom', 'In the living room', 'In the garage'],
  ['There is a bike, a tool box and a car here. Where am I?', 'In the garage', 'In the bedroom', 'In the kitchen'],
  ['I make a sandwich and put it on a plate. Where am I?', 'In the kitchen', 'In the garden', 'In the bathroom'],
  ['Mia is looking for her toys under the bed. Where is she?', 'In the bedroom', 'In the garage', 'In the garden'],
];
const e43 = levelUnit('e43', '🏠', 'Les pièces de la maison', 'Rooms of my house', 'les pièces de la maison et ce qu’on y fait', {
  1: [
    gen('r1q', ROOM_DO, ([q, i], R, k) => pics(k, q, ROOM[i].e, ROOM.map((r) => r.e), R, { say: say(q) })),
    hearGen('r1h', ROOM, [(x) => `I am in the ${x.w}.`, (x) => `This is the ${x.w}.`, (x) => `Let us go to the ${x.w}.`]),
    seeGen('r1s', ROOM, 'Which room is this? Tap the word.'),
  ],
  2: [
    qaGen('r2a', ROOM_TXT), qaGen('r2r', ROOM_RIDDLE.slice(0, 8)),
    gen('r2b', ROOM_DO, ([q, i], R, k) => mc(k, q, `In the ${ROOM[i].w}`, R.sample(ROOM.filter((_, j) => j !== i), 2).map((r) => `In the ${r.w}`), { say: say(q), speak: true })),
  ],
  3: [qaGen('r3a', ROOM_RIDDLE), qaGen('r3b', ROOM_TXT), gen('r3c', ROOM_DO, ([q, i], R, k) => mc(k, q, `In the ${ROOM[i].w}`, R.sample(ROOM.filter((_, j) => j !== i), 2).map((r) => `In the ${r.w}`), { say: say(q), speak: true }))],
});

/* ================================================================== */
/*  e44 — This / that / these / those                                  */
/* ================================================================== */
const THING = [
  ['pencil', 'pencils', '✏️'], ['book', 'books', '📖'], ['ball', 'balls', '⚽'], ['hat', 'hats', '🧢'], ['cup', 'cups', '🥤'],
  ['bag', 'bags', '🎒'], ['shoe', 'shoes', '👟'], ['apple', 'apples', '🍎'], ['cookie', 'cookies', '🍪'], ['star', 'stars', '⭐'],
  ['flower', 'flowers', '🌸'], ['kite', 'kites', '🪁'], ['toy car', 'toy cars', '🚗'], ['cake', 'cakes', '🎂'], ['bike', 'bikes', '🚲'],
  ['balloon', 'balloons', '🎈'],
];
const near1 = (t) => `I hold ${art(t[0])} in my hand.`, far1 = (t) => `${cap(art(t[0]))} is on the other side of the room.`;
const near2 = (t) => `I hold two ${t[1]} in my hands.`, far2 = (t) => `Two ${t[1]} are on the other side of the room.`;
const ctx = (t, pl, near) => (pl ? (near ? near2(t) : far2(t)) : (near ? near1(t) : far1(t)));
const e44 = levelUnit('e44', '👉', 'This, that, these, those', 'This, that, these, those', 'les démonstratifs this / that (près, loin) et these / those (pluriel)', {
  1: [
    gen('d1', THING, (t, R, k) => {
      const near = R.chance(0.5);
      return mc(`${k}${near ? 'n' : 'f'}`, `___ is ${art(t[0])}. Choose the right word.`, near ? 'This' : 'That', near ? ['That', 'These'] : ['This', 'These'],
        { stim: { text: `${t[2]}  ${near ? '(near me)' : '(far from me)'}` }, speak: true });
    }),
    gen('d1c', THING, (t, R, k) => {
      const near = R.chance(0.5);
      return mc(`${k}${near ? 'n' : 'f'}`, `${ctx(t, false, near)} ___ is my ${t[0]}.`, near ? 'This' : 'That', near ? ['That', 'These'] : ['This', 'These'], { speak: true });
    }),
  ],
  2: [
    gen('d2', THING, (t, R, k) => {
      const near = R.chance(0.5), pl = R.chance(0.5);
      const right = pl ? (near ? 'These' : 'Those') : (near ? 'This' : 'That');
      return mc(`${k}${near ? 'n' : 'f'}${pl ? 'p' : 's'}`, `${ctx(t, pl, near)} ___ ${pl ? 'are' : 'is'} my ${pl ? t[1] : t[0]}.`, right, ['This', 'That', 'These', 'Those'].filter((x) => x !== right), { speak: true });
    }),
  ],
  3: [
    gen('d3', THING, (t, R, k) => {
      const near = R.chance(0.5), pl = R.chance(0.5);
      const right = pl ? `${near ? 'These' : 'Those'} are ${t[1]}.` : `${near ? 'This' : 'That'} is ${art(t[0])}.`;
      const wrong = pl ? [`${near ? 'Those' : 'These'} are ${t[1]}.`, `${near ? 'This' : 'That'} is ${art(t[0])}.`, `${near ? 'These' : 'Those'} is ${art(t[0])}.`]
        : [`${near ? 'That' : 'This'} is ${art(t[0])}.`, `${near ? 'These' : 'Those'} are ${t[1]}.`, `${near ? 'This' : 'That'} are ${t[1]}.`];
      return mc(`${k}${near ? 'n' : 'f'}${pl ? 'p' : 's'}`, `${ctx(t, pl, near)} Which sentence is right?`, right, wrong, { speak: true, stim: { emoji: t[2] } });
    }),
    gen('d3q', THING, (t, R, k) => {
      const near = R.chance(0.5);
      return mc(`${k}${near ? 'n' : 'f'}`, `${ctx(t, false, near)} Which question is right?`, `Is ${near ? 'this' : 'that'} your ${t[0]}?`, [`Is ${near ? 'that' : 'this'} your ${t[0]}?`, `Are ${near ? 'this' : 'that'} your ${t[0]}?`, `Are ${near ? 'these' : 'those'} your ${t[0]}?`], { speak: true });
    }),
  ],
});

/* ================================================================== */
/*  e45 — in, on, under, next to, behind (picture scenes)              */
/* ================================================================== */
const PITEM = [
  ['🐱', 'cat'], ['🐶', 'dog'], ['⚽', 'ball'], ['🐦', 'bird'], ['🦆', 'duck'], ['🍎', 'apple'], ['🧸', 'teddy bear'], ['🐸', 'frog'],
  ['🐭', 'mouse'], ['🐰', 'rabbit'], ['⭐', 'star'], ['🍌', 'banana'],
];
const PREP_BOX = ['in', 'on', 'next to', 'behind'], PREP_TABLE = ['on', 'under', 'next to'];
const PREPS = ['in', 'on', 'under', 'next to', 'behind'];
function sceneSvg(prep, item, furn) {
  const ground = '<line x1="5" y1="95" x2="155" y2="95" stroke="#8b7355" stroke-width="3" stroke-linecap="round"/>';
  const emo = (x, y, s = 36) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${item}</text>`;
  const box = (x) => `<rect x="${x}" y="55" width="60" height="40" rx="3" fill="#d9a566" stroke="#7a5230" stroke-width="3"/><rect x="${x}" y="55" width="60" height="8" fill="#c58f4c" stroke="#7a5230" stroke-width="3"/>`;
  const table = (x) => `<rect x="${x}" y="45" width="80" height="9" rx="2" fill="#a9744a" stroke="#6b4423" stroke-width="2.5"/><rect x="${x + 5}" y="54" width="7" height="41" fill="#a9744a" stroke="#6b4423" stroke-width="2"/><rect x="${x + 68}" y="54" width="7" height="41" fill="#a9744a" stroke="#6b4423" stroke-width="2"/>`;
  let body = '';
  if (furn === 'box') {
    if (prep === 'in') body = `<rect x="50" y="55" width="60" height="40" fill="#b07a3a"/>${emo(80, 74)}<rect x="50" y="68" width="60" height="27" rx="3" fill="#d9a566" stroke="#7a5230" stroke-width="3"/><rect x="46" y="64" width="68" height="8" rx="2" fill="#c58f4c" stroke="#7a5230" stroke-width="3"/>`;
    else if (prep === 'on') body = `${box(50)}${emo(80, 54)}`;
    else if (prep === 'next to') body = `${box(25)}${emo(115, 93)}`;
    else body = `${emo(98, 93, 40)}${box(38)}`; // behind
  } else {
    if (prep === 'on') body = `${table(40)}${emo(80, 44)}`;
    else if (prep === 'under') body = `${table(40)}${emo(80, 93, 30)}`;
    else body = `${table(20)}${emo(128, 93)}`; // next to
  }
  return `<svg viewBox="0 0 160 105" xmlns="http://www.w3.org/2000/svg">${ground}${body}</svg>`;
}
const sceneKey = (it, prep, furn) => `${it[1]}.${prep}.${furn}`;
const PREP_QA = [
  ['The cat is on the sofa. The dog is under the sofa. Where is the dog?', 'Under the sofa', 'On the sofa', 'Next to the sofa'],
  ['The cat is on the sofa. The dog is under the sofa. Where is the cat?', 'On the sofa', 'Under the sofa', 'In the sofa'],
  ['The ball is in the box. The box is on the table. Where is the box?', 'On the table', 'In the table', 'Under the table'],
  ['The ball is in the box. The box is on the table. Where is the ball?', 'In the box', 'On the box', 'Under the box'],
  ['The bird is in the tree. The nest is in the tree too. Where is the bird?', 'In the tree', 'Under the tree', 'Behind the tree'],
  ['Mia is next to Leo. Leo is next to Ana. Who is next to Leo?', 'Mia and Ana', 'Only Mia', 'Nobody'],
  ['The shoes are under the bed. The slippers are next to the bed. Where are the shoes?', 'Under the bed', 'Next to the bed', 'On the bed'],
  ['The shoes are under the bed. The slippers are next to the bed. Where are the slippers?', 'Next to the bed', 'Under the bed', 'In the bed'],
  ['The mouse is behind the door. Can you see the mouse?', 'No, it is behind the door.', 'Yes, it is on the door.', 'Yes, it is under the door.'],
  ['The book is on the desk. The pencil is in the desk. Where is the pencil?', 'In the desk', 'On the desk', 'Under the desk'],
  ['The fish is in the water. The duck is on the water. Which one is in the water?', 'The fish', 'The duck', 'Both'],
  ['The apple is in the bag. The bag is under the chair. Where is the apple?', 'In the bag', 'Under the bag', 'On the chair'],
  ['Where do you put your hat? You put it on your ...', 'head', 'foot', 'hand'],
  ['Where do you put your socks? You put them on your ...', 'feet', 'head', 'hands'],
  ['The teddy bear is on the bed. The bed is in the bedroom. Where is the teddy bear?', 'On the bed, in the bedroom', 'Under the bed, in the kitchen', 'In the garden'],
  ['The frog is behind the rock. The snail is next to the rock. Which animal can you see easily?', 'The snail', 'The frog', 'Both are hidden'],
];
const e45 = levelUnit('e45', '📦', 'In, on, under, next to, behind', 'In, on, under, next to, behind', 'les prépositions de lieu avec des images (in, on, under, next to, behind)', {
  1: [
    (R) => {
      const it = R.pick(PITEM), furn = R.pick(['box', 'table']), prep = R.pick(furn === 'box' ? PREP_BOX : PREP_TABLE);
      const q = `Where is the ${it[1]}?`;
      return mc(`p1${sceneKey(it, prep, furn)}`, q, prep, R.sample(PREPS.filter((p) => p !== prep), 3), { stim: { svg: sceneSvg(prep, it[0], furn) }, say: say(q), speak: true });
    },
    (R) => {
      const it = R.pick(PITEM), furn = R.pick(['box', 'table']), prep = R.pick(furn === 'box' ? PREP_BOX : PREP_TABLE);
      const t = R.chance(0.5), wrong = R.pick((furn === 'box' ? PREP_BOX : PREP_TABLE).filter((p) => p !== prep));
      const s = `The ${it[1]} is ${t ? prep : wrong} the ${furn}.`;
      return yn(`p1y${sceneKey(it, t ? prep : wrong, furn)}${t ? 't' : prep}`, 'Listen. Does it match the picture?', t, { stimulus: { svg: sceneSvg(prep, it[0], furn) }, say: say(s) });
    },
  ],
  2: [
    (R) => {
      const it = R.pick(PITEM), furn = R.pick(['box', 'table']), P = furn === 'box' ? PREP_BOX : PREP_TABLE, prep = R.pick(P);
      const others = R.sample(P.filter((p) => p !== prep), 2);
      return {
        type: 'choice', key: `p2${sceneKey(it, prep, furn)}`, prompt: 'Listen. Tap the right picture.', say: say(`The ${it[1]} is ${prep} the ${furn}.`),
        options: [prep, ...others].map((p) => ({ svg: sceneSvg(p, it[0], furn) })), answer: 0,
      };
    },
    (R) => {
      const it = R.pick(PITEM), furn = R.pick(['box', 'table']), prep = R.pick(furn === 'box' ? PREP_BOX : PREP_TABLE);
      const right = `The ${it[1]} is ${prep} the ${furn}.`;
      const wrong = R.sample((furn === 'box' ? PREP_BOX : PREP_TABLE).filter((p) => p !== prep), 2).map((p) => `The ${it[1]} is ${p} the ${furn}.`);
      return mc(`p2s${sceneKey(it, prep, furn)}`, 'Which sentence matches the picture?', right, wrong, { stim: { svg: sceneSvg(prep, it[0], furn) }, speak: true });
    },
  ],
  3: [
    qaGen('p3a', PREP_QA),
    (R) => {
      const it = R.pick(PITEM), furn = R.pick(['box', 'table']), prep = R.pick(furn === 'box' ? PREP_BOX : PREP_TABLE);
      return mc(`p3f${sceneKey(it, prep, furn)}`, `The ${it[1]} is ___ the ${furn}.`, prep, R.sample(PREPS.filter((p) => p !== prep), 3), { stim: { svg: sceneSvg(prep, it[0], furn) }, speak: true });
    },
  ],
});

/* ================================================================== */
/*  e46 — can / can't                                                  */
/* ================================================================== */
const ABIL = [
  ['🐟', 'fish', ['swim'], ['fly', 'walk', 'read']], ['🐦', 'bird', ['fly', 'sing'], ['drive a car', 'read a book']],
  ['🐶', 'dog', ['run', 'bark', 'jump'], ['fly', 'drive a car', 'read a book']], ['🐱', 'cat', ['climb', 'jump', 'purr'], ['fly', 'drive a car', 'bark']],
  ['🐸', 'frog', ['jump', 'swim'], ['fly', 'bark']], ['🐰', 'rabbit', ['hop', 'run'], ['fly', 'read a book']],
  ['🐮', 'cow', ['moo', 'eat grass'], ['fly', 'climb a tree']], ['🐒', 'monkey', ['climb', 'swing'], ['fly', 'drive a car']],
  ['🐴', 'horse', ['run', 'jump'], ['fly', 'climb a tree']], ['🦆', 'duck', ['swim', 'fly', 'quack'], ['bark', 'drive a car']],
  ['🐷', 'pig', ['oink', 'run'], ['fly', 'read a book']], ['👶', 'baby', ['cry', 'crawl'], ['drive a car', 'read a book', 'ride a bike']],
  ['🐍', 'snake', ['crawl'], ['run', 'fly']], ['🐘', 'elephant', ['swim', 'spray water'], ['fly', 'climb a tree']],
];
const STM = ABIL.flatMap(([e, n, c, x]) => [...c.map((v) => ({ e, n, v, t: true })), ...x.map((v) => ({ e, n, v, t: false }))]);
const art2 = (n) => cap(art(n));
const CAN_FILL = [
  ['I ___ read a book. I am in grade two.', 'can', "can't"], ['A baby ___ drive a car.', "can't", 'can'], ['A fish ___ live on the grass.', "can't", 'can'],
  ['A bird ___ build a nest.', 'can', "can't"], ['We ___ see with our eyes.', 'can', "can't"], ['We ___ hear with our nose.', "can't", 'can'],
  ['A dog ___ bark.', 'can', "can't"], ['A cat ___ bark.', "can't", 'can'], ['I ___ fly like a bird.', "can't", 'can'],
  ['Children ___ ride a bike.', 'can', "can't"], ['A rock ___ run.', "can't", 'can'], ['A car ___ go fast.', 'can', "can't"],
  ['Birds ___ swim in the sky.', "can't", 'can'], ['A turtle ___ run very fast.', "can't", 'can'], ['A cheetah ___ run very fast.', 'can', "can't"],
  ['I ___ count to ten.', 'can', "can't"], ['A snowman ___ walk to school.', "can't", 'can'], ['A teacher ___ read a story.', 'can', "can't"],
  ['A bee ___ fly.', 'can', "can't"], ['A tree ___ talk.', "can't", 'can'],
];
const CAN_RIDDLE = [
  ['I live in the water. I can swim. I cannot walk. What am I?', 'A fish', 'A cat', 'A bird'],
  ['I have wings. I can fly and sing. What am I?', 'A bird', 'A fish', 'A cow'],
  ['I say moo. I can eat grass. What am I?', 'A cow', 'A dog', 'A frog'],
  ['I can bark and run. I like bones. What am I?', 'A dog', 'A cat', 'A pig'],
  ['I can jump high. I can swim. I say ribbit. What am I?', 'A frog', 'A horse', 'A fish'],
  ['I have long ears. I can hop. What am I?', 'A rabbit', 'A duck', 'A snake'],
  ['I climb trees and eat bananas. What am I?', 'A monkey', 'A fish', 'A pig'],
  ['I can purr and climb. I like milk. What am I?', 'A cat', 'A horse', 'A cow'],
  ['I have no legs. I can crawl. What am I?', 'A snake', 'A rabbit', 'A dog'],
  ['I am big. I have a long trunk. I can spray water. What am I?', 'An elephant', 'A mouse', 'A bird'],
  ['I can quack and swim. What am I?', 'A duck', 'A cow', 'A cat'],
  ['I can oink. I like mud. What am I?', 'A pig', 'A bird', 'A horse'],
];
const CAN_WHICH = [
  ['Which animal can fly?', '🐦', ['🐟', '🐮', '🐷']], ['Which animal can swim?', '🐟', ['🐮', '🐴', '🐷']], ['Which animal can hop?', '🐰', ['🐘', '🐷', '🐮']],
  ['Which animal can climb a tree?', '🐒', ['🐘', '🐮', '🐟']], ['Which animal can say moo?', '🐮', ['🐷', '🐶', '🐱']], ['Which animal can bark?', '🐶', ['🐱', '🐮', '🐸']],
  ['Which animal can crawl and has no legs?', '🐍', ['🐶', '🐰', '🐴']], ['Which animal can quack?', '🦆', ['🐶', '🐷', '🐮']], ['Which animal can purr?', '🐱', ['🐶', '🐷', '🐸']],
  ['Which animal can oink?', '🐷', ['🐮', '🐱', '🐴']], ['Which animal can spray water with its trunk?', '🐘', ['🐒', '🐷', '🐍']],
];
const e46 = levelUnit('e46', '💪', 'Je peux / je ne peux pas', 'I can / I can’t', 'can et can’t : dire ce que les animaux et les gens peuvent ou ne peuvent pas faire', {
  1: [
    gen('c1', STM, (s, R, k) => {
      const t = R.chance(0.5);
      return yn(`${k}${t ? 'a' : 'b'}`, 'Listen. Is it true?', t, { stimulus: { emoji: s.e }, say: say(`${art2(s.n)} ${s.t ? (t ? 'can' : "can't") : (t ? "can't" : 'can')} ${s.v}.`) });
    }),
    gen('c1q', STM, (s, R, k) => {
      const q = `Can ${art(s.n)} ${s.v}?`;
      return mc(k, q, s.t ? 'Yes, it can.' : "No, it can't.", [s.t ? "No, it can't." : 'Yes, it can.'], { stim: { emoji: s.e }, say: say(q), speak: true });
    }),
  ],
  2: [
    gen('c2', STM, (s, R, k) => mc(k, `${art2(s.n)} ___ ${s.v}.`, s.t ? 'can' : "can't", [s.t ? "can't" : 'can'], { stim: { emoji: s.e }, speak: true })),
    gen('c2f', CAN_FILL, ([s, a, b], R, k) => mc(k, s, a, [b], { speak: true })),
  ],
  3: [
    qaGen('c3r', CAN_RIDDLE),
    gen('c3w', CAN_WHICH, ([q, a, w], R, k) => pics(k, q, a, w, R, { say: say(q) })),
    gen('c3f', CAN_FILL, ([s, a, b], R, k) => mc(k, s, a, [b], { speak: true })),
  ],
});

/* ================================================================== */
/*  e47 — What animals eat and where they live                         */
/* ================================================================== */
const EATS = [
  ['rabbit', '🐰', 'carrots', '🥕'], ['cow', '🐮', 'grass', '🌿'], ['monkey', '🐵', 'bananas', '🍌'], ['bear', '🐻', 'honey', '🍯'],
  ['bird', '🐦', 'worms', '🪱'], ['dog', '🐶', 'bones', '🦴'], ['cat', '🐱', 'fish', '🐟'], ['mouse', '🐭', 'cheese', '🧀'],
  ['panda', '🐼', 'bamboo', '🎋'], ['squirrel', '🐿️', 'nuts', '🥜'], ['horse', '🐴', 'apples', '🍎'], ['chicken', '🐔', 'corn', '🌽'],
  ['giraffe', '🦒', 'leaves', '🍃'], ['frog', '🐸', 'flies', '🪰'],
];
const FOODS_E = EATS.map((x) => x[3]), ANIM_E = EATS.map((x) => x[1]);
const LIVES = [
  ['fish', 'in the water'], ['bird', 'in a nest'], ['bee', 'in a hive'], ['bear', 'in a cave'], ['spider', 'in a web'], ['cow', 'in a barn'],
  ['dog', 'in a doghouse'], ['horse', 'in a stable'], ['rabbit', 'in a burrow'], ['squirrel', 'in a tree'], ['frog', 'near a pond'],
  ['duck', 'on a pond'], ['monkey', 'in the jungle'], ['penguin', 'on the ice'], ['camel', 'in the desert'], ['whale', 'in the ocean'],
];
const LIVES_W = ['in a nest', 'in a cave', 'in a barn', 'in a web', 'in the desert', 'on the ice', 'in a hive', 'in the water'];
const ANIMAL_RIDDLE = [
  ['I have a very long neck. I eat leaves from tall trees. What am I?', 'A giraffe', 'A mouse', 'A frog'],
  ['I am black and white. I eat bamboo. What am I?', 'A panda', 'A cow', 'A cat'],
  ['I love honey. I sleep in a cave in winter. What am I?', 'A bear', 'A bee', 'A fish'],
  ['I have a bushy tail. I eat nuts. I climb trees. What am I?', 'A squirrel', 'A whale', 'A horse'],
  ['I am small and grey. I love cheese. What am I?', 'A mouse', 'A giraffe', 'A bear'],
  ['I give you eggs. I eat corn. What am I?', 'A chicken', 'A bear', 'A fish'],
  ['I give you milk. I eat grass. What am I?', 'A cow', 'A cat', 'A frog'],
  ['I make honey. I live in a hive. What am I?', 'A bee', 'A bear', 'A bird'],
  ['I make a web. I catch flies. What am I?', 'A spider', 'A rabbit', 'A duck'],
  ['I am very big. I live in the ocean. What am I?', 'A whale', 'A cow', 'A squirrel'],
  ['I have long ears. I eat carrots. I live in a burrow. What am I?', 'A rabbit', 'A fish', 'A horse'],
  ['I live on the ice. I cannot fly but I can swim. What am I?', 'A penguin', 'A bee', 'A camel'],
];
const e47 = levelUnit('e47', '🐾', 'Que mangent les animaux ?', 'What do animals eat?', 'ce que mangent les animaux et où ils vivent', {
  1: [
    gen('a1e', EATS, ([n, e, f, fe], R, k) => { const q = `What does the ${n} eat?`; return pics(k, q, fe, FOODS_E, R, { stim: { emoji: e }, say: say(q) }); }),
    gen('a1w', EATS, ([n, e, f, fe], R, k) => { const q = `Which animal eats ${f}?`; return pics(k, q, e, ANIM_E, R, { stim: { emoji: fe }, say: say(q) }); }),
    hearGen('a1h', EATS.map(([n, e, f]) => ({ w: n, e, f })), [(x) => `The ${x.w} eats ${x.f}.`, (x) => `Look at the ${x.w}! It likes ${x.f}.`]),
  ],
  2: [
    gen('a2e', EATS, ([n, e, f], R, k) => { const q = `What does ${art(n)} eat?`; return mc(k, q, cap(f), R.sample(EATS.filter((x) => x[0] !== n && x[2] !== f), 2).map((x) => cap(x[2])), { stim: { emoji: e }, say: say(q), speak: true }); }),
    gen('a2r', EATS, ([n, e, f], R, k) => { const q = `Which animal eats ${f}?`; return mc(k, q, cap(n), R.sample(EATS.filter((x) => x[0] !== n && x[2] !== f), 2).map((x) => cap(x[0])), { stim: { emoji: EATS.find((x) => x[0] === n)[3] }, say: say(q), speak: true }); }),
    gen('a2l', LIVES, ([n, h], R, k) => { const q = `Where does ${art(n)} live?`; return mc(k, q, cap(h), R.sample(LIVES_W.filter((x) => x !== h), 2).map(cap), { say: say(q), speak: true }); }),
  ],
  3: [
    qaGen('a3r', ANIMAL_RIDDLE),
    gen('a3s', EATS, ([n, e, f], R, k) => mc(k, 'Which sentence is true?', `The ${n} eats ${f}.`, R.sample(EATS.filter((x) => x[0] !== n && x[2] !== f), 2).map((x) => `The ${n} eats ${x[2]}.`), { stim: { emoji: e }, speak: true })),
    gen('a3l', LIVES, ([n, h], R, k) => mc(k, `Which sentence is true?`, `The ${n} lives ${h}.`, R.sample(LIVES_W.filter((x) => x !== h), 2).map((x) => `The ${n} lives ${x}.`), { speak: true })),
  ],
});

/* ================================================================== */
/*  e48 — Describe shapes: colour + size + shape                       */
/* ================================================================== */
const SHAPES = ['circle', 'square', 'triangle', 'rectangle', 'star', 'diamond', 'oval'];
const COLS = [
  ['red', '#e53935'], ['blue', '#1e88e5'], ['green', '#43a047'], ['yellow', '#fdd835'], ['orange', '#fb8c00'], ['purple', '#8e24aa'], ['pink', '#f06292'], ['brown', '#795548'],
];
const colHex = Object.fromEntries(COLS);
function shapeEl(kind, col, r, cx = 50, cy = 50) {
  const f = `fill="${colHex[col]}" stroke="#333" stroke-width="2.5" stroke-linejoin="round"`;
  switch (kind) {
    case 'circle': return `<circle cx="${cx}" cy="${cy}" r="${r}" ${f}/>`;
    case 'square': return `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" ${f}/>`;
    case 'rectangle': return `<rect x="${cx - r * 1.3}" y="${cy - r * 0.75}" width="${r * 2.6}" height="${r * 1.5}" ${f}/>`;
    case 'triangle': return `<polygon points="${cx},${cy - r} ${cx + r * 1.1},${cy + r * 0.9} ${cx - r * 1.1},${cy + r * 0.9}" ${f}/>`;
    case 'diamond': return `<polygon points="${cx},${cy - r * 1.2} ${cx + r * 0.8},${cy} ${cx},${cy + r * 1.2} ${cx - r * 0.8},${cy}" ${f}/>`;
    case 'oval': return `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.3}" ry="${r * 0.8}" ${f}/>`;
    default: { // star
      const pts = [];
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r * 1.1; pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); }
      return `<polygon points="${pts.join(' ')}" ${f}/>`;
    }
  }
}
const BIG = 32, SMALL = 15;
const oneSvg = (kind, col, size) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${shapeEl(kind, col, size === 'big' ? BIG : SMALL)}</svg>`;
const manySvg = (list) => { // list of [kind, col, size]
  const n = list.length, w = Math.min(120, 280 / n), W = Math.max(100, w * n);
  const inner = list.map(([kind, col, size], i) => shapeEl(kind, col, (size === 'big' ? 0.34 : 0.17) * w, w * i + w / 2, 50)).join('');
  return `<svg viewBox="0 0 ${W} 100" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
};
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const e48 = levelUnit('e48', '🔷', 'Je décris la forme', 'Shapes, colours and sizes', 'décrire une forme : couleur, grandeur et nom de la forme', {
  1: [
    (R) => {
      const kind = R.pick(SHAPES), col = R.pick(COLS)[0];
      const k2 = R.pick(SHAPES.filter((s) => s !== kind)), c2 = R.pick(COLS.filter((c) => c[0] !== col))[0], k3 = R.pick(SHAPES.filter((s) => s !== kind && s !== k2));
      return {
        type: 'choice', key: `s1${kind}.${col}`, prompt: 'Listen. Tap the right shape.', say: say(`${art(`${col} ${kind}`)}.`),
        options: [[kind, col], [kind, c2], [k2, col]].map(([a, b]) => ({ svg: oneSvg(a, b, 'big') })), answer: 0,
      };
    },
    gen('s1w', SHAPES.flatMap((s) => COLS.map((c) => [s, c[0]])), ([kind, col], R, k) => mc(k, 'What shape is this? Tap the word.', kind, R.sample(SHAPES.filter((s) => s !== kind), 2), { stim: { svg: oneSvg(kind, col, 'big') }, say: say('What shape is this?'), speak: true })),
    gen('s1c', SHAPES.flatMap((s) => COLS.map((c) => [s, c[0]])), ([kind, col], R, k) => mc(k, 'What colour is this shape? Tap the word.', col, R.sample(COLS.filter((c) => c[0] !== col), 2).map((c) => c[0]), { stim: { svg: oneSvg(kind, col, 'big') }, say: say('What colour is this shape?'), speak: true })),
  ],
  2: [
    (R) => {
      const kind = R.pick(SHAPES), col = R.pick(COLS)[0], size = R.pick(['big', 'small']), other = size === 'big' ? 'small' : 'big';
      const k2 = R.pick(SHAPES.filter((s) => s !== kind)), c2 = R.pick(COLS.filter((c) => c[0] !== col))[0];
      return {
        type: 'choice', key: `s2${size}.${kind}.${col}`, prompt: 'Listen. Tap the right shape.', say: say(`${art(`${size} ${col} ${kind}`)}.`),
        options: [[kind, col, size], [kind, col, other], [kind, c2, size], [k2, col, size]].slice(0, 4).map(([a, b, c]) => ({ svg: oneSvg(a, b, c) })), answer: 0,
      };
    },
    gen('s2s', SHAPES.flatMap((s) => COLS.map((c) => [s, c[0]])), ([kind, col], R, k) => {
      const size = R.pick(['big', 'small']);
      const right = `a ${size} ${col} ${kind}`, ph = (z, c, s) => `a ${z} ${c} ${s}`;
      const wrong = [ph(size === 'big' ? 'small' : 'big', col, kind), ph(size, R.pick(COLS.filter((c) => c[0] !== col))[0], kind), ph(size, col, R.pick(SHAPES.filter((s) => s !== kind)))];
      return mc(`${k}${size}`, 'Which words describe the shape?', right, wrong, { stim: { svg: oneSvg(kind, col, size) }, speak: true });
    }),
  ],
  3: [
    (R) => {
      const kind = R.pick(SHAPES), col = R.pick(COLS)[0], c = R.int(1, 4);
      const list = Array.from({ length: c }, () => [kind, col, 'big']);
      const noise = Array.from({ length: R.int(2, 4) }, () => (R.chance(0.5) ? [kind, R.pick(COLS.filter((x) => x[0] !== col))[0], 'big'] : [R.pick(SHAPES.filter((s) => s !== kind)), col, 'big']));
      const all = R.shuffle([...list, ...noise]);
      const q = `How many ${col} ${kind}s are there?`;
      const wrong = [0, 1, 2, 3, 4, 5].filter((x) => x !== c);
      return mc(`s3c${kind}.${col}.${c}`, q, String(c), R.sample(wrong, 2).map(String), { stim: { svg: manySvg(all) }, say: say(q), speak: true });
    },
    (R) => {
      const kind = R.pick(SHAPES), col = R.pick(COLS)[0], size = R.pick(['big', 'small']), c = R.int(1, 3);
      const mk = (n, z, cl, k) => manySvg(Array.from({ length: n }, () => [k, cl, z]));
      const p = (n) => (n === 1 ? `${NUMW[n]} ${size} ${col} ${kind}` : `${NUMW[n]} ${size} ${col} ${kind}s`);
      const nums = [1, 2, 3, 4].filter((x) => x !== c);
      return {
        type: 'choice', key: `s3d${size}.${kind}.${col}.${c}`, prompt: 'Listen. Tap the right shapes.', say: say(`${p(c)}.`),
        options: [mk(c, size, col, kind), mk(R.pick(nums), size, col, kind), mk(c, size === 'big' ? 'small' : 'big', col, kind)].map((svg) => ({ svg })), answer: 0,
      };
    },
  ],
});

/* ================================================================== */
/*  e49 — Numbers 20 to 100                                            */
/* ================================================================== */
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const numWord = (n) => (n === 100 ? 'one hundred' : n < 10 ? ONES[n] : n < 20 ? TEENS[n - 10] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''));
const numOpts = (n, R, lo = 10, hi = 99) => {
  const sw = Number(`${n % 10}${Math.floor(n / 10)}`);
  const c = uniq([n + 1, n - 1, n + 10, n - 10, sw, n + 2]).filter((x) => x !== n && x >= lo && x <= hi);
  return R.sample(c, 2).map(String);
};
const SKIP = [
  [[10, 20, 30, null, 50], 40, 10], [[20, 30, 40, null, 60], 50, 10], [[50, 60, null, 80, 90], 70, 10], [[30, 40, 50, 60, null], 70, 10],
  [[60, 70, 80, null, 100], 90, 10], [[5, 10, 15, null, 25], 20, 5], [[30, 35, 40, null, 50], 45, 5], [[50, 55, null, 65, 70], 60, 5],
  [[70, 75, 80, null, 90], 85, 5], [[90, 95, null], 100, 5], [[2, 4, 6, null, 10], 8, 2], [[20, 22, 24, null, 28], 26, 2],
  [[40, 42, null, 46, 48], 44, 2], [[60, 62, 64, null, 68], 66, 2], [[80, 82, 84, 86, null], 88, 2], [[10, 20, null, 40, 50], 30, 10],
];
const e49 = levelUnit('e49', '🔢', 'Les nombres jusqu’à 100', 'Numbers up to 100', 'comprendre à l’oral et lire les nombres de 20 à 100', {
  1: [
    (R) => { const n = R.int(20, 49); return mc(`n1h${n}`, 'Listen. Tap the right number.', String(n), numOpts(n, R), { say: say(numWord(n)) }); },
    (R) => { const n = R.int(20, 49); const w = [n + 1, n - 1, n + 10].filter((x) => x !== n && x >= 20); return mc(`n1w${n}`, 'What number is this? Tap the word.', numWord(n), R.sample(w, 2).map(numWord), { stim: { text: String(n) }, speak: true }); },
    gen('n1t', [20, 30, 40, 50, 60, 70, 80, 90, 100], (n, R, k) => mc(k, 'Listen. Tap the right number.', String(n), R.sample([20, 30, 40, 50, 60, 70, 80, 90, 100].filter((x) => x !== n), 2).map(String), { say: say(numWord(n)) })),
  ],
  2: [
    (R) => { const n = R.int(20, 99); return mc(`n2h${n}`, 'Listen. Tap the right number.', String(n), numOpts(n, R), { say: say(numWord(n)) }); },
    (R) => { const n = R.int(50, 99); return mc(`n2w${n}`, 'What number is this? Tap the word.', numWord(n), uniq([Number(`${n % 10}${Math.floor(n / 10)}`), n + 10, n - 10, n + 1, n - 1]).filter((x) => x >= 20 && x <= 99 && x !== n).slice(0, 2).map(numWord), { stim: { text: String(n) }, speak: true }); },
    gen('n2s', SKIP, ([seq, a, step], R, k) => mc(k, `Count by ${NUMW[step] || step}s. What number is missing?`, String(a), uniq([a + step, a - step, a + 1]).filter((x) => x !== a).map(String), { stim: { text: seq.map((x) => (x === null ? '?' : x)).join(', ') }, say: say(`Count by ${NUMW[step]}s. What number is missing?`) })),
  ],
  3: [
    (R) => { const n = R.int(21, 98); return mc(`n3a${n}`, `What comes after ${n}?`, String(n + 1), [n - 1, n + 10, n + 2].map(String), { say: say(`What number comes after ${numWord(n)}?`), stim: { text: String(n) } }); },
    (R) => { const n = R.int(21, 99); return mc(`n3b${n}`, `What comes before ${n}?`, String(n - 1), [n + 1, n - 10, n - 2].map(String), { say: say(`What number comes before ${numWord(n)}?`), stim: { text: String(n) } }); },
    (R) => { const a = R.int(20, 99); let b = R.int(20, 99); if (b === a) b = a > 20 ? a - 1 : a + 1; return mc(`n3c${a}.${b}`, 'Listen. Which number is bigger?', String(Math.max(a, b)), [String(Math.min(a, b))], { say: say(`Which number is bigger, ${numWord(a)} or ${numWord(b)}?`), stim: { text: `${a}  or  ${b}` } }); },
    (R) => { const s = R.int(20, 90), arr = R.shuffle(R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 4)).map((x) => s + x); const sorted = [...arr].sort((x, y) => x - y); return ordq(`n3o${sorted.join('-')}`, 'Put the numbers in order. Start with the smallest.', sorted.map(String), { say: say(`Put the numbers in order, from the smallest to the biggest.`) }); },
  ],
});

/* ================================================================== */
/*  e50 — Days, months and seasons in order                            */
/* ================================================================== */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const ring = (a, i, d = 0) => a[(((i + d) % a.length) + a.length) % a.length];
const seasonOf = (m) => (m === 11 || m < 2 ? 'winter' : m < 5 ? 'spring' : m < 8 ? 'summer' : 'fall');
const HOLI = [
  ['In which month is Christmas?', 'December', 'June', 'March'], ['In which month is Halloween?', 'October', 'May', 'January'],
  ['In which month is Valentine’s Day?', 'February', 'August', 'November'], ['In which month does the new year start?', 'January', 'July', 'September'],
  ['In which month is Canada Day?', 'July', 'December', 'April'], ['Which days are the weekend?', 'Saturday and Sunday', 'Monday and Tuesday', 'Thursday and Friday'],
  ['Which day is the day before Sunday?', 'Saturday', 'Monday', 'Friday'], ['Which month do most kids go back to school?', 'September', 'February', 'July'],
];
const dm = (tag, arr, word) => (R) => { const i = R.int(0, arr.length - 1); const after = R.chance(0.5); const base = arr[i], right = ring(arr, i, after ? 1 : -1);
  const q = `What ${word} comes ${after ? 'after' : 'before'} ${base}?`;
  return mc(`${tag}${i}${after ? 'a' : 'b'}`, q, right, R.sample(arr.filter((x) => x !== right && x !== base), 2), { say: say(q), speak: true }); };
const e50 = levelUnit('e50', '📅', 'Les jours, les mois, les saisons', 'Days, months and seasons', 'l’ordre des jours de la semaine, des mois et des saisons', {
  1: [dm('c1d', DAYS, 'day'), dm('c1m', MONTHS, 'month'), qaGen('c1h', HOLI)],
  2: [
    gen('c2t', DAYS, (d, R, k, i) => { const nxt = R.chance(0.5); const q = nxt ? `Today is ${d}. What day is tomorrow?` : `Today is ${d}. What day was yesterday?`;
      return mc(`${k}${nxt ? 't' : 'y'}`, q, ring(DAYS, i, nxt ? 1 : -1), R.sample(DAYS.filter((x) => x !== d && x !== ring(DAYS, i, nxt ? 1 : -1)), 2), { say: say(q), speak: true }); }),
    gen('c2b', DAYS, (d, R, k, i) => { const q = `Which day is between ${d} and ${ring(DAYS, i, 2)}?`; return mc(k, q, ring(DAYS, i, 1), R.sample(DAYS.filter((x) => ![d, ring(DAYS, i, 1), ring(DAYS, i, 2)].includes(x)), 2), { say: say(q), speak: true }); }),
    gen('c2s', MONTHS, (m, R, k, i) => { const q = `Which season is ${m} in? (in Canada)`; const s = seasonOf(i); return mc(k, q, cap(s), ['Winter', 'Spring', 'Summer', 'Fall'].filter((x) => x.toLowerCase() !== s), { say: say(`Which season is ${m} in?`), speak: true }); }),
    gen('c2m', MONTHS, (m, R, k, i) => { const q = `Which month is between ${m} and ${ring(MONTHS, i, 2)}?`; return mc(k, q, ring(MONTHS, i, 1), R.sample(MONTHS.filter((x) => ![m, ring(MONTHS, i, 1), ring(MONTHS, i, 2)].includes(x)), 2), { say: say(q), speak: true }); }),
  ],
  3: [
    gen('c3o', MONTHS, (m, R, k, i) => { const q = `What is the ${ORD[i]} month of the year?`; return mc(k, q, m, R.sample(MONTHS.filter((x) => x !== m), 2), { say: say(q), speak: true }); }),
    gen('c3p', MONTHS, (m, R, k, i) => { const q = `What month comes two months after ${m}?`; const a = ring(MONTHS, i, 2); return mc(k, q, a, R.sample(MONTHS.filter((x) => x !== a && x !== m), 2), { say: say(q), speak: true }); }),
    (R) => { const useM = R.chance(0.6), arr = useM ? MONTHS : DAYS, len = R.int(3, 5); const i = R.int(0, arr.length - len); const t = arr.slice(i, i + len);
      return ordq(`c3t${useM ? 'm' : 'd'}${i}.${len}`, `Put the ${useM ? 'months' : 'days'} in order.`, t, { say: say(`Put the ${useM ? 'months' : 'days'} in order.`) }); },
    gen('c3s', ['winter', 'spring', 'summer', 'fall'], (s, R, k, i) => { const nxt = ['spring', 'summer', 'fall', 'winter'][i]; const q = `Which season comes after ${s}?`; return mc(k, q, cap(nxt), ['Winter', 'Spring', 'Summer', 'Fall'].filter((x) => x.toLowerCase() !== nxt && x.toLowerCase() !== s), { say: say(q), speak: true }); }),
  ],
});

/* ================================================================== */
/*  e51 — Morning, afternoon, night                                    */
/* ================================================================== */
const DAYACT = {
  morning: [['wake up', '⏰'], ['eat breakfast', '🥣'], ['get dressed', '👕'], ['go to school', '🏫'], ['see the sunrise', '🌅'], ['wash my face', '🧼']],
  afternoon: [['eat lunch', '🥪'], ['play at recess', '🛝'], ['do homework', '📚'], ['go home by bus', '🚌'], ['eat a snack', '🍎'], ['play in the park', '🌳']],
  night: [['take a bath', '🛁'], ['read a bedtime story', '📖'], ['go to bed', '🛏️'], ['sleep', '😴'], ['look at the moon', '🌙'], ['say good night', '🌜']],
};
const TOD = { morning: ['Morning', '☀️'], afternoon: ['Afternoon', '🌤️'], night: ['Night', '🌙'] };
const sortQ = (R, names, per, tag) => {
  const items = names.flatMap((n, bi) => R.sample(DAYACT[n], per).map(([t, e]) => ({ text: t, emoji: e, bin: bi, say: say(t) })));
  const sh = R.shuffle(items);
  return { type: 'sort', key: `${tag}${names.join('')}${sh.map((x) => x.text).sort().join('|')}`, prompt: 'When do you do it? Put each picture in the right box.', say: say('When do you do it? Put each picture in the right box.'),
    bins: names.map((n) => ({ text: TOD[n][0], emoji: TOD[n][1] })), items: sh };
};
const ALLACT = Object.entries(DAYACT).flatMap(([when, l]) => l.map(([t, e]) => [t, e, when]));
const WHEN_TXT = { morning: 'In the morning', afternoon: 'In the afternoon', night: 'At night' };
const ROUT_ORD = [
  ['I wake up.', 'I eat breakfast.', 'I go to school.'], ['I wake up.', 'I get dressed.', 'I eat breakfast.', 'I go to school.'],
  ['I eat lunch.', 'I play at recess.', 'I do my homework.'], ['I come home.', 'I eat a snack.', 'I play outside.'],
  ['I eat dinner.', 'I take a bath.', 'I read a story.', 'I go to bed.'], ['I take a bath.', 'I put on my pyjamas.', 'I brush my teeth.', 'I go to sleep.'],
  ['I wake up.', 'I wash my face.', 'I eat breakfast.', 'I brush my teeth.', 'I go to school.'], ['I go to school.', 'I eat lunch.', 'I do my homework.', 'I eat dinner.', 'I go to bed.'],
  ['The sun comes up.', 'I eat breakfast.', 'The sun is high.', 'The moon comes out.'], ['I am hungry.', 'I eat my lunch.', 'I feel good.'],
];
const e51 = levelUnit('e51', '⏰', 'Matin, après-midi, nuit', 'Morning, afternoon, night', 'les moments de la journée et la routine du jour', {
  1: [
    (R) => sortQ(R, ['morning', 'night'], 2, 't1'),
    gen('t1q', ALLACT, ([t, e, when], R, k) => { const q = `When do you ${t}?`; return mc(k, q, WHEN_TXT[when], Object.values(WHEN_TXT).filter((x) => x !== WHEN_TXT[when]), { stim: { emoji: e }, say: say(q), speak: true }); }),
  ],
  2: [
    (R) => sortQ(R, ['morning', 'afternoon', 'night'], 2, 't2'),
    gen('t2q', ALLACT, ([t, e, when], R, k) => { const q = `When do you ${t}?`; return mc(k, q, WHEN_TXT[when], Object.values(WHEN_TXT).filter((x) => x !== WHEN_TXT[when]), { stim: { emoji: e }, say: say(q), speak: true }); }),
  ],
  3: [
    gen('t3o', ROUT_ORD, (t, R, k) => ordq(k, 'Put the day in order.', t, { say: say('Put the day in order.') })),
    (R) => sortQ(R, R.shuffle(['morning', 'afternoon', 'night']), 2, 't3'),
  ],
});

/* ================================================================== */
/*  e52 — Question words                                               */
/* ================================================================== */
const QW1 = [
  ['___ is your brother?', 'Leo.', 'Who', 'What', 'Where'], ['___ is your lunch box?', 'In my bag.', 'Where', 'Who', 'What'], ['___ do you see?', 'A big bird.', 'What', 'Where', 'Who'],
  ['___ is your pet?', 'A rabbit.', 'What', 'Who', 'Where'], ['___ sleeps in the bed?', 'The baby.', 'Who', 'Where', 'What'], ['___ is the bathroom?', 'Down the hall.', 'Where', 'Who', 'What'],
  ['___ do you want?', 'Some juice.', 'What', 'Where', 'Who'], ['___ is your coat?', 'On the hook.', 'Where', 'Who', 'What'], ['___ lives next door?', 'Mia.', 'Who', 'What', 'Where'],
  ['___ is on the table?', 'A cup.', 'What', 'Who', 'Where'], ['___ took my pencil?', 'Max.', 'Who', 'What', 'Where'], ['___ is the cookie jar?', 'On the shelf.', 'Where', 'Who', 'What'], ['___ do you hear?', 'A bell.', 'What', 'Who', 'Where'],
  ['___ is your name?', 'My name is Sam.', 'What', 'Where', 'Who'], ['___ is your teacher?', 'Mrs. Lee.', 'Who', 'What', 'Where'], ['___ is the cat?', 'Under the bed.', 'Where', 'Who', 'What'],
  ['___ is this?', 'It is a pencil.', 'What', 'Where', 'Who'], ['___ is at the door?', 'My grandma.', 'Who', 'Where', 'What'], ['___ do you live?', 'In Québec.', 'Where', 'Who', 'What'],
  ['___ is your favourite colour?', 'Blue.', 'What', 'Who', 'Where'], ['___ is your best friend?', 'Mia.', 'Who', 'What', 'Where'], ['___ are my shoes?', 'By the door.', 'Where', 'Who', 'What'],
  ['___ is in the box?', 'A toy.', 'What', 'Where', 'Who'], ['___ is the library?', 'Next to the gym.', 'Where', 'Who', 'What'], ['___ is she?', 'She is my sister.', 'Who', 'Where', 'What'],
  ['___ do you eat for lunch?', 'A sandwich.', 'What', 'Who', 'Where'], ['___ is in my bag?', 'A book.', 'What', 'Who', 'Where'], ['___ sits next to you?', 'Leo.', 'Who', 'What', 'Where'],
  ['___ do you play?', 'In the park.', 'Where', 'What', 'Who'], ['___ is your mother?', 'She is in the kitchen.', 'Where', 'Who', 'What'], ];
const QW2 = [
  ['___ is your birthday?', 'In June.', 'When', 'Why', 'Who'], ['___ do you go to school?', 'At eight o’clock.', 'When', 'Why', 'Where'], ['___ are you crying?', 'Because I am sad.', 'Why', 'When', 'Who'],
  ['___ do you wear boots?', 'Because it is snowy.', 'Why', 'When', 'Who'], ['___ are you today?', 'I am fine, thanks.', 'How', 'Where', 'When'], ['___ old are you?', 'I am seven.', 'How', 'Who', 'Where'],
  ['___ many apples are there?', 'Five.', 'How', 'Where', 'Who'], ['___ do you go to bed?', 'At eight o’clock.', 'When', 'Why', 'Who'], ['___ is Halloween?', 'In October.', 'When', 'Why', 'Who'],
  ['___ do you smile?', 'Because I am happy.', 'Why', 'When', 'Where'], ['___ do you go to school?', 'By bus.', 'How', 'Who', 'When'], ['___ is your hamster?', 'In its cage.', 'Where', 'Why', 'When'],
  ['___ is your best friend?', 'Ana.', 'Who', 'How', 'When'], ['___ do you like pizza?', 'Because it is yummy.', 'Why', 'When', 'Who'], ['___ is the party?', 'On Saturday.', 'When', 'Who', 'How'],
  ['___ do you eat?', 'With a fork.', 'How', 'When', 'Who'], ['___ is the new girl?', 'Her name is Zoe.', 'Who', 'Why', 'When'], ['___ are my mittens?', 'On the shelf.', 'Where', 'Why', 'When'],
  ['___ does the bus come?', 'At seven o’clock.', 'When', 'Where', 'Who'], ['___ do birds fly south?', 'Because it is cold.', 'Why', 'When', 'Who'],
  ['___ do you feel?', 'I feel tired.', 'How', 'Who', 'Where'], ['___ is that boy?', 'He is my cousin.', 'Who', 'Why', 'When'],
];
const QW3 = [
  ['It is on the table.', 'Where is the milk?', 'Who is the milk?', 'Why is the milk?'], ['She is my teacher.', 'Who is she?', 'Where is she?', 'When is she?'],
  ['Because I am hungry.', 'Why are you eating?', 'Where are you eating?', 'Who are you eating?'], ['At six o’clock.', 'When do you eat dinner?', 'Where do you eat dinner?', 'Who do you eat dinner?'],
  ['I am seven years old.', 'How old are you?', 'Who are you?', 'Where are you?'], ['A red ball.', 'What do you have?', 'Who do you have?', 'Where do you have?'],
  ['In the garden.', 'Where is the dog?', 'Who is the dog?', 'Why is the dog?'], ['My friend Leo.', 'Who is at the door?', 'Where is at the door?', 'When is at the door?'],
  ['Because it is raining.', 'Why do you need an umbrella?', 'When do you need an umbrella?', 'Who needs an umbrella?'], ['On Friday.', 'When is the school trip?', 'Where is the school trip?', 'Who is the school trip?'],
  ['By car.', 'How do you go to the park?', 'Who goes to the park?', 'Why go to the park?'], ['Pizza and juice.', 'What do you eat?', 'Where do you eat?', 'When do you eat?'],
  ['At the library.', 'Where do you read books?', 'Who reads books?', 'How do you read books?'], ['In July.', 'When is Canada Day?', 'Who is Canada Day?', 'Why is Canada Day?'],
  ['Mom is.', 'Who is cooking?', 'Where is cooking?', 'When is cooking?'], ['I am fine, thank you.', 'How are you?', 'Where are you?', 'Who are you?'],
  ['Because it is my birthday.', 'Why are you happy?', 'Where are you happy?', 'Who are you happy?'],
];
const qwShow = (s, rep) => ({ text: `${s}\n— ${rep}` });
const e52 = levelUnit('e52', '❓', 'What, where, who, when, why, how', 'What, where, who, when, why, how', 'les mots interrogatifs what, where, who, when, why, how', {
  1: [gen('q1', QW1, ([s, rep, a, ...w], R, k) => mc(k, 'Which word completes the question?', a, w, { stim: qwShow(s, rep), speak: true }))],
  2: [gen('q2', [...QW1, ...QW2], ([s, rep, a, ...w], R, k) => mc(k, 'Which word completes the question?', a, w, { stim: qwShow(s, rep), speak: true }))],
  3: [
    gen('q3', QW3, ([rep, a, ...w], R, k) => mc(k, `Which question fits the answer?`, a, w, { stim: { text: rep }, say: say(`Which question fits the answer? ${rep}`), speak: true })),
    gen('q3b', QW2, ([s, rep, a, ...w], R, k) => mc(k, 'Which word completes the question?', a, w, { stim: qwShow(s, rep), speak: true })),
  ],
});

/* ================================================================== */
/*  e53 — He, she, it, they + am, is, are                              */
/* ================================================================== */
const WHO1 = [
  ['👦', 'He', 's'], ['👧', 'She', 's'], ['👨', 'He', 's'], ['👩', 'She', 's'], ['👴', 'He', 's'], ['👵', 'She', 's'], 
  ['👫', 'They', 'p'], ['👭', 'They', 'p'], ['👬', 'They', 'p'], ['👪', 'They', 'p'], ['🚗', 'It', 's'], ['🏠', 'It', 's'], ['🌳', 'It', 's'], ['📖', 'It', 's'], ['🚗🚗', 'They', 'p'], ['🌳🌳', 'They', 'p'],
].filter((x) => x.length === 3);
const PRED_P = ['happy', 'tall', 'nice', 'at school', 'in the park', 'ready'];
const PRED_O = ['big', 'new', 'red', 'in the yard', 'nice', 'ready'];
const SUBJ_BE = [['I', 'am'], ['You', 'are'], ['He', 'is'], ['She', 'is'], ['It', 'is'], ['We', 'are'], ['They', 'are'], ['My mom', 'is'], ['The dogs', 'are'], ['Tom and Ben', 'are'], ['My teacher', 'is'], ['The cat', 'is']];
const PRED2 = ['happy', 'at school', 'ready', 'tired', 'hungry', 'in the car'];
const REP = [
  ['Mia', 'She'], ['Leo', 'He'], ['The cat', 'It'], ['Mom and Dad', 'They'], ['My brother', 'He'], ['The girls', 'They'], ['Grandma', 'She'], ['The bike', 'It'],
  ['Sam and I', 'We'], ['You and I', 'We'], ['Max and Zoe', 'They'], ['The tree', 'It'], ['My sister', 'She'], ['Grandpa', 'He'],
];
const e53 = levelUnit('e53', '👫', 'He, she, it, they : is ou are', 'He, she, it, they: is or are', 'les pronoms he / she / it / they / we et le verbe être (am, is, are)', {
  1: [(R) => {
    const [e, pr, n] = R.pick(WHO1), pred = R.pick(n === 'p' ? PRED_P : (pr === 'It' ? PRED_O : PRED_P)), be = n === 'p' ? 'are' : 'is';
    return mc(`h1${e}.${pred}`, `___ ${be} ${pred}. Tap the right word.`, pr, ['He', 'She', 'It', 'They'].filter((x) => x !== pr && !(pr === 'He' && x === 'She') && !(pr === 'She' && x === 'He')).slice(0, 2), { stim: { emoji: e }, speak: true });
  }],
  2: [(R) => {
    const [s, be] = R.pick(SUBJ_BE), p = R.pick(PRED2);
    return mc(`h2${s}.${p}`, `${s} ___ ${p}.`, be, ['am', 'is', 'are'].filter((x) => x !== be), { speak: true });
  }],
  3: [
    (R) => { const [s, pr] = R.pick(REP), p1 = R.pick(PRED2), p2 = R.pick(PRED2.filter((x) => x !== p1)); const be = (x) => (/ and |girls|^They$|^We$/.test(x) ? 'are' : 'is'); const wrong = ['He', 'She', 'It', 'They', 'We'].filter((x) => x !== pr && !(pr === 'He' && x === 'She') && !(pr === 'She' && x === 'He')); const verb = (pr === 'They' || pr === 'We') ? 'are' : 'is';
      return mc(`h3${s}.${p1}.${p2}`, `${s} ${be(s)} ${p1}. ___ ${verb} ${p2}.`, pr, R.sample(wrong, 2), { speak: true }); },
    (R) => { const [s, be] = R.pick(SUBJ_BE.filter((x) => x[0] !== 'It')), p = R.pick(PRED2); const right = `${s} ${be} ${p}.`; const wb = ['am', 'is', 'are'].filter((x) => x !== be);
      return mc(`h3s${s}.${p}`, 'Which sentence is right?', right, wb.map((b) => `${s} ${b} ${p}.`), { speak: true }); },
  ],
});

/* ================================================================== */
/*  e54 — have / has                                                   */
/* ================================================================== */
const HAVE_S = [['I', 'have'], ['You', 'have'], ['We', 'have'], ['They', 'have'], ['He', 'has'], ['She', 'has'], ['It', 'has']];
const HAVE_S2 = [...HAVE_S, ['My dog', 'has'], ['My sister', 'has'], ['The cat', 'has'], ['Tom and Ben', 'have'], ['My friends', 'have'], ['Mom', 'has'], ['The children', 'have'], ['Maya and I', 'have']];
const HAVE_O = [['a ball', '⚽'], ['a dog', '🐶'], ['a bike', '🚲'], ['a book', '📖'], ['a cake', '🎂'], ['a kite', '🪁'], ['a car', '🚗'], ['a cat', '🐱'], ['an umbrella', '☂️'], ['a pencil', '✏️'], ['a guitar', '🎸'], ['a pizza', '🍕'], ['a hat', '🧢'], ['a balloon', '🎈']];
const HAVE_Q = [
  ['Do you ___ a pet?', 'have', 'has'], ['Does he ___ a bike?', 'have', 'has'], ['Does she ___ a brother?', 'have', 'has'], ['Do they ___ a car?', 'have', 'has'],
  ['I do not ___ a cat.', 'have', 'has'], ['She does not ___ a dog.', 'have', 'has'], ['He does not ___ a pencil.', 'have', 'has'], ['We do not ___ a boat.', 'have', 'has'],
  ['Does the cat ___ a toy?', 'have', 'has'], ['Do the kids ___ homework?', 'have', 'has'], ['Does your mom ___ a car?', 'have', 'has'], ['Do you ___ a pencil?', 'have', 'has'],
  ['A spider ___ eight legs.', 'has', 'have'], ['A week ___ seven days.', 'has', 'have'], ['Birds ___ wings.', 'have', 'has'], ['A bike ___ two wheels.', 'has', 'have'],
  ['Fish ___ fins.', 'have', 'has'], ['A cat ___ four legs.', 'has', 'have'], ['I ___ two hands.', 'have', 'has'], ['My teacher ___ a big book.', 'has', 'have'],
  ['Cows ___ four legs.', 'have', 'has'], ['A dog ___ a tail.', 'has', 'have'], ['We ___ a new teacher.', 'have', 'has'], ['The year ___ twelve months.', 'has', 'have'],
];
const e54 = levelUnit('e54', '🎒', 'I have, he has', 'Have and has', 'have / has : l’accord avec je, tu, il, elle, nous, ils et les noms', {
  1: [(R) => { const [s, v] = R.pick(HAVE_S), [o, e] = R.pick(HAVE_O); return mc(`v1${s}.${o}`, `${s} ___ ${o}.`, v, ['have', 'has'].filter((x) => x !== v), { stim: { emoji: e }, speak: true }); }],
  2: [
    (R) => { const [s, v] = R.pick(HAVE_S2), [o, e] = R.pick(HAVE_O); return mc(`v2${s}.${o}`, `${s} ___ ${o}.`, v, ['have', 'has'].filter((x) => x !== v), { stim: { emoji: e }, speak: true }); },
  ],
  3: [
    gen('v3q', HAVE_Q, ([s, a, b], R, k) => mc(k, s, a, [b], { speak: true })),
    (R) => { const [s, v] = R.pick(HAVE_S2), [o, e] = R.pick(HAVE_O); return mc(`v3s${s}.${o}`, 'Which sentence is right?', `${s} ${v} ${o}.`, [`${s} ${v === 'has' ? 'have' : 'has'} ${o}.`], { stim: { emoji: e }, speak: true }); },
  ],
});

/* ================================================================== */
/*  e55 — Rhyming words                                                */
/* ================================================================== */
const FAM = [
  ['at', ['cat', 'hat', 'bat', 'mat', 'rat', 'sat']], ['an', ['man', 'can', 'pan', 'fan', 'van', 'ran']], ['ig', ['pig', 'big', 'dig', 'wig']],
  ['op', ['hop', 'top', 'mop', 'pop', 'stop']], ['ug', ['bug', 'rug', 'hug', 'mug', 'jug']], ['un', ['sun', 'run', 'fun', 'bun']],
  ['ot', ['pot', 'hot', 'dot', 'cot']], ['ake', ['cake', 'lake', 'snake', 'make']], ['ay', ['day', 'play', 'say', 'tray']],
  ['ing', ['ring', 'sing', 'king', 'wing']], ['ight', ['night', 'light', 'right', 'fight']], ['ock', ['sock', 'clock', 'rock', 'block']],
  ['ee', ['bee', 'tree', 'knee', 'three']], ['ain', ['rain', 'train', 'chain', 'brain']], ['oat', ['boat', 'coat', 'goat']],
  ['ar', ['car', 'star', 'jar', 'far']], ['ox', ['fox', 'box']], ['ed', ['bed', 'red', 'head']], ['og', ['dog', 'frog', 'log']], ['ish', ['fish', 'dish', 'wish']],
];
const FAM_WORDS = FAM.flatMap(([f, ws]) => ws.map((w) => [w, f]));
const RHYME_PIC = [
  [['cat', '🐱'], ['hat', '🎩'], ['bat', '🦇'], ['rat', '🐀']], [['bee', '🐝'], ['tree', '🌳']], [['star', '⭐'], ['car', '🚗']],
  [['boat', '⛵'], ['coat', '🧥'], ['goat', '🐐']], [['fox', '🦊'], ['box', '📦']], [['cake', '🎂'], ['snake', '🐍'], ['lake', '🏞️']],
  [['sock', '🧦'], ['clock', '🕐'], ['rock', '🪨']], [['train', '🚂'], ['rain', '🌧️'], ['chain', '⛓️']], [['fish', '🐟'], ['dish', '🍽️']],
  [['dog', '🐶'], ['frog', '🐸'], ['log', '🪵']], [['bug', '🐛'], ['hug', '🤗']], [['ring', '💍'], ['king', '🤴']], [['sun', '☀️'], ['run', '🏃']],
].filter((g) => g.length >= 2);
const RPIC_ALL = RHYME_PIC.flat();
const e55 = levelUnit('e55', '🎶', 'Les rimes', 'Rhyming words', 'reconnaître des mots qui riment (cat, hat, bat…)', {
  1: [gen('y1', FAM_WORDS, ([w, f], R, k) => {
    const fam = FAM.find((x) => x[0] === f)[1];
    const right = R.pick(fam.filter((x) => x !== w));
    const wrong = R.sample(FAM_WORDS.filter(([x, g]) => g !== f).map((x) => x[0]), 2);
    const q = `Which word rhymes with ${w}?`;
    return mc(`${k}.${right}`, q, right, wrong, { say: say(q), speak: true });
  })],
  2: [
    (R) => { const g = R.pick(RHYME_PIC), [w, e] = R.pick(g), [rw, re] = R.pick(g.filter((x) => x[0] !== w));
      const q = `Which picture rhymes with ${w}?`;
      return pics(`y2${w}.${rw}`, q, re, RPIC_ALL.filter((x) => !g.includes(x)).map((x) => x[1]), R, { stim: { emoji: e }, say: say(q) }); },
    (R) => { const g = R.pick(RHYME_PIC), [w, e] = R.pick(g), [rw] = R.pick(g.filter((x) => x[0] !== w));
      const q = `Which word rhymes with ${w}?`;
      return mc(`y2w${w}.${rw}`, q, rw, R.sample(RPIC_ALL.filter((x) => !g.includes(x)).map((x) => x[0]), 2), { stim: { emoji: e }, say: say(q), speak: true }); },
  ],
  3: [
    (R) => { const [f, ws] = R.pick(FAM.filter((x) => x[1].length >= 4)); const three = R.sample(ws, 3); const odd = R.pick(FAM_WORDS.filter(([x, g]) => g !== f))[0];
      return mc(`y3o${three.slice().sort().join('-')}.${odd}`, 'Which word does not rhyme?', odd, three, { say: say('Which word does not rhyme?'), speak: true, stim: { text: R.shuffle([...three, odd]).join('   ') } }); },
    (R) => { const [a, b] = R.sample(FAM.filter((x) => x[1].length >= 3), 2); const ia = R.sample(a[1], 3), ib = R.sample(b[1], 3);
      const items = R.shuffle([...ia.map((w) => ({ text: w, bin: 0, say: say(w) })), ...ib.map((w) => ({ text: w, bin: 1, say: say(w) }))]);
      return { type: 'sort', key: `y3s${[...ia, ...ib].sort().join('-')}`, prompt: `Which words rhyme? Put each word in the right box.`, say: say('Which words rhyme? Put each word in the right box.'), bins: [{ text: `-${a[0]}`, emoji: '🎵' }, { text: `-${b[0]}`, emoji: '🎶' }], items }; },
    gen('y3q', FAM_WORDS, ([w, f], R, k) => { const t = R.chance(0.5); const other = t ? R.pick(FAM.find((x) => x[0] === f)[1].filter((x) => x !== w)) : R.pick(FAM_WORDS.filter(([x, g]) => g !== f))[0]; const q = `Does "${w}" rhyme with "${other}"?`; return yn(`${k}.${other}`, q, t, { say: say(q) }); }),
  ],
});

/* ================================================================== */
/*  e56 — Beginning and ending sounds                                  */
/* ================================================================== */
const BEG = {
  b: [['ball', '⚽'], ['bus', '🚌'], ['bed', '🛏️'], ['banana', '🍌'], ['bird', '🐦']], c: [['cat', '🐱'], ['cake', '🎂'], ['cow', '🐮'], ['car', '🚗']],
  d: [['dog', '🐶'], ['duck', '🦆'], ['door', '🚪']], f: [['fish', '🐟'], ['frog', '🐸'], ['fox', '🦊'], ['flower', '🌸']], g: [['goat', '🐐'], ['grapes', '🍇'], ['gift', '🎁'], ['guitar', '🎸']],
  h: [['hat', '🎩'], ['horse', '🐴'], ['house', '🏠'], ['heart', '❤️']], l: [['lion', '🦁'], ['leaf', '🍃'], ['lemon', '🍋']],
  m: [['moon', '🌙'], ['mouse', '🐭'], ['milk', '🥛'], ['monkey', '🐵']], n: [['nose', '👃'], ['nest', '🪺'], ['nut', '🥜']],
  p: [['pig', '🐷'], ['pizza', '🍕'], ['pear', '🍐'], ['pen', '🖊️']], r: [['rabbit', '🐰'], ['rain', '🌧️'], ['ring', '💍'], ['rocket', '🚀']],
  s: [['sun', '☀️'], ['sock', '🧦'], ['snake', '🐍'], ['star', '⭐']], t: [['tree', '🌳'], ['tiger', '🐯'], ['train', '🚂'], ['turtle', '🐢']],
  w: [['web', '🕸️'], ['watch', '⌚'], ['window', '🪟'], ['worm', '🪱']],
};
const END = {
  t: [['cat', '🐱'], ['hat', '🎩'], ['bat', '🦇'], ['boot', '👢']], n: [['sun', '☀️'], ['pan', '🍳'], ['van', '🚐'], ['moon', '🌙']],
  g: [['dog', '🐶'], ['pig', '🐷'], ['bag', '👜'], ['bug', '🐛']], p: [['cap', '🧢'], ['mop', '🧹'], ['soap', '🧼']],
  k: [['duck', '🦆'], ['sock', '🧦'], ['clock', '🕐'], ['book', '📖']], d: [['bed', '🛏️'], ['bird', '🐦'], ['hand', '✋'], ['sled', '🛷']],
  x: [['fox', '🦊'], ['box', '📦']], l: [['owl', '🦉'], ['ball', '⚽'], ['bell', '🔔'], ['shell', '🐚']], s: [['bus', '🚌'], ['dress', '👗']],
  sh: [['fish', '🐟'], ['dish', '🍽️'], ['brush', '🪥']], r: [['car', '🚗'], ['star', '⭐'], ['chair', '🪑']],
};
const flatG = (G) => Object.entries(G).flatMap(([l, ws]) => ws.map(([w, e]) => ({ w, e, l })));
const BEGF = flatG(BEG), ENDF = flatG(END);
const LET_WORDS = [...BEGF, ...ENDF.filter((x) => !BEGF.some((y) => y.w === x.w))];
const firstL = (w) => w[0], lastL = (w) => w[w.length - 1];
const LETTERS = 'abcdefghijklmnoprstw'.split('');
const letOpts = (right, R, forbid = []) => R.sample(LETTERS.filter((x) => x !== right && !forbid.includes(x)), 2);
const confuse = (l) => (l === 'c' ? ['k', 's'] : l === 'k' ? ['c'] : l === 's' ? ['c'] : []);
const e56 = levelUnit('e56', '🔠', 'Les sons au début et à la fin', 'Beginning and ending sounds', 'le son initial et final des mots, les lettres des mots', {
  1: [
    (R) => { const x = R.pick(BEGF), r = R.pick(BEGF.filter((y) => y.l === x.l && y.w !== x.w)); const q = `Which picture starts with the same sound as ${x.w}?`;
      return pics(`z1${x.w}.${r.w}`, q, r.e, BEGF.filter((y) => y.l !== x.l && !(['c', 'k'].includes(y.l) && x.l === 'c')).map((y) => y.e), R, { stim: { emoji: x.e }, say: say(q) }); },
    gen('z1w', BEGF, (x, R, k) => { const q = `Which word starts with the same sound as ${x.w}?`; const r = R.pick(BEGF.filter((y) => y.l === x.l && y.w !== x.w));
      return mc(`${k}.${r.w}`, q, r.w, R.sample(BEGF.filter((y) => y.l !== x.l).map((y) => y.w), 2), { stim: { emoji: x.e }, say: say(q), speak: true }); }),
  ],
  2: [
    (R) => { const x = R.pick(ENDF), r = R.pick(ENDF.filter((y) => y.l === x.l && y.w !== x.w)); const q = `Which picture ends with the same sound as ${x.w}?`;
      return pics(`z2${x.w}.${r.w}`, q, r.e, ENDF.filter((y) => y.l !== x.l).map((y) => y.e), R, { stim: { emoji: x.e }, say: say(q) }); },
    gen('z2w', ENDF, (x, R, k) => { const q = `Which word ends with the same sound as ${x.w}?`; const r = R.pick(ENDF.filter((y) => y.l === x.l && y.w !== x.w));
      return mc(`${k}.${r.w}`, q, r.w, R.sample(ENDF.filter((y) => y.l !== x.l).map((y) => y.w), 2), { stim: { emoji: x.e }, say: say(q), speak: true }); }),
    (R) => { const x = R.pick(BEGF), q = `Which sound do you hear first in ${x.w}?`; const o = R.sample(Object.keys(BEG).filter((l) => l !== x.l && !confuse(x.l).includes(l)), 2);
      return mc(`z2f${x.w}`, q, x.l, o, { stim: { emoji: x.e }, say: say(q), speak: true }); },
  ],
  3: [
    gen('z3f', LET_WORDS, (x, R, k) => mc(`${k}f`, `What is the first letter of this word?`, firstL(x.w), letOpts(firstL(x.w), R, confuse(firstL(x.w))), { stim: { emoji: x.e }, say: say(`What is the first letter of ${x.w}?`) })),
    gen('z3l', LET_WORDS, (x, R, k) => mc(`${k}l`, `What is the last letter of this word?`, lastL(x.w), letOpts(lastL(x.w), R, confuse(lastL(x.w))), { stim: { emoji: x.e }, say: say(`What is the last letter of ${x.w}?`) })),
    gen('z3m', LET_WORDS.filter((x) => x.w.length === 3), (x, R, k) => mc(`${k}m`, `Which letter is missing? _${x.w.slice(1)}`, x.w[0], letOpts(x.w[0], R, confuse(x.w[0])), { stim: { emoji: x.e }, say: say(`${x.w}. Which letter is missing at the start?`) })),
  ],
});

/* ================================================================== */
/*  e57 — Sight words                                                  */
/* ================================================================== */
const SIGHT = ['the', 'and', 'said', 'was', 'you', 'they', 'are', 'have', 'come', 'some', 'with', 'what', 'where', 'there', 'when', 'your', 'want', 'going', 'because', 'friend', 'school', 'people', 'only', 'very', 'again', 'away', 'been', 'every', 'from', 'little', 'night', 'many', 'put', 'could', 'would', 'their', 'who', 'does', 'do', 'two'];
const SIGHT_FILL = [
  ['I ___ a new bike.', 'have', 'am', 'the'], ['Mom ___ it is time for bed.', 'said', 'and', 'was'], ['My dog ___ very happy.', 'was', 'you', 'they'], ['___ is my friend?', 'Who', 'And', 'Come'],
  ['I like cats ___ dogs.', 'and', 'said', 'was'], ['Can you ___ to my house?', 'come', 'with', 'the'], ['I want ___ apples, please.', 'some', 'said', 'was'], ['I play ___ my friend.', 'with', 'said', 'have'],
  ['___ is my bag?', 'Where', 'There', 'Said'], ['I see a cat over ___.', 'there', 'where', 'they'], ['Let me know ___ you come.', 'when', 'what', 'was'],
  ['Is this ___ book?', 'your', 'you', 'they'], ['I ___ to play outside.', 'want', 'was', 'have'], ['We are ___ to the park.', 'going', 'said', 'come'], ['I smile ___ I am happy.', 'because', 'and', 'with'],
  ['She is my best ___.', 'friend', 'people', 'because'], ['I go to ___ every day.', 'school', 'because', 'going'], ['Many ___ like pizza.', 'people', 'some', 'where'], ['I am ___ tired.', 'very', 'only', 'again'],
  ['I want to read it ___.', 'again', 'away', 'been'], ['The bird flew ___.', 'away', 'again', 'what'], ['I have ___ to the zoo.', 'been', 'was', 'said'], ['I brush my teeth every ___.', 'night', 'very', 'many'],
  ['I got a gift ___ my aunt.', 'from', 'with', 'was'], ['A ___ mouse is under the bed.', 'little', 'every', 'people'], ['The stars come out at ___.', 'night', 'many', 'been'], ['I have ___ books.', 'many', 'every', 'what'],
  ['___ the pencil on the desk.', 'Put', 'Said', 'Come'], ['I ___ not see him.', 'could', 'said', 'where'], ['I ___ like some juice.', 'would', 'was', 'there'], ['They like ___ new toys.', 'their', 'there', 'where'],
];
const SPELL = [
  ['friend', 'freind', 'frend'], ['because', 'becuase', 'becose'], ['said', 'sed', 'siad'], ['they', 'thay', 'thei'], ['some', 'sum', 'soem'], ['would', 'wuld', 'woud'],
  ['people', 'peple', 'poeple'], ['school', 'scool', 'shool'], ['little', 'litle', 'littel'], ['every', 'evry', 'evrey'], ['again', 'agen', 'agian'], ['come', 'cum', 'kome'],
  ['what', 'wat', 'whut'], ['very', 'verry', 'veree'], ['only', 'onley', 'olny'], ['could', 'cood', 'coud'], ['night', 'nite', 'nigt'], ['there', 'thare', 'ther'],
  ['want', 'wunt', 'whant'], ['going', 'goin', 'gowing'], ['many', 'meny', 'manny'], ['where', 'wher', 'whare'], ['with', 'wiht', 'wit'], ['away', 'awai', 'awy'],
];
const e57 = levelUnit('e57', '👀', 'Les mots à reconnaître', 'Sight words', 'mots fréquents à reconnaître d’un coup d’œil (said, they, because…)', {
  1: [gen('w1', SIGHT, (w, R, k) => mc(k, 'Listen. Tap the word you hear.', w, R.sample(SIGHT.filter((x) => x !== w), 2), { say: say(w) }))],
  2: [gen('w2h', SIGHT, (w, R, k) => mc(k, 'Listen. Tap the word you hear.', w, R.sample(SIGHT.filter((x) => x !== w), 2), { say: say(w) })), gen('w2', SIGHT_FILL, ([s, a, ...w], R, k) => mc(k, 'Choose the word that fits.', a, w, { stim: { text: s }, speak: true }))],
  3: [
    gen('w3', SPELL, ([a, b, c], R, k) => mc(k, 'Listen. Which spelling is right?', a, [b, c], { say: say(a), speak: false })),
    gen('w3o', SIGHT.filter((w) => w.length >= 4 && w.length <= 7), (w, R, k) => ordq(k, 'Listen. Tap the letters to spell the word.', w.split(''), { say: say(w), joiner: '' })),
  ],
});

/* ================================================================== */
/*  e58 — Simon says                                                   */
/* ================================================================== */
const SIMON = [
  ['clap your hands', '👏'], ['jump up and down', '🦘'], ['touch your nose', '👃'], ['touch your ear', '👂'], ['close your eyes', '😌'], ['wave hello', '👋'],
  ['smile', '😀'], ['stand up', '🧍'], ['sit down', '🪑'], ['go to sleep', '😴'], ['stop', '🛑'], ['spin around', '🌀'], ['dance', '💃'],
  ['run on the spot', '🏃'], ['sing a song', '🎤'], ['point to the door', '🚪'], ['drink some water', '🥤'], ['laugh', '😂'], ['touch your foot', '🦶'], ['touch your mouth', '👄'],
];
const SIMON_ND = SIMON.filter((x) => !['stop'].includes(x[0]));
const e58 = levelUnit('e58', '🧑‍🏫', 'Simon dit', 'Simon says', 'comprendre des consignes (Simon says) : le corps et les actions', {
  1: [(R) => { const x = R.pick(SIMON), ti = R.int(0, 1); const s = ti ? `Simon says, ${x[0]}.` : `Please ${x[0]}.`;
    return pics(`m1${x[0]}.${ti}`, 'Listen. Tap the right picture.', x[1], SIMON.map((y) => y[1]), R, { say: say(s) }); }],
  2: [
    (R) => { const x = R.pick(SIMON), s = `Simon says, ${x[0]}.`; return pics(`m2h${x[0]}`, 'Listen. Tap the right picture.', x[1], SIMON.map((y) => y[1]), R, { say: say(s) }); },
    (R) => { const x = R.pick(SIMON_ND), sim = R.chance(0.5); const s = sim ? `Simon says, ${x[0]}.` : `${cap(x[0])}.`;
      return mc(`m2${x[0]}.${sim ? 's' : 'n'}`, 'Listen. Do you do it?', sim ? 'Yes, I do it.' : 'No, I do not.', [sim ? 'No, I do not.' : 'Yes, I do it.'], { say: say(s), speak: true, stim: { emoji: x[1] }, fixedOrder: false }); },
  ],
  3: [
    (R) => { const [a, b] = R.sample(SIMON_ND, 2), c = R.pick(SIMON_ND.filter((x) => x !== a && x !== b)); const s = `Simon says, ${a[0]} and then ${b[0]}.`;
      return { type: 'choice', key: `m3${a[0]}.${b[0]}`, prompt: 'Listen. What do you do first? What do you do next?', say: say(s),
        options: [[a, b], [b, a], [a, c]].map(([x, y]) => ({ emoji: `${x[1]} ➜ ${y[1]}` })), answer: 0 }; },
    (R) => { const [a, b] = R.sample(SIMON_ND, 2), sim = R.chance(0.5); const s = sim ? `Simon says, ${a[0]} and ${b[0]}.` : `${cap(a[0])} and ${b[0]}.`;
      return mc(`m3d${a[0]}.${b[0]}.${sim ? 's' : 'n'}`, 'Listen. What do you do?', sim ? `${cap(a[0])} and ${b[0]}.` : 'Do nothing. Simon did not say it.',
        [sim ? 'Do nothing. Simon did not say it.' : `${cap(a[0])} and ${b[0]}.`, `${cap(b[0])} only.`], { say: say(s), speak: true }); },
  ],
});

/* ================================================================== */
/*  e59 — Polite words: what do you say?                               */
/* ================================================================== */
const POL1 = [
  ['📞', 'You answer the phone. What do you say?', 'Hello? This is Sam.', 'Goodbye!', 'You are welcome.'], ['🍰', 'Someone offers you cake and you do not want it. What do you say?', 'No, thank you.', 'Yuck!', 'Give me pizza!'],
  ['👣', 'You step on your friend’s foot. What do you say?', 'Oh, I am sorry!', 'Good night!', 'You are welcome.'], ['🎒', 'You see your friend at school in the morning. What do you say?', 'Hi! Good morning!', 'Good night!', 'See you tomorrow!'],
  ['🕐', 'You are late for class. What do you say?', 'Sorry I am late.', 'Happy birthday!', 'Nice to meet you.'],
  ['🎁', 'Someone gives you a gift. What do you say?', 'Thank you!', 'Excuse me!', 'Goodbye!'], ['🚪', 'Someone is in your way. What do you say?', 'Excuse me, please.', 'Thank you!', 'Good night!'],
  ['😔', 'You bump into your friend by mistake. What do you say?', 'I am sorry.', 'You are welcome.', 'Good night.'], ['🥛', 'You want some milk. What do you say?', 'Can I have some milk, please?', 'Give me milk!', 'I do not want milk.'],
  ['🌙', 'It is bedtime. What does Mom say?', 'Good night!', 'Good morning!', 'Good afternoon!'], ['🌅', 'You see your teacher in the morning. What do you say?', 'Good morning!', 'Good night!', 'Goodbye!'],
  ['👋', 'School is over. What do you say to your friend?', 'Goodbye! See you tomorrow.', 'Good morning!', 'Nice to meet you.'], ['🤝', 'You meet a new friend. What do you say?', 'Nice to meet you!', 'See you later!', 'You are welcome.'],
  ['🙂', 'Someone says "Thank you!" to you. What do you say?', 'You are welcome.', 'Excuse me.', 'I am sorry.'], ['🤧', 'Your friend sneezes. What do you say?', 'Bless you!', 'Good morning!', 'You are welcome.'],
  ['🎂', 'It is your friend’s birthday. What do you say?', 'Happy birthday!', 'Good night!', 'Goodbye!'], ['✋', 'You want to answer in class. What do you say?', 'Can I answer, please?', 'Move over!', 'Give me that!'],
  ['🧸', 'Your friend shares a toy with you. What do you say?', 'Thank you for sharing.', 'Give me more.', 'Go away.'], ['🏠', 'A friend comes to your house. What do you say?', 'Come in! Welcome!', 'Go away!', 'Be quiet!'],
  ['😷', 'Your friend is sick. What do you say?', 'Feel better soon!', 'Happy birthday!', 'See you later!'], ['❓', 'You did not hear the teacher. What do you say?', 'Pardon? Can you say it again?', 'Be quiet!', 'No!'],
  ['🍽️', 'You finish dinner. What do you ask?', 'May I leave the table, please?', 'I am done. Bye.', 'Give me dessert!'], ['🤗', 'Your friend is sad. What do you say?', 'Are you OK?', 'Go away.', 'Not my problem.'],
];
const POL2 = [
  ['Can I borrow your pencil?', 'Sure! Here you are.', 'It is a pencil.', 'I am seven.'], ['Thank you for the gift!', 'You are welcome.', 'Good morning.', 'I am sorry.'],
  ['I am sorry I broke your toy.', 'It is OK.', 'Happy birthday!', 'Goodbye.'], ['How are you today?', 'I am fine, thank you.', 'It is Monday.', 'Yes, please.'],
  ['Would you like some juice?', 'Yes, please.', 'You are welcome.', 'Goodbye.'], ['Would you like some soup?', 'No, thank you.', 'Excuse me.', 'Good morning.'],
  ['What is your name?', 'My name is Sam.', 'I am fine.', 'It is red.'], ['Nice to meet you!', 'Nice to meet you, too.', 'You are welcome.', 'I am sorry.'],
  ['Can you help me, please?', 'Of course!', 'It is red.', 'Good night.'], ['See you tomorrow!', 'See you! Goodbye!', 'Good morning!', 'I am sorry.'],
  ['Please sit down.', 'OK, thank you.', 'Happy birthday!', 'It is a chair.'], ['Do you want to play with me?', 'Yes, great idea!', 'I am seven.', 'Good night.'],
  ['Excuse me, where is the library?', 'It is next to the gym.', 'I am fine.', 'Thank you very much.'], ['Happy birthday!', 'Thank you!', 'You are welcome.', 'Good night.'],
  ['Bless you!', 'Thank you.', 'You are welcome.', 'It is a cat.'], ['Good night, sleep well!', 'Good night!', 'Good morning!', 'Hello!'],
  ['May I have a turn, please?', 'Sure. Here you go.', 'It is my name.', 'I am sorry.'], ['I am hungry.', 'Let us eat lunch!', 'Good night.', 'It is blue.'],
];
const POL3 = [
  ['Give me the ball!', 'Can I have the ball, please?'], ['Move!', 'Excuse me, can I pass?'], ['I want a pencil!', 'May I have a pencil, please?'], ['Shut up!', 'Please be quiet.'],
  ['What? Say it again!', 'Pardon me? Can you say it again?'], ['Open the door!', 'Can you open the door, please?'], ['Gimme your toy!', 'Can I play with your toy, please?'], ['No! Go away!', 'No, thank you. Maybe later.'],
  ['I need help now!', 'Can you help me, please?'], ['That is yucky.', 'No, thank you. I do not like it.'], ['Your drawing is ugly.', 'Your drawing is nice. Can I see it?'], ['Hurry up!', 'Can you hurry, please?'],
  ['Give me water!', 'Can I have some water, please?'], ['Sit there!', 'Please sit here.'], ['Get out!', 'Please go outside.'], ['I do not care.', 'I am sorry. I do not understand.'],
];
const e59 = levelUnit('e59', '🙏', 'Please, thank you, sorry', 'Please, thank you, sorry', 'formules de politesse et dialogues courts en anglais', {
  1: [gen('o1b', POL2, ([q, a, ...w], R, k) => mc(k, q, a, w, { say: say(q), speak: true, stim: { emoji: '💬' } })), gen('o1', POL1, ([e, q, a, ...w], R, k) => mc(k, q, a, w, { stim: { emoji: e }, say: say(q), speak: true }))],
  2: [gen('o2p', POL1, ([e, q, a, ...w], R, k) => mc(k, q, a, w, { stim: { emoji: e }, say: say(q), speak: true })), gen('o2q', POL3, ([bad, good], R, k) => mc(k, 'Which one is more polite?', good, [bad], { speak: true })), gen('o2', POL2, ([q, a, ...w], R, k) => mc(k, q, a, w, { say: say(q), speak: true, stim: { emoji: '💬' } }))],
  3: [
    gen('o3', POL3, ([bad, good], R, k) => mc(k, 'Which one is more polite?', good, [bad], { speak: true })),
    gen('o3b', POL1, ([e, q, a, ...w], R, k) => mc(k, q, a, w, { stim: { emoji: e }, say: say(q), speak: true })),
    gen('o3c', POL2, ([q, a, ...w], R, k) => mc(k, `"${q}"`, a, w, { say: say(q), speak: true })),
  ],
});

/* ================================================================== */
/*  e60 — Little stories (listen, then answer)                         */
/* ================================================================== */
// L1: heard only, answers are pictures: [story, [[question, right, wrong1, wrong2], ...]]
const ST1 = [
  ['Mia has a red balloon. The wind blows. The balloon flies up to the sky.', [['What does Mia have?', '🎈', '🍎', '🐶'], ['What colour is the balloon?', '🔴', '🔵', '🟢'], ['Where does the balloon go?', '☁️', '🏠', '🌊']]],
  ['Sam has a dog. The dog is brown. Sam and the dog play in the park.', [['What pet does Sam have?', '🐶', '🐱', '🐰'], ['Where do they play?', '🌳', '🏫', '🏠'], ['What colour is the dog?', '🟤', '⚫', '🔴']]],
  ['It is snowy. Leo puts on his boots, his hat and his mittens. Then he builds a snowman.', [['What is the weather?', '❄️', '☀️', '🌧️'], ['What does Leo build?', '⛄', '🏰', '🏠'], ['What does Leo put on his hands?', '🧤', '👟', '🧢']]],
  ['Ana is hungry. She eats a sandwich and drinks milk. Now she is happy.', [['What does Ana drink?', '🥛', '🧃', '🍵'], ['How is Ana at the end?', '😀', '😢', '😠'], ['What does Ana eat?', '🥪', '🍕', '🍎']]],
  ['The cat is on the sofa. The mouse is on the floor. The cat sees the mouse. The mouse runs away.', [['Who is on the sofa?', '🐱', '🐭', '🐶'], ['Who runs away?', '🐭', '🐱', '🐶'], ['What does the cat see?', '🐭', '🐟', '🐦']]],
  ['It is night. The moon is big. Ben looks at the stars. Then he goes to bed.', [['What does Ben look at?', '⭐', '🌳', '🚗'], ['Where does Ben go at the end?', '🛏️', '🏫', '🛁'], ['What time of day is it?', '🌙', '☀️', '🌅']]],
  ['Zoe goes to the farm. She sees a cow, two pigs and three hens.', [['Which animal is only one?', '🐮', '🐷', '🐔'], ['Which animal is two?', '🐷', '🐮', '🐔'], ['Which animal is three?', '🐔', '🐮', '🐷']]],
  ['Anna has a yellow duck. The duck swims in the bath. Anna says, "Quack, quack!"', [['What does Anna have?', '🦆', '🐶', '🐸'], ['Where does the duck swim?', '🛁', '🌳', '🏠'], ['What colour is the duck?', '🟡', '🔴', '🔵']]],
  ['Dad makes pancakes. Mom drinks coffee. The kids eat pancakes with strawberries.', [['What does Dad make?', '🥞', '🍕', '🍝'], ['What do the kids put on their pancakes?', '🍓', '🍌', '🍇'], ['What does Mom drink?', '☕', '🥛', '🧃']]],
  ['Pablo has a kite. The wind is strong. The kite flies high. Pablo is happy.', [['What does Pablo have?', '🪁', '🚲', '⚽'], ['What is the weather?', '💨', '🌧️', '❄️'], ['How does Pablo feel?', '😀', '😢', '😠']]],
  ['Tom has a new bike. It is blue. He rides it to school. He is very proud.', [['What does Tom ride?', '🚲', '🚗', '🚌'], ['What colour is the bike?', '🔵', '🔴', '🟢'], ['Where does Tom go?', '🏫', '🏠', '🌳']]],
  ['Lily has a pink umbrella. It is raining. Lily jumps in a puddle. Splash!', [['What does Lily have?', '☂️', '🧢', '🎒'], ['What is the weather?', '🌧️', '☀️', '❄️'], ['What colour is the umbrella?', '🩷', '🔵', '🟡']]],
  ['Max sees a frog by the pond. The frog is green. The frog jumps into the water.', [['What does Max see?', '🐸', '🐟', '🐦'], ['Where is the frog?', '💧', '🌳', '🏠'], ['What colour is the frog?', '🟢', '🟠', '🟣']]],
];
// L2 / L3: read and listen, answers are words: [story, [[question, right, wrong1, wrong2], ...]]
const ST2 = [
  ['Lily wakes up early. She eats toast and jam. She puts on her coat and goes to school by bus. At school she plays with her friends.', [['What does Lily eat?', 'Toast and jam', 'Pancakes', 'Cereal'], ['How does Lily go to school?', 'By bus', 'By car', 'On foot'], ['What does Lily do at school?', 'She plays with her friends', 'She sleeps', 'She cooks']]],
  ['The Brown family has a picnic at the lake. Dad brings sandwiches. Mom brings juice. The children bring a ball. They swim and play all afternoon.', [['Who brings the juice?', 'Mom', 'Dad', 'The children'], ['What do the children bring?', 'A ball', 'A kite', 'A book'], ['When is the picnic?', 'In the afternoon', 'At night', 'In the morning']]],
  ['Max has a pet turtle named Slow. Slow likes lettuce. Slow does not like carrots. Max gives Slow a leaf every day.', [['What is the turtle’s name?', 'Slow', 'Max', 'Leaf'], ['What does Slow like?', 'Lettuce', 'Carrots', 'Pizza'], ['What does Max give Slow?', 'A leaf', 'A carrot', 'A toy']]],
  ['On Saturday, Nina and her dad bake a cake. They need eggs, flour and sugar. Nina breaks the eggs. Dad puts the cake in the oven.', [['What do they bake?', 'A cake', 'Bread', 'Cookies'], ['Who breaks the eggs?', 'Nina', 'Dad', 'Mom'], ['When do they bake?', 'On Saturday', 'On Monday', 'On Friday']]],
  ['It is raining. Omar cannot play outside. He builds a tower with blocks. Then he reads a book about space. At the end of the day, the sun comes out!', [['Why can Omar not play outside?', 'It is raining', 'He is sick', 'It is night'], ['What does Omar build?', 'A tower', 'A snowman', 'A boat'], ['What happens at the end of the day?', 'The sun comes out', 'It snows', 'The wind blows']]],
  ['Kim goes to the zoo. She sees a tall giraffe. She sees a funny monkey. The monkey eats a banana. Kim laughs.', [['Where is Kim?', 'At the zoo', 'At school', 'At home'], ['What does the monkey eat?', 'A banana', 'An apple', 'Carrots'], ['What does Kim do?', 'She laughs', 'She cries', 'She sleeps']]],
  ['Ben has two sisters. Their names are Zoe and Mia. Zoe is five. Mia is nine. Ben is seven.', [['How many sisters does Ben have?', 'Two', 'Three', 'One'], ['Who is the oldest?', 'Mia', 'Zoe', 'Ben'], ['How old is Zoe?', 'Five', 'Nine', 'Seven']]],
  ['The little bird cannot fly. Its wing is hurt. A girl finds the bird. She gives it water and a warm box. After a week, the bird can fly again.', [['What is wrong with the bird?', 'Its wing is hurt', 'It is hungry', 'It is lost'], ['Who helps the bird?', 'A girl', 'A cat', 'A boy'], ['What happens after a week?', 'The bird can fly again', 'The bird sleeps', 'The bird goes away']]],
  ['Sara and her mom go to the store. They buy milk, eggs and bread. Sara carries the bread. At home, Mom makes sandwiches for lunch.', [['What do they buy?', 'Milk, eggs and bread', 'Shoes and hats', 'Toys and books'], ['What does Sara carry?', 'The bread', 'The milk', 'The eggs'], ['What does Mom make?', 'Sandwiches', 'Soup', 'Pizza']]],
];
const ST3 = [
  ['Today is Eva’s birthday. Her friends come to her house at two o’clock. They play games and eat cake. Eva blows out seven candles. Everyone sings. Eva says, "This is the best day ever!"', [['How old is Eva?', 'Seven', 'Six', 'Eight'], ['What does Eva say at the end?', 'This is the best day ever!', 'I am tired.', 'Go home!'], ['How does Eva feel?', 'Happy and excited', 'Sad', 'Angry'], ['When do the friends come?', 'At two o’clock', 'At six o’clock', 'At night']]],
  ['Leo’s mittens are wet and cold. He forgot to bring dry ones. His teacher gives him a pair from the lost-and-found box. Leo smiles and says, "Thank you!"', [['Why are Leo’s hands cold?', 'His mittens are wet', 'It is summer', 'He is sick'], ['Who helps Leo?', 'His teacher', 'His dad', 'His brother'], ['Where do the new mittens come from?', 'The lost-and-found box', 'A store', 'A tree'], ['What does Leo say?', 'Thank you!', 'I am sorry.', 'Goodbye!']]],
  ['The ants work all summer. They carry food to their home. The grasshopper plays and sings. When winter comes, the ants have food. The grasshopper is hungry. The ants share their food.', [['What do the ants do in summer?', 'They carry food', 'They sing', 'They sleep'], ['Why is the grasshopper hungry?', 'He did not save food', 'He ate too much', 'He is sick'], ['What do the ants do at the end?', 'They share their food', 'They run away', 'They sing'], ['What is the lesson?', 'Work and be ready', 'Never sing', 'Always sleep']]],
  ['Sam wants a puppy. He asks Mom every day. Mom says, "First you must clean your room and feed the fish." Sam does it for a month. Then Mom takes him to the shelter. Sam picks a small brown puppy.', [['What must Sam do first?', 'Clean his room and feed the fish', 'Buy a toy', 'Go to bed'], ['How long does Sam work?', 'A month', 'A day', 'A year'], ['Where do they get the puppy?', 'At the shelter', 'At school', 'At the zoo'], ['What is the puppy like?', 'Small and brown', 'Big and white', 'Black and tall']]],
  ['On Monday, Mia plants a seed in a pot. She puts it near the window and gives it water. On Friday she sees a small green leaf. Mia is so excited. She tells her class.', [['Where does Mia put the pot?', 'Near the window', 'In the fridge', 'Under the bed'], ['What does the seed need?', 'Water and light', 'Candy', 'A coat'], ['What does Mia see on Friday?', 'A small green leaf', 'A big tree', 'A red flower'], ['Who does Mia tell?', 'Her class', 'Her dog', 'Nobody']]],
  ['The bus is late. Jack waits in the snow. His nose is red and his toes are cold. Finally the bus comes. Jack climbs in. It is warm inside. "Ahh, that is better," he says.', [['Why are Jack’s toes cold?', 'He waits in the snow', 'He is swimming', 'He is in bed'], ['What is the weather?', 'Snowy', 'Hot', 'Rainy'], ['How does Jack feel in the bus?', 'Warm and happy', 'Cold', 'Scared'], ['Why is the bus important to Jack?', 'It is warm inside', 'It is red', 'It is fast']]],
  ['Ana has a lemonade stand. She makes lemonade with lemons, water and sugar. She sells each cup for one dollar. By the end of the day she sells ten cups.', [['What does Ana sell?', 'Lemonade', 'Cookies', 'Toys'], ['How much is one cup?', 'One dollar', 'Ten dollars', 'Two dollars'], ['How many cups does she sell?', 'Ten', 'Five', 'Two'], ['How much money does Ana get?', 'Ten dollars', 'One dollar', 'Five dollars']]],
  ['A fox sees grapes high on a vine. He jumps and jumps but he cannot reach them. At last he walks away. "Those grapes are sour anyway," he says.', [['What does the fox want?', 'The grapes', 'A fish', 'A bird'], ['Why does he walk away?', 'He cannot reach them', 'He is full', 'He is sleepy'], ['What does the fox do many times?', 'He jumps', 'He sleeps', 'He sings'], ['What does the fox say at the end?', 'The grapes are sour anyway.', 'The grapes are sweet.', 'I love grapes.']]],
  ['Tom drops his ice cream on the sidewalk. He starts to cry. A girl sees him. She gives him half of her ice cream. Tom stops crying and says thank you.', [['Why does Tom cry?', 'He drops his ice cream', 'He is sick', 'He loses his hat'], ['Who helps Tom?', 'A girl', 'A dog', 'A teacher'], ['What does the girl give Tom?', 'Half of her ice cream', 'A toy', 'A hug and a hat'], ['How does Tom feel at the end?', 'Better and thankful', 'Angrier', 'Sleepy']]],
];
const flatQ = (stories) => stories.flatMap(([text, qs], si) => qs.map((q, qi) => ({ text, si, qi, q })));
const FQ1 = flatQ(ST1), FQ2 = flatQ(ST2), FQ3 = flatQ(ST3);
const storyGen = (tag, F, pic, show) => gen(tag, F, ({ text, q: [q, a, ...w] }, R, k) => (pic
  ? pics(k, show ? q : `Listen to the story. ${q}`, a, w, R, { n: 2, say: say(`${text} ${q}`), ...(show ? { stimulus: { text } } : {}) })
  : mc(k, q, a, w, { stim: { text }, say: say(`${text} ${q}`), speak: true })));
const e60 = levelUnit('e60', '📚', 'Petites histoires', 'Little stories', 'comprendre une courte histoire entendue puis lue et répondre à des questions', {
  1: [storyGen('s1', FQ1, true)],
  2: [storyGen('s2', FQ2, false), storyGen('s2p', FQ1, true, true)],
  3: [storyGen('s3', FQ3, false), storyGen('s3b', FQ2, false)],
});

/* ================================================================== */
/*  e61 — Spell the word (tap the letters)                             */
/* ================================================================== */
const SP1 = [['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['pig', '🐷'], ['hen', '🐔'], ['bus', '🚌'], ['bed', '🛏️'], ['fox', '🦊'], ['hat', '🎩'], ['bat', '🦇'], ['rat', '🐀'], ['cow', '🐮'], ['bee', '🐝'], ['bug', '🐛'], ['key', '🔑'], ['car', '🚗'], ['star', '⭐'], ['moon', '🌙'], ['frog', '🐸'], ['fish', '🐟'], ['duck', '🦆'], ['bird', '🐦'], ['tree', '🌳'], ['book', '📖'], ['ball', '⚽'], ['cake', '🎂'], ['milk', '🥛'], ['bell', '🔔'], ['drum', '🥁'], ['sock', '🧦'], ['boat', '⛵'], ['rain', '🌧️'], ['hand', '✋'], ['foot', '🦶'], ['nose', '👃'], ['ear', '👂'], ['eye', '👁️'], ['leg', '🦵'], ['egg', '🥚'], ['pie', '🥧'], ['ice', '🧊'], ['map', '🗺️'], ['bag', '👜'], ['box', '📦'], ['pen', '🖊️']];
const SP2 = [['apple', '🍎'], ['house', '🏠'], ['tiger', '🐯'], ['snake', '🐍'], ['bread', '🍞'], ['chair', '🪑'], ['cloud', '☁️'], ['plane', '✈️'], ['train', '🚂'], ['mouse', '🐭'], ['horse', '🐴'], ['sheep', '🐑'], ['zebra', '🦓'], ['lemon', '🍋'], ['pizza', '🍕'], ['grapes', '🍇'], ['candy', '🍬'], ['clock', '🕐'], ['robot', '🤖'], ['whale', '🐳'], ['shark', '🦈'], ['panda', '🐼'], ['camel', '🐪'], ['donut', '🍩'], ['flower', '🌸'], ['rabbit', '🐰'], ['monkey', '🐵'], ['turtle', '🐢'], ['spider', '🕷️'], ['pencil', '✏️'], ['banana', '🍌'], ['orange', '🍊'], ['carrot', '🥕'], ['cheese', '🧀'], ['cookie', '🍪'], ['guitar', '🎸'], ['castle', '🏰'], ['dragon', '🐉'], ['rocket', '🚀'], ['island', '🏝️']];
const SP3 = [['elephant', '🐘'], ['giraffe', '🦒'], ['penguin', '🐧'], ['dolphin', '🐬'], ['octopus', '🐙'], ['butterfly', '🦋'], ['dinosaur', '🦖'], ['umbrella', '☂️'], ['rainbow', '🌈'], ['airplane', '✈️'], ['mountain', '⛰️'], ['snowman', '⛄'], ['scissors', '✂️'], ['computer', '💻'], ['sandwich', '🥪'], ['hamburger', '🍔'], ['volcano', '🌋'], ['sunflower', '🌻'], ['bicycle', '🚲'], ['helicopter', '🚁'], ['kangaroo', '🦘'], ['crocodile', '🐊'], ['snowflake', '❄️'], ['notebook', '📓'], ['backpack', '🎒'], ['calendar', '📅'], ['pumpkin', '🎃'], ['rooster', '🐓'], ['squirrel', '🐿️'], ['gorilla', '🦍'], ['peacock', '🦚'], ['mushroom', '🍄'], ['pineapple', '🍍'], ['broccoli', '🥦'], ['ambulance', '🚑'], ['hedgehog', '🦔'], ['strawberry', '🍓'], ['spaghetti', '🍝'], ['cupcake', '🧁'], ['popcorn', '🍿'], ['ladybug', '🐞'], ['fireworks', '🎆'], ['telescope', '🔭'], ['trumpet', '🎺'], ['pancakes', '🥞']];
const spellGen = (tag, list, nExtra) => gen(tag, list, ([w, e], R, k) => {
  const extra = R.sample('abcdefghijklmnoprstuwy'.split('').filter((c) => !w.includes(c)), nExtra);
  return ordq(k, 'Listen. Tap the letters to spell the word.', w.split(''), { stimulus: { emoji: e }, say: say(w), joiner: '', ...(extra.length ? { extra } : {}) });
});
const e61 = levelUnit('e61', '🔡', 'J’épelle le mot', 'Spell the word', 'épeler des mots entendus en plaçant les lettres dans l’ordre', {
  1: [spellGen('b1', SP1, 0)], 2: [spellGen('b2', SP2, 1)], 3: [spellGen('b3', SP3, 2)],
});

/* ================================================================== */
/*  e62 — Build a sentence                                             */
/* ================================================================== */
const OBJ = [['cat', '🐱'], ['dog', '🐶'], ['ball', '⚽'], ['book', '📖'], ['bike', '🚲'], ['cake', '🎂'], ['kite', '🪁'], ['hat', '🧢'], ['car', '🚗'], ['bird', '🐦'], ['fish', '🐟'], ['frog', '🐸'], ['apple', '🍎'], ['house', '🏠'], ['tree', '🌳'], ['boat', '⛵'], ['star', '⭐'], ['bus', '🚌'], ['pizza', '🍕'], ['guitar', '🎸'], ['duck', '🦆'], ['horse', '🐴'], ['robot', '🤖'], ['drum', '🥁']];
const AN2 = [['dog', '🐶', ['run', 'jump', 'bark']], ['cat', '🐱', ['climb', 'purr', 'sleep']], ['bird', '🐦', ['fly', 'sing']], ['frog', '🐸', ['jump', 'swim']], ['rabbit', '🐰', ['hop', 'run']], ['horse', '🐴', ['run', 'jump']], ['duck', '🦆', ['swim', 'quack']], ['monkey', '🐵', ['climb', 'jump']], ['fish', '🐟', ['swim']], ['pig', '🐷', ['run', 'oink']]];
const ADJ = ['big', 'small', 'happy', 'funny', 'brown', 'white', 'little', 'new'];
const PLACES = ['in the park', 'in the garden', 'on the farm', 'in the yard', 'at the lake', 'at school'];
const PLUR = { dog: 'dogs', cat: 'cats', bird: 'birds', frog: 'frogs', rabbit: 'rabbits', horse: 'horses', duck: 'ducks', monkey: 'monkeys', pig: 'pigs' };
const W = (s) => s.split(' ');
const e62 = levelUnit('e62', '🧩', 'Je construis une phrase', 'Build the sentence', 'remettre les mots d’une phrase dans l’ordre (majuscule et point final)', {
  1: [(R) => { const [w, e] = R.pick(OBJ), ti = R.int(0, 2); const s = [`I see ${art(w)}.`, `It is ${art(w)}.`, `I have ${art(w)}.`][ti];
    return ordq(`g1${ti}${w}`, 'Listen. Put the words in order.', W(s), { stimulus: { emoji: e }, say: say(s) }); }],
  2: [
    (R) => { const [n, e, vs] = R.pick(AN2), v = R.pick(vs), a = R.pick(ADJ); const s = R.chance(0.5) ? `The ${a} ${n} can ${v}.` : `My ${n} likes to ${v}.`;
      return ordq(`g2${s}`, 'Listen. Put the words in order.', W(s), { stimulus: { emoji: e }, say: say(s) }); },
    (R) => { const [w, e] = R.pick(OBJ), a = R.pick(ADJ), p = R.pick(PLACES); const s = `The ${a} ${w} is ${p}.`;
      return ordq(`g2b${s}`, 'Listen. Put the words in order.', W(s), { stimulus: { emoji: e }, say: say(s) }); },
  ],
  3: [
    (R) => { const [n, e, vs] = R.pick(AN2.filter((x) => x[2].length > 1)), [v1, v2] = R.sample(AN2.find((x) => x[0] === n)[2], 2), a = R.pick(ADJ); const s = `The ${a} ${n} can ${v1} and ${v2}.`;
      return ordq(`g3${s}`, 'Listen. Put the words in order.', W(s), { stimulus: { emoji: e }, say: say(s) }); },
    (R) => { const [n, e] = R.pick(AN2), c = R.pick(['two', 'three', 'four']), a = R.pick(ADJ), p = R.pick(PLACES); const pl = PLUR[n] || n; const s = `I see ${c} ${a} ${pl} ${p}.`;
      return ordq(`g3b${s}`, 'Listen. Put the words in order.', W(s), { stimulus: { emoji: e.repeat(['two', 'three', 'four'].indexOf(c) + 2) }, say: say(s) }); },
    (R) => { const d = R.pick(['Monday', 'Tuesday', 'Friday', 'Saturday', 'Sunday']), f = R.pick(['my friend', 'my brother', 'my mom', 'my dad', 'my cousin']), v = R.pick(['play soccer', 'read a book', 'ride my bike', 'eat lunch', 'go to the park']); const s = `On ${d}, I ${v} with ${f}.`;
      return ordq(`g3c${s}`, 'Listen. Put the words in order.', W(s), { say: say(s) }); },
  ],
});

/* ================================================================== */
/*  e63 — Jobs and helpers                                             */
/* ================================================================== */
const JOBS = [
  { w: 'doctor', e: '🧑‍⚕️' }, { w: 'teacher', e: '🧑‍🏫' }, { w: 'firefighter', e: '🧑‍🚒' }, { w: 'police officer', e: '👮' }, { w: 'chef', e: '🧑‍🍳' }, { w: 'farmer', e: '🧑‍🌾' },
  { w: 'pilot', e: '🧑‍✈️' }, { w: 'astronaut', e: '🧑‍🚀' }, { w: 'artist', e: '🧑‍🎨' }, { w: 'scientist', e: '🧑‍🔬' }, { w: 'mechanic', e: '🧑‍🔧' }, { w: 'singer', e: '🧑‍🎤' }, { w: 'builder', e: '👷' },
];
const JOBQ = [
  ['Who helps sick people?', 'A doctor', 'A farmer', 'A pilot'], ['Who puts out fires?', 'A firefighter', 'A chef', 'An artist'], ['Who teaches children at school?', 'A teacher', 'A mechanic', 'A singer'],
  ['Who cooks food in a restaurant?', 'A chef', 'A pilot', 'A builder'], ['Who grows food on a farm?', 'A farmer', 'A doctor', 'A singer'], ['Who flies an airplane?', 'A pilot', 'A teacher', 'A chef'],
  ['Who goes to space?', 'An astronaut', 'A builder', 'A farmer'], ['Who paints pictures?', 'An artist', 'A firefighter', 'A pilot'], ['Who fixes cars?', 'A mechanic', 'A teacher', 'A chef'],
  ['Who sings songs on a stage?', 'A singer', 'A farmer', 'A mechanic'], ['Who builds houses?', 'A builder', 'A doctor', 'A singer'], ['Who keeps us safe in town?', 'A police officer', 'An artist', 'A chef'],
  ['Who studies science and does experiments?', 'A scientist', 'A singer', 'A builder'], ['Who delivers your letters?', 'A mail carrier', 'A pilot', 'A chef'], ['Who drives the school bus?', 'A bus driver', 'A doctor', 'An astronaut'],
  ['Who cuts your hair?', 'A hairdresser', 'A farmer', 'A firefighter'],
];
const JOB_RID = [
  ['I wear a helmet. I use a hose. I put out fires. Who am I?', 'A firefighter', 'A teacher', 'A singer'], ['I wear a white coat. I listen to your heart. Who am I?', 'A doctor', 'A farmer', 'A mechanic'],
  ['I wear a tall white hat. I cook yummy food. Who am I?', 'A chef', 'A pilot', 'A builder'], ['I drive a tractor. I have cows and corn. Who am I?', 'A farmer', 'A doctor', 'An astronaut'],
  ['I wear a spacesuit. I go to the moon. Who am I?', 'An astronaut', 'A chef', 'A teacher'], ['I have a brush and paint. I make colourful pictures. Who am I?', 'An artist', 'A police officer', 'A farmer'],
  ['I fly a big plane in the sky. Who am I?', 'A pilot', 'A builder', 'A singer'], ['I use a wrench to fix your car. Who am I?', 'A mechanic', 'A scientist', 'A doctor'],
  ['I have a microphone. I sing for many people. Who am I?', 'A singer', 'A builder', 'A pilot'], ['I use a hammer to build a house. Who am I?', 'A builder', 'A teacher', 'A chef'],
  ['I help you read and write at school. Who am I?', 'A teacher', 'A pilot', 'A farmer'], ['I wear a badge. I help keep the town safe. Who am I?', 'A police officer', 'A chef', 'An artist'],
  ['I look through a microscope. I love science. Who am I?', 'A scientist', 'A singer', 'A builder'],
];
const TOOLS = [['doctor', '🩺', ['🔨', '🎨', '🚜']], ['farmer', '🚜', ['🩺', '🔬', '🎤']], ['chef', '🍳', ['🔧', '🚒', '🩺']], ['artist', '🎨', ['🔨', '🩺', '🚜']], ['builder', '🔨', ['🎨', '🍳', '🎤']],
  ['pilot', '✈️', ['🚒', '🍳', '🩺']], ['astronaut', '🚀', ['🔨', '🚜', '🍳']], ['mechanic', '🔧', ['🎤', '🎨', '🩺']], ['firefighter', '🚒', ['🍳', '🎨', '🎤']], ['scientist', '🔬', ['🔨', '🚜', '🍳']], ['singer', '🎤', ['🔧', '🩺', '🚜']]];
const e63 = levelUnit('e63', '🧑‍🚒', 'Les métiers', 'Jobs and helpers', 'les métiers et les gens qui nous aident', {
  1: [
    hearGen('j1h', JOBS, [(x) => `I am ${art(x.w)}.`, (x) => `Look! ${cap(art(x.w))}!`, (x) => `My uncle is ${art(x.w)}.`]),
    seeGen('j1s', JOBS, 'What is the job? Tap the word.'),
  ],
  2: [qaGen('j2', JOBQ), qaGen('j2r', JOB_RID), seeGen('j2s', JOBS, 'What is the job? Tap the word.')],
  3: [
    qaGen('j3', JOB_RID),
    gen('j3t', TOOLS, ([j, t, w], R, k) => { const q = `What does ${art(j)} use?`; return pics(k, q, t, w, R, { say: say(q) }); }),
    qaGen('j3q', JOBQ),
  ],
});

/* ================================================================== */
/*  e64 — What is he doing? (-ing)                                     */
/* ================================================================== */
const DOING = [
  ['swim', 'swimming', '🏊', ''], ['run', 'running', '🏃', ''], ['read', 'reading', '📖', ''], ['eat', 'eating', '🍽️', ''], ['sleep', 'sleeping', '😴', ''],
  ['drink', 'drinking', '🥤', ''], ['paint', 'painting', '🎨', ''], ['dance', 'dancing', '💃', ''], ['sing', 'singing', '🎤', ''], ['jump', 'jumping', '🤸', ''],
  ['ride', 'riding', '🚴', 'a bike'], ['play', 'playing', '⚽', 'soccer'], ['write', 'writing', '✍️', ''], ['cook', 'cooking', '🍳', ''], ['wash', 'washing', '🧼', 'his hands'],
  ['skate', 'skating', '⛸️', ''], ['ski', 'skiing', '⛷️', ''], ['climb', 'climbing', '🧗', ''], ['cry', 'crying', '😭', ''], ['laugh', 'laughing', '😂', ''],
];
const DO3 = (v, pro) => `${pro} is ${v[1]}${v[3] ? ' ' + (pro === 'She' ? v[3].replace('his', 'her') : v[3]) : ''}.`;
const SUBJ_ING = ['The boy', 'The girl', 'My dad', 'My mom', 'My brother', 'My sister'];
const SUBJ_PRO = { 'The boy': 'He', 'The girl': 'She', 'My dad': 'He', 'My mom': 'She', 'My brother': 'He', 'My sister': 'She' };
const e64 = levelUnit('e64', '🏃', 'Que fait-il ? (-ing)', 'What is he doing?', 'le présent progressif (He is swimming) à partir d’images', {
  1: [(R) => { const v = R.pick(DOING), who = R.pick([['He', 'is'], ['She', 'is'], ['They', 'are']]); const s = `${who[0]} ${who[1]} ${v[1]}${v[3] && who[0] !== 'They' ? ' ' + (who[0] === 'She' ? v[3].replace('his', 'her') : v[3]) : v[3] && who[0] === 'They' ? ' ' + v[3].replace('his', 'their') : ''}.`;
    return pics(`i1${v[0]}.${who[0]}`, 'Listen. Tap the right picture.', v[2], DOING.map((x) => x[2]), R, { say: say(s) }); }],
  2: [
    (R) => { const v = R.pick(DOING), s = R.pick(SUBJ_ING); const obj = v[3] ? ` ${v[3].replace('his', SUBJ_PRO[s] === 'She' ? 'her' : 'his')}` : '';
      return mc(`i2${v[0]}.${s}`, `${s} is ___${obj}.`, v[1], [v[0], v[0] + 's'], { stim: { emoji: v[2] }, speak: true }); },
    (R) => { const v = R.pick(DOING), pl = R.chance(0.5); const sj = pl ? R.pick(['They', 'The children', 'My friends']) : R.pick(['He', 'She', 'The baby']); const right = pl ? 'are' : 'is';
      return mc(`i2b${v[0]}.${sj}`, `${sj} ___ ${v[1]}${v[3] ? ' ' + v[3].replace('his', pl ? 'their' : sj === 'She' ? 'her' : 'his') : ''}.`, right, ['am', 'is', 'are'].filter((x) => x !== right), { stim: { emoji: v[2] }, speak: true }); },
  ],
  3: [
    (R) => { const v = R.pick(DOING), s = R.pick(SUBJ_ING); const q = `What is ${s.toLowerCase()} doing?`; const pro = SUBJ_PRO[s];
      const others = R.sample(DOING.filter((x) => x[0] !== v[0]), 2);
      return mc(`i3${v[0]}.${s}`, q, DO3(v, pro), others.map((x) => DO3(x, pro)), { stim: { emoji: v[2] }, say: say(q), speak: true }); },
    (R) => { const v = R.pick(DOING), s = R.pick(SUBJ_ING); const sen = `${s} is ${v[1]}${v[3] ? ' ' + v[3].replace('his', SUBJ_PRO[s] === 'She' ? 'her' : 'his') : ''}.`;
      return ordq(`i3o${v[0]}.${s}`, 'Listen. Put the words in order.', W(sen), { stimulus: { emoji: v[2] }, say: say(sen) }); },
  ],
});

/* ================================================================== */
export const units = [e40, e41, e42, e43, e44, e45, e46, e47, e48, e49, e50, e51, e52, e53, e54, e55, e56, e57, e58, e59, e60, e61, e62, e63, e64];

export const ADD = {
  read: ['e55', 'e56', 'e57', 'e60'],
  words: ['e40', 'e41', 'e43', 'e47', 'e48', 'e49', 'e50', 'e51', 'e58', 'e59', 'e63'],
  gram: ['e42', 'e44', 'e45', 'e46', 'e52', 'e53', 'e54', 'e64'],
  write: ['e61', 'e62'],
};
