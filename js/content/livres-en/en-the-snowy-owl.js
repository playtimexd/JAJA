// en-the-snowy-owl — English storybook, level 3 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, ell, circ, rect, path, line, G, winterDay, greyDay, sky, stars, moon, snowGround, snowflakes, pine, bareTree, house, heart, sparkle, cloud, motion, kid, adult } from './art/kit.js';
import { critter, rock, moonBig } from './art/kit2.js';

const owl = (x, y, s, o = {}) => critter(x, y, s, { kind: 'snowyowl', ...o });
const mouse = (x, y, s, o = {}) => critter(x, y, s, { kind: 'mouse', ...o });
const emma = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f7d2b6', hs: 'long', hair: '#c9772a', coat: '#4a90d9', hat: '#f2c94c', pom: '#e6493f', scarf: '#e6493f', mitts: '#e6493f', pants: '#34507e', shoes: '#2f3b55', ...o });
const fieldD = (seed = 1) => winterDay(335) + snowGround(205) + pine(40, 212, .8, '#3f8f63', true) + pine(370, 210, .7, '#3f8f63', true) + snowflakes(14, seed);
const fieldN = (seed = 1) => sky('#1b2455', '#4b4f9a') + stars(24, seed) + moonBig(70, 60, 28) + snowGround(205, true) + pine(350, 212, .9, '#2d6b49', true) + snowflakes(16, seed);
const fieldG = (seed = 1) => greyDay() + snowGround(200) + snowflakes(60, seed) + snowflakes(30, seed + 9);
const tracks = (x, y) => [0, 1, 2, 3, 4].map((i) => ell(x + i * 26, y + (i % 2) * 6, 5, 3, '#9fb6cf', 0)).join('');
const bin = (x, y, s = 1) => G(x, y, s, rect(-20, -6, 40, 6, '#5a6a8a', 0) + rect(-24, -36, 48, 30, '#a9c4de', 2.5, 4));

