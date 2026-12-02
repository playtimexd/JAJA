// French shelf — book ids in shelf order. js/livres.js holds the shelf order (BOOKS); keep both lists in sync.
// Pictures use the shared kits in ../livres-en/art/kit.js and kit2.js.
export const OLD_BOOKS = [
  'trois-petits-cochons', 'hibou-peur-du-noir', 'bruno-le-castor', 'la-tuque-magique', 'cabane-a-sucre',
  'jour-de-tempete', 'jardin-de-grand-papa', 'dragon-de-la-ruelle', 'voyage-de-perle', 'robot-de-la-bibliotheque',
];
export const NEW_BOOKS = [
  'la-rentree-de-zoe', 'papa-fait-des-crepes', 'la-tire-collante', 'la-patinoire-du-quartier', 'la-carte-au-tresor-du-grenier',
  'le-nouvel-ami-de-leo', 'le-geant-du-mont-tranquille', 'le-voyage-d-une-goutte', 'le-lynx-de-la-foret', 'la-vie-des-abeilles',
  'minou-le-chat-de-lea', 'il-pleut-sur-la-ville', 'une-journee-au-parc', 'mon-premier-velo', 'le-bonhomme-de-neige-de-nina', 'les-pommes-de-mamie',
];
export const BOOKS = [...OLD_BOOKS, ...NEW_BOOKS];
