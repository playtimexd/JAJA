// en-fox-and-the-full-moon — English storybook, level 2 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, ell, circ, rect, path, line, G, night, sky, stars, moon, pine, bush, tuft, tufts, heart, sparkle, cloud, snowGround, snowflakes, zzz } from './art/kit.js';
import { critter, moonBig, water, rock, reeds, lily } from './art/kit2.js';

const fox = (x, y, s, o = {}) => critter(x, y, s, { kind: 'fox', ...o });
const rab = (x, y, s, o = {}) => critter(x, y, s, { kind: 'rabbit', ...o });
const owl = (x, y, s, o = {}) => critter(x, y, s, { kind: 'owl', ...o });
const woods = (seed = 3) => sky('#1b2455', '#4b4f9a') + stars(24, seed) + moonBig(310, 66, 30) + path('M-5 200 Q80 170 160 195 Q250 160 330 190 Q380 180 405 195 L405 300 L-5 300Z', '#2d4a5f', 0) + pine(40, 215, 1.1, '#2d6b49') + pine(360, 212, 1, '#2d6b49') + pine(90, 205, .8, '#2a5f44') + rect(-5, 225, 410, 80, '#34586a', 0) + line(-5, 225, 405, 225, '#3a3f55', 3) + tufts(236, 295, 8, 4, '#3d7a55');
const pondN = () => sky('#1b2455', '#4b4f9a') + stars(24, 5) + moonBig(310, 66, 30) + path('M-5 160 Q80 140 160 158 Q250 135 330 155 L405 150 L405 300 L-5 300Z', '#2d4a5f', 0) + pine(30, 170, .9, '#2d6b49') + pine(370, 168, .8, '#2d6b49') + water(185, '#35508a', '#1d3366') + reeds(50, 190, 1) + reeds(350, 190, 1);
const glow = (x, y, r) => circ(x, y, r, '#fff6c8', 0, 'opacity=".18"');

