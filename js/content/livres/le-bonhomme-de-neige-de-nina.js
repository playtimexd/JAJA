// le-bonhomme-de-neige-de-nina — storybook, niveau 1 (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, winterDay, snowGround, snowflakes, pine, bareTree, house, floorRoom, win, heart, sparkle, motion, sweat, kid, adult, night, sky, hills } from '../livres-en/art/kit.js';

const nina = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'ponytail', hair: '#7a4a2a', coat: '#e6493f', hat: '#f2c94c', pom: '#fff', mitts: '#f2c94c', pants: '#34507e', ...o });
const axel = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'short', hair: '#7a4a2a', coat: '#4a90d9', hat: '#e6493f', pom: '#fff', mitts: '#e6493f', pants: '#3a3f55', ...o });
const maman = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f1c19a', hs: 'long', hair: '#7a4a2a', shirt: '#3fb5a5', pants: '#3a3f55', ...o });
const papa = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'short', hair: '#3a2a1a', shirt: '#4a90d9', pants: '#3a3f55', ...o });
const dehors = (seed = 1, n = 12) => winterDay(335) + snowGround(190) + house(70, 195, .8, '#f4c27a', '#d9534f', '#7c4a2d', true) + pine(350, 205, 1.1, '#3f8f63', true) + pine(310, 200, .8, '#3f8f63', true) + snowflakes(n, seed);
const dedans = () => floorRoom('#fbe7c6', '#d9a877', 215);
const snowB = (x, y, r) => circ(x, y, r, '#fff') + path(`M${x - r * .5} ${y - r * .4} q${r * .3} -${r * .2} ${r * .6} -${r * .05}`, 'none', 2, 'stroke="#cfe0f0"');
// snowman: parts = 1 big ball, 2 two balls, 3 complete; face/hat/scarf toggles
function bonhomme(x, y, s = 1, o = {}) {
  const { parts = 3, nose = true, eyes = true, mouth = true, hat = true, scarf = true, melt = 0 } = o;
  const k = 1 - melt * 0.45;
  let out = ell(0, 0, 44, 8, '#cfe0f0', 0) + snowB(0, -34 * k, 36 * k);
  if (parts >= 2) out += snowB(0, -80 * k, 27 * k);
  if (parts >= 3) {
    const hy = -118 * k, hr = 20 * k;
    out += snowB(0, hy, hr);
    if (eyes) out += circ(-7, hy - 4, 2.6, '#3a3f55', 0) + circ(7, hy - 4, 2.6, '#3a3f55', 0);
    if (nose) out += path(`M0 ${hy + 1} L${22 - melt * 10} ${hy + 5 + melt * 4} L0 ${hy + 8}Z`, '#f2994a', 2);
    if (mouth) out += [-8, -3, 3, 8].map((dx, i) => circ(dx, hy + 13 - (i % 3 === 0 ? 0 : -1.5) - 1, 1.6, '#3a3f55', 0)).join('');
    if (scarf) out += path(`M${-hr * .8} ${hy + hr * .8} Q0 ${hy + hr * 1.25} ${hr * .8} ${hy + hr * .8} L${hr * .8} ${hy + hr * 1.1} Q0 ${hy + hr * 1.5} ${-hr * .8} ${hy + hr * 1.1}Z`, '#e6493f', 2.5) + path(`M${hr * .4} ${hy + hr * 1.2} l6 22 l-10 0 l-2 -20Z`, '#e6493f', 2.5);
    if (hat) out += path(`M${-hr - 2} ${hy - 6} Q${-hr} ${hy - hr - 14} 0 ${hy - hr - 14} Q${hr} ${hy - hr - 14} ${hr + 2} ${hy - 6}Z`, '#4a90d9') + rect(-hr - 3, hy - 12, hr * 2 + 6, 9, '#fff', 2.5, 4) + circ(0, hy - hr - 16, 6, '#fff', 2.5);
  }
  if (parts >= 2 && eyes) out += [-16, -2, 12].map((dy) => circ(0, -34 * k + dy * k + 10, 3, '#e6493f', 1.5)).join('');
  return G(x, y, s, out);
}
const fonte = (x, y) => ell(x, y, 60, 10, '#9fd0f0', 2.5) + ell(x, y - 2, 40, 6, '#cfe8fa', 0, 'opacity=".8"');
const carotte = (x, y, s = 1, rot = 0) => G(x, y, s, path('M0 0 L30 -5 L0 -10Z', '#f2994a', 2.5) + path('M-2 -5 l-8 -6 M-2 -5 l-9 0 M-2 -5 l-8 6', 'none', 2.5, 'stroke="#5aa04a"'), false, rot);

