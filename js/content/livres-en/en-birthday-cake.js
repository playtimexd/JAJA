// en-birthday-cake — English storybook, level 1 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, ell, circ, rect, path, line, G, floorRoom, win, table, mug, heart, sparkle, kid, adult, dog, day, lawn } from './art/kit.js';
import { cakeP } from './art/kit2.js';

const jade = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'ponytail', hair: '#6b4329', shirt: '#3fb5a5', pants: '#3a3f55', ...o });
const dad = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'short', hair: '#4a3220', beard: '#4a3220', shirt: '#e6493f', pants: '#4a4a55', ...o });
const mum = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'long', hair: '#7a4a2a', shirt: '#8e44ad', pants: '#3a3f55', ...o });
const kitchen = () => floorRoom('#fbe7c6', '#c98f5c', 205) + win(40, 40, 90, 70, day(300)) + rect(150, 120, 240, 85, '#eef2f6') + rect(150, 112, 240, 10, '#c98f5c');
const egg = (x, y, s = 1) => G(x, y, s, ell(0, 0, 8, 10, '#fff', 2.5));
const flour = (x, y, s = 1) => G(x, y, s, path('M-12 0 L-14 -30 L14 -30 L12 0Z', '#f4e4c8') + rect(-14, -36, 28, 8, '#d9534f', 2.5, 2));
const sugar = (x, y, s = 1) => G(x, y, s, rect(-12, -28, 24, 28, '#9ad0f0', 2.5, 4) + rect(-8, -22, 16, 10, '#fff', 0));
const bowl = (x, y, s = 1, c = '#f6d9a8') => G(x, y, s, path('M-30 -24 Q-28 4 0 4 Q28 4 30 -24Z', '#e8e0d2') + ell(0, -24, 30, 7, c, 2.5));
const spoon = (x, y, s = 1, rot = 0) => G(x, y, s, line(0, 0, 0, -36, O2, 4) + ell(0, -40, 6, 8, '#d0d4dc', 2.5), false, rot);
const O2 = '#3a3f55';

