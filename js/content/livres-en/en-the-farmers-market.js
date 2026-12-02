// en-the-farmers-market — English storybook, level 2 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, fg, heart, sparkle, cloud, kid, adult, dog, mug } from './art/kit.js';
import { stand, basket, apple, crate, pumpkin } from './art/kit2.js';

const nina = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'pigtails', hair: '#7a4a2a', shirt: '#f2c94c', pants: '#34507e', ...o });
const mum = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'long', hair: '#7a4a2a', shirt: '#3fb5a5', pants: '#3a3f55', ...o });
const seller = (x, y, s, o = {}) => adult(x, y, s, { skin: '#d9a173', hs: 'bald', hair: '#2a1d14', beard: '#2a1d14', shirt: '#fff', vest: '#3f8f4f', pants: '#6b5a44', ...o });
const lady = (x, y, s, o = {}) => adult(x, y, s, { skin: '#a8704a', hs: 'curly', hair: '#2a1d14', shirt: '#e6493f', dress: true, ...o });
const sq = (x, y, c) => rect(x, y, 14, 14, c, 2, 3);
const market = (seed = 1) => day(335) + lawn(190, '#a8d86a', '#7cb54a') + tree(30, 200, .9) + tree(380, 198, .9) + path('M-5 250 h410', 'none', 0) + fg();
const carrot = (x, y, s = 1) => G(x, y, s, path('M-5 -22 L5 -22 L0 0Z', '#f2762e', 2) + path('M0 -22 l-4 -10 M0 -22 l0 -12 M0 -22 l4 -10', 'none', 2.4, 'stroke="#3f8f4f"'));
const corn = (x, y, s = 1) => G(x, y, s, ell(0, -16, 6, 16, '#f6d84a', 2.5) + path('M-3 0 Q-12 -14 -4 -28 M3 0 Q12 -14 4 -28', 'none', 2.5, 'stroke="#3f8f4f"'));
const strawberry = (x, y, s = 1) => G(x, y, s, path('M-8 -12 Q0 -16 8 -12 Q4 2 0 4 Q-4 2 -8 -12Z', '#e6293f', 2.2) + path('M-5 -14 l5 -4 l5 4', 'none', 2, 'stroke="#3f8f4f"'));
const bag = (x, y, s = 1) => G(x, y, s, path('M-16 0 L-12 -34 L12 -34 L16 0Z', '#e8d3a8') + path('M-8 -34 Q0 -50 8 -34', 'none', 3));
const coin = (x, y, s = 1) => G(x, y, s, circ(0, 0, 7, '#ffd84d', 2.2) + path('M-2 -3 q2 -2 4 0 q-3 3 0 5', 'none', 1.5));

