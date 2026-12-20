/**
 * The six daily puzzles (engine/puzzles.js) against the Android app's own Kotlin generators, plus their rules.
 * tests/fixtures/puzzles-reference.jsonl comes from tests/fixtures/RefPuzzles.kt (see README).
 *   node tests/puzzles.test.js
 */
import { readFileSync } from 'fs';
import { KRandom } from '../assets/js/lib/random.js';
import * as P from '../assets/js/engine/puzzles.js';

const ref = new Map(
  readFileSync(new URL('./fixtures/puzzles-reference.jsonl', import.meta.url), 'utf8')
    .trim().split('\n').map((l) => JSON.parse(l)).map((o) => [o.k, o.v]),
);

let passed = 0;
const failures = [];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function check(key, actual) {
  if (!ref.has(key)) { failures.push(`${key}: missing from reference`); return; }
  if (same(actual, ref.get(key))) passed++;
  else failures.push(`${key}:\n  kotlin ${JSON.stringify(ref.get(key)).slice(0, 300)}\n  js     ${JSON.stringify(actual).slice(0, 300)}`);
}
function assert(name, cond) {
  if (cond) passed++;
  else failures.push(name);
}

const sortedObj = (map) => Object.fromEntries([...map.entries()].sort((a, b) => a[0] - b[0]));
const DUMP = {
  CROWNS: (d, r) => { const p = P.crowns(d, r); return { regions: p.regions, solution: p.solution }; },
  SUN_MOON: (d, r) => { const p = P.sunMoon(d, r); return { solution: p.solution, givens: p.givens, right: sortedObj(p.right), down: sortedObj(p.down) }; },
  NUMBER_TRAIL: (d, r) => { const p = P.numberTrail(d, r); return { numbers: sortedObj(p.numbers), solution: p.solution }; },
  SUDOKU_SIX: (d, r) => P.sudokuSix(d, r),
};

// ---------- Parity with the app ----------

for (const seed of [0, 7, 20000]) {
  const r = KRandom.ofSeed(seed);
  check(`double:${seed}`, Array.from({ length: 6 }, () => r.nextDouble()));
  check(`doubleRange:${seed}`, Array.from({ length: 6 }, () => r.nextDoubleRange(0.15, 1.0)));
}
for (const day of [20400, 20401, 20402, 20419, 20423, 20424, 20425, 20500, 21000]) {
  for (const type of Object.keys(DUMP)) check(`daily:${type}:${day}`, DUMP[type]('MEDIUM', P.dailyRandom(type, day)));
  const clue = P.clueDaily(day);
  check(`daily:CLUE_LINK:${day}`, { answer: clue.answer, options: P.clueOptions(clue, P.dailyRandom('CLUE_LINK', day)) });
  check(`daily:WORD_LADDER:${day}`, P.ladderDaily(day).map((r) => r.word));
}
for (const type of Object.keys(DUMP)) {
  for (const d of ['EASY', 'MEDIUM', 'HARD']) for (const seed of [1, 2, 3]) check(`seed:${type}:${d}:${seed}`, DUMP[type](d, KRandom.ofSeed(seed)));
}
check('ordinals', P.ORDINALS);
check('clueAnswers', P.CLUE_PUZZLES.map((p) => p.answer));
check('ladders', P.LADDERS.map((l) => l.map((r) => r.word).join('-')));

// ---------- Rules ----------

for (const d of ['EASY', 'MEDIUM', 'HARD']) {
  for (let seed = 0; seed < 6; seed++) {
    const c = P.crowns(d, KRandom.ofSeed(seed + 100));
    const cells = new Set(c.solution.map((col, r) => r * c.size + col));
    assert(`crowns ${d}/${seed}: unique`, P.crownsSolutions(c.size, c.regions, 2) === 1);
    assert(`crowns ${d}/${seed}: solution passes`, P.crownsSolved(c, cells));

    const s = P.sunMoon(d, KRandom.ofSeed(seed + 200));
    assert(`sun-moon ${d}/${seed}: unique`, P.smSolutions(s.givens, s.right, s.down, 2) === 1);
    assert(`sun-moon ${d}/${seed}: solution passes`, P.smSolved(s, s.solution));

    const t = P.numberTrail(d, KRandom.ofSeed(seed + 300));
    const path = [];
    let ok = true;
    for (const cell of t.solution) { ok = ok && P.trailCanExtend(t, path, cell); path.push(cell); }
    assert(`trail ${d}/${seed}: solution can be drawn`, ok && P.trailSolved(t, path));

    const q = P.sudokuSix(d, KRandom.ofSeed(seed + 400));
    assert(`sudoku-six ${d}/${seed}: unique`, P.s6Solutions(q.puzzle, 2) === 1);
    assert(`sudoku-six ${d}/${seed}: valid`, q.solution.every((v, i) => P.S6_PEERS[i].every((j) => q.solution[j] !== v)));
  }
}
{
  const c = P.crowns('EASY', KRandom.ofSeed(1));
  assert('crowns: side-by-side crowns clash', same([...P.crownConflicts(c, new Set([0, 1]))].sort(), [0, 1]));
  const t = P.numberTrail('EASY', KRandom.ofSeed(5));
  const three = [...t.numbers.entries()].find(([, v]) => v === 3)[0];
  assert('trail: numbers must come in order', !P.trailCanExtend(t, [t.start], three));
}
for (const l of P.LADDERS) for (let k = 1; k < l.length; k++) assert(`ladder ${l[0].word}: ${l[k - 1].word}→${l[k].word}`, P.oneApart(l[k - 1].word, l[k].word));
for (const p of P.CLUE_PUZZLES) assert(`clue ${p.answer}: 5 clues, 3 decoys`, p.clues.length === P.CLUES && p.decoys.length === 3 && !p.decoys.includes(p.answer));

