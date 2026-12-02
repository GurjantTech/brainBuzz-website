/**
 * The six daily puzzles, ported line by line from the Android app's domain/game: Crowns.kt, SunMoon.kt,
 * NumberTrail.kt, SudokuSix.kt, ClueLink.kt, WordLadder.kt and DailyPuzzles.kt. With KRandom (an exact
 * port of Kotlin's Random) the same seed gives the same puzzle, so on a given date today's puzzle in the
 * browser is the one in the app. tests/parity.test.js checks this against tests/fixtures/puzzles-reference.jsonl.
 *
 * Grids are arrays of cells, row by row. Never change a generator, seed or list order on its own:
 * change the app and the site together, or the daily puzzles stop matching.
 */
import { KRandom, until, rangeOf } from '../lib/random.js';

/** GameType.ordinal in the app, part of each daily seed. */
export const ORDINALS = { CROWNS: 17, SUN_MOON: 18, NUMBER_TRAIL: 19, SUDOKU_SIX: 20, CLUE_LINK: 21, WORD_LADDER: 22 };

/** DailyPuzzles.dailyRandom: the generator behind [type]'s puzzle on [day] (epoch day). */
export const dailyRandom = (type, day) => KRandom.ofSeed(BigInt(day) * 1000003n + BigInt(ORDINALS[type]) * 7919n);

const floorMod = (a, n) => ((a % n) + n) % n;
const neighbours = (n, cell) => {
  const r = Math.floor(cell / n);
  const c = cell % n;
  const out = [];
  if (r > 0) out.push(cell - n);
  if (r < n - 1) out.push(cell + n);
  if (c > 0) out.push(cell - 1);
  if (c < n - 1) out.push(cell + 1);
  return out;
};
export const adjacent = (n, a, b) => Math.abs(Math.floor(a / n) - Math.floor(b / n)) + Math.abs((a % n) - (b % n)) === 1;

// ---------- Crowns ----------

export const crownsSize = (difficulty) => ({ EASY: 6, MEDIUM: 7, HARD: 8 })[difficulty];

/** { size, regions, solution }: solution[r] is the crown's column in row r. Always exactly one solution. */
export function crowns(difficulty, random) {
  const n = crownsSize(difficulty);
  for (;;) {
    const placed = placeCrowns(n, random);
    if (!placed) continue;
    const regions = growRegions(n, placed, random);
    if (crownsSolutions(n, regions, 2) === 1) return { size: n, regions, solution: placed };
  }
}

function placeCrowns(n, random) {
  const cols = new Array(n).fill(-1);
  const used = new Array(n).fill(false);
  const place = (r) => {
    if (r === n) return true;
    for (const c of random.shuffled(until(n))) {
      if (used[c] || (r > 0 && Math.abs(cols[r - 1] - c) <= 1)) continue;
      cols[r] = c;
      used[c] = true;
      if (place(r + 1)) return true;
      used[c] = false;
    }
    return false;
  };
  return place(0) ? cols : null;
}

function growRegions(n, placed, random) {
  const region = new Array(n * n).fill(-1);
  placed.forEach((c, r) => { region[r * n + c] = r; });
  const weights = Array.from({ length: n }, () => { const w = random.nextDoubleRange(0.15, 1.0); return w * w; });
  let left = n * n - n;
  while (left > 0) {
    let pick = random.nextDouble() * weights.reduce((a, b) => a + b, 0);
    let id = 0;
    while (id < n - 1 && pick >= weights[id]) { pick -= weights[id]; id++; }
    const frontier = until(n * n).filter((cell) => region[cell] === -1 && neighbours(n, cell).some((x) => region[x] === id));
    if (!frontier.length) {
      weights[id] = 0;
      if (weights.every((w) => w === 0)) weights.fill(1);
      continue;
    }
    region[random.pick(frontier)] = id;
    left--;
  }
  return region;
}

