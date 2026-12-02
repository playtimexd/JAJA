// mon-premier-velo — storybook, niveau 1 (see docs/LIVRES.md). Pictures use the shared kits in ../livres-en/art/.
import { svg, ell, circ, rect, path, line, G, day, lawn, tree, fg, house, floorRoom, heart, sparkle, motion, sweat, cloud, kid, adult, tuft } from '../livres-en/art/kit.js';
import { bike } from '../livres-en/art/kit2.js';

const theo = (x, y, s, o = {}) => kid(x, y, s, { skin: '#f1c19a', hs: 'spiky', hair: '#6b4329', shirt: '#e6493f', pants: '#34507e', ...o });
const papa = (x, y, s, o = {}) => adult(x, y, s, { skin: '#f7d2b6', hs: 'short', hair: '#3a2a1a', shirt: '#3fb5a5', pants: '#3a3f55', ...o });
const rue = () => day(330) + lawn(180, '#8ed26c', '#62b04a') + rect(0, 215, 400, 85, '#9aa3b3', 0) + line(0, 215, 400, 215, undefined, 3) + path('M0 262 h70 M130 262 h70 M260 262 h70 M390 262 h20', 'none', 4, 'stroke="#fff" opacity=".6"') + house(70, 185, .8) + tree(350, 190, 1);
const garage = () => floorRoom('#e9e2d4', '#b9b2a4', 215) + rect(250, 40, 120, 140, '#c9ced8', 3, 3) + path('M250 80 h120 M250 120 h120 M250 160 h120', 'none', 3) + rect(30, 60, 100, 8, '#8a5a34', 3, 2) + rect(40, 30, 20, 30, '#e6493f', 2.5, 2) + rect(70, 36, 18, 24, '#4a90d9', 2.5, 2);
const ruban = (x, y, s = 1) => G(x, y, s, path('M-14 0 L0 -12 L14 0 L0 12Z', '#e6493f') + path('M0 0 L-10 22 M0 0 L10 22', 'none', 4, 'stroke="#e6493f"'));
const roulettes = (x, y, s = 1, c = '#9aa3b3') => G(x, y, s, circ(0, 0, 8, c, 2.5));
const casque = '#f2c94c';

