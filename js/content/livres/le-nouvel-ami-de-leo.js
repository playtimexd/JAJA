// le-nouvel-ami-de-leo — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, fg, school, floorRoom, win, table, heart, sparkle, motion, sweat, cloud, kid, adult } from '../livres-en/art/kit.js';
import { bookP } from '../livres-en/art/kit2.js';

const leo = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'short', hair: '#6b4329', shirt: '#3fb55f', pants: '#34507e', ...o });
const amir = (x, y, s, o = {}) => kid(x, y, s, { skin: '#d9a173', hs: 'curly', hair: '#2a1d14', shirt: '#f2994a', pants: '#3a3f55', ...o });
const prof = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bun', hair: '#8a6a4a', glasses: true, shirt: '#8e44ad', dress: true, ...o });
const cour = (seed = 1) => day(335) + lawn(205, '#8ed26c', '#62b04a') + school(100, 210, .8) + tree(360, 205, 1) + fg();
const classe = () => floorRoom('#f6e3c4', '#d6a46d', 215) + rect(70, 30, 260, 90, '#2f6b4f', 4, 3);
const pupitre = (x, y, s = 1) => G(x, y, s, rect(-24, -30, 48, 8, '#c98f5c', 3, 2) + line(-18, -22, -18, 0, '#7a5236', 4) + line(18, -22, 18, 0, '#7a5236', 4));
const ballon = (x, y, s = 1) => G(x, y, s, circ(0, 0, 14, '#fff', 3) + path('M-8 -8 L0 -3 L8 -8 M0 -3 V10 M-10 6 L0 10 L10 6', 'none', 2));
const lunch = (x, y, s = 1, c = '#4a90d9') => G(x, y, s, rect(-20, -24, 40, 24, c, 3, 5) + rect(-14, -30, 28, 6, '#ffd84d', 2.5, 3));
const globe = (x, y, s = 1) => G(x, y, s, circ(0, -22, 18, '#4a90d9', 3) + path('M-10 -30 q8 -6 14 2 q-2 10 -10 8Z M4 -16 q8 -2 10 6 q-8 6 -10 -6Z', '#69b85f', 1.5) + rect(-8, -2, 16, 4, '#555a6a', 2) + line(0, -4, 0, 0, '#3a3f55', 3));
const bulle = (x, y, w, c = '#fff') => G(x, y, 1, rect(-w / 2, -16, w, 30, c, 2.5, 12) + path('M-8 14 l-8 10 l16 -10', c, 2.5));

