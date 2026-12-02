// les-pommes-de-mamie — storybook, niveau 1 (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, fg, house, floorRoom, win, table, heart, sparkle, motion, sweat, kid, adult, sky, hills, bush } from '../livres-en/art/kit.js';
import { basket, apple, crate } from '../livres-en/art/kit2.js';

const jules = (x, y, s, o = {}) => kid(x, y, s, { skin: '#d9a173', hs: 'curly', hair: '#2a1d14', shirt: '#f2994a', pants: '#34507e', ...o });
const mamie = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bun', hair: '#d4d4dc', glasses: true, shirt: '#9b59b6', dress: true, ...o });
const fermier = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'short', hair: '#6b4329', beard: '#6b4329', shirt: '#4a8a3a', pants: '#6b5a44', hat: '#c9a45a', ...o });
const AUT = ['#d9534f', '#f2994a', '#e0b030'];
const verger = (bg = day(335)) => bg + lawn(190, '#a8cf62', '#86b84a', '#d3dca0', '#bcd27e', '#6f9a3a');
const pommier = (x, y, s = 1, n = 7, c = '#e6493f') => tree(x, y, s, '#86b84a', '#b3d86e') + Array.from({ length: n }, (_, i) => apple(x + (-34 + ((i * 29) % 64)) * s, y - (45 + ((i * 17) % 50)) * s, .7 * s, i % 3 === 0 ? c : i % 3 === 1 ? '#7cc36a' : '#f2c94c')).join('');
const echelle = (x, y, s = 1) => G(x, y, s, path('M-16 0 L-8 -130 M16 0 L8 -130', 'none', 6, 'stroke="#c98f5c"') + [-20, -50, -80, -110].map((yy) => line(-13 + (yy + 20) * -0.02, yy, 13 - (yy + 20) * -0.02, yy, '#c98f5c', 5)).join(''));
const tarte = (x, y, s = 1, cuite = true) => G(x, y, s, ell(0, 0, 42, 12, '#d6a050') + ell(0, -6, 38, 10, cuite ? '#e0a64a' : '#e8c987') + path('M-30 -10 L30 -2 M-30 -2 L30 -10 M-20 -14 L20 4 M-20 4 L20 -14', 'none', 3, 'stroke="#c8873a"') + ell(0, -8, 38, 10, 'none', 3));
const cuisine = () => floorRoom('#fbe7c6', '#d9a877', 215) + rect(40, 50, 120, 14, '#c98f5c', 3, 3) + circ(70, 40, 10, '#e6493f', 2.5) + circ(100, 40, 10, '#4a90d9', 2.5) + circ(130, 40, 10, '#f2c94c', 2.5);
const ver = (x, y) => circ(x, y, 3, '#c9d98a', 1.5) + circ(x + 6, y, 3, '#c9d98a', 1.5) + circ(x + 12, y, 3.5, '#c9d98a', 1.5);
const folles = (seed = 1) => [0, 1, 2, 3, 4].map((i) => path(`M${60 + i * 70} ${40 + (i % 2) * 20} q8 6 0 14 q-8 -6 0 -14Z`, AUT[i % 3], 1.5)).join('');

