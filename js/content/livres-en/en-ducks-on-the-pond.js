// en-ducks-on-the-pond — English storybook, level 1 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, circ, rect, path, line, G, day, lawn, tree, bush, fg, heart, sparkle, motion, cloud, rain, greyDay, kid } from './art/kit.js';
import { critter, water, lily, reeds, rock, puddle } from './art/kit2.js';

const mama = (x, y, s, o = {}) => critter(x, y, s * 1.25, { kind: 'duck', ...o });
const duckling = (x, y, s, o = {}) => critter(x, y, s * .72, { kind: 'duck', ...o });
const pond = (seed = 1) => day(335) + lawn(140, '#8ed26c', '#62b04a') + water(185) + reeds(40, 190, 1) + reeds(360, 188, 1.1) + lily(120, 250, 1) + lily(300, 266, 1.2) + (seed > 1 ? '' : '');
const bank = () => day(335) + lawn(215, '#8ed26c', '#62b04a') + tree(60, 200, 1) + bush(330, 214, 1) + fg();
const bread = (x, y, s = 1) => G(x, y, s, path('M-12 0 Q-14 -12 0 -14 Q14 -12 12 0Z', '#e8b76a') + path('M-4 -8 q4 -2 8 0', 'none', 1.6, 'stroke="#fff" opacity=".7"'));

