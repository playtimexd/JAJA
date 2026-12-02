// la-patinoire-du-quartier — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, winterDay, greyDay, snowGround, snowflakes, pine, bareTree, house, heart, sparkle, motion, sweat, kid, adult, dog } from '../livres-en/art/kit.js';
import { flag } from '../livres-en/art/kit2.js';

const jules = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'short', hair: '#6b4329', coat: '#3fb55f', hat: '#e6493f', pom: '#fff', scarf: '#fff', mitts: '#e6493f', pants: '#34507e', shoes: '#2f3b55', ...o });
const amina = (x, y, s, o = {}) => kid(x, y, s, { skin: '#a8704a', hs: 'pigtails', hair: '#2a1d14', coat: '#f2c94c', hat: '#9b59b6', pom: '#fff', scarf: '#9b59b6', mitts: '#9b59b6', pants: '#3a3f55', shoes: '#2f3b55', ...o });
const marc = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'short', hair: '#4a3220', beard: '#4a3220', coat: '#4a90d9', hat: '#4a4a55', pants: '#4a4a55', ...o });
const quartier = (seed = 1) => winterDay(335) + snowGround(190) + house(60, 195, .8, '#f4c27a', '#d9534f', '#7c4a2d', true) + house(350, 195, .8, '#9fd3a0', '#4a78b8', '#7c4a2d', true) + pine(220, 190, .9, '#3f8f63', true) + snowflakes(10, seed);
const glace = (cx = 200, cy = 250, rx = 190, ry = 40) => ell(cx, cy, rx, ry, '#cdeaff', 3) + path(`M${cx - rx + 40} ${cy + 4} q60 -10 100 0 M${cx + 30} ${cy - 10} q50 -8 90 0`, 'none', 2, 'stroke="#fff"');
const bande = (y = 232) => rect(-5, y, 410, 8, '#c98f5c', 3, 2) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => line(i * 50, y, i * 50, y + 8, '#7a5236', 3)).join('');
const patins = (x, y, s = 1) => G(x, y, s, path('M-8 -20 L8 -20 L8 -4 L18 -2 L18 4 L-8 4Z', '#fff') + line(-10, 8, 20, 8, '#a9adb8', 3));
const pelle = (x, y, s = 1, rot = 0) => G(x, y, s, line(0, -70, 0, 0, '#a8704a', 5) + path('M-16 0 L16 0 L14 24 Q0 28 -14 24Z', '#e6493f'), false, rot);
const but = (x, y, s = 1) => G(x, y, s, rect(-26, -40, 52, 40, 'none', 4, 2) + path('M-26 -40 L26 0 M26 -40 L-26 0 M-26 -20 H26 M0 -40 V0', 'none', 1, 'stroke="#fff" opacity=".6"'));
const rondelle = (x, y) => ell(x, y, 7, 3.5, '#2f3b55', 2);
const batonH = (x, y, s = 1, rot = 0) => G(x, y, s, line(0, 0, 8, -56, '#c98f5c', 5) + path('M-14 6 L0 0', 'none', 5, 'stroke="#c98f5c"'), false, rot);

