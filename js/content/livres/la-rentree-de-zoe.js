// la-rentree-de-zoe — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, fg, school, floorRoom, win, heart, sparkle, motion, sweat, cloud, kid, adult } from '../livres-en/art/kit.js';
import { bookP, flag } from '../livres-en/art/kit2.js';

const zoe = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'ponytail', hair: '#7a4a2a', shirt: '#ff7aa8', pants: '#34507e', ...o });
const sam = (x, y, s, o = {}) => kid(x, y, s, { skin: '#a8704a', hs: 'curly', hair: '#2a1d14', shirt: '#4a90d9', pants: '#3a3f55', ...o });
const maman = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'long', hair: '#7a4a2a', shirt: '#3fb5a5', pants: '#3a3f55', ...o });
const prof = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bun', hair: '#8a6a4a', glasses: true, shirt: '#e6493f', dress: true, ...o });
const cour = (seed = 1) => day(335) + lawn(205, '#8ed26c', '#62b04a') + school(110, 210, .9) + tree(360, 205, 1) + fg();
const classe = () => floorRoom('#f6e3c4', '#d6a46d', 215) + rect(70, 30, 260, 90, '#2f6b4f', 4, 3) + win(10, 150, 0, 0, '');
const pupitre = (x, y, s = 1) => G(x, y, s, rect(-24, -30, 48, 8, '#c98f5c', 3, 2) + line(-18, -22, -18, 0, '#7a5236', 4) + line(18, -22, 18, 0, '#7a5236', 4));
const sac = (x, y, s = 1, c = '#e6493f') => G(x, y, s, rect(-16, -36, 32, 36, c, 3, 8) + rect(-10, -22, 20, 12, '#f2c94c', 2, 3) + path('M-8 -36 Q0 -46 8 -36', 'none', 3));
const tableau = (txt = '') => rect(70, 30, 260, 90, '#2f6b4f', 4, 3) + path('M100 62 h50 M100 82 h80 M220 52 l24 32 M260 54 q16 -6 20 12', 'none', 4, 'stroke="#fff"') + txt;

