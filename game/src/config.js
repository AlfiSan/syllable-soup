// Syllable Soup — config.js
// The numbers that tune one game of Syllable Soup: how many rounds, how the
// score is cooked, and how long a player gets before the speed bonus cools.

export const GAME_TITLE = 'Syllable Soup';
export const GAME_TAGLINE = 'Words, served in pieces. Stir the syllables into the right order!';

// A game is a short soup course: 8 words, easy ones first.
export const ROUNDS_PER_GAME = 8;

// How many words of each length a game serves: 2-syllable words first,
// then 3-syllable, then the long 4-syllable words to finish.
export const ROUND_PLAN = [2, 2, 2, 3, 3, 3, 4, 4];

// Points for solving a word, before the speed bonus.
export const BASE_POINTS = 100;

// The speed bonus starts at this many points and cools by this much every
// second after the grace period, down to zero.
export const SPEED_BONUS_MAX = 50;
export const SPEED_BONUS_GRACE_SECONDS = 8;
export const SPEED_BONUS_PER_SECOND = 5;

// A wrong order costs this many points and breaks the streak.
export const WRONG_ORDER_PENALTY = 15;

// Skipping a word costs this many points and serves the next one.
export const SKIP_PENALTY = 50;

// Feedback lines the game shows after each check. A wrong order never says
// which tile is wrong: the player has to taste the word again.
export const FEEDBACK_CORRECT = [
  'Delicious! That word is served.',
  'Mmm, perfect seasoning!',
  'Served hot and exactly right!',
];
export const FEEDBACK_WRONG = [
  'Not quite — those syllables are stirred wrong. Try another order!',
  'Hmm, that tastes off. Shuffle the tiles and try again!',
  'Close, but the word is still scrambled. One more stir!',
];

// The hint line under the clue, reminding the player what a syllable is.
export const SYLLABLE_HINT = 'Each tile is one beat of the word — say it out loud, then stir!';