export const book = {
  id: 'en-the-farmers-market', title: 'The Farmers’ Market', emoji: '🧺', level: 2, minutes: 6,
  cover: svg(market() + stand(110, 250, 1.3, '#e6493f') + basket(90, 214, 1.2, apple(-8, -20) + apple(8, -22, 1, '#7cc05a')) + nina(260, 285, 1.2, { face: 'happy', arms: 'up' }) + sparkle(320, 140, .8)),
  pages: [
    { text: 'Every Saturday, Nina goes to the farmers’ market with her mom. The market is in the middle of town. It has many stands with red and white roofs. People come to buy fruit, vegetables, bread and flowers. Nina loves the market. “It is like a big party,” says Nina.',
      svg: svg(market(2) + stand(90, 232, 1.0, '#e6493f') + stand(300, 232, 1.0, '#4a90d9') + nina(190, 285, 1.1, { face: 'happy', arms: 'wave' }) + mum(250, 285, 1.0, { face: 'smile' }) + sparkle(200, 120, .8)) },
    { text: 'Today, Mom gives Nina a job. “Nina, you can buy the vegetables,” says Mom. She gives Nina a list and a little money. “I will buy the bread. Then we will meet at the big tree.” Nina feels proud. “I can do it!” she says. She holds the list tight.',
      svg: svg(market(3) + mum(120, 285, 1.1, { face: 'smile', arms: 'point' }) + nina(240, 285, 1.1, { face: 'wow', arms: 'hold', extra: rect(-6, -62, 12, 16, '#fff', 2, 1) }) + coin(190, 180, 1.3) + tree(340, 210, 1.1)) },
    { text: 'The list says: carrots, corn, apples. Nina goes to the first stand. A kind man works there. His name is Mr. Ali. He has carrots, potatoes, onions and tomatoes. “Hello, young lady!” says Mr. Ali. “Can I help you?” “Yes, please,” says Nina. “I would like some carrots.”',
      svg: svg(market(4) + stand(250, 232, 1.4, '#3fb55f') + seller(300, 282, 1.1, { face: 'happy', arms: 'wave' }) + [0, 1, 2, 3].map((i) => carrot(200 + i * 14, 230, 1.2)).join('') + nina(110, 285, 1.2, { face: 'happy', arms: 'point' })) },
    { text: 'Mr. Ali gives Nina a bag of orange carrots. “They are fresh,” he says. “I picked them this morning.” Nina smells the carrots. They smell like the earth. “How much are they?” asks Nina. “Two dollars,” says Mr. Ali. Nina gives him the money. “Thank you!”',
      svg: svg(market(5) + stand(260, 232, 1.4, '#3fb55f') + seller(300, 285, 1.1, { face: 'happy', arms: 'wave' }) + bag(210, 232, 1.5) + carrot(206, 200, 1) + nina(110, 285, 1.2, { face: 'laugh', arms: 'hold', extra: bag(0, -44, 1) }) + coin(180, 190, 1.2)) },
    { text: 'The next stand sells corn. It is sweet, yellow corn. A lady with a big smile sits behind the stand. “Corn, corn, fresh corn!” she calls. Nina wants three ears of corn. The lady puts them in a bag. “Here you are, dear. Have a nice day!” Nina says, “You too!”',
      svg: svg(market(6) + stand(260, 232, 1.4, '#f2c94c') + lady(300, 285, 1.1, { face: 'laugh', arms: 'wave' }) + [0, 1, 2].map((i) => corn(214 + i * 20, 232, 1.2)).join('') + nina(110, 285, 1.2, { face: 'happy', arms: 'hold' })) },
    { text: 'Oh no! There is a problem. Nina looks at her list. She reads: carrots, corn, apples. She looks in her pocket. She has only one dollar. “How many apples can I buy with one dollar?” she thinks. Nina feels worried. She walks to the apple stand slowly.',
      svg: svg(market(7) + stand(250, 232, 1.3, '#e6493f') + basket(220, 205, 1.2, apple(-8, -20) + apple(8, -22)) + nina(110, 285, 1.2, { face: 'worried', arms: 'hold' }) + coin(150, 160, 1.4) + path('M100 130 q4 -10 14 -6', 'none', 3)) },
    { text: '“How much are the apples?” asks Nina. The apple seller is an old woman with white hair. “The red apples are three dollars,” she says. “The green apples are one dollar.” Nina smiles. “I have one dollar. I will take the green apples, please!” “Good idea,” says the woman.',
      svg: svg(market(8) + stand(270, 232, 1.4, '#7cc05a') + adult(310, 285, 1.1, { face: 'smile', hs: 'bun', hair: '#d4d4dc', shirt: '#8e44ad', dress: true, skin: '#f7d2b6', arms: 'wave' }) + [0, 1, 2].map((i) => apple(225 + i * 22, 228, 1.6, '#7cc05a')).join('') + nina(120, 285, 1.2, { face: 'happy', arms: 'point' })) },
    { text: 'On the way to the big tree, Nina sees a little girl. The little girl is crying. She cannot find her mother. “Do not cry,” says Nina. “I will help you.” Nina holds the little girl’s hand. They look and look. Then Nina sees a lady calling, “Sophie! Sophie!”',
      svg: svg(market(9) + tree(60, 215, 1.1) + nina(180, 285, 1.2, { face: 'smile', arms: 'hold' }) + kid(240, 285, .8, { face: 'cry', arms: 'cry', hs: 'bob', hair: '#c9772a', shirt: '#9b59b6' }) + lady(340, 285, 1.1, { face: 'worried', arms: 'wave' })) },
    { text: '“Mommy!” cries the little girl. The mother runs and hugs her. “Thank you so much,” says the mother. “You are very kind.” She gives Nina a big strawberry. “This is for you.” Nina eats the strawberry. It is sweet and juicy. “Thank you!” says Nina.',
      svg: svg(market(10) + lady(150, 285, 1.1, { face: 'happy', arms: 'hug' }) + kid(190, 285, .8, { face: 'laugh', arms: 'hug', hs: 'bob', hair: '#c9772a', shirt: '#9b59b6' }) + nina(290, 285, 1.2, { face: 'laugh', arms: 'hold', extra: strawberry(0, -52, 1.6) }) + heart(170, 110, .8) + sparkle(310, 120, .7)) },
    { text: 'Nina meets Mom at the big tree. “Look, Mom!” says Nina. “I got carrots, corn and apples. And I helped a little girl find her mommy.” Mom smiles. “I am very proud of you, Nina,” she says. They walk home with their full bags. “I love Saturdays,” says Nina.',
      svg: svg(market(11) + tree(70, 215, 1.4) + mum(210, 285, 1.1, { face: 'happy', arms: 'hug' }) + nina(290, 285, 1.2, { face: 'laugh', arms: 'up' }) + bag(150, 282, 1.5) + corn(176, 282, 1.3) + heart(250, 110, 1)) },
  ],
  words: [
    { word: 'market', emoji: '🧺', def: 'A place where people sell and buy food and other things.' },
    { word: 'fresh', emoji: '🥬', def: 'New and good. Not old.' },
    { word: 'vegetable', emoji: '🥕', def: 'A plant we eat. Carrots and corn are vegetables.' },
    { word: 'dollar', emoji: '💵', def: 'Money. We use it to buy things.' },
    { word: 'list', emoji: '📝', def: 'A paper with words. It tells you what to buy.' },
    { word: 'kind', emoji: '💛', def: 'A kind person is nice and helps others.' },
  ],
  quiz: [
    { q: 'When does Nina go to the market?', options: ['On Monday', 'On Saturday', 'On Friday'], answer: 1 },
    { q: 'What is on Nina’s list?', options: ['Carrots, corn, apples', 'Bread, milk, eggs', 'Flowers, cheese, fish'], answer: 0 },
    { q: 'Who sells the carrots?', options: ['Mom', 'Mr. Ali', 'A little girl'], answer: 1 },
    { q: 'Why does Nina buy green apples?', options: ['They cost one dollar', 'She hates red', 'They are bigger'], answer: 0 },
    { q: 'What does Nina do for the little girl?', options: ['She gives her bread', 'She takes her home', 'She helps her find her mom'], answer: 2 },
    { q: 'How does Mom feel about Nina?', options: ['Angry', 'Proud', 'Tired'], answer: 1 },
  ],
};