export const book = {
  id: 'la-patinoire-du-quartier', title: 'La patinoire du quartier', emoji: '⛸️', level: 2, minutes: 8,
  cover: svg(quartier() + glace(200, 262, 190, 34) + jules(140, 262, 1.1, { face: 'laugh', arms: 'cheer', legs: 'run' }) + amina(250, 266, 1.1, { face: 'laugh', arms: 'cheer', legs: 'run' }) + but(340, 250, 1) + sparkle(200, 120, .9)),
  pages: [
    { text: 'Il a neigé toute la nuit. Quand Jules se réveille, tout est blanc. Il court à la fenêtre et il voit le parc au bout de la rue, recouvert d’une épaisse couche de neige. « Ah non! dit-il. Il n’y aura pas de patinoire cette année. » Chaque hiver, les gens du quartier patinent au parc. Mais cette année, personne n’a eu le temps de la préparer.',
      svg: svg(quartier() + jules(200, 285, 1.3, { face: 'sad', arms: 'down' }) + snowflakes(30, 3)) },
    { text: 'Jules met ses bottes et marche jusqu’au parc. Là-bas, il croise Amina, sa voisine. Elle porte une pelle. « Salut, Jules! Tu viens m’aider? » dit-elle. Jules la regarde, surpris. « T’aider à quoi? » « À faire la patinoire, pardi! Si on ne la fait pas, personne ne la fera. »',
      svg: svg(quartier(2) + amina(250, 285, 1.2, { face: 'happy', arms: 'hold', extra: '' }) + pelle(300, 285, 1.1, 10) + jules(130, 285, 1.2, { face: 'wow', arms: 'point' })) },
    { text: 'Les deux amis se mettent au travail. Ils poussent la neige avec leurs pelles. Une pelletée, deux pelletées, dix pelletées! Après une heure, leurs joues sont rouges et leurs bras sont fatigués. Mais ils ont déjà dégagé un petit carré. « C’est long, soupire Jules. On ne finira jamais. » « Oui, on va finir, dit Amina. Mais pas tout seuls. »',
      svg: svg(quartier(3) + rect(100, 235, 200, 50, '#e6f2fb', 0) + pelle(130, 270, 1.1, 14) + jules(170, 285, 1.1, { face: 'worried', arms: 'hold', legs: 'walk' }) + amina(260, 285, 1.1, { face: 'smile', arms: 'hold' }) + sweat(190, 180, 1)) },
    { text: 'Amina a une idée. Elle écrit un message sur une feuille : « Patinoire à construire! Apportez une pelle! Chocolat chaud à midi. » Jules et elle collent des affiches sur les poteaux et dans les boîtes aux lettres du quartier. Ensuite, ils retournent au parc et attendent. Est-ce que quelqu’un viendra?',
      svg: svg(quartier(4) + G(200, 220, 1, rect(-30, -70, 60, 70, '#fff', 3, 2) + path('M-20 -54 h40 M-20 -40 h36 M-20 -26 h30', 'none', 2.5)) + line(200, 220, 200, 290, '#7a5236', 6) + amina(110, 285, 1.1, { face: 'happy', arms: 'point' }) + jules(300, 285, 1.1, { face: 'happy', arms: 'point' })) },
    { text: 'Vers dix heures, quelqu’un arrive avec une pelle. C’est M. Marc, le voisin d’en face. Puis la petite famille Tremblay, avec un traîneau rempli d’outils. Ensuite, deux ados, un grand-papa et une mamie avec sa chienne. En quelques minutes, plus de vingt personnes sont dans le parc. Jules n’en croit pas ses yeux. « Ça marche! » chuchote-t-il.',
      svg: svg(quartier(5) + marc(130, 285, 1.1, { face: 'smile', arms: 'hold' }) + pelle(165, 285, 1, 8) + kid(220, 285, .9, { face: 'happy', hs: 'bob', hair: '#c9772a', coat: '#e6493f' }) + kid(280, 285, .8, { face: 'laugh', hs: 'spiky', hair: '#2a1d14', coat: '#4a90d9' }) + jules(60, 285, 1.1, { face: 'wow', arms: 'cheer' }) + amina(350, 285, 1.1, { face: 'laugh', arms: 'cheer' })) },
    { text: 'Tout le monde pelle, tout le monde pousse, tout le monde rit. Le grand carré se transforme en rectangle, puis en vraie patinoire. M. Marc installe de grosses planches de bois pour faire une bande. Quand le terrain est prêt, les enfants arrosent la neige avec de l’eau de la maison. « Avec ce froid, elle va geler pendant la nuit! » dit M. Marc.',
      svg: svg(quartier(6) + rect(40, 232, 320, 50, '#e6f2fb', 3, 3) + bande(228) + marc(110, 285, 1.1, { face: 'happy', arms: 'point' }) + jules(200, 285, 1.1, { face: 'happy', arms: 'hold' }) + amina(290, 285, 1.1, { face: 'happy', arms: 'hold' }) + path('M140 255 q30 -6 60 0', 'none', 3, 'stroke="#86cdf2"')) },
    { text: 'Cette nuit-là, Jules n’arrive pas à dormir. Il regarde par la fenêtre. Le thermomètre indique moins vingt. Au parc, la glace brille sous la lune comme un grand miroir. « Demain, on pourra patiner, murmure-t-il. À moins qu’il y ait un problème. » Il finit par s’endormir en rêvant de rondelles et de patins.',
      svg: svg(rect(0, 0, 400, 300, '#1f2a60', 0) + circ(320, 60, 26, '#fff1a8') + win2() + jules(140, 285, 1.1, { face: 'sleepy', legs: 'sit' }) + glace(220, 255, 170, 24) + sparkle(260, 110, .7)) },
    { text: 'Le lendemain matin, c’est le grand jour. La glace est parfaite! Elle est lisse et brillante. Jules enfile ses patins, noue ses lacets bien serrés et s’élance. Zwiiiit! Il glisse comme le vent. Amina le suit. Les enfants rient, les parents patinent lentement en se tenant par le bras. Le parc se remplit de bruits joyeux.',
      svg: svg(quartier(8) + glace(200, 255, 190, 38) + bande(226) + jules(120, 262, 1.1, { face: 'laugh', arms: 'cheer', legs: 'run' }) + amina(220, 264, 1.1, { face: 'laugh', arms: 'cheer', legs: 'run' }) + kid(320, 264, .9, { face: 'happy', hs: 'bob', hair: '#c9772a', coat: '#e6493f', legs: 'walk' }) + motion(60, 250, 3, 22, 1)) },
    { text: 'On organise un match de hockey. Jules et Amina sont dans la même équipe. Le jeu est rapide et drôle, car tout le monde tombe de temps en temps. Amina passe la rondelle à Jules. Jules tire, et… but! La rondelle entre dans le filet. « On a gagné! » hurle-t-il. Tout le monde applaudit, même les perdants.',
      svg: svg(quartier(9) + glace(200, 256, 190, 38) + but(330, 255, 1.1) + jules(190, 262, 1.2, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + amina(110, 262, 1.1, { face: 'happy', arms: 'cheer' }) + rondelle(300, 262) + motion(240, 250, 3, 24, 1) + sparkle(330, 190, .8)) },
    { text: 'À midi, on boit du chocolat chaud dans de grandes tasses. M. Marc distribue des guimauves. Le grand-papa raconte comment il patinait enfant sur un étang gelé. Jules regarde la patinoire, pleine de monde. Il est fier. « On l’a fait ensemble », dit-il à Amina. Elle sourit : « Bonne idée, la pelle! » Et ils se serrent la main avec leurs mitaines.',
      svg: svg(quartier(10) + glace(200, 262, 190, 30) + marc(110, 285, 1.1, { face: 'laugh', arms: 'hold' }) + jules(210, 285, 1.1, { face: 'laugh', arms: 'hold' }) + amina(300, 285, 1.1, { face: 'laugh', arms: 'hold' }) + heart(210, 110, 1)) },
  ],
  words: [
    { word: 'la patinoire', emoji: '⛸️', def: 'Une surface de glace où l’on patine.' },
    { word: 'dégager', emoji: '🧹', def: 'Enlever ce qui bloque un endroit, comme la neige.' },
    { word: 'le voisin', emoji: '🏘️', def: 'Une personne qui habite près de chez toi.' },
    { word: 'la bande', emoji: '🧱', def: 'Le mur de bois qui entoure une patinoire.' },
    { word: 'la rondelle', emoji: '🏒', def: 'Le disque noir qu’on frappe au hockey.' },
    { word: 'une affiche', emoji: '📋', def: 'Une grande feuille collée sur un mur pour passer un message.' },
  ],
  quiz: [
    { q: 'Pourquoi Jules est-il triste au début?', options: ['Il a perdu ses patins', 'Il pense qu’il n’y aura pas de patinoire', 'Il est malade', 'Il n’a plus d’amis'], answer: 1 },
    { q: 'Que propose Amina?', options: ['De faire la patinoire eux-mêmes', 'De retourner à la maison', 'D’aller au centre commercial', 'D’appeler les pompiers'], answer: 0 },
    { q: 'Pourquoi Jules et Amina collent-ils des affiches?', options: ['Pour vendre leurs jouets', 'Pour demander de l’aide aux voisins', 'Pour trouver un chien perdu'], answer: 1 },
    { q: 'Qu’est-ce que les gens font avec l’eau dans le parc?', options: ['Ils lavent la bande', 'Ils font un lac', 'Ils arrosent la neige pour qu’elle gèle'], answer: 2 },
    { q: 'Qu’est-ce qui rend la glace parfaite le lendemain?', options: ['Un nouvel arrosage', 'La chaleur du soleil', 'Le vent chaud', 'Le grand froid de la nuit'], answer: 3 },
    { q: 'Que fait-on à midi?', options: ['On mange de la pizza', 'On boit du chocolat chaud', 'On fait une sieste'], answer: 1 },
    { q: 'Quel est le message de l’histoire?', options: ['Ensemble, on peut faire de grandes choses', 'Il faut patiner vite', 'Il ne faut jamais pelleter'], answer: 0 },
  ],
};
function win2() { return rect(20, 40, 110, 90, '#2a3a6a', 4, 3) + line(75, 40, 75, 130, '#3a3f55', 4) + line(20, 85, 130, 85, '#3a3f55', 4); }