export function crownsSolutions(n, regions, limit) {
  const colUsed = new Array(n).fill(false);
  const regionUsed = new Array(n).fill(false);
  let count = 0;
  const solve = (r, prev) => {
    if (count >= limit) return;
    if (r === n) { count++; return; }
    for (let c = 0; c < n; c++) {
      const reg = regions[r * n + c];
      if (colUsed[c] || regionUsed[reg] || (prev >= 0 && Math.abs(prev - c) <= 1)) continue;
      colUsed[c] = true; regionUsed[reg] = true;
      solve(r + 1, c);
      colUsed[c] = false; regionUsed[reg] = false;
    }
  };
  solve(0, -1);
  return count;
}

/** Crown cells (from [crownCells]) that break a rule: same row, column or region, or touching. */
export function crownConflicts(p, crownCells) {
  const n = p.size;
  const bad = new Set();
  const list = [...crownCells];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      const ra = Math.floor(a / n); const rb = Math.floor(b / n);
      const sameLine = ra === rb || a % n === b % n;
      const touching = Math.abs(ra - rb) <= 1 && Math.abs((a % n) - (b % n)) <= 1;
      if (sameLine || touching || p.regions[a] === p.regions[b]) { bad.add(a); bad.add(b); }
    }
  }
  return bad;
}

export const crownsSolved = (p, crownCells) => crownCells.size === p.size && crownConflicts(p, crownCells).size === 0;

// ---------- Sun & Moon ----------

export const SM = { SIZE: 6, CELLS: 36, EMPTY: 0, SUN: 1, MOON: 2 };
const SM_MIN_GIVENS = { EASY: 12, MEDIUM: 7, HARD: 3 };

/**
 * { solution, givens, right, down }: right/down map a cell to 'SAME' or 'DIFFERENT' for its link to the
 * cell on its right / below (Maps, in the app's insertion order). Always exactly one solution.
 */
export function sunMoon(difficulty, random) {
  const { SIZE, CELLS, EMPTY } = SM;
  const solution = smFullGrid(random);
  const linkOf = (a, b) => (solution[a] === solution[b] ? 'SAME' : 'DIFFERENT');
  const right = new Map();
  const down = new Map();
  for (let k = 0; k < 10; k++) {
    const cell = random.nextIntUntil(CELLS);
    if (random.nextBoolean()) {
      if (cell % SIZE < SIZE - 1) right.set(cell, linkOf(cell, cell + 1));
    } else if (Math.floor(cell / SIZE) < SIZE - 1) {
      down.set(cell, linkOf(cell, cell + SIZE));
    }
  }
  const givens = solution.slice();
  const floor = SM_MIN_GIVENS[difficulty];
  for (const cell of random.shuffled(until(CELLS))) {
    if (givens.filter((v) => v !== EMPTY).length <= floor) break;
    const keep = givens[cell];
    givens[cell] = EMPTY;
    if (smSolutions(givens, right, down, 2) !== 1) givens[cell] = keep;
  }
  for (const key of random.shuffled([...right.keys()])) {
    const link = right.get(key);
    right.delete(key);
    if (smSolutions(givens, right, down, 2) !== 1) right.set(key, link);
  }
  for (const key of random.shuffled([...down.keys()])) {
    const link = down.get(key);
    down.delete(key);
    if (smSolutions(givens, right, down, 2) !== 1) down.set(key, link);
  }
  return { solution, givens, right, down };
}

function smFullGrid(random) {
  const grid = new Array(SM.CELLS).fill(SM.EMPTY);
  const fill = (i) => {
    if (i === SM.CELLS) return true;
    for (const v of random.shuffled([SM.SUN, SM.MOON])) {
      grid[i] = v;
      if (smFits(grid, i) && fill(i + 1)) return true;
    }
    grid[i] = SM.EMPTY;
    return false;
  };
  fill(0);
  return grid;
}

