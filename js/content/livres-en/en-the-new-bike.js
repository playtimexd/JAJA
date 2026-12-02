// en-the-new-bike — English storybook, level 2 (see docs/LIVRES.md; pictures use ./art/kit.js and ./art/kit2.js)
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, bush, house, fg, heart, sparkle, motion, sweat, cloud, kid, adult, dog } from './art/kit.js';
import { bike, flag, puddle, rock } from './art/kit2.js';

const tom = (x, y, s, o = {}) => kid(x, y, s, { skin: '#a8704a', hs: 'short', hair: '#2a1d14', shirt: '#3fb55f', pants: '#3a3f55', ...o });
const dad = (x, y, s, o = {}) => adult(x, y, s, { skin: '#a8704a', hs: 'short', hair: '#2a1d14', beard: '#2a1d14', shirt: '#4a90d9', pants: '#4a4a55', ...o });
const girl = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f7d2b6', hs: 'ponytail', hair: '#c9772a', shirt: '#ff7aa8', pants: '#3a3f55', ...o });
const street = (seed = 1) => day(335) + lawn(205, '#8ed26c', '#62b04a') + rect(-5, 232, 410, 70, '#b9bcc6', 0) + line(-5, 232, 405, 232, '#3a3f55', 3) + path('M0 266 h40 M80 266 h40 M160 266 h40 M240 266 h40 M320 266 h40', 'none', 4, 'stroke="#fff"') + house(70, 215, .8, '#f4c27a', '#d9534f') + tree(350, 212, 1) + fg();
const helmet = '#f2c94c';
const training = (x, y, s = 1) => G(x, y, s, circ(-52, -8, 7, '#d0d4dc', 2.5) + circ(-18, -8, 7, '#d0d4dc', 2.5));
const knee = (x, y) => path(`M${x - 6} ${y} h12 v8 h-12Z`, '#fff', 2) + path(`M${x} ${y} v8 M${x - 3} ${y + 4} h6`, 'none', 1.5, 'stroke="#e6493f"');

