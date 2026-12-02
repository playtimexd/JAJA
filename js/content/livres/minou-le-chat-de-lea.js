// minou-le-chat-de-lea — storybook, niveau 1 (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, floorRoom, win, day, heart, sparkle, motion, sweat, kid, adult, cat, zzz } from '../livres-en/art/kit.js';
import { bubbleSpeech } from '../livres-en/art/kit2.js';

const lea = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'ponytail', hair: '#7a4a2a', shirt: '#ff7aa8', pants: '#34507e', ...o });
const maman = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'long', hair: '#7a4a2a', shirt: '#3fb5a5', pants: '#3a3f55', ...o });
const papa = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'short', hair: '#3a2a1a', shirt: '#4a90d9', pants: '#3a3f55', ...o });
const minou = (x, y, s, o = {}) => cat(x, y, s, { c: '#a9afbd', st: '#6e7688', ...o });
const chambre = () => floorRoom('#fbe7c6', '#d9a877', 215) + win(250, 40, 100, 80, day(300));
const salon = () => floorRoom('#f3dcc0', '#c99a68', 215) + win(40, 40, 90, 70, day(300)) + rect(260, 40, 100, 70, '#fff', 3, 3) + rect(268, 48, 84, 54, '#9fdcff', 0);
const divan = (x, y, s = 1, c = '#4a90d9') => G(x, y, s, rect(-70, -52, 140, 52, c, 3, 8) + rect(-84, -40, 24, 40, c, 3, 6) + rect(60, -40, 24, 40, c, 3, 6) + rect(-58, -28, 116, 28, '#6aa8e8', 3, 6));
const lit = (x, y, s = 1) => G(x, y, s, rect(-80, -40, 160, 40, '#e8667a', 3, 6) + rect(-80, -52, 40, 26, '#fff', 3, 10) + rect(-84, -52, 6, 62, '#a8703f', 2) + rect(80, -30, 6, 40, '#a8703f', 2));
const boite = (x, y, s = 1) => G(x, y, s, path('M-30 -26 L30 -26 L26 0 L-26 0Z', '#c98f5c') + path('M-30 -26 L-38 -38 L-14 -34Z M30 -26 L38 -38 L14 -34Z', '#b9783e', 2.5));
const bol = (x, y, s = 1, c = '#e6493f') => G(x, y, s, path('M-18 -14 L-14 0 L14 0 L18 -14Z', c) + ell(0, -14, 18, 4, '#f0e0c0', 2));
const balle = (x, y, r = 10) => circ(x, y, r, '#e6493f') + path(`M${x - r} ${y} Q${x} ${y + r * .4} ${x + r} ${y}`, 'none', 2, 'stroke="#fff"');
const curl = (x, y, s = 1, face = 'sleepy') => G(x, y, s, ell(0, -14, 34, 16, '#a9afbd') + path('M-20 -22 q8 -4 10 4 M-4 -26 q8 -4 10 4 M12 -22 q8 -4 10 4', 'none', 3, 'stroke="#6e7688"') + path('M30 -16 q10 6 -2 14', 'none', 8) + path('M30 -16 q10 6 -2 14', 'none', 4, 'stroke="#a9afbd"') + path('M-28 -18 L-30 -40 L-16 -28Z M-4 -26 L-2 -44 L10 -30Z', '#a9afbd') + ell(-14, -18, 17, 14, '#a9afbd') + path('M-22 -20 q4 3 8 0 M-10 -20 q4 3 8 0', 'none', 2.2));
const armoire = () => rect(30, 30, 160, 185, '#8a5a34', 3, 3) + rect(38, 38, 70, 170, '#a8703f', 2.5, 2) + rect(112, 38, 70, 170, '#a8703f', 2.5, 2) + circ(100, 124, 4, '#ffd23f', 0) + circ(120, 124, 4, '#ffd23f', 0);
const armoireOuverte = () => rect(30, 30, 160, 185, '#5a3a22', 3, 3) + rect(40, 40, 140, 168, '#3a2616', 2) + rect(40, 150, 140, 58, '#e8667a', 0) + path('M30 30 L2 50 L2 220 L30 215Z', '#a8703f', 2.5);
const clochette = (x, y, s = 1) => G(x, y, s, circ(0, 0, 8, '#ffd23f', 2.5) + line(-8, 0, 8, 0, undefined, 1.5) + circ(0, 3, 1.5, '#3a3f55', 0));
const nuit = () => floorRoom('#2b3a7a', '#4a4a8a', 215) + rect(250, 40, 100, 80, '#0f1438', 4, 3) + circ(300, 78, 18, '#fff1a8', 0);