export const book = {
  id: 'le-bonhomme-de-neige-de-nina', title: 'Le bonhomme de neige de Nina', emoji: '⛄', level: 1, minutes: 5,
  cover: svg(dehors(2, 24) + bonhomme(220, 290, 1.3) + nina(120, 292, 1.4, { face: 'laugh', arms: 'up' }) + axel(320, 292, 1.1, { face: 'laugh', arms: 'up' }) + heart(170, 90, 1)),
  pages: [
    { text: 'Ce matin, il y a de la neige! Beaucoup de neige. Nina ouvre les rideaux. Tout est blanc. Les toits sont blancs. Les arbres sont blancs. La rue est blanche. Nina crie : « Axel, viens voir! » Son petit frère arrive en courant.',
      svg: svg(dedans() + rect(120, 30, 160, 130, '#e8f4ff', 4, 4) + line(200, 30, 200, 160, undefined, 4) + pine(160, 150, .6, '#3f8f63', true) + pine(250, 150, .5, '#3f8f63', true) + snowflakes(16, 3).replace(/<ellipse/g, '<ellipse') + path('M100 28 L90 170 M300 28 L310 170', 'none', 8, 'stroke="#ffd7dc"') + nina(90, 292, 1.3, { face: 'wow', arms: 'point', coat: undefined, shirt: '#ff7aa8', hat: undefined, mitts: undefined }) + axel(310, 292, 1.0, { face: 'happy', legs: 'run', coat: undefined, shirt: '#4a90d9', hat: undefined, pom: undefined, mitts: undefined })) },
    { text: '« On fait un bonhomme de neige? » demande Nina. « Oui, oui, oui! » dit Axel. Ils mettent leur manteau. Ils mettent leurs bottes. Ils mettent leur tuque et leurs mitaines. Maman les aide avec les fermetures éclair. Les enfants sortent dehors.',
      svg: svg(dedans() + rect(160, 50, 80, 165, '#9a5b3a', 3, 4) + circ(228, 140, 4, '#ffd84d', 0) + nina(100, 292, 1.4, { face: 'laugh', arms: 'up' }) + axel(300, 292, 1.2, { face: 'laugh', arms: 'up' }) + maman(200, 292, 1.0, { face: 'smile', arms: 'wave' }) + sparkle(60, 90, 1)) },
    { text: 'Nina fait une petite boule de neige. Elle la roule sur le sol. La boule devient grosse. Elle devient très grosse! Axel pousse aussi. Ils poussent, poussent, poussent. Voilà le gros ventre du bonhomme. Il est lourd!',
      svg: svg(dehors(4) + path('M60 270 q60 -6 150 -4', 'none', 12, 'stroke="#e3eef8"') + snowB(240, 258, 40) + nina(170, 292, 1.3, { face: 'happy', arms: 'reach', legs: 'walk' }) + axel(300, 292, 1.1, { face: 'grin', arms: 'reach', legs: 'walk', flip: true }) + sweat(190, 160, 1)) },
    { text: 'Ensuite, ils font une boule moyenne. Ils la mettent sur la grosse boule. Puis ils font une petite boule pour la tête. Nina la monte très haut. Axel tient le bonhomme. Hop! La tête est en place. Le bonhomme est grand.',
      svg: svg(dehors(5) + bonhomme(220, 292, 1.4, { parts: 3, nose: false, eyes: false, mouth: false, hat: false, scarf: false }) + nina(110, 292, 1.5, { face: 'laugh', arms: 'up' }) + axel(335, 292, 1.1, { face: 'laugh', arms: 'up' }) + sparkle(220, 70, 1.2)) },
    { text: 'Il faut un nez! Nina court à la maison. Elle prend une carotte dans le frigo. Elle revient. Elle met la carotte au milieu du visage. Axel met deux cailloux noirs pour les yeux. Le bonhomme nous regarde.',
      svg: svg(dehors(6) + bonhomme(230, 292, 1.5, { nose: true, eyes: true, mouth: false, hat: false, scarf: false }) + nina(120, 292, 1.5, { face: 'happy', arms: 'point' }) + carotte(100, 165, 1.4, -10) + axel(340, 292, 1.1, { face: 'happy', arms: 'point' })) },
    { text: 'Il faut une bouche! Nina fait un grand sourire avec des petits cailloux. Axel met des boutons rouges sur le ventre. Maman apporte un vieux foulard rouge. Papa apporte une vieille tuque bleue. Le bonhomme est très chic.',
      svg: svg(dehors(7) + bonhomme(210, 292, 1.5, { nose: true, eyes: true, mouth: true, hat: true, scarf: true }) + maman(70, 292, 1.2, { face: 'laugh', arms: 'wave', coat: '#3fb5a5' }) + papa(340, 292, 1.2, { face: 'laugh', arms: 'wave', coat: '#4a90d9' }) + nina(130, 292, 1.0, { face: 'laugh', arms: 'up' }) + axel(290, 292, .9, { face: 'laugh', arms: 'up' }) + heart(210, 60, 1)) },
    { text: '« Comment s’appelle-t-il? » demande Axel. Nina pense. Elle regarde le bonhomme. Elle dit : « Il s’appelle Pierrot! » Axel dit : « Bonjour, Pierrot! » Il fait un câlin au bonhomme. Il est tout froid, mais c’est drôle.',
      svg: svg(dehors(8) + bonhomme(210, 292, 1.7) + axel(300, 292, 1.2, { face: 'laugh', arms: 'hug' }) + nina(100, 292, 1.4, { face: 'happy', arms: 'think' }) + heart(260, 90, 1.1) + sparkle(120, 110, 1)) },
    { text: 'Les enfants jouent toute la journée. Ils font des anges dans la neige. Ils font une glissade sur la butte. Ils lancent des boules de neige. Le soir, ils rentrent. Ils boivent du chocolat chaud. Nina dit : « Bonne nuit, Pierrot. »',
      svg: svg(dehors(9, 30) + ell(120, 270, 50, 12, '#cfe0f0', 0) + path('M80 268 l-24 -12 M80 268 l24 -12 M120 262 l-24 -12 M120 262 l24 -12', 'none', 6, 'stroke="#cfe0f0"') + bonhomme(300, 290, 1.1) + nina(210, 280, 1.3, { face: 'laugh', arms: 'cheer', legs: 'jump' }) + axel(60, 250, 1.0, { face: 'laugh', arms: 'up', legs: 'jump' }) + circ(170, 200, 9, '#fff') + motion(150, 205, 2, 16, 1)) },
    { text: 'Le lendemain matin, le soleil brille fort. Il fait chaud! Nina court à la fenêtre. Oh non! Pierrot est tout petit. Sa tête penche. Son nez est tombé. La neige fond. Il y a de l’eau partout. Nina est triste.',
      svg: svg(sky('#79c6f1', '#eaf8ff') + circ(330, 55, 24, '#ffd84d') + hills(195, '#cfe3c9', '#b9d8ab') + rect(0, 190, 400, 110, '#e3eef8', 0) + house(70, 195, .8, '#f4c27a', '#d9534f', '#7c4a2d', false) + fonte(220, 280) + bonhomme(220, 285, 1.3, { melt: 1, nose: false }) + carotte(170, 284, 1, 20) + nina(320, 292, 1.3, { face: 'sad', arms: 'hold', coat: undefined, shirt: '#e6493f', hat: undefined, mitts: undefined }) + sweat(300, 160, 1)) },
    { text: 'Maman prend Nina dans ses bras. « La neige fond, dit-elle. C’est normal. L’eau va faire pousser les fleurs au printemps. » Nina sourit un peu. Le soir, il neige à gros flocons. Nina dit : « Demain, on fait Pierrot deux! »',
      svg: svg(floorRoom('#fbe7c6', '#d9a877', 215) + rect(250, 40, 110, 100, '#1b2455', 4, 4) + snowflakes(14, 6).replace(/<circle/g, '<circle') + maman(130, 292, 1.5, { face: 'smile', arms: 'hug' }) + nina(215, 292, 1.2, { face: 'smile', arms: 'hug', coat: undefined, shirt: '#e6493f', hat: undefined, mitts: undefined }) + heart(170, 80, 1.3) + sparkle(310, 95, .9) + sparkle(290, 70, .7)) },
  ],
  words: [
    { word: 'un bonhomme de neige', emoji: '⛄', def: 'Une figure faite avec de grosses boules de neige.' },
    { word: 'la tuque', emoji: '🧢', def: 'Un bonnet chaud que l’on met sur la tête en hiver.' },
    { word: 'les mitaines', emoji: '🧤', def: 'Des gants chauds qui gardent les mains au chaud.' },
    { word: 'un foulard', emoji: '🧣', def: 'Un long tissu que l’on met autour du cou.' },
    { word: 'fondre', emoji: '💧', def: 'Devenir de l’eau parce qu’il fait chaud.' },
    { word: 'un flocon', emoji: '❄️', def: 'Un tout petit morceau de neige qui tombe du ciel.' },
  ],
  quiz: [
    { q: 'Qu’est-ce que Nina voit par la fenêtre?', options: ['De la pluie', 'De la neige', 'Du soleil'], answer: 1 },
    { q: 'Quelle idée Nina a-t-elle avec Axel?', options: ['Faire un bonhomme de neige', 'Faire un gâteau', 'Faire du vélo'], answer: 0 },
    { q: 'Qu’est-ce que Nina met pour faire le nez?', options: ['Un bouton', 'Un caillou', 'Une carotte'], answer: 2 },
    { q: 'Que met Maman au bonhomme?', options: ['Un foulard rouge', 'Des lunettes', 'Une botte'], answer: 0 },
    { q: 'Comment s’appelle le bonhomme de neige?', options: ['Axel', 'Pierrot', 'Bonhomme'], answer: 1 },
    { q: 'Que se passe-t-il le lendemain matin?', options: ['Il neige plus fort', 'Le soleil brille et la neige fond', 'Pierrot s’en va'], answer: 1 },
    { q: 'Que dit Maman pour consoler Nina?', options: ['L’eau va faire pousser les fleurs', 'On n’a plus de neige', 'Il ne neigera plus jamais'], answer: 0 },
  ],
};