export const book = {
  id: 'les-pommes-de-mamie', title: 'Les pommes de Mamie', emoji: '🍎', level: 1, minutes: 5,
  cover: svg(verger() + pommier(90, 215, 1.4) + pommier(330, 210, 1.3) + jules(170, 292, 1.4, { face: 'laugh', arms: 'up' }) + basket(240, 288, 1.7, apple(-8, -26, 1) + apple(8, -26, 1, '#7cc36a') + apple(0, -34, 1, '#f2c94c')) + heart(200, 100, 1.1)),
  pages: [
    { text: 'C’est l’automne. Les feuilles sont rouges et jaunes. Jules va chez Mamie. Mamie l’attend devant sa maison. Elle a un grand panier. Elle dit : « Aujourd’hui, on va au verger! » Jules saute de joie. Il adore les pommes.',
      svg: svg(verger() + house(300, 200, .9) + tree(60, 205, 1.1, '#e0963a', '#f2c46a') + folles() + mamie(230, 292, 1.35, { face: 'laugh', arms: 'wave' }) + basket(180, 290, 1.3) + jules(100, 292, 1.3, { face: 'laugh', arms: 'cheer', legs: 'jump' })) },
    { text: 'Le verger est grand. Il y a des rangées et des rangées de pommiers. Les pommes sont rouges, vertes et jaunes. Elles pendent aux branches. Jules ouvre la bouche. Il dit : « Wow! Que de pommes! » Mamie sourit.',
      svg: svg(verger() + pommier(60, 200, .9, 8) + pommier(170, 205, 1.1, 8) + pommier(300, 200, .9, 8) + jules(110, 292, 1.5, { face: 'wow', arms: 'up' }) + mamie(300, 292, 1.35, { face: 'smile', arms: 'wave' }) + sparkle(220, 90, 1.2)) },
    { text: 'Jules cueille une pomme rouge. Elle est basse. Il la tire doucement. Crac! La pomme vient. Il la met dans le panier. Il en cueille une autre. Puis une autre. Le panier se remplit petit à petit.',
      svg: svg(verger() + pommier(120, 215, 1.8, 10) + jules(220, 292, 1.5, { face: 'happy', arms: 'reach' }) + basket(310, 290, 1.5, apple(-8, -26, 1) + apple(8, -26, 1, '#7cc36a')) + apple(190, 170, 1)) },
    { text: 'Il y a une belle pomme tout en haut. Jules ne peut pas l’attraper. Il saute. Il saute encore. Il est trop petit! Mamie apporte une échelle. Elle dit : « Monte doucement. Je tiens l’échelle. » Jules monte, un, deux, trois…',
      svg: svg(verger() + pommier(150, 225, 2.1, 9) + echelle(250, 292, 1.5) + jules(245, 190, .9, { face: 'worried', arms: 'up' }) + mamie(320, 292, 1.35, { face: 'smile', arms: 'reach' }) + sweat(200, 80, 1)) },
    { text: 'Jules cueille la belle pomme. Elle est grosse et rouge! Il la montre à Mamie. Mamie dit : « Bravo, mon grand! » Jules est fier. Il regarde le verger d’en haut. Il voit des gens. Il voit un tracteur. Il voit un lapin!',
      svg: svg(verger() + pommier(130, 225, 2.1, 9) + echelle(250, 292, 1.5) + apple(250, 90, 2.0) + jules(245, 180, .9, { face: 'laugh', arms: 'up' }) + mamie(330, 292, 1.35, { face: 'laugh', arms: 'wave' }) + heart(300, 90, 1) + sparkle(290, 130, 1)) },
    { text: 'Jules descend. Il croque dans sa pomme. Crounch! Elle est sucrée et juteuse. Le jus coule sur son menton. Mamie rit. Elle lui donne un mouchoir. Jules dit : « C’est la meilleure pomme du monde! »',
      svg: svg(verger() + pommier(60, 205, 1.1, 6) + jules(170, 292, 1.6, { face: 'laugh', arms: 'hold' }) + apple(190, 222, 1.3) + mamie(300, 292, 1.35, { face: 'laugh', arms: 'reach' }) + rect(268, 190, 22, 16, '#fff', 2.5, 2) + heart(220, 90, 1.2)) },
    { text: 'Puis Jules voit un ver dans une pomme. Il fait : « Beurk! » Mamie dit : « Ce n’est pas grave. Le ver aime les pommes, lui aussi! » Jules rit. Il pose la pomme dans l’herbe, pour le ver. Il est gentil.',
      svg: svg(verger() + pommier(320, 210, 1.3, 5) + apple(160, 262, 3.0) + ver(158, 255) + jules(80, 292, 1.5, { face: 'wow', arms: 'point' }) + mamie(280, 292, 1.35, { face: 'laugh', arms: 'reach' }) + sparkle(190, 150, 1)) },
    { text: 'Le panier est plein. Il est très lourd. Jules et Mamie le portent ensemble. Ils vont payer le fermier. Il a une grande moustache. Il dit : « Merci! Bonne tarte! » Il leur donne aussi une bouteille de jus de pomme.',
      svg: svg(verger() + rect(250, 160, 130, 40, '#c98f5c', 3, 3) + crate(270, 200, 1) + crate(320, 200, 1) + apple(270, 168, 1) + fermier(305, 292, 1.35, { face: 'laugh', arms: 'wave' }) + basket(130, 290, 1.7, apple(-10, -26, 1) + apple(8, -26, 1, '#7cc36a') + apple(0, -34, 1) + apple(-18, -30, 1, '#f2c94c')) + jules(60, 292, 1.2, { face: 'happy', arms: 'carry' }) + mamie(190, 292, 1.2, { face: 'smile', arms: 'carry' })) },
    { text: 'À la maison, Mamie sort la farine, le beurre et le sucre. Jules lave les pommes. Mamie les coupe en petits morceaux. Jules met les morceaux dans le plat. Il met de la cannelle. Ça sent si bon!',
      svg: svg(cuisine() + table(210, 205, 230) + ell(160, 205, 22, 6, '#fff', 2.5) + apple(150, 195, .9) + apple(175, 196, .9, '#7cc36a') + ell(260, 200, 28, 8, '#d6a050', 2.5) + jules(110, 292, 1.3, { face: 'happy', arms: 'reach' }) + mamie(310, 292, 1.35, { face: 'laugh', arms: 'reach' }) + heart(210, 70, 1)) },
    { text: 'La tarte cuit dans le four. Bientôt, elle est dorée. Mamie la sort. Elle la met sur la table. Jules et Mamie mangent chacun une grosse pointe. « Miam! dit Jules. Merci, Mamie. J’aime les pommes! » Mamie dit : « Et moi, j’aime Jules! »',
      svg: svg(cuisine() + table(200, 205, 250) + tarte(200, 200, 1.6) + path('M190 170 q-6 -10 0 -18 M210 168 q-6 -10 0 -18', 'none', 3, 'stroke="#cfd6e0"') + jules(100, 292, 1.35, { face: 'laugh', arms: 'up' }) + mamie(320, 292, 1.35, { face: 'laugh', arms: 'up' }) + heart(200, 70, 1.4) + heart(150, 90, .9) + sparkle(60, 100, 1)) },
  ],
  words: [
    { word: 'le verger', emoji: '🌳', def: 'Un grand champ plein d’arbres qui donnent des fruits.' },
    { word: 'cueillir', emoji: '🧺', def: 'Prendre un fruit ou une fleur sur la plante.' },
    { word: 'une échelle', emoji: '🪜', def: 'Elle sert à monter pour atteindre un endroit haut.' },
    { word: 'juteux', emoji: '💦', def: 'Qui a beaucoup de jus.' },
    { word: 'un fermier', emoji: '👨‍🌾', def: 'Une personne qui s’occupe d’une ferme.' },
    { word: 'la cannelle', emoji: '🥮', def: 'Une épice brune qui sent bon dans les desserts.' },
  ],
  quiz: [
    { q: 'Où Mamie emmène-t-elle Jules?', options: ['Au verger', 'Au zoo', 'À l’école'], answer: 0 },
    { q: 'De quelles couleurs sont les pommes?', options: ['Rouges, vertes et jaunes', 'Seulement bleues', 'Noires et blanches'], answer: 0 },
    { q: 'Pourquoi Jules a-t-il besoin d’une échelle?', options: ['La pomme est trop haute', 'Il veut jouer', 'Il a perdu son panier'], answer: 0 },
    { q: 'Qui tient l’échelle?', options: ['Le fermier', 'Mamie', 'Personne'], answer: 1 },
    { q: 'Que fait Jules quand il voit un ver dans la pomme?', options: ['Il pose la pomme dans l’herbe', 'Il mange la pomme', 'Il se met à pleurer'], answer: 0 },
    { q: 'Que fait-on avec les pommes à la maison?', options: ['Une soupe', 'Une tarte', 'Une pizza'], answer: 1 },
    { q: 'Qu’est-ce que Jules dit à Mamie à la fin?', options: ['Merci, Mamie. J’aime les pommes!', 'Je veux un autre jeu!', 'Je n’ai plus faim.'], answer: 0 },
  ],
};
