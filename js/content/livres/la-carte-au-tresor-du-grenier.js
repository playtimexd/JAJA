// la-carte-au-tresor-du-grenier — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, bush, house, fg, floorRoom, win, table, heart, sparkle, motion, sweat, cloud, kid, adult, dog } from '../livres-en/art/kit.js';
import { rock, crate, bookP, flag } from '../livres-en/art/kit2.js';

const lea = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'bob', hair: '#6b4329', shirt: '#e6493f', pants: '#34507e', ...o });
const malik = (x, y, s, o = {}) => kid(x, y, s, { skin: '#a8704a', hs: 'curly', hair: '#2a1d14', shirt: '#3fb55f', pants: '#3a3f55', ...o });
const mamie = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bun', hair: '#d4d4dc', glasses: true, shirt: '#8e44ad', dress: true, ...o });
const grenier = () => rect(0, 0, 400, 215, '#c9a070', 0) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => line(i * 55, 0, i * 55, 215, '#a8804e', 2)).join('') + rect(0, 215, 400, 85, '#8a5a3b', 0) + line(0, 215, 400, 215, '#3a3f55', 3) + path('M0 0 L200 -40 L400 0Z', '#a8804e', 0) + rect(150, 40, 100, 80, '#bfe8ff', 3, 2) + line(200, 40, 200, 120, '#3a3f55', 3) + line(150, 80, 250, 80, '#3a3f55', 3);
const jardin = (seed = 1) => day(335) + lawn(185, '#8ed26c', '#62b04a') + house(330, 190, .8, '#f4c27a', '#d9534f') + fg();
const carte = (x, y, s = 1) => G(x, y, s, path('M-34 -22 L34 -26 L38 20 L-30 24Z', '#f1dca8', 3) + path('M-22 -10 q10 -10 20 0 t20 0', 'none', 2, 'stroke="#a8804e"') + path('M-10 8 L2 -2 M2 8 L-10 -2', 'none', 3.5, 'stroke="#e6493f"') + path('M10 -6 q4 8 -2 14', 'none', 1.8, 'stroke="#a8804e" stroke-dasharray="3 2"'));
const coffre = (x, y, s = 1, open = false) => G(x, y, s, shadowE() + rect(-30, -28, 60, 28, '#8a5a3b', 3, 3) + (open ? path('M-30 -28 L-22 -52 L22 -52 L30 -28Z', '#a8704a', 3) + ell(0, -34, 22, 6, '#ffd84d', 0) : path('M-30 -28 Q0 -56 30 -28Z', '#a8704a', 3)) + rect(-5, -28, 10, 10, '#ffd84d', 2.5, 2) + line(-30, -14, 30, -14, '#3a3f55', 2));
const shadowE = () => ell(0, 0, 38, 5, '#2a3a2a', 0, 'opacity=".2"');
const croix = (x, y) => path(`M${x - 8} ${y - 8} L${x + 8} ${y + 8} M${x + 8} ${y - 8} L${x - 8} ${y + 8}`, 'none', 5, 'stroke="#e6493f"');
const pas = (x, y, n) => Array.from({ length: n }, (_, i) => ell(x + i * 26, y + (i % 2) * 8, 6, 3.5, '#a8804e', 0)).join('');
const lampe = (x, y, s = 1) => G(x, y, s, rect(-8, -22, 16, 22, '#555a6a', 2.5, 3) + circ(0, -30, 10, '#ffe9a0', 2.5) + circ(0, -30, 26, '#ffe9a0', 0, 'opacity=".25"'));

