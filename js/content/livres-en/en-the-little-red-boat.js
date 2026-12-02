// en-the-little-red-boat — English storybook, level 2 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, ell, circ, rect, path, line, G, day, greyDay, sky, cloud, sun, hills, heart, sparkle, motion, kid, adult, rain, night } from './art/kit.js';
import { boat, water, rock, flag } from './art/kit2.js';

const leo = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'spiky', hair: '#6b4329', shirt: '#f2994a', pants: '#3a3f55', ...o });
const gma = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bun', hair: '#d4d4dc', glasses: true, shirt: '#2e9e8e', dress: true, ...o });
const lake = (sx = 335) => day(sx) + path('M-5 150 Q60 110 140 140 Q220 100 300 135 Q360 120 405 140 L405 190 L-5 190Z', '#8fc07a', 3) + water(176);
const bigBoat = (x, y, s = 1) => G(x, y, s, path('M-70 -30 L70 -30 L52 14 L-52 14Z', '#fff') + rect(-30, -60, 60, 30, '#e6493f', 3, 3) + rect(-18, -50, 14, 12, '#bfe8ff', 2.5) + rect(4, -50, 14, 12, '#bfe8ff', 2.5) + rect(10, -82, 14, 22, '#4a90d9', 3, 2));
const wave = (x, y, n = 3) => Array.from({ length: n }, (_, i) => path(`M${x + i * 40} ${y} q10 -10 20 0 t20 0`, 'none', 2.5, 'stroke="#fff"')).join('');
const dock = (x, y) => rect(x, y, 150, 14, '#a8704a', 3, 2) + [0, 1, 2, 3].map((i) => rect(x + 12 + i * 38, y + 14, 8, 40, '#7a5236', 2.5)).join('');

