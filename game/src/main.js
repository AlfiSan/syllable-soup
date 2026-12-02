// Syllable Soup — main.js
// The pot's burner: build the page, start a game, and keep the screen in
// step with the state after every move. With ?shot= in the URL the game
// poses for a screenshot instead of waiting for a player.

import { createGame } from './state.js';
import { buildShell, render } from './render.js';
import { wireInput } from './input.js';
import { poseForShot, shotParams } from './shots.js';

const root = document.getElementById('app');
const parts = buildShell(root);

const { shot, seed } = shotParams();
let game;
if (shot === 'play' || shot === 'end') {
  game = poseForShot(shot, seed);
} else {
  // A normal game takes its seed from the clock, so every pot is different.
  game = createGame((Date.now() % 2147483647) || 7);
}

function rerender() {
  render(game, parts);
}

wireInput(game, parts, rerender);
render(game, parts);

// The clock on the round screen ticks once a second, so the speed bonus
// the player sees is always fresh. It only re-renders while playing.
setInterval(() => {
  if (game.screen === 'playing') render(game, parts);
}, 1000);
