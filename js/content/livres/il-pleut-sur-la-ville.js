// il-pleut-sur-la-ville — storybook, niveau 1 (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, greyDay, day, lawn, rain, house, floorRoom, win, table, mug, heart, sparkle, motion, sweat, cloud, kid, adult, dog, tree, fg, sun } from '../livres-en/art/kit.js';
import { puddle, umbrella } from '../livres-en/art/kit2.js';

const felix = (x, y, s, o = {}) => kid(x, y, s, { skin: '#d9a173', hs: 'spiky', hair: '#2a1d14', shirt: '#e6493f', pants: '#34507e', ...o });
const maman = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'long', hair: '#7a4a2a', shirt: '#3fb5a5', pants: '#3a3f55', ...o });
const papa = (x, y, s, o = {}) => adult(x, y, s, { skin: '#d9a173', hs: 'short', hair: '#2a1d14', shirt: '#4a90d9', pants: '#3a3f55', ...o });
const biscuit = (x, y, s, o = {}) => dog(x, y, s, { c: '#e0a96d', p: '#a86b3c', k: '#4a90d9', ...o });
const pluie = (seed = 1, n = 44) => greyDay() + house(70, 190, .8) + tree(350, 195, 1) + lawn(200, '#7fbf68', '#5fa150', '#b7cdb9', '#9cc491', '#4f9a43').replace(/^/, '') + rain(n, seed);
const rue = (seed = 1) => greyDay() + house(60, 185, .7) + house(340, 185, .7, '#9fd0f0', '#e6493f') + rect(0, 195, 400, 105, '#9aa3b3', 0) + line(0, 195, 400, 195, undefined, 3) + path('M0 262 h60 M120 262 h60 M240 262 h60 M360 262 h40', 'none', 4, 'stroke="#fff" opacity=".6"') + rain(36, seed);
const jaune = { coat: '#f2c94c', shoes: '#f2c94c' };
const escargot = (x, y, s = 1) => G(x, y, s, path('M-24 0 Q-26 -8 -16 -8 L22 -8 Q30 -8 28 0Z', '#c9d98a') + circ(-2, -18, 16, '#a8703f') + path('M-2 -18 m-8 0 a8 8 0 1 1 8 8', 'none', 3) + path('M26 -8 L32 -22 M30 -8 L40 -20', 'none', 3) + circ(32, -23, 2.5, '#3a3f55', 0) + circ(40, -21, 2.5, '#3a3f55', 0));
const arc = (x, y, r) => ['#e6493f', '#f2994a', '#f2c94c', '#6cc06a', '#4a90d9', '#9b59b6'].map((c, i) => path(`M${x - r + i * 9} ${y} A${r - i * 9} ${r - i * 9} 0 0 1 ${x + r - i * 9} ${y}`, 'none', 8, `stroke="${c}"`)).join('');
const splash = (x, y, s = 1) => G(x, y, s, path('M-22 0 q-8 -18 -2 -30 M-8 -2 q-2 -26 2 -36 M8 -2 q4 -24 0 -34 M22 0 q10 -16 4 -26', 'none', 4, 'stroke="#7fb6e6"') + circ(-28, -32, 3, '#7fb6e6', 0) + circ(30, -30, 3, '#7fb6e6', 0));
const dedans = () => floorRoom('#fbe7c6', '#d9a877', 215) + rect(40, 40, 140, 110, '#8fa6bd', 3, 4) + line(110, 40, 110, 150, undefined, 3) + rain(20, 4).replace(/<circle/g, '<circle');
const fen = () => floorRoom('#fbe7c6', '#d9a877', 215) + rect(130, 30, 140, 120, '#6b7a8f', 4, 4) + line(200, 30, 200, 150, undefined, 4) + line(130, 90, 270, 90, undefined, 4) + path('M150 50 q-3 8 0 10 M180 70 q-3 8 0 10 M230 46 q-3 8 0 10 M250 100 q-3 8 0 10 M160 120 q-3 8 0 10', 'none', 3, 'stroke="#cfe6ff"');