function lineBroken(line) {
  const half = SM.SIZE / 2;
  if (line.filter((v) => v === SM.SUN).length > half || line.filter((v) => v === SM.MOON).length > half) return true;
  for (let k = 0; k < SM.SIZE - 2; k++) if (line[k] !== SM.EMPTY && line[k] === line[k + 1] && line[k] === line[k + 2]) return true;
  return false;
}

function smFits(grid, i, right = new Map(), down = new Map()) {
  const { SIZE, EMPTY } = SM;
  const r = Math.floor(i / SIZE);
  const c = i % SIZE;
  const v = grid[i];
  if (lineBroken(until(SIZE).map((k) => grid[r * SIZE + k]))) return false;
  if (lineBroken(until(SIZE).map((k) => grid[k * SIZE + c]))) return false;
  const ok = (other, link) => !link || grid[other] === EMPTY || (grid[other] === v) === (link === 'SAME');
  if (c > 0 && !ok(i - 1, right.get(i - 1))) return false;
  if (r > 0 && !ok(i - SIZE, down.get(i - SIZE))) return false;
  if (c < SIZE - 1 && !ok(i + 1, right.get(i))) return false;
  if (r < SIZE - 1 && !ok(i + SIZE, down.get(i))) return false;
  return true;
}

export function smSolutions(givens, right, down, limit) {
  const grid = givens.slice();
  for (let i = 0; i < SM.CELLS; i++) if (grid[i] !== SM.EMPTY && !smFits(grid, i, right, down)) return 0;
  let count = 0;
  const solve = (i) => {
    if (count >= limit) return;
    if (i === SM.CELLS) { count++; return; }
    if (givens[i] !== SM.EMPTY) { solve(i + 1); return; }
    for (const v of [SM.SUN, SM.MOON]) {
      grid[i] = v;
      if (smFits(grid, i, right, down)) solve(i + 1);
    }
    grid[i] = SM.EMPTY;
  };
  solve(0);
  return count;
}

/** Cells taking part in a broken rule: three in a line, more than three of a symbol, or a link that doesn't hold. */
export function smMistakes(p, values) {
  const { SIZE, EMPTY, SUN, MOON } = SM;
  const bad = new Set();
  for (let line = 0; line < SIZE; line++) {
    const rowCells = until(SIZE).map((k) => line * SIZE + k);
    const colCells = until(SIZE).map((k) => k * SIZE + line);
    for (const cells of [rowCells, colCells]) {
      for (let k = 0; k < SIZE - 2; k++) {
        const v = values[cells[k]];
        if (v !== EMPTY && v === values[cells[k + 1]] && v === values[cells[k + 2]]) cells.slice(k, k + 3).forEach((x) => bad.add(x));
      }
      for (const sym of [SUN, MOON]) {
        const of = cells.filter((x) => values[x] === sym);
        if (of.length > SIZE / 2) of.forEach((x) => bad.add(x));
      }
    }
  }
  const check = (a, b, link) => {
    if (values[a] === EMPTY || values[b] === EMPTY) return;
    if ((values[a] === values[b]) !== (link === 'SAME')) { bad.add(a); bad.add(b); }
  };
  p.right.forEach((link, cell) => check(cell, cell + 1, link));
  p.down.forEach((link, cell) => check(cell, cell + SIZE, link));
  return bad;
}

export const smSolved = (p, values) => values.every((v) => v !== SM.EMPTY) && smMistakes(p, values).size === 0;

// ---------- Number Trail ----------

export const trailSize = (difficulty) => ({ EASY: 5, MEDIUM: 6, HARD: 7 })[difficulty];
const trailCount = (difficulty, cells) => Math.max(3, Math.floor(cells / ({ EASY: 3, MEDIUM: 4, HARD: 6 })[difficulty]));

