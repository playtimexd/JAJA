// en-the-science-fair — English storybook, level 3 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, ell, circ, rect, path, line, G, floorRoom, win, table, mug, heart, sparkle, motion, sweat, kid, adult, day, cloud } from './art/kit.js';
import { cakeP } from './art/kit2.js';

const ana = (x, y, s, o = {}) => kid(x, y, s, { skin: '#d9a173', hs: 'curly', hair: '#2a1d14', shirt: '#9b59b6', pants: '#3a3f55', glasses: true, ...o });
const ben = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f7d2b6', hs: 'spiky', hair: '#c9772a', shirt: '#3fb55f', pants: '#3a3f55', ...o });
const mr = (x, y, s, o = {}) => adult(x, y, s, { skin: '#a8704a', hs: 'short', hair: '#2a1d14', beard: '#2a1d14', glasses: true, shirt: '#fff', vest: '#4a90d9', pants: '#4a4a55', ...o });
const room = () => floorRoom('#f6e3c4', '#d6a46d', 215) + win(20, 30, 90, 70, day(300));
const volcano = (x, y, s = 1, erupt = false) => G(x, y, s, shadow2() + path('M-50 0 L-18 -56 L18 -56 L50 0Z', '#8a5a3b') + path('M-18 -56 L18 -56 L12 -62 L-12 -62Z', '#6a4326', 2.5) + (erupt ? path('M-10 -62 Q-14 -90 -4 -100 Q0 -88 6 -96 Q14 -84 10 -62Z', '#ff7a2e') + circ(-16, -80, 4, '#ff9a4e', 1.5) + circ(18, -88, 3, '#ff9a4e', 1.5) + ell(0, -74, 24, 12, '#ff5a3e', 0, 'opacity=".6"') : '') + path('M-30 -10 q8 -6 16 0 M6 -22 q8 -6 14 0', 'none', 2, 'stroke="#c9a070"'));
const shadow2 = () => ell(0, 0, 56, 6, '#2a3a2a', 0, 'opacity=".2"');
const cup = (x, y, s = 1, c = '#d0d4dc') => G(x, y, s, path('M-12 -24 L-9 0 L9 0 L12 -24Z', c, 2.5));
const jar = (x, y, s = 1, c = '#e6493f') => G(x, y, s, rect(-12, -30, 24, 30, '#e9f6ff', 2.5, 4) + rect(-10, -16, 20, 14, c, 0) + rect(-8, -34, 16, 5, '#a8704a', 2, 2));
const bubbles = (x, y) => [0, 1, 2, 3].map((i) => circ(x + (i - 1.5) * 10, y - i * 6, 4, '#fff', 2, 'opacity=".9"')).join('');
const poster = (x, y, w, h, inner = '') => rect(x, y, w, h, '#fff', 3, 3) + rect(x + 6, y + 6, w - 12, 12, '#4a90d9', 0) + inner;
const ribbon = (x, y, s = 1, c = '#ffd84d') => G(x, y, s, path('M-8 6 L-12 28 L0 22 L12 28 L8 6Z', '#e6493f', 2) + circ(0, 0, 14, c, 2.5) + circ(0, 0, 8, '#fff3a0', 1.5));

