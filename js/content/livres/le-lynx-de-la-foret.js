// le-lynx-de-la-foret — storybook (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, sky, stars, snowGround, snowflakes, pine, bareTree, winterDay, greyDay, heart, sparkle, cloud, motion, kid, adult } from '../livres-en/art/kit.js';
import { critter, moonBig, rock } from '../livres-en/art/kit2.js';

const lynx = (x, y, s, o = {}) => critter(x, y, s, { kind: 'lynx', ...o });
const lievre = (x, y, s, o = {}) => critter(x, y, s * .8, { kind: 'rabbit', ...o });
const camille = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f7d2b6', hs: 'long', hair: '#c9772a', coat: '#4a90d9', hat: '#f2c94c', pom: '#e6493f', scarf: '#e6493f', mitts: '#e6493f', pants: '#34507e', shoes: '#2f3b55', ...o });
const papi = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'bald', hair: '#d4d4dc', beard: '#d4d4dc', glasses: true, coat: '#3d8f5a', hat: '#4a4a55', pants: '#6b5a44', ...o });
const foret = (seed = 1) => winterDay(335) + snowGround(190) + pine(40, 200, 1.1, '#3f8f63', true) + pine(100, 192, .8, '#2f7a52', true) + pine(350, 198, 1.2, '#3f8f63', true) + pine(300, 190, .8, '#2f7a52', true) + snowflakes(12, seed);
const nuit = (seed = 1) => sky('#1b2455', '#4b4f9a') + stars(24, seed) + moonBig(70, 58, 26) + snowGround(195, true) + pine(340, 205, 1.2, '#2d6b49', true) + pine(40, 200, 1, '#2d6b49', true) + snowflakes(14, seed);
const traces = (x, y, n = 5, c = '#9fb6cf') => Array.from({ length: n }, (_, i) => circ(x + i * 28, y + (i % 2) * 8, 6, c, 0) + circ(x + i * 28 - 5, y + (i % 2) * 8 - 6, 2, c, 0) + circ(x + i * 28 + 5, y + (i % 2) * 8 - 6, 2, c, 0)).join('');
const patte = (x, y, s = 1) => G(x, y, s, ell(0, 0, 26, 18, '#c9a572', 3) + [-14, -5, 5, 14].map((px) => circ(px, -18, 5, '#c9a572', 2.5)).join('') + path('M-20 12 q20 8 40 0', 'none', 2.5, 'stroke="#f1e3c6"'));
const raquette = (x, y, s = 1) => G(x, y, s, ell(0, 0, 18, 30, 'none', 4) + path('M-12 -14 L12 14 M12 -14 L-12 14 M-18 0 H18', 'none', 1.8));