export const book = {
  id: 'en-the-new-bike', title: 'The New Bike', emoji: '🚲', level: 2, minutes: 6,
  cover: svg(street() + bike(200, 270, 1.6, '#e6493f') + sparkle(260, 150, 1) + sparkle(130, 160, .7)),
  pages: [
    { text: 'Tom is seven years old today. It is his birthday! In the morning, Dad says, “Come outside, Tom. I have a surprise for you.” Tom runs to the door. He opens it. There, in front of the house, is a shiny red bike. “A bike!” shouts Tom. “It is for me?”',
      svg: svg(street() + bike(240, 262, 1.5, '#e6493f') + tom(130, 280, 1.2, { face: 'wow', arms: 'up' }) + dad(330, 282, 1.1, { face: 'laugh', arms: 'point' }) + sparkle(240, 140, 1)) },
    { text: '“Yes,” says Dad. “Happy birthday, Tom!” The bike has a red seat and a shiny bell. Ring, ring! Tom rings the bell again and again. It also has two little wheels at the back. These are training wheels. “They help you stay up,” says Dad. “Let’s try it!”',
      svg: svg(street(2) + G(220, 266, 1.6, circ(-34, -22, 22, 'none', 4) + circ(34, -22, 22, 'none', 4) + path('M-34 -22 L-8 -50 L22 -50 L34 -22 M-8 -50 L2 -22 L-34 -22 M2 -22 L22 -50', 'none', 5, 'stroke="#e6493f"') + rect(-20, -62, 20, 6, '#3a3f55', 2, 3) + path('M22 -50 L28 -66 L40 -68', 'none', 4)) + training(220, 266, 1.6) + tom(110, 280, 1.1, { face: 'grin', arms: 'point', hat: helmet }) + dad(340, 282, 1.1, { face: 'smile', arms: 'point' })) },
    { text: 'Tom puts on his helmet. It is yellow. Dad checks the strap. “Always wear a helmet,” says Dad. “It keeps your head safe.” Tom sits on the bike. He puts his feet on the pedals. He holds the handlebars tight. “I am ready,” says Tom. He pushes the pedals. The bike moves!',
      svg: svg(street(3) + bike(200, 262, 1.5, '#e6493f') + tom(200, 190, .55, { face: 'happy', arms: 'hold', hat: helmet, hs: 'bald' }) + dad(330, 282, 1.1, { face: 'smile', arms: 'point' }) + motion(100, 240, 3, 24, 1)) },
    { text: 'For many days, Tom rides with the training wheels. He rides to the park. He rides to the shop. He rides around the block. “This is easy!” says Tom. His friend Mia has a bike too. She does not have training wheels. “Tom, you are a baby!” says Mia. “Training wheels are for babies!”',
      svg: svg(street(4) + bike(120, 262, 1.2, '#e6493f') + training(120, 262, 1.2) + girl(310, 282, 1.1, { face: 'grin', arms: 'hips' }) + bike(330, 270, 1, '#4a90d9') + tom(130, 200, .45, { face: 'sad', hat: helmet, hs: 'bald' })) },
    { text: 'Tom feels bad. His face turns red. “I am not a baby,” he says quietly. That night, Tom talks to Dad. “Dad, I want to ride without training wheels. But I am afraid.” Dad hugs him. “Everybody is afraid at the start,” says Dad. “I can help you.”',
      svg: svg(rect(0, 0, 400, 300, '#2a3470', 0) + rect(0, 210, 400, 90, '#7a5236', 0) + circ(320, 60, 22, '#fff1a8') + house(200, 215, 1.8, '#f4c27a', '#d9534f') + tom(150, 285, 1.1, { face: 'sad', arms: 'hug' }) + dad(250, 285, 1.1, { face: 'smile', arms: 'hug' }) + heart(200, 110, .9)) },
    { text: 'The next day, Dad takes off the training wheels. Click, click! “Now the bike has only two wheels,” says Dad. Tom looks at the bike. It looks very tall. His tummy feels funny. “I will hold the seat,” says Dad. “I will run next to you. Look straight ahead and pedal.”',
      svg: svg(street(6) + bike(210, 262, 1.5, '#e6493f') + dad(120, 282, 1.1, { face: 'smile', arms: 'reach' }) + tom(300, 282, 1.1, { face: 'worried', arms: 'hold', hat: helmet, hs: 'bald' }) + sweat(310, 150, 1)) },
    { text: 'Tom pedals. The bike wobbles left. It wobbles right. “Keep going!” says Dad. “You can do it!” Tom pedals more. The bike goes faster. Dad runs and runs. Then Dad lets go. Tom does not know it! “Look, Tom! You are riding alone!” says Dad.',
      svg: svg(street(7) + bike(250, 262, 1.5, '#e6493f') + tom(250, 190, .55, { face: 'wow', arms: 'hold', hat: helmet, hs: 'bald' }) + dad(130, 282, 1.1, { face: 'laugh', arms: 'cheer', legs: 'run' }) + motion(170, 240, 3, 26, 1) + sparkle(250, 120, .8)) },
    { text: '“Wow, I am riding by myself!” shouts Tom. But then he looks at Dad, and the bike wobbles. Crash! Tom falls on the grass. His knee hurts. A tear comes to his eye. Dad runs to him. “Are you okay?” “It hurts,” says Tom. “Maybe I cannot do it.”',
      svg: svg(street(8) + G(120, 276, 1.4, circ(-34, -22, 22, 'none', 4) + circ(34, -22, 22, 'none', 4) + path('M-34 -22 L-8 -50 L22 -50 L34 -22 M-8 -50 L2 -22 L-34 -22', 'none', 5, 'stroke="#e6493f"'), false, 80) + tom(250, 284, 1.1, { face: 'cry', legs: 'sit', arms: 'hold', hat: helmet, hs: 'bald' }) + dad(330, 282, 1.1, { face: 'worried', arms: 'reach' }) + knee(262, 262)) },
    { text: 'Dad kisses the knee and puts a band-aid on it. “Falling is part of learning,” says Dad. “Every good rider falls a few times. Do you want to try again?” Tom thinks. Then he nods. “Yes. I want to try again.” He stands up. He picks up the bike. He is brave.',
      svg: svg(street(9) + dad(150, 282, 1.1, { face: 'smile', arms: 'hug' }) + tom(230, 282, 1.1, { face: 'smile', arms: 'down', hat: helmet, hs: 'bald' }) + bike(330, 268, 1.1, '#e6493f') + knee(242, 266) + heart(190, 120, .8)) },
    { text: 'Tom tries again. Pedal, pedal, pedal! The bike goes straight. Tom looks ahead. The wind blows in his face. He rides all around the park, and Dad cheers. Mia sees him and claps. “Wow, Tom! You are really good!” “Thank you, Mia!” says Tom. “I did it!” Tom rings his bell. Ring, ring!',
      svg: svg(street(10) + bike(210, 262, 1.5, '#e6493f') + tom(210, 190, .55, { face: 'laugh', arms: 'up', hat: helmet, hs: 'bald' }) + girl(340, 282, 1.1, { face: 'laugh', arms: 'cheer' }) + dad(70, 282, 1.1, { face: 'laugh', arms: 'cheer' }) + motion(120, 240, 3, 26, 1) + sparkle(200, 110, 1)) },
  ],
  words: [
    { word: 'bike', emoji: '🚲', def: 'A thing with two wheels. You sit on it and pedal.' },
    { word: 'helmet', emoji: '⛑️', def: 'A hard hat that keeps your head safe.' },
    { word: 'training wheels', emoji: '🛞', def: 'Two small wheels that help a new rider.' },
    { word: 'pedal', emoji: '🦶', def: 'To push your feet round and round to make a bike go.' },
    { word: 'wobble', emoji: '🥴', def: 'To move from side to side. You are not steady.' },
    { word: 'brave', emoji: '🦁', def: 'You are brave when you try, even when you are afraid.' },
  ],
  quiz: [
    { q: 'What is Tom’s surprise?', options: ['A dog', 'A boat', 'A red bike'], answer: 2 },
    { q: 'What do training wheels do?', options: ['They make the bike fast', 'They help you stay up', 'They ring a bell'], answer: 1 },
    { q: 'Why does Tom feel bad?', options: ['He loses his helmet', 'Mia says training wheels are for babies', 'It is raining'], answer: 1 },
    { q: 'What does Dad do when Tom starts to ride?', options: ['He holds the seat and runs', 'He goes home', 'He sleeps'], answer: 0 },
    { q: 'What happens when Tom looks at Dad?', options: ['He wins a race', 'The bike wobbles and he falls', 'He finds a coin'], answer: 1 },
    { q: 'What does Dad say about falling?', options: ['It is bad', 'It never happens', 'It is part of learning'], answer: 2 },
    { q: 'How does Tom feel at the end?', options: ['Angry', 'Proud and happy', 'Bored'], answer: 1 },
  ],
};