/** { size, numbers: Map cell → number, solution, start, last }. Any path that follows the rules counts. */
export function numberTrail(difficulty, random) {
  const n = trailSize(difficulty);
  const path = randomPath(n, random);
  const count = trailCount(difficulty, n * n);
  const inner = random.shuffled(rangeOf(1, path.length - 2)).slice(0, count - 2).sort((a, b) => a - b);
  const stops = [0, ...inner, path.length - 1];
  const numbers = new Map(stops.map((idx, i) => [path[idx], i + 1]));
  return { size: n, numbers, solution: path, start: path[0], last: stops.length };
}

/** A path through every square: a snake through the rows, reshaped by "backbite" moves. */
export function randomPath(n, random) {
  let path = [];
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) path.push(r * n + (r % 2 === 0 ? k : n - 1 - k));
  for (let step = 0; step < n * n * 30; step++) {
    if (random.nextBoolean()) path.reverse();
    const options = neighbours(n, path[0]).filter((x) => x !== path[1]);
    if (!options.length) continue;
    const i = path.indexOf(random.pick(options));
    path = [...path.slice(0, i).reverse(), ...path.slice(i)];
  }
  return path;
}

/** The next number the path has to reach. */
export const trailNext = (p, path) => Math.max(0, ...path.map((c) => p.numbers.get(c) || 0)) + 1;

export function trailCanExtend(p, path, cell) {
  if (!path.length) return cell === p.start;
  if (path.includes(cell) || !adjacent(p.size, path[path.length - 1], cell)) return false;
  const number = p.numbers.get(cell);
  return number === undefined || number === trailNext(p, path);
}

export const trailSolved = (p, path) => path.length === p.size * p.size && p.numbers.get(path[path.length - 1]) === p.last;

// ---------- Sudoku 6×6 ----------

export const S6 = { N: 6, CELLS: 36 };
export const s6Row = (i) => Math.floor(i / 6);
export const s6Col = (i) => i % 6;
export const s6Box = (i) => Math.floor(s6Row(i) / 2) * 2 + Math.floor(s6Col(i) / 3);
export const S6_PEERS = until(36).map((i) => until(36).filter((j) => j !== i && (s6Row(j) === s6Row(i) || s6Col(j) === s6Col(i) || s6Box(j) === s6Box(i))));
const S6_MIN_CLUES = { EASY: 18, MEDIUM: 13, HARD: 9 };

/** { puzzle, solution }: 0 is an empty square. Always exactly one solution. */
export function sudokuSix(difficulty, random) {
  const solution = s6Solved(random);
  const puzzle = solution.slice();
  const floor = S6_MIN_CLUES[difficulty];
  for (const cell of random.shuffled(until(36))) {
    if (puzzle.filter((v) => v !== 0).length <= floor) break;
    const keep = puzzle[cell];
    puzzle[cell] = 0;
    if (s6Solutions(puzzle, 2) !== 1) puzzle[cell] = keep;
  }
  return { puzzle, solution };
}

function s6Solved(random) {
  const digits = random.shuffled(rangeOf(1, 6));
  const bands = random.shuffled(until(3));
  const rows = bands.flatMap((b) => random.shuffled(until(2)).map((x) => b * 2 + x));
  const stacks = random.shuffled(until(2));
  const cols = stacks.flatMap((s) => random.shuffled(until(3)).map((x) => s * 3 + x));
  return until(36).map((i) => {
    const r = rows[Math.floor(i / 6)];
    const c = cols[i % 6];
    return digits[(3 * (r % 2) + Math.floor(r / 2) + c) % 6];
  });
}

export function s6Solutions(grid, limit) {
  const g = grid.slice();
  let count = 0;
  const solve = () => {
    if (count >= limit) return;
    let best = -1;
    let bestOptions = 0;
    let fewest = 7;
    for (let i = 0; i < 36; i++) {
      if (g[i] !== 0) continue;
      let mask = 0;
      for (const p of S6_PEERS[i]) mask |= 1 << g[p];
      let options = 0;
      for (let d = 1; d <= 6; d++) if (!(mask & (1 << d))) options |= 1 << d;
      let bits = 0;
      for (let d = 1; d <= 6; d++) if (options & (1 << d)) bits++;
      if (bits === 0) return;
      if (bits < fewest) { fewest = bits; best = i; bestOptions = options; }
    }
    if (best < 0) { count++; return; }
    for (let d = 1; d <= 6; d++) {
      if (!(bestOptions & (1 << d))) continue;
      g[best] = d;
      solve();
      g[best] = 0;
    }
  };
  solve();
  return count;
}

