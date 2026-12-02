// Syllable Soup — words.js
// The word pantry: every word the game can serve, with the clue the player
// reads and the syllables the word is chopped into. Words are grouped by
// how many beats they have, so a game starts gentle and ends long.
// Every entry here is a common everyday word: the puzzle is the order,
// never an obscure word.

export const WORD_BANK = [
  // ---- 2 beats: the first course ----
  { word: 'APPLE', syllables: ['AP', 'PLE'], clue: 'Keeps the doctor away, so they say.' },
  { word: 'GUITAR', syllables: ['GUI', 'TAR'], clue: 'Six strings you strum.' },
  { word: 'RAINBOW', syllables: ['RAIN', 'BOW'], clue: 'Colours in the sky after rain.' },
  { word: 'POPCORN', syllables: ['POP', 'CORN'], clue: 'It bursts in the cinema.' },
  { word: 'DOLPHIN', syllables: ['DOL', 'PHIN'], clue: 'A clever swimmer that clicks and leaps.' },
  { word: 'PENGUIN', syllables: ['PEN', 'GUIN'], clue: 'A bird in a tuxedo that cannot fly.' },
  { word: 'LANTERN', syllables: ['LAN', 'TERN'], clue: 'A little lamp you carry in the dark.' },
  { word: 'MOUNTAIN', syllables: ['MOUN', 'TAIN'], clue: 'You climb it, then shout from the top.' },
  // ---- 3 beats: the main course ----
  { word: 'PYRAMID', syllables: ['PYR', 'A', 'MID'], clue: 'A pointy tomb in the desert sand.' },
  { word: 'TORNADO', syllables: ['TOR', 'NA', 'DO'], clue: 'A spinning funnel of wind.' },
  { word: 'VOLCANO', syllables: ['VOL', 'CA', 'NO'], clue: 'A mountain that sometimes erupts.' },
  { word: 'BANANA', syllables: ['BA', 'NA', 'NA'], clue: 'Yellow, bendy, monkeys love it.' },
  { word: 'UMBRELLA', syllables: ['UM', 'BREL', 'LA'], clue: 'Opens above you when it rains.' },
  { word: 'CHOCOLATE', syllables: ['CHOC', 'O', 'LATE'], clue: 'Sweet brown squares that melt in your mouth.' },
  { word: 'ELEPHANT', syllables: ['EL', 'E', 'PHANT'], clue: 'The biggest land animal, with a trunk.' },
  { word: 'SUNFLOWER', syllables: ['SUN', 'FLOW', 'ER'], clue: 'A tall yellow bloom that follows the sun.' },
  { word: 'HAMBURGER', syllables: ['HAM', 'BUR', 'GER'], clue: 'A beef patty in a bun.' },
  { word: 'JELLYFISH', syllables: ['JEL', 'LY', 'FISH'], clue: 'A wobbly stinger drifting in the sea.' },
  { word: 'COMPUTER', syllables: ['COM', 'PUT', 'ER'], clue: 'It runs the game you are playing right now.' },
  { word: 'BUTTERFLY', syllables: ['BUT', 'TER', 'FLY'], clue: "A caterpillar's colourful second life." },
  { word: 'WATERFALL', syllables: ['WA', 'TER', 'FALL'], clue: 'A river that takes a leap off a cliff.' },
  { word: 'ADVENTURE', syllables: ['AD', 'VEN', 'TURE'], clue: 'A bold journey into the unknown.' },
  // ---- 4 beats: the long simmer ----
  { word: 'CATERPILLAR', syllables: ['CAT', 'ER', 'PIL', 'LAR'], clue: 'A munching crawler, soon to be a butterfly.' },
  { word: 'ALLIGATOR', syllables: ['AL', 'LI', 'GA', 'TOR'], clue: 'A toothy river reptile with a big grin.' },
  { word: 'HELICOPTER', syllables: ['HEL', 'I', 'COP', 'TER'], clue: 'It takes off straight up, blades spinning.' },
  { word: 'WATERMELON', syllables: ['WA', 'TER', 'MEL', 'ON'], clue: 'Big, green outside, red and juicy inside.' },
];

// Words grouped by beat count, for the round plan in config.js.
export function wordsWithBeats(beats) {
  return WORD_BANK.filter((entry) => entry.syllables.length === beats);
}