export const book = {
  id: 'en-birthday-cake', title: 'The Birthday Cake', emoji: '🎂', level: 1, minutes: 4,
  cover: svg(kitchen() + cakeP(240, 252, 1.6, 3) + jade(110, 285, 1.2, { face: 'laugh', arms: 'cheer' }) + sparkle(240, 130, 1) + heart(80, 110, .8)),
  pages: [
    { text: 'Today is a special day. It is Mom’s birthday! Mom is forty years old. Jade wants to make a surprise for her. “Dad, can we make a cake for Mom?” asks Jade. “Yes, we can!” says Dad. “Mom is at work now. Let’s make a cake!”',
      svg: svg(kitchen() + jade(160, 285, 1.2, { face: 'happy', arms: 'up' }) + dad(280, 285, 1.1, { face: 'happy', arms: 'wave' }) + heart(200, 120, .9)) },
    { text: 'First, Jade and Dad wash their hands. Then they get a big bowl. Dad opens the cupboard. “We need some things for a cake,” says Dad. “We need flour. We need sugar. We need eggs. We need milk.” Jade finds the flour and the sugar.',
      svg: svg(kitchen() + dad(110, 285, 1.1, { face: 'smile', arms: 'point' }) + jade(230, 285, 1.1, { face: 'smile', arms: 'hold' }) + flour(330, 205, 1.3) + sugar(365, 205, 1.3) + egg(300, 200, 1.2)) },
    { text: 'Jade puts the flour in the bowl. Whoosh! The flour is white. It goes up in the air. It goes on Jade’s nose! “Achoo!” says Jade. Dad laughs. “You have a white nose!” Jade laughs too. “I am a snowman!”',
      svg: svg(kitchen() + bowl(260, 205, 1.6) + jade(140, 285, 1.2, { face: 'laugh', arms: 'hold' }) + circ(140, 184, 6, '#fff', 0) + dad(330, 285, 1.05, { face: 'laugh', arms: 'point' }) + sparkle(260, 130, .8)) },
    { text: 'Next, Dad breaks the eggs. Crack! One egg goes in the bowl. Crack! Two eggs go in the bowl. “Now it is your turn, Jade,” says Dad. Jade takes an egg. She hits it on the bowl. Crack! The egg goes in the bowl. “I did it!”',
      svg: svg(kitchen() + bowl(220, 205, 1.6) + jade(120, 285, 1.2, { face: 'wow', arms: 'hold', extra: egg(0, -52, 1.2) }) + dad(330, 285, 1.1, { face: 'happy', arms: 'wave' }) + egg(170, 196, 1) + egg(280, 196, 1)) },
    { text: 'Then Jade stirs the cake. She stirs and stirs with a big spoon. Round and round! It is hard work. “My arm is tired,” says Jade. “Look, Jade!” says Dad. “The cake is ready.” The mix is yellow. It looks yummy!',
      svg: svg(kitchen() + bowl(220, 205, 1.8, '#f6d27a') + spoon(220, 190, 1.4, 20) + jade(120, 285, 1.2, { face: 'happy', arms: 'reach' }) + dad(330, 285, 1.1, { face: 'smile', arms: 'point' })) },
    { text: 'Dad puts the cake in the oven. The oven is hot. “Be careful,” says Dad. “Do not touch the oven.” Jade stays far away. The cake is in the oven for thirty minutes. Jade waits and waits. “It smells so good!” says Jade.',
      svg: svg(kitchen() + rect(250, 130, 110, 80, '#9aa3b2', 3, 6) + rect(262, 148, 86, 50, '#f2994a', 2.5, 4) + circ(270, 140, 4, O2, 0) + circ(340, 140, 4, O2, 0) + dad(120, 285, 1.1, { face: 'smile', arms: 'point' }) + jade(190, 285, 1.1, { face: 'wow', arms: 'hold' }) + path('M300 110 q-6 -10 0 -20 q6 -10 0 -20', 'none', 3, 'stroke="#c9b9a0"')) },
    { text: 'Ding! The cake is ready. It is big and brown. It smells so good! Dad and Jade wait. They wait until the cake is cold. “Now we can put icing on it,” says Dad. The icing is pink. Jade puts icing on the cake with a spoon.',
      svg: svg(kitchen() + table(230, 205, 190) + G(230, 205, 1.5, rect(-38, -24, 76, 24, '#d9a35a', 3, 4) + path('M-38 -24 Q0 -38 38 -24', '#ffb3c8', 2.5)) + jade(110, 285, 1.2, { face: 'happy', arms: 'hold', extra: spoon(0, -40, 1.1) }) + dad(340, 285, 1.1, { face: 'smile', arms: 'point' })) },
    { text: 'Jade puts strawberries on the cake. One, two, three, four, five. Dad puts three candles on the cake. One candle is blue. One candle is yellow. One candle is green. “It is a beautiful cake,” says Jade. “Mom will love it!”',
      svg: svg(kitchen() + table(230, 200, 190) + cakeP(230, 200, 1.6, 3) + jade(110, 285, 1.2, { face: 'wow', arms: 'up' }) + dad(340, 285, 1.1, { face: 'happy', arms: 'cheer' }) + sparkle(230, 100, .9)) },
    { text: 'The door opens. Mom is home! “Surprise!” says Jade. “Happy birthday, Mom!” says Dad. Mom is very surprised. She puts her hands on her face. “A cake! For me?” Dad lights the candles. “Make a wish, Mom!” says Jade. Mom closes her eyes.',
      svg: svg(kitchen() + table(250, 205, 190) + cakeP(250, 205, 1.5, 3) + mum(90, 285, 1.1, { face: 'wow', arms: 'hug' }) + jade(170, 285, 1.1, { face: 'laugh', arms: 'cheer' }) + dad(340, 285, 1.1, { face: 'laugh', arms: 'cheer' }) + sparkle(60, 150, .8)) },
    { text: 'Mom blows out the candles. Whoosh! Everyone claps. “Happy birthday, Mom!” They eat the cake. It is yummy! Mom hugs Jade and Dad. “Thank you,” says Mom. “This is the best birthday cake in the world.” Jade is very happy.',
      svg: svg(kitchen() + table(200, 205, 180) + cakeP(200, 205, 1.3, 0) + mum(100, 285, 1.1, { face: 'laugh', arms: 'hug' }) + jade(290, 285, 1.1, { face: 'laugh', arms: 'up' }) + dad(350, 285, 1, { face: 'laugh', arms: 'cheer' }) + heart(200, 100, 1) + heart(160, 80, .6)) },
  ],
  words: [
    { word: 'birthday', emoji: '🎂', def: 'The day you were born. We have a party.' },
    { word: 'cake', emoji: '🍰', def: 'A sweet food. We eat it at a party.' },
    { word: 'flour', emoji: '🌾', def: 'A white powder. We use it to make bread and cake.' },
    { word: 'oven', emoji: '🔥', def: 'A hot box in the kitchen. We cook food in it.' },
    { word: 'candle', emoji: '🕯️', def: 'A stick of wax with a small fire on top.' },
    { word: 'surprise', emoji: '🎉', def: 'Something you do not know about. It makes you say “Wow!”' },
  ],
  quiz: [
    { q: 'Whose birthday is it?', options: ['Jade’s', 'Mom’s', 'Dad’s'], answer: 1 },
    { q: 'Who makes the cake?', options: ['Jade and Mom', 'Jade and Dad', 'Mom and Dad'], answer: 1 },
    { q: 'What goes on Jade’s nose?', options: ['Flour', 'Milk', 'Icing'], answer: 0 },
    { q: 'What colour is the icing?', options: ['Blue', 'Pink', 'Green'], answer: 1 },
    { q: 'How many candles are on the cake?', options: ['Two', 'Five', 'Three'], answer: 2 },
    { q: 'What does Jade say when Mom comes home?', options: ['“Goodbye!”', '“Surprise!”', '“I am tired.”'], answer: 1 },
  ],
};
