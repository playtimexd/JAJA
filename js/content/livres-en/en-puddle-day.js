// en-puddle-day — English storybook, level 1 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, ell, circ, rect, path, line, G, lawn, tree, house, fg, heart, sparkle, motion, cloud, rain, greyDay, floorRoom, win, mug, kid, adult, dog } from './art/kit.js';
import { puddle, umbrella } from './art/kit2.js';

const RAIN = { coat: '#f2c94c', pants: '#3f5a8a', shoes: '#e6493f' };
const rosa = (x, y, s, o = {}) => kid(x, y, s, { skin: '#d9a173', hs: 'pigtails', hair: '#2a1d14', ...RAIN, ...o });
const omar = (x, y, s, o = {}) => kid(x, y, s * .9, { skin: '#a8704a', hs: 'curly', hair: '#2a1d14', coat: '#4a90d9', pants: '#3a3f55', shoes: '#f2c94c', ...o });
const mom = (x, y, s, o = {}) => adult(x, y, s, { skin: '#d9a173', hs: 'bun', hair: '#2a1d14', shirt: '#8e44ad', pants: '#3a3f55', ...o });
const wet = (seed = 1) => greyDay() + lawn(205, '#7fbf6a', '#58a04a', '#a9c9b0', '#8fbf8a') + rain(34, seed) + fg();
const bootsP = (x, y, s = 1, c = '#e6493f') => G(x, y, s, path('M-8 -26 L8 -26 L8 0 L20 2 Q24 10 18 12 L-8 12Z', c) + path('M20 -26 L36 -26 L36 0 L48 2 Q52 10 46 12 L20 12Z', c));
const splash = (x, y, s = 1) => G(x, y, s, path('M-30 0 q-4 -20 -12 -26 M-14 -2 q-2 -28 -4 -36 M6 -2 q2 -28 6 -34 M24 0 q6 -20 16 -24', 'none', 4, 'stroke="#7fb6e6"') + circ(-34, -30, 4, '#9fd0f2', 1.5) + circ(14, -42, 4, '#9fd0f2', 1.5) + circ(42, -28, 4, '#9fd0f2', 1.5));