export const book = {
  id: 'la-rentree-de-zoe', title: 'La rentrée de Zoé', emoji: '🎒', level: 2, minutes: 8,
  cover: svg(cour() + zoe(200, 285, 1.3, { face: 'happy', arms: 'wave', extra: '' }) + sac(150, 285, 1.4) + sparkle(300, 130, 1) + heart(120, 130, .8)),
  pages: [
    { text: 'C’est le dernier dimanche d’août. Zoé est assise sur son lit et elle regarde son nouveau sac à dos. Il est rose, avec des étoiles jaunes. Demain, c’est la rentrée! Zoé entre en deuxième année, mais dans une nouvelle école. Son cœur bat très fort. « Et si personne ne veut jouer avec moi? » se demande-t-elle tout bas.',
      svg: svg(floorRoom('#fbe7c6', '#c98f5c', 215) + win(250, 40, 100, 80, day(300)) + zoe(130, 285, 1.3, { face: 'worried', arms: 'hold' }) + sac(250, 285, 1.6) + path('M90 130 q4 -10 14 -6', 'none', 3)) },
    { text: 'Maman entre dans la chambre. Elle s’assoit près de Zoé et lui caresse les cheveux. « Tu as peur, ma chouette? » demande-t-elle. Zoé fait oui de la tête. « Moi aussi, j’avais peur le premier jour de mon nouveau travail, avoue Maman. Mais j’ai respiré profondément et j’ai souri. Et tu sais quoi? Ça a marché! »',
      svg: svg(floorRoom('#fbe7c6', '#c98f5c', 215) + win(250, 40, 100, 80, day(300)) + maman(110, 285, 1.2, { face: 'smile', arms: 'hug' }) + zoe(200, 285, 1.2, { face: 'sad', arms: 'hold' }) + heart(150, 110, .9)) },
    { text: 'Le lendemain matin, Zoé enfile sa robe préférée. Elle mange ses céréales en vitesse. Puis elle marche vers l’école avec Maman. Dans la cour, il y a des dizaines d’enfants. Ils crient, ils courent, ils rient. Zoé serre la main de Maman très fort. Elle ne connaît personne ici.',
      svg: svg(cour(2) + maman(120, 285, 1.1, { face: 'smile' }) + zoe(190, 285, 1.1, { face: 'worried', arms: 'hold' }) + kid(280, 270, .8, { face: 'laugh', arms: 'cheer', legs: 'run', hs: 'spiky', hair: '#2a1d14', shirt: '#f2994a' }) + kid(340, 275, .75, { face: 'happy', hs: 'bob', hair: '#c9772a', shirt: '#9b59b6' })) },
    { text: 'La cloche sonne. Driiiing! Tous les élèves se mettent en rang. Zoé embrasse Maman, puis elle se place derrière un garçon aux cheveux bouclés. Il se retourne et lui sourit. « Salut! Moi, c’est Samuel, dit-il. Toi, tu es nouvelle, non? » Zoé rougit un peu. « Oui, je m’appelle Zoé. »',
      svg: svg(cour(3) + sam(150, 285, 1.1, { face: 'happy', arms: 'wave' }) + zoe(240, 285, 1.1, { face: 'smile', arms: 'down' }) + kid(320, 285, 1.0, { face: 'happy', hs: 'short', hair: '#6b4329', shirt: '#3fb55f' }) + maman(60, 285, 1.0, { face: 'smile', arms: 'wave' })) },
    { text: 'Dans la classe, il y a des pupitres bleus et un grand tableau vert. La maîtresse s’appelle Mme Lise. Elle a de grosses lunettes et une voix douce comme du miel. « Bonjour, mes amis! Bienvenue en deuxième année! » dit-elle. Samuel fait une place à Zoé, tout près de lui. Zoé respire un grand coup. C’est un peu mieux.',
      svg: svg(classe() + tableau() + prof(330, 285, 1.1, { face: 'happy', arms: 'wave' }) + pupitre(110, 270, 1.4) + pupitre(200, 270, 1.4) + sam(110, 270, .9, { face: 'happy', legs: 'sit' }) + zoe(200, 270, .9, { face: 'smile', legs: 'sit' })) },
    { text: 'Mme Lise a une idée amusante. « Chacun va se présenter, dit-elle. Dites votre nom et ce que vous aimez le plus. » Un par un, les enfants parlent. Samuel aime le soccer. Une fille aime les chevaux. Puis vient le tour de Zoé. Ses jambes tremblent, mais elle se lève. « Je m’appelle Zoé, et j’adore dessiner. »',
      svg: svg(classe() + tableau() + prof(330, 285, 1.1, { face: 'smile', arms: 'point' }) + zoe(180, 285, 1.2, { face: 'worried', arms: 'hold' }) + sam(90, 285, 1.0, { face: 'happy', arms: 'cheer' }) + sweat(190, 150, 1)) },
    { text: '« Super! s’exclame Mme Lise. Nous avons une artiste dans la classe. Tu veux bien faire un dessin pour notre mur? » Zoé hoche la tête avec un grand sourire. Pendant que les autres lisent, elle prend ses crayons. Elle dessine un soleil, une école et vingt enfants qui se tiennent par la main. Sa main ne tremble plus du tout.',
      svg: svg(classe() + rect(100, 50, 200, 70, '#fff', 3, 2) + circ(150, 85, 14, '#ffd84d', 2.5) + rect(190, 80, 40, 30, '#e58b5c', 2.5) + zoe(200, 270, 1.0, { face: 'happy', legs: 'sit', arms: 'hold' }) + pupitre(200, 270, 1.5) + prof(340, 285, 1.0, { face: 'happy', arms: 'wave' })) },
    { text: 'À la récréation, Zoé sort dans la cour avec Samuel. Quelques élèves jouent à la marelle et d’autres sautent à la corde. « Veux-tu jouer avec nous? » demande une fille nommée Rosalie. Zoé hésite une seconde. Puis elle pense à ce que Maman a dit. Elle respire, elle sourit et répond : « Oui, avec plaisir! »',
      svg: svg(cour(8) + path('M60 270 h120 M60 250 h120 M60 230 h120', 'none', 3, 'stroke="#fff"') + kid(110, 280, 1, { face: 'laugh', arms: 'cheer', legs: 'jump', hs: 'bob', hair: '#c9772a', shirt: '#9b59b6' }) + zoe(210, 280, 1, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + sam(300, 280, 1, { face: 'laugh', arms: 'up' })) },
    { text: 'L’après-midi passe vite. Zoé apprend le nom de tous ses voisins. Elle découvre aussi que Rosalie habite dans sa rue! « On pourra marcher ensemble demain », propose Rosalie. Zoé sent une chaleur dans sa poitrine. Peut-être que cette école ne sera pas si effrayante, après tout.',
      svg: svg(cour(9) + zoe(160, 285, 1.1, { face: 'laugh', arms: 'wave' }) + kid(240, 285, 1.1, { face: 'laugh', arms: 'wave', hs: 'bob', hair: '#c9772a', shirt: '#9b59b6' }) + sam(320, 285, 1.1, { face: 'happy', arms: 'wave' }) + heart(200, 120, .9) + sparkle(120, 130, .7)) },
    { text: 'Le soir, Maman attend Zoé devant l’école. « Alors, comment s’est passée ta journée? » Zoé saute dans ses bras. « C’était génial, Maman! J’ai un nouvel ami, Samuel, et une nouvelle amie, Rosalie. Mme Lise veut afficher mon dessin! » Maman la serre fort. « Tu vois? Tu étais plus courageuse que tu le pensais. » Zoé sourit. Elle a hâte à demain.',
      svg: svg(cour(10) + maman(150, 285, 1.2, { face: 'laugh', arms: 'hug' }) + zoe(240, 285, 1.2, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + heart(190, 110, 1) + sparkle(300, 150, .8) + sac(320, 285, 1.4)) },
  ],
  words: [
    { word: 'la rentrée', emoji: '🎒', def: 'Le premier jour d’école, après les vacances.' },
    { word: 'se présenter', emoji: '👋', def: 'Dire son nom et parler un peu de soi.' },
    { word: 'la maîtresse', emoji: '👩‍🏫', def: 'La femme qui enseigne à la classe.' },
    { word: 'la récréation', emoji: '⚽', def: 'La pause pour jouer dans la cour.' },
    { word: 'courageux', emoji: '🦁', def: 'Qui fait quelque chose même quand il a un peu peur.' },
    { word: 'hésiter', emoji: '🤔', def: 'Attendre un peu avant de choisir ou de répondre.' },
  ],
  quiz: [
    { q: 'Pourquoi Zoé a-t-elle le cœur qui bat fort?', options: ['Elle est en retard', 'Elle va dans une nouvelle école', 'Elle a perdu son sac', 'Elle est malade'], answer: 1 },
    { q: 'Que fait Maman pour rassurer Zoé?', options: ['Elle lui raconte qu’elle aussi avait peur', 'Elle lui achète un jouet', 'Elle reste dans la classe', 'Elle la gronde'], answer: 0 },
    { q: 'Quel est le nom de la maîtresse?', options: ['Mme Rosalie', 'Mme Lise', 'Mme Zoé'], answer: 1 },
    { q: 'Qu’est-ce que Zoé adore faire?', options: ['Chanter', 'Courir', 'Dessiner', 'Cuisiner'], answer: 2 },
    { q: 'Que fait Zoé quand Rosalie l’invite à jouer?', options: ['Elle s’enfuit', 'Elle dit non', 'Elle pleure', 'Elle respire, sourit et dit oui'], answer: 3 },
    { q: 'Qu’est-ce que Rosalie et Zoé ont en commun?', options: ['Elles ont le même sac', 'Elles habitent dans la même rue', 'Elles ont le même nom'], answer: 1 },
    { q: 'Comment Zoé se sent-elle à la fin de la journée?', options: ['Contente et courageuse', 'Triste', 'Fâchée', 'Fatiguée et seule'], answer: 0 },
  ],
};