export const book = {
  id: 'en-fox-and-the-full-moon', title: 'Fox and the Full Moon', emoji: '🦊', level: 2, minutes: 6,
  cover: svg(woods() + fox(160, 292, 1.5, { face: 'wow' }) + sparkle(230, 120, .8) + sparkle(90, 130, .6)),
  pages: [
    { text: 'It is night in the forest. The stars are out. The wind is soft. A little fox called Finn cannot sleep. He is wide awake. “Why can’t I sleep?” says Finn. He looks up at the sky. There is something big and round and bright up there.',
      svg: svg(woods() + fox(150, 290, 1.4, { face: 'wow' }) + zzz(120, 170, .8) + path('M100 140 q4 -10 14 -6', 'none', 3)) },
    { text: '“What is that?” asks Finn. “It is a round yellow cheese!” Finn loves cheese. His tummy goes grumble, grumble. “I want to eat it,” says Finn. “It is high up in the sky, but I can try. I will climb the hill. Then I can reach the cheese!”',
      svg: svg(woods() + fox(120, 290, 1.4, { face: 'happy', arms: 'up' }) + glow(310, 66, 60) + sparkle(300, 150, .8)) },
    { text: 'Finn runs up the hill. Up, up, up! The hill is steep. Finn is out of breath. At the top, he looks at the moon. It is still very far away. “Oh,” says Finn. “It is still too high. I need something taller than a hill.”',
      svg: svg(sky('#1b2455', '#4b4f9a') + stars(24, 7) + moonBig(310, 66, 30) + path('M-5 300 L-5 240 Q150 160 250 190 Q330 215 405 200 L405 300Z', '#2d4a5f', 3) + fox(240, 190, 1.2, { face: 'worried', arms: 'up' }) + pine(60, 235, 1, '#2d6b49')) },
    { text: 'Finn meets an owl in a tree. “Hoo, hoo! Why are you up so late?” asks the owl. “I want the cheese in the sky,” says Finn. The owl laughs. “That is not cheese, Finn! That is the moon. Nobody can eat the moon.” Finn is surprised. “The moon?”',
      svg: svg(woods() + G(300, 230, 1.5, rect(-8, -120, 16, 120, '#7a5236') + path('M-30 -90 L30 -90 L0 -140Z', '#2d6b49')) + owl(300, 140, .8, { face: 'happy' }) + fox(120, 290, 1.3, { face: 'wow' }) + glow(310, 66, 60)) },
    { text: '“The moon is very, very far away,” says the owl. “It is farther than the tallest tree. It is farther than the clouds. But you can see it in the water. Go to the pond. Look down.” Finn is curious. “Thank you, owl. I will go and see.”',
      svg: svg(woods() + owl(300, 160, .9, { face: 'happy', arms: 'wave' }) + G(300, 240, 1.5, rect(-8, -80, 16, 80, '#7a5236')) + fox(120, 290, 1.3, { face: 'happy' }) + motion2(170, 280)) },
    { text: 'Finn walks to the pond. It is quiet there. The frogs are asleep. The water is very still, like a mirror. Finn looks down. There it is! A round, bright moon in the pond. “Look! The moon is in the water!” says Finn. “Now I can get it!”',
      svg: svg(pondN() + circ(260, 235, 26, '#fff1a8', 3, 'opacity=".85"') + glow(260, 235, 50) + fox(120, 190, 1.2, { face: 'wow' }) + lily(90, 255, 1)) },
    { text: 'Finn leans over the pond. He puts his paw in the water. Splash! The moon wiggles. It breaks into little pieces. “Oh no! I broke the moon!” cries Finn. He feels terrible. But then the water gets still again. The moon comes back, round and whole.',
      svg: svg(pondN() + [0, 1, 2, 3, 4].map((i) => ell(240 + i * 12 - 24, 230 + (i % 2) * 8, 8, 4, '#fff1a8', 0)).join('') + fox(150, 195, 1.3, { face: 'scared', arms: 'wave' }) + path('M180 215 q10 -6 20 0 t20 0', 'none', 2.5, 'stroke="#fff"')) },
    { text: 'A little rabbit hops to the pond. “Hello, Finn,” says Rabbit. “What are you doing?” “I am trying to catch the moon,” says Finn. Rabbit smiles. “The moon is a friend,” she says. “It lives up there, but it visits every pond. It gives light to everyone.”',
      svg: svg(pondN() + circ(260, 235, 26, '#fff1a8', 3, 'opacity=".85"') + fox(110, 200, 1.1, { face: 'wow' }) + rab(190, 200, 1.0, { face: 'happy' }) + reeds(360, 190, 1.1)) },
    { text: 'Finn thinks about it. “The moon is not cheese,” says Finn. “The moon is a light. I do not need to eat it. I only need to look at it.” Rabbit nods. “Yes! Sit with me.” So Finn and Rabbit sit by the pond. They look at the moon together.',
      svg: svg(pondN() + circ(260, 235, 26, '#fff1a8', 3, 'opacity=".85"') + fox(170, 210, 1.1, { face: 'happy' }) + rab(235, 212, 1.0, { face: 'happy', flip: true }) + sparkle(300, 120, .7)) },
    { text: 'Finn feels sleepy at last. His eyes get heavy. He yawns a big yawn. “Goodnight, Rabbit,” says Finn. “Goodnight, Finn,” says Rabbit. Finn goes home to his den. He curls up in his warm bed. Through the window, the moon smiles at him. “Goodnight, moon,” says Finn.',
      svg: svg(sky('#1b2455', '#4b4f9a') + stars(26, 9) + moonBig(320, 60, 34) + path('M-5 210 Q100 180 200 205 Q300 180 405 205 L405 300 L-5 300Z', '#2d4a5f', 3) + G(130, 262, 1.8, path('M-60 0 Q-60 -70 0 -70 Q60 -70 60 0Z', '#6a4a30') + ell(0, 0, 40, 28, '#1a1a2a', 0)) + fox(130, 262, .8, { face: 'sleepy' }) + zzz(185, 190, 1)) },
  ],
  words: [
    { word: 'moon', emoji: '🌕', def: 'The big, bright round light in the night sky.' },
    { word: 'fox', emoji: '🦊', def: 'A wild animal with red fur and a long tail.' },
    { word: 'owl', emoji: '🦉', def: 'A bird that is awake at night.' },
    { word: 'pond', emoji: '💧', def: 'A small lake.' },
    { word: 'curious', emoji: '🤔', def: 'You want to know more about something.' },
    { word: 'den', emoji: '🏠', def: 'The home of a wild animal.' },
  ],
  quiz: [
    { q: 'Why is Finn awake?', options: ['He is hungry for dinner', 'He cannot sleep', 'He is playing a game'], answer: 1 },
    { q: 'What does Finn think the moon is?', options: ['A round yellow cheese', 'A ball', 'A star'], answer: 0 },
    { q: 'Who tells Finn the truth about the moon?', options: ['The rabbit', 'The owl', 'The frog'], answer: 1 },
    { q: 'Where does Finn see the moon?', options: ['In a cave', 'On a hill', 'In the pond'], answer: 2 },
    { q: 'What happens when Finn puts his paw in the water?', options: ['The moon goes away', 'The moon breaks into pieces', 'A frog jumps out'], answer: 1 },
    { q: 'What does Finn learn?', options: ['Cheese comes from the sky', 'The moon is a light he can enjoy', 'Rabbits are fast'], answer: 1 },
  ],
};
function motion2(x, y) { return path(`M${x} ${y} q10 -6 20 0`, 'none', 3, 'stroke="#fff" opacity=".5"'); }
