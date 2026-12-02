// le-voyage-d-une-goutte — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, sky, sun, cloud, greyDay, hills, lawn, tree, pine, snowGround, snowflakes, rain, heart, sparkle, motion, kid, adult } from '../livres-en/art/kit.js';
import { water, reeds, rock, umbrella } from '../livres-en/art/kit2.js';

// Goutte: a little drop with a face. s = size, face: happy | wow | sleepy | cold
const goutte = (x, y, s = 1, face = 'happy') => G(x, y, s, path('M0 -50 Q-30 -14 -26 8 Q-24 30 0 32 Q24 30 26 8 Q30 -14 0 -50Z', '#6cc4f4') + path('M-12 -10 q-4 14 6 22', 'none', 4, 'stroke="#d6f1ff"') + (face === 'sleepy' ? path('M-12 0 q4 4 8 0 M4 0 q4 4 8 0', 'none', 2.4) : face === 'cold' ? circ(-8, 0, 2.5, '#3a3f55', 0) + circ(8, 0, 2.5, '#3a3f55', 0) + path('M-6 12 l3 -3 l3 3 l3 -3 l3 3', 'none', 2) : face === 'wow' ? circ(-8, 0, 4, '#fff', 2) + circ(8, 0, 4, '#fff', 2) + circ(-8, 0, 2, '#3a3f55', 0) + circ(8, 0, 2, '#3a3f55', 0) + ell(0, 12, 4, 5, '#2a5a8a', 1.5) : circ(-8, 0, 3, '#3a3f55', 0) + circ(8, 0, 3, '#3a3f55', 0) + path('M-7 10 Q0 18 7 10', 'none', 2.4)) + ell(-14, 8, 4, 2.6, '#ff8fa3', 0, 'opacity=".6"') + ell(14, 8, 4, 2.6, '#ff8fa3', 0, 'opacity=".6"'));
const lac = () => day(335) + hills(150) + water(170) + reeds(50, 180, 1) + reeds(350, 178, 1.1);
const vapeur = (x, y) => [0, 1, 2].map((i) => path(`M${x + i * 28} ${y} q-10 -16 0 -30 q10 -14 0 -30`, 'none', 4, 'stroke="#fff" opacity=".85"')).join('');
const montagnes = () => path('M-5 200 L70 90 L120 140 L180 60 L260 160 L320 100 L405 190 L405 300 L-5 300Z', '#9aa9bd', 3) + path('M180 60 L200 90 L170 96 L160 80Z M70 90 L88 112 L62 116Z', '#fff', 2);
const ruisseau = () => path('M240 160 Q200 190 230 220 Q270 250 220 300 L300 300 Q330 250 290 220 Q260 190 280 160Z', '#6cc4f4', 3);
const fleuve = () => path('M-5 230 Q100 200 200 230 Q300 260 405 220 L405 290 L-5 290Z', '#6cc4f4', 3) + path('M30 250 q10 -6 20 0 t20 0 M230 260 q10 -6 20 0 t20 0', 'none', 2, 'stroke="#fff"');
const mer = () => rect(-5, 180, 410, 125, '#3a86c8', 0) + line(-5, 180, 405, 180, '#3a3f55', 3) + path('M20 220 q10 -8 20 0 t20 0 M200 250 q10 -8 20 0 t20 0 M300 210 q10 -8 20 0 t20 0', 'none', 2.5, 'stroke="#fff" opacity=".8"');

