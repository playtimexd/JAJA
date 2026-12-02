// papa-fait-des-crepes — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, floorRoom, win, table, mug, heart, sparkle, motion, sweat, day, kid, adult, dog } from '../livres-en/art/kit.js';

const papa = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'short', hair: '#4a3220', beard: '#4a3220', shirt: '#e6493f', pants: '#4a4a55', ...o });
const emma = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'pigtails', hair: '#7a4a2a', shirt: '#f2c94c', pants: '#34507e', ...o });
const noah = (x, y, s, o = {}) => kid(x, y, s * .85, { skin: '#f1c19a', hs: 'spiky', hair: '#7a4a2a', shirt: '#3fb55f', pants: '#34507e', ...o });
const toque = (x, y, s = 1) => G(x, y, s, path('M-14 0 Q-16 -26 -4 -34 Q0 -42 8 -34 Q18 -26 14 0Z', '#fff', 2.5) + rect(-16, -4, 32, 8, '#fff', 2.5, 3));
const cuisine = () => floorRoom('#fbe7c6', '#c98f5c', 205) + win(40, 40, 90, 70, day(300)) + rect(190, 130, 210, 75, '#eef2f6') + rect(190, 122, 210, 10, '#c98f5c') + rect(0, 0, 0, 0, '#fff');
const poele = (x, y, s = 1, crepe = false) => G(x, y, s, ell(0, 0, 26, 6, '#555a6a', 3) + rect(20, -4, 40, 6, '#3a3f55', 2, 2) + (crepe ? ell(0, -3, 22, 4, '#f4c27a', 2) : ''));
const bol = (x, y, s = 1, c = '#f6e3b0') => G(x, y, s, path('M-28 -22 Q-26 4 0 4 Q26 4 28 -22Z', '#9ad0f0', 3) + ell(0, -22, 28, 7, c, 2.5));
const oeuf = (x, y, s = 1) => G(x, y, s, ell(0, 0, 8, 10, '#fff', 2.5));
const lait = (x, y, s = 1) => G(x, y, s, rect(-12, -34, 24, 34, '#fff', 3, 3) + rect(-12, -34, 24, 10, '#4a90d9', 2.5, 2));
const farine = (x, y, s = 1) => G(x, y, s, path('M-14 0 L-16 -34 L16 -34 L14 0Z', '#f4e4c8', 3) + rect(-16, -40, 32, 8, '#d9534f', 2.5, 2));
const crepeV = (x, y, s = 1, rot = 0) => G(x, y, s, ell(0, 0, 30, 8, '#f4c27a', 2.5) + path('M-14 -2 q10 -3 20 0', 'none', 1.5, 'stroke="#c9922a"'), false, rot);
const nuage = (x, y) => [0, 1, 2, 3].map((i) => circ(x + i * 10 - 15, y - (i % 2) * 8, 8, '#fff', 0, 'opacity=".85"')).join('');
const plafond = () => rect(0, 0, 400, 50, '#e9dcc4', 0) + line(0, 50, 400, 50, '#3a3f55', 3);

