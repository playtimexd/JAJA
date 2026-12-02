// le-geant-du-mont-tranquille — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, greyDay, night, sky, stars, hills, lawn, tree, pine, bush, house, fg, cloud, heart, sparkle, motion, sweat, note, kid, adult } from '../livres-en/art/kit.js';
import { rock, logPile } from '../livres-en/art/kit2.js';

const geant = (x, y, s, o = {}) => adult(x, y, s * 1.5, { skin: '#e0b48a', hs: 'curly', hair: '#6b4329', beard: '#6b4329', shirt: '#4a8a3a', vest: '#8a5a3b', pants: '#6b5a44', shoes: '#5a3e2b', ...o });
const lou = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'ponytail', hair: '#c9772a', shirt: '#e6493f', pants: '#3a3f55', ...o });
const max = (x, y, s, o = {}) => kid(x, y, s, { skin: '#a8704a', hs: 'curly', hair: '#2a1d14', shirt: '#4a90d9', pants: '#3a3f55', ...o });
const maire = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bald', hair: '#d4d4dc', beard: '#d4d4dc', glasses: true, shirt: '#8e44ad', pants: '#4a4a55', ...o });
const montagne = () => path('M-5 190 L110 60 L170 130 L240 40 L330 140 L405 90 L405 200Z', '#9aa9bd', 3) + path('M110 60 L130 84 L100 88 L90 76Z M240 40 L262 72 L232 76 L220 62Z', '#fff', 2);
const mont = (seed = 1) => day(70) + montagne() + lawn(205, '#8ed26c', '#62b04a') + pine(30, 205, 1, '#3f8f63') + fg();
const village = (seed = 1) => day(335) + hills(200) + lawn(210, '#8ed26c', '#62b04a') + house(70, 215, .8, '#f4c27a', '#d9534f') + house(190, 215, .7, '#9fd3a0', '#4a78b8') + house(320, 215, .8, '#c9a0d8', '#5a4a8a') + fg();
const bruit = (x, y, s = 1) => G(x, y, s, path('M-30 0 l12 -14 l8 10 l12 -18 l10 14 l14 -10', 'none', 4, 'stroke="#e6493f"'));
const grotte = (x, y, s = 1) => G(x, y, s, path('M-80 0 Q-80 -110 0 -110 Q80 -110 80 0Z', '#6a6a78') + path('M-48 0 Q-48 -70 0 -70 Q48 -70 48 0Z', '#222232', 0));
const orchestre = (x, y) => note(x - 10, y, 1.2) + note(x + 14, y - 14, 1) + note(x + 36, y - 2, 1.3);
const bouchons = (x, y, s = 1) => G(x, y, s, circ(-8, 0, 5, '#f2c94c', 2) + circ(8, 0, 5, '#f2c94c', 2) + path('M-8 0 H8', 'none', 1.5));