export const book = {
  id: 'le-voyage-d-une-goutte', title: 'Le voyage d’une goutte d’eau', emoji: '💧', level: 3, minutes: 8,
  cover: svg(sky('#79c6f1', '#eaf8ff') + sun(330, 50, 22) + cloud(110, 70, 1.2) + cloud(250, 100, .9) + montagnes() + goutte(200, 250, 1.6, 'happy') + sparkle(280, 170, .8)),
  pages: [
    { text: 'Voici Gouttelette. C’est une toute petite goutte d’eau, ronde et brillante. Elle habite dans un grand lac, entouré de montagnes. Gouttelette flotte avec des millions d’autres gouttes. Elle aime se balancer au rythme des vagues. Mais ce matin, quelque chose de nouveau va se passer : le soleil se lève et chauffe tout le lac.',
      svg: svg(lac() + goutte(200, 250, 1.4, 'happy') + goutte(100, 270, .7, 'happy') + goutte(310, 265, .8, 'sleepy')) },
    { text: 'Le soleil est de plus en plus chaud. Gouttelette sent qu’elle devient légère, très légère. On dirait qu’elle a des ailes! Elle se transforme en un gaz invisible qu’on appelle la vapeur d’eau. « Qu’est-ce qui m’arrive? » s’étonne-t-elle. Elle quitte le lac et monte dans le ciel. Ce phénomène s’appelle l’évaporation.',
      svg: svg(lac() + vapeur(120, 240) + vapeur(250, 230) + goutte(200, 160, 1, 'wow') + sun(330, 50, 24)) },
    { text: 'Gouttelette monte de plus en plus haut. Là-haut, l’air est frais. Elle y rencontre des milliers d’autres gouttes de vapeur. À cause du froid, elles se rapprochent et se collent ensemble. Elles forment de minuscules gouttelettes, qui s’assemblent à leur tour. C’est comme ça que naît un nuage. On appelle cela la condensation.',
      svg: svg(sky('#79c6f1', '#eaf8ff') + cloud(200, 130, 3) + goutte(160, 140, .6, 'happy') + goutte(220, 120, .6, 'happy') + goutte(260, 150, .6, 'wow') + montagnes() + sparkle(60, 60, .7)) },
    { text: 'Le vent pousse le nuage vers les montagnes. Gouttelette est bien au chaud avec ses amies, mais le nuage grossit, et il devient gris et lourd. Les gouttes se serrent les unes contre les autres. « On est trop nombreuses, dit une voisine. Je crois que nous allons tomber! » Gouttelette a un peu peur, mais elle est aussi curieuse.',
      svg: svg(greyDay() + path('M-5 210 L70 120 L120 160 L180 100 L260 180 L320 130 L405 200 L405 300 L-5 300Z', '#8a96aa', 3) + cloud(200, 100, 3.2, '#c9d0da') + goutte(180, 120, .6, 'wow') + goutte(230, 110, .6, 'wow') + motion(60, 90, 3, 30, -1)) },
    { text: 'Plouf! Les gouttes tombent du nuage. C’est la pluie! Gouttelette dégringole avec ses amies. Elle tombe sur la montagne, et il fait très froid. Elle se transforme en flocon de neige. Elle se pose sur le sommet, tout en haut, et elle dort sous un épais manteau blanc. Pendant l’hiver, elle attend, sans bouger.',
      svg: svg(greyDay() + path('M-5 230 L90 100 L150 160 L220 70 L300 170 L360 120 L405 190 L405 300 L-5 300Z', '#e9f0f8', 3) + snowflakes(40, 3) + goutte(200, 210, .9, 'cold') + rain(14, 4)) },
    { text: 'Au printemps, la chaleur revient. La neige fond tout doucement. Gouttelette redevient liquide! Elle glisse entre les pierres, descend la pente et rejoint un petit ruisseau. Elle court et rit avec les autres gouttes. Dans le ruisseau, elle saute sur les cailloux, elle fait des tourbillons. C’est la fonte des neiges.',
      svg: svg(day(335) + montagnes() + ruisseau() + goutte(260, 220, .8, 'happy') + goutte(230, 260, .6, 'happy') + goutte(285, 270, .6, 'wow') + tree(60, 260, 1)) },
    { text: 'Le ruisseau grossit et devient une rivière, puis un grand fleuve large et lent. Gouttelette voit passer des villages, des ponts, des bateaux et des canards. Elle passe même sous la ville de Québec! Des enfants lui font coucou depuis une berge. Elle les salue du mieux qu’elle peut. Le fleuve la berce doucement.',
      svg: svg(day(60) + hills(170) + fleuve() + goutte(200, 240, .8, 'happy') + kid(60, 190, .5, { face: 'happy', arms: 'wave', hs: 'bob', hair: '#c9772a', shirt: '#e6493f' }) + tree(350, 200, .8)) },
    { text: 'Après un long voyage, le fleuve se jette dans l’océan. Gouttelette est émerveillée : l’eau est partout, à perte de vue! L’eau de l’océan est salée. Gouttelette croise des poissons, des baleines et des méduses. Elle se laisse porter par les courants. Mais un jour, le soleil se met à briller de nouveau très fort sur la mer…',
      svg: svg(sky('#79c6f1', '#eaf8ff') + sun(330, 50, 22) + mer() + goutte(200, 240, 1, 'wow') + path('M80 250 q30 -20 60 0 q-10 12 -30 10Z', '#f2994a', 3) + cloud(90, 60, 1)) },
    { text: 'Gouttelette sent à nouveau qu’elle devient légère. Elle monte, monte, monte vers le ciel et redevient vapeur. Elle s’envole encore! Elle a fait un cycle complet : de l’eau liquide à la vapeur, de la vapeur au nuage, du nuage à la pluie ou à la neige, puis de nouveau à l’eau liquide. On appelle ça le cycle de l’eau.',
      svg: svg(sky('#79c6f1', '#eaf8ff') + sun(330, 50, 22) + mer() + vapeur(100, 190) + goutte(150, 100, .8, 'happy') + cloud(240, 80, 1.3) + path('M180 150 q30 -40 70 -30', 'none', 3, 'stroke="#fff" stroke-dasharray="6 4"') + sparkle(300, 120, .8)) },
    { text: 'Ce cycle ne s’arrête jamais. L’eau que tu bois aujourd’hui est peut-être la même qui a coulé dans un ruisseau il y a mille ans. Elle a peut-être traversé un dinosaure, un nuage ou un glacier! Il faut donc en prendre soin et ne pas la gaspiller. Et si tu vois une goutte qui brille sur une feuille, tu peux lui faire un clin d’œil. C’est peut-être Gouttelette!',
      svg: svg(day(335) + lawn(190, '#8ed26c', '#62b04a') + G(200, 220, 1.6, path('M0 40 Q-50 -10 0 -40 Q50 -10 0 40Z', '#69b85f', 3) + path('M0 40 L0 -34', 'none', 2.5, 'stroke="#3f8f4f"')) + goutte(200, 220, .5, 'happy') + kid(310, 285, 1.0, { face: 'laugh', arms: 'wave', hs: 'ponytail', hair: '#7a4a2a', shirt: '#4a90d9' }) + sparkle(240, 160, .8)) },
  ],
  words: [
    { word: 'l’évaporation', emoji: '♨️', def: 'Quand l’eau se transforme en gaz invisible parce qu’il fait chaud.' },
    { word: 'la condensation', emoji: '☁️', def: 'Quand la vapeur d’eau se refroidit et forme de petites gouttes ou un nuage.' },
    { word: 'la vapeur', emoji: '🌫️', def: 'L’eau sous forme de gaz.' },
    { word: 'le ruisseau', emoji: '🏞️', def: 'Un tout petit cours d’eau.' },
    { word: 'le fleuve', emoji: '🌊', def: 'Un très grand cours d’eau qui se jette dans la mer.' },
    { word: 'le cycle', emoji: '🔄', def: 'Une suite d’étapes qui recommence toujours.' },
  ],
  quiz: [
    { q: 'Qu’est-ce qui fait monter Gouttelette dans le ciel?', options: ['Le vent froid', 'Un ballon', 'Un oiseau', 'La chaleur du soleil'], answer: 3 },
    { q: 'Comment se forme un nuage?', options: ['Le vent fabrique de la fumée', 'Des gouttelettes se collent ensemble dans l’air frais', 'La mer se vide dans le ciel'], answer: 1 },
    { q: 'Pourquoi Gouttelette tombe-t-elle du nuage?', options: ['Le nuage est trop lourd', 'Elle saute volontairement', 'Elle a faim', 'Le soleil l’appelle'], answer: 0 },
    { q: 'Que devient Gouttelette sur la montagne en hiver?', options: ['Un lac', 'De la neige', 'Un nuage rose'], answer: 1 },
    { q: 'Où va le ruisseau quand il grossit?', options: ['Il disparaît sous la terre', 'Il monte la montagne', 'Il devient rivière, puis fleuve'], answer: 2 },
    { q: 'Comment appelle-t-on le parcours complet de l’eau?', options: ['La course de l’eau', 'La rivière', 'La pluie', 'Le cycle de l’eau'], answer: 3 },
    { q: 'Pourquoi faut-il prendre soin de l’eau?', options: ['Elle est toujours gratuite', 'Elle circule sans cesse, mais on ne doit pas la gaspiller', 'Elle ne se salit jamais'], answer: 1 },
  ],
};