export const book = {
  id: 'il-pleut-sur-la-ville', title: 'Il pleut sur la ville!', emoji: '☔', level: 1, minutes: 5,
  cover: svg(rue(3) + felix(190, 290, 1.5, { face: 'laugh', arms: 'up', ...jaune }) + umbrella(255, 200, 1.5, '#e6493f') + puddle(190, 288, 70) + splash(190, 270, 1.2)),
  pages: [
    { text: 'Il pleut! Il pleut! Il pleut! Félix regarde par la fenêtre. Les gouttes tombent sur la vitre. Le ciel est tout gris. Félix dit : « Je veux sortir! » Maman répond : « D’accord. Mais mets ton manteau de pluie. »',
      svg: svg(fen() + felix(110, 292, 1.5, { face: 'wow', arms: 'point' }) + maman(310, 292, 1.3, { face: 'smile', arms: 'wave' }) + sparkle(200, 190, .9)) },
    { text: 'Félix met son manteau jaune. Il met ses bottes jaunes. Il prend son parapluie rouge. Maman met son manteau bleu. Biscuit, le chien, veut sortir aussi. Il dit : « Ouaf! Ouaf! » Tout le monde est prêt.',
      svg: svg(floorRoom('#fbe7c6', '#d9a877', 215) + felix(110, 292, 1.5, { face: 'grin', arms: 'up', ...jaune }) + maman(240, 292, 1.3, { face: 'smile', arms: 'hold', coat: '#4a90d9' }) + biscuit(340, 290, 1.1, { face: 'happy' }) + umbrella(160, 200, 1.1, '#e6493f') + sparkle(320, 150, 1)) },
    { text: 'Dehors, il pleut fort. Plic, plic, ploc! La pluie tombe sur le parapluie. Félix tend la main. Il sent les gouttes. Elles sont froides. Elles sont drôles. Félix rit. Maman rit aussi. C’est une belle promenade.',
      svg: svg(rue(5) + felix(150, 292, 1.5, { face: 'laugh', arms: 'reach', ...jaune }) + umbrella(210, 190, 1.8, '#e6493f') + maman(300, 292, 1.3, { face: 'laugh', arms: 'hold', coat: '#4a90d9' }) + puddle(200, 292, 80)) },
    { text: 'Félix voit une grande flaque. « Maman, regarde! » dit-il. Il saute dans la flaque. Splash! L’eau gicle partout. Félix saute encore. Splash! Splash! Ses bottes sont toutes mouillées. Il est très, très content. Il a un grand sourire.',
      svg: svg(rue(7) + puddle(200, 275, 110) + felix(200, 262, 1.5, { face: 'laugh', arms: 'cheer', legs: 'jump', ...jaune }) + splash(130, 272, 1.2) + splash(275, 272, 1.2) + maman(60, 292, 1.1, { face: 'laugh', arms: 'wave', coat: '#4a90d9' })) },
    { text: 'Biscuit saute dans la flaque aussi. Splash! Il secoue sa fourrure. L’eau vole partout. Maman est toute mouillée! Elle crie : « Oh là là! » Félix rit très fort. Biscuit remue la queue. Il est fier de lui.',
      svg: svg(rue(9) + puddle(230, 280, 90) + biscuit(230, 285, 1.5, { face: 'happy' }) + splash(200, 275, 1) + maman(90, 292, 1.4, { face: 'wow', arms: 'up', coat: '#4a90d9' }) + felix(340, 292, 1.2, { face: 'laugh', arms: 'up', ...jaune }) + sweat(110, 130, 1.1)) },
    { text: 'Félix voit un escargot sur le trottoir. Il est petit. Il est lent. Il aime la pluie. Félix se penche. Il dit : « Bonjour, escargot! » L’escargot sort ses cornes. Félix sourit. Il aime son nouvel ami.',
      svg: svg(rue(11) + escargot(270, 288, 2.2) + felix(110, 292, 1.5, { face: 'smile', arms: 'reach', ...jaune }) + heart(250, 190, .9) + puddle(60, 290, 45)) },
    { text: 'Une vieille dame passe. Elle n’a pas de parapluie. Elle est toute mouillée. Félix lui dit : « Venez sous mon parapluie! » La dame sourit. Elle dit : « Merci, mon grand. Tu es gentil! »',
      svg: svg(rue(13) + adult(110, 292, 1.3, { skin: '#f7d2b6', hs: 'bun', hair: '#d4d4dc', shirt: '#9b59b6', dress: true, glasses: true, face: 'smile', arms: 'hold' }) + felix(230, 292, 1.4, { face: 'happy', arms: 'reach', ...jaune }) + umbrella(180, 175, 2.2, '#e6493f') + heart(170, 70, 1) + sweat(60, 130, .9)) },
    { text: 'Là-haut, les nuages s’ouvrent. Un rayon de soleil apparaît. Il y a un arc-en-ciel! Il est rouge, orange, jaune, vert, bleu et violet. Félix ouvre grand la bouche. « Oh! Qu’il est beau! » Il reste là longtemps.',
      svg: svg(day(330) + cloud(60, 60, 1.3, '#cfd6e0') + lawn(210) + arc(200, 215, 150) + felix(120, 292, 1.5, { face: 'wow', arms: 'up', ...jaune }) + maman(240, 292, 1.3, { face: 'wow', arms: 'point', coat: '#4a90d9' }) + sparkle(330, 120, 1.1)) },
    { text: 'Félix, Maman et Biscuit rentrent à la maison. Ils enlèvent leurs bottes. Ils accrochent leurs manteaux. Félix est tout froid. Papa met une serviette sur ses épaules. « Brr! » dit Félix. Il frissonne un peu.',
      svg: svg(floorRoom('#fbe7c6', '#d9a877', 215) + rect(300, 60, 60, 20, '#a8703f', 3, 3) + path('M310 80 l0 26 M330 80 l0 26 M350 80 l0 26', 'none', 3) + felix(150, 292, 1.5, { face: 'worried', arms: 'hug', ...jaune }) + papa(250, 292, 1.3, { face: 'smile', arms: 'hold' }) + biscuit(60, 290, 1, { face: 'happy' }) + puddle(110, 292, 40)) },
    { text: 'Maman fait du chocolat chaud. Félix le boit avec Biscuit à ses pieds. Il regarde la pluie par la fenêtre. « J’aime la pluie! » dit Félix. Maman répond : « Moi aussi. Surtout avec un chocolat chaud! »',
      svg: svg(fen() + table(250, 215, 130) + mug(235, 213, 1.3, '#e6493f') + mug(275, 213, 1.3, '#4a90d9') + felix(130, 292, 1.4, { face: 'happy', arms: 'hold' }) + biscuit(60, 292, .9, { face: 'sleepy', pose: 'sit' }) + maman(330, 292, 1.2, { face: 'laugh', arms: 'wave' }) + heart(200, 180, 1)) },
  ],
  words: [
    { word: 'la pluie', emoji: '🌧️', def: 'L’eau qui tombe des nuages.' },
    { word: 'une flaque', emoji: '💦', def: 'Un peu d’eau sur le sol, après la pluie.' },
    { word: 'un parapluie', emoji: '☂️', def: 'Il nous protège de la pluie.' },
    { word: 'les bottes', emoji: '🥾', def: 'Des chaussures hautes qui gardent les pieds au sec.' },
    { word: 'un escargot', emoji: '🐌', def: 'Un petit animal lent qui porte sa maison sur son dos.' },
    { word: 'un arc-en-ciel', emoji: '🌈', def: 'Un grand arc de plusieurs couleurs dans le ciel.' },
  ],
  quiz: [
    { q: 'Que fait Félix quand il voit la pluie?', options: ['Il veut sortir', 'Il se cache', 'Il se recouche'], answer: 0 },
    { q: 'De quelle couleur sont les bottes de Félix?', options: ['Rouges', 'Jaunes', 'Vertes'], answer: 1 },
    { q: 'Comment s’appelle le chien?', options: ['Biscuit', 'Bruno', 'Rex'], answer: 0 },
    { q: 'Que fait Félix dans la grande flaque?', options: ['Il dort', 'Il saute', 'Il nage'], answer: 1 },
    { q: 'Pourquoi Félix invite-t-il la vieille dame sous son parapluie?', options: ['Elle est mouillée', 'Elle a faim', 'Elle est perdue'], answer: 0 },
    { q: 'Qu’est-ce qui apparaît dans le ciel à la fin de la pluie?', options: ['Une étoile', 'Un arc-en-ciel', 'Un avion'], answer: 1 },
    { q: 'Que boit Félix à la maison?', options: ['Du lait froid', 'Du jus', 'Du chocolat chaud'], answer: 2 },
  ],
};