export const book = {
  id: 'en-ducks-on-the-pond', title: 'Ducks on the Pond', emoji: '🦆', level: 1, minutes: 4,
  cover: svg(pond() + mama(120, 262, 1.1, {}) + duckling(205, 262, 1.1) + duckling(250, 270, 1.1) + duckling(290, 262, 1.1) + sparkle(330, 180, .8)),
  pages: [
    { text: 'This is Mama Duck. Mama Duck has three little ducklings. Their names are Pip, Pop and Pat. They are yellow. They are fluffy. They are very small. Mama Duck loves her ducklings. “Quack, quack!” says Mama Duck.',
      svg: svg(bank() + mama(110, 284, 1.2, {}) + duckling(200, 288, 1.2) + duckling(250, 292, 1.2) + duckling(300, 288, 1.2) + heart(110, 150, .9)) },
    { text: 'It is a sunny day. “Come with me,” says Mama Duck. “We can go to the pond.” The ducklings walk, walk, walk. Pip walks. Pop walks. Pat walks. Waddle, waddle, waddle! The little ducks are happy. They like the pond.',
      svg: svg(bank() + mama(280, 284, 1.15, { flip: true }) + duckling(200, 292, 1.15, { flip: true }) + duckling(150, 288, 1.15, { flip: true }) + duckling(100, 292, 1.15, { flip: true }) + motion(330, 260, 3, 18, 1)) },
    { text: 'Here is the pond. The water is blue. The water is big. “Swim, swim, swim!” says Mama Duck. Mama Duck jumps in the water. Splash! Mama Duck swims on the pond. “Come in, ducklings! The water is nice!”',
      svg: svg(pond() + mama(210, 255, 1.2, { face: 'happy' }) + path('M150 250 q10 -5 20 0 t20 0 M250 252 q10 -5 20 0 t20 0', 'none', 2.5, 'stroke="#fff"') + duckling(60, 180, 1, { flip: true }) + duckling(100, 182, 1, { flip: true }) + duckling(140, 178, 1, { flip: true })) },
    { text: 'Pop jumps in the water. Splash! Pat jumps in the water. Splash! Pop and Pat swim and swim. “Come in, Pip!” says Pop. “Come in, Pip!” says Pat. But Pip is not in the water. Pip is on the grass. Pip is sad.',
      svg: svg(pond() + duckling(130, 255, 1.1, {}) + duckling(200, 262, 1.1, {}) + mama(300, 258, 1.1, {}) + duckling(70, 182, 1.3, { face: 'sad' }) + path('M100 245 q10 -5 20 0 t20 0', 'none', 2.5, 'stroke="#fff"')) },
    { text: '“Why are you sad, Pip?” asks Mama Duck. “The water is big,” says Pip. “I am small. I am afraid.” Mama Duck smiles. “It is okay to be afraid,” she says. “I can help you. I can stay with you.”',
      svg: svg(pond() + mama(240, 258, 1.2, { face: 'happy', flip: true }) + duckling(90, 190, 1.4, { face: 'scared' }) + path('M60 140 q4 -10 14 -6', 'none', 3) + heart(250, 150, .9)) },
    { text: 'Pip puts one foot in the water. It is cold! Pip puts two feet in the water. It is not so cold now. “Good job, Pip!” says Mama Duck. “Now swim, little duck. Kick your feet. Kick, kick, kick!”',
      svg: svg(pond() + mama(250, 255, 1.2, { face: 'happy', flip: true }) + duckling(130, 238, 1.4, { face: 'wow' }) + path('M96 246 q10 -5 20 0 t20 0 M144 248 q10 -5 20 0', 'none', 2.5, 'stroke="#fff"') + sparkle(100, 160, .8)) },
    { text: 'Pip kicks and kicks. Splash, splash, splash! Pip is swimming! “Look at me! I can swim!” says Pip. Pip is so happy. Pop is happy. Pat is happy. Mama Duck is happy too. “You are a good swimmer, Pip!”',
      svg: svg(pond() + duckling(150, 250, 1.4, { face: 'happy', arms: 'up' }) + duckling(70, 244, 1, { face: 'happy', flip: true }) + duckling(250, 244, 1, { face: 'happy' }) + mama(325, 256, 1.1, { flip: true }) + sparkle(150, 170, 1) + sparkle(200, 190, .7)) },
    { text: 'A little girl comes to the pond. Her name is Lily. She has some bread. “Hello, ducks!” says Lily. “Do you want some bread?” The ducks swim to Lily. Quack, quack, quack! The ducklings are hungry. They want bread.',
      svg: svg(pond() + kid(60, 210, .9, { face: 'happy', arms: 'hold', hs: 'ponytail', hair: '#7a4a2a', shirt: '#ff7aa8', pants: '#3a3f55', extra: bread(0, -50, 1.3) }) + duckling(160, 250, 1, {}) + duckling(210, 256, 1, {}) + mama(290, 254, 1.1, {}) + duckling(340, 250, 1, {})) },
    { text: 'Lily gives bread to Mama Duck. She gives bread to Pip. She gives bread to Pop and Pat. “Yum, yum, yum!” say the ducklings. The bread is good. “Thank you, Lily!” says Mama Duck. Lily laughs. She likes the ducks.',
      svg: svg(pond() + kid(60, 214, .95, { face: 'laugh', arms: 'point', hs: 'ponytail', hair: '#7a4a2a', shirt: '#ff7aa8', pants: '#3a3f55' }) + bread(150, 230, 1.2) + mama(250, 254, 1.1, { flip: true }) + duckling(150, 258, 1.1, {}) + duckling(325, 254, 1, { flip: true }) + heart(80, 100, .8)) },
    { text: 'The sun goes down. It is time to go home. “Come, ducklings,” says Mama Duck. The ducklings walk home. Waddle, waddle, waddle. Pip is not afraid now. Pip loves the pond! “Goodbye, pond! See you tomorrow!”',
      svg: svg(sky2() + lawn(215, '#7fbf5a', '#4f9a43') + tree(330, 200, 1) + mama(110, 284, 1.2, {}) + duckling(190, 290, 1.2, { face: 'happy' }) + duckling(240, 292, 1.2) + duckling(290, 290, 1.2) + heart(190, 170, .8)) },
  ],
  words: [
    { word: 'duck', emoji: '🦆', def: 'A bird that swims. It says quack.' },
    { word: 'duckling', emoji: '🐥', def: 'A baby duck.' },
    { word: 'pond', emoji: '💧', def: 'A small lake. Ducks and frogs live here.' },
    { word: 'swim', emoji: '🏊', def: 'To move in the water.' },
    { word: 'afraid', emoji: '😨', def: 'You feel afraid when something scares you.' },
    { word: 'bread', emoji: '🍞', def: 'A food made from flour. We eat it every day.' },
  ],
  quiz: [
    { q: 'How many ducklings does Mama Duck have?', options: ['One', 'Two', 'Three'], answer: 2 },
    { q: 'What colour are the ducklings?', options: ['Blue', 'Yellow', 'Red'], answer: 1 },
    { q: 'Who is afraid of the water?', options: ['Pop', 'Pip', 'Pat'], answer: 1 },
    { q: 'What does Mama Duck say to Pip?', options: ['“I can help you.”', '“Go away!”', '“You are slow.”'], answer: 0 },
    { q: 'Who comes to the pond with bread?', options: ['Mia', 'Lily', 'Grandma'], answer: 1 },
    { q: 'How does Pip feel at the end?', options: ['Afraid', 'Angry', 'Happy'], answer: 2 },
  ],
};
function sky2() { return rect(0, 0, 400, 300, '#f7b680', 0) + circ(90, 170, 44, '#ffd89a', 0) + cloud(250, 70, 1, '#ffe3cc'); }
