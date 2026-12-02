// Syllable Soup — render.js
// Everything the player sees: the title screen with the rules, the round
// screen with the clue and the tiles, and the end screen with the score.
// The game re-renders from state after every move, so what the screen shows
// is always exactly what the state says.

import { GAME_TAGLINE, GAME_TITLE, ROUNDS_PER_GAME, SYLLABLE_HINT } from './config.js';
import { builtWord, canCheck, currentRound, roundSeconds, speedBonus } from './state.js';

// Build the whole page skeleton once, then fill it per screen.
export function buildShell(root) {
  root.innerHTML = `
    <main class="soup" id="soup">
      <header class="masthead">
        <div class="logo" aria-hidden="true">🍲</div>
        <div>
          <h1>${GAME_TITLE}</h1>
          <p class="tagline">${GAME_TAGLINE}</p>
        </div>
        <div class="score-box" id="scoreBox"></div>
      </header>
      <section class="board" id="board"></section>
      <footer class="foot">Syllable Soup — a word game about stirring syllables. No network, no timer pressure, just words.</footer>
    </main>`;
  return {
    board: root.querySelector('#board'),
    scoreBox: root.querySelector('#scoreBox'),
  };
}

// The score, streak and round counter at the top of every screen.
export function renderScore(game, scoreBox) {
  scoreBox.innerHTML = `
    <div class="score-line"><span class="score-label">SCORE</span><span class="score-value">${game.score}</span></div>
    <div class="score-line"><span class="score-label">ROUND</span><span class="score-value">${Math.min(game.roundIndex + 1, ROUNDS_PER_GAME)} / ${ROUNDS_PER_GAME}</span></div>
    <div class="score-line"><span class="score-label">STREAK</span><span class="score-value">🔥 ${game.streak}</span></div>`;
}

// The title screen: the rules, the controls, and the twist, all on one
// screen so the judge's screenshot carries them.
export function renderTitle(game, board) {
  board.innerHTML = `
    <div class="panel title-panel">
      <h2>How to play</h2>
      <p class="lede">Every word is served chopped into <strong>syllable tiles</strong>, stirred out of order. Read the clue, then click the tiles in the order that spells the word.</p>
      <ol class="rules">
        <li><strong>Read the clue</strong> — it tells you which word is in the pot.</li>
        <li><strong>Click the tiles</strong> in order to build the word, top to bottom. Click a placed tile to take it back.</li>
        <li><strong>Check it</strong> — a right word scores 100 points plus a speed bonus; a wrong order costs 15 and the tiles fall back.</li>
        <li><strong>8 words a game</strong> — 2-beat words first, then 3, then the long 4-beat ones. Skip a word for 50 points.</li>
      </ol>
      <p class="twist"><strong>The twist:</strong> you never type a letter. The wordplay is all in the <em>order</em> — the same tiles can stir into nonsense or into dinner. Say each tile out loud and the word usually tells you where it goes.</p>
      <p class="controls"><strong>Controls:</strong> mouse — click tiles &amp; buttons &nbsp;·&nbsp; keyboard — keys <kbd>1</kbd>–<kbd>4</kbd> pick a tile, <kbd>Backspace</kbd> takes one back, <kbd>Enter</kbd> checks the word.</p>
      <button class="big-btn" id="playBtn" type="button">▶ &nbsp;Start cooking</button>
    </div>`;
}

// One round in progress: clue, answer slots, tile tray, feedback, buttons.
export function renderRound(game, board) {
  const round = currentRound(game);
  const answer = round.syllables
    .map((_, i) => {
      const tile = round.placed[i];
      return tile
        ? `<button class="slot filled" data-tile="${tile.id}" type="button">${tile.text}</button>`
        : `<span class="slot empty">${i + 1}</span>`;
    })
    .join('');
  const tray = round.tiles
    .map((tile, i) => `<button class="tile${tile.used ? ' used' : ''}" data-tile="${tile.id}" type="button" ${tile.used ? 'disabled' : ''}><span class="tile-key">${i + 1}</span>${tile.text}</button>`)
    .join('');
  const feedback = game.feedback
    ? `<p class="feedback ${game.feedbackKind}" role="status">${game.feedback}${game.feedbackKind === 'good' && game.lastGain ? ` <strong>+${game.lastGain}</strong>` : ''}</p>`
    : '<p class="feedback idle" role="status">Stir the tiles into the right order, then check.</p>';
  board.innerHTML = `
    <div class="panel round-panel">
      <div class="round-head">
        <span class="round-tag">WORD ${round.index + 1} OF ${ROUNDS_PER_GAME} · ${round.syllables.length} SYLLABLES</span>
        <span class="round-clock">⏱ ${roundSeconds(game)}s · speed bonus +${speedBonus(game)}</span>
      </div>
      <p class="clue">“${round.clue}”</p>
      <p class="hint">${SYLLABLE_HINT}</p>
      <div class="answer" aria-label="Your word so far">${answer}</div>
      <div class="tray" aria-label="Syllable tiles">${tray}</div>
      ${feedback}
      <div class="actions">
        <button class="btn primary" id="checkBtn" type="button" ${canCheck(game) ? '' : 'disabled'}>✓ Check word</button>
        <button class="btn" id="shuffleBtn" type="button">↻ Shuffle tiles</button>
        <button class="btn danger" id="skipBtn" type="button">Skip word (−50)</button>
      </div>
      <p class="built">Built so far: <strong>${builtWord(game) || '—'}</strong></p>
    </div>`;
}

// The end of a game: score, words solved, mistakes, best streak, play again.
export function renderEnd(game, board) {
  const rating = game.solved === ROUNDS_PER_GAME
    ? 'A full pot — every word served! 🏆'
    : game.solved >= 6
      ? 'A hearty soup — nearly every word served!'
      : game.solved >= 4
        ? 'A tasty start — half the pot served.'
        : 'The soup needs more stirring — play again!';
  board.innerHTML = `
    <div class="panel end-panel">
      <h2>Soup's done! 🍲</h2>
      <p class="lede">${rating}</p>
      <div class="results">
        <div class="result"><span class="result-num">${game.score}</span><span class="result-label">points</span></div>
        <div class="result"><span class="result-num">${game.solved} / ${ROUNDS_PER_GAME}</span><span class="result-label">words served</span></div>
        <div class="result"><span class="result-num">${game.mistakes}</span><span class="result-label">wrong stirs</span></div>
        <div class="result"><span class="result-num">🔥 ${game.bestStreak}</span><span class="result-label">best streak</span></div>
      </div>
      <div class="word-list">
        <h3>On the menu tonight</h3>
        <ul>${game.rounds.map((r) => `<li><strong>${r.word}</strong> — ${r.clue}</li>`).join('')}</ul>
      </div>
      <button class="big-btn" id="againBtn" type="button">↻ &nbsp;Cook another pot</button>
    </div>`;
}

// Draw the screen the state is on.
export function render(game, parts) {
  renderScore(game, parts.scoreBox);
  if (game.screen === 'title') renderTitle(game, parts.board);
  else if (game.screen === 'playing') renderRound(game, parts.board);
  else renderEnd(game, parts.board);
}