export const book = {
  id: 'mon-premier-velo', title: 'Mon premier vélo', emoji: '🚲', level: 1, minutes: 5,
  cover: svg(rue() + bike(200, 270, 1.9, '#4a90d9') + theo(200, 200, 1.1, { face: 'laugh', arms: 'up', helmet: casque }) + heart(110, 120, 1.2) + sparkle(310, 120, 1.1)),
  pages: [
    { text: 'Théo a sept ans aujourd’hui. C’est son anniversaire! Papa dit : « Viens dans le garage, Théo. J’ai une surprise pour toi. » Théo ouvre la porte. Un vélo! Il est bleu. Il est tout neuf. Il a un grand ruban rouge.',
      svg: svg(garage() + bike(250, 280, 1.9, '#4a90d9') + ruban(250, 188, 1.2) + theo(110, 292, 1.4, { face: 'wow', arms: 'up' }) + papa(350, 292, 1.1, { face: 'laugh', arms: 'point' }) + sparkle(200, 100, 1.3)) },
    { text: 'Théo est si content! Il saute. Il crie : « Merci, Papa! » Il met son casque. Le casque est jaune. Papa vérifie la chaîne. Papa vérifie les roues. Le vélo a deux petites roues. Théo est prêt.',
      svg: svg(garage() + bike(240, 280, 1.7, '#4a90d9') + theo(110, 292, 1.5, { face: 'laugh', arms: 'cheer', helmet: casque, legs: 'jump' }) + papa(350, 292, 1.1, { face: 'smile', arms: 'reach' }) + heart(170, 110, 1)) },
    { text: 'Théo monte sur son vélo. Il met ses pieds sur les pédales. Il pédale, pédale, pédale. Le vélo avance! Théo roule sur le trottoir. Le vent souffle sur son visage. Il crie : « Je roule! »',
      svg: svg(rue() + motion(100, 245, 3, 30, 1) + bike(210, 275, 1.9, '#4a90d9') + roulettes(185, 267, 1) + roulettes(250, 267, 1) + theo(215, 205, 1.05, { face: 'laugh', arms: 'point', helmet: casque, legs: 'sit' }) + sparkle(330, 130, 1)) },
    { text: 'Chaque jour, Théo fait du vélo. Il roule dans la ruelle. Il roule autour de l’arbre. Il roule jusqu’au coin de la rue. Il sonne sa sonnette. Dring, dring! Les voisins sourient et font un salut.',
      svg: svg(rue() + bike(130, 280, 1.5, '#4a90d9') + theo(135, 232, .85, { face: 'laugh', arms: 'up', helmet: casque, legs: 'sit' }) + adult(310, 292, 1.2, { skin: '#d9a173', hs: 'bun', hair: '#2a1d14', shirt: '#9b59b6', dress: true, face: 'laugh', arms: 'wave' }) + path('M190 170 q8 -10 16 0 M200 154 q8 -12 18 0', 'none', 4, 'stroke="#f2c94c"')) },
    { text: 'Un jour, Papa dit : « Théo, veux-tu enlever les petites roues? » Théo a un peu peur. Il dit : « Je ne sais pas… » Papa dit : « Je vais courir derrière toi. Je vais tenir ton vélo. Tu n’es pas seul! »',
      svg: svg(rue() + theo(140, 292, 1.5, { face: 'worried', arms: 'hold', helmet: casque }) + papa(280, 292, 1.3, { face: 'smile', arms: 'reach' }) + bike(340, 285, 1.1, '#4a90d9') + sweat(170, 150, 1.1)) },
    { text: 'Papa enlève les petites roues. Théo monte sur le vélo. Il tient bien le guidon. Papa tient la selle. Théo pédale. Le vélo bouge un peu à gauche. Il bouge un peu à droite. Théo crie : « Ne me lâche pas! »',
      svg: svg(rue() + bike(190, 280, 1.9, '#4a90d9') + theo(195, 210, 1.05, { face: 'worried', arms: 'point', helmet: casque, legs: 'sit' }) + papa(70, 292, 1.3, { face: 'smile', arms: 'reach' }) + sweat(150, 140, 1.1) + sparkle(320, 120, 1)) },
    { text: 'Papa court derrière Théo. Théo pédale plus vite. Le vélo est droit. Papa lâche la selle. Mais Théo ne le sait pas! Il pédale, il pédale. Soudain, il regarde derrière lui. Papa est loin! « Oh non! » dit Théo.',
      svg: svg(rue() + motion(70, 240, 3, 34, 1) + bike(270, 280, 1.7, '#4a90d9') + theo(275, 218, .95, { face: 'wow', arms: 'point', helmet: casque, legs: 'sit' }) + papa(70, 292, 1.2, { face: 'happy', arms: 'wave', legs: 'run' })) },
    { text: 'Théo a peur. Le vélo penche. Bam! Théo tombe dans l’herbe. Il a mal au genou. Une larme coule sur sa joue. Papa arrive en courant. Il dit : « Ça va, mon grand? » Théo dit oui, mais il pleure un peu.',
      svg: svg(rue() + G(300, 262, 1, bike(0, 0, 1.3, '#4a90d9'), false, 20) + theo(130, 292, 1.4, { face: 'cry', arms: 'cry', helmet: casque }) + papa(60, 292, 1.2, { face: 'worried', arms: 'reach', legs: 'run' }) + sweat(160, 160, 1)) },
    { text: 'Papa met un diachylon sur le genou de Théo. « Tu as été très courageux, dit Papa. On tombe, on se relève. C’est comme ça qu’on apprend. » Théo respire. Il essuie ses larmes. Il dit : « Je veux essayer encore. »',
      svg: svg(rue() + theo(150, 292, 1.5, { face: 'smile', arms: 'hold', helmet: casque, bottom: 'shorts' }) + rect(138, 245, 14, 8, '#f6d7a8', 2, 2) + papa(280, 292, 1.3, { face: 'smile', arms: 'reach' }) + heart(210, 100, 1.2)) },
    { text: 'Théo remonte sur son vélo. Il pédale doucement. Puis plus vite. Papa ne tient plus la selle. Théo roule tout seul! Il rit. Il crie : « Regarde, Papa! Je roule sans petites roues! » Papa applaudit très fort.',
      svg: svg(rue() + motion(80, 245, 3, 30, 1) + bike(230, 280, 1.9, '#4a90d9') + theo(235, 210, 1.05, { face: 'laugh', arms: 'up', helmet: casque, legs: 'sit' }) + papa(70, 292, 1.2, { face: 'laugh', arms: 'cheer' }) + heart(150, 110, 1.2) + sparkle(330, 110, 1.2) + sparkle(110, 70, 1)) },
  ],
  words: [
    { word: 'un vélo', emoji: '🚲', def: 'Un véhicule à deux roues que l’on fait avancer avec les pieds.' },
    { word: 'les pédales', emoji: '🦶', def: 'On pousse dessus avec les pieds pour faire avancer le vélo.' },
    { word: 'un casque', emoji: '⛑️', def: 'Il protège la tête quand on roule.' },
    { word: 'le guidon', emoji: '🎚️', def: 'La barre que l’on tient pour tourner.' },
    { word: 'courageux', emoji: '🦁', def: 'Qui continue, même quand il a un peu peur.' },
    { word: 'un diachylon', emoji: '🩹', def: 'Un petit pansement collant pour une bobo.' },
  ],
  quiz: [
    { q: 'Quel cadeau Théo reçoit-il?', options: ['Un ballon', 'Un vélo', 'Une trottinette'], answer: 1 },
    { q: 'De quelle couleur est le vélo?', options: ['Rouge', 'Bleu', 'Vert'], answer: 1 },
    { q: 'Que met Théo sur sa tête avant de rouler?', options: ['Une tuque', 'Un chapeau', 'Un casque'], answer: 2 },
    { q: 'Que dit Papa à Théo au sujet des petites roues?', options: ['Qu’on peut les enlever', 'Qu’il faut les garder pour toujours', 'Qu’elles sont perdues'], answer: 0 },
    { q: 'Que fait Papa sans que Théo le sache?', options: ['Il lâche la selle', 'Il rentre à la maison', 'Il dort'], answer: 0 },
    { q: 'Que se passe-t-il quand Théo regarde derrière lui?', options: ['Il rit', 'Il tombe', 'Il s’arrête'], answer: 1 },
    { q: 'Que fait Théo après sa chute?', options: ['Il abandonne', 'Il pleure toute la journée', 'Il essaie encore'], answer: 2 },
  ],
};
