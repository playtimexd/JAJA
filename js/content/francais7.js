// Petit Hibou — Français 2e année : compréhension de textes variés (f120 → f138).
// 33 textes ORIGINAUX (récit, conte, documentaire, recette, lettre / carte postale, affiche, poème / comptine,
// mode d’emploi, bande dessinée en cases décrites, journal de bord), 11 par niveau, ~12 questions par texte.
// Facile = texte court, questions explicites ; Moyen = texte plus long, questions variées ; Difficile = inférence et vocabulaire.
// Unités f120–f128 : par COMPÉTENCE (information, ordre, qui/où/quand, inférence, mot, idée principale, vrai/faux, genre, image).
// Unités f129–f138 : par GENRE (une partie = un texte et 6 questions).
// Chaque question porte un `tip` (stratégie de lecture). Le texte est lu à voix haute (say, fr-CA).
// Français du Québec.
import { makeRng } from '../util.js';

const FR = 'fr-CA';
const FIXED = new Set();
const fx = (text) => { FIXED.add(text); return { text, lang: FR }; };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------ genres de textes ------------------------------ */
// type = nom du genre ; intent = à quoi sert le texte ; no = genres qu’on ne propose pas comme mauvaises réponses (trop proches)
const GENRES = {
  recit:   { type: 'Un récit', intent: 'Raconter ce qui arrive à un personnage', tip: 'Un récit raconte des événements avec des personnages, un lieu et un moment.', no: ['conte', 'bd', 'journal'] },
  conte:   { type: 'Un conte', intent: 'Faire rêver avec une histoire imaginaire', tip: 'Un conte commence souvent par « Il était une fois » et peut contenir de la magie.', no: ['recit', 'bd'] },
  doc:     { type: 'Un texte documentaire', intent: 'Faire apprendre des faits sur un sujet', tip: 'Un texte documentaire donne de vraies informations sur un sujet.', no: [] },
  recette: { type: 'Une recette', intent: 'Expliquer comment préparer un plat', tip: 'Une recette a une liste d’ingrédients et des étapes à suivre dans l’ordre.', no: ['mode'] },
  lettre:  { type: 'Une lettre ou une carte postale', intent: 'Écrire un message à quelqu’un', tip: 'Une lettre a un lieu, une date, une formule d’appel, un message et une signature.', no: ['journal', 'affiche'] },
  affiche: { type: 'Une affiche ou une invitation', intent: 'Faire connaître un message ou un événement', tip: 'Une affiche a de gros mots-clés et donne les détails : quand, où, comment.', no: ['lettre'] },
  poeme:   { type: 'Un poème ou une comptine', intent: 'Faire jouer avec les sons et les images des mots', tip: 'Un poème est écrit en vers (lignes courtes), souvent avec des rimes et des images.', no: [] },
  mode:    { type: 'Un mode d’emploi', intent: 'Montrer comment fabriquer ou utiliser quelque chose', tip: 'Un mode d’emploi donne le matériel et des étapes numérotées.', no: ['recette'] },
  bd:      { type: 'Une bande dessinée', intent: 'Raconter une histoire avec des images et des bulles', tip: 'Une bande dessinée est faite de cases et de bulles de dialogue, à lire dans l’ordre.', no: ['recit', 'conte', 'journal'] },
  journal: { type: 'Un journal de bord', intent: 'Noter ce qu’on a vécu au fil des jours', tip: 'Un journal de bord note, jour après jour (ou heure après heure), ce qui se passe.', no: ['recit', 'lettre', 'bd'] },
};

/* ------------------------------- les 33 textes ------------------------------- */
// Questions : tableaux plats [consigne, bonne réponse, mauvaise 1, mauvaise 2, mauvaise 3]
//   ordre : [consigne, étape 1, étape 2, étape 3, …] (dans le bon ordre)    vf : [affirmation, 1 = vrai | 0 = faux]
const TEXTS = [];
const T = (id, g, lv, title, text, q) => TEXTS.push({ id, g, lv, title, text, q });

