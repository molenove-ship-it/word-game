// VOWEL HEIST — every tuning number and the word list in one place.
// The words and clues below are this game's own: common English words with
// one-line clues written for this game. A word is shown as its consonant
// skeleton (vowels stolen, blanks in their place) plus its clue.
export const FIELD = { width: 1280, height: 720 };

/** Seconds of play per heist. */
export const TIME_LIMIT = 90;

/** The five vowels the bandit stole — the only tiles in the tray. */
export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

/** Points for a cracked word, per letter of the word. */
export const POINTS_PER_LETTER = 10;
/** Bonus for cracking a word with no wrong vowel placed on it. */
export const CLEAN_BONUS = 25;
/** Streak bonus: +5 per streak level past the first, capped. */
export const STREAK_BONUS_PER_LEVEL = 5;
export const STREAK_BONUS_CAP = 25;
/** Speed bonus: cracked within 8 s of the word being dealt / within 15 s. */
export const SPEED_FAST_SECONDS = 8;
export const SPEED_FAST_BONUS = 10;
export const SPEED_SLOW_SECONDS = 15;
export const SPEED_SLOW_BONUS = 5;
/** What a wrong CRACK IT costs, and what a hint costs. */
export const WRONG_PENALTY = 10;
export const HINT_COST = 15;

/** How many words must be cracked before longer words join the deal. */
export const BANDS = [
  { solved: 0, min: 4, max: 5 },
  { solved: 3, min: 5, max: 6 },
  { solved: 6, min: 6, max: 8 },
];

/** Rank titles by final score. */
export const RANKS = [
  { score: 0, title: 'PICKPOCKET' },
  { score: 200, title: 'BURGLAR' },
  { score: 400, title: 'SAFE-CRACKER' },
  { score: 600, title: 'MASTER THIEF' },
  { score: 800, title: 'LEGEND OF THE VAULT' },
];

/** Where the best heist is kept between visits (this browser only). */
export const BEST_KEY = 'vowel-heist.best';

