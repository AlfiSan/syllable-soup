// Syllable Soup — shots.js
// Screenshot poses: ?shot=start shows the title screen, ?shot=play shows a
// round halfway stirred (two tiles placed, one wrong stir already tasted,
// feedback on screen), and ?shot=end shows a finished game. A ?seed= pins
// the words and the shuffle, so the same shot always looks the same.
// A normal player never sees this file's work: with no ?shot= the game
// just starts on the title screen.

import {
  checkAnswer,
  createGame,
  placeTile,
  startPlaying,
} from './state.js';

// Read the shot name and seed out of the page's URL, if they are there.
export function shotParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    shot: params.get('shot') ?? '',
    seed: Number(params.get('seed') ?? '7') || 7,
  };
}

// Pose the game for a screenshot. Returns the posed game.
export function poseForShot(shot, seed) {
  const game = createGame(seed);
  if (shot === 'play') {
    startPlaying(game);
    poseMidRound(game);
    return game;
  }
  if (shot === 'end') {
    poseFinishedGame(game);
    return game;
  }
  return game;
}

// A round in progress: one wrong stir first (the syllables placed in
// reverse order, so the feedback line and the mistake are real and visible),
// then the first two tiles of the true word placed in the right order,
// waiting for the player to finish it.
function poseMidRound(game) {
  const round = game.rounds[game.roundIndex];
  for (const text of round.syllables.slice().reverse()) {
    const tile = round.tiles.find((t) => t.text === text && !t.used);
    if (tile) placeTile(game, tile.id);
  }
  checkAnswer(game);
  // Then place just the first tile of the true word, so the shot shows a
  // round half-stirred: one tile placed, the rest still in the tray.
  const first = round.tiles.find((t) => t.text === round.syllables[0] && !t.used);
  if (first) placeTile(game, first.id);
}

// A finished game: solve every round on the first try, so the end screen
// shows a full pot, a real score and a streak.
function poseFinishedGame(game) {
  startPlaying(game);
  while (game.screen === 'playing') {
    const round = game.rounds[game.roundIndex];
    for (const text of round.syllables) {
      const tile = round.tiles.find((t) => t.text === text && !t.used);
      if (tile) placeTile(game, tile.id);
    }
    checkAnswer(game);
  }
}
