// la-tire-collante — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, winterDay, snowGround, snowflakes, pine, bareTree, house, floorRoom, win, table, heart, sparkle, motion, sweat, kid, adult, dog } from '../livres-en/art/kit.js';
import { campfire, logPile } from '../livres-en/art/kit2.js';

const theo = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'spiky', hair: '#6b4329', coat: '#e6493f', hat: '#4a90d9', pom: '#fff', mitts: '#4a90d9', pants: '#34507e', shoes: '#2f3b55', ...o });
const gpa = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bald', hair: '#d4d4dc', beard: '#d4d4dc', glasses: true, coat: '#4a8a3a', hat: '#b03030', pants: '#6b5a44', ...o });
const cousine = (x, y, s, o = {}) => kid(x, y, s, { skin: '#d9a173', hs: 'pigtails', hair: '#2a1d14', coat: '#9b59b6', hat: '#f2c94c', pom: '#fff', mitts: '#f2c94c', pants: '#3a3f55', ...o });
const erabliere = (seed = 1) => winterDay(335) + snowGround(195) + bareTree(40, 205, 1.1, '#7a5236', true) + bareTree(110, 200, .9, '#7a5236', true) + bareTree(350, 205, 1.2, '#7a5236', true) + snowflakes(10, seed);
const cabane = (x, y, s = 1) => G(x, y, s, `<g>${rect(-70, -70, 140, 70, '#b9783e')}${path('M-80 -66 L0 -122 L80 -66Z', '#7a4a2a')}${rect(-14, -44, 28, 44, '#5a3820', 3, 2)}${rect(30, -140, 14, 40, '#8a5a3b')}</g>` + path('M37 -146 q-6 -12 2 -20 q8 -10 0 -22', 'none', 4, 'stroke="#fff" opacity=".8"') + rect(-56, -52, 26, 22, '#ffe9a0', 2.5));
const seau = (x, y, s = 1) => G(x, y, s, path('M-12 -18 L-9 0 L9 0 L12 -18Z', '#a9adb8') + ell(0, -18, 12, 3, '#d0d4dc', 2));
const neige = (x, y, s = 1) => G(x, y, s, ell(0, 0, 34, 8, '#fff', 2.5));
const tire = (x, y, s = 1) => G(x, y, s, path('M-30 0 q10 -10 20 0 t20 0 t20 0', 'none', 8, 'stroke="#e0a02a"') + path('M-30 0 q10 -10 20 0 t20 0 t20 0', 'none', 3, 'stroke="#f7c455"'));
const baton = (x, y, s = 1, rot = 0) => G(x, y, s, line(0, 0, 0, -50, '#c98f5c', 5) + ell(0, -56, 7, 18, '#e0a02a', 2.5) , false, rot);
const sirop = (x, y, s = 1) => G(x, y, s, path('M-10 -26 L-12 0 L12 0 L10 -26Z', '#e9f6ff', 2.5) + rect(-10, -16, 20, 14, '#c9761a', 0) + rect(-8, -32, 16, 6, '#a8704a', 2, 2));
const gouttes = (x, y) => [0, 1, 2].map((i) => path(`M${x + i * 14} ${y} q-4 7 0 9 q4 -2 0 -9Z`, '#f7c455', 1.5)).join('');