export const book = {
  id: 'minou-le-chat-de-lea', title: 'Minou, le chat de Léa', emoji: '🐱', level: 1, minutes: 5,
  cover: svg(salon() + lea(150, 292, 1.5, { face: 'happy', arms: 'hold' }) + minou(215, 288, 1.7, { face: 'happy' }) + heart(190, 90, 1.2) + sparkle(320, 160, 1)),
  pages: [
    { text: 'Voici Léa. Léa a sept ans. Elle a un nouveau chat. Il est petit. Il est gris. Il a de grands yeux verts. Léa le trouve très beau. Elle dit : « Je t’appelle Minou! » Le petit chat fait : « Miaou! »',
      svg: svg(salon() + lea(130, 292, 1.5, { face: 'laugh', arms: 'up' }) + minou(260, 288, 1.7, { face: 'happy' }) + heart(200, 100, 1.2)) },
    { text: 'Minou aime dormir. Il dort sur le divan. Il dort sur le lit de Léa. Il dort dans une boîte en carton. Léa dit : « Minou, tu dors tout le temps! » Minou ouvre un œil. Puis il se rendort. Léa rit.',
      svg: svg(salon() + divan(120, 235, 1.2) + curl(120, 190, 1.1) + boite(300, 262, 1.4) + zzz(150, 130, 1) + lea(250, 292, 1.2, { face: 'laugh', arms: 'hold' })) },
    { text: 'Minou aime manger. Le matin, il mange des croquettes. Le soir, il mange du poisson. Il lèche son bol. Il dit : « Miaou! » Léa lui donne de l’eau fraîche. Minou boit, boit, boit. Il est content.',
      svg: svg(salon() + bol(240, 288, 1.8, '#e6493f') + bol(310, 288, 1.4, '#4a90d9') + minou(150, 292, 1.9, { face: 'happy' }) + lea(60, 292, 1.1, { face: 'smile', arms: 'hold' }) + heart(180, 120, 1)) },
    { text: 'Minou aime jouer. Léa lance une balle rouge. Minou court après la balle. Il saute! Il glisse! Il tombe sur le tapis. Léa rit très fort. Minou se relève. Il est un peu fâché. Mais il veut jouer encore.',
      svg: svg(salon() + ell(200, 270, 130, 22, '#e8667a', 3) + balle(280, 215, 12) + motion(250, 220, 3, 24, 1) + minou(170, 285, 1.6, { face: 'wow' }) + lea(330, 292, 1.2, { face: 'laugh', arms: 'up' }) + sparkle(100, 150, 1)) },
    { text: 'Un matin, Minou n’est pas là. Léa le cherche sous le lit. Elle le cherche dans le panier. Elle le cherche derrière la porte. Pas de Minou! Léa a un peu peur. Son cœur bat fort. « Minou, où es-tu? » dit-elle.',
      svg: svg(chambre() + lit(110, 260, 1.5) + ell(110, 275, 70, 8, '#000', 0, 'opacity=".25"') + lea(290, 292, 1.5, { face: 'worried', arms: 'hold' }) + sweat(310, 130, 1.2) + path('M200 120 q10 -24 26 -8 q12 16 -10 22 M214 150 l0 4', 'none', 5, 'stroke="#e6493f"')) },
    { text: 'Léa va voir Papa. « As-tu vu Minou? » Papa dit non. Léa va voir Maman. « As-tu vu Minou? » Maman dit non. Ils cherchent tous ensemble. Papa regarde dans la cuisine. Maman regarde dans le salon. Léa monte à sa chambre.',
      svg: svg(salon() + papa(90, 292, 1.2, { face: 'worried', arms: 'hips' }) + maman(190, 292, 1.2, { face: 'worried', arms: 'hold' }) + lea(300, 292, 1.3, { face: 'sad', arms: 'hold' }) + sweat(300, 130, 1)) },
    { text: 'Soudain, Léa entend un petit bruit. Miaou! Le bruit vient de l’armoire. Léa ouvre la porte doucement. Minou est là! Il est couché sur un gros chandail rose. Il se frotte les yeux. Il vient de se réveiller.',
      svg: svg(chambre() + armoireOuverte().replace(/^/, '') + curl(110, 208, 1.3, 'happy') + lea(290, 292, 1.5, { face: 'wow', arms: 'reach' }) + sparkle(200, 100, 1.3)) },
    { text: 'Léa prend Minou dans ses bras. Il est tout chaud. Il ronronne : « Rrrr, rrrr ». Léa est si contente! Elle dit : « Ne te cache plus, Minou! » Maman rit. Papa rit aussi. Tout le monde est soulagé.',
      svg: svg(salon() + lea(200, 292, 1.6, { face: 'happy', arms: 'hug' }) + minou(200, 232, 0.8, { face: 'sleepy' }) + maman(80, 292, 1.1, { face: 'laugh', arms: 'wave' }) + papa(325, 292, 1.1, { face: 'laugh', arms: 'wave' }) + heart(200, 80, 1.5) + heart(150, 100, .9)) },
    { text: 'Le soir, Léa met une clochette au cou de Minou. Ding, ding! Maintenant, on entend Minou partout. Il court, ding, ding. Il saute, ding, ding. Léa sourit. Plus de peur! Elle sait toujours où est son chat.',
      svg: svg(salon() + minou(210, 290, 1.8, { face: 'happy' }) + clochette(214, 244, 1.5) + lea(110, 292, 1.4, { face: 'laugh', arms: 'point' }) + sparkle(280, 150, 1.2) + sparkle(150, 120, 1)) },
    { text: 'Il est l’heure de dormir. Léa se couche. Minou saute sur son lit. Il fait trois tours. Il se couche en boule. « Bonne nuit, Minou », dit Léa. « Rrrr », répond Minou. Léa ferme les yeux. Les deux amis dorment.',
      svg: svg(nuit() + lit(180, 265, 1.6) + lea(150, 232, 0.8, { face: 'sleepy', arms: 'down' }) + curl(215, 222, 0.9) + zzz(240, 140, 1.1) + sparkle(60, 60, .8)) },
  ],
  words: [
    { word: 'un chat', emoji: '🐱', def: 'Un animal à fourrure qui fait miaou.' },
    { word: 'les croquettes', emoji: '🍖', def: 'La nourriture sèche des chats et des chiens.' },
    { word: 'ronronner', emoji: '😸', def: 'Faire un bruit doux quand on est content.' },
    { word: 'se cacher', emoji: '🙈', def: 'Aller dans un endroit où personne ne nous voit.' },
    { word: 'une clochette', emoji: '🔔', def: 'Une petite cloche qui fait ding, ding.' },
    { word: 'une armoire', emoji: '🚪', def: 'Un grand meuble où l’on range les vêtements.' },
  ],
  quiz: [
    { q: 'Comment s’appelle le chat de Léa?', options: ['Minou', 'Pitou', 'Mistigri'], answer: 0 },
    { q: 'De quelle couleur est Minou?', options: ['Noir', 'Gris', 'Orange'], answer: 1 },
    { q: 'Que fait Minou avec la balle rouge?', options: ['Il dort dessus', 'Il court après', 'Il la mange'], answer: 1 },
    { q: 'Que fait Léa quand Minou n’est pas là?', options: ['Elle le cherche partout', 'Elle va jouer dehors', 'Elle se rendort'], answer: 0 },
    { q: 'Où est Minou?', options: ['Dans la cuisine', 'Dans l’armoire', 'Sous le divan'], answer: 1 },
    { q: 'Pourquoi Léa met-elle une clochette à Minou?', options: ['Pour l’entendre partout', 'Parce que c’est la fête', 'Pour le faire dormir'], answer: 0 },
  ],
};
