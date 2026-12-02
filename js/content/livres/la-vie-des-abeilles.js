// la-vie-des-abeilles — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, bush, flower, fg, cloud, heart, sparkle, motion, kid, adult } from '../livres-en/art/kit.js';
import { crate } from '../livres-en/art/kit2.js';

const rosalie = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'ponytail', hair: '#c9772a', shirt: '#fff', pants: '#34507e', hat: '#f2f2e6', ...o });
const papi = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bald', hair: '#d4d4dc', beard: '#d4d4dc', glasses: true, shirt: '#fff', pants: '#e8e8dc', hat: '#f2f2e6', ...o });
// bee: s = size; flip; kind 'ouvriere' | 'reine' (crown) | 'faux'
const abeille = (x, y, s = 1, kind = 'ouvriere', flip = false) => G(x, y, s, ell(-12, -16, 14, 10, '#fff', 2, 'opacity=".85" transform="rotate(-25 -12 -16)"') + ell(2, -18, 14, 10, '#fff', 2, 'opacity=".85" transform="rotate(10 2 -18)"') + ell(0, 0, 20, 13, '#ffd84d', 3) + path('M-6 -12 q-4 12 0 24 M4 -12 q-4 12 0 24 M12 -10 q-4 10 0 20', 'none', 5, 'stroke="#3a3f55"') + circ(-20, -2, 9, '#3a3f55', 3) + circ(-23, -4, 2, '#fff', 0) + path('M-24 -10 q-4 -8 -10 -8', 'none', 2) + (kind === 'reine' ? path('M-26 -12 l4 -8 l4 6 l4 -8 l4 8Z', '#ffd84d', 2) : '') + path('M20 0 l8 2', 'none', 3), flip);
const ruche = (x, y, s = 1) => G(x, y, s, shadowR() + rect(-34, -20, 68, 20, '#f4f0e0', 3, 2) + rect(-34, -40, 68, 20, '#e8dcc0', 3, 2) + rect(-34, -60, 68, 20, '#f4f0e0', 3, 2) + path('M-40 -60 L0 -80 L40 -60Z', '#c98f5c', 3) + rect(-10, -16, 20, 8, '#3a3f55', 0, 3));
const shadowR = () => ell(0, 0, 44, 5, '#2a3a2a', 0, 'opacity=".2"');
const rayon = (x, y, s = 1, miel = true) => G(x, y, s, [[0, 0], [24, 0], [48, 0], [12, 21], [36, 21], [0, 42], [24, 42], [48, 42]].map(([px, py], i) => path(`M${px} ${py - 14} l12 7 v14 l-12 7 l-12 -7 v-14Z`, miel && i % 3 !== 1 ? '#f7a928' : '#f6d27a', 2.5)).join(''));
const fleurs = (seed = 1) => [0, 1, 2, 3, 4, 5].map((i) => flower(30 + i * 64, 260 + (i % 2) * 14, ['#ff7aa8', '#ffd84d', '#c06cf0'][i % 3])).join('');
const pot = (x, y, s = 1) => G(x, y, s, path('M-16 0 L-14 -34 L14 -34 L16 0Z', '#f7a928', 3) + rect(-16, -42, 32, 8, '#a8704a', 2.5, 2) + rect(-10, -26, 20, 14, '#fff3c4', 0));
const jardin = (seed = 1) => day(335) + lawn(190, '#a8d86a', '#7cb54a') + tree(40, 200, 1) + fg();
const danse = (x, y) => path(`M${x - 30} ${y} q15 -20 30 0 q15 20 30 0 M${x} ${y} l0 -30`, 'none', 3, 'stroke="#3a3f55" stroke-dasharray="5 4"');
const pollen = (x, y) => [0, 1, 2].map((i) => circ(x + i * 5 - 5, y + (i % 2) * 4, 3, '#ff9a3c', 1.5)).join('');

