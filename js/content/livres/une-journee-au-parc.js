// une-journee-au-parc — storybook, niveau 1 (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, fg, bush, heart, sparkle, motion, sweat, cloud, kid, adult, tuft } from '../livres-en/art/kit.js';
import { basket, apple, flag, crate } from '../livres-en/art/kit2.js';

const mia = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'pigtails', hair: '#6b4329', shirt: '#9b59b6', pants: '#34507e', ...o });
const noah = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'short', hair: '#6b4329', shirt: '#4a90d9', pants: '#3a3f55', bottom: 'shorts', ...o });
const lou = (x, y, s, o = {}) => kid(x, y, s, { skin: '#a8704a', hs: 'curly', hair: '#2a1d14', shirt: '#f2994a', pants: '#3a3f55', bottom: 'skirt', ...o });
const papa = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'short', hair: '#6b4329', shirt: '#3fb5a5', pants: '#3a3f55', ...o });
const parc = () => day(335) + lawn(195, '#8ed26c', '#62b04a') + tree(30, 200, 1.1) + tree(370, 195, 1) + fg();
const glissade = (x, y, s = 1) => G(x, y, s, line(-40, 0, -40, -90, '#4a90d9', 6) + line(-10, 0, -10, -90, '#4a90d9', 6) + rect(-52, -96, 52, 8, '#e6493f', 3, 2) + path('M-4 -92 L60 -8 L74 -8 L10 -92Z', '#f2c94c', 3) + path('M-48 0 L-30 -90 M-38 0 L-20 -90', 'none', 2.5) + path('M-46 -20 h34 M-44 -45 h30 M-42 -70 h26', 'none', 4, 'stroke="#4a90d9"'));
const balancoire = (x, y, s = 1) => G(x, y, s, path('M-50 0 L-24 -100 L-12 -100 L-34 0 M50 0 L24 -100 L12 -100 L34 0', 'none', 6, 'stroke="#e6493f"') + line(-24, -100, 24, -100, '#e6493f', 7) + line(-16, -100, -16, -22, undefined, 2.5) + line(16, -100, 16, -22, undefined, 2.5) + rect(-24, -24, 16, 6, '#a8703f', 2.5, 2) + rect(8, -24, 16, 6, '#a8703f', 2.5, 2));
const bac = (x, y, s = 1) => G(x, y, s, path('M-80 0 L-70 -24 L70 -24 L80 0Z', '#e8c987', 3) + path('M-80 0 L-70 -24 L70 -24 L80 0', 'none', 8, 'stroke="#a8703f"') + ell(0, -8, 56, 8, '#f2dc9e', 0));
const seau = (x, y, s = 1, c = '#e6493f') => G(x, y, s, path('M-12 -20 L-9 0 L9 0 L12 -20Z', c) + ell(0, -20, 12, 3, '#fff', 2));
const chateau = (x, y, s = 1) => G(x, y, s, path('M-34 0 L-30 -34 L30 -34 L34 0Z', '#e8c987') + rect(-34, -46, 14, 14, '#e8c987', 3) + rect(20, -46, 14, 14, '#e8c987', 3) + rect(-8, -58, 16, 26, '#d9b873', 3) + rect(-4, -14, 8, 14, '#a8703f', 2) + line(0, -58, 0, -78, undefined, 2.5) + path('M0 -78 L16 -72 L0 -66Z', '#e6493f', 2));
const banc = (x, y, s = 1) => G(x, y, s, rect(-50, -30, 100, 8, '#c98f5c', 3, 2) + rect(-50, -46, 100, 8, '#c98f5c', 3, 2) + rect(-44, -22, 6, 22, '#6b5a44', 2) + rect(38, -22, 6, 22, '#6b5a44', 2));
const tourniquet = (x, y, s = 1) => G(x, y, s, ell(0, -10, 50, 14, '#4a90d9') + ell(0, -12, 40, 9, '#f2c94c', 2) + path('M-30 -14 L30 -10 M0 -22 L0 -2', 'none', 3));
const sac = (x, y, s = 1) => G(x, y, s, rect(-16, -34, 32, 34, '#4a90d9', 3, 8) + rect(-10, -22, 20, 12, '#f2c94c', 2, 3));

