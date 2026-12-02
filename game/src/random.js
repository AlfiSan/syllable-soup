// Syllable Soup — random.js
// The game's dice: a small seeded random generator, so a screenshot run
// with ?seed=7 always stirs the same soup, while a normal game takes its
// seed from the clock and is different every time.

export function makeRng(seed) {
  // mulberry32: tiny, fast, and good enough for shuffling tiles.
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fisher-Yates shuffle that returns a new array, leaving the input alone.
export function shuffled(items, rng) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

// Pick one item out of a list at random.
export function pickOne(items, rng) {
  return items[Math.floor(rng() * items.length)];
}
