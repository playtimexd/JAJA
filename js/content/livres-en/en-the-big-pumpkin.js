// en-the-big-pumpkin — English storybook, level 1 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, circ, rect, path, line, G, day, lawn, tree, bush, house, fg, heart, sparkle, motion, sweat, cloud, greyDay, rain } from './art/kit.js';
import { kid, adult } from './art/kit.js';
import { pumpkin, basket, apple, crate } from './art/kit2.js';

const ben = (x, y, s, o = {}) => kid(x, y, s, { hs: 'short', hair: '#6b4329', shirt: '#4a90d9', pants: '#3f5a8a', ...o });
const nan = (x, y, s, o = {}) => kid(x, y, s, { hs: 'pigtails', hair: '#2a1d14', skin: '#d9a173', shirt: '#e6493f', pants: '#3a3f55', ...o });
const gpa = (x, y, s, o = {}) => adult(x, y, s, { hs: 'bald', hair: '#d4d4dc', beard: '#d4d4dc', glasses: true, shirt: '#3d8f5a', pants: '#6b5a44', skin: '#f7d2b6', ...o });
const field = (seed = 1) => day(335) + lawn(200, '#a8d86a', '#7cb54a') + bush(40, 214, .8) + fg();
const patch = (x, y, n = 3) => Array.from({ length: n }, (_, i) => pumpkin(x + i * 54, y + (i % 2) * 8, .6)).join('');
const vine = (x, y) => path(`M${x} ${y} q30 -20 60 0 t60 0 t60 0`, 'none', 5, 'stroke="#5a8a3a"') + circ(x + 30, y - 12, 8, '#7cc05a', 2) + circ(x + 100, y - 10, 8, '#7cc05a', 2);
const seed = (x, y, s = 1) => G(x, y, s, path('M0 -8 Q8 0 0 8 Q-8 0 0 -8Z', '#f6e7b4', 2));
const sprout = (x, y, s = 1) => G(x, y, s, path('M0 0 L0 -26', 'none', 4, 'stroke="#5a8a3a"') + path('M0 -22 q-18 -4 -20 -18 q16 0 20 18Z M0 -22 q18 -4 20 -18 q-16 0 -20 18Z', '#7cc05a', 2.5));
const soil = (y) => rect(-5, y, 410, 305 - y, '#8a5a3b', 0) + line(-5, y, 405, y, '#3a3f55', 3);