export const book = {
  id: 'une-journee-au-parc', title: 'Une journée au parc', emoji: '🛝', level: 1, minutes: 5,
  cover: svg(parc() + glissade(300, 235, 1.2) + mia(130, 292, 1.5, { face: 'laugh', arms: 'up' }) + noah(220, 292, 1.2, { face: 'laugh', arms: 'up' }) + heart(170, 100, 1.1) + sparkle(60, 130, 1)),
  pages: [
    { text: 'Aujourd’hui, c’est samedi. Il fait beau. Mia et son frère Noah vont au parc avec Papa. Mia saute de joie. Noah court devant. Papa porte le sac. Dans le sac, il y a une collation. Le parc est tout près.',
      svg: svg(parc() + noah(300, 285, 1.1, { face: 'laugh', legs: 'run', arms: 'up' }) + mia(160, 292, 1.3, { face: 'laugh', legs: 'jump', arms: 'cheer' }) + papa(80, 292, 1.2, { face: 'smile', arms: 'hold' }) + sac(100, 205, .8) + sparkle(220, 110, 1)) },
    { text: 'Au parc, il y a des jeux. Il y a une glissade. Il y a une balançoire. Il y a un bac à sable. Il y a un tourniquet. Mia dit : « Je veux essayer la glissade! » Noah dit : « Moi, je veux la balançoire! »',
      svg: svg(parc() + glissade(90, 215, .9) + balancoire(210, 215, .9) + bac(320, 240, .8) + tourniquet(360, 285, .5) + mia(150, 292, 1.1, { face: 'happy', arms: 'point' }) + noah(260, 292, 1.1, { face: 'happy', arms: 'point' })) },
    { text: 'Mia monte l’escalier de la glissade. Un, deux, trois, quatre marches. Elle est tout en haut. Elle regarde en bas. C’est haut! Elle a un peu peur. Papa dit : « Tu peux le faire, Mia! »',
      svg: svg(parc() + glissade(200, 285, 1.9) + mia(188, 175, .8, { face: 'worried', arms: 'hold' }) + papa(330, 292, 1.2, { face: 'smile', arms: 'wave' }) + sweat(210, 90, 1)) },
    { text: 'Mia respire fort. Elle s’assoit. Elle lève les bras. Et zouuum! Elle glisse très vite. Elle arrive en bas. Elle rit : « Encore, encore! » Elle remonte l’escalier en courant. Papa est fier de Mia.',
      svg: svg(parc() + glissade(120, 285, 1.9) + motion(260, 255, 3, 24, 1) + mia(235, 262, 1.2, { face: 'laugh', arms: 'up', legs: 'sit' }) + papa(340, 292, 1.2, { face: 'laugh', arms: 'wave' }) + sparkle(300, 110, 1.1)) },
    { text: 'Noah est sur la balançoire. Papa le pousse doucement. Noah va en avant. Noah va en arrière. Il monte haut, haut, haut! Ses pieds touchent presque les nuages. Noah crie : « Plus haut, Papa! »',
      svg: svg(parc() + balancoire(200, 285, 2) + noah(200, 195, .9, { face: 'laugh', arms: 'up', legs: 'sit' }) + papa(320, 292, 1.2, { face: 'laugh', arms: 'reach' }) + motion(130, 200, 3, 24, 1)) },
    { text: 'Puis Mia et Noah vont au bac à sable. Ils font un grand château. Mia met du sable dans le seau. Noah met un petit drapeau. Ils font une tour. Ils font un pont. Le château est magnifique.',
      svg: svg(parc() + bac(200, 285, 2) + chateau(200, 262, 1.5) + seau(110, 270, 1.2) + mia(90, 292, .9, { face: 'happy', arms: 'reach' }) + noah(320, 292, .9, { face: 'happy', arms: 'reach' }) + sparkle(200, 100, 1.2)) },
    { text: 'Une petite fille arrive. Elle est seule. Elle regarde le château. Elle dit tout bas : « Il est beau. » Mia lui sourit. Elle dit : « Veux-tu jouer avec nous? » La petite fille répond : « Oui! » Elle s’appelle Lou.',
      svg: svg(parc() + bac(150, 285, 1.6) + chateau(150, 268, 1.2) + mia(90, 292, 1.1, { face: 'smile', arms: 'wave' }) + noah(200, 292, 1.1, { face: 'smile' }) + lou(310, 292, 1.2, { face: 'happy', arms: 'hold' }) + heart(240, 150, 1)) },
    { text: 'Maintenant, ils sont trois. Lou apporte de l’eau. Mia fait un chemin. Noah fait une rivière. Lou fait un petit lac. Plouf! Un gros canard en plastique va dans le lac. Ils rient tous ensemble.',
      svg: svg(parc() + bac(200, 288, 2.2) + ell(200, 275, 50, 10, '#7fb6e6', 2.5) + ell(205, 268, 12, 8, '#f2c94c', 2.5) + mia(80, 292, 1, { face: 'laugh', arms: 'point' }) + noah(320, 292, 1, { face: 'laugh', arms: 'up' }) + lou(200, 230, .8, { face: 'laugh', arms: 'up' }) + sparkle(110, 120, 1)) },
    { text: 'Papa sort la collation du sac. Il y a des pommes, du fromage et des biscuits. Il y a aussi du jus. Les trois amis s’assoient sur un banc. Ils mangent. Ils partagent. Miam, c’est bon!',
      svg: svg(parc() + banc(200, 270, 1.8) + mia(150, 262, .9, { face: 'happy', legs: 'sit', arms: 'hold' }) + lou(205, 262, .9, { face: 'happy', legs: 'sit', arms: 'hold' }) + noah(260, 262, .9, { face: 'laugh', legs: 'sit', arms: 'hold' }) + basket(320, 292, 1.2, apple(-6, -22, 1) + apple(8, -22, 1, '#7cc36a')) + papa(60, 292, 1.2, { face: 'laugh', arms: 'hold' })) },
    { text: 'Le soleil descend. Il est temps de rentrer. Mia dit au revoir à Lou. « À samedi prochain! » dit Lou. Mia prend la main de Papa. Elle est contente. Elle a une nouvelle amie. « J’aime le parc! » dit Mia.',
      svg: svg(day(60).replace('#79c6f1', '#f7b98a').replace('#eaf8ff', '#ffe7c2') + lawn(195, '#8ed26c', '#62b04a') + tree(360, 195, 1) + fg() + lou(80, 292, 1.2, { face: 'happy', arms: 'wave' }) + mia(190, 292, 1.3, { face: 'laugh', arms: 'wave' }) + papa(300, 292, 1.3, { face: 'smile', arms: 'reach' }) + heart(135, 100, 1.2)) },
  ],
  words: [
    { word: 'la glissade', emoji: '🛝', def: 'Un jeu où l’on glisse du haut vers le bas.' },
    { word: 'la balançoire', emoji: '🪢', def: 'Un jeu où l’on va en avant et en arrière.' },
    { word: 'le bac à sable', emoji: '🏖️', def: 'Une grande boîte pleine de sable pour jouer.' },
    { word: 'le château', emoji: '🏰', def: 'Ici, une grande construction en sable.' },
    { word: 'la collation', emoji: '🍎', def: 'Un petit repas que l’on mange entre les repas.' },
    { word: 'partager', emoji: '🤝', def: 'Donner une partie de ce qu’on a aux autres.' },
  ],
  quiz: [
    { q: 'Avec qui Mia et Noah vont-ils au parc?', options: ['Avec Maman', 'Avec Papa', 'Avec Lou'], answer: 1 },
    { q: 'Quel jeu Mia veut-elle essayer en premier?', options: ['La glissade', 'La balançoire', 'Le tourniquet'], answer: 0 },
    { q: 'Pourquoi Mia a-t-elle un peu peur en haut de la glissade?', options: ['Il fait noir', 'C’est très haut', 'Elle a faim'], answer: 1 },
    { q: 'Que fait Noah pendant que Mia glisse?', options: ['Il dort', 'Il se balance', 'Il mange'], answer: 1 },
    { q: 'Que construisent Mia et Noah dans le bac à sable?', options: ['Un château', 'Un bateau', 'Une maison'], answer: 0 },
    { q: 'Comment s’appelle la petite fille?', options: ['Léa', 'Lou', 'Zoé'], answer: 1 },
    { q: 'Qu’est-ce que Mia dit à la fin?', options: ['J’ai froid!', 'Je veux rentrer!', 'J’aime le parc!'], answer: 2 },
  ],
};
