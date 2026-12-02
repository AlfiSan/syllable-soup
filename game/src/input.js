// Syllable Soup — input.js
// Hands on the pot: mouse clicks on tiles and buttons, and the keyboard
// (1–4 to pick a tile, Backspace to take one back, Enter to check).
// Every input goes through the state functions, then re-renders.

import {
  canCheck,
  checkAnswer,
  placeTile,
  removeLastTile,
  removeTile,
  reshuffleTray,
  skipWord,
  startPlaying,
} from './state.js';

export function wireInput(game, parts, rerender) {
  // Clicks: one listener on the board, reading data-tile off what was hit.
  parts.board.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target) return;
    if (target.id === 'playBtn') {
      startPlaying(game);
      rerender();
      return;
    }
    if (target.id === 'againBtn') {
      window.location.reload();
      return;
    }
    if (target.id === 'checkBtn') {
      if (canCheck(game)) {
        checkAnswer(game);
        rerender();
      }
      return;
    }
    if (target.id === 'shuffleBtn') {
      reshuffleTray(game);
      rerender();
      return;
    }
    if (target.id === 'skipBtn') {
      skipWord(game);
      rerender();
      return;
    }
    const tileId = Number(target.dataset.tile);
    if (Number.isNaN(tileId)) return;
    if (target.classList.contains('slot')) {
      removeTile(game, tileId);
    } else {
      placeTile(game, tileId);
    }
    rerender();
  });

  // Keyboard: number keys pick a free tile by its tray position, Backspace
  // takes the last placed tile back, Enter checks a full word.
  document.addEventListener('keydown', (event) => {
    if (game.screen !== 'playing') {
      if (event.key === 'Enter' && game.screen === 'title') {
        startPlaying(game);
        rerender();
      }
      return;
    }
    if (event.key >= '1' && event.key <= '9') {
      const free = currentFreeTiles(game);
      const tile = free[Number(event.key) - 1];
      if (tile) {
        placeTile(game, tile.id);
        rerender();
      }
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      removeLastTile(game);
      rerender();
    } else if (event.key === 'Enter') {
      if (canCheck(game)) {
        checkAnswer(game);
        rerender();
      }
    }
  });
}

// The tiles still in the tray, in the order they sit on screen.
function currentFreeTiles(game) {
  return game.rounds[game.roundIndex].tiles.filter((t) => !t.used);
}