export const book = {
  id: 'la-carte-au-tresor-du-grenier', title: 'La carte au trésor du grenier', emoji: '🗺️', level: 2, minutes: 8,
  cover: svg(grenier() + carte(200, 180, 2.2) + lea(100, 285, 1.2, { face: 'wow', arms: 'up' }) + malik(300, 285, 1.2, { face: 'wow', arms: 'up' }) + sparkle(200, 90, 1)),
  pages: [
    { text: 'C’est un après-midi de pluie chez Mamie. Léa et son cousin Malik s’ennuient. Ils ont déjà joué aux cartes, fait un casse-tête et mangé tous les biscuits. « J’ai une idée, dit Malik. Allons explorer le grenier! » Léa hésite : « Il y a peut-être des araignées… » Mais Malik est déjà dans l’escalier, une lampe de poche à la main.',
      svg: svg(floorRoom('#fbe7c6', '#c98f5c', 215) + win(250, 40, 100, 80, rain3()) + lea(130, 285, 1.2, { face: 'worried', arms: 'hold' }) + malik(230, 285, 1.2, { face: 'grin', arms: 'point' }) + lampe(310, 285, 1.2)) },
    { text: 'Le grenier sent la poussière et le vieux bois. Il y a des coffres, des chaises sans pattes, de vieux livres et des poupées de chiffon. Léa avance à pas de loup. Soudain, elle aperçoit un petit coffre rouge au fond, caché sous une couverture. « Malik, viens voir! » Ils soulèvent le couvercle ensemble.',
      svg: svg(grenier() + coffre(200, 260, 1.5) + crate(80, 262, 1.4) + crate(330, 262, 1.2, '#a8704a') + lea(130, 285, 1.1, { face: 'wow', arms: 'point' }) + malik(280, 285, 1.1, { face: 'wow', arms: 'point' }) + sparkle(200, 140, .8)) },
    { text: 'Dans le coffre, ils trouvent une vieille boussole, une clé en laiton et un papier plié en quatre. Malik le déplie avec précaution. Le papier est jauni et un peu déchiré. Dessus, on voit un dessin : une maison, un grand arbre, une rivière, et une croix rouge au bout d’un chemin pointillé. « C’est une carte au trésor! » crie Léa.',
      svg: svg(grenier() + carte(200, 170, 2.6) + lea(90, 285, 1.2, { face: 'wow', arms: 'up' }) + malik(310, 285, 1.2, { face: 'wow', arms: 'up' }) + circ(310, 235, 12, '#d9a35a', 3) + sparkle(200, 80, 1)) },
    { text: 'Les enfants descendent en courant. « Mamie, regarde ce qu’on a trouvé! » Mamie met ses lunettes et sourit. « Ça alors! Cette carte était à mon grand-père. Il disait qu’il avait caché quelque chose dans le jardin, mais personne ne l’a jamais trouvé. » Léa et Malik se regardent, les yeux brillants. « On va le chercher! »',
      svg: svg(floorRoom('#fbe7c6', '#c98f5c', 215) + win(250, 40, 100, 80, rain3()) + mamie(120, 285, 1.1, { face: 'happy', arms: 'think' }) + lea(220, 285, 1.1, { face: 'laugh', arms: 'cheer', extra: '' }) + malik(300, 285, 1.1, { face: 'laugh', arms: 'cheer' }) + carte(190, 180, 1.2)) },
    { text: 'Le lendemain, il fait beau. Les deux enfants sortent dans le jardin avec la carte, la boussole et une pelle. Sur la carte, on lit une première phrase : « Du grand chêne, fais vingt pas vers le soleil du matin. » Malik regarde la boussole. L’est, c’est vers la droite. Léa compte à voix haute : « Un, deux, trois… vingt! »',
      svg: svg(jardin() + tree(60, 205, 1.6) + pas(100, 262, 6) + lea(250, 285, 1.1, { face: 'smile', arms: 'hold', legs: 'walk' }) + malik(320, 285, 1.1, { face: 'happy', arms: 'point' }) + circ(300, 150, 2, '#fff', 0)) },
    { text: 'Au bout des vingt pas, ils trouvent une grosse pierre plate. Dessous, il y a un petit mot sur un bout de bois : « Bravo! Maintenant, trouve l’eau qui chante. » Léa fronce les sourcils. « L’eau qui chante? » Malik réfléchit. « C’est peut-être la fontaine derrière la maison! » Ils partent à toute vitesse, la carte dans les mains.',
      svg: svg(jardin(2) + rock(180, 270, 1.6) + G(180, 262, 1, rect(-14, -8, 28, 12, '#c9a070', 2, 1)) + lea(100, 285, 1.1, { face: 'worried', arms: 'think' }) + malik(300, 285, 1.1, { face: 'wow', arms: 'point' }) + path('M90 130 q4 -10 14 -6', 'none', 3)) },
    { text: 'La fontaine coule doucement. Plic, ploc, plic, ploc! Au fond, sous l’eau, Malik voit briller quelque chose : une petite clé. « C’est la deuxième clé! » dit-il. Il retire sa manche, plonge le bras et la ramasse. Elle ressemble à celle du coffre. Sur la clé, il y a un autre papier : « La porte des histoires attend. »',
      svg: svg(jardin(3) + G(200, 255, 1.4, ellW() + rect(-8, -50, 16, 50, '#a9adb8', 3) + path('M0 -50 q-14 -4 -16 8 M0 -50 q14 -4 16 8', 'none', 3, 'stroke="#86cdf2"')) + malik(110, 285, 1.1, { face: 'wow', arms: 'reach' }) + lea(300, 285, 1.1, { face: 'wow', arms: 'point' })) },
    { text: '« La porte des histoires… réfléchit Léa. Ce doit être la cabane de la bibliothèque! » Mamie avait construit une petite cabane au fond du jardin, remplie de vieux livres. Les enfants y courent. La porte est fermée par un cadenas. La clé de la fontaine entre dedans. Clic! La porte s’ouvre en grinçant. À l’intérieur, il y a un coffre en bois.',
      svg: svg(jardin(4) + G(220, 215, 1.4, rect(-50, -70, 100, 70, '#a8704a', 3) + path('M-60 -66 L0 -110 L60 -66Z', '#7a4a2a', 3) + rect(-14, -40, 28, 40, '#5a3820', 3, 2) + circ(6, -22, 4, '#ffd84d', 1.5)) + lea(110, 285, 1.1, { face: 'wow', arms: 'up' }) + malik(330, 285, 1.1, { face: 'wow', arms: 'up' })) },
    { text: 'Léa et Malik soulèvent le couvercle du coffre. Leur cœur bat à toute vitesse. À l’intérieur, il n’y a ni or ni bijoux, mais plusieurs objets : des photos en noir et blanc, un petit livre de poèmes, des cartes postales et un vieux jouet en bois. « Ce n’est pas de l’argent, dit Malik, un peu déçu. »',
      svg: svg(floorRoom('#c9a070', '#8a5a3b', 215) + coffre(200, 262, 1.8, true) + G(200, 190, 1, rect(-14, -14, 28, 20, '#fff', 2, 1) + rect(18, -10, 22, 16, '#a8d86a', 2, 1)) + lea(100, 285, 1.1, { face: 'smile', arms: 'reach' }) + malik(310, 285, 1.1, { face: 'sad', arms: 'hold' })) },
    { text: 'Mamie arrive derrière eux. Elle prend une photo dans ses mains. Ses yeux brillent. « C’est mon grand-père quand il était petit! Et voici ma mère, et moi, bébé. Vous avez trouvé une chose précieuse. Le véritable trésor, ce sont les souvenirs de notre famille. » Léa et Malik sourient. Ils serrent Mamie dans leurs bras. Ils sont devenus, ce jour-là, les gardiens de la mémoire de la famille.',
      svg: svg(floorRoom('#c9a070', '#8a5a3b', 215) + mamie(200, 285, 1.1, { face: 'laugh', arms: 'hug' }) + lea(120, 285, 1.1, { face: 'laugh', arms: 'hug' }) + malik(290, 285, 1.1, { face: 'laugh', arms: 'hug' }) + heart(200, 100, 1) + sparkle(100, 100, .7) + sparkle(310, 110, .7)) },
  ],
  words: [
    { word: 'le grenier', emoji: '🏚️', def: 'La pièce tout en haut d’une maison, sous le toit.' },
    { word: 'une carte au trésor', emoji: '🗺️', def: 'Un dessin qui montre où un trésor est caché.' },
    { word: 'la boussole', emoji: '🧭', def: 'Un instrument qui montre le nord et aide à s’orienter.' },
    { word: 'un cadenas', emoji: '🔒', def: 'Un objet qu’on ferme avec une clé pour verrouiller.' },
    { word: 'précieux', emoji: '💎', def: 'Qui a beaucoup de valeur, même si ce n’est pas de l’argent.' },
    { word: 'un souvenir', emoji: '📷', def: 'Quelque chose qu’on garde en mémoire d’un moment ou d’une personne.' },
  ],
  quiz: [
    { q: 'Pourquoi Léa et Malik montent-ils au grenier?', options: ['Mamie leur demande de ranger', 'Ils s’ennuient les jours de pluie', 'Ils cherchent leur chat', 'Ils ont perdu un jouet'], answer: 1 },
    { q: 'Qu’est-ce qu’ils trouvent dans le coffre rouge?', options: ['Une boussole, une clé et une carte', 'Des bonbons', 'Un téléphone', 'Un chapeau'], answer: 0 },
    { q: 'À qui la carte appartenait-elle?', options: ['Au père de Malik', 'À un pirate', 'Au grand-père de Mamie'], answer: 2 },
    { q: 'Quelle est la première étape sur la carte?', options: ['Entrer dans la maison', 'Faire vingt pas à partir du grand chêne', 'Monter sur le toit'], answer: 1 },
    { q: 'Où trouvent-ils la deuxième clé?', options: ['Dans la fontaine', 'Sous la pierre', 'Dans un arbre', 'Dans la cuisine'], answer: 0 },
    { q: 'Quel est le véritable trésor du coffre?', options: ['Des pièces d’or', 'Des souvenirs de famille', 'Des bijoux'], answer: 1 },
    { q: 'Comment Malik se sent-il en ouvrant le coffre?', options: ['Un peu déçu', 'Très triste', 'Très fâché'], answer: 0 },
  ],
};
function rain3() { return rect(0, 0, 400, 300, '#9aa9bd', 0) + [0, 1, 2, 3, 4, 5].map((i) => line(10 + i * 16, 8 + (i % 3) * 14, 6 + i * 16, 24 + (i % 3) * 14, '#d0e4f6', 2)).join(''); }
function ellW() { return ell(0, 0, 38, 7, '#86cdf2', 2.5); }