export const book = {
  id: 'papa-fait-des-crepes', title: 'Papa fait des crêpes', emoji: '🥞', level: 2, minutes: 7,
  cover: svg(cuisine() + papa(200, 285, 1.3, { face: 'laugh', arms: 'up', extra: toque(0, -118, 1.3) }) + crepeV(250, 80, 1.2, 20) + sparkle(110, 150, .8) + sparkle(320, 110, .8)),
  pages: [
    { text: 'Tous les dimanches matin, Papa se lève avant tout le monde. Il enfile son tablier rouge et met sa grande toque blanche. « Aujourd’hui, annonce-t-il d’une voix fière, je vais faire les meilleures crêpes du Québec! » Emma et Noah se regardent en souriant. Papa est un champion pour plein de choses, mais pour les crêpes, c’est plus compliqué.',
      svg: svg(cuisine() + papa(200, 285, 1.3, { face: 'happy', arms: 'cheer', extra: toque(0, -120, 1.3) }) + emma(80, 285, 1.1, { face: 'smile', arms: 'wave' }) + noah(320, 285, 1.1, { face: 'smile', arms: 'wave' })) },
    { text: '« D’abord, il me faut tout ce qu’il y a dans la recette », dit Papa. Il sort la farine, les œufs, le lait et le sucre. Il pose tout sur le comptoir. « Emma, tu peux casser les œufs? » Emma casse un œuf, puis deux, puis trois. Noah mesure le lait avec une grande tasse. Papa lit la recette à voix haute.',
      svg: svg(cuisine() + farine(260, 130, 1.3) + lait(300, 130, 1.3) + oeuf(230, 120, 1.2) + bol(120, 205, 1.6) + papa(260, 285, 1.2, { face: 'smile', arms: 'point', extra: toque(0, -118, 1.2) }) + emma(110, 285, 1.1, { face: 'happy', arms: 'hold' })) },
    { text: 'Mais Papa est distrait. Il pense déjà au sirop d’érable et aux fraises. Il lit : « Deux tasses de farine. » Il verse deux tasses. Puis, par erreur, il en verse encore deux. Puis encore deux. Le bol déborde! De la farine tombe partout sur le comptoir, sur le plancher et même sur le chat. Pouf! Un nuage blanc monte jusqu’au plafond.',
      svg: svg(cuisine() + bol(200, 205, 1.8) + nuage(200, 120) + nuage(240, 90) + papa(110, 285, 1.2, { face: 'wow', arms: 'up', extra: toque(0, -118, 1.2) }) + emma(310, 285, 1.1, { face: 'laugh', arms: 'point' }) + farine(300, 130, 1.2)) },
    { text: 'Papa éternue : « Atchoum! » Il a de la farine sur le visage, sur la barbe et sur la toque. Emma rit tellement qu’elle doit s’asseoir. « Papa, tu ressembles à un bonhomme de neige! » Noah prend une photo avec le téléphone. « Ne bouge pas! Je vais l’envoyer à Maman! » Papa soupire, puis éclate de rire aussi.',
      svg: svg(cuisine() + papa(200, 285, 1.4, { face: 'wow', arms: 'hips', extra: toque(0, -125, 1.4) }) + circ(200, 160, 22, '#fff', 0, 'opacity=".7"') + emma(80, 285, 1.1, { face: 'laugh', legs: 'sit', arms: 'hold' }) + noah(320, 285, 1.1, { face: 'laugh', arms: 'point' })) },
    { text: 'Pour réparer l’erreur, Papa ajoute du lait. Beaucoup de lait. Puis des œufs. Puis encore de la farine. La pâte devient de plus en plus grosse. Elle remplit le bol, puis le saladier, puis la casserole. « Papa, dit Noah, ça fait assez de crêpes pour toute la rue! » Papa se gratte la tête. « Eh bien… on fera des crêpes pour tout le monde. »',
      svg: svg(cuisine() + bol(130, 205, 1.6, '#f6e3b0') + bol(220, 205, 1.3, '#f6e3b0') + bol(300, 205, 1.1, '#f6e3b0') + papa(130, 285, 1.1, { face: 'worried', arms: 'think', extra: toque(0, -112, 1.1) }) + noah(320, 285, 1.0, { face: 'wow', arms: 'point' })) },
    { text: 'La poêle est chaude. Papa verse un peu de pâte. Sssss! La crêpe commence à dorer. « Maintenant, il faut la retourner », dit-il. Il prend la poêle d’une main, il fait un grand mouvement du poignet et… hop! La crêpe vole dans les airs. Elle tourne, elle tourne. Les enfants lèvent la tête, les yeux écarquillés.',
      svg: svg(cuisine() + poele(110, 205, 1.6) + papa(120, 285, 1.2, { face: 'happy', arms: 'reach', extra: toque(0, -118, 1.2) }) + crepeV(190, 80, 1.3, -30) + emma(270, 285, 1.1, { face: 'wow', arms: 'up' }) + noah(340, 285, 1.0, { face: 'wow', arms: 'up' }) + path('M150 190 q20 -60 40 -100', 'none', 3, 'stroke="#fff" stroke-dasharray="5 4"')) },
    { text: 'Mais la crêpe ne retombe pas dans la poêle. Elle monte jusqu’au plafond! Splatch! Elle s’y colle et ne bouge plus. Tout le monde la regarde, la bouche ouverte. « Elle est restée collée! » s’écrie Noah. Papa se met à rire. « C’est la première crêpe en orbite! » Emma prend une chaise pour essayer de l’attraper, sans succès.',
      svg: svg(cuisine() + plafond() + crepeV(200, 46, 1.5) + papa(120, 285, 1.2, { face: 'laugh', arms: 'up', extra: toque(0, -118, 1.2) }) + emma(250, 285, 1.1, { face: 'wow', arms: 'up' }) + noah(330, 285, 1.0, { face: 'laugh', arms: 'point' }) + poele(60, 205, 1.1)) },
    { text: 'Après plusieurs crêpes ratées, la cuisine ressemble à un champ de bataille. Il y a de la pâte sur le mur, des taches de lait au sol et des œufs écrasés. Et la dernière crêpe, trop brûlée, ressemble à un disque noir. Papa s’assoit sur une chaise, épuisé. « Je crois que je suis meilleur à pêcher qu’à cuisiner », dit-il.',
      svg: svg(cuisine() + [0, 1, 2].map((i) => circ(80 + i * 130, 150 + (i % 2) * 20, 12, '#f6e3b0', 0)).join('') + papa(200, 285, 1.2, { face: 'sad', legs: 'sit', arms: 'down', extra: toque(0, -118, 1.2) }) + emma(100, 285, 1.0, { face: 'smile', arms: 'hug' }) + noah(310, 285, 1.0, { face: 'smile', arms: 'hug' })) },
    { text: 'Emma sourit et lui prend la main. « Papa, laisse-nous t’aider. On va tout nettoyer ensemble. » Noah ramasse les œufs, Emma essuie le comptoir et Papa passe la vadrouille. Quand tout est propre, ils refont de la pâte, mais cette fois ils suivent bien la recette, étape par étape. Ils font des crêpes minces, rondes et dorées.',
      svg: svg(cuisine() + papa(300, 285, 1.1, { face: 'smile', arms: 'hold', extra: toque(0, -112, 1.1) }) + line(300, 285, 280, 200, '#a8704a', 5) + emma(110, 285, 1.1, { face: 'happy', arms: 'reach' }) + noah(200, 285, 1.0, { face: 'happy', arms: 'hold' }) + sparkle(150, 140, .7) + sparkle(250, 130, .7)) },
    { text: 'Enfin, la table est mise. Au milieu, il y a une montagne de crêpes. Il y a aussi du sirop d’érable et des fraises. Maman rentre de sa promenade et découvre le plat. « Quelle belle surprise! Qui a fait ça? » « C’est nous! répondent les enfants. Papa a fait… une crêpe au plafond! » Maman éclate de rire en regardant le plafond.',
      svg: svg(cuisine() + table(200, 200, 260) + G(200, 200, 1.3, [0, 1, 2, 3].map((i) => ell(0, -4 - i * 6, 26, 6, '#f4c27a', 2.5)).join('') + circ(20, -30, 6, '#e6293f', 2)) + papa(80, 285, 1.1, { face: 'laugh', arms: 'cheer', extra: toque(0, -112, 1.1) }) + emma(310, 285, 1.1, { face: 'laugh', arms: 'cheer' }) + heart(200, 100, .9)) },
  ],
  words: [
    { word: 'le tablier', emoji: '👨‍🍳', def: 'Un vêtement qu’on met devant soi pour ne pas se salir en cuisinant.' },
    { word: 'la pâte', emoji: '🥣', def: 'Le mélange de farine, d’œufs et de lait avant la cuisson.' },
    { word: 'distrait', emoji: '🙃', def: 'Qui ne fait pas attention, parce qu’il pense à autre chose.' },
    { word: 'déborder', emoji: '🌊', def: 'Sortir d’un récipient parce qu’il y a trop de liquide.' },
    { word: 'doré', emoji: '🥇', def: 'De la couleur de l’or, brun-jaune, comme une crêpe bien cuite.' },
    { word: 'la vadrouille', emoji: '🧹', def: 'Un balai avec des fils pour laver le plancher.' },
  ],
  quiz: [
    { q: 'Quel jour Papa fait-il des crêpes?', options: ['Le lundi soir', 'Le dimanche matin', 'Le samedi midi'], answer: 1 },
    { q: 'Quelle erreur Papa fait-il avec la farine?', options: ['Il en verse beaucoup trop', 'Il n’en met pas', 'Il la renverse sur Emma', 'Il oublie le lait'], answer: 0 },
    { q: 'Pourquoi Emma dit-elle que Papa ressemble à un bonhomme de neige?', options: ['Il porte un manteau', 'Il est très froid', 'Il est couvert de farine blanche'], answer: 2 },
    { q: 'Que fait Noah avec le téléphone?', options: ['Il appelle les pompiers', 'Il prend une photo de Papa', 'Il joue à un jeu'], answer: 1 },
    { q: 'Où se retrouve la première crêpe retournée?', options: ['Collée au plafond', 'Sur le plancher', 'Sur la tête du chat', 'Dans la poêle'], answer: 0 },
    { q: 'Comment les enfants aident-ils Papa?', options: ['Ils appellent Maman', 'Ils nettoient et refont de la pâte', 'Ils vont chez le voisin'], answer: 1 },
    { q: 'Qu’est-ce que Papa a de drôle à raconter à Maman?', options: ['Une crêpe est collée au plafond', 'Le chat a mangé la pâte', 'Le four a explosé'], answer: 0 },
  ],
};