// ---------- Clue Link ----------

export const CLUES = 5;
export const clueScore = (cluesUsed) => [0, 500, 400, 300, 200][cluesUsed] || 100;

const cl = (answer, clues, decoys) => ({ answer, clues, decoys });
/** Append only, in the app's order: the daily puzzle is PUZZLES[day mod length]. */
export const CLUE_PUZZLES = [
  cl('Things with keys', ['Piano', 'Map', 'Florida', 'Keyboard', 'Lock'], ['Musical instruments', 'Things you can fold', 'US states']),
  cl('Words before "ball"', ['Foot', 'Basket', 'Snow', 'Eye', 'Meat'], ['Body parts', 'Things at a picnic', 'Kinds of weather']),
  cl('Planets', ['Mercury', 'Mars', 'Saturn', 'Earth', 'Jupiter'], ['Roman gods', 'Chocolate bars', 'Chemical elements']),
  cl('Shades of blue', ['Navy', 'Royal', 'Baby', 'Sky', 'Cobalt'], ['Armed forces', 'Kinds of jelly', 'Words before "shower"']),
  cl('Coffee drinks', ['Mocha', 'Flat white', 'Latte', 'Americano', 'Espresso'], ['Ice cream flavours', 'Paint colours', 'Cake flavours']),
  cl('Card games', ['Bridge', 'Snap', 'Poker', 'Rummy', 'Solitaire'], ['Things you build', 'Ways to break something', 'Fireplace tools']),
  cl('Dog breeds', ['Boxer', 'Pointer', 'Retriever', 'Poodle', 'Beagle'], ['Sports people', 'Kinds of shorts', 'Things on a computer screen']),
  cl('Trees', ['Palm', 'Ash', 'Maple', 'Oak', 'Birch'], ['Parts of the hand', 'Things left after a fire', 'Kinds of syrup']),
  cl('Chess pieces', ['Knight', 'Bishop', 'Rook', 'Queen', 'Pawn'], ['Royal titles', 'Church roles', 'Birds']),
  cl('Things with a shell', ['Egg', 'Nut', 'Turtle', 'Taco', 'Snail'], ['Breakfast foods', 'Things in a salad', 'Slow animals']),
  cl('Units of time', ['Second', 'Minute', 'Hour', 'Decade', 'Century'], ['Ordinal numbers', 'Tiny things', 'Words before "hand"']),
  cl('Fruits', ['Date', 'Orange', 'Lime', 'Plum', 'Kiwi'], ['Calendar words', 'Colours', 'Birds']),
  cl('Shapes', ['Diamond', 'Heart', 'Star', 'Circle', 'Square'], ['Card suits', 'Gemstones', 'Famous people']),
  cl('Words before "fly"', ['Butter', 'Dragon', 'Fire', 'House', 'Horse'], ['Breakfast foods', 'Mythical creatures', 'Things in a barn']),
  cl('Musical instruments', ['Organ', 'Triangle', 'Horn', 'Harp', 'Drum'], ['Body parts', 'Shapes', 'Animal parts']),
  cl('Sea creatures', ['Seal', 'Crab', 'Squid', 'Dolphin', 'Octopus'], ['Ways to close an envelope', 'Things with claws', 'Things that squirt ink']),
  cl('Capital cities', ['Paris', 'Rome', 'Lima', 'Cairo', 'Tokyo'], ['Heroes of Greek myth', 'Kinds of bean', 'Cities in Italy']),
  cl('Colours of the rainbow', ['Red', 'Green', 'Yellow', 'Orange', 'Indigo'], ['Traffic light colours', 'Snooker ball colours', 'Colours of a flag']),
  cl('Things in the sky', ['Kite', 'Cloud', 'Moon', 'Rainbow', 'Plane'], ['Birds', 'Places to store data', 'Things you fly']),
  cl('Pasta shapes', ['Bows', 'Shells', 'Penne', 'Spaghetti', 'Ravioli'], ['Things on a gift', 'Things on a beach', 'Italian coins']),
  cl('Bones', ['Rib', 'Spine', 'Skull', 'Jaw', 'Femur'], ['Cuts of meat', 'Parts of a book', 'Pirate symbols']),
  cl('Things with wings', ['Bat', 'Plane', 'Angel', 'Fairy', 'Butterfly'], ['Sports equipment', 'Woodworking tools', 'Christmas tree toppers']),
  cl('Words before "water"', ['Salt', 'Tap', 'Rain', 'Sea', 'Holy'], ['Things on a dinner table', 'Dances', 'Kinds of weather']),
  cl('Things in a wallet', ['Card', 'Cash', 'Photo', 'Receipt', 'Licence'], ['Ways to pay', 'Card games', 'Things in an album']),
  cl('Gemstones', ['Ruby', 'Emerald', 'Diamond', 'Sapphire', 'Opal'], ['Wedding anniversaries', 'Programming languages', 'Card suits']),
  cl('Breakfast foods', ['Toast', 'Bacon', 'Pancake', 'Cereal', 'Porridge'], ['Things you raise a glass to', 'Famous painters', 'Shrove Tuesday treats']),
  cl('Oceans', ['Indian', 'Southern', 'Arctic', 'Pacific', 'Atlantic'], ['Kinds of cooking', 'Cold places', 'Time zones']),
  cl('Things with teeth', ['Comb', 'Zip', 'Saw', 'Gear', 'Shark'], ['Hair tools', 'Ways to close a bag', 'Tools']),
  cl('Board games', ['Risk', 'Monopoly', 'Scrabble', 'Chess', 'Checkers'], ['Business words', 'Things you take', 'Ways to cook eggs']),
  cl('Herbs', ['Sage', 'Mint', 'Basil', 'Thyme', 'Rosemary'], ['Wise people', 'First names', 'Places that make coins']),
  cl('Insects', ['Cricket', 'Fly', 'Bee', 'Ant', 'Beetle'], ['Sports', 'Ways to travel', 'Spelling contests']),
  cl('Things with a tail', ['Comet', 'Kite', 'Plane', 'Coin', 'Dog'], ['Reindeer names', 'Things that fly', 'Things in space']),
  cl('Words before "cake"', ['Cup', 'Pan', 'Cheese', 'Fish', 'Birthday'], ['Kitchen things', 'Dairy foods', 'Trophies']),
  cl('Parts of a tree', ['Branch', 'Trunk', 'Bark', 'Root', 'Leaf'], ['Parts of a bank', 'Parts of a car', 'Sounds a dog makes']),
  cl('Things with strings', ['Guitar', 'Puppet', 'Kite', 'Yo-yo', 'Violin'], ['Musical instruments', 'Toys', 'Things on a stage']),
  cl('Things you can crack', ['Egg', 'Code', 'Joke', 'Safe', 'Knuckles'], ['Breakfast foods', 'Secret things', 'Things that make you laugh']),
  cl('Olympic sports', ['Fencing', 'Boxing', 'Rowing', 'Diving', 'Archery'], ['Garden jobs', 'Things done on water', 'Ways to pack a gift']),
  cl('Words before "man"', ['Post', 'Fire', 'Snow', 'Super', 'Spider'], ['Social media actions', 'Things at a campsite', 'Kinds of weather']),
  cl('Desserts', ['Trifle', 'Crumble', 'Mousse', 'Sundae', 'Pie'], ['Small, unimportant things', 'Ways to fall apart', 'Hair products']),
  cl('Things in a classroom', ['Ruler', 'Board', 'Globe', 'Desk', 'Chalk'], ['Leaders', 'Ways to get on a plane', 'Round things']),
];