export const book = {
  id: 'en-the-little-red-boat', title: 'The Little Red Boat', emoji: '⛵', level: 2, minutes: 6,
  cover: svg(lake() + boat(210, 225, 1.5) + leo(210, 205, .55, { face: 'happy', arms: 'up' }) + cloud(80, 70, 1) + wave(60, 270, 4)),
  pages: [
    { text: 'Leo has a little red boat. It is a toy boat. It has a white sail and a tiny yellow flag. Grandma made the boat for Leo. She made it with wood and paper. Leo loves his boat very much. He takes it everywhere. He even takes it to bed!',
      svg: svg(lake() + dock(20, 176) + boat(240, 214, 1.4) + leo(80, 176, 1.0, { face: 'happy', arms: 'hold' }) + heart(80, 70, .8)) },
    { text: 'On Saturday, Leo and Grandma go to the lake. The sun is bright and the water is calm. “Can I put my boat in the water?” asks Leo. “Yes,” says Grandma. “But hold the string. Do not let go!” Leo puts the little red boat on the water. It floats!',
      svg: svg(lake() + dock(20, 176) + gma(60, 176, 1, { face: 'smile', arms: 'point' }) + leo(140, 176, 1, { face: 'wow', arms: 'reach' }) + boat(260, 216, 1.2) + line(150, 150, 240, 205, '#fff', 2)) },
    { text: 'The wind blows. The little boat moves fast. “Wheee!” says Leo. “Look at my boat go!” Leo runs along the dock with the string in his hand. The sail is full of wind. The boat goes faster and faster. It makes little waves behind it.',
      svg: svg(lake() + dock(20, 176) + leo(100, 176, 1, { face: 'laugh', arms: 'reach', legs: 'run' }) + boat(250, 214, 1.4) + wave(150, 225, 3) + motion(340, 190, 3, 30, 1)) },
    { text: 'Then a big gust of wind comes. Whoosh! The string slips out of Leo’s hand. “Oh no!” shouts Leo. The little red boat sails away. It goes far, far away from the dock. Leo cannot reach it. “Grandma, my boat!” Leo is worried.',
      svg: svg(lake() + dock(20, 176) + leo(110, 176, 1, { face: 'worried', arms: 'reach' }) + gma(40, 176, 1, { face: 'worried', arms: 'point' }) + boat(320, 210, .9) + wave(230, 220, 3) + motion(300, 160, 3, 30, 1)) },
    { text: '“Do not worry,” says Grandma. “Let’s ask for help.” A man is in a big boat on the lake. He is the lake captain. He has a white hat and a kind face. “Hello!” calls Leo. “Please help! My boat is lost!” The captain waves back. “I can help you!”',
      svg: svg(lake() + dock(20, 176) + leo(100, 176, 1, { face: 'worried', arms: 'wave' }) + gma(40, 176, 1, { face: 'smile', arms: 'wave' }) + bigBoat(290, 208, 1) + adult(290, 175, .42, { face: 'happy', arms: 'wave', hat: '#fff', shirt: '#3d6f9e', skin: '#d9a173' })) },
    { text: 'Leo and Grandma climb into the big boat. “Put on this life jacket,” says the captain. The jacket is orange. It is a little big for Leo. He feels very safe. The big boat goes out on the lake. Leo looks and looks for his little red boat.',
      svg: svg(lake() + bigBoat(200, 215, 1.4) + leo(170, 185, .5, { face: 'worried', arms: 'point', shirt: '#f2994a' }) + gma(215, 185, .5, { face: 'smile' }) + wave(60, 250, 3) + wave(260, 262, 3)) },
    { text: 'The wind is strong now. The sky gets dark. Grey clouds come. The waves are bigger. “I cannot see my boat,” says Leo sadly. “Keep looking,” says Grandma. “A good sailor never gives up.” Leo looks left. He looks right. Then he sees something small and red.',
      svg: svg(greyDay() + path('M-5 150 Q60 120 140 145 Q220 110 300 140 Q360 125 405 145 L405 190 L-5 190Z', '#7aa06a', 3) + water(170, '#6f9fc8', '#4c77a8') + bigBoat(120, 230, 1.3) + wave(200, 232, 4) + boat(320, 196, .6) + circ(318, 160, 14, 'none', 3, 'stroke-dasharray="4 3"')) },
    { text: '“There it is!” shouts Leo. The little red boat is stuck on a rock. It is not far away. The captain drives the big boat slowly. Leo leans over the side. Grandma holds his jacket. Leo reaches out his hand. He takes his little red boat. “I got it!”',
      svg: svg(lake() + rock(330, 220, 1.6) + boat(330, 190, .8) + bigBoat(200, 222, 1.3) + leo(240, 188, .55, { face: 'grin', arms: 'reach' }) + gma(180, 188, .5, { face: 'happy' }) + sparkle(320, 130, .9)) },
    { text: 'Everyone is happy. “Thank you, captain!” says Leo. “You are welcome,” says the captain. “Sailing is fun, but you must be careful. Next time, tie the string to your wrist.” “I will,” says Leo. “I promise.” The big boat takes them back to the dock.',
      svg: svg(lake() + dock(250, 176) + bigBoat(130, 222, 1.2) + adult(130, 190, .4, { face: 'happy', hat: '#fff', shirt: '#3d6f9e', skin: '#d9a173', arms: 'wave' }) + leo(300, 176, 1, { face: 'happy', arms: 'hold', extra: boat(0, -52, .4) }) + gma(360, 176, 1, { face: 'laugh', arms: 'wave' })) },
    { text: 'That night, Leo is in bed. The little red boat sits on the shelf next to him. It is dry now. Leo has a new string on it. It is a long string and a strong string. “Goodnight, little boat,” says Leo. “Tomorrow we will sail again. But this time, I will hold on tight!”',
      svg: svg(rect(0, 0, 400, 300, '#2a3470', 0) + rect(0, 200, 400, 100, '#7a5236', 0) + circ(320, 70, 24, '#fff1a8') + rect(40, 150, 200, 90, '#8e5bb5', 3, 8) + rect(40, 150, 200, 20, '#c6a0e6', 3, 6) + circ(70, 150, 22, '#f1c19a') + path('M50 140 Q70 118 92 140Z', '#6b4329') + rect(260, 130, 100, 8, '#a8704a', 3) + boat(310, 130, .6) + sparkle(280, 60, .6) + sparkle(120, 70, .6)) },
  ],
  words: [
    { word: 'boat', emoji: '⛵', def: 'Something that floats and moves on water.' },
    { word: 'sail', emoji: '🏴', def: 'A big piece of cloth on a boat. The wind pushes it.' },
    { word: 'dock', emoji: '⚓', def: 'A wooden place by the water. Boats stop here.' },
    { word: 'captain', emoji: '🧑‍✈️', def: 'The person who drives a big boat.' },
    { word: 'life jacket', emoji: '🦺', def: 'A jacket that keeps you safe on the water.' },
    { word: 'promise', emoji: '🤞', def: 'To say, “I will really do it.”' },
  ],
  quiz: [
    { q: 'Who made the little red boat?', options: ['The captain', 'Grandma', 'Dad'], answer: 1 },
    { q: 'What happens to the string?', options: ['It breaks', 'Grandma cuts it', 'It slips out of Leo’s hand'], answer: 2 },
    { q: 'Who helps Leo?', options: ['A fisherman', 'The lake captain', 'A policeman'], answer: 1 },
    { q: 'Where is the little red boat?', options: ['In a tree', 'On a rock', 'At the dock'], answer: 1 },
    { q: 'What does Grandma say about good sailors?', options: ['They never give up', 'They sleep a lot', 'They are always wet'], answer: 0 },
    { q: 'What will Leo do next time?', options: ['Leave the boat at home', 'Tie the string to his wrist', 'Go to the lake alone'], answer: 1 },
  ],
};