export const book = {
  id: 'en-the-big-pumpkin', title: 'The Big Pumpkin', emoji: '🎃', level: 1, minutes: 5,
  cover: svg(field() + patch(70, 262, 4) + pumpkin(290, 268, 1.7) + ben(190, 280, 1.1, { face: 'wow', arms: 'cheer' }) + sparkle(330, 150, 1.2) + sparkle(250, 170, .8)),
  pages: [
    { text: 'This is Ben. Ben is seven. Ben likes pumpkins. He likes big pumpkins. He likes orange pumpkins. “I want a big pumpkin,” says Ben. “I want the biggest pumpkin in the world!” Ben wants a pumpkin for Halloween.',
      svg: svg(field() + house(310, 208, .8) + ben(150, 282, 1.2, { face: 'happy', arms: 'wave' }) + pumpkin(240, 286, 1)) },
    { text: 'Grandpa has a garden. “Come with me, Ben,” says Grandpa. “We can plant a pumpkin seed.” Ben is happy. He runs to the garden. Grandpa has a little seed. It is small. It is white. “Is this a pumpkin?” asks Ben.',
      svg: svg(field(2) + gpa(130, 285, 1.1, { face: 'smile', arms: 'point' }) + ben(250, 282, 1.1, { face: 'wow', arms: 'hold', extra: seed(0, -50, 2) }) + seed(300, 270, 1.5)) },
    { text: '“Yes,” says Grandpa. “This is a pumpkin seed. A big pumpkin comes from a little seed.” Grandpa makes a hole in the soil. Ben puts the seed in the hole. Then he puts soil on the seed. “Good job, Ben!” says Grandpa.',
      svg: svg(field(3) + soil(250) + ell2(200, 250) + gpa(120, 250, 1.05, { face: 'happy', arms: 'point' }) + ben(280, 250, 1.05, { face: 'smile', arms: 'down' }) + seed(200, 262, 1.3)) },
    { text: 'Every day, Ben gives the seed some water. He gives it water in the morning. He gives it water at night. “Grow, seed, grow!” says Ben. But nothing happens. “Be patient, Ben,” says Grandpa. “Plants need time.”',
      svg: svg(field(4) + soil(240) + ben(200, 240, 1.1, { face: 'worried', arms: 'hold', extra: '' }) + rain(18, 4) + cloud(300, 60, 1)) },
    { text: 'One morning, Ben runs to the garden. Look! Something is green. It is a little plant! “Grandpa! Grandpa! The seed is a plant now!” Ben jumps up and down. He is so happy. Grandpa smiles. “See? A little seed can grow.”',
      svg: svg(field(5) + sprout(200, 262, 1.8) + ben(120, 282, 1.1, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + gpa(300, 285, 1.1, { face: 'happy', arms: 'wave' }) + sparkle(200, 200, 1)) },
    { text: 'The plant gets bigger and bigger. It has big green leaves. It has long green vines. Then it has a yellow flower. Ben looks at the flower. “Is it a pumpkin?” he asks. “Not yet,” says Grandpa. “Wait a little more.”',
      svg: svg(field(6) + vine(60, 262) + G(200, 252, 1.6, circ(0, 0, 10, '#ffd84d', 2.5) + circ(-12, -3, 7, '#ffd84d', 2.5) + circ(12, -3, 7, '#ffd84d', 2.5) + circ(0, -12, 7, '#ffd84d', 2.5)) + ben(330, 282, 1.1, { face: 'wow', arms: 'point' })) },
    { text: 'Now Ben sees a little pumpkin. It is green. It is small. It is as small as a ball. “Look, Grandpa! A pumpkin!” “Yes, Ben! It is a baby pumpkin.” Ben pats the baby pumpkin. “Grow big,” he says. “Grow big and orange.”',
      svg: svg(field(7) + vine(80, 262) + pumpkin(200, 270, .6, '#8fc65a') + ben(110, 284, 1.1, { face: 'happy', arms: 'down' }) + gpa(310, 285, 1.1, { face: 'smile' })) },
    { text: 'The summer is hot. The days are long. The pumpkin grows and grows. Now it is as big as a basket. Now it is as big as a chair! The pumpkin is not green now. It is orange. “It is the biggest pumpkin in the world!” says Ben.',
      svg: svg(field(8) + pumpkin(200, 275, 2.2) + ben(80, 284, 1.1, { face: 'wow', arms: 'up' }) + gpa(330, 285, 1.1, { face: 'wow', arms: 'cheer' })) },
    { text: 'It is October. Ben and Grandpa want to take the pumpkin home. But it is too big! Ben pushes. Grandpa pulls. “Oof!” says Ben. “Oof!” says Grandpa. The pumpkin does not move. It is very, very heavy. “I have an idea,” says Grandpa.',
      svg: svg(field(9) + pumpkin(210, 276, 2.2) + ben(100, 284, 1.1, { face: 'worried', arms: 'reach' }) + gpa(330, 285, 1.1, { face: 'worried', arms: 'reach' }) + sweat(110, 160, 1.2) + sweat(320, 150, 1.2)) },
    { text: 'Grandpa gets his red wagon. Ben and Grandpa lift the pumpkin. One, two, three, up! The pumpkin sits in the wagon. Ben pulls the wagon home. At home, Ben makes a happy face on the pumpkin. “Happy Halloween!” says Ben. “Thank you, Grandpa!”',
      svg: svg(field(10) + house(300, 208, .8) + G(150, 280, 1.5, path('M-50 -14 L50 -14 L44 10 L-44 10Z', '#e6493f') + circ(-30, 14, 8, '#3a3f55') + circ(30, 14, 8, '#3a3f55') + pumpkin(0, -14, 1.1)) + ben(60, 284, 1.05, { face: 'laugh', arms: 'cheer' }) + gpa(330, 285, 1.05, { face: 'happy', arms: 'wave' }) + heart(200, 120, 1)) },
  ],
  words: [
    { word: 'pumpkin', emoji: '🎃', def: 'A big, round, orange vegetable. We make it into a Halloween face.' },
    { word: 'seed', emoji: '🌱', def: 'A very small thing. A plant grows from it.' },
    { word: 'garden', emoji: '🥕', def: 'A place where we grow flowers and vegetables.' },
    { word: 'vine', emoji: '🌿', def: 'A long green stem that grows on the ground.' },
    { word: 'wagon', emoji: '🛒', def: 'A little cart with four wheels. You can pull it.' },
    { word: 'heavy', emoji: '🏋️', def: 'Not light. Very hard to lift.' },
  ],
  quiz: [
    { q: 'Who is Ben?', options: ['A boy who likes pumpkins', 'A farmer', 'A dog'], answer: 0 },
    { q: 'What does Ben put in the soil?', options: ['An apple', 'A stone', 'A pumpkin seed'], answer: 2 },
    { q: 'What colour is the first flower?', options: ['Red', 'Yellow', 'Blue'], answer: 1 },
    { q: 'What colour is the baby pumpkin?', options: ['Green', 'Orange', 'White'], answer: 0 },
    { q: 'Why can Ben not carry the pumpkin?', options: ['It is too small', 'It is too big and heavy', 'It is too cold'], answer: 1 },
    { q: 'What do they use to take the pumpkin home?', options: ['A red wagon', 'A boat', 'A bike'], answer: 0 },
    { q: 'How does Ben feel at the end?', options: ['Sad', 'Angry', 'Happy'], answer: 2 },
  ],
};
function ell2(x, y) { return path(`M${x - 30} ${y} q30 -12 60 0`, 'none', 3); }