export const book = {
  id: 'la-vie-des-abeilles', title: 'La vie des abeilles', emoji: '🐝', level: 3, minutes: 8,
  cover: svg(jardin() + fleurs() + ruche(110, 232, 1.4) + abeille(250, 140, 1.8) + abeille(300, 190, 1.1, 'ouvriere', true) + rosalie(200, 285, 1.0, { face: 'wow', arms: 'point' }) + sparkle(320, 110, .8)),
  pages: [
    { text: 'Pendant les vacances, Rosalie rend visite à son grand-père. Papi est apiculteur : il s’occupe d’abeilles. Au fond du jardin, il y a des ruches blanches, qui ressemblent à de petites maisons. On entend un doux bourdonnement : « Bzzzz, bzzzz! » Rosalie est un peu nerveuse. « Elles piquent, les abeilles, Papi? » demande-t-elle. « Seulement si elles ont peur », répond-il.',
      svg: svg(jardin() + fleurs() + ruche(100, 240, 1.3) + ruche(180, 245, 1.3) + papi(290, 285, 1.1, { face: 'smile', arms: 'point' }) + rosalie(220, 290, 1.0, { face: 'worried', arms: 'hold' })) },
    { text: 'Papi aide Rosalie à enfiler une grande veste blanche avec un chapeau et un voile. « Voilà, tu es protégée », dit-il. Ils s’approchent doucement d’une ruche. Papi enlève le couvercle. Rosalie voit des centaines d’abeilles qui marchent sur des cadres de cire. « Wow! Elles sont si nombreuses! » Papi sourit. « Il y en a plus de vingt mille dans cette ruche. »',
      svg: svg(jardin(2) + ruche(130, 240, 1.4) + papi(260, 285, 1.1, { face: 'smile', arms: 'point' }) + rosalie(340, 290, 1.0, { face: 'wow', arms: 'hold' }) + abeille(120, 130, .8) + abeille(160, 120, .6, 'ouvriere', true) + abeille(100, 90, .6)) },
    { text: 'Dans une ruche, chaque abeille a un travail. Il y a trois sortes d’abeilles. La reine est la plus grosse. Elle pond jusqu’à deux mille œufs par jour! Les ouvrières sont des femelles : elles nettoient, nourrissent les bébés, fabriquent le miel et défendent la ruche. Les faux-bourdons sont des mâles. Leur rôle est de s’accoupler avec la reine.',
      svg: svg(rect(0, 0, 400, 300, '#f7e0a0', 0) + rayon(150, 120, 2.4) + abeille(90, 240, 1.7, 'reine') + abeille(220, 250, 1.4, 'ouvriere') + abeille(310, 240, 1.4, 'faux', true) + sparkle(90, 190, .7)) },
    { text: 'Les ouvrières sortent de la ruche pour butiner. Elles volent de fleur en fleur et boivent le nectar, un liquide sucré qu’on trouve au cœur des fleurs. Elles récoltent aussi le pollen, une poudre jaune. Elles la transportent sur leurs pattes arrière, dans de petites « corbeilles ». Une abeille visite des centaines de fleurs par jour!',
      svg: svg(jardin(4) + fleurs() + abeille(130, 220, 1.6) + pollen(122, 238) + abeille(240, 200, 1.3, 'ouvriere', true) + abeille(320, 235, 1.2) + flower(250, 262, '#ffd84d') + heart(190, 120, .6)) },
    { text: 'Quand une abeille trouve un champ de fleurs, elle rentre à la ruche et fait une danse spéciale. Elle tourne en dessinant un huit, en remuant son corps. Cette danse dit aux autres où se trouvent les fleurs! Si elle danse vers le haut, c’est en direction du soleil. Les scientifiques appellent ça « la danse frétillante ». C’est une vraie langue d’abeille.',
      svg: svg(rect(0, 0, 400, 300, '#f7e0a0', 0) + rayon(40, 100, 2) + danse(240, 180) + abeille(240, 180, 1.6) + abeille(110, 230, 1, 'ouvriere') + abeille(330, 230, 1, 'ouvriere', true) + abeille(200, 250, 1, 'ouvriere') + sparkle(300, 100, .7)) },
    { text: 'De retour à la ruche, l’ouvrière dépose le nectar dans les alvéoles, de petites cases de cire en forme d’hexagone. D’autres abeilles battent des ailes pour faire évaporer l’eau du nectar. Il épaissit, devient du miel, et elles le couvrent d’un couvercle de cire. Le miel est la réserve de nourriture pour l’hiver. Une abeille fait seulement une cuillère de miel dans toute sa vie!',
      svg: svg(rect(0, 0, 400, 300, '#f7e0a0', 0) + rayon(110, 80, 3, true) + abeille(110, 250, 1.3, 'ouvriere') + abeille(280, 240, 1.3, 'ouvriere', true) + pot(330, 150, 1.4)) },
    { text: 'Papi sort un cadre rempli de miel. « Regarde, Rosalie, on en récolte un peu. » Il gratte la cire avec un couteau chaud, puis il met le cadre dans une grosse machine qui tourne. Le miel coule en filets dorés. Papi laisse une bonne partie du miel aux abeilles, pour qu’elles aient assez de nourriture pour l’hiver. « Il faut toujours en laisser! »',
      svg: svg(rect(0, 0, 400, 300, '#fbe7c6', 0) + rect(0, 215, 400, 85, '#c98f5c', 0) + line(0, 215, 400, 215, '#3a3f55', 3) + rayon(150, 100, 2.2) + path('M200 190 q-4 14 0 26 q4 -10 0 -26Z', '#f7a928', 2) + pot(110, 215, 1.4) + papi(310, 285, 1.1, { face: 'happy', arms: 'point' }) + rosalie(220, 290, 1.0, { face: 'wow', arms: 'hold' })) },
    { text: 'Rosalie goûte un peu de miel sur une cuillère. Il est doux, parfumé et collant. « Mmm! Ça goûte les fleurs! » dit-elle. Papi lui explique pourquoi les abeilles sont si importantes. « Sans elles, il y aurait beaucoup moins de pommes, de bleuets, de fraises ou de concombres. Les abeilles transportent le pollen d’une fleur à l’autre. Les plantes ont besoin de ça pour faire des fruits. »',
      svg: svg(rect(0, 0, 400, 300, '#fbe7c6', 0) + rect(0, 215, 400, 85, '#c98f5c', 0) + line(0, 215, 400, 215, '#3a3f55', 3) + pot(120, 215, 1.4) + G(300, 215, 1.2, circ(-16, -14, 12, '#e6493f', 3) + circ(10, -10, 10, '#4a90d9', 3) + circ(26, -18, 8, '#9b59b6', 3)) + rosalie(200, 290, 1.1, { face: 'laugh', arms: 'hold' }) + papi(70, 285, 1.0, { face: 'happy', arms: 'point' })) },
    { text: 'Aujourd’hui, malheureusement, les abeilles sont en danger. Certains produits chimiques les rendent malades. La disparition des fleurs sauvages leur enlève de la nourriture. On peut les aider! « Plante des fleurs dans ton jardin, dit Papi. Surtout des fleurs sauvages. Évite les produits qui tuent les insectes. Et ne chasse pas une abeille : elle fait juste son travail. »',
      svg: svg(jardin(9) + fleurs() + abeille(150, 190, 1.4, 'ouvriere') + abeille(250, 170, 1.2, 'ouvriere', true) + rosalie(320, 290, 1.1, { face: 'smile', arms: 'hold' }) + papi(70, 285, 1.0, { face: 'smile', arms: 'point' }) + heart(200, 110, .8)) },
    { text: 'Avant de partir, Rosalie et Papi plantent ensemble des fleurs près des ruches. Rosalie arrose les plants avec un petit arrosoir. Puis, quand le soleil descend, elle regarde les abeilles qui rentrent à la ruche, une à une, avec leur charge de pollen. « Merci, petites abeilles, dit-elle. Je ne vous ferai plus jamais peur! » Un « bzzz » lui répond, doux comme une chanson.',
      svg: svg(sky2() + lawn(200, '#7fbf5a', '#4f9a43') + ruche(110, 240, 1.3) + fleurs() + rosalie(270, 290, 1.1, { face: 'laugh', arms: 'wave' }) + papi(340, 285, 1.0, { face: 'happy', arms: 'wave' }) + abeille(160, 160, 1) + abeille(215, 130, .9, 'ouvriere', true) + sparkle(250, 100, .7)) },
  ],
  words: [
    { word: 'un apiculteur', emoji: '🧑‍🌾', def: 'Une personne qui s’occupe des abeilles et récolte le miel.' },
    { word: 'la ruche', emoji: '🏠', def: 'La maison des abeilles.' },
    { word: 'butiner', emoji: '🌼', def: 'Aller de fleur en fleur pour récolter le nectar et le pollen.' },
    { word: 'le nectar', emoji: '🍯', def: 'Un liquide sucré qu’on trouve dans les fleurs.' },
    { word: 'le pollen', emoji: '🟡', def: 'Une fine poudre jaune des fleurs qui aide les plantes à faire des fruits.' },
    { word: 'la cire', emoji: '🕯️', def: 'La matière que les abeilles fabriquent pour construire leurs alvéoles.' },
  ],
  quiz: [
    { q: 'Que fait Papi?', options: ['Il s’occupe d’abeilles', 'Il vend des fleurs', 'Il fabrique des bougies', 'Il pêche'], answer: 0 },
    { q: 'Que fait la reine dans la ruche?', options: ['Elle fabrique le miel', 'Elle pond des œufs', 'Elle récolte le pollen', 'Elle défend la ruche'], answer: 1 },
    { q: 'Qu’est-ce que les ouvrières récoltent sur les fleurs?', options: ['De l’eau et de la terre', 'Des feuilles', 'Du nectar et du pollen'], answer: 2 },
    { q: 'À quoi sert la danse d’une abeille?', options: ['À faire peur aux ennemis', 'À endormir les bébés', 'À s’amuser', 'À indiquer où sont les fleurs'], answer: 3 },
    { q: 'Comment le nectar devient-il du miel?', options: ['On y ajoute du sucre', 'L’eau s’évapore et il épaissit', 'On le fait cuire'], answer: 1 },
    { q: 'Pourquoi les abeilles sont-elles importantes?', options: ['Elles aident les plantes à faire des fruits', 'Elles nettoient le jardin', 'Elles chassent les insectes'], answer: 0 },
    { q: 'Comment peut-on aider les abeilles?', options: ['Les chasser', 'Planter des fleurs et éviter les produits chimiques', 'Les enfermer'], answer: 1 },
  ],
};
function sky2() { return rect(0, 0, 400, 300, '#f7b680', 0) + circ(90, 170, 44, '#ffd89a', 0) + cloud(250, 70, 1, '#ffe3cc'); }