export const clueDaily = (day) => CLUE_PUZZLES[floorMod(day, CLUE_PUZZLES.length)];
/** The four choices, shuffled like ClueLinkPuzzle.options(random). */
export const clueOptions = (p, random) => random.shuffled([...p.decoys, p.answer]);

// ---------- Word Ladder ----------

const ladder = (...pairs) => pairs.map(([word, clue]) => ({ word, clue }));
/** Append only, in the app's order: the daily ladder is LADDERS[(7 × day + 3) mod length]. */
export const LADDERS = [
  ladder(['COLD', 'Low in temperature'], ['CORD', 'Thin rope or string'], ['CARD', 'You send one on a birthday'], ['WARD', 'Hospital room for several patients'], ['WARM', 'Pleasantly heated']),
  ladder(['HEAD', 'It sits on your shoulders'], ['HEAL', 'Get better after an injury'], ['TEAL', 'A blue-green colour'], ['TELL', 'Share a story'], ['TALL', 'High, like a giraffe'], ['TAIL', 'A happy dog wags it']),
  ladder(['LOVE', 'Deep affection'], ['LIVE', 'Be alive'], ['LINE', 'A queue'], ['LIKE', 'Be fond of'], ['BIKE', 'Two-wheeled ride']),
  ladder(['FISH', 'It swims and has fins'], ['DISH', 'A plate of food'], ['DASH', 'A short sprint'], ['CASH', 'Notes and coins'], ['CAST', 'The actors in a film']),
  ladder(['BOOK', 'You read it'], ['LOOK', 'Use your eyes'], ['LOCK', 'It needs a key'], ['ROCK', 'A stone'], ['RACK', 'A frame for hanging things'], ['RACE', 'A contest of speed']),
  ladder(['CAKE', 'Birthday treat with candles'], ['LAKE', 'A body of fresh water'], ['LIKE', 'Enjoy'], ['LIME', 'Green citrus fruit'], ['TIME', 'Clocks measure it'], ['TIDE', 'The sea’s rise and fall']),
  ladder(['MILK', 'Cows give it'], ['MILE', 'About 1.6 kilometres'], ['MALE', 'Not female'], ['MALT', 'Grain used to brew beer'], ['SALT', 'Table seasoning']),
  ladder(['GAME', 'Something you play'], ['GATE', 'A garden entrance'], ['HATE', 'The opposite of love'], ['HARE', 'A rabbit’s faster cousin'], ['HARD', 'Not soft']),
  ladder(['SHIP', 'A large boat'], ['SHOP', 'A store'], ['STOP', 'What a red light means'], ['STEP', 'One stair'], ['STEM', 'A flower’s stalk']),
  ladder(['RAIN', 'Water from clouds'], ['GAIN', 'Get more of'], ['GRIN', 'A big smile'], ['GRIT', 'Courage and determination'], ['GRIM', 'Gloomy and serious']),
  ladder(['WORD', 'Letters that mean something'], ['WORE', 'Had on, like clothes'], ['CORE', 'The middle of an apple'], ['CARE', 'Look after'], ['CART', 'A supermarket trolley']),
  ladder(['FIRE', 'Flames and smoke'], ['FIVE', 'Fingers on one hand'], ['HIVE', 'Home for bees'], ['HIDE', 'Play ___ and seek'], ['RIDE', 'Travel on a bike or horse'], ['RODE', 'Went on horseback, yesterday']),
  ladder(['BEAR', 'Big furry animal'], ['BEAT', 'The rhythm of a song'], ['BOAT', 'It floats on water'], ['COAT', 'A winter jacket'], ['COST', 'The price']),
  ladder(['DARK', 'Without light'], ['BARK', 'A dog’s sound'], ['BARN', 'A farm building'], ['BURN', 'What fire does'], ['TURN', 'Go left or right']),
  ladder(['MOON', 'It lights the night sky'], ['MOAN', 'Complain'], ['LOAN', 'Borrowed money'], ['LEAN', 'Rest against'], ['BEAN', 'Baked ___ on toast']),
  ladder(['SAND', 'A beach is covered in it'], ['BAND', 'A group of musicians'], ['BOND', 'A strong connection'], ['BOLD', 'Brave; thick type'], ['GOLD', 'First-place medal']),
  ladder(['WIND', 'Moving air'], ['WINE', 'Made from grapes'], ['MINE', 'It belongs to me'], ['MINT', 'A fresh-tasting herb'], ['HINT', 'A clue']),
  ladder(['SNOW', 'White winter flakes'], ['SHOW', 'A performance'], ['SHOE', 'Worn on your foot'], ['SHOT', 'A kick at goal'], ['SPOT', 'A small mark']),
  ladder(['PLAY', 'Have fun'], ['CLAY', 'A potter’s material'], ['CLAW', 'A cat’s sharp nail'], ['CLAP', 'Applaud'], ['SLAP', 'Hit with an open hand'], ['SLIP', 'Lose your footing']),
  ladder(['HAND', 'It has five fingers'], ['LAND', 'The opposite of sea'], ['LANE', 'A narrow road'], ['CANE', 'A walking stick'], ['CONE', 'It holds ice cream']),
  ladder(['PINK', 'A pale red colour'], ['PINE', 'A tree with needles'], ['PILE', 'A heap'], ['POLE', 'North ___'], ['HOLE', 'A golf course has 18']),
  ladder(['KING', 'Ruler of a kingdom'], ['RING', 'A wedding band'], ['SING', 'Use your voice musically'], ['SONG', 'Music with words'], ['LONG', 'Not short']),
  ladder(['TREE', 'It has a trunk and leaves'], ['FREE', 'Costs nothing'], ['FLEE', 'Run away'], ['FLEA', 'A tiny jumping insect'], ['PLEA', 'A desperate request']),
  ladder(['BELL', 'It rings'], ['BALL', 'You kick it in football'], ['WALL', 'The side of a room'], ['WALK', 'Go on foot'], ['TALK', 'Speak']),
  ladder(['NOSE', 'You smell with it'], ['ROSE', 'A red flower with thorns'], ['ROPE', 'A thick cord'], ['RIPE', 'Ready to eat, like fruit'], ['PIPE', 'A tube for water']),
  ladder(['GOAT', 'A farm animal with horns'], ['MOAT', 'Water around a castle'], ['MOST', 'The greatest amount'], ['MAST', 'The pole that holds a sail'], ['MASK', 'It covers your face']),
  ladder(['FOOT', 'You stand on it'], ['FOOL', 'A silly person'], ['POOL', 'A place to swim'], ['POLL', 'A survey of opinions'], ['PULL', 'The opposite of push']),
  ladder(['DUCK', 'A bird that quacks'], ['LUCK', 'Good fortune'], ['LACK', 'Not have enough'], ['LACE', 'A shoe ___'], ['FACE', 'Eyes, nose and mouth']),
  ladder(['MEAT', 'Beef or chicken'], ['MELT', 'What ice does in the sun'], ['BELT', 'It holds your trousers up'], ['BEST', 'Better than all the others'], ['REST', 'Take a break']),
  ladder(['COOK', 'Make a meal'], ['HOOK', 'It catches a fish'], ['HOOD', 'Covers your head on a coat'], ['WOOD', 'Trees give us this'], ['WORD', 'A unit of language']),
];

export const ladderDaily = (day) => LADDERS[floorMod(day * 7 + 3, LADDERS.length)];
export const oneApart = (a, b) => a.length === b.length && [...a].filter((ch, i) => ch !== b[i]).length === 1;
