# Syllable Soup 🍲

An original word game: every word is served chopped into **syllable tiles**, stirred out of order. Read the clue, stir the tiles into the right order, serve the word.

## The wordplay (the twist)

You never type a letter. The whole puzzle is the **order** — the same tiles can stir into nonsense or into dinner. Each tile is one beat of the word ("say it out loud, then stir"), so the game plays on rhythm and sound as much as spelling. A wrong order never tells you which tile is wrong: you have to taste the word again.

## Rules

- A game is **8 words**: 2-syllable words first, then 3, then the long 4-syllable ones.
- Click the tiles in the order that spells the word, then press **Check word**.
- A right word scores **100 points + a speed bonus** (up to +50, cooling after 8 seconds). A wrong order costs **15 points**, breaks your streak, and the tiles fall back to the tray.
- **Shuffle tiles** re-stirs the tray for free. **Skip word** costs 50 points and serves the next word.
- Solve words in a row to build a 🔥 streak. The end screen shows your score, words served, wrong stirs, best streak, and the full menu of words.

## Controls

- **Mouse:** click tiles & buttons. Click a placed tile to take it back.
- **Keyboard:** keys `1`–`4` pick a tile, `Backspace` takes one back, `Enter` checks the word (or starts the game from the title screen).

## Play

Static files, no build step, no network: serve `game/` with any static server and open `index.html` in desktop Chrome.

```
python3 -m http.server 8080 --directory game
# open http://localhost:8080
```

Screenshot poses (same game, fixed seed): `?shot=start`, `?shot=play`, `?shot=end` (add `&seed=7` to pin the words).

## Entry

Built for the make.fun bounty "Build a Word Game People Want to Play". `main.ts` hands the game in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-game.ts` library.

License: MIT.