export const book = {
  id: 'en-the-snowy-owl', title: 'The Snowy Owl', emoji: '🦉', level: 3, minutes: 7,
  cover: svg(fieldN() + owl(210, 252, 1.7, { face: 'happy' }) + emma(90, 285, 1.0, { face: 'wow', arms: 'point' }) + sparkle(300, 110, .8)),
  pages: [
    { text: 'It is January in Quebec. It is very cold outside. The snow is deep and white, and the wind is sharp. Emma is eight years old. She lives with her grandpa near a big, open field. Today is Saturday, and Emma wants to go for a walk. “Grandpa, can I go out?” she asks. “Yes, but dress warmly!”',
      svg: svg(fieldD() + house(300, 208, .9, '#f4c27a', '#d9534f', '#7c4a2d', true) + emma(150, 285, 1.2, { face: 'happy', arms: 'wave' }) + snowflakes(20, 4)) },
    { text: 'Emma puts on her blue coat, her yellow toque and her red scarf. She puts on thick mittens and warm boots. Crunch, crunch, crunch! Her boots make a sound in the snow. The air is so cold that her breath makes little white clouds. “I am a dragon!” says Emma, and she laughs.',
      svg: svg(fieldD(2) + emma(200, 285, 1.3, { face: 'laugh', arms: 'up', legs: 'walk' }) + path('M215 160 q10 -8 22 -2 q8 6 20 -2', 'none', 5, 'stroke="#fff"') + tracks(40, 270)) },
    { text: 'In the middle of the field, Emma stops. What is that? Something big and white sits on a fence post. It looks like a ball of snow, but it has two bright yellow eyes! Emma holds her breath. It is a bird. It is a very big white bird. “A snowy owl!” whispers Emma. “I have seen it in books!”',
      svg: svg(fieldD(3) + G(290, 230, 1.2, rect(-8, -70, 16, 70, '#7a5236')) + owl(290, 170, 1.1, { face: 'happy' }) + emma(120, 285, 1.2, { face: 'wow', arms: 'point' }) + sparkle(220, 130, .8)) },
    { text: 'Emma stands very still. She does not want to scare the owl. The owl looks at her with its big yellow eyes. It turns its head slowly. Owls can turn their heads almost all the way around! The snowy owl does not fly away. It seems calm. Emma smiles. “Hello, beautiful,” she whispers.',
      svg: svg(fieldD(4) + owl(270, 250, 1.5, { face: 'happy' }) + emma(110, 285, 1.2, { face: 'smile', arms: 'down' }) + heart(150, 120, .7)) },
    { text: 'Emma runs home. “Grandpa! Grandpa! There is a snowy owl in the field!” Grandpa puts down his newspaper. “Really? Snowy owls come from the Arctic,” he says. “In winter, some fly south to Quebec. They like open fields because the land looks like their home in the north.”',
      svg: svg(rect(0, 0, 400, 300, '#fbe7c6', 0) + rect(0, 215, 400, 85, '#c98f5c', 0) + line(0, 215, 400, 215, '#3a3f55', 3) + adult(280, 285, 1.1, { face: 'wow', hs: 'bald', hair: '#d4d4dc', beard: '#d4d4dc', glasses: true, shirt: '#3d8f5a', pants: '#6b5a44', arms: 'reach' }) + emma(130, 285, 1.2, { face: 'laugh', arms: 'cheer' }) + rect(60, 60, 90, 70, '#bfe8ff', 3) + line(105, 60, 105, 130, '#3a3f55', 3)) },
    { text: '“What does the owl eat?” asks Emma. “It eats small animals,” says Grandpa. “Mice, mostly. One owl can eat three or four mice in a single day. It hunts in the day and in the night, because in the Arctic the sun does not set in summer.” Emma is amazed. “It is a real hunter!”',
      svg: svg(fieldD(6) + owl(250, 250, 1.4, { face: 'wow' }) + mouse(130, 250, .8, { face: 'scared' }) + snowflakes(10, 3) + ell(130, 252, 0.1, 0.1, '#fff', 0)) },
    { text: 'The next day, Emma goes back to the field with Grandpa. They bring a pair of binoculars. They stay far from the owl, because they must not disturb it. “Never go too close to wild animals,” says Grandpa. “We watch from a distance.” Emma looks through the binoculars. She sees every white feather.',
      svg: svg(fieldD(7) + owl(310, 232, .9, { face: 'happy' }) + emma(120, 285, 1.2, { face: 'wow', arms: 'hold', extra: ell(0, -62, 10, 6, '#3a3f55', 2.5) }) + adult(60, 285, 1.1, { face: 'smile', hs: 'bald', hair: '#d4d4dc', beard: '#d4d4dc', glasses: true, shirt: '#3d8f5a', pants: '#6b5a44' })) },
    { text: 'Suddenly, the owl spreads its wings. They are very wide, wider than Emma’s arms! It flies low over the snow without a sound. Whoosh! The owl dives. It lands on the snow and catches a little mouse. Then it flies back up to the post. “Wow,” says Emma. “It is so quick, and so quiet.”',
      svg: svg(fieldD(8) + path('M80 150 Q150 90 220 130 Q290 90 360 150 Q290 130 220 160 Q150 130 80 150Z', '#f6f6fa', 3.5) + ell(220, 140, 22, 18, '#f6f6fa', 3) + circ(214, 134, 3, '#f2c94c', 2) + emma(100, 285, 1.1, { face: 'wow', arms: 'up' }) + motion(330, 120, 3, 30, -1)) },
    { text: 'Back at home, Emma draws the owl. She uses white, yellow and grey pencils. She writes under the picture, “The snowy owl is a hunter of the north.” Grandpa helps her check the spelling. “This is a very good drawing,” says Grandpa. “Maybe your teacher will like to see it.”',
      svg: svg(rect(0, 0, 400, 300, '#fbe7c6', 0) + rect(0, 215, 400, 85, '#c98f5c', 0) + rect(60, 150, 280, 20, '#a8704a', 3, 3) + rect(110, 90, 140, 62, '#fff', 3, 2) + owl(180, 138, .5, { face: 'happy' }) + emma(310, 150, .7, { face: 'smile', arms: 'hold', legs: 'sit' }) + heart(320, 70, .7)) },
    { text: 'On Monday, Emma shows her drawing at school. “This is a snowy owl,” she tells her class. “It lives in the Arctic, but in winter it comes to Quebec.” Everyone listens. Her teacher asks, “Where did you see it?” “In the field near my house,” says Emma proudly. That evening, the snowy owl is still on its post, looking at the stars.',
      svg: svg(rect(0, 0, 400, 300, '#f6e3c4', 0) + rect(0, 215, 400, 85, '#d6a46d', 0) + rect(50, 40, 300, 100, '#2f6b4f', 4, 3) + owl(200, 120, .55, { face: 'happy' }) + emma(110, 285, 1.1, { face: 'laugh', arms: 'point' }) + kid(250, 285, .9, { face: 'wow', hs: 'short', hair: '#2a1d14', shirt: '#3fb55f' }) + kid(320, 285, .9, { face: 'happy', hs: 'curly', hair: '#2a1d14', skin: '#a8704a', shirt: '#9b59b6' })) },
  ],
  words: [
    { word: 'owl', emoji: '🦉', def: 'A big bird with large eyes. Many owls hunt at night.' },
    { word: 'Arctic', emoji: '🧊', def: 'The very cold, snowy land in the far north.' },
    { word: 'feather', emoji: '🪶', def: 'A light, soft part of a bird’s body. Birds use feathers to fly.' },
    { word: 'hunt', emoji: '🐭', def: 'To look for animals to eat.' },
    { word: 'binoculars', emoji: '🔭', def: 'A tool with two lenses. You use it to see far away.' },
    { word: 'disturb', emoji: '🤫', def: 'To bother or scare an animal that wants to be quiet.' },
  ],
  quiz: [
    { q: 'Where does Emma see the snowy owl?', options: ['On a fence post in a field', 'In a tree in the forest', 'On her roof'], answer: 0 },
    { q: 'Where do snowy owls come from?', options: ['A desert', 'The sea', 'The Arctic'], answer: 2 },
    { q: 'Why do snowy owls like open fields in winter?', options: ['There is a lot of bread', 'The land looks like their home in the north', 'It is warm there'], answer: 1 },
    { q: 'What does a snowy owl eat?', options: ['Mice', 'Apples', 'Fish and chips'], answer: 0 },
    { q: 'Why do Emma and Grandpa stay far from the owl?', options: ['They are afraid of the cold', 'They must not disturb wild animals', 'The owl is sleeping'], answer: 1 },
    { q: 'What does Emma do after seeing the owl?', options: ['She draws it and shares it at school', 'She tries to catch it', 'She forgets about it'], answer: 0 },
  ],
};