// The guides (src/guides.js) and game-page examples (src/content.js) quote real boards and facts from this
// engine. If a generator or list changes, these fail, and the guide text has to be checked again.
{
  const rows = (cells, n) => Array.from({ length: n }, (_, r) => cells.slice(r * n, r * n + n));
  const sm = (cells) => rows(cells.map((v) => '.SM'[v]).join(''), 6);
  const c = P.crowns('EASY', KRandom.ofSeed(7n));
  assert('guide: Crowns board (seed 7)', same(c.regions, [2, 0, 0, 0, 1, 1, 2, 2, 2, 1, 1, 1, 2, 2, 1, 1, 1, 4, 2, 2, 1, 3, 1, 4, 2, 2, 3, 3, 4, 4, 2, 2, 5, 3, 4, 4]) && same(c.solution, [1, 4, 0, 3, 5, 2]));
  assert('guide: Crowns board has one solution', P.crownsSolutions(6, c.regions, 2) === 1);
  const s = P.sunMoon('EASY', KRandom.ofSeed(7n));
  assert('guide: Sun & Moon board (seed 7)', same(sm(s.givens), ['....M.', '....MM', '.SM.SM', '....M.', 'M...S.', '.M...S'])
    && same(sm(s.solution), ['SMSMMS', 'SSMSMM', 'MSMSSM', 'SMSMMS', 'MSMSSM', 'MMSMSS']) && s.right.size + s.down.size === 0);
  const m = P.sunMoon('MEDIUM', KRandom.ofSeed(3n));
  assert('guide: Sun & Moon links board (seed 3)', same(sm(m.givens).slice(0, 2), ['SS.S..', '..M.SM'])
    && same(sm(m.solution).slice(0, 2), ['SSMSMM', 'SSMMSM']) && m.right.get(6) === 'SAME');
  const t = P.numberTrail('EASY', KRandom.ofSeed(7n));
  const path = [6, 11, 16, 21, 20, 15, 10, 5, 0, 1, 2, 3, 4, 9, 8, 7, 12, 13, 14, 19, 24, 23, 18, 17, 22];
  assert('guide: Number Trail board (seed 7)', same([...t.numbers], [[6, 1], [15, 2], [10, 3], [8, 4], [13, 5], [14, 6], [17, 7], [22, 8]]) && t.last === 8);
  let ok = true;
  for (let k = 1; k < path.length; k++) ok = ok && P.trailCanExtend(t, path.slice(0, k), path[k]);
  assert('guide: Number Trail path is legal and solves it', ok && P.trailSolved(t, path));
  const six = P.sudokuSix('EASY', KRandom.ofSeed(7n));
  assert('guide: Sudoku 6×6 puzzle (seed 7)', six.puzzle.join('') === '005000040506406203302054023401000305' && six.solution.join('') === '635142241536456213312654523461164325');
  // The ladder statistics in the Word Ladder guide.
  const pos = [0, 0, 0, 0];
  for (const l of P.LADDERS) for (let k = 1; k < l.length; k++) for (let i = 0; i < 4; i++) if (l[k - 1].word[i] !== l[k].word[i]) pos[i]++;
  assert('guide: Word Ladder statistics', P.LADDERS.length === 30 && same(pos, [46, 26, 25, 28]));
  // Made-up examples must never be (or spoil) a real puzzle.
  const ladderWords = new Set(P.LADDERS.flat().map((r) => r.word));
  for (const w of ['PEAR', 'PEAK', 'PECK', 'NECK', 'NICK', 'RUST', 'DUST', 'PORT', 'SORT', 'HALL', 'HELL', 'HILL', 'HULL', 'SEAT', 'SEAL', 'SEAM']) assert(`example word ${w} isn't in a real ladder`, !ladderWords.has(w));
  const clueText = new Set(P.CLUE_PUZZLES.flatMap((p) => [p.answer, ...p.decoys, ...p.clues]));
  for (const w of ['Cliff', 'Dice', 'Things with a face', 'Things at the seaside', 'Things with hands']) assert(`example "${w}" isn't in a real Clue Link puzzle`, !clueText.has(w));
}

if (failures.length) {
  console.error(`✗ ${failures.length} failure(s), ${passed} passed\n`);
  for (const x of failures.slice(0, 20)) console.error(`- ${x}`);
  process.exit(1);
}
console.log(`✓ ${passed} daily-puzzle checks passed (matches the app's Kotlin output)`);