export const PALETTE = {
  backdrop: '#171226',
  panel: '#221a35',
  panelEdge: '#3a2f5c',
  gold: '#f5c542',
  goldDim: '#a8873a',
  cream: '#f4efe4',
  muted: '#a89fc0',
  green: '#58d68d',
  red: '#e5534b',
  teal: '#4fc3f7',
  tile: '#2c2444',
  tileEdge: '#4a3f6e',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/**
 * The word list: [word, clue]. Every word is 4-8 letters, A-Z only, with at
 * least one vowel; Y is never stolen (it stays on show as a consonant).
 * Clues are written for this game so the skeleton + clue point at one word.
 */
export const WORDS = [
  // 4 letters
  ['BEAR', 'A big furry animal that sleeps all winter'],
  ['CAKE', 'You blow out candles on it'],
  ['COIN', 'Small round metal money'],
  ['DOOR', 'You knock on it to come in'],
  ['FIRE', 'It burns, crackles and gives off heat'],
  ['GAME', 'You play it for fun'],
  ['GOLD', 'A shiny yellow metal, worth a fortune'],
  ['HAND', 'It has five fingers and a thumb'],
  ['JUMP', 'To leap up into the air'],
  ['KING', 'He wears a crown and rules a land'],
  ['LEAF', 'It falls from a tree in autumn'],
  ['MOON', 'It lights up the night sky'],
  ['NEST', 'A bird builds its home from twigs'],
  ['RAIN', 'It falls from grey clouds'],
  ['SONG', 'You sing it, verse and chorus'],
  ['STAR', 'It twinkles high in the night sky'],
  ['TREE', 'It grows tall, with leaves and branches'],
  ['WIND', 'It blows the leaves around'],
  ['WOLF', 'It howls at the moon'],
  ['BOOK', 'You open it and read the story'],
  ['FISH', 'It swims and breathes through gills'],
  ['LION', 'A big cat with a mane'],
  ['MILK', 'It comes from a cow, white in a glass'],
  ['ROAD', 'Cars drive along it'],
  // 5 letters
  ['APPLE', 'A red fruit that grows on a tree'],
  ['BEACH', 'Sand, sea and sunshine'],
  ['BREAD', 'You slice it and spread butter on it'],
  ['CHAIR', 'You sit on it at the table'],
  ['CLOUD', 'A white puff drifting in the sky'],
  ['DANCE', 'You move to the music'],
  ['EAGLE', 'A great bird with sharp eyes'],
  ['FLAME', 'The bright tongue of a fire'],
  ['GRAPE', 'A small fruit that grows in bunches'],
  ['HEART', 'It beats in your chest'],
  ['HORSE', 'You ride it, it wears a saddle'],
  ['JUICE', 'You squeeze it from an orange'],
  ['LIGHT', 'It chases the dark away'],
  ['MAGIC', 'Tricks that seem impossible'],
  ['MUSIC', 'Melody and rhythm you can hum'],
  ['OCEAN', 'A huge stretch of salty water'],
  ['PAINT', 'You brush it onto a wall'],
  ['PIANO', 'A big instrument with black and white keys'],
  ['QUEEN', 'She wears a crown beside the king'],
  ['RIVER', 'Water flowing to the sea'],
  ['ROBOT', 'A machine that moves and beeps'],
  ['SNAKE', 'It slithers and hisses'],
  ['STONE', 'A small hard piece of rock'],
  ['STORM', 'Thunder, lightning and heavy rain'],
  ['SUGAR', 'Sweet white grains for your tea'],
  ['TABLE', 'You eat dinner at it'],
  ['TIGER', 'A big striped cat'],
  ['TRAIN', 'It runs on rails and carries people'],
  ['WATER', 'You drink it when you are thirsty'],
  ['WHALE', 'The biggest animal in the sea'],
  ['WORLD', 'The Earth and everyone on it'],
  ['ZEBRA', 'A horse in black and white stripes'],
  ['ANGEL', 'A heavenly being with wings'],
  ['BERRY', 'A tiny sweet fruit from a bush'],
  ['GHOST', 'A spooky spirit that haunts old houses'],
  ['LEMON', 'A sour yellow fruit'],
  // 6 letters
  ['BANANA', 'A yellow fruit monkeys love'],
  ['BRIDGE', 'It carries a road over a river'],
  ['CASTLE', 'A king lives in it, with towers and a moat'],
  ['CIRCUS', 'Clowns, acrobats and a big top'],
  ['DRAGON', 'A fire-breathing beast with wings'],
  ['FLOWER', 'It blooms, smells sweet and has petals'],
  ['FOREST', 'A place full of tall trees'],
  ['GUITAR', 'You strum its six strings'],
  ['HAMMER', 'You hit nails with it'],
  ['ISLAND', 'Land with sea all around it'],
  ['JUNGLE', 'A hot wild forest full of vines'],
  ['LADDER', 'You climb it to reach high places'],
  ['MARKET', 'Stalls selling fruit, bread and flowers'],
  ['MONKEY', 'It swings through the trees by its tail'],
  ['ORANGE', 'A round citrus fruit, also a colour'],
  ['PARROT', 'A bright bird that can copy your words'],
  ['PIRATE', 'He hunts for buried treasure'],
  ['PLANET', 'Earth is one; Mars is another'],
  ['PUZZLE', 'Pieces you fit together to make a picture'],
  ['ROCKET', 'It blasts off into space'],
  ['SCHOOL', 'Children learn there every day'],
  ['SECRET', 'Something you whisper and never tell'],
  ['SPIDER', 'It spins a web and has eight legs'],
  ['SUNSET', 'The sky turns gold as the day ends'],
  ['TEMPLE', 'An old sacred building'],
  ['TURTLE', 'It carries its home on its back'],
  ['VIOLIN', 'You play it with a bow'],
  ['WINTER', 'Snow, scarves and cold nights'],
  ['YELLOW', 'The colour of the sun and lemons'],
  ['ZIPPER', 'It opens and closes your jacket'],
  // 7 letters
  ['BALLOON', 'It floats up, filled with air'],
  ['CAPTAIN', 'He commands the ship'],
  ['DIAMOND', 'A sparkling gem, the hardest stone'],
  ['DOLPHIN', 'A clever sea animal that jumps the waves'],
  ['FIREFLY', 'A tiny insect that glows at night'],
  ['JOURNEY', 'A long trip from one place to another'],
  ['LANTERN', 'A lamp you carry in the dark'],
  ['LIBRARY', 'A quiet place full of books'],
  ['OCTOPUS', 'It has eight arms and hides in the sea'],
  ['PENGUIN', 'A bird that waddles on the ice'],
  ['POPCORN', 'It pops in the pan at the movies'],
  ['RAINBOW', 'Colours arched across the sky after rain'],
  ['TEACHER', 'She helps children learn at school'],
  ['TORNADO', 'A wild spinning wind that roars'],
  ['VILLAGE', 'A small cluster of houses in the country'],
  ['VOLCANO', 'A mountain that can erupt with lava'],
  ['WARRIOR', 'A brave fighter from long ago'],
  ['BALCONY', 'A small platform outside an upstairs room'],
  ['COMPASS', 'Its needle always points north'],
  ['DESKTOP', 'A computer that sits on a desk'],
  // 8 letters
  ['BACKPACK', 'You carry your books in it to school'],
  ['BIRTHDAY', 'The day you were born, with cake and candles'],
  ['COMPUTER', 'A machine with a keyboard and a screen'],
  ['DINOSAUR', 'A giant lizard from long, long ago'],
  ['ELEPHANT', 'The biggest land animal, with a trunk'],
  ['FIREWORK', 'It bursts in the sky on celebration nights'],
  ['FOOTBALL', 'You kick it into the goal'],
  ['KEYBOARD', 'Its keys spell out your words'],
  ['MOUNTAIN', 'A huge peak of rock and snow'],
  ['SANDWICH', 'Bread with a tasty filling inside'],
  ['SUNSHINE', 'Warm light from a clear sky'],
  ['TREASURE', 'Gold and jewels hidden away by pirates'],
];