export const book = {
  id: 'le-lynx-de-la-foret', title: 'Le lynx de la forêt', emoji: '🐆', level: 3, minutes: 8,
  cover: svg(nuit() + lynx(210, 250, 1.8, { face: 'wow' }) + sparkle(310, 120, .8)),
  pages: [
    { text: 'Au nord du Québec, la forêt boréale s’étend à perte de vue. Ce sont des milliers d’épinettes, de sapins et de mélèzes, couverts de neige l’hiver. Il y fait très froid. Pourtant, beaucoup d’animaux y vivent. L’un d’eux est un chasseur très discret, qui marche sans faire de bruit : le lynx du Canada.',
      svg: svg(foret() + lynx(240, 270, 1.3, { face: 'happy' }) + cloud(100, 70, 1)) },
    { text: 'Le lynx ressemble à un grand chat, mais il a quelques détails qui le rendent unique. Ses oreilles se terminent par de petits pinceaux de poils noirs. Sous son menton, il a une sorte de collerette. Sa queue est courte, comme coupée. Et son pelage, gris et brun tacheté, se confond avec les arbres et la neige.',
      svg: svg(nuit(2) + lynx(200, 260, 2.2, { face: 'happy' }) + path('M120 110 l-20 -20 M280 110 l20 -20', 'none', 2.5, 'stroke="#fff" stroke-dasharray="4 3"')) },
    { text: 'Les pattes du lynx sont grandes et velues. On dirait de vraies raquettes! Quand le lynx marche sur la neige profonde, ses pattes s’étalent et il ne s’enfonce presque pas. Ses empreintes sont rondes et larges. Si tu vois des traces comme celles-là dans le bois, un lynx est peut-être passé par là.',
      svg: svg(foret(3) + patte(130, 250, 1.8) + traces(190, 260, 4) + raquette(330, 246, 1.2)) },
    { text: 'Que mange le lynx? Surtout un animal : le lièvre d’Amérique. Ce lièvre porte un manteau brun l’été, mais il devient blanc en hiver pour se cacher dans la neige. Quand il y a beaucoup de lièvres, il y a beaucoup de lynx. Quand les lièvres sont rares, les lynx doivent chercher ailleurs ou avoir moins de petits.',
      svg: svg(foret(4) + lievre(120, 262, 1.3, { face: 'happy' }) + lynx(290, 262, 1.1, { face: 'happy', flip: true }) + path('M180 230 q20 -12 40 0', 'none', 3, 'stroke="#fff" stroke-dasharray="4 4"')) },
    { text: 'Le lynx chasse surtout à la tombée de la nuit et à l’aube. Il écoute avec ses grandes oreilles. Il voit très bien dans la pénombre. Il avance doucement, un pas à la fois, puis il s’accroupit derrière un tronc. Il attend. Quand le lièvre s’approche, le lynx bondit en un éclair! Pourtant, il rate souvent sa proie : le lièvre est rapide.',
      svg: svg(nuit(5) + G(170, 255, 1.9, rect(-14, -30, 28, 30, '#7a5236')) + lynx(170, 218, 1.2, { face: 'mad' }) + lievre(320, 266, 1.1, { face: 'scared' }) + motion(250, 240, 3, 26, 1)) },
    { text: 'Au printemps, la femelle lynx cherche un endroit tranquille pour sa tanière. Elle choisit souvent un tas de branches ou un vieux tronc creux. Elle y donne naissance à deux ou trois petits. Les bébés lynx sont minuscules et aveugles. Ils boivent le lait de leur mère pendant plusieurs semaines. Ils sont déjà couverts de poils tachetés.',
      svg: svg(foret(6) + G(200, 250, 2, path('M-60 0 Q-60 -64 0 -64 Q60 -64 60 0Z', '#6a4a30') + ell(0, 0, 40, 28, '#2a2018', 0)) + lynx(170, 270, .7, { face: 'sleepy' }) + lynx(230, 275, .45, { face: 'happy' }) + lynx(260, 270, .45, { face: 'sleepy' }) + heart(210, 120, .8)) },
    { text: 'Camille, une jeune fille de huit ans, adore observer les animaux. Un samedi, son grand-père l’emmène en raquettes dans la forêt. « Chut, dit Papi, on doit marcher doucement. » Après une heure, Camille remarque de grosses traces rondes dans la neige. « Papi, regarde! C’est un lynx? » « Je crois bien que oui », murmure-t-il.',
      svg: svg(foret(7) + traces(60, 262, 5) + camille(240, 285, 1.1, { face: 'wow', arms: 'point' }) + papi(320, 285, 1.1, { face: 'smile', arms: 'point' })) },
    { text: 'Ils suivent les traces à distance. Soudain, entre deux sapins, Camille aperçoit une silhouette grise. Ses yeux sont jaunes. Ses oreilles sont pointues. C’est un lynx! Il les regarde un instant, immobile. Camille retient son souffle. Elle n’ose pas bouger. Le lynx est magnifique et un peu mystérieux.',
      svg: svg(foret(8) + lynx(290, 258, 1.3, { face: 'wow' }) + camille(110, 285, 1.1, { face: 'wow', arms: 'hold' }) + papi(190, 285, 1.1, { face: 'wow', arms: 'hold' }) + sparkle(250, 130, .7)) },
    { text: 'Puis le lynx tourne la tête et disparaît dans les arbres, sans un seul bruit. « Wow! murmure Camille. On l’a vu pour vrai! » Papi sourit. « Beaucoup de gens marchent des années dans le bois sans en voir un. Le lynx est timide. Il faut le respecter. On ne le suit pas, on ne le nourrit pas. »',
      svg: svg(foret(9) + path('M260 240 q40 -10 90 6', 'none', 3, 'stroke="#9fb6cf" stroke-dasharray="5 4"') + camille(150, 285, 1.2, { face: 'laugh', arms: 'cheer' }) + papi(240, 285, 1.1, { face: 'happy', arms: 'wave' })) },
    { text: 'Aujourd’hui, le lynx est protégé dans plusieurs régions. On sait qu’il a besoin de grandes forêts et de beaucoup de lièvres pour vivre. Si on coupe trop d’arbres, il perd sa maison et sa nourriture. En rentrant chez elle, Camille dessine le lynx dans son cahier. Elle écrit : « Le lynx est le roi silencieux de la forêt. »',
      svg: svg(rect(0, 0, 400, 300, '#fbe7c6', 0) + rect(0, 215, 400, 85, '#c98f5c', 0) + line(0, 215, 400, 215, '#3a3f55', 3) + rect(80, 70, 180, 140, '#fff', 3, 3) + lynx(170, 190, .9, { face: 'happy' }) + camille(310, 285, 1.1, { face: 'happy', arms: 'hold' }) + heart(300, 120, .8)) },
  ],
  words: [
    { word: 'la forêt boréale', emoji: '🌲', def: 'La grande forêt froide du nord, faite surtout de conifères.' },
    { word: 'le lynx', emoji: '🐆', def: 'Un félin sauvage aux oreilles en pinceau et à la queue courte.' },
    { word: 'le pelage', emoji: '🧶', def: 'Les poils d’un animal.' },
    { word: 'une proie', emoji: '🐇', def: 'Un animal qu’un autre animal chasse pour le manger.' },
    { word: 'la tanière', emoji: '🏠', def: 'La maison cachée d’un animal sauvage.' },
    { word: 'discret', emoji: '🤫', def: 'Qui ne fait pas de bruit et ne se fait pas remarquer.' },
  ],
  quiz: [
    { q: 'Où vit le lynx du Canada?', options: ['Dans la forêt boréale', 'Dans le désert', 'Dans la mer', 'En ville'], answer: 0 },
    { q: 'À quoi servent les grandes pattes velues du lynx?', options: ['À nager', 'À marcher sur la neige sans s’enfoncer', 'À grimper aux murs', 'À creuser la terre'], answer: 1 },
    { q: 'Quel est l’aliment préféré du lynx?', options: ['Le lièvre d’Amérique', 'Les poissons', 'Les pommes', 'Les chiens'], answer: 0 },
    { q: 'Pourquoi le lièvre devient-il blanc en hiver?', options: ['Parce qu’il a froid', 'Pour être plus beau', 'Pour se cacher dans la neige', 'Parce qu’il est malade'], answer: 2 },
    { q: 'Quand le lynx chasse-t-il surtout?', options: ['À midi', 'Au crépuscule et à l’aube', 'Seulement l’été'], answer: 1 },
    { q: 'Comment Camille sait-elle qu’un lynx est passé?', options: ['Elle voit de grosses traces rondes', 'Elle entend un cri', 'Elle trouve une plume'], answer: 0 },
    { q: 'Comment doit-on se comporter devant un animal sauvage?', options: ['Lui donner à manger', 'Le respecter, sans le suivre ni le nourrir', 'Courir vers lui', 'Le toucher'], answer: 1 },
  ],
};
