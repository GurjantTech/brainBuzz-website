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

if (failures.length) {
  console.error(`✗ ${failures.length} failure(s), ${passed} passed\n`);
  for (const x of failures.slice(0, 20)) console.error(`- ${x}`);
  process.exit(1);
}
console.log(`✓ ${passed} daily-puzzle checks passed (matches the app's Kotlin output)`);