export const book = {
  id: 'en-the-science-fair', title: 'The Science Fair', emoji: '🔬', level: 3, minutes: 7,
  cover: svg(room() + table(220, 200, 220) + volcano(220, 200, 1.4, true) + ana(110, 285, 1.2, { face: 'wow', arms: 'cheer' }) + ben(330, 285, 1.1, { face: 'laugh', arms: 'up' }) + sparkle(220, 70, 1)),
  pages: [
    { text: 'Mr. Rivera is the teacher in room twelve. One Monday, he writes some big words on the board: SCIENCE FAIR. “In two weeks, we will have a science fair,” he says. “Each team will show an experiment to the school.” The students are excited. “Can we choose our partners?” asks Ana. “Yes,” says Mr. Rivera. “Choose a friend.”',
      svg: svg(floorRoom('#f6e3c4', '#d6a46d', 215) + rect(80, 30, 240, 90, '#2f6b4f', 4, 3) + path('M110 70 h40 M110 90 h70 M200 60 l30 30', 'none', 4, 'stroke="#fff"') + mr(200, 285, 1.1, { face: 'happy', arms: 'point' }) + ana(90, 285, 1.0, { face: 'wow', arms: 'up' }) + ben(320, 285, 1.0, { face: 'happy', arms: 'wave' })) },
    { text: 'Ana looks at Ben. Ben looks at Ana. They are good friends, and they sit next to each other every day. “Do you want to be my partner?” asks Ana. “Of course!” says Ben. “But what will we do?” They think and think. Ben has an idea. “A volcano! A volcano that erupts!” Ana smiles. “That is perfect!”',
      svg: svg(room() + ana(150, 285, 1.2, { face: 'happy', arms: 'point' }) + ben(260, 285, 1.2, { face: 'grin', arms: 'cheer' }) + G(200, 90, 1, path('M-14 14 Q-24 -24 0 -26 Q26 -24 14 14Z', '#fff9c4', 2.5) + path('M-6 12 h12 M-8 18 h16', 'none', 2.5)) + sparkle(120, 100, .7)) },
    { text: 'That afternoon, they go to Ana’s house. They need many things. They need a plastic bottle, some clay, red food colouring, vinegar, baking soda and dish soap. Ana’s dad helps them find everything in the kitchen. “Science is serious work,” says Ana’s dad. “But it is also fun!”',
      svg: svg(floorRoom('#fbe7c6', '#c98f5c', 205) + table(200, 200, 260) + jar(130, 200, 1.5) + cup(170, 200, 1.4) + jar(220, 200, 1.5, '#4a90d9') + cup(270, 200, 1.4, '#f6e3b0') + ana(100, 285, 1.1, { face: 'happy', arms: 'hold' }) + ben(310, 285, 1.1, { face: 'happy', arms: 'hold' })) },
    { text: 'First, they put the bottle on a board. Then they cover it with clay. They make it look like a mountain. Ben paints it brown and green. The volcano has a hole at the top. “It looks real!” says Ana. “But we must test it before the fair,” says Ben. “Let’s do the first test now.”',
      svg: svg(room() + table(210, 205, 240) + volcano(210, 205, 1.4) + ana(100, 285, 1.2, { face: 'smile', arms: 'point' }) + ben(320, 285, 1.1, { face: 'happy', arms: 'hold' })) },
    { text: 'Ana pours baking soda into the bottle. Ben adds red water and a squirt of dish soap. Then comes the most important part. Ana pours in the vinegar. Fizz! Fizz! Foam comes out of the volcano! It is red and bubbly. It flows down the sides like lava. “It works!” shout Ana and Ben together. They jump up and down.',
      svg: svg(room() + table(210, 205, 240) + volcano(210, 205, 1.4, true) + bubbles(210, 118) + ana(100, 285, 1.2, { face: 'wow', arms: 'cheer', legs: 'jump' }) + ben(320, 285, 1.1, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + sparkle(210, 50, .9)) },
    { text: 'But on the day of the fair, there is a problem. Ben is nervous. “What if I forget my words?” he says. “What if the volcano does not erupt?” Ana puts her hand on his shoulder. “We practised many times,” she says. “We will tell the truth. If something goes wrong, we will say what we learned.” Ben takes a deep breath. “Okay.”',
      svg: svg(room() + rect(0, 215, 400, 85, '#c9b9a0', 0) + table(210, 205, 240) + volcano(210, 205, 1.2) + poster(280, 90, 100, 70, circ(330, 130, 14, '#e6493f', 2.5)) + ben(120, 285, 1.2, { face: 'worried', arms: 'hold' }) + ana(60, 285, 1.1, { face: 'smile', arms: 'reach' }) + sweat(130, 170, 1)) },
    { text: 'The judges come. There are three of them, and they carry clipboards. “Please tell us about your project,” says the first judge. Ana speaks first. “Our volcano shows a chemical reaction,” she says. “When baking soda and vinegar mix, they make a gas. The gas makes the foam.” Ben adds, “The gas is called carbon dioxide.”',
      svg: svg(room() + table(210, 205, 240) + volcano(210, 205, 1.1) + adult(80, 285, 1.1, { face: 'smile', hs: 'long', hair: '#7a4a2a', shirt: '#8e44ad', pants: '#3a3f55', arms: 'think' }) + mr(330, 285, 1.1, { face: 'smile', arms: 'think' }) + ana(190, 285, 1.1, { face: 'happy', arms: 'point' }) + ben(250, 285, 1.1, { face: 'happy', arms: 'point' })) },
    { text: '“Can you show us?” asks the second judge. Ana pours in the vinegar. Fizz! The foam rises. It rises, and rises. Then it goes too high! Red foam splashes on the table and on the judge’s shoes. Everyone gasps. Ben is frozen. Then the judge starts to laugh. “That is the best volcano I have ever seen!”',
      svg: svg(room() + table(210, 205, 240) + volcano(210, 205, 1.3, true) + path('M150 205 q-30 10 -40 40 M270 205 q30 10 40 40', 'none', 6, 'stroke="#e6493f"') + adult(70, 285, 1.1, { face: 'laugh', hs: 'long', hair: '#7a4a2a', shirt: '#8e44ad', pants: '#3a3f55', arms: 'cheer' }) + ana(330, 285, 1.1, { face: 'wow', arms: 'up' }) + ben(120, 285, 1.1, { face: 'wow', arms: 'up' })) },
    { text: 'Ana and Ben clean the table, and everybody helps. At the end of the day, the judges call all the teams. “First prize goes to Ana and Ben for the best explanation,” says the judge. The students clap and cheer. Ana and Ben get a golden ribbon. “We did it together,” says Ben. “Science is great!” says Ana.',
      svg: svg(room() + rect(0, 215, 400, 85, '#c9b9a0', 0) + ribbon(200, 120, 2.2) + ana(130, 285, 1.2, { face: 'laugh', arms: 'cheer' }) + ben(270, 285, 1.2, { face: 'laugh', arms: 'cheer' }) + mr(350, 285, 1.0, { face: 'laugh', arms: 'cheer' }) + heart(60, 100, .8) + sparkle(330, 90, .8)) },
    { text: 'That night, Ana looks at the golden ribbon on her desk. She thinks about the fair. She learned something new. A mistake can teach you something. If you ask questions and try again, you can do big things. She writes in her notebook: “I will be a scientist!” Then she closes her eyes. Tomorrow, she and Ben will start a new experiment.',
      svg: svg(rect(0, 0, 400, 300, '#2a3470', 0) + rect(0, 220, 400, 80, '#7a5236', 0) + circ(320, 60, 22, '#fff1a8') + rect(60, 160, 240, 20, '#a8704a', 3, 3) + ribbon(240, 140, 1.4) + rect(100, 130, 70, 30, '#fff', 3, 2) + ana(200, 160, .9, { face: 'smile', legs: 'sit', arms: 'hold' }) + sparkle(120, 80, .6) + sparkle(280, 100, .6)) },
  ],
  words: [
    { word: 'experiment', emoji: '🧪', def: 'A test you do to find something out.' },
    { word: 'volcano', emoji: '🌋', def: 'A mountain that can shoot out hot lava.' },
    { word: 'erupt', emoji: '💥', def: 'To burst out with force, like a volcano.' },
    { word: 'vinegar', emoji: '🍶', def: 'A sour liquid we use in cooking.' },
    { word: 'judge', emoji: '🧑‍⚖️', def: 'A person who looks at your work and decides who does best.' },
    { word: 'partner', emoji: '🤝', def: 'A person who works with you.' },
  ],
  quiz: [
    { q: 'What is the science fair?', options: ['A show where teams present experiments', 'A race', 'A party with games'], answer: 0 },
    { q: 'What do Ana and Ben make?', options: ['A rocket', 'A volcano', 'A robot'], answer: 1 },
    { q: 'Which two things make the foam?', options: ['Baking soda and vinegar', 'Milk and sugar', 'Sand and water'], answer: 0 },
    { q: 'How does Ben feel on the day of the fair?', options: ['Sleepy', 'Bored', 'Nervous'], answer: 2 },
    { q: 'What happens when Ana pours the vinegar for the judges?', options: ['Nothing happens', 'The foam goes too high and splashes', 'The bottle breaks'], answer: 1 },
    { q: 'What prize do Ana and Ben win?', options: ['A golden ribbon', 'A trophy', 'A book'], answer: 0 },
    { q: 'What does Ana learn?', options: ['Science is boring', 'A mistake can teach you something', 'She should work alone'], answer: 1 },
  ],
};