export const book = {
  id: 'en-puddle-day', title: 'Puddle Day', emoji: '☔', level: 1, minutes: 4,
  cover: svg(wet(2) + puddle(200, 270, 70) + rosa(170, 270, 1.1, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + splash(210, 265, 1.4) + umbrella(320, 280, 1.3)),
  pages: [
    { text: 'It is a rainy day. Drip, drip, drip! The sky is grey. The rain is falling. Rosa looks out of the window. “Oh no,” says Rosa. “I cannot go to the park today.” Rosa is sad. She wants to play outside.',
      svg: svg(floorRoom('#fbe7c6', '#c98f5c', 215) + win(130, 40, 140, 100, greyDay() + rain(20, 3)) + rosa(200, 285, 1.2, { face: 'sad', arms: 'down', coat: '#e6493f', pants: '#3a3f55', shoes: '#5a3e2b' }) + mug(330, 215, 1.3)) },
    { text: 'Omar comes to Rosa’s house. Omar is her cousin. He has a big smile. “Hello, Rosa!” says Omar. “It is raining! Let’s play outside!” Rosa is surprised. “Outside? In the rain?” “Yes!” says Omar. “It is puddle day!”',
      svg: svg(wet(4) + house(110, 205, 1) + omar(250, 285, 1.1, { face: 'grin', arms: 'wave' }) + umbrella(330, 285, 1.2, '#4a90d9')) },
    { text: 'Rosa puts on her yellow raincoat. She puts on her red boots. Omar puts on his blue raincoat. He puts on his yellow boots. “Are you ready?” asks Omar. “Yes!” says Rosa. “I am ready.” Mom gives them a big umbrella.',
      svg: svg(floorRoom('#e9f1f7', '#c98f5c', 215) + rosa(120, 285, 1.2, { face: 'happy', arms: 'cheer' }) + omar(230, 285, 1.2, { face: 'happy', arms: 'cheer' }) + mom(330, 285, 1.1, { face: 'smile', arms: 'point' }) + bootsP(60, 285, .8)) },
    { text: 'Rosa and Omar go outside. Drip, drop! The rain falls on the umbrella. “Look!” says Omar. “A puddle!” The puddle is big. It is brown. It is full of water. Rosa looks at the puddle. “Can we jump in it?” “Yes, we can!”',
      svg: svg(wet(5) + puddle(200, 262, 80) + rosa(110, 270, 1.1, { face: 'wow', arms: 'point' }) + omar(300, 272, 1.1, { face: 'grin', arms: 'point' }) + umbrella(60, 262, 1)) },
    { text: 'One, two, three, jump! Rosa jumps in the puddle. Splash! Water goes up. Water goes down. “Wheee!” says Rosa. Omar jumps in the puddle too. Splash! “It is so much fun!” They jump and jump. They are wet, but they are happy.',
      svg: svg(wet(6) + puddle(200, 270, 90) + rosa(160, 270, 1.15, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + omar(250, 270, 1.15, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + splash(160, 268, 1.2) + splash(250, 268, 1.2)) },
    { text: 'Then Rosa sees a worm. It is long. It is pink. It is in the water. “Look, Omar! A worm!” “Hello, worm,” says Omar. “Do you like the rain?” The worm moves slowly. Rosa puts the worm on the grass. “Go home, little worm.”',
      svg: svg(wet(7) + rosa(150, 285, 1.1, { face: 'smile', arms: 'point' }) + omar(260, 285, 1.1, { face: 'wow', arms: 'point' }) + path('M190 268 q8 -10 16 0 t16 0 t14 -4', 'none', 7, 'stroke="#e8a0a0"') + path('M190 268 q8 -10 16 0 t16 0 t14 -4', 'none', 2.5)) },
    { text: 'They walk and walk. Rosa sees a big, big puddle. It is as big as a lake! “This puddle is the best,” says Rosa. “It is a big puddle for big jumps.” Omar counts. “One, two, three!” Both children jump at the same time.',
      svg: svg(wet(8) + puddle(200, 266, 150) + rosa(130, 262, 1.1, { face: 'grin', arms: 'cheer', legs: 'jump' }) + omar(270, 262, 1.1, { face: 'grin', arms: 'cheer', legs: 'jump' }) + splash(130, 260, 1.3) + splash(270, 260, 1.3)) },
    { text: 'The rain stops. The sky is not grey now. The sun comes out. Look up! A rainbow! It has red, orange, yellow, green, blue and purple. “It is so pretty!” says Rosa. “Rainbows come after the rain,” says Omar. “I like rain!”',
      svg: svg(rect(0, 0, 400, 300, '#a9d8f5', 0) + [['#e6493f', 150], ['#f2994a', 140], ['#f2c94c', 130], ['#3fb55f', 120], ['#4a90d9', 110], ['#8e44ad', 100]].map(([c, r]) => path(`M${200 - r - 20} 215 A${r + 20} ${r + 20} 0 0 1 ${200 + r + 20} 215`, 'none', 10, `stroke="${c}"`)).join('') + cloud(60, 60, 1) + cloud(340, 70, 1.1) + lawn(205, '#8ed26c', '#62b04a') + rosa(150, 285, 1.1, { face: 'wow', arms: 'up' }) + omar(260, 285, 1.1, { face: 'wow', arms: 'up' })) },
    { text: 'Now Rosa and Omar are very wet. Their boots are full of water. Their coats are dripping. “Brrr, I am cold,” says Rosa. “Let’s go home,” says Omar. They run home together. Splish, splash, splish, splash!',
      svg: svg(wet(9) + house(320, 205, .9) + rosa(110, 282, 1.1, { face: 'worried', arms: 'hug', legs: 'run' }) + omar(200, 282, 1.1, { face: 'worried', arms: 'hug', legs: 'run' }) + motion(60, 250, 3, 18, 1)) },
    { text: 'At home, Mom has warm towels. She has dry socks. She has hot chocolate. “Wow, you are wet!” says Mom. “Did you have fun?” “Yes!” say Rosa and Omar. “We jumped in puddles!” They drink the hot chocolate. Rosa says, “I love puddle day.”',
      svg: svg(floorRoom('#fbe7c6', '#c98f5c', 215) + win(40, 40, 90, 70, greyDay()) + mom(320, 285, 1.1, { face: 'laugh', arms: 'point' }) + rosa(140, 285, 1.1, { face: 'laugh', arms: 'hold', extra: mug(0, -44, 1.3), coat: '#f2c94c' }) + omar(230, 285, 1.1, { face: 'laugh', arms: 'hold', extra: mug(0, -44, 1.3) }) + heart(190, 120, .9)) },
  ],
  words: [
    { word: 'rain', emoji: '🌧️', def: 'Water that falls from the sky.' },
    { word: 'puddle', emoji: '💦', def: 'A small pool of water on the ground.' },
    { word: 'umbrella', emoji: '☂️', def: 'You hold it over your head. It keeps you dry.' },
    { word: 'rainbow', emoji: '🌈', def: 'A bow of many colours in the sky.' },
    { word: 'boots', emoji: '🥾', def: 'Big shoes for water, rain and snow.' },
    { word: 'wet', emoji: '💧', def: 'Covered with water. Not dry.' },
  ],
  quiz: [
    { q: 'What is the weather in the story?', options: ['It is rainy', 'It is sunny', 'It is snowy'], answer: 0 },
    { q: 'Who is Omar?', options: ['Rosa’s dad', 'Rosa’s cousin', 'Rosa’s teacher'], answer: 1 },
    { q: 'What colour are Rosa’s boots?', options: ['Blue', 'Yellow', 'Red'], answer: 2 },
    { q: 'What do the children do in the puddles?', options: ['They sleep', 'They jump', 'They read'], answer: 1 },
    { q: 'What do they see after the rain?', options: ['A bear', 'A rainbow', 'A boat'], answer: 1 },
    { q: 'What does Mom give them?', options: ['Hot chocolate', 'Ice cream', 'Pizza'], answer: 0 },
  ],
};