/* ============================== NIVEAU 1 : Facile ============================== */
T('t01', 'recit', 1, 'Pompon dans l’arbre',
`Léa a un petit chat gris. Il s’appelle Pompon. Ce matin, Pompon est monté dans un grand arbre. Il n’arrive plus à descendre! Léa appelle son papa. Papa apporte une échelle. Pompon saute dans les bras de Léa. Léa est très contente. Elle donne du lait à son chat.`, {
  info: [['De quelle couleur est le chat de Léa?', 'Gris', 'Blanc', 'Noir', 'Orange'], ['Qui apporte une échelle?', 'Le papa de Léa', 'La maman de Léa', 'Un voisin', 'Le facteur']],
  ordre: [['Remets les événements dans l’ordre.', 'Pompon monte dans l’arbre', 'Papa apporte une échelle', 'Pompon saute dans les bras de Léa', 'Léa donne du lait à son chat']],
  qui: [['Comment s’appelle le chat?', 'Pompon', 'Biscuit', 'Moka', 'Flocon'], ['Où Pompon est-il monté?', 'Dans un grand arbre', 'Sur le toit', 'Dans une armoire', 'Sur la clôture']],
  infer: [['Pourquoi Léa appelle-t-elle son papa?', 'Elle a besoin d’aide', 'Elle veut jouer avec lui', 'Elle a faim', 'Elle veut lui montrer un dessin']],
  mot: [['Dans le texte, « descendre » veut dire…', 'aller vers le bas', 'aller vers le haut', 'rester sans bouger', 'courir vite']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Pompon est sauvé!', 'Un gâteau pour papa', 'La classe de Léa', 'Une nuit de neige']],
  vf: [['Léa donne du lait à Pompon à la fin.', 1], ['Léa règle le problème toute seule, sans aide.', 0]],
  image: [['Quelle image montre le mieux ce qui arrive dans le texte?', '🐱🪜🌳', '🐶🦴🏠', '🐟🌊', '🐰🥕']],
});

T('t02', 'conte', 1, 'Le renard et la luciole',
`Il était une fois un petit renard roux qui avait peur du noir. Chaque soir, il restait caché dans son terrier. Une nuit, une luciole lui dit : « Suis ma lumière! » Le renard la suit dans la forêt. Il voit la lune, les étoiles et un hibou. Il n’a plus peur. Depuis ce jour, la luciole et le renard sont les meilleurs amis.`, {
  info: [['Quelle couleur a le renard?', 'Roux', 'Blanc', 'Noir', 'Gris'], ['Qui dit « Suis ma lumière! »?', 'La luciole', 'Le hibou', 'La lune', 'Le renard']],
  ordre: [['Remets les événements dans l’ordre.', 'Le renard se cache dans son terrier', 'La luciole lui parle', 'Le renard voit la lune et les étoiles', 'Le renard et la luciole deviennent amis']],
  qui: [['Où le renard se cachait-il le soir?', 'Dans son terrier', 'Dans un arbre', 'Dans une grotte', 'Sous un pont'], ['Quand la luciole parle-t-elle au renard?', 'Une nuit', 'Un matin', 'À midi', 'À l’aube']],
  infer: [['Pourquoi le renard n’a-t-il plus peur à la fin?', 'Il n’est plus seul et il voit que la nuit est belle', 'Il a trouvé un trésor', 'Il est devenu plus grand', 'Le soleil s’est levé']],
  mot: [['Dans le texte, une « luciole » est…', 'un petit insecte qui brille', 'un oiseau de nuit', 'une fleur rouge', 'une étoile tombée']],
  idee: [['De quoi parle surtout ce conte?', 'D’un renard qui n’a plus peur du noir', 'D’un hibou qui cherche à manger', 'D’une luciole qui se perd', 'D’un renard qui perd son terrier']],
  vf: [['Le renard va seul dans la forêt.', 0], ['Le renard voit un hibou.', 1]],
  image: [['Quelle image va le mieux avec ce conte?', '🦊✨🌙', '🐻☀️🍯', '🐟🌊', '🐰🥕🌼']],
});

T('t03', 'doc', 1, 'Le castor',
`Le castor vit près d’un lac ou d’une rivière. Il a une grosse queue plate et de longues dents. Avec ses dents, il coupe des arbres. Il construit une maison avec des branches et de la boue. Cette maison s’appelle une hutte. La queue plate du castor lui sert à nager. Elle fait aussi un grand « plouf » quand il y a du danger.`, {
  info: [['Avec quoi le castor coupe-t-il les arbres?', 'Avec ses dents', 'Avec ses pattes', 'Avec sa queue', 'Avec ses griffes'], ['Comment s’appelle la maison du castor?', 'Une hutte', 'Un terrier', 'Un nid', 'Une cabane']],
  ordre: [['Remets ces idées dans l’ordre du texte.', 'Le castor vit près de l’eau', 'Il coupe des arbres', 'Il construit sa hutte', 'Sa queue sert à nager']],
  qui: [['Près de quoi le castor vit-il?', 'Près d’un lac ou d’une rivière', 'Près d’une montagne', 'Près d’une grande route', 'Près d’un champ de blé']],
  infer: [['Pourquoi le castor frappe-t-il l’eau avec sa queue en cas de danger?', 'Pour avertir les autres', 'Pour attraper des poissons', 'Pour se laver', 'Pour jouer']],
  mot: [['Dans le texte, « la boue » est…', 'de la terre mouillée', 'de l’eau gelée', 'du sable sec', 'de la neige']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Le castor, un grand bâtisseur', 'Le castor mange du poisson', 'Les oiseaux du lac', 'Un hiver au chalet']],
  vf: [['Le castor a une queue plate.', 1], ['La hutte est faite de pierres.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '🦫🪵', '🐿️🌰', '🐻🍯', '🦆🌾']],
});

T('t04', 'doc', 1, 'Tes yeux',
`Tu as deux yeux. Ils te servent à voir les couleurs, les formes et les amis. Tes paupières et tes cils protègent tes yeux de la poussière. Pour garder tes yeux en santé, tu peux porter des lunettes de soleil l’été. Il ne faut jamais frotter tes yeux avec des mains sales.`, {
  info: [['Qu’est-ce qui protège les yeux de la poussière?', 'Les paupières et les cils', 'Les oreilles', 'Les sourcils', 'Le nez'], ['Que peux-tu porter l’été pour garder tes yeux en santé?', 'Des lunettes de soleil', 'Un foulard', 'Des mitaines', 'Une tuque']],
  ordre: [['Remets ces idées dans l’ordre du texte.', 'À quoi servent les yeux', 'Ce qui protège les yeux', 'Les lunettes de soleil l’été', 'Ne pas frotter avec des mains sales']],
  qui: [['Combien d’yeux as-tu, selon le texte?', 'Deux', 'Un', 'Trois', 'Quatre'], ['Quand peux-tu porter des lunettes de soleil?', 'L’été', 'L’hiver', 'La nuit', 'Au bain']],
  infer: [['Pourquoi ne faut-il pas frotter ses yeux avec des mains sales?', 'Les microbes des mains peuvent leur faire mal', 'Les yeux deviennent trop grands', 'On ne peut plus fermer les yeux', 'Les mains sentent mauvais']],
  mot: [['Dans le texte, « protègent » veut dire…', 'gardent à l’abri du danger', 'lavent avec du savon', 'ferment en entier', 'font briller']],
  idee: [['De quoi parle ce texte?', 'Des yeux et de la façon d’en prendre soin', 'Des oreilles et du bruit', 'Des dents et du dentiste', 'Des couleurs de l’arc-en-ciel']],
  vf: [['On voit les couleurs grâce à nos yeux.', 1], ['Les cils servent à mieux entendre.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '👀🕶️', '👂🎧', '👃🌸', '🦷🪥']],
});

T('t05', 'recette', 1, 'Un bon chocolat chaud',
`Ingrédients : 1 tasse de lait, 1 cuillère à soupe de cacao, 1 cuillère à soupe de sucre.\nPréparation :\n1. Verse le lait dans une casserole.\n2. Ajoute le cacao et le sucre.\n3. Chauffe doucement en brassant.\n4. Verse dans une tasse. Attention, c’est chaud! Un adulte doit t’aider.`, {
  info: [['Combien de tasses de lait faut-il?', 'Une', 'Deux', 'Trois', 'Quatre'], ['Quel ingrédient donne le goût de chocolat?', 'Le cacao', 'Le sucre', 'Le lait', 'La farine']],
  ordre: [['Remets les étapes dans l’ordre.', 'Verser le lait dans la casserole', 'Ajouter le cacao et le sucre', 'Chauffer doucement en brassant', 'Verser dans une tasse']],
  qui: [['Qui doit t’aider?', 'Un adulte', 'Un ami', 'Un chien', 'Un frère'], ['Dans quoi chauffe-t-on le lait?', 'Dans une casserole', 'Dans un bol', 'Dans un four', 'Dans un sac']],
  infer: [['Pourquoi faut-il l’aide d’un adulte?', 'Le lait chaud peut brûler', 'Le cacao est interdit aux enfants', 'La tasse est trop lourde', 'Le sucre est dangereux']],
  mot: [['Dans le texte, « brasser » veut dire…', 'mélanger avec une cuillère', 'mettre au four', 'verser vers le haut', 'goûter']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Comment faire un chocolat chaud', 'Comment faire un gâteau', 'Comment laver une tasse', 'Comment traire une vache']],
  vf: [['On chauffe le lait en brassant.', 1], ['On ajoute le cacao avant de verser le lait.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '🥛🍫☕', '🍰🍓', '🍕🧀', '🥗🥕']],
});

T('t06', 'lettre', 1, 'Une carte de la mer',
`Gaspé, le 12 juillet\n\nChère mamie,\n\nJe suis à la mer avec papa. Hier, j’ai vu un rocher énorme avec des oiseaux. J’ai mangé du homard! C’est très bon. Je pense à toi.\n\nGros bisous,\nSamuel`, {
  info: [['Qu’est-ce que Samuel a mangé?', 'Du homard', 'Du poisson frit', 'Une crêpe', 'De la pizza'], ['Qu’est-ce que Samuel a vu hier?', 'Un rocher énorme avec des oiseaux', 'Une baleine', 'Un phare rouge', 'Un grand bateau']],
  ordre: [['Remets les parties de la carte dans l’ordre.', 'Le lieu et la date', 'Chère mamie', 'Le message', 'La signature de Samuel']],
  qui: [['À qui Samuel écrit-il?', 'À sa grand-mère', 'À sa maîtresse', 'À son frère', 'À sa voisine'], ['Avec qui Samuel est-il en voyage?', 'Avec son papa', 'Avec sa mamie', 'Avec un ami', 'Avec son oncle']],
  infer: [['Comment Samuel se sent-il?', 'Content', 'Fâché', 'Inquiet', 'Ennuyé']],
  mot: [['Dans le texte, « énorme » veut dire…', 'très grand', 'très petit', 'très vieux', 'très froid']],
  idee: [['Quelle phrase résume le mieux la carte?', 'Samuel raconte son voyage à la mer', 'Samuel demande de l’aide pour ses devoirs', 'Samuel invite mamie à un anniversaire', 'Samuel annonce un déménagement']],
  vf: [['La carte est écrite le 12 juillet.', 1], ['Samuel est en voyage avec sa maman.', 0]],
  image: [['Quelle image va le mieux avec cette carte?', '🌊🪨🐦', '🏔️⛷️', '🏙️🚕', '🐄🌾']],
});

T('t07', 'affiche', 1, 'Une vente à l’école',
`GRANDE VENTE DE GÂTEAUX\nQuand : samedi 10 mai, de 9 h à midi\nOù : à l’école Sainte-Marie, dans le gymnase\nPrix : 1 $ la part\nApporte tes pièces de monnaie!\nTout l’argent aide à acheter des livres pour la bibliothèque.`, {
  info: [['Quel jour a lieu la vente?', 'Samedi', 'Dimanche', 'Vendredi', 'Lundi'], ['Combien coûte une part de gâteau?', 'Un dollar', 'Deux dollars', 'Cinq dollars', 'Dix sous']],
  ordre: [['Remets les lignes de l’affiche dans l’ordre.', 'Le titre', 'La date et l’heure', 'L’endroit', 'Le prix']],
  qui: [['Où a lieu la vente?', 'Dans le gymnase de l’école', 'À la bibliothèque', 'Dans la cafétéria', 'Au parc'], ['À quelle heure la vente se termine-t-elle?', 'À midi', 'À 9 h', 'À 15 h', 'À 18 h']],
  infer: [['Pourquoi faut-il apporter des pièces de monnaie?', 'Pour acheter des gâteaux', 'Pour payer l’autobus', 'Pour jouer à la loterie', 'Pour donner aux chiens']],
  mot: [['Dans le texte, un « gymnase » est…', 'une grande salle pour faire du sport', 'un petit jardin', 'une salle de bain', 'un bureau']],
  idee: [['Quel est le sujet de l’affiche?', 'Une vente de gâteaux à l’école', 'Une pièce de théâtre', 'Un spectacle de magie', 'Un match de hockey']],
  vf: [['L’argent sert à acheter des livres.', 1], ['La vente a lieu un dimanche.', 0]],
  image: [['Quelle image va le mieux avec cette affiche?', '🎂🧁💵', '⚽🥅', '🎭🎟️', '🏊🌊']],
});

T('t08', 'poeme', 1, 'Plic, ploc',
`Plic, ploc, la pluie tombe sur le toit.\nPlic, ploc, la pluie chante pour moi.\nLes grenouilles sautent dans les flaques,\nmoi, je saute avec mes bottes jaunes.\nPlic, ploc, la pluie danse sur le toit.\nPlic, ploc, la pluie chante pour moi.`, {
  info: [['De quelle couleur sont les bottes?', 'Jaunes', 'Rouges', 'Vertes', 'Bleues'], ['Qui saute dans les flaques avec l’enfant?', 'Les grenouilles', 'Les canards', 'Les chats', 'Les oiseaux']],
  ordre: [['Remets ces moments dans l’ordre du poème.', 'La pluie tombe sur le toit', 'Les grenouilles sautent', 'L’enfant saute avec ses bottes', 'La pluie danse sur le toit']],
  qui: [['Sur quoi la pluie tombe-t-elle?', 'Sur le toit', 'Sur le lac', 'Sur la route', 'Sur la neige']],
  infer: [['Comment se sent l’enfant qui parle?', 'Joyeux', 'Triste', 'Effrayé', 'Fâché']],
  mot: [['Dans le poème, « plic, ploc » est…', 'le bruit de la pluie', 'le cri d’un oiseau', 'le son d’une cloche', 'le chant d’une grenouille']],
  idee: [['De quoi parle ce poème?', 'D’une journée de pluie qui rend joyeux', 'D’une tempête de neige', 'D’un voyage en bateau', 'D’un match de hockey']],
  vf: [['Le poème répète « plic, ploc ».', 1], ['Le poème parle de la neige.', 0]],
  image: [['Quelle image va le mieux avec ce poème?', '🌧️🐸👢', '☀️🏖️', '❄️⛄', '🌈🦋']],
});

T('t09', 'mode', 1, 'Planter un haricot',
`Tu as besoin : d’un pot, de terre, d’un haricot sec et d’eau.\n1. Remplis le pot de terre.\n2. Fais un petit trou avec ton doigt.\n3. Mets le haricot dans le trou et couvre-le de terre.\n4. Arrose un peu.\n5. Place le pot près d’une fenêtre.`, {
  info: [['Avec quoi fait-on le trou?', 'Avec son doigt', 'Avec une pelle', 'Avec un crayon', 'Avec une cuillère'], ['Où place-t-on le pot à la fin?', 'Près d’une fenêtre', 'Dans le frigo', 'Sous le lit', 'Dehors dans la neige']],
  ordre: [['Remets les étapes dans l’ordre.', 'Remplir le pot de terre', 'Faire un trou avec son doigt', 'Mettre le haricot et le couvrir', 'Arroser un peu']],
  qui: [['Combien d’étapes y a-t-il?', 'Cinq', 'Quatre', 'Six', 'Trois'], ['Que met-on dans le trou?', 'Le haricot', 'Le pot', 'L’eau', 'Une pierre']],
  infer: [['Pourquoi place-t-on le pot près d’une fenêtre?', 'La plante a besoin de lumière', 'Pour la cacher', 'Pour la garder au froid', 'Pour qu’elle entende du bruit']],
  mot: [['Dans le texte, « arroser » veut dire…', 'mouiller avec de l’eau', 'couper en petits morceaux', 'mettre au soleil', 'tasser avec la main']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Comment planter un haricot', 'Comment faire un gâteau', 'Les légumes du marché', 'Mon voyage à la ferme']],
  vf: [['On couvre le haricot de terre.', 1], ['On arrose avant de mettre la terre dans le pot.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '🌱🪴', '🍳🥚', '🎨🖌️', '🧱🔨']],
});

T('t10', 'bd', 1, 'Le ballon de Mimi',
`Case 1 : Une mouffette nommée Mimi regarde un ballon rouge dans le parc. Bulle : « Quel beau ballon! »\nCase 2 : Mimi pousse le ballon avec son nez. Il roule vers un ruisseau.\nCase 3 : Le ballon flotte sur l’eau. Bulle : « Oh non! »\nCase 4 : Un castor ramène le ballon. Bulle : « Voilà ton ballon! » Mimi sourit.`, {
  info: [['De quelle couleur est le ballon?', 'Rouge', 'Bleu', 'Jaune', 'Vert'], ['Qui ramène le ballon?', 'Un castor', 'Un écureuil', 'Un raton laveur', 'Un canard']],
  ordre: [['Remets les cases dans l’ordre.', 'Mimi regarde le ballon', 'Mimi pousse le ballon', 'Le ballon flotte sur l’eau', 'Un castor ramène le ballon']],
  qui: [['Qui est Mimi?', 'Une mouffette', 'Une souris', 'Une marmotte', 'Une chatte'], ['Où se passe l’histoire?', 'Dans un parc, près d’un ruisseau', 'Dans une école', 'Dans un champ de maïs', 'À la plage']],
  infer: [['Pourquoi Mimi dit-elle « Oh non! » dans la case 3?', 'Elle a peur de perdre son ballon', 'Elle est trop fatiguée', 'Elle voit un gros chien', 'Elle a mal au nez']],
  mot: [['Dans la case 3, « flotte » veut dire…', 'reste sur l’eau sans couler', 'tombe au fond', 'roule très vite', 'brille fort']],
  idee: [['Quel titre irait le mieux avec cette bande dessinée?', 'Le ballon de Mimi est sauvé', 'Mimi va à l’école', 'Un gâteau pour le castor', 'La grande tempête']],
  vf: [['Mimi est contente à la fin.', 1], ['Le ballon tombe dans un lac.', 0]],
  image: [['Quelle image irait dans la case 3?', '⚽🌊', '🦫🏠', '🦨🌙', '🍎🌳']],
});

T('t11', 'journal', 1, 'Trois jours de camping',
`Journal de bord de Zoé\nVendredi : Nous arrivons au camping. Papa monte la tente. Je ramasse du bois.\nSamedi : Il pleut un peu le matin. Après le dîner, nous faisons une randonnée. Je vois un orignal!\nDimanche : Nous faisons griller des guimauves. Demain, nous rentrons à la maison.`, {
  info: [['Que voit Zoé pendant la randonnée?', 'Un orignal', 'Un ours', 'Un renard', 'Un castor'], ['Qui monte la tente?', 'Papa', 'Maman', 'Zoé', 'Son frère']],
  ordre: [['Remets les événements dans l’ordre.', 'Zoé ramasse du bois', 'Zoé voit un orignal', 'Zoé fait griller des guimauves']],
  qui: [['Quel jour la famille arrive-t-elle au camping?', 'Vendredi', 'Samedi', 'Dimanche', 'Lundi'], ['Où est Zoé?', 'Au camping', 'À l’école', 'À la maison', 'À l’hôpital']],
  infer: [['Pourquoi Zoé ramasse-t-elle du bois?', 'Pour faire un feu', 'Pour construire une maison', 'Pour faire un dessin', 'Pour nourrir les poules']],
  mot: [['Dans le texte, une « randonnée » est…', 'une longue marche dans la nature', 'une course en auto', 'une baignade', 'un jeu de cartes']],
  idee: [['Que raconte surtout ce journal?', 'Les jours de camping de Zoé', 'Un jour à l’école', 'Une fête d’anniversaire', 'Un voyage à l’étranger']],
  vf: [['Zoé est encore au camping dimanche.', 1], ['Zoé fait griller des guimauves le vendredi.', 0]],
  image: [['Quelle image va le mieux avec ce journal?', '⛺🔥', '🏖️🏄', '🏫📚', '🎢🎡']],
});

/* ============================== NIVEAU 2 : Moyen ============================== */
T('t12', 'recit', 2, 'La grosse tempête',
`Vendredi soir, il tombe beaucoup de neige. Le lendemain matin, Félix ouvre la porte et reste surpris : le trottoir a disparu! Papa prend la pelle, et Félix prend sa petite pelle rouge. Ils déneigent l’entrée pendant une heure. Madame Roy, la voisine, apporte du chocolat chaud. Ensuite, Félix construit un grand fort avec ses amis Hugo et Maya. À la fin de la journée, il est fatigué mais fier de lui. Il s’endort dès qu’il se couche.`, {
  info: [['De quelle couleur est la petite pelle de Félix?', 'Rouge', 'Verte', 'Bleue', 'Jaune'], ['Qui apporte du chocolat chaud?', 'Madame Roy, la voisine', 'Maya', 'La maman de Félix', 'Hugo']],
  ordre: [['Remets les événements dans l’ordre.', 'La neige tombe', 'Félix et son papa déneigent l’entrée', 'Madame Roy apporte du chocolat chaud', 'Félix construit un fort']],
  qui: [['Avec qui Félix construit-il le fort?', 'Hugo et Maya', 'Papa et Maya', 'Madame Roy', 'Son frère et Hugo'], ['Quand la neige commence-t-elle à tomber?', 'Vendredi soir', 'Samedi matin', 'Jeudi midi', 'Dimanche soir']],
  infer: [['Pourquoi Félix s’endort-il vite le soir?', 'Il a travaillé et joué toute la journée', 'Il a mangé trop de chocolat', 'Il a peur du noir', 'Il est malade']],
  mot: [['Dans le texte, « déneiger » veut dire…', 'enlever la neige', 'ajouter de la neige', 'jouer dans la neige', 'faire fondre la neige'], ['Dans le texte, « fier » veut dire…', 'content de ce qu’on a fait', 'très inquiet', 'tout à fait seul', 'un peu triste']],
  idee: [['Quel titre résume le mieux le texte?', 'Une grosse journée de neige', 'Un voyage en avion', 'Le cadeau de grand-papa', 'Une visite au musée']],
  vf: [['Félix déneige l’entrée tout seul.', 0], ['Félix construit un fort avec ses amis.', 1]],
  image: [['Quelle image va le mieux avec ce texte?', '❄️🏠🧒', '☀️🏖️🧒', '🍂🍎🧒', '🌷🌱🧒']],
});

T('t13', 'conte', 2, 'La rivière qui chantait',
`Il était une fois un petit village au bord d’une grande rivière. Chaque matin, la meunière Rose devait porter un lourd sac de farine jusqu’au marché. Un jour, la rivière se mit à chanter : « Monte sur mon dos, Rose, et je t’emmènerai! » Rose hésita, puis elle posa son sac dans une barque. La rivière l’emporta doucement jusqu’au marché. Depuis ce jour, Rose remercie la rivière en lui chantant une chanson. Et la rivière chante encore aujourd’hui.`, {
  info: [['Qu’est-ce que Rose porte au marché?', 'Un sac de farine', 'Un panier de pommes', 'Un seau d’eau', 'Des fleurs'], ['Dans quoi Rose pose-t-elle son sac?', 'Dans une barque', 'Dans une charrette', 'Dans un panier', 'Sur son dos']],
  ordre: [['Remets les événements dans l’ordre.', 'La rivière se met à chanter', 'Rose pose son sac dans la barque', 'La rivière emporte Rose au marché', 'Rose chante une chanson pour la remercier']],
  qui: [['Où se trouve le village?', 'Au bord d’une rivière', 'Dans une forêt', 'Sur une montagne', 'Au bord de la mer'], ['Où Rose doit-elle aller chaque matin?', 'Au marché', 'À l’école', 'Au moulin du roi', 'Chez sa tante']],
  infer: [['Pourquoi Rose remercie-t-elle la rivière?', 'La rivière l’a aidée', 'La rivière est belle', 'La rivière l’a effrayée', 'La rivière est gelée']],
  mot: [['Dans le texte, « hésita » veut dire…', 'ne se décida pas tout de suite', 'partit en courant', 'éclata de rire', 'cria très fort'], ['Dans le texte, une « barque » est…', 'un petit bateau', 'une grosse valise', 'un chariot', 'une cabane']],
  idee: [['Quelle est l’idée principale du conte?', 'Une rivière magique aide Rose', 'Rose perd son sac', 'Rose devient reine', 'Le village est inondé']],
  vf: [['La rivière parle à Rose.', 1], ['Rose refuse l’aide de la rivière.', 0]],
  image: [['Quelle image va le mieux avec ce conte?', '🌊⛵🌾', '🏰👑', '⛄🏔️', '🚜🌽']],
});

T('t14', 'doc', 2, 'Le huard',
`Le huard à collier est un oiseau qui vit sur les lacs du Québec. Il a le dos noir avec des taches blanches et un long bec pointu. Il plonge sous l’eau pour attraper des poissons et peut rester jusqu’à une minute sans respirer. Au printemps, la femelle pond deux œufs dans un nid caché près de l’eau. Les parents les couvent chacun leur tour. Le huard pousse un cri qui ressemble à un long hurlement. On l’entend surtout le soir. Cet oiseau est même dessiné sur la pièce d’un dollar!`, {
  info: [['Que mange le huard?', 'Des poissons', 'Des graines', 'Des insectes seulement', 'Des fruits'], ['Combien d’œufs la femelle pond-elle?', 'Deux', 'Un', 'Cinq', 'Dix']],
  ordre: [['Remets ces idées dans l’ordre du texte.', 'Le huard vit sur les lacs', 'Il plonge pour pêcher', 'La femelle pond deux œufs', 'Le huard pousse un long cri']],
  qui: [['Où le huard vit-il?', 'Sur les lacs du Québec', 'Dans la mer', 'Dans le désert', 'Dans la ville'], ['Quand entend-on surtout le cri du huard?', 'Le soir', 'Le matin', 'À midi', 'Toute la journée']],
  infer: [['Pourquoi le nid est-il caché près de l’eau?', 'Pour protéger les œufs des dangers', 'Pour attirer les poissons', 'Pour cuire les œufs', 'Pour jouer']],
  mot: [['Dans le texte, « couvent » veut dire…', 'gardent au chaud pour que les œufs éclosent', 'lavent avec soin', 'cassent', 'cachent sous un arbre'], ['Dans le texte, « pointu » veut dire…', 'qui finit en pointe', 'très long', 'tout mou', 'plein de couleurs']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Le huard, l’oiseau des lacs', 'Les poissons du lac', 'Un hiver au Québec', 'Les nids dans les arbres']],
  vf: [['Le huard peut plonger sous l’eau.', 1], ['Le huard a un bec court et rond.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '🐦🌊🐟', '🐻🍯🌲', '🐧🧊', '🐮🌾']],
});

T('t15', 'doc', 2, 'Quand la neige fond',
`Au printemps, la neige fond et les journées deviennent plus longues. Les ruisseaux se remplissent d’eau, et les premières fleurs, comme les crocus, sortent de la terre. Les oiseaux migrateurs reviennent du sud. Ils construisent des nids dans les arbres. Chez les érables, la sève coule : c’est le temps des sucres! Les gens recueillent cette sève et la font bouillir pour fabriquer du sirop d’érable. Les ours se réveillent aussi après un long sommeil d’hiver.`, {
  info: [['Quel arbre donne la sève dont on fait le sirop?', 'L’érable', 'Le pin', 'Le bouleau', 'Le chêne'], ['Quelles fleurs sortent de terre?', 'Les crocus', 'Les tulipes', 'Les roses', 'Les marguerites']],
  ordre: [['Remets ces idées dans l’ordre du texte.', 'La neige fond', 'Les fleurs sortent de terre', 'Les oiseaux reviennent', 'On fait du sirop d’érable']],
  qui: [['Comment s’appelle la période où on récolte la sève?', 'Le temps des sucres', 'La saison des pommes', 'Le temps des fêtes', 'La semaine de relâche'], ['D’où reviennent les oiseaux migrateurs?', 'Du sud', 'Du nord', 'De la mer', 'De la ville']],
  infer: [['Pourquoi les oiseaux reviennent-ils à cette saison?', 'Il fait plus chaud et ils peuvent faire leur nid', 'Ils ont perdu leur chemin', 'Ils aiment la neige', 'Les ours les appellent']],
  mot: [['Dans le texte, « migrateurs » veut dire…', 'qui voyagent loin selon la saison', 'qui dorment tout l’hiver', 'qui chantent très fort', 'qui vivent sous la terre'], ['Dans le texte, « recueillent » veut dire…', 'ramassent', 'jettent', 'cassent', 'repeignent']],
  idee: [['Quelle phrase dit l’idée principale du texte?', 'C’est un temps de réveil pour la nature', 'L’hiver est la plus belle saison', 'Les ours mangent du miel', 'L’érable perd ses feuilles']],
  vf: [['Les ours se réveillent à cette saison.', 1], ['Les journées deviennent plus courtes.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '🌷🐦🌱', '❄️🧣⛄', '🍂🎃', '☀️🏖️']],
});

T('t16', 'recette', 2, 'Des crêpes pour le déjeuner',
`Ingrédients (pour 8 crêpes) :\n250 ml (1 tasse) de farine\n2 œufs\n500 ml (2 tasses) de lait\n1 pincée de sel\nun peu de beurre pour la poêle\nPréparation :\n1. Dans un grand bol, mélange la farine et le sel.\n2. Ajoute les œufs, puis verse le lait peu à peu en fouettant.\n3. Laisse reposer la pâte 15 minutes.\n4. Fais fondre un peu de beurre dans la poêle chaude et verse une louche de pâte.\n5. Retourne la crêpe quand le dessous est doré.\nSers-les avec du sirop d’érable!`, {
  info: [['Combien d’œufs faut-il?', 'Deux', 'Un', 'Trois', 'Quatre'], ['Combien de temps la pâte repose-t-elle?', '15 minutes', '5 minutes', '1 heure', '30 minutes']],
  ordre: [['Remets les étapes dans l’ordre.', 'Mélanger la farine et le sel', 'Ajouter les œufs et le lait', 'Laisser reposer la pâte', 'Cuire la pâte dans la poêle']],
  qui: [['Combien de crêpes obtient-on avec cette recette?', 'Huit', 'Quatre', 'Douze', 'Deux'], ['Avec quoi sert-on les crêpes?', 'Avec du sirop d’érable', 'Avec du ketchup', 'Avec de la soupe', 'Avec du fromage']],
  infer: [['Pourquoi verse-t-on le lait peu à peu en fouettant?', 'Pour que la pâte reste bien lisse', 'Pour que les œufs cuisent', 'Pour que le lait devienne chaud', 'Pour faire de la mousse']],
  mot: [['Dans le texte, « fouetter » veut dire…', 'mélanger vite avec un fouet', 'casser les œufs', 'chauffer fort', 'verser sur la table'], ['Dans le texte, « une pincée » est…', 'une toute petite quantité', 'un gros sac', 'une cuillère pleine', 'une tasse bien pleine']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Faire des crêpes à la maison', 'Un déjeuner à l’école', 'Le marché de fruits', 'Un gâteau de fête']],
  vf: [['On ajoute le beurre dans le bol de pâte.', 0], ['Il faut de la farine pour cette recette.', 1]],
  image: [['Quelle image va le mieux avec ce texte?', '🥞🍁🍳', '🍝🧀', '🥗🍅', '🍰🕯️']],
});

T('t17', 'lettre', 2, 'Une nouvelle école',
`Rimouski, le 3 octobre\n\nCher Émile,\n\nComment vas-tu? Moi, ça va bien. Ma nouvelle école est grande, mais ma maîtresse, madame Bouchard, est très gentille. Hier, j’ai trouvé une amie, Alice. Nous avons joué au ballon à la récréation. Par contre, tu me manques beaucoup! Peux-tu venir à Rimouski pendant la semaine de relâche? J’aimerais te montrer le grand fleuve.\n\nÀ bientôt,\nCamille`, {
  info: [['Comment s’appelle la maîtresse de Camille?', 'Madame Bouchard', 'Madame Tremblay', 'Madame Roy', 'Madame Alice'], ['Qu’est-ce que Camille veut montrer à Émile?', 'Le grand fleuve', 'Sa nouvelle école', 'Son chien', 'Sa chambre']],
  ordre: [['Remets les événements dans l’ordre.', 'Camille arrive dans une nouvelle école', 'Camille se fait une amie', 'Camille écrit à Émile', 'Camille invite Émile']],
  qui: [['À qui la lettre est-elle adressée?', 'À Émile', 'À Alice', 'À madame Bouchard', 'À maman'], ['De quelle ville la lettre est-elle écrite?', 'Rimouski', 'Québec', 'Gatineau', 'Laval']],
  infer: [['Que ressent Camille envers Émile?', 'Il lui manque', 'Camille est en colère contre lui', 'Camille a oublié qui il est', 'Camille a peur de lui']],
  mot: [['Dans le texte, « gentille » veut dire…', 'aimable avec les autres', 'très stricte', 'toujours fâchée', 'très petite'], ['Dans le texte, « la semaine de relâche » est…', 'une pause de l’école', 'une fête de quartier', 'un examen', 'un voyage de classe']],
  idee: [['De quoi parle surtout la lettre?', 'De la nouvelle école de Camille et d’une invitation', 'D’un cadeau d’anniversaire', 'D’un accident de vélo', 'D’un voyage en Europe']],
  vf: [['Camille a déjà trois amis à sa nouvelle école.', 0], ['Camille demande à Émile de venir à Rimouski.', 1]],
  image: [['Quelle image va le mieux avec cette lettre?', '🏫⚽🌊', '🏖️🏄', '🎄🎁', '🚒🔥']],
});

T('t18', 'affiche', 2, 'Un spectacle à l’école',
`GRAND SPECTACLE DE TALENTS\nÀ l’école Jean-Lesage\nVendredi 14 juin, à 18 h 30 (les portes ouvrent à 18 h)\nSalle des fêtes de l’école\nEntrée : 3 $ pour les enfants, 5 $ pour les adultes. C’est gratuit pour les enfants de moins de 4 ans.\nAu programme : chant, magie, danse et blagues!\nUne collation sera vendue sur place.\nPour t’inscrire : parle à madame Karine avant le 7 juin.`, {
  info: [['Combien coûte l’entrée pour un enfant?', '3 $', '5 $', 'C’est gratuit', '10 $'], ['À quelle heure commence le spectacle?', '18 h 30', '18 h', '19 h', '20 h']],
  ordre: [['Remets ces moments dans l’ordre.', 'On s’inscrit avant le 7 juin', 'Les portes ouvrent à 18 h', 'Le spectacle commence à 18 h 30']],
  qui: [['Qui peut entrer gratuitement?', 'Les enfants de moins de 4 ans', 'Les enfants de 7 ans', 'Les adultes', 'Les élèves de l’école'], ['À qui faut-il parler pour s’inscrire?', 'À madame Karine', 'Au directeur', 'À la secrétaire', 'À monsieur Jean']],
  infer: [['Pourquoi les portes ouvrent-elles avant le début du spectacle?', 'Pour laisser le temps de s’installer', 'Pour vendre moins de billets', 'Pour fermer l’école', 'Pour changer la date']],
  mot: [['Dans le texte, « au programme » veut dire…', 'ce qui sera présenté', 'ce qu’on a oublié', 'ce qu’on a mangé', 'ce qui est interdit'], ['Dans le texte, « gratuit » veut dire…', 'qui ne coûte rien', 'qui coûte cher', 'qui est trop lourd', 'qui est caché']],
  idee: [['Quel événement l’affiche annonce-t-elle?', 'Un spectacle où les élèves montrent leurs talents', 'Un tournoi de soccer', 'Une sortie au zoo', 'Un souper de Noël']],
  vf: [['Il y aura de la magie au spectacle.', 1], ['Le spectacle a lieu au gymnase.', 0]],
  image: [['Quelle image va le mieux avec cette affiche?', '🎤🎭✨', '🏒🥅', '🍎🥕', '📚✏️']],
});

T('t19', 'poeme', 2, 'Danse de feuilles',
`Les feuilles dansent dans le vent,\nrouges, jaunes, orangées.\nElles tournent, elles volent,\nelles font des tapis colorés.\nLes outardes partent vers le sud,\nen formant un grand V dans le ciel.\nMoi, je ramasse des feuilles,\net je les garde dans mon cahier.`, {
  info: [['Où l’enfant garde-t-il les feuilles?', 'Dans son cahier', 'Dans sa poche', 'Dans une boîte', 'Dans un sac'], ['Quelles couleurs ont les feuilles?', 'Rouges, jaunes et orangées', 'Vertes et bleues', 'Blanches et grises', 'Roses et mauves']],
  ordre: [['Remets ces moments dans l’ordre du poème.', 'Les feuilles dansent', 'Les feuilles font des tapis', 'Les outardes partent', 'L’enfant garde des feuilles']],
  qui: [['Quels animaux volent en formant un V?', 'Les outardes', 'Les écureuils', 'Les ours', 'Les poissons'], ['Vers où partent les outardes?', 'Vers le sud', 'Vers le nord', 'Vers la mer', 'Vers la montagne']],
  infer: [['Pourquoi les outardes partent-elles vers le sud?', 'Il va faire froid bientôt', 'Elles ont perdu leur chemin', 'Elles cherchent des feuilles', 'Elles veulent jouer dans le vent']],
  mot: [['Dans le poème, « orangées » veut dire…', 'de couleur orange', 'pleines d’oranges', 'qui sentent bon', 'très froides'], ['Dans le poème, les « outardes » sont…', 'de gros oiseaux', 'des insectes', 'des fleurs', 'des arbres']],
  idee: [['Quelle est l’idée du poème?', 'La beauté de la nature à une certaine saison', 'Le plaisir de se baigner', 'Un jour d’école difficile', 'Le bruit de la ville']],
  vf: [['L’enfant ramasse des feuilles.', 1], ['Les feuilles restent immobiles dans l’arbre.', 0]],
  image: [['Quelle image va le mieux avec ce poème?', '🍁🍂🦆', '☃️❄️', '🌷🌞', '🏖️🌊']],
});

T('t20', 'mode', 2, 'Un avion en papier',
`Matériel : une feuille de papier de format lettre.\n1. Plie la feuille en deux dans le sens de la longueur, puis ouvre-la.\n2. Plie les deux coins du haut vers le pli du milieu.\n3. Plie encore les côtés vers le milieu pour faire une pointe.\n4. Replie l’avion en deux, puis plie chaque côté pour faire les ailes.\n5. Tiens l’avion sous le corps et lance-le doucement vers l’avant.\nConseil : ne lance jamais ton avion vers le visage de quelqu’un.`, {
  info: [['De quoi a-t-on besoin?', 'D’une feuille de papier', 'De colle et de ciseaux', 'De carton', 'D’une règle'], ['Où tient-on l’avion pour le lancer?', 'Sous le corps', 'Par la pointe', 'Par les ailes', 'Au bout de la queue']],
  ordre: [['Remets les étapes dans l’ordre.', 'Plier la feuille en deux et l’ouvrir', 'Plier les coins du haut vers le milieu', 'Plier les côtés pour faire une pointe', 'Faire les ailes']],
  qui: [['Quelle forme obtient-on à l’étape 3?', 'Une pointe', 'Un rond', 'Un carré', 'Une étoile'], ['Vers qui ou quoi ne faut-il jamais lancer l’avion?', 'Vers le visage de quelqu’un', 'Vers le ciel', 'Vers un mur', 'Vers la fenêtre ouverte']],
  infer: [['Pourquoi donne-t-on le conseil à la fin?', 'Pour éviter de blesser quelqu’un', 'Pour que l’avion vole plus loin', 'Pour que le papier ne se déchire pas', 'Pour gagner la partie']],
  mot: [['Dans le texte, « le pli » est…', 'la marque qu’on fait en pliant le papier', 'le bout d’un crayon', 'un trou', 'une sorte de colle'], ['Dans le texte, « doucement » veut dire…', 'sans force', 'très vite', 'avec colère', 'à l’envers']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Comment fabriquer un avion en papier', 'Comment dessiner un oiseau', 'Comment lancer un ballon', 'Comment lire une carte']],
  vf: [['On lance l’avion doucement.', 1], ['On commence par plier les ailes.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '📄✈️', '🚀🌕', '⛵🌊', '🪁🌬️']],
});

T('t21', 'bd', 2, 'Biscuit a peur',
`Case 1 : Dans la cuisine, Biscuit, un petit chien brun, regarde des boîtes de carton. Bulle : « Pourquoi y a-t-il des boîtes partout? »\nCase 2 : Maman sort de la chambre. Bulle : « On déménage demain, Biscuit! »\nCase 3 : Biscuit baisse les oreilles et se cache sous la table.\nCase 4 : Zoé s’assoit près de lui avec son os préféré. Bulle : « Ne t’inquiète pas, tu viendras avec nous. »\nCase 5 : Biscuit remue la queue et lèche la joue de Zoé.`, {
  info: [['Quelle sorte d’animal est Biscuit?', 'Un petit chien brun', 'Un chat gris', 'Un lapin blanc', 'Un hamster roux'], ['Où Biscuit se cache-t-il?', 'Sous la table', 'Dans une boîte', 'Derrière le canapé', 'Dans sa niche']],
  ordre: [['Remets les cases dans l’ordre.', 'Biscuit voit des boîtes', 'Maman annonce le déménagement', 'Biscuit se cache sous la table', 'Zoé rassure Biscuit']],
  qui: [['Qui s’assoit près de Biscuit avec un os?', 'Zoé', 'Maman', 'Papa', 'Le voisin'], ['Quand a lieu le déménagement?', 'Demain', 'Aujourd’hui', 'La semaine prochaine', 'Hier']],
  infer: [['Pourquoi Biscuit se cache-t-il dans la case 3?', 'Il est inquiet à cause du déménagement', 'Il veut jouer à cache-cache', 'Il a faim', 'Il a trop chaud']],
  mot: [['Dans la case 4, « Ne t’inquiète pas » veut dire…', 'N’aie pas peur, tout ira bien', 'Fais attention à la table', 'Reste ici', 'Va chercher ton os']],
  idee: [['Quel titre résume le mieux cette bande dessinée?', 'Biscuit a peur de déménager, puis il est rassuré', 'Biscuit perd son os', 'Biscuit va chez le vétérinaire', 'Zoé achète une maison']],
  vf: [['Zoé rassure Biscuit.', 1], ['Biscuit est triste à la fin.', 0]],
  image: [['Quelle image irait dans la case 3?', '🐶😟', '🐶😄', '👩📦', '🐱🐟']],
});

T('t22', 'journal', 2, 'En kayak sur le lac',
`Journal de bord du capitaine Léo – sortie en kayak\nLundi, 8 h : Je pars du quai avec mon oncle Luc. Le lac est calme comme un miroir.\nLundi, 10 h : Nous voyons un huard avec son petit sur le dos! Je prends une photo.\nLundi, midi : Nous pique-niquons sur une petite île. Un écureuil vole une de mes noix.\nLundi, 15 h : Le vent se lève et de gros nuages arrivent. Nous revenons vite au quai. Je suis fatigué, mais heureux.`, {
  info: [['Avec qui Léo part-il en kayak?', 'Avec son oncle Luc', 'Avec son père', 'Avec un ami', 'Avec sa tante'], ['Qu’est-ce que l’écureuil vole?', 'Une noix', 'Un sandwich', 'Une pomme', 'Une photo']],
  ordre: [['Remets les événements dans l’ordre.', 'Léo part du quai', 'Léo voit un huard et son petit', 'Léo pique-nique sur une île', 'Léo revient à cause du vent']],
  qui: [['Où Léo pique-nique-t-il?', 'Sur une petite île', 'Sur le quai', 'Dans le kayak', 'Au chalet'], ['À quelle heure Léo voit-il le huard?', '10 h', '8 h', 'Midi', '15 h']],
  infer: [['Pourquoi Léo et son oncle reviennent-ils vite au quai?', 'Le temps devient mauvais', 'Ils ont trop faim', 'L’écureuil est parti', 'Ils ont perdu une rame']],
  mot: [['Dans le texte, « calme comme un miroir » veut dire…', 'sans vagues, très lisse', 'plein de reflets rouges', 'très froid', 'très profond'], ['Dans le texte, « le vent se lève » veut dire…', 'le vent commence à souffler', 'le vent disparaît', 'le vent fait lever le soleil', 'le vent change de couleur']],
  idee: [['Quelle phrase résume le mieux le journal?', 'Une belle journée en kayak sur le lac', 'Une tempête sur la mer', 'Une journée à l’école', 'Une visite au zoo']],
  vf: [['Léo prend une photo d’un huard.', 1], ['Le temps est mauvais toute la journée.', 0]],
  image: [['Quelle image va le mieux avec ce journal?', '🛶🌊🐦', '🚜🌾', '🏒❄️', '🎡🎢']],
});

/* ============================== NIVEAU 3 : Difficile ============================== */
T('t23', 'recit', 3, 'Le coffre sous l’établi',
`Chaque dimanche, Noah accompagne grand-papa Gilles au vieux hangar derrière la maison. Grand-papa fouille dans ses outils en fredonnant. Aujourd’hui, Noah remarque un drôle de coffre cadenassé sous l’établi.\n— Qu’y a-t-il là-dedans? demande-t-il.\nGrand-papa sourit mystérieusement et lui tend une petite clé rouillée. Les mains de Noah tremblent un peu. Le coffre grince en s’ouvrant. À l’intérieur, il y a une locomotive en bois, peinte à la main.\n— Je l’ai fabriquée quand j’avais ton âge, explique grand-papa. Maintenant, elle est à toi.\nNoah ne sait pas quoi dire. Il serre la locomotive contre son cœur.`, {
  info: [['Où se trouve le coffre?', 'Sous l’établi', 'Dans la maison', 'Sur une étagère', 'Derrière la porte'], ['Que contient le coffre?', 'Une locomotive en bois', 'Des outils', 'Des photos', 'Des billes']],
  ordre: [['Remets les événements dans l’ordre.', 'Noah remarque le coffre', 'Grand-papa lui donne une clé', 'Le coffre s’ouvre', 'Noah serre la locomotive']],
  qui: [['Quel jour a lieu l’histoire?', 'Un dimanche', 'Un samedi', 'Un lundi', 'Un vendredi'], ['Où se passe la scène?', 'Dans le hangar derrière la maison', 'Dans le salon', 'Dans le garage de l’école', 'Dans un musée']],
  infer: [['Pourquoi les mains de Noah tremblent-elles?', 'Il est ému et impatient', 'Il a très froid', 'Il est en colère', 'Il est malade'], ['Pourquoi Noah ne sait-il pas quoi dire à la fin?', 'Il est trop ému', 'Il est fâché', 'Il a oublié la question', 'Il s’ennuie']],
  mot: [['Dans le texte, « fredonnant » veut dire…', 'chantant doucement sans les mots', 'criant fort', 'sifflant très fort', 'parlant tout seul'], ['Dans le texte, « mystérieusement » veut dire…', 'd’une façon qui cache un secret', 'd’une façon très fâchée', 'en faisant du bruit', 'en courant']],
  idee: [['Quel est le message de l’histoire?', 'Un grand-père partage un souvenir précieux', 'Un enfant trouve un trésor volé', 'Un hangar brûle', 'Un jouet est cassé']],
  vf: [['Grand-papa a fabriqué la locomotive.', 1], ['Noah ouvre le coffre sans clé.', 0]],
  image: [['Quelle image montre la fin de l’histoire?', '👦🚂', '👦🎣', '👦🚲', '👦⚽']],
});

T('t24', 'conte', 3, 'Le géant Boréal',
`Au sommet d’une montagne vivait un géant nommé Boréal. L’hiver, il avait si froid qu’il soufflait sur les villages pour se réchauffer… mais son souffle gelait les toits et les rivières! Les villageois, découragés, tinrent conseil. La plus petite, une fillette nommée Éloïse, proposa :\n— Offrons-lui une tuque!\nLes tricoteuses se mirent au travail. Pendant trois nuits, elles tricotèrent une tuque immense, aussi grande qu’une grange. Quand Boréal l’enfila, il sourit de bonheur. Plus jamais il ne souffla sur le village. Et chaque hiver, les enfants lui apportent un bonbon pour le remercier.`, {
  info: [['Qui propose d’offrir une tuque?', 'Éloïse', 'Boréal', 'Une tricoteuse', 'Le maire'], ['Pendant combien de nuits les villageoises tricotent-elles?', 'Trois', 'Une', 'Sept', 'Dix']],
  ordre: [['Remets les événements dans l’ordre.', 'Boréal souffle sur les villages', 'Éloïse propose une tuque', 'Les tricoteuses fabriquent la tuque', 'Boréal ne souffle plus sur le village']],
  qui: [['Où vit Boréal?', 'Au sommet d’une montagne', 'Dans une forêt', 'Au bord du fleuve', 'Dans une grotte sous la mer'], ['À quelle saison Boréal souffle-t-il sur les villages?', 'L’hiver', 'L’été', 'Le printemps', 'L’automne']],
  infer: [['Pourquoi le souffle du géant est-il un problème?', 'Il gèle les toits et les rivières', 'Il fait fondre la neige', 'Il fait voler les tuques', 'Il fait un grand bruit'], ['Pourquoi Boréal sourit-il en enfilant la tuque?', 'Il a enfin chaud', 'Il a gagné un prix', 'Il est fâché', 'Il a faim']],
  mot: [['Dans le texte, « découragés » veut dire…', 'qui ont perdu espoir', 'qui ont très faim', 'qui sont très heureux', 'qui dorment'], ['Dans le texte, « tinrent conseil » veut dire…', 'se sont réunis pour discuter', 'ont fermé les portes', 'ont chanté ensemble', 'ont quitté le village']],
  idee: [['Quelle leçon peut-on tirer de ce conte?', 'Une bonne idée peut régler un grand problème', 'Il faut toujours avoir peur des géants', 'Les petits ne savent rien', 'Il ne faut jamais tricoter']],
  vf: [['La tuque est toute petite.', 0], ['Les enfants remercient le géant chaque hiver.', 1]],
  image: [['Quelle image va le mieux avec la fin du conte?', '🧶🏔️', '🐟🌊', '🚜🌽', '🏖️🌴']],
});

T('t25', 'doc', 3, 'L’orignal',
`L’orignal est le plus grand cerf du monde. Un mâle adulte peut peser plus de 500 kilos, autant que deux grosses motos! Il vit dans les forêts du Québec, près des lacs et des marécages, où il se nourrit de plantes aquatiques, de feuilles et d’écorce. En automne, le mâle porte de grands bois en forme de pelle. Chaque hiver, il les perd, et de nouveaux bois repoussent au printemps. L’orignal voit mal, mais son odorat et son ouïe sont excellents. Malgré sa taille, il court vite et nage très bien. Il faut l’observer de loin, car il peut devenir dangereux s’il se sent menacé.`, {
  info: [['De quoi se nourrit l’orignal?', 'De plantes aquatiques, de feuilles et d’écorce', 'De poissons', 'De viande', 'De noix seulement'], ['Quand l’orignal perd-il ses bois?', 'Chaque hiver', 'Chaque été', 'Au printemps', 'Chaque automne']],
  ordre: [['Remets ces idées dans l’ordre du texte.', 'L’orignal est le plus grand cerf', 'Il mange des plantes et des feuilles', 'Il perd ses bois chaque hiver', 'Il faut l’observer de loin']],
  qui: [['Où vit l’orignal?', 'Dans les forêts près des lacs', 'Dans les champs de blé', 'Dans la toundra glacée', 'Au bord de la mer'], ['Quels sens de l’orignal sont excellents?', 'L’odorat et l’ouïe', 'La vue et le toucher', 'Le goût et la vue', 'Le toucher seulement']],
  infer: [['Pourquoi l’orignal vit-il près des lacs?', 'Il y trouve la nourriture qu’il aime', 'Il construit sa maison dans l’eau', 'Il a peur de la forêt', 'Il veut éviter les motos'], ['Pourquoi doit-on rester loin d’un orignal?', 'Il peut attaquer s’il a peur', 'Il aime jouer avec les gens', 'Il ne voit rien du tout', 'Il est invisible']],
  mot: [['Dans le texte, un « marécage » est…', 'un endroit plein d’eau et de boue', 'une montagne', 'un champ de blé', 'un désert'], ['Dans le texte, « menacé » veut dire…', 'en danger ou effrayé', 'bien nourri', 'très heureux', 'tout seul']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'L’orignal, le géant des forêts', 'Les chasseurs d’orignaux', 'La vie dans un marécage', 'Les bois des cerfs en été']],
  vf: [['L’orignal voit très bien.', 0], ['Les bois repoussent au printemps.', 1]],
  image: [['Quelle image va le mieux avec ce texte?', '🦌🌲🏞️', '🐘🌴', '🐧🧊', '🐪🏜️']],
});

T('t26', 'doc', 3, 'Le cœur',
`Ton cœur est un muscle de la grosseur de ton poing. Il est situé au milieu de ta poitrine, un peu vers la gauche. Il fonctionne jour et nuit : il bat environ 90 fois par minute quand tu es calme! Chaque battement envoie du sang dans tout ton corps par de petits tuyaux appelés vaisseaux. Le sang transporte l’oxygène, qui donne de l’énergie à tes muscles. Quand tu cours, ton cœur bat plus vite, parce que tes muscles ont besoin de plus d’oxygène. Pour prendre soin de ton cœur, bouge chaque jour, mange des fruits et des légumes, et dors bien.`, {
  info: [['Où se trouve le cœur?', 'Au milieu de la poitrine, un peu vers la gauche', 'Dans le ventre', 'Dans la tête', 'Dans la jambe'], ['Qu’est-ce que le sang transporte?', 'L’oxygène', 'Le sucre', 'L’eau de pluie', 'Les microbes']],
  ordre: [['Remets ces idées dans l’ordre du texte.', 'La grosseur et l’endroit du cœur', 'Le cœur bat jour et nuit', 'Le sang circule dans les vaisseaux', 'Comment prendre soin de son cœur']],
  qui: [['Quand le cœur bat-il plus vite?', 'Quand tu cours', 'Quand tu dors', 'Quand tu lis calmement', 'Quand tu es assis'], ['De quelle grosseur est le cœur?', 'Comme un poing', 'Comme un ballon', 'Comme un pois', 'Comme une tête']],
  infer: [['Pourquoi le cœur bat-il plus vite quand tu cours?', 'Les muscles ont besoin de plus d’oxygène', 'Il a peur', 'Il est fatigué', 'Il veut s’arrêter'], ['Que se passerait-il si le cœur s’arrêtait de battre?', 'Le sang ne circulerait plus dans le corps', 'On dormirait mieux', 'On ne ressentirait plus le froid', 'Les muscles grossiraient']],
  mot: [['Dans le texte, un « vaisseau » est…', 'un petit tuyau où circule le sang', 'un bateau', 'un os très long', 'une sorte de muscle'], ['Dans le texte, « fonctionne » veut dire…', 'travaille, marche', 'dort', 'disparaît', 'fait semblant']],
  idee: [['Quelle est l’idée principale du texte?', 'Le cœur est important et on doit en prendre soin', 'Le sang est rouge', 'Les muscles sont gros', 'Le sommeil guérit tout']],
  vf: [['Le cœur ne se repose jamais, même la nuit.', 1], ['Le cœur est situé dans la tête.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '🫀🏃', '🧠📚', '👂🎧', '🦷🪥']],
});

T('t27', 'recette', 3, 'La soupe aux légumes',
`Soupe aux légumes (4 portions) — Préparation : 10 minutes. Cuisson : 30 minutes.\nIngrédients : 2 carottes, 1 pomme de terre, 1 oignon, 1 branche de céleri, 1 litre de bouillon, du sel et du poivre.\nPréparation :\n1. Demande à un adulte de couper l’oignon. Lave et épluche les autres légumes.\n2. Un adulte coupe les légumes en petits dés.\n3. Dans une grande casserole, fais chauffer le bouillon. Ajoute les légumes.\n4. Quand ça bout, baisse le feu et laisse mijoter 30 minutes.\n5. Goûte et ajoute du sel et du poivre au besoin. Attention : la soupe est brûlante! Laisse-la tiédir avant de la manger.`, {
  info: [['Combien de carottes faut-il?', 'Deux', 'Une', 'Quatre', 'Trois'], ['Combien de temps laisse-t-on mijoter la soupe?', '30 minutes', '10 minutes', '1 heure', '5 minutes']],
  ordre: [['Remets les étapes dans l’ordre.', 'Laver et éplucher les légumes', 'Faire chauffer le bouillon', 'Baisser le feu et laisser mijoter', 'Goûter et assaisonner']],
  qui: [['Combien de portions la recette donne-t-elle?', 'Quatre', 'Deux', 'Six', 'Huit'], ['Qui coupe les légumes en dés?', 'Un adulte', 'L’enfant seul', 'Le voisin', 'Un ami']],
  infer: [['Pourquoi faut-il laisser tiédir la soupe avant de la manger?', 'Pour ne pas se brûler la langue', 'Pour qu’elle devienne plus salée', 'Pour qu’elle bouille plus fort', 'Pour que les légumes poussent'], ['Pourquoi un adulte coupe-t-il les légumes?', 'Pour éviter de se couper avec un couteau', 'Parce que les légumes sont dangereux', 'Parce que l’enfant n’a pas faim', 'Parce que la soupe est froide']],
  mot: [['Dans le texte, « mijoter » veut dire…', 'cuire doucement longtemps', 'cuire très vite à feu fort', 'refroidir au frigo', 'mélanger sans arrêt'], ['Dans le texte, « éplucher » veut dire…', 'enlever la peau', 'couper en rondelles', 'faire cuire', 'faire sécher']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Préparer une bonne soupe aux légumes', 'Cuire un poulet rôti', 'Faire une tarte aux pommes', 'Acheter des légumes au marché']],
  vf: [['Il faut un litre de bouillon.', 1], ['On ajoute les légumes avant de chauffer le bouillon.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '🍲🥕🥔', '🥞🍁', '🍕🧀', '🍰🍓']],
});

T('t28', 'lettre', 3, 'Une demande au maire',
`Sherbrooke, le 20 septembre\n\nMonsieur le maire,\n\nJe m’appelle Chloé et je suis en deuxième année à l’école Les Bourgeons. Chaque matin, je traverse la rue Belvédère pour aller à l’école, mais les autos roulent très vite. La semaine passée, une voiture a presque frappé mon ami Thomas. Pourriez-vous installer un feu pour piétons ou demander à un brigadier d’aider les élèves? Nous serions tous plus en sécurité.\n\nJe vous remercie d’avance de votre réponse.\n\nChloé Gagnon`, {
  info: [['Dans quelle école Chloé va-t-elle?', 'Les Bourgeons', 'Belvédère', 'Jean-Lesage', 'Sainte-Marie'], ['Quelle rue Chloé traverse-t-elle chaque matin?', 'La rue Belvédère', 'La rue Principale', 'La rue Gagnon', 'La rue de l’École']],
  ordre: [['Remets les idées dans l’ordre de la lettre.', 'Chloé se présente', 'Chloé explique le problème', 'Chloé raconte ce qui est arrivé à Thomas', 'Chloé demande une solution']],
  qui: [['À qui la lettre est-elle adressée?', 'Au maire', 'À la directrice', 'Au policier', 'À Thomas'], ['De quelle ville Chloé écrit-elle?', 'Sherbrooke', 'Québec', 'Granby', 'Laval']],
  infer: [['Pourquoi Chloé écrit-elle au maire?', 'Le maire peut décider de changer la rue', 'Le maire est son ami', 'Thomas ne sait pas lire', 'Le maire aime les enfants'], ['Comment Chloé se sent-elle probablement devant cette rue?', 'Inquiète', 'Joyeuse', 'Ennuyée', 'Fière']],
  mot: [['Dans le texte, des « piétons » sont…', 'des personnes qui marchent', 'des personnes en auto', 'des personnes à vélo', 'des personnes à cheval'], ['Dans le texte, un « brigadier » est…', 'un adulte qui aide à traverser la rue', 'un joueur de hockey', 'un conducteur d’autobus', 'un livreur de pizza']],
  idee: [['Quelle est la demande principale de la lettre?', 'Rendre la traversée de la rue plus sûre', 'Fermer l’école', 'Construire un parc', 'Réparer l’autobus']],
  vf: [['Une voiture a presque frappé Thomas.', 1], ['Chloé est en troisième année.', 0]],
  image: [['Quelle image va le mieux avec cette lettre?', '🚦🚸🚗', '🏖️🏝️', '🎪🤹', '🚒🔥']],
});

T('t29', 'affiche', 3, 'Cherche chat perdu',
`CHAT PERDU!\nNous cherchons Moka, un chat à poil long, orange et blanc. Il porte un collier bleu avec une clochette.\nIl a disparu mardi soir, près du parc Lafontaine, rue des Érables.\nMoka est très peureux : si tu le vois, ne cours pas après lui. Parle-lui doucement et appelle-nous.\nTéléphone : 514 555-0123\nUne récompense est offerte : une boîte de biscuits faits maison!\nMerci de nous aider!`, {
  info: [['De quelle couleur est le collier de Moka?', 'Bleu', 'Rouge', 'Vert', 'Noir'], ['Quel jour Moka a-t-il disparu?', 'Mardi soir', 'Lundi matin', 'Jeudi soir', 'Dimanche soir']],
  ordre: [['Remets les parties de l’affiche dans l’ordre.', 'Description du chat', 'Où et quand il a disparu', 'Conseils si on le voit', 'Le numéro et la récompense']],
  qui: [['Près de quel endroit Moka a-t-il disparu?', 'Près du parc Lafontaine', 'Près de l’école', 'Près d’un lac', 'Près du marché'], ['Que doit-on faire si on voit Moka?', 'Lui parler doucement et appeler', 'Courir vers lui', 'L’attraper avec un filet', 'L’ignorer']],
  infer: [['Pourquoi ne faut-il pas courir après Moka?', 'Il a peur facilement et pourrait s’enfuir', 'Il aime jouer à la tag', 'Il est trop rapide pour nous', 'Il est dangereux'], ['Comment les auteurs de l’affiche se sentent-ils?', 'Inquiets pour Moka', 'Fâchés contre les voisins', 'Fiers de leur chat', 'Ennuyés']],
  mot: [['Dans le texte, une « récompense » est…', 'un cadeau pour remercier', 'une punition', 'un secret', 'une chanson'], ['Dans le texte, « peureux » veut dire…', 'qui a facilement peur', 'qui a faim', 'qui court vite', 'qui dort beaucoup']],
  idee: [['Quel titre résumerait le mieux l’affiche?', 'Aidez-nous à retrouver Moka', 'Un chat à adopter', 'Concours du plus beau chat', 'Les chats de la ville']],
  vf: [['Moka porte une clochette.', 1], ['La récompense est de l’argent.', 0]],
  image: [['Quelle image va le mieux avec cette affiche?', '🐱🔔🔍', '🐶🦴', '🐟🎣', '🐰🥕']],
});

T('t30', 'poeme', 3, 'Silence sur le lac',
`Le lac dort sous un drap de brume.\nLe soleil se lève en ouvrant ses doigts roses\net caresse le bout des sapins.\nUn huard appelle, tout au loin.\nLe canot glisse sans faire de bruit,\nla rame murmure : « Chut, c’est le matin. »\nMoi, j’ai le cœur plein de silence\net je souris au monde qui commence.`, {
  info: [['Qui appelle au loin?', 'Un huard', 'Un loup', 'Un hibou', 'Un canard'], ['Sur quoi le canot glisse-t-il?', 'Sur l’eau du lac', 'Sur la neige', 'Sur le sable', 'Sur la glace']],
  ordre: [['Remets ces moments dans l’ordre du poème.', 'Le lac dort sous la brume', 'Le soleil se lève', 'Le canot glisse sur l’eau', 'La personne sourit']],
  qui: [['Qui parle à la fin du poème?', 'Une personne dans un canot', 'Le huard', 'Le lac', 'Le soleil'], ['À quel moment de la journée se passe le poème?', 'Le matin', 'Le soir', 'La nuit', 'L’après-midi']],
  infer: [['Comment la personne se sent-elle?', 'Calme et heureuse', 'Inquiète', 'Fâchée', 'Pressée']],
  mot: [['Dans le poème, « un drap de brume » veut dire…', 'un brouillard léger qui couvre le lac', 'un vrai drap blanc', 'un nuage de pluie', 'de la fumée de feu'], ['Dans le poème, « murmure » veut dire…', 'dit tout bas', 'crie très fort', 'chante en dansant', 'se casse']],
  idee: [['Quelle impression le poème donne-t-il?', 'Un moment de paix dans la nature', 'Une grosse tempête', 'Une course de canots', 'Un feu de camp bruyant']],
  vf: [['Le poème parle d’un lac.', 1], ['Le canot fait beaucoup de bruit.', 0]],
  image: [['Quelle image va le mieux avec ce poème?', '🌅🛶🏞️', '🌃🌆', '⛄❄️', '🏜️🌵']],
});

T('t31', 'mode', 3, 'Une mangeoire à oiseaux',
`Matériel : un grand carton de lait (vide et propre), des ciseaux, un bâton de bois, de la corde, des graines de tournesol.\n1. Demande à un adulte de percer, de chaque côté du carton, une grande ouverture ronde.\n2. Passe le bâton de bois à travers le carton, sous les ouvertures : l’oiseau s’y posera.\n3. Fais un petit trou en haut du carton et attache la corde.\n4. Remplis le fond de graines de tournesol.\n5. Suspends la mangeoire à une branche, loin des chats.\nAttention : change les graines souvent pour qu’elles ne moisissent pas.`, {
  info: [['Que met-on dans le fond du carton?', 'Des graines de tournesol', 'Du pain', 'Du sable', 'De l’eau'], ['À quoi sert le bâton de bois?', 'À servir de perchoir', 'À tenir la corde', 'À remuer les graines', 'À ouvrir le carton']],
  ordre: [['Remets les étapes dans l’ordre.', 'Percer les ouvertures', 'Passer le bâton de bois', 'Attacher la corde', 'Remplir de graines']],
  qui: [['Où suspend-on la mangeoire?', 'À une branche', 'Au toit', 'À la clôture', 'Au mur du garage'], ['Qui doit percer les ouvertures?', 'Un adulte', 'Un oiseau', 'L’enfant seul', 'Le facteur']],
  infer: [['Pourquoi suspend-on la mangeoire loin des chats?', 'Pour protéger les oiseaux', 'Pour que les chats mangent des graines', 'Pour garder la corde sèche', 'Pour économiser des graines'], ['Pourquoi faut-il changer les graines souvent?', 'Pour éviter qu’elles pourrissent', 'Pour qu’elles changent de couleur', 'Pour qu’elles deviennent plus petites', 'Pour attirer les chats']],
  mot: [['Dans le texte, « suspends » veut dire…', 'accroche en l’air', 'mets par terre', 'jette', 'cache'], ['Dans le texte, « moisissent » veut dire…', 'se couvrent de petites taches pourries', 'deviennent plus gros', 'se mettent à briller', 'fondent']],
  idee: [['Quel titre irait le mieux avec ce texte?', 'Fabriquer une mangeoire à oiseaux', 'Nettoyer un aquarium', 'Cuisiner des graines', 'Construire une maison de chien']],
  vf: [['On attache la corde en haut du carton.', 1], ['On utilise un pot de plastique.', 0]],
  image: [['Quelle image va le mieux avec ce texte?', '🐦🌻', '🐟🫧', '🐕🦴', '🐝🍯']],
});

T('t32', 'bd', 3, 'Les deux écureuils',
`Case 1 : En automne, Noisette, l’écureuil, ramasse des glands à toute vitesse. Bulle : « Il faut faire des provisions pour l’hiver! »\nCase 2 : Son ami Chicot dort au soleil, sur une branche. Bulle : « Pas besoin de se presser… »\nCase 3 : L’hiver arrive. Il neige fort. Chicot, maigre, frappe à la porte de Noisette. Son ventre gargouille.\nCase 4 : Noisette hésite, puis ouvre la porte. Bulle : « Entre, mon ami. »\nCase 5 : Les deux amis croquent des glands près du feu. Bulle de Chicot : « La prochaine fois, je ferai comme toi. »`, {
  info: [['Que ramasse Noisette?', 'Des glands', 'Des champignons', 'Des fraises', 'Des fleurs'], ['Où Chicot dort-il?', 'Sur une branche, au soleil', 'Dans un terrier', 'Dans une grotte', 'Près du feu']],
  ordre: [['Remets les cases dans l’ordre.', 'Noisette ramasse des glands', 'Chicot dort au soleil', 'Chicot frappe à la porte de Noisette', 'Les deux amis croquent des glands']],
  qui: [['À quelle saison Chicot frappe-t-il à la porte?', 'En hiver', 'En automne', 'Au printemps', 'En été'], ['Qui a fait des provisions?', 'Noisette', 'Chicot', 'Les deux amis', 'Personne']],
  infer: [['Pourquoi le ventre de Chicot gargouille-t-il?', 'Il a faim', 'Il a froid', 'Il est en colère', 'Il a trop mangé'], ['Pourquoi Chicot dit-il « La prochaine fois, je ferai comme toi »?', 'Il a compris qu’il faut se préparer', 'Il veut dormir plus', 'Il veut une nouvelle maison', 'Il est fâché contre Noisette']],
  mot: [['Dans la case 1, des « provisions » sont…', 'de la nourriture mise de côté', 'des jouets', 'des habits', 'des branches'], ['Dans la case 3, « gargouille » veut dire…', 'fait du bruit parce qu’il a faim', 'fait du bruit parce qu’il a froid', 'devient tout rond', 'se met à briller']],
  idee: [['Quelle leçon cette bande dessinée enseigne-t-elle?', 'Il vaut mieux se préparer à l’avance', 'Il faut toujours dormir', 'L’hiver est trop long', 'Les glands sont dangereux']],
  vf: [['Noisette refuse d’aider Chicot.', 0], ['Chicot est maigre en hiver.', 1]],
  image: [['Quelle image irait dans la case 3?', '🐿️❄️🚪', '🌰🐿️🍂', '🐿️😴☀️', '🐿️🔥🌰']],
});

T('t33', 'journal', 3, 'Une soirée d’étoiles',
`Journal de bord de Rosalie, astronome en herbe\nMardi, 19 h : Il fait noir et le ciel est sans nuages. Papa installe le télescope dans la cour. Je mets ma tuque, car il fait frais.\nMardi, 20 h : Je regarde la Lune. Je vois des cratères, comme des trous dans un fromage! Je dessine ce que j’observe.\nMardi, 21 h 30 : Je repère une étoile très brillante qui ne scintille pas. Papa croit que c’est une planète, peut-être Vénus. Je note l’heure et sa position dans mon carnet.\nMercredi : Je veux vérifier si elle est au même endroit.`, {
  info: [['Où le télescope est-il installé?', 'Dans la cour', 'Dans le salon', 'Sur le toit', 'Au parc'], ['Que dessine Rosalie?', 'Ce qu’elle observe sur la Lune', 'Une planète', 'Son père', 'Le télescope']],
  ordre: [['Remets les événements dans l’ordre.', 'Papa installe le télescope', 'Rosalie observe la Lune', 'Rosalie repère une étoile brillante', 'Rosalie note l’heure dans son carnet']],
  qui: [['Quel jour Rosalie observe-t-elle le ciel?', 'Mardi', 'Lundi', 'Mercredi', 'Jeudi'], ['Qui croit que l’étoile est une planète?', 'Papa', 'Rosalie', 'Un ami', 'La maîtresse']],
  infer: [['Pourquoi Rosalie met-elle sa tuque?', 'Il fait frais le soir', 'Pour cacher ses cheveux', 'Pour mieux voir la Lune', 'Pour être drôle'], ['Pourquoi veut-elle revoir l’étoile mercredi?', 'Pour savoir si elle a bougé', 'Pour la vendre', 'Pour dormir plus tôt', 'Pour la peindre en rouge']],
  mot: [['Dans le texte, « scintille » veut dire…', 'brille en clignotant', 'tombe vite', 'fait du bruit', 'change de forme'], ['Dans le texte, « repère » veut dire…', 'trouve et remarque', 'perd', 'dessine en grand', 'range']],
  idee: [['Quel est le sujet du journal?', 'Une soirée d’observation du ciel', 'Un voyage sur la Lune', 'Une partie de hockey', 'Une recette de gâteau']],
  vf: [['Il y a beaucoup de nuages ce soir-là.', 0], ['Rosalie compare les cratères à des trous dans un fromage.', 1]],
  image: [['Quelle image va le mieux avec ce journal?', '🔭🌙⭐', '🏊🌊', '🎣🐟', '🚲🏞️']],
});

/* ------------------------------- moteur de questions ------------------------------- */
const TIPS = {
  info: 'Cherche dans le texte les mots de la question, puis relis la phrase.',
  ordre: 'Cherche ce qui arrive en premier, puis les mots d’ordre : d’abord, ensuite, puis, enfin.',
  qui: 'Le qui, le où et le quand sont souvent écrits au début du texte. Relis-le.',
  infer: 'La réponse n’est pas écrite mot à mot : utilise les indices du texte et ce que tu sais.',
  mot: 'Relis la phrase autour du mot : les autres mots t’aident à comprendre.',
  idee: 'Demande-toi : de quoi parle tout le texte, du début à la fin?',
  vf: 'Retrouve dans le texte la phrase qui en parle, puis compare avec l’affirmation.',
  image: 'Regarde bien les détails de chaque image et cherche-les dans le texte.',
};
const KINDS = ['info', 'ordre', 'qui', 'infer', 'mot', 'idee', 'vf', 'type', 'image'];

function typeQs(t) {
  const g = GENRES[t.g], others = Object.keys(GENRES).filter((k) => k !== t.g && !g.no.includes(k));
  // mauvaises réponses : déterminées par le texte pour que les clés et les options soient stables
  const n = parseInt(t.id.slice(1), 10), pick = (arr, f) => [0, 1, 2].map((i) => arr[(n * f + i) % arr.length]);
  return [
    { kind: 'type', k: 'type', prompt: 'Quel type de texte est-ce?', right: g.type, wrongs: pick(others, 2).map((k) => GENRES[k].type), tip: g.tip },
    { kind: 'type', k: 'but', prompt: 'Pourquoi a-t-on écrit ce texte?', right: g.intent, wrongs: pick(others, 5).map((k) => GENRES[k].intent), tip: g.tip },
  ];
}

// toutes les questions d’un texte : { kind, k, prompt, right, wrongs, tiles?, tf?, tip, img? }
const QS = new Map();
for (const t of TEXTS) {
  const out = [];
  const add = (kind, arr, f) => (arr || []).forEach((e, i) => out.push({ kind, k: `${kind}${i}`, ...f(e), tip: TIPS[kind] }));
  add('info', t.q.info, ([p, r, ...w]) => ({ prompt: p, right: r, wrongs: w }));
  add('ordre', t.q.ordre, ([p, ...tiles]) => ({ prompt: p, tiles }));
  add('qui', t.q.qui, ([p, r, ...w]) => ({ prompt: p, right: r, wrongs: w }));
  add('infer', t.q.infer, ([p, r, ...w]) => ({ prompt: p, right: r, wrongs: w }));
  add('mot', t.q.mot, ([p, r, ...w]) => ({ prompt: p, right: r, wrongs: w }));
  add('idee', t.q.idee, ([p, r, ...w]) => ({ prompt: p, right: r, wrongs: w }));
  add('vf', t.q.vf, ([s, v]) => ({ prompt: `Vrai ou faux? ${s}`, right: v ? 'Vrai' : 'Faux', wrongs: [v ? 'Faux' : 'Vrai'] }));
  out.push(...typeQs(t));
  add('image', t.q.image, ([p, r, ...w]) => ({ prompt: p, right: r, wrongs: w, img: true }));
  QS.set(t.id, out);
}

// lecture à voix haute : les lignes de poème / de BD sont séparées par une petite pause
const speakable = (t) => `${t.title}. ${t.text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => (/[.!?:;,…»)]$/.test(l) ? l : `${l},`)).join(' ')}`;

function build(t, q, level, first) {
  const key = `${t.id}-${q.k}`;
  const stim = { text: `${t.title}\n\n${t.text}` };
  const say = fx(first ? `${speakable(t)} ${q.prompt}` : q.prompt);
  if (q.tiles) return { type: 'order', key, prompt: q.prompt, say, tiles: q.tiles, joiner: ' → ', stimulus: stim, tip: q.tip };
  const mk = (x) => (q.img ? { emoji: x } : { text: x });
  const n = q.right === 'Vrai' || q.right === 'Faux' ? 2 : level === 1 ? 3 : 4;
  return { type: 'choice', key, prompt: q.prompt, say, stimulus: stim, options: [mk(q.right), ...q.wrongs.slice(0, n - 1).map(mk)], answer: 0, ...(q.img ? { cols: 2 } : {}), tip: q.tip };
}

const byLevel = (pred) => [1, 2, 3].map((lv) => TEXTS.filter((t) => t.lv === lv && pred(t)));

// unité par compétence : une question d’un certain genre de question, sur un texte du niveau
const skillUnit = (id, icon, fr, en, pfeq, kind) => {
  const pool = byLevel(() => true);
  const items = (lv) => pool[lv - 1].flatMap((t) => QS.get(t.id).filter((q) => q.kind === kind).map((q) => [t, q]));
  return {
    id, icon, title: { fr, en }, pfeq,
    generate(level, R) { const [t, q] = R.pick(items(level)); return build(t, q, level, level === 1); },
    allSay() { return collectSay(this); },
  };
};

// unité par genre : une partie = un texte et 6 questions
const genreUnit = (id, icon, fr, en, pfeq, genre) => {
  const pool = byLevel((t) => t.g === genre);
  const all = (lv) => pool[lv - 1].flatMap((t) => QS.get(t.id).map((q) => [t, q]));
  return {
    id, icon, title: { fr, en }, pfeq,
    generate(level, R) { const [t, q] = R.pick(all(level)); return build(t, q, level, level === 1); },
    session(level, R) {
      const t = R.pick(pool[level - 1]), qs = QS.get(t.id);
      const first = qs.findIndex((q) => q.kind === 'info');
      const rest = R.sample(qs.map((_, i) => i).filter((i) => i !== first), 5).sort((a, b) => a - b);
      return [first, ...rest].map((i, j) => build(t, qs[i], level, j === 0));
    },
    allSay() { return collectSay(this); },
  };
};

// toutes les voix fixes possibles (pour l’enregistrement ElevenLabs)
function collectSay(u) {
  const out = new Map();
  for (const level of [1, 2, 3]) {
    const R = makeRng(7000 + level);
    for (let i = 0; i < 1500; i++) {
      for (const q of (u.session && i % 3 === 0 ? u.session(level, R) : [u.generate(level, R)])) if (q.say && FIXED.has(q.say.text)) out.set(q.say.text, { text: q.say.text, lang: FR });
    }
  }
  return [...out.values()];
}

/* ------------------------------------ unités ------------------------------------ */
const P = 'Lecture — compréhension de textes variés (Progression MEQ, 1er cycle)';
const f120 = skillUnit('f120', '🔎', 'Trouver l’information dans un texte', 'Finding information in a text', P + ' : repérer une information explicite', 'info');
const f121 = skillUnit('f121', '🔢', 'Remettre les idées en ordre', 'Putting ideas in order', P + ' : ordre des événements et des parties', 'ordre');
const f122 = skillUnit('f122', '🧭', 'Qui? Où? Quand? Combien?', 'Who? Where? When? How many?', P + ' : personnages, lieu, moment', 'qui');
const f123 = skillUnit('f123', '🕵️', 'Deviner ce qui n’est pas écrit', 'Guessing what is not written', P + ' : inférence simple', 'infer');
const f124 = skillUnit('f124', '💬', 'Le sens d’un mot dans le texte', 'The meaning of a word in context', P + ' : sens d’un mot selon le contexte', 'mot');
const f125 = skillUnit('f125', '💡', 'L’idée principale et le titre', 'Main idea and title', P + ' : idée principale, titre, message', 'idee');
const f126 = skillUnit('f126', '✅', 'Vrai ou faux?', 'True or false?', P + ' : vérifier une affirmation dans le texte', 'vf');
const f127 = skillUnit('f127', '🎯', 'Quel genre de texte? Pourquoi?', 'What kind of text? Why?', P + ' : genre de texte et intention de l’auteur', 'type');
const f128 = skillUnit('f128', '🖼️', 'Le texte et l’image', 'Text and picture', P + ' : lien entre le texte et l’image', 'image');

const f129 = genreUnit('f129', '📖', 'Lire un récit', 'Reading a story', P + ' : le récit', 'recit');
const f130 = genreUnit('f130', '🧙', 'Lire un conte', 'Reading a tale', P + ' : le conte', 'conte');
const f131 = genreUnit('f131', '🦫', 'Lire un texte documentaire', 'Reading a fact text', P + ' : le texte documentaire (animaux, saisons, corps humain)', 'doc');
const f132 = genreUnit('f132', '🥞', 'Lire une recette', 'Reading a recipe', P + ' : la recette', 'recette');
const f133 = genreUnit('f133', '💌', 'Lire une lettre ou une carte postale', 'Reading a letter or a postcard', P + ' : la lettre et la carte postale', 'lettre');
const f134 = genreUnit('f134', '📢', 'Lire une affiche ou une invitation', 'Reading a poster or an invitation', P + ' : l’affiche et l’invitation', 'affiche');
const f135 = genreUnit('f135', '🎵', 'Lire un poème ou une comptine', 'Reading a poem or a rhyme', P + ' : le poème et la comptine', 'poeme');
const f136 = genreUnit('f136', '🛠️', 'Lire un mode d’emploi', 'Reading instructions', P + ' : le mode d’emploi', 'mode');
const f137 = genreUnit('f137', '💭', 'Lire une bande dessinée', 'Reading a comic', P + ' : la bande dessinée (cases décrites)', 'bd');
const f138 = genreUnit('f138', '🧭', 'Lire un journal de bord', 'Reading a log book', P + ' : le journal de bord', 'journal');

export const units = [f120, f121, f122, f123, f124, f125, f126, f127, f128, f129, f130, f131, f132, f133, f134, f135, f136, f137, f138];

export const GROUPS = [
  { id: 'lect3', icon: '🔎', title: { fr: 'Comprendre un texte', en: 'Understanding a text' }, ids: ['f120', 'f121', 'f122', 'f123', 'f124', 'f125', 'f126', 'f127', 'f128'] },
  { id: 'lect3h', icon: '📖', title: { fr: 'Histoires, poèmes et BD', en: 'Stories, poems and comics' }, ids: ['f129', 'f130', 'f135', 'f137', 'f138'] },
  { id: 'lect3u', icon: '📰', title: { fr: 'Textes pour s’informer', en: 'Texts that inform' }, ids: ['f131', 'f132', 'f133', 'f134', 'f136'] },
];
