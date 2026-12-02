// Syllable Soup — state.js
// The rules of the game, with no DOM in them: a game is a list of rounds,
// each round is one word chopped into tiles, and the player stirs the tiles
// into the right order. This file is the part a test can drive headlessly.

import {
  BASE_POINTS,
  FEEDBACK_CORRECT,
  FEEDBACK_WRONG,
  ROUNDS_PER_GAME,
  ROUND_PLAN,
  SKIP_PENALTY,
  SPEED_BONUS_GRACE_SECONDS,
  SPEED_BONUS_MAX,
  SPEED_BONUS_PER_SECOND,
  WRONG_ORDER_PENALTY,
} from './config.js';
import { wordsWithBeats } from './words.js';
import { makeRng, pickOne, shuffled } from './random.js';

// A fresh game: pick its words (no repeats), shuffle each word's tiles, and
// start on the title screen.
export function createGame(seed) {
  const rng = makeRng(seed);
  const rounds = ROUND_PLAN.slice(0, ROUNDS_PER_GAME).map((beats, index) => {
    const pool = wordsWithBeats(beats);
    const entry = pickOne(pool, rng);
    return makeRound(entry, rng, index);
  });
  // No word twice in one game: if a pick repeated, swap it for another word
  // of the same length that is not used yet.
  const seen = new Set();
  for (const round of rounds) {
    if (seen.has(round.word)) {
      const spare = wordsWithBeats(round.syllables.length)
        .find((entry) => !seen.has(entry.word));
      if (spare) {
        const fresh = makeRound(spare, rng, round.index);
        round.word = fresh.word;
        round.syllables = fresh.syllables;
        round.tiles = fresh.tiles;
        round.clue = fresh.clue;
      }
    }
    seen.add(round.word);
  }
  return {
    seed,
    screen: 'title',
    rounds,
    roundIndex: 0,
    score: 0,
    solved: 0,
    mistakes: 0,
    streak: 0,
    bestStreak: 0,
    feedback: '',
    feedbackKind: '',
    lastGain: 0,
    finishedAt: null,
  };
}

function makeRound(entry, rng, index) {
  return {
    index,
    word: entry.word,
    syllables: entry.syllables.slice(),
    clue: entry.clue,
    // The tiles start shuffled, each one remembering which syllable it is.
    tiles: shuffled(
      entry.syllables.map((text, i) => ({ id: i, text, used: false })),
      rng,
    ),
    placed: [],
    startedAt: Date.now(),
    wrongTries: 0,
  };
}

export function currentRound(game) {
  return game.rounds[game.roundIndex];
}

export function startPlaying(game) {
  game.screen = 'playing';
  currentRound(game).startedAt = Date.now();
}

// How many seconds the player has spent on this round so far.
export function roundSeconds(game) {
  const round = currentRound(game);
  return Math.max(0, Math.floor((Date.now() - round.startedAt) / 1000));
}

// The speed bonus still on the table for this round.
export function speedBonus(game) {
  const over = roundSeconds(game) - SPEED_BONUS_GRACE_SECONDS;
  if (over <= 0) return SPEED_BONUS_MAX;
  return Math.max(0, SPEED_BONUS_MAX - over * SPEED_BONUS_PER_SECOND);
}

// Put a tile into the answer row, in the order the player picked it.
export function placeTile(game, tileId) {
  if (game.screen !== 'playing') return false;
  const round = currentRound(game);
  const tile = round.tiles.find((t) => t.id === tileId);
  if (!tile || tile.used) return false;
  tile.used = true;
  round.placed.push(tile);
  return true;
}

// Take a placed tile back out of the answer row.
export function removeTile(game, tileId) {
  if (game.screen !== 'playing') return false;
  const round = currentRound(game);
  const at = round.placed.findIndex((t) => t.id === tileId);
  if (at === -1) return false;
  round.placed.splice(at, 1);
  round.tiles.find((t) => t.id === tileId).used = false;
  return true;
}

// Take the last placed tile back.
export function removeLastTile(game) {
  const round = currentRound(game);
  if (round.placed.length === 0) return false;
  return removeTile(game, round.placed[round.placed.length - 1].id);
}

// The word the player has built so far, in the order they placed the tiles.
export function builtWord(game) {
  return currentRound(game).placed.map((t) => t.text).join('');
}

// Is the answer row full? Only then can the player check it.
export function canCheck(game) {
  const round = currentRound(game);
  return round.placed.length === round.syllables.length;
}

// Check the built word. Right: points, streak, next round (or the end
// screen). Wrong: a penalty, the tiles fall back to the tray, try again.
export function checkAnswer(game) {
  if (game.screen !== 'playing' || !canCheck(game)) return 'not-ready';
  const round = currentRound(game);
  if (builtWord(game) === round.word) {
    const gain = BASE_POINTS + speedBonus(game);
    game.score += gain;
    game.lastGain = gain;
    game.solved += 1;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.feedback = pickOne(FEEDBACK_CORRECT, makeRng(Date.now() + game.solved));
    game.feedbackKind = 'good';
    advance(game);
    return 'correct';
  }
  game.score = Math.max(0, game.score - WRONG_ORDER_PENALTY);
  game.mistakes += 1;
  game.streak = 0;
  round.wrongTries += 1;
  game.feedback = pickOne(FEEDBACK_WRONG, makeRng(Date.now() + game.mistakes));
  game.feedbackKind = 'bad';
  for (const tile of round.placed) tile.used = false;
  round.placed = [];
  return 'wrong';
}

// Move to the next round, or to the end screen after the last one.
function advance(game) {
  if (game.roundIndex + 1 >= game.rounds.length) {
    game.screen = 'end';
    game.finishedAt = Date.now();
    return;
  }
  game.roundIndex += 1;
  currentRound(game).startedAt = Date.now();
}

// Shuffle the tiles that are still in the tray, for a fresh look.
export function reshuffleTray(game, rng) {
  if (game.screen !== 'playing') return;
  const round = currentRound(game);
  const free = round.tiles.filter((t) => !t.used);
  const order = shuffled(free, rng ?? makeRng(Date.now()));
  let i = 0;
  for (let k = 0; k < round.tiles.length; k += 1) {
    if (!round.tiles[k].used) {
      round.tiles[k] = order[i];
      i += 1;
    }
  }
}

// Give up on this word: pay the penalty and serve the next one.
export function skipWord(game) {
  if (game.screen !== 'playing') return false;
  game.score = Math.max(0, game.score - SKIP_PENALTY);
  game.streak = 0;
  game.feedback = `Skipped — the word was ${currentRound(game).word}.`;
  game.feedbackKind = 'skip';
  advance(game);
  return true;
}

// Start a brand-new game with a fresh seed.
export function newGame(seed) {
  return createGame(seed);
}