export const book = {
  id: 'le-geant-du-mont-tranquille', title: 'Le géant du mont Tranquille', emoji: '🏔️', level: 3, minutes: 9,
  cover: svg(mont() + geant(240, 262, .8, { face: 'smile' }) + lou(100, 285, 1.0, { face: 'wow', arms: 'wave' }) + sparkle(160, 110, .9)),
  pages: [
    { text: 'Il était une fois, très haut dans la montagne, un géant qui s’appelait Barnabé. Il était grand comme dix maisons et il avait de grosses mains et de grands pieds. Mais ce qui le rendait différent des autres géants, c’était ses oreilles. Elles étaient si sensibles que le moindre bruit lui faisait mal. Barnabé aimait le silence plus que tout.',
      svg: svg(mont() + geant(240, 262, .8, { face: 'smile', arms: 'hug' }) + cloud(100, 60, 1) + cloud(320, 40, .9)) },
    { text: 'Au pied de la montagne, il y avait un village nommé Saint-Tintamarre. Ce nom lui allait bien! On y chantait, on y criait, on y jouait du tambour et de la trompette du matin au soir. Les enfants couraient en riant, les chiens jappaient et les poules caquetaient. Le village faisait un vacarme qu’on entendait jusqu’au sommet du mont.',
      svg: svg(village() + kid(110, 285, 1, { face: 'laugh', arms: 'cheer', hs: 'short', hair: '#6b4329', shirt: '#e6493f', legs: 'run' }) + lou(250, 285, 1.0, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + bruit(180, 150) + note(300, 150, 1) + note(70, 140, 1)) },
    { text: 'Pauvre Barnabé! Il avait beau se boucher les oreilles avec des cônes de sapin, le bruit passait quand même. Il ne pouvait plus dormir, ni lire, ni penser. Un matin, il en eut assez. « Ça suffit! gronda-t-il. Je vais descendre demander à ces gens de se taire! » Il se leva et ses pas firent trembler toute la montagne.',
      svg: svg(mont(2) + grotte(110, 205, 1.1) + geant(250, 270, .9, { face: 'mad', arms: 'up' }) + bruit(170, 100) + motion(330, 220, 3, 20, -1)) },
    { text: 'Quand les villageois virent le géant approcher, ils prirent peur. Certains se cachèrent sous leur lit. D’autres fermèrent les volets. Seuls deux enfants, Lou et Max, restèrent dehors. Ils se tenaient par la main et regardaient Barnabé avec de grands yeux. « Il est très grand, murmura Max. — Oui, mais il n’a pas l’air méchant », répondit Lou.',
      svg: svg(village(3) + geant(300, 290, .85, { face: 'mad', arms: 'down' }) + lou(110, 285, 1.1, { face: 'wow', arms: 'hold' }) + max(190, 285, 1.1, { face: 'wow', arms: 'hold' })) },
    { text: '« Bonjour, dit poliment Lou. Pourquoi êtes-vous descendu de la montagne? » Barnabé se pencha et fit un effort pour parler doucement. « Je suis fatigué, petite. Votre village fait trop de bruit. J’ai les oreilles qui bourdonnent. » Lou réfléchit un instant. « Venez, dit-elle. On va trouver une solution. »',
      svg: svg(village(4) + geant(280, 290, .9, { face: 'sad', arms: 'hug' }) + lou(130, 285, 1.2, { face: 'smile', arms: 'point' }) + max(200, 285, 1.0, { face: 'happy', arms: 'wave' }) + heart(130, 110, .8)) },
    { text: 'Lou et Max invitèrent Barnabé sur la place du village. Le maire, M. Cornichon, arriva tout essoufflé. « Que veut le géant? » demanda-t-il, inquiet. Lou expliqua : « Il veut seulement dormir. Ses oreilles sont délicates. On pourrait faire moins de bruit pendant la nuit, non? » Le maire hocha la tête. « Tu as raison, mon enfant. Nous n’avions pas pensé à lui. »',
      svg: svg(village(5) + maire(120, 285, 1.1, { face: 'worried', arms: 'think' }) + lou(210, 285, 1.1, { face: 'happy', arms: 'point' }) + geant(330, 290, .8, { face: 'smile' })) },
    { text: 'Mais le village ne pouvait pas devenir silencieux : Saint-Tintamarre n’aurait plus été Saint-Tintamarre! Alors Max eut une idée. « Pourquoi ne pas apprendre à faire de la musique douce? Des flûtes, des violons, des berceuses… » Tout le monde applaudit. Pendant une semaine, les villageois s’exercèrent. Ils chantèrent bas. Ils jouèrent doucement. Les tambours furent remplacés par des clochettes.',
      svg: svg(village(6) + lou(110, 285, 1.1, { face: 'happy', arms: 'up' }) + max(190, 285, 1.1, { face: 'laugh', arms: 'hold' }) + kid(270, 285, 1.0, { face: 'happy', hs: 'bob', hair: '#c9772a', shirt: '#9b59b6' }) + orchestre(200, 150) + maire(340, 285, 1.0, { face: 'laugh', arms: 'wave' })) },
    { text: 'La nuit suivante, Barnabé écouta. Il n’entendit que des petites notes douces, comme du vent dans les feuilles. Un sourire éclaira son visage. Pour la première fois depuis longtemps, il s’endormit profondément. Il rêva de nuages et de lacs calmes. Au matin, il se réveilla joyeux. « Merci, petits amis! » dit-il tout bas.',
      svg: svg(sky('#1b2455', '#4b4f9a') + stars(24, 3) + circ(320, 60, 26, '#fff1a8') + path('M-5 200 L110 80 L190 150 L260 60 L350 160 L405 120 L405 300 L-5 300Z', '#3a4770', 3) + G(200, 240, 1, path('M-110 0 Q-100 -40 -40 -40 Q0 -80 40 -40 Q100 -40 110 0Z', '#e0b48a', 3)) + note(300, 150, 1) + note(120, 160, 1) + sparkle(200, 100, .8)) },
    { text: 'Quelques jours plus tard, Barnabé redescendit au village. Cette fois, il apportait un grand sac de pommes de pin. « Un cadeau pour vous, dit-il. Elles sont parfaites pour allumer les feux. » Les villageois lui offrirent un banquet géant : une marmite de soupe grande comme une piscine et un gâteau de trois étages. Barnabé n’avait jamais eu autant d’amis.',
      svg: svg(village(8) + geant(290, 290, .85, { face: 'laugh', arms: 'up' }) + lou(120, 285, 1.1, { face: 'laugh', arms: 'cheer' }) + max(190, 285, 1.1, { face: 'laugh', arms: 'cheer' }) + maire(60, 285, 1.0, { face: 'laugh', arms: 'wave' }) + heart(200, 90, .9)) },
    { text: 'Depuis ce jour, le géant du mont Tranquille et les gens de Saint-Tintamarre vivent en paix. Le jour, le village chante. La nuit, il joue des berceuses. Et chaque soir, quand tout est calme, Barnabé s’assoit au sommet de sa montagne. Il écoute la musique qui monte de la vallée. Alors, il ferme les yeux et il sourit.',
      svg: svg(sky2() + path('M-5 200 L110 80 L190 150 L260 60 L350 160 L405 120 L405 300 L-5 300Z', '#7a6a9a', 3) + geant(250, 175, .7, { face: 'happy' }) + orchestre(110, 180) + sparkle(300, 90, .8) + heart(80, 110, .7)) },
  ],
  words: [
    { word: 'un géant', emoji: '🧌', def: 'Un personnage de conte très, très grand.' },
    { word: 'le vacarme', emoji: '📢', def: 'Un très gros bruit fait par plusieurs personnes ou choses.' },
    { word: 'délicat', emoji: '🪶', def: 'Qui est fragile ou sensible.' },
    { word: 'une berceuse', emoji: '🎶', def: 'Une chanson douce pour endormir.' },
    { word: 'le maire', emoji: '🎩', def: 'La personne qui dirige un village ou une ville.' },
    { word: 'un banquet', emoji: '🍲', def: 'Un grand repas où l’on invite beaucoup de monde.' },
  ],
  quiz: [
    { q: 'Qu’est-ce qui rend Barnabé différent des autres géants?', options: ['Il est tout petit', 'Il a quatre yeux', 'Ses oreilles sont très sensibles', 'Il ne mange pas'], answer: 2 },
    { q: 'Pourquoi le village s’appelle-t-il Saint-Tintamarre?', options: ['Parce qu’il est près de la mer', 'Parce qu’il y a toujours beaucoup de bruit', 'Parce qu’il est très vieux'], answer: 1 },
    { q: 'Comment réagissent les villageois en voyant le géant?', options: ['Ils ont peur et se cachent', 'Ils l’invitent à manger', 'Ils chantent plus fort', 'Ils s’endorment'], answer: 0 },
    { q: 'Pourquoi Lou et Max ne se cachent-ils pas?', options: ['Ils ne l’ont pas vu', 'Ils pensent que le géant n’est pas méchant', 'Ils sont trop petits', 'Ils veulent se battre'], answer: 1 },
    { q: 'Quelle idée Max a-t-il?', options: ['Faire de la musique douce', 'Construire un mur', 'Chasser le géant'], answer: 0 },
    { q: 'Qu’est-ce que le géant apporte au village?', options: ['Un arbre', 'Un tambour', 'Un sac de pommes de pin'], answer: 2 },
    { q: 'Quel est le message du conte?', options: ['Les géants sont dangereux', 'On peut trouver une solution en s’écoutant', 'Le silence est ennuyeux'], answer: 1 },
  ],
};
function sky2() { return rect(0, 0, 400, 300, '#f7b680', 0) + circ(90, 170, 44, '#ffd89a', 0) + cloud(250, 70, 1, '#ffe3cc'); }