export const book = {
  id: 'la-tire-collante', title: 'La tire collante', emoji: '🍁', level: 2, minutes: 8,
  cover: svg(erabliere() + cabane(110, 215, 1.1) + neige(280, 280, 1.4) + tire(280, 274, 1.2) + theo(200, 285, 1.2, { face: 'wow', arms: 'cheer' }) + sparkle(280, 120, .9)),
  pages: [
    { text: 'C’est le mois de mars. Théo et sa cousine Inès vont à la cabane à sucre de leur grand-père. Le soleil brille sur la neige et l’air sent le sirop chaud. « Pépère nous attend! » crie Théo en sautant de joie. Dans la cabane, de la vapeur sort de la cheminée. Le grand-père a préparé une surprise pour les enfants.',
      svg: svg(erabliere() + cabane(280, 215, 1.2) + theo(110, 285, 1.1, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + cousine(190, 285, 1.1, { face: 'happy', arms: 'wave' }) + path('M250 80 q-6 -10 2 -18', 'none', 3, 'stroke="#fff"')) },
    { text: '« Aujourd’hui, on va faire de la tire sur la neige! » annonce Pépère. Il montre une grande casserole de sirop d’érable qui bout. Il a aussi préparé un long banc de neige propre, juste devant la cabane. « Quand le sirop est assez chaud, je le verse sur la neige. Il devient de la tire, molle et sucrée. Et vous l’enroulez sur un bâton. »',
      svg: svg(erabliere(2) + cabane(100, 205, 1.0) + gpa(230, 285, 1.1, { face: 'happy', arms: 'point' }) + neige(300, 278, 1.6) + seau(330, 262, 1) + theo(160, 285, 1.1, { face: 'wow' }) + cousine(70, 290, 1, { face: 'wow' })) },
    { text: 'Pépère verse le sirop doré sur la neige. Splouch! Il se fige tout de suite en longs rubans jaunes. « À mon tour! » dit Inès. Elle prend un bâton et enroule une belle tire, bien régulière. Elle la goûte. « Mmm, c’est tellement bon! » Le sirop fond dans sa bouche. Elle a du sucre sur le nez.',
      svg: svg(erabliere(3) + neige(220, 275, 1.8) + tire(220, 268, 1.5) + gpa(110, 285, 1.1, { face: 'happy', arms: 'point' }) + cousine(320, 285, 1.1, { face: 'laugh', arms: 'hold', extra: baton(0, -42, .8) }) + gouttes(210, 240)) },
    { text: 'Théo, lui, est trop pressé. Il ne veut pas attendre que la tire refroidisse. Il l’attrape à pleines mitaines! « Théo, attention! » crie Pépère. Trop tard. La tire chaude et collante s’agrippe à ses mitaines, puis à son manteau. Théo essaie de la secouer, mais elle s’étire comme une grosse chenille jaune.',
      svg: svg(erabliere(4) + neige(300, 278, 1.2) + theo(190, 285, 1.3, { face: 'wow', arms: 'cheer', extra: tire(0, -60, 1.2) }) + path('M150 190 q10 -10 20 0 t20 0 t20 0', 'none', 6, 'stroke="#e0a02a"') + gpa(80, 285, 1.1, { face: 'worried', arms: 'reach' }) + sweat(215, 160, 1)) },
    { text: 'Théo secoue la main gauche. La tire colle à la main droite. Il tape ses mains l’une contre l’autre. Maintenant, ses deux mitaines sont collées ensemble! Inès éclate de rire. « Tu ressembles à une momie! » Théo aussi se met à rire. « Aide-moi, Inès! » Elle tire sur la mitaine, mais la tire lui colle aux doigts à elle aussi.',
      svg: svg(erabliere(5) + theo(150, 285, 1.3, { face: 'laugh', arms: 'hug' }) + cousine(260, 285, 1.3, { face: 'laugh', arms: 'reach' }) + path('M180 200 q30 -14 60 0', 'none', 7, 'stroke="#e0a02a"') + path('M180 200 q30 -14 60 0', 'none', 2.5, 'stroke="#f7c455"') + sparkle(210, 150, .7)) },
    { text: 'Ils essaient de plus en plus fort. Théo recule, Inès avance, et tous les deux trébuchent. Ils tombent dans la neige molle, les pieds en l’air! Pépère se frotte les yeux de rire. « Les enfants, les enfants… calmez-vous, dit-il. Venez ici. Je connais un truc pour la tire collante. »',
      svg: svg(erabliere(6) + theo(150, 270, 1.1, { face: 'laugh', arms: 'up', legs: 'jump', rot: 0 }) + cousine(260, 290, 1.1, { face: 'laugh', arms: 'cheer', legs: 'sit' }) + gpa(350, 285, 1.1, { face: 'laugh', arms: 'point' }) + neige(200, 290, 1.5) + motion(100, 250, 3, 18, 1)) },
    { text: 'Pépère les amène dans la cabane. Il remplit un grand bol de neige propre. « La tire a peur du froid, explique-t-il. Elle durcit quand elle est froide. Plongez vos mains dans la neige. » Théo et Inès font ce qu’il dit. Au bout de quelques minutes, la tire devient dure et cassante. Crac! Elle se détache en petits morceaux.',
      svg: svg(floorRoom('#d8a76a', '#9c6a40', 215) + win(20, 30, 90, 70, winterDay(300)) + table(250, 205, 200) + G(250, 205, 1.4, path('M-20 -18 Q0 6 20 -18Z', '#e9f2fa', 3) + ell(0, -18, 20, 5, '#fff', 2)) + theo(130, 285, 1.1, { face: 'smile', arms: 'hold' }) + gpa(350, 285, 1.1, { face: 'happy', arms: 'point' })) },
    { text: 'Les mains enfin libres, Théo respire. « Merci, Pépère! Je ne touche plus à la tire chaude! » Pépère rit encore. « Une leçon vaut mille avertissements », dit-il. Puis il sert à chacun une assiette de crêpes, de jambon et d’œufs dans le sirop. Sur la table, il y a aussi des cornichons et des beignes. Les enfants mangent comme des ogres.',
      svg: svg(floorRoom('#d8a76a', '#9c6a40', 215) + win(20, 30, 90, 70, winterDay(300)) + table(220, 200, 280) + circ(150, 190, 22, '#f7c455', 3) + circ(220, 190, 22, '#f2c94c', 3) + circ(290, 190, 22, '#f7c455', 3) + sirop(190, 172, 1) + theo(110, 285, 1.1, { face: 'laugh', arms: 'hold' }) + cousine(330, 285, 1.1, { face: 'laugh', arms: 'hold' })) },
    { text: 'Après le repas, on joue de la musique à la cabane. Un vieux monsieur joue du violon, et un autre fait danser des cuillères sur ses genoux. Théo et Inès dansent le reel. Ils frappent du pied et tournent. Pépère bat la mesure avec sa main propre et sans tire. « C’est ça, la cabane à sucre! » lance-t-il.',
      svg: svg(floorRoom('#d8a76a', '#9c6a40', 215) + theo(130, 285, 1.1, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + cousine(220, 285, 1.1, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + gpa(320, 285, 1.1, { face: 'laugh', arms: 'up' }) + G(60, 140, 1, path('M0 0 q-10 -30 4 -40 q16 8 4 40Z', '#a8704a', 3) + line(-16, -38, 40, -10, '#c98f5c', 3)) + sparkle(200, 90, .8) + sparkle(280, 110, .6)) },
    { text: 'Quand le soleil se couche, Pépère donne un petit pot de sirop à chacun. Théo met le sien précieusement dans son sac. « Pépère, l’année prochaine, je ferai la tire avec les doigts bien propres! » promet-il. Inès ajoute : « Et moi, je prendrai ma photo avant que ça colle! » Ils rentrent chez eux avec un grand sourire… et un peu de sucre dans les cheveux.',
      svg: svg(sky2() + snowGround(195, true) + cabane(300, 215, 1.0) + theo(130, 285, 1.1, { face: 'happy', arms: 'hold', extra: sirop(0, -44, 1) }) + cousine(210, 285, 1.1, { face: 'happy', arms: 'hold', extra: sirop(0, -44, 1) }) + gpa(60, 285, 1.1, { face: 'happy', arms: 'wave' }) + heart(170, 120, .8)) },
  ],
  words: [
    { word: 'la cabane à sucre', emoji: '🏠', def: 'L’endroit où l’on fait bouillir la sève d’érable pour faire du sirop.' },
    { word: 'le sirop d’érable', emoji: '🍁', def: 'Un sirop doré et sucré fait avec l’eau des érables.' },
    { word: 'la tire', emoji: '🍯', def: 'Du sirop d’érable très chaud versé sur la neige, qui devient un bonbon mou.' },
    { word: 'collant', emoji: '🫠', def: 'Qui s’attache et ne se détache pas facilement.' },
    { word: 'une mitaine', emoji: '🧤', def: 'Un gant chaud qui couvre toute la main.' },
    { word: 'trébucher', emoji: '🤸', def: 'Perdre l’équilibre en marchant et presque tomber.' },
  ],
  quiz: [
    { q: 'Où vont Théo et Inès?', options: ['À la plage', 'À la cabane à sucre de Pépère', 'Au zoo', 'À l’école'], answer: 1 },
    { q: 'Comment fait-on la tire sur la neige?', options: ['On fait cuire des œufs', 'On gèle du jus', 'On verse le sirop chaud sur la neige', 'On mélange du sucre et de l’eau'], answer: 2 },
    { q: 'Pourquoi Théo se retrouve-t-il avec de la tire collée partout?', options: ['Il est tombé dans le bol', 'Inès lui a lancé la tire', 'Il a mangé trop de tire', 'Il a pris la tire trop chaude avec ses mitaines'], answer: 3 },
    { q: 'Que dit Inès quand Théo est collé?', options: ['Il est très fort', 'Il ressemble à une momie', 'Il a un beau manteau'], answer: 1 },
    { q: 'Quel truc Pépère connaît-il pour décoller la tire?', options: ['Plonger les mains dans la neige froide', 'Les laver à l’eau chaude', 'Les essuyer avec une serviette', 'Attendre une heure'], answer: 0 },
    { q: 'Qu’est-ce que Théo promet à la fin?', options: ['De ne plus revenir', 'De ne plus toucher à la tire chaude', 'De manger plus de crêpes'], answer: 1 },
  ],
};
function sky2() { return rect(0, 0, 400, 300, '#f7b680', 0) + circ(110, 160, 40, '#ffd89a', 0); }