export const book = {
  id: 'le-nouvel-ami-de-leo', title: 'Le nouvel ami de Léo', emoji: '🤝', level: 3, minutes: 9,
  cover: svg(cour() + leo(150, 285, 1.2, { face: 'laugh', arms: 'cheer' }) + amir(250, 285, 1.2, { face: 'laugh', arms: 'cheer' }) + heart(200, 120, 1) + sparkle(320, 150, .8)),
  pages: [
    { text: 'Ce lundi matin, la maîtresse, Mme Aubé, entre dans la classe avec un garçon que personne ne connaît. Il a de grands yeux noirs, des cheveux bouclés et un sac à dos tout neuf. Il semble un peu intimidé. « Les amis, dit Mme Aubé, voici Amir. Il vient d’arriver au Québec avec sa famille. Faites-lui bien sentir qu’il est le bienvenu. »',
      svg: svg(classe() + prof(130, 285, 1.1, { face: 'happy', arms: 'point' }) + amir(210, 285, 1.1, { face: 'worried', arms: 'down' }) + pupitre(310, 270, 1.4) + leo(310, 270, .9, { face: 'wow', legs: 'sit' })) },
    { text: 'Léo observe Amir en silence. Il le trouve intéressant. Amir ne dit rien. Il garde les yeux baissés. Quand Mme Aubé lui pose une question, il répond doucement, avec un drôle d’accent. Quelques enfants rient tout bas. Léo ne trouve pas ça drôle. Il se rappelle son premier jour à la garderie, quand il n’avait aucun ami.',
      svg: svg(classe() + prof(330, 285, 1.0, { face: 'smile', arms: 'point' }) + amir(130, 285, 1.1, { face: 'sad', arms: 'down' }) + leo(230, 270, .9, { face: 'worried', legs: 'sit' }) + pupitre(230, 270, 1.4)) },
    { text: 'À la récréation, Amir reste seul près de la clôture. Il regarde les autres jouer au ballon. Léo hésite, puis il s’approche. « Salut! Moi, c’est Léo. Tu veux jouer avec nous? » Amir lève les yeux. Son visage s’illumine un peu. « Je ne connais pas les règles de ce jeu… » dit-il en cherchant ses mots. « Pas grave, je vais t’expliquer! »',
      svg: svg(cour(3) + path('M-5 250 H405', 'none', 0) + leo(150, 285, 1.2, { face: 'happy', arms: 'wave' }) + amir(260, 285, 1.2, { face: 'wow', arms: 'hold' }) + ballon(330, 275, 1) + sparkle(210, 150, .7)) },
    { text: 'Léo montre à Amir comment attraper le ballon et comment le lancer. Amir apprend vite. Il est très bon pour courir! Quand il lance le ballon, il vise parfaitement. Ses coéquipiers l’applaudissent. Amir sourit pour la première fois de la journée. « Merci, Léo, dit-il. Chez moi, on joue au soccer avec un ballon plus petit. Je pourrai t’apprendre! »',
      svg: svg(cour(4) + amir(150, 285, 1.2, { face: 'laugh', arms: 'cheer', legs: 'run' }) + leo(260, 285, 1.1, { face: 'laugh', arms: 'cheer' }) + ballon(210, 160, 1.2) + kid(340, 285, 1.0, { face: 'happy', hs: 'bob', hair: '#c9772a', shirt: '#9b59b6', arms: 'cheer' }) + motion(100, 230, 3, 22, 1)) },
    { text: 'À midi, tous les enfants ouvrent leur boîte à lunch. Léo a un sandwich au jambon et une pomme. Amir sort un petit contenant. Il y a dedans du riz, des pois chiches et des morceaux de poulet aux épices. Ça sent très bon! Un garçon fait une grimace. « Beurk, ça pue! » dit-il. Amir rougit et referme vite son plat.',
      svg: svg(classe() + table(200, 215, 300) + lunch(130, 215, 1.4) + lunch(280, 215, 1.4, '#e6493f') + leo(130, 285, 1.0, { face: 'worried', arms: 'hold' }) + amir(280, 285, 1.0, { face: 'sad', arms: 'hold' }) + kid(210, 285, .9, { face: 'mad', hs: 'spiky', hair: '#2a1d14', shirt: '#4a90d9' })) },
    { text: 'Léo est fâché. Il se tourne vers le garçon. « Ce n’est pas gentil de dire ça. Chaque personne mange ce qu’elle aime. Moi, j’aimerais goûter! » Le garçon baisse la tête, un peu honteux. Léo se tourne vers Amir. « Est-ce que je peux goûter ton poulet? » Amir hésite, puis lui tend le contenant. « Oui… Mais c’est un peu piquant. »',
      svg: svg(classe() + table(200, 215, 300) + leo(150, 285, 1.1, { face: 'mad', arms: 'point' }) + amir(260, 285, 1.1, { face: 'worried', arms: 'hold' }) + kid(340, 285, .9, { face: 'sad', hs: 'spiky', hair: '#2a1d14', shirt: '#4a90d9' }) + lunch(210, 215, 1.2, '#e6493f')) },
    { text: 'Léo goûte le poulet. Il écarquille les yeux. Il boit un grand verre d’eau. Puis il éclate de rire. « C’est super bon… et ça brûle un peu! » Tous les enfants rient avec lui, même le garçon de tout à l’heure. « Je peux goûter? » demande-t-il. Amir sourit. « Bien sûr! Chez moi, on dit que partager, c’est le meilleur cadeau. »',
      svg: svg(classe() + table(200, 215, 300) + leo(120, 285, 1.1, { face: 'laugh', arms: 'hold' }) + amir(210, 285, 1.1, { face: 'laugh', arms: 'point' }) + kid(300, 285, 1.0, { face: 'happy', hs: 'spiky', hair: '#2a1d14', shirt: '#4a90d9', arms: 'hold' }) + heart(210, 110, .9)) },
    { text: 'Quelques jours plus tard, Mme Aubé invite les élèves à présenter un objet qui représente leur pays ou leur famille. Amir apporte un petit globe terrestre. Il le fait tourner doucement. « Je viens de ce pays-là, dit-il en pointant un endroit. Il y a de grandes montagnes et un beau soleil. On y parle une autre langue que le français. »',
      svg: svg(classe() + prof(330, 285, 1.0, { face: 'smile', arms: 'point' }) + amir(200, 285, 1.2, { face: 'happy', arms: 'hold', extra: globe(0, -40, 1.4) }) + leo(90, 270, .9, { face: 'wow', legs: 'sit' }) + pupitre(90, 270, 1.4)) },
    { text: 'Les élèves sont fascinés. Ils lui posent mille questions. « Comment dit-on bonjour? » « Quelle est ta chanson préférée? » Amir répond avec patience. Il leur apprend quelques mots. Bientôt, toute la classe dit « salam » en souriant. Amir ne se sent plus seul du tout. Il a l’impression que la classe lui ressemble un peu.',
      svg: svg(classe() + amir(200, 285, 1.2, { face: 'laugh', arms: 'wave' }) + leo(100, 285, 1.0, { face: 'laugh', arms: 'wave' }) + kid(300, 285, 1.0, { face: 'laugh', hs: 'bob', hair: '#c9772a', shirt: '#9b59b6', arms: 'wave' }) + bulle(200, 100, 90) + heart(200, 100, .6)) },
    { text: 'À la fin de l’année, Amir et Léo sont devenus inséparables. Ils partagent leurs lunchs, leurs jeux et leurs secrets. Amir parle de mieux en mieux le français québécois. Il dit même « c’est le fun » et « pantoute » comme un vrai Québécois! Léo, lui, connaît maintenant dix mots dans la langue d’Amir. Le jour des adieux de l’école, ils se serrent fort dans leurs bras. « Bon été, mon ami », dit Léo.',
      svg: svg(cour(10) + leo(160, 285, 1.2, { face: 'laugh', arms: 'hug' }) + amir(240, 285, 1.2, { face: 'laugh', arms: 'hug' }) + heart(200, 110, 1.1) + sparkle(310, 150, .8) + sparkle(90, 140, .8)) },
  ],
  words: [
    { word: 'le bienvenu', emoji: '👋', def: 'Quelqu’un qu’on accueille avec plaisir.' },
    { word: 'intimidé', emoji: '😳', def: 'Qui se sent timide et mal à l’aise devant les autres.' },
    { word: 'un accent', emoji: '🗣️', def: 'La façon particulière de prononcer les mots dans une région ou un pays.' },
    { word: 'partager', emoji: '🤲', def: 'Donner une partie de ce qu’on a aux autres.' },
    { word: 'fasciné', emoji: '✨', def: 'Qui est très intéressé et qui regarde avec grande attention.' },
    { word: 'inséparable', emoji: '👬', def: 'Qui reste toujours ensemble, comme de très bons amis.' },
  ],
  quiz: [
    { q: 'Qui est Amir?', options: ['Le frère de Léo', 'Un nouvel élève arrivé au Québec', 'Le directeur de l’école', 'Un voisin'], answer: 1 },
    { q: 'Pourquoi Léo comprend-il ce que vit Amir?', options: ['Il a voyagé dans le monde entier', 'Il est son cousin', 'Il se souvient de son premier jour à la garderie'], answer: 2 },
    { q: 'Que fait Léo à la récréation?', options: ['Il joue seul', 'Il ignore Amir', 'Il se cache', 'Il invite Amir à jouer'], answer: 3 },
    { q: 'Pourquoi Amir ferme-t-il vite son contenant?', options: ['Il a fini de manger', 'Un garçon dit que ça pue', 'La cloche sonne'], answer: 1 },
    { q: 'Que dit Léo au garçon qui fait la grimace?', options: ['Chacun mange ce qu’il aime', 'Il a raison', 'Il vaut mieux se taire'], answer: 0 },
    { q: 'Quel objet Amir apporte-t-il en classe?', options: ['Un tambour', 'Un globe terrestre', 'Un livre', 'Un chapeau'], answer: 1 },
    { q: 'Comment l’histoire se termine-t-elle?', options: ['Amir change d’école', 'Léo est fâché', 'Léo et Amir sont de très bons amis', 'Ils ne se parlent plus'], answer: 2 },
  ],
};
