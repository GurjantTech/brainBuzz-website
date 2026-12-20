/**
 * Strategy guides: original articles, one or more per game. Every number in them was measured with this
 * site's own engine (assets/js/engine), so keep them in sync if the rules or word lists change.
 *
 * `published` (YYYY-MM-DD) is the day a guide goes live: the build leaves out guides dated after the build
 * date, and the daily scheduled deploy (.github/workflows/deploy.yml) publishes them on the day. To schedule
 * a new guide, add it here with a future date and push. Set `updated` when you revise a guide's content.
 */

/** A row of Word Detective tiles. `pattern` uses G (right place), Y (in the word) and . (not in the word). */
export function tiles(word, pattern) {
  const names = { G: 'right place', Y: 'in the word, wrong place', '.': 'not in the word' };
  const cls = { G: 'g', Y: 'y', '.': 'x' };
  const label = [...word].map((c, i) => `${c} ${names[pattern[i]]}`).join(', ');
  return `<span class="gx-tiles" role="img" aria-label="${label}">${[...word].map((c, i) => `<span class="${cls[pattern[i]]}">${c}</span>`).join('')}</span>`;
}

/** A 9×9 Sudoku grid from an 81-digit string (0 = empty). `marks` maps "r1c3" to a digit to show highlighted. */
function sudokuGrid(puzzle, marks = {}, caption = '') {
  let rows = '';
  for (let r = 0; r < 9; r++) {
    let cells = '';
    for (let c = 0; c < 9; c++) {
      const v = Number(puzzle[r * 9 + c]);
      const mark = marks[`r${r + 1}c${c + 1}`];
      cells += mark ? `<td class="mark">${mark}</td>` : `<td>${v || ''}</td>`;
    }
    rows += `<tr>${cells}</tr>`;
  }
  return `<figure class="gx-figure"><table class="gx-sudoku" aria-label="Sudoku grid">${rows}</table>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

function table(head, rows, caption = '') {
  return `<div class="gx-table"><table class="compare">${caption ? `<caption class="visually-hidden">${caption}</caption>` : ''}
<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
<tbody>${rows.map((r) => `<tr>${r.map((v, i) => (i === 0 ? `<th scope="row">${v}</th>` : `<td>${v}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

const tip = (text) => `<p class="gx-tip"><strong>Tip:</strong> ${text}</p>`;

/** A figure around a square grid. `cell(i)` returns [content, class, label] for cell i (row by row). */
function gridFigure(n, cell, caption, cls = '') {
  let rows = '';
  for (let r = 0; r < n; r++) {
    let cells = '';
    for (let c = 0; c < n; c++) {
      const [content, klass, label] = cell(r * n + c, r, c);
      cells += `<td${klass ? ` class="${klass}"` : ''}${label ? ` aria-label="Row ${r + 1}, column ${c + 1}: ${label}"` : ''}>${content}</td>`;
    }
    rows += `<tr>${cells}</tr>`;
  }
  return `<figure class="gx-figure"><table class="gx-grid${cls ? ` ${cls}` : ''}" aria-label="${caption.replace(/<[^>]+>/g, '')}">${rows}</table><figcaption>${caption}</figcaption></figure>`;
}

/** Crowns board: `regions` row by row (0–7), region names for labels, `crowns` a set of cell indexes. */
const CROWN_REGIONS = ['Blue', 'Green', 'Orange', 'Pink', 'Yellow', 'Red', 'Teal', 'Grey'];
function crownsGrid(n, regions, crowns, caption) {
  return gridFigure(n, (i, r, c) => {
    const name = CROWN_REGIONS[regions[i]];
    const crown = crowns.has(i);
    // Thick borders where the region changes, as on the game board.
    const edges = `${c < n - 1 && regions[i + 1] !== regions[i] ? ' er' : ''}${r < n - 1 && regions[i + n] !== regions[i] ? ' eb' : ''}`;
    return [`${crown ? '<span class="gx-crown">♛</span>' : ''}<small>${name[0]}</small>`, `rg${regions[i]}${edges}`, `${name} region${crown ? ', crown' : ''}`];
  }, caption, 'gx-crowns');
}

/** Sun & Moon grid from row strings of S (sun), M (moon) and . (empty). */
function sunMoonGrid(rows, caption) {
  const cells = rows.join('');
  return gridFigure(rows.length, (i) => {
    const v = cells[i];
    return [{ S: '☀', M: '☾', '.': '' }[v], { S: 'sun', M: 'moon', '.': '' }[v], { S: 'sun', M: 'moon', '.': 'empty' }[v]];
  }, caption, 'gx-sm');
}

/** Number Trail board: `numbers` maps cell → clue number; `steps` (optional) gives each cell's place on the path. */
function trailGrid(n, numbers, caption, steps = null) {
  return gridFigure(n, (i) => {
    const num = numbers.get(i);
    const step = steps ? steps.indexOf(i) + 1 : 0;
    if (num) return [`<strong>${num}</strong>`, 'num', `number ${num}${step ? `, step ${step}` : ''}`];
    return [step ? `<span class="gx-step">${step}</span>` : '', '', step ? `step ${step}` : 'empty'];
  }, caption, 'gx-trail');
}

/** 6×6 Sudoku from a 36-digit string (0 = empty); `marks` maps "r1c3" to a digit to show highlighted. */
function sudokuSixGrid(puzzle, marks, caption) {
  return gridFigure(6, (i, r, c) => {
    const mark = marks[`r${r + 1}c${c + 1}`];
    if (mark) return [String(mark), 'mark', `${mark}, just placed`];
    const v = Number(puzzle[i]);
    return [v ? String(v) : '', '', v ? String(v) : 'empty'];
  }, caption, 'gx-s6');
}

/** The Level 1 puzzle of Sudoku Daily (S.generate(1, S.levelSeed(1))), kept as text so the walkthrough never drifts. */
const SUDOKU_L1 = '090007300400205089073914060625170498010000020947062135030458210250301004004700050';

export const GUIDES = [
  {
    slug: 'best-starting-words-word-detective',
    game: 'DETECTIVE',
    published: '2026-11-16',
    title: 'The Best Starting Words for Word Detective, Tested on Every Answer',
    metaTitle: 'Best Starting Words for Five-Letter Word Puzzles',
    description: 'We tested 3,124 opening words against all 686 Word Detective answers. See which starters leave the fewest words, and why ADIEU isn’t one of them.',
    summary: 'We scored 3,124 opening words against every one of Word Detective’s 686 answers. CRATE, TRACE and ORATE come out on top; ADIEU ranks 920th.',
    body: `
<p>Most advice about five-letter word puzzles is based on general English. Word Detective uses its own list of 686 answer words, so we measured the starters against that list directly. For every valid opening word with five different letters (3,124 of them), we played it against all 686 answers using the game’s own colouring rules and counted how many answers were still possible afterwards.</p>
<p>The result is a ranking you can actually use, plus a few facts about the answer list that are worth knowing before you type your first guess.</p>

<h2>How we measured a “good” starter</h2>
<p>A first guess is useful when it splits the 686 possible answers into lots of small groups. If the tiles come back <em>teal, grey, amber, grey, grey</em>, only the answers that would produce exactly that colouring are left. A good starter makes that leftover group small on average, whatever the answer turns out to be.</p>
<p>So for each starter we worked out the <strong>expected number of answers remaining</strong> after it: the average size of the group you land in. Lower is better. We also counted how many different colour patterns the word can produce, because more patterns means finer splits.</p>

<h2>The ranking</h2>
${table(['Starting word', 'Answers left on average', 'Different patterns', 'Rank of 3,124'], [
    ['CRATE', '15.9', '120', '3'],
    ['TRACE', '16.1', '121', '4'],
    ['ORATE', '15.9', '103', '1'],
    ['IRATE', '15.9', '102', '2'],
    ['RAISE', '16.8', '100', '5'],
    ['ARISE', '16.9', '95', '6'],
    ['STARE', '17.8', '108', '8'],
    ['CRANE', '18.5', '113', '11'],
    ['SLATE', '18.9', '108', '13'],
    ['ADIEU', '38.4', '59', '920'],
    ['AUDIO', '57.1', '63', '2,097'],
  ], 'How well each starting word narrows down the 686 Word Detective answers')}
<p>ORATE, IRATE and CRATE are effectively tied at about 16 answers left. CRATE and TRACE produce the most distinct patterns, so they’re slightly more likely to leave you with a very small group. Any word in the top ten is an excellent choice, and the differences between them are smaller than the difference a good second guess makes.</p>

<h2>Why vowel-heavy starters disappoint</h2>
<p>ADIEU and AUDIO are popular because they test four vowels at once. On this answer list they’re poor openers: after ADIEU you’re left with about 38 possible answers on average, more than twice as many as after CRATE. After AUDIO it’s 57.</p>
<p>The reason is simple. Almost every answer contains a vowel, so learning <em>which</em> vowels it has tells you less than you’d think. Common consonants such as R, T, C and S split the list far more evenly. The best starters combine one or two strong vowels (A and E) with the most common consonants.</p>

<h2>What the 686 answers look like</h2>
<p>Here’s the share of answers that contain each letter at least once:</p>
${table(['Letter', 'Answers containing it'], [
    ['E', '47.5%'], ['A', '42.7%'], ['R', '39.9%'], ['T', '30.9%'], ['O', '28.9%'], ['L', '28.4%'], ['I', '28.3%'], ['S', '27.3%'], ['C', '22.9%'], ['N', '22.6%'],
  ], 'Most common letters in Word Detective answers')}
<p>At the other end, J, Q, X and Z each appear in fewer than 2% of answers. Don’t spend early guesses on them.</p>
<p>Position matters too:</p>
<ul>
  <li><strong>First letter:</strong> S is by far the most common (15.9% of answers), followed by C (9.5%), P and B (7.1% each).</li>
  <li><strong>Second letter:</strong> O (14.0%), R (13.1%), A (12.0%) and L (10.3%). Many answers start with a consonant pair such as ST-, SH-, CH-, GR-, BR- or CL-.</li>
  <li><strong>Last letter:</strong> E ends 20.8% of answers, then T (13.4%), Y (10.3%), R (9.5%) and H (7.7%).</li>
  <li><strong>Endings:</strong> the most common last two letters are -ER (38 answers), -CH (26), -ST (21), -CK (19), -SE (19) and -LE (18).</li>
</ul>
${tip('more than one answer in four (194 of 686, or 28.3%) repeats a letter, as in SALAD, TRUST, SPEED or STILL. If you’re running out of new letters, try a repeat.')}

<h2>A worked example</h2>
<p>Suppose the hidden word is GRAIN. Here’s how a CRATE opener plays out, with the number of possible answers after each guess:</p>
<p>${tiles('CRATE', '.GG..')} <strong>9 answers left:</strong> BRAIN, BRAND, DRAIN, DRAMA, GRAIN, GRAND, GRAPH, GRASS and GRAVY.</p>
<p>Nine candidates share _RA__. Rather than guessing one of them at random, pick a word that tests the letters that separate them. GRAND checks G (first letter of five candidates) as well as N and D:</p>
<p>${tiles('GRAND', 'GGGY.')} <strong>1 answer left:</strong> G, R and A are in place, N is in the word but not fifth, and there’s no D. Only GRAIN fits.</p>
<p>${tiles('GRAIN', 'GGGGG')} Solved in three.</p>
<p>Even an all-grey first row is useful. If the answer is SOUND, CRATE comes back completely grey, which still cuts 686 answers to 41: you now know the word has no C, R, A, T or E.</p>

<h2>Two-word openings</h2>
<p>If you like to play the same two words every day, ORATE followed by CLIPS is the strongest pair we found among second words that use five new letters: together they leave about 2.1 answers on average. CHILD (2.2) and CLING (2.3) are close behind. A fixed pair is easy to remember, but choosing your second guess based on the first row’s colours, as in the GRAIN example, is usually better.</p>

<h2>Five habits that save guesses</h2>
<ol>
  <li><strong>Use your second guess to test new letters,</strong> not to repeat the ones you already know. A teal letter is already found; you don’t need to spend a slot confirming it.</li>
  <li><strong>Never put an amber letter back in the same spot.</strong> Amber means “in the word, but not here”.</li>
  <li><strong>Watch out for word families.</strong> BATCH, CATCH, HATCH, LATCH, MATCH, PATCH and WATCH are all answers. If you have _ATCH with three guesses left, guessing them one by one can fail. A word like CLAMP tests C, L, M and P together.</li>
  <li><strong>Read grey repeats carefully.</strong> If you guess a word with two Es and one turns grey, the answer has exactly one E.</li>
  <li><strong>Save hints for the end.</strong> The daily word has two free hints, each revealing a letter in place. They’re most valuable when you’re down to a few close candidates.</li>
</ol>
<p>Word Detective has one daily word that’s the same for everyone, and unlimited practice words for trying out new openers without affecting your streak.</p>`,
  },

  {
    slug: 'sudoku-for-beginners',
    game: 'SUDOKU',
    published: '2026-11-16',
    title: 'Sudoku for Beginners: Solve Your First Puzzle With Two Simple Techniques',
    metaTitle: 'Sudoku for Beginners: A Step-by-Step Worked Example',
    description: 'Learn to solve Sudoku step by step with naked and hidden singles, using a real puzzle from Sudoku Daily level 1. No guessing needed.',
    summary: 'Two techniques, naked singles and hidden singles, solve every easy Sudoku. We walk through them on the real level 1 puzzle.',
    body: `
<p>Sudoku looks like a maths puzzle, but there’s no arithmetic in it at all. The numbers 1 to 9 are just nine different symbols. What you need is a way of spotting which symbol must go where, and on easier puzzles two techniques are enough to fill the entire grid. This guide teaches both using the real level 1 puzzle from Sudoku Daily.</p>

<h2>The rules in one sentence</h2>
<p>Fill every empty cell so that each <strong>row</strong>, each <strong>column</strong> and each of the nine <strong>3×3 boxes</strong> contains the numbers 1 to 9 exactly once. A well-made puzzle has exactly one solution, and every puzzle on BrainBuzz is checked to make sure it does.</p>
<p>In this guide, “r1c3” means row 1, column 3, counting rows from the top and columns from the left.</p>

${sudokuGrid(SUDOKU_L1, {}, 'Sudoku Daily, level 1: 46 clues.')}

<h2>Technique 1: the naked single</h2>
<p>A <strong>naked single</strong> is a cell where only one number is possible, because the other eight already appear in its row, column or box.</p>
<p>The quickest kind to spot is a row, column or box with just one gap. Row 4 reads 6, 2, 5, 1, 7, _, 4, 9, 8. The only number missing is 3, so r4c6 is 3.</p>
<p>Most naked singles take a little more looking. Take r1c5, in the top row:</p>
<ul>
  <li>Row 1 already has 9, 7 and 3.</li>
  <li>Column 5 already has 1, 7, 6 and 5.</li>
  <li>Its box (the top-middle one) already has 2, 4, 5, 7, 9 and 1.</li>
</ul>
<p>Put those together and 1, 2, 3, 4, 5, 6, 7 and 9 are all taken. The only number left for r1c5 is <strong>8</strong>.</p>

<h2>Technique 2: the hidden single</h2>
<p>A <strong>hidden single</strong> works the other way round. Instead of asking “what can go in this cell?”, pick a number and ask “where can it go in this row, column or box?” If there’s only one place, it goes there, even if that cell could hold other numbers on its own.</p>
<p>Look at the top-left box and the number 2. The box has five empty cells: r1c1, r1c3, r2c2, r2c3 and r3c1.</p>
<ul>
  <li>Row 2 already has a 2 (at r2c4), so r2c2 and r2c3 can’t be 2.</li>
  <li>Column 1 already has a 2 (at r8c1), so r1c1 and r3c1 can’t be 2.</li>
</ul>
<p>That leaves one place for the 2 in this box: <strong>r1c3</strong>. On its own, r1c3 could be 1, 2, 6 or 8, so you’d never find it by looking at the cell alone. You find it by looking at the number.</p>

${sudokuGrid(SUDOKU_L1, { r4c6: 3, r1c5: 8, r1c3: 2 }, 'The three cells solved above: r4c6 = 3, r1c5 = 8 and r1c3 = 2.')}

<h2>A routine that solves easy puzzles</h2>
<ol>
  <li><strong>Sweep the numbers.</strong> Take each number from 1 to 9 in turn and look for hidden singles in every box. Numbers that already appear many times are the easiest, because they rule out the most cells.</li>
  <li><strong>Finish nearly full units.</strong> Any row, column or box with one or two gaps is quick to complete.</li>
  <li><strong>Repeat.</strong> Every number you place creates new singles nearby, so go back to step 1.</li>
</ol>
<p>On this level 1 puzzle there are 13 naked singles available before you’ve placed anything, so the grid opens up quickly. Every Sudoku Daily puzzle up to level 70 can be solved with steps like these, without guessing.</p>

<h2>When singles run out: use notes</h2>
<p>On harder puzzles you’ll reach a point where no single is visible. That’s the time to switch on notes (pencil marks) and write the possible numbers into the cells that have only two or three options. Sudoku Daily removes a number from the notes in its row, column and box automatically when you place it, so your notes stay accurate.</p>
<p>Notes let you see patterns such as a <strong>naked pair</strong>: two cells in the same row, column or box that can only hold the same two numbers, say 4 and 7. One must be 4 and the other 7, so you can remove 4 and 7 from every other cell in that unit. That often creates a new single.</p>
${tip('don’t fill in notes for every cell from the start. On easy and medium puzzles it’s slower than scanning, and it hides the patterns under clutter.')}

<h2>Common beginner mistakes</h2>
<ul>
  <li><strong>Guessing.</strong> If you place a number because it “looks right”, a wrong guess can sit unnoticed for twenty moves. Only place a number when you can say why no other number fits.</li>
  <li><strong>Forgetting the box.</strong> It’s easy to check the row and column and miss the 3×3 box. Check all three every time.</li>
  <li><strong>Stopping at the cell.</strong> If a cell has several options, switch to the number view and look for hidden singles instead.</li>
</ul>

<h2>How Sudoku Daily scores you</h2>
<p>Level 1 has about 46 clues and each level after it has fewer, down to about 24 at level 100. You earn three stars for a solve with no mistakes and no hints, two stars with up to three mistakes and one hint, and one star otherwise. Wrong numbers are marked straight away, and there’s also a daily puzzle that’s the same for everyone on the same date.</p>`,
  },

  {
    slug: '2048-strategy',
    game: 'MERGE',
    published: '2026-11-16',
    title: '2048 Strategy: What 6,000 Simulated Games Teach About the Corner Method',
    metaTitle: '2048 Strategy: The Corner Method, Tested',
    description: 'We played 6,000 games of 2048 with our own engine to test the corner strategy. Here’s what it gets right, where it fails, and how to reach 2048.',
    summary: 'A simple corner rule more than doubles the average score compared with random moves, but on its own it never reaches 2048. Here’s what fills the gap.',
    body: `
<p>Almost every 2048 guide says the same thing: keep your biggest tile in a corner. We wanted to know how much that advice is actually worth, so we ran 6,000 games with the same engine that powers 2048 Merge Challenge on this site, 2,000 for each of three simple strategies, and recorded how far each got.</p>

<h2>How 2048 works</h2>
<p>The board is 4×4. Each move slides every tile as far as it can go in one direction, and two tiles with the same number merge into one with double the value. A tile made by a merge can’t merge again in the same move, so 2, 2, 4 slid left becomes 4, 4, not 8. After every move that shifts something, a new tile appears in a random empty cell: a 2 nine times out of ten, a 4 otherwise. A move that shifts nothing does nothing at all, so it never costs you a tile.</p>
<p>Your score goes up by the value of each new merged tile: merging two 64s adds 128.</p>

<h2>The experiment</h2>
<p>We compared three ways of choosing moves, none of which looks ahead:</p>
<ul>
  <li><strong>Random:</strong> pick any direction.</li>
  <li><strong>Corner rule:</strong> always slide down if possible, otherwise left, otherwise right, and up only when nothing else moves. This keeps the big tiles in the bottom-left corner.</li>
  <li><strong>Corner rule with merges:</strong> the same, but when both down and left are possible, choose whichever merges more.</li>
</ul>
${table(['Strategy', 'Average score', 'Reached 256', 'Reached 512', 'Reached 1024'], [
    ['Random moves', '1,093', '7.8%', '0.1%', '0%'],
    ['Corner rule', '2,563', '51.9%', '4.3%', '0%'],
    ['Corner rule with merges', '3,066', '61.0%', '13.0%', '0.1%'],
  ], '2048 results for three simple strategies, 2,000 games each')}
<p>The corner rule more than doubles the average score and makes a 256 tile likely instead of rare. Adding a preference for bigger merges helps again, tripling the number of games that reach 512.</p>
<p>But look at the last column. None of these fixed rules reached 2048, and only one game in 2,000 reached 1024. The corner idea is the foundation, but a rule you follow blindly isn’t enough. The rest comes from planning the board, which is what the next sections are about.</p>

<h2>Why the corner works</h2>
<p>A big tile in the middle of the board is a problem: small tiles appear on both sides of it, and it blocks merges in every direction. A big tile in a corner has only two neighbours, so you can line up the next-biggest tiles beside it and merge them in.</p>
<p>The ideal shape is a <strong>chain</strong>: biggest tile in the corner, then the next biggest beside it, and so on along the edge, like 512, 256, 128, 64 along the bottom row. When a 64 is made next to the 64, the whole chain collapses into the corner in a few moves.</p>

<h2>Six habits that get you past 1024</h2>
<ol>
  <li><strong>Keep your edge row full.</strong> If the bottom row has no gaps, sliding left or right can’t move your corner tile out of position. Most corner disasters start with a gap in the anchor row.</li>
  <li><strong>Use three directions, not four.</strong> With the corner at the bottom left, use down and left most of the time and right when needed. Treat up as an emergency move, because it pulls your corner tile away and lets a 2 drop into its place.</li>
  <li><strong>Build the chain in order.</strong> Keep the tiles in the anchor row decreasing away from the corner. A small tile stuck between two big ones is the most common reason a run ends.</li>
  <li><strong>Merge small tiles early.</strong> 2s and 4s left lying around take up space. Clear them while there’s room to manoeuvre.</li>
  <li><strong>Think one spawn ahead.</strong> Before a move, ask where the new tile could appear. If the only empty cell after the move is in your corner, choose a different move.</li>
  <li><strong>Don’t chase a merge across the board.</strong> A merge that breaks your chain usually costs more than it gains.</li>
</ol>
${tip('if you’re forced to press up, press down again straight after if you can. With luck the corner tile slides back before anything settles in its place.')}

<h2>How big is 2048, really?</h2>
<p>Building a tile from 2s scores more than its face value, because every merge on the way counts. Making a 2048 tile entirely from 2s adds 20,480 points (ten levels of merging, each worth 2,048 in total). It also takes about a thousand new tiles, so reaching 2048 is a game of several hundred moves. That’s why patience and a steady corner matter more than quick merges.</p>

<h2>After 2048</h2>
<p>Reaching 2048 wins the game, but you can keep going for a bigger tile and a higher score. The same chain keeps working: 2048 in the corner, 1024 beside it, and so on. In 2048 Merge Challenge your board is saved after every move, so you can stop and come back to a long game later.</p>`,
  },

  {
    slug: 'number-sequence-patterns',
    game: 'SEQUENCE',
    published: '2026-11-16',
    title: 'How to Solve Number Sequence Puzzles: 11 Patterns and How to Spot Them',
    metaTitle: 'Number Sequence Puzzles: 11 Patterns to Know',
    description: 'A practical guide to number sequences: steady steps, doubling, squares, cubes, Fibonacci-style sums, primes and more, with a method for spotting each.',
    summary: 'Every puzzle in Number Sequence Master follows one of 11 kinds of rule. Learn to recognise each one, and a three-step method for when you’re stuck.',
    body: `
<p>Number sequence puzzles show you a few numbers and ask what comes next. They feel like they could follow any rule at all, but in practice a small set of patterns covers almost every puzzle. Number Sequence Master uses 11 kinds of rule. This guide shows each one with an example and gives you a method that finds the rule quickly, even under a timer.</p>

<h2>The method: differences, then ratios</h2>
<p>When you see a new sequence, work through these three questions in order:</p>
<ol>
  <li><strong>What are the gaps?</strong> Subtract each number from the next. If the gaps are all the same, you have a steady step.</li>
  <li><strong>If the gaps change, what are the gaps between the gaps?</strong> Steadily growing gaps point to growing steps, square numbers or triangular numbers.</li>
  <li><strong>If the numbers grow very fast, what are the ratios?</strong> Divide each number by the one before. A constant ratio means multiplying.</li>
</ol>
<p>If none of those fit, look for the special families: zig-zags, sums of the previous two, cubes and primes.</p>

<h2>The 11 patterns</h2>
<h3>1. Steady step</h3>
<p><strong>7, 11, 15, 19, 23, … 27.</strong> Every gap is +4. Steps can be negative too: 50, 43, 36, 29 goes down by 7.</p>
<h3>2. Doubling</h3>
<p><strong>3, 6, 12, 24, 48, … 96.</strong> Each number is twice the one before. The gaps (3, 6, 12, 24) double too, which is a quick way to recognise it.</p>
<h3>3. Multiplying</h3>
<p><strong>2, 6, 18, 54, 162, … 486.</strong> Each number is three times the last. When numbers grow this fast, check the ratio straight away.</p>
<h3>4. Growing steps</h3>
<p><strong>2, 3, 5, 8, 12, … 17.</strong> The gaps are 1, 2, 3, 4, so the next gap is 5. The gaps between the gaps are all 1.</p>
<h3>5. Square numbers</h3>
<p><strong>4, 9, 16, 25, 36, … 49.</strong> These are 2², 3², 4², 5², 6². The gaps are odd numbers (5, 7, 9, 11), which is a giveaway. It’s worth knowing the squares up to 15² = 225 by heart.</p>
<h3>6. Alternating steps</h3>
<p><strong>10, 13, 11, 14, 12, … 15.</strong> The numbers zig-zag: +3, −2, +3, −2. When a sequence goes up and down, split it into two rules taking turns. You can also read it as two interleaved sequences: 10, 11, 12 and 13, 14.</p>
<h3>7. Fibonacci-style sums</h3>
<p><strong>3, 4, 7, 11, 18, … 29.</strong> Each number is the sum of the two before it: 3 + 4 = 7, 4 + 7 = 11, 7 + 11 = 18, so 11 + 18 = 29. The gaps (1, 3, 4, 7) are the sequence itself shifted, which is a handy check.</p>
<h3>8. Cubes</h3>
<p><strong>1, 8, 27, 64, 125, … 216.</strong> These are 1³ to 5³, so the next is 6³ = 216. Cubes grow faster than squares but not as fast as doubling.</p>
<h3>9. Triangular numbers</h3>
<p><strong>1, 3, 6, 10, 15, … 21.</strong> The gaps are 2, 3, 4, 5. Triangular numbers count the dots in a triangle (1, then 1 + 2, then 1 + 2 + 3), so they look like growing steps that start from 1.</p>
<h3>10. Prime numbers</h3>
<p><strong>11, 13, 17, 19, 23, … 29.</strong> Numbers with no divisors except 1 and themselves. The gaps look irregular (2, 4, 2, 4), which is the clue: if the gaps don’t follow any rule and every number is odd, check for primes. The primes below 50 are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43 and 47.</p>
<h3>11. Mixed operations</h3>
<p><strong>3, 7, 15, 31, 63, … 127.</strong> Each number is double the last plus one. The gaps (4, 8, 16, 32) double, so it looks like doubling, but the numbers are one less than a power of two. When a sequence almost fits a pattern, try “times something, plus or minus something”.</p>

<h2>Which patterns appear at which level</h2>
${table(['Levels', 'Patterns', 'Time per puzzle'], [
    ['1 to 33', 'Steady steps and doubling', '30 seconds at level 1'],
    ['34 to 66', 'Adds multiplying, growing steps, squares and alternating steps', 'Shorter as you climb'],
    ['67 to 100', 'Adds Fibonacci-style sums, cubes, triangular numbers, primes and mixed operations', 'Down to 10 seconds at level 100'],
  ], 'Number Sequence Master patterns by level')}
<p>Every round has 10 puzzles with four choices each. After each answer the game shows you the rule, which is the best way to learn the patterns you don’t know yet.</p>

<h2>Speed tips for the timed game</h2>
<ul>
  <li><strong>Use the answer choices.</strong> You have four options. Sometimes checking which one continues the gaps is faster than working the rule out from scratch.</li>
  <li><strong>Look at the size of the jump.</strong> Small, steady growth means adding; explosive growth means multiplying, doubling or cubes.</li>
  <li><strong>Up-and-down means two rules.</strong> Don’t look for one formula when the numbers zig-zag.</li>
  <li><strong>Use hints wisely.</strong> A hint removes two wrong answers and shows the rule. It’s best on a high-level puzzle where the rule is one you haven’t met yet.</li>
</ul>
<p>Correct answers score 100 points at level 1, rising to 200 at level 100, with up to 50% more for the time you have left and a bonus for answers in a row.</p>`,
  },

  {
    slug: 'mental-math-tricks',
    game: 'MATH',
    published: '2026-11-23',
    title: 'Mental Maths Tricks for Faster Answers in Quick Math Rush',
    metaTitle: 'Mental Maths Tricks: Add, Multiply and Square Faster',
    description: 'Practical mental arithmetic shortcuts for addition, subtraction, times tables, division and squares, with examples, matched to Quick Math Rush levels.',
    summary: 'Round and adjust, multiply by 9 and 11 in your head, square numbers ending in 5, and use the last digit to rule out answers.',
    body: `
<p>Quick Math Rush gives you 60 seconds to answer as many sums as you can. Being fast at mental arithmetic isn’t about being a “maths person”; it’s mostly about knowing a handful of shortcuts that turn hard sums into easy ones. Here are the ones that make the biggest difference, in the order the game introduces each kind of sum.</p>

<h2>How the game ramps up</h2>
<p>Level 1 is small additions and subtractions. Times tables join at level 8, division at level 20, two-step sums at level 45 and squares at level 60, and the numbers keep growing up to level 100. The game also adapts as you play: four correct answers in a row make the sums 5 levels harder, and two misses in a row make them 5 levels easier, never more than 10 levels from the level you chose.</p>

<h2>Addition and subtraction</h2>
<h3>Round and adjust</h3>
<p>Numbers ending in 8 or 9 are awkward. Round them to the next ten, then fix the difference: <strong>49 + 36</strong> is 50 + 36 = 86, minus 1 = <strong>85</strong>. <strong>83 − 38</strong> is 83 − 40 = 43, plus 2 = <strong>45</strong>.</p>
<h3>Add from the left</h3>
<p>At school we add from the right, carrying as we go. In your head it’s easier from the left: <strong>47 + 35</strong> is 40 + 30 = 70, then 7 + 5 = 12, so <strong>82</strong>. You start with the most important digit, which also helps you rule out wrong answers early.</p>
<h3>Subtract by counting up</h3>
<p>For <strong>72 − 46</strong>, count up from 46: 4 gets you to 50, then 22 more to 72, so the answer is <strong>26</strong>. This avoids borrowing altogether.</p>

<h2>Times tables</h2>
<ul>
  <li><strong>×9:</strong> multiply by 10 and subtract once. 9 × 7 = 70 − 7 = <strong>63</strong>.</li>
  <li><strong>×5:</strong> multiply by 10 and halve. 5 × 14 = 140 ÷ 2 = <strong>70</strong>.</li>
  <li><strong>×4:</strong> double, then double again. 4 × 17 = 34, then <strong>68</strong>.</li>
  <li><strong>×11 with two digits:</strong> add the two digits and put the result in the middle. 11 × 43: 4, (4 + 3), 3 = <strong>473</strong>. If the middle is 10 or more, carry: 11 × 68 is 6, 14, 8, which becomes <strong>748</strong>.</li>
  <li><strong>×25:</strong> divide by 4 and multiply by 100. 25 × 16 = 4 × 100 = <strong>400</strong>.</li>
</ul>
${tip('if you’re unsure of one times-table fact, build it from one you know. 7 × 8 is 7 × 7 = 49, plus 7 = 56.')}

<h2>Division</h2>
<p>Think of every division as a multiplication with a gap: <strong>72 ÷ 8</strong> is “8 times what is 72?”, which is <strong>9</strong>. The faster your times tables, the faster your division. For bigger numbers, split them: <strong>96 ÷ 4</strong> is 80 ÷ 4 = 20 plus 16 ÷ 4 = 4, so <strong>24</strong>.</p>

<h2>Two-step sums</h2>
<p>From level 45 you’ll see sums like <strong>6 × 7 − 12</strong> or <strong>9 × 4 + 15</strong>. Do the multiplication first (42), then the addition or subtraction: <strong>30</strong>. Read the whole sum before you start so you don’t add before you multiply.</p>

<h2>Squares</h2>
<ul>
  <li><strong>Numbers ending in 5:</strong> multiply the tens digit by the next number up, then write 25 after it. 25²: 2 × 3 = 6, so <strong>625</strong>. 35²: 3 × 4 = 12, so <strong>1,225</strong>.</li>
  <li><strong>Numbers next to a round number:</strong> 19² = (20 − 1)² = 400 − 40 + 1 = <strong>361</strong>. That’s the round number squared, minus twice the round number times the distance, plus the distance squared. 31² = 900 + 60 + 1 = <strong>961</strong> works the same way upwards.</li>
  <li><strong>Learn 11² to 20².</strong> 121, 144, 169, 196, 225, 256, 289, 324, 361 and 400 come up often enough to be worth memorising.</li>
</ul>

<h2>Answer faster with the four choices</h2>
<ul>
  <li><strong>Check the last digit first.</strong> 27 × 8 must end in 6, because 7 × 8 = 56 ends in 6, so any choice that doesn’t can be ruled out at once. This works for addition, subtraction and multiplication.</li>
  <li><strong>Estimate the size.</strong> 48 × 6 is about 50 × 6 = 300, so 188 and 488 are clearly wrong.</li>
  <li><strong>Even or odd.</strong> An even number times anything is even; two odd numbers multiply to an odd number.</li>
</ul>

<h2>How scoring rewards speed</h2>
<p>Each correct answer scores at the level it was asked: 100 points at level 1, rising to 200 at level 100. Answering within about 6 seconds earns up to 50% more, and each answer in a row adds +10 (up to +100). A miss only resets your combo, so it’s better to answer quickly and occasionally be wrong than to freeze on one sum. To pass a level you need at least 8 right answers and 60% accuracy.</p>`,
  },

  {
    slug: 'memory-techniques',
    game: 'MATRIX',
    published: '2026-11-30',
    title: 'How to Remember Patterns and Pairs: Memory Techniques for Memory Matrix and Memory Match',
    metaTitle: 'Memory Game Techniques: Chunking, Shapes and Pairs',
    description: 'Practical techniques for visual memory games: chunk tiles into shapes, label positions, remember order, and find card pairs in fewer moves.',
    summary: 'Your short-term memory only holds a few things at once. Chunking tiles into shapes and naming positions lets you hold far more.',
    body: `
<p>Visual memory games feel like a test of something fixed: either you remember the pattern or you don’t. In practice, how you look at the pattern matters as much as how much you can hold. This guide covers the techniques that help most in BrainBuzz’s two memory games, Memory Matrix and Memory Match.</p>
<p>A note before we start: these are puzzles for enjoyment and practice. Getting better at them makes you better at them; we don’t claim they improve memory in everyday life.</p>

<h2>Why “just remembering” runs out</h2>
<p>Short-term memory can only hold a handful of separate things at once. Psychologists often put the limit at around four “chunks”. If you try to remember seven lit tiles as seven separate squares, you’ll lose some. The trick is to make each chunk carry more information, so seven tiles become two or three things to remember instead of seven.</p>

<h2>Memory Matrix: remember shapes, not squares</h2>
<p>In Memory Matrix, tiles light up one at a time. When they go dark, you tap the same tiles. Level 1 starts with 2 tiles on a 3×3 grid; patterns get longer and grids get bigger as you go, and from level 41 you must also repeat the tiles in the order they lit up.</p>
<h3>Chunk into shapes</h3>
<p>Instead of noticing individual tiles, look for the shapes they make: a line of three, an L, a corner, a diagonal, a square. “An L in the top left and a pair in the bottom right” is two chunks, even though it’s six tiles.</p>
<h3>Anchor to the edges</h3>
<p>Corners and edges are easy to remember; the middle of a big grid is not. Describe middle tiles relative to an edge: “second from the left on the bottom row” is easier to hold than an anonymous square in the centre.</p>
<h3>Say the order out loud in your head</h3>
<p>From level 41, order matters. A short spoken label for each tile (“top left, middle, bottom right”) uses a different kind of memory from the visual picture, and the two work together. Keep the labels short and consistent.</p>
<h3>Learn from misses</h3>
<p>When you miss, the full pattern stays on screen for a moment. Use it: was it a tile in the middle, or the last one in the sequence? Most people consistently forget the same kind of tile. Once you know yours, you can pay extra attention to it.</p>
${tip('a miss costs a life but makes the next pattern one tile shorter, so a bad round is a chance to recover rather than the end of the game. You have three lives and up to ten rounds.')}

<h2>Memory Match: find pairs in fewer moves</h2>
<p>Memory Match shows every card face up for a short preview, 2.6 seconds at level 1 and down to 0.8 seconds at level 100, then turns them over. You flip two at a time to find all the pairs: 3 pairs at level 1, up to 12 at level 100. Extra moves and time cost points.</p>
<h3>Lock in a few pairs during the preview</h3>
<p>Don’t try to memorise the whole board in two seconds. Pick two or three pairs and remember those firmly. Matching them first clears space and gives you a fast start.</p>
<h3>Name the symbols</h3>
<p>Silently name what you see in reading order: “sun, rocket, bee, sun”. Words are easier to keep than images, and saying them in order links each symbol to its position.</p>
<h3>Flip new cards first</h3>
<p>When you’re not sure where a card’s partner is, turn over a card you haven’t seen yet as your first flip. If it matches something you remember, you get a pair. If not, you’ve learned a new card without wasting a guess on one you half remember.</p>
<h3>Work in rows</h3>
<p>Scanning the board in a fixed order (left to right, top to bottom) helps you remember where cards are. Random flipping makes positions much harder to recall.</p>

<h2>Scoring at a glance</h2>
${table(['', 'Memory Matrix', 'Memory Match'], [
    ['Points', '25 per tile in a cleared round', '120 per pair, minus costs'],
    ['Level bonus', '×1 at level 1 to ×2 at level 100', '×1 at level 1 to ×2 at level 100'],
    ['Costs', 'A hint halves that round’s points', '15 per extra move, 3 per second, 50 per hint'],
    ['Hints', '3, each replays the pattern', '2, each shows every card for 1.5 seconds'],
  ], 'Scoring in Memory Matrix and Memory Match')}
<p>In Memory Match you always keep at least 20 points per pair, so finishing always scores something, however many moves it takes.</p>`,
  },

  {
    slug: 'logic-path-pipe-puzzle-strategy',
    game: 'LOGIC_PATH',
    published: '2026-12-07',
    title: 'Logic Path Strategy: Solve Pipe Rotation Puzzles in Fewer Taps',
    metaTitle: 'Pipe Puzzle Strategy: Solve in Fewer Taps',
    description: 'How to solve pipe rotation puzzles quickly: read the board, work from both ends, ignore T-pieces, and count taps before you tap. With Logic Path rules.',
    summary: 'In Logic Path the solution path is made only of straights and corners, so T-pieces are always decoys. That and four other rules make boards much faster.',
    body: `
<p>Logic Path is a pipe-rotation puzzle. Tap a tile to turn it a quarter turn clockwise, and link the arrow on the left edge to the flag on the right. Pipes connected to the start light up, so you can always see how far your path reaches. This guide covers how the boards are built and how to solve them in as few taps as possible, which is where most of your score comes from.</p>

<h2>Know your pieces</h2>
<ul>
  <li><strong>Straight:</strong> connects two opposite sides. It only has two useful positions, so it never needs more than one tap.</li>
  <li><strong>Corner:</strong> connects two neighbouring sides. It has four positions, so it can need up to three taps, because tiles only turn clockwise.</li>
  <li><strong>T-junction:</strong> connects three sides. These appear from level 16.</li>
</ul>
<p>Here’s the most useful fact about Logic Path: <strong>the solution path is made only of straights and corners.</strong> T-junctions are always decoys placed off the path to mislead you. If you see a T, you can ignore it completely.</p>

<h2>How the boards grow</h2>
${table(['Levels', 'Board size'], [['1 to 25', '4×4'], ['26 to 60', '5×5'], ['61 to 90', '6×6'], ['91 to 100', '7×7']], 'Logic Path board sizes by level')}
<p>You solve three boards per round against the clock, and the clock gets shorter as you climb. Each board in a round has a longer, twistier path than the one before, and the share of decoy T-pieces grows at higher levels.</p>

<h2>Five rules for fewer taps</h2>
<ol>
  <li><strong>Work from both ends.</strong> The tile next to the start arrow must connect to the left edge, and the tile next to the flag must connect to the right edge. Fix those first, then work inwards from both sides until the routes meet.</li>
  <li><strong>Corners decide the route.</strong> A path changes direction only at corners. Find where the path must turn, and the straights in between follow naturally.</li>
  <li><strong>Count before you tap.</strong> Because tiles only turn clockwise, a corner that needs to turn “one step back” takes three taps. Work out the number of taps in your head first; tapping to see what happens costs points.</li>
  <li><strong>Ignore tiles off the path.</strong> Tiles away from the route don’t matter, so don’t spend taps tidying them up.</li>
  <li><strong>Watch the lit pipes.</strong> The glow tells you exactly where your path currently ends. If the lit section stops, the problem is the first unlit tile after it.</li>
</ol>
${tip('the path never leaves the board except at the start arrow and the flag. A pipe on the border pointing off the edge is either in the wrong position or not on the path.')}

<h2>How Logic Path scores</h2>
<p>Each board is worth 12 points per tile, multiplied by the level bonus (×1 at level 1, rising to ×2 at level 100). A level 1 board has 16 tiles, so it’s worth 192 points. You lose 4 points for each tap beyond the fewest needed, 2 points per second, and a quarter of the board’s value for each hint, but you always keep at least a quarter.</p>
<p>That makes taps expensive. Three unnecessary taps on a level 1 board cost 12 points, the same as six seconds of thinking. Pausing to plan a corner is usually worth it.</p>
<p>You have three hints per round. Each one turns a tile on the solution path into place and locks it, which is most useful on a big board when you can’t see where the route crosses the middle.</p>`,
  },

  {
    slug: 'word-scramble-unscramble-tips',
    game: 'WORD_SCRAMBLE',
    published: '2026-12-14',
    title: 'How to Unscramble Words Faster: Tips for Word Scramble',
    metaTitle: 'How to Unscramble Words Faster: 8 Practical Tips',
    description: 'Unscramble words faster with common endings, letter pairs, vowel patterns and smart use of shuffle and skip. Tips for every Word Scramble level.',
    summary: 'Look for endings like -ER and -ING, pair up letters that belong together, and shuffle when you’re stuck. Eight tips for faster unscrambling.',
    body: `
<p>Unscrambling a word is a search problem: five letters can be arranged in 120 orders, and eight letters in over 40,000. You can’t try them all, so the skill is cutting the search down fast. These tips are what experienced players do without thinking. They’re written for Word Scramble, but they work for any anagram puzzle.</p>

<h2>How Word Scramble levels work</h2>
${table(['Levels', 'Word length', 'Clues'], [
    ['1 to 12', '4 letters', 'Always shown'],
    ['13 to 33', '4 to 5 letters', 'Always shown'],
    ['34 to 66', '6 letters', 'Always shown'],
    ['67 to 79', '7 to 8 letters', 'Always shown'],
    ['80 to 100', '7 to 8 letters', 'Hidden until you use a hint'],
  ], 'Word Scramble word length and clues by level')}
<p>A round has 5 words on the first levels and 8 from level 25, shortest first. The clock is shared by every word in the round.</p>

<h2>Eight tips</h2>
<h3>1. Read the clue first</h3>
<p>Up to level 79 every word comes with a clue. Read it before you look at the letters: once you have a meaning in mind, the right word often jumps out of the jumble.</p>
<h3>2. Look for common endings</h3>
<p>Many English words end in a familiar group. If you see the letters for one of these, set them aside at the end and solve the rest: <strong>-ER, -ED, -ING, -LY, -LE, -ET, -EST, -TION</strong>. The jumble RETNIW gets easier once you spot -ER: WINTER.</p>
<h3>3. Look for common beginnings</h3>
<p>The same works at the front: <strong>RE-, UN-, DE-, PRE-, ST-, TR-, SH-, CH-</strong>. Pull them to the front and see what’s left.</p>
<h3>4. Pair letters that belong together</h3>
<p>Some letters almost always appear together: <strong>TH, CH, SH, PH, WH, CK, QU, NG</strong>. If you have a Q, there’s almost certainly a U next to it. If you have a K and a C, try CK.</p>
<h3>5. Alternate consonants and vowels</h3>
<p>Most words mix consonants and vowels. Try placing them in a rough consonant-vowel-consonant rhythm, and see which arrangements look like words.</p>
<h3>6. Use Shuffle</h3>
<p>Seeing the same letters in a new order really does help: your eye stops fixing on the arrangement you first saw. If nothing comes after a few seconds, shuffle.</p>
<h3>7. Skip and come back</h3>
<p>The clock is shared by the whole round. Spending twenty seconds on one word can cost you two others. Skip early, and you can come back to a hard word with fresh eyes.</p>
<h3>8. Type instead of tapping</h3>
<p>On a computer you can type the letters straight away instead of tapping tiles. It’s much faster once you know the word, and a placed letter can be sent back with one tap if you change your mind.</p>

<h2>Using hints well</h2>
<p>You have 6 hints for the round. A hint shows the clue if it’s hidden; otherwise it places the next letter for you (never the last one). On high levels with hidden clues, using a hint to see the clue is often the best value, because the meaning narrows the search more than any single letter.</p>

<h2>Scoring</h2>
<p>Each word is worth 20 points per letter, multiplied by the level bonus (×1 at level 1, rising to ×2 at level 100), with up to 30% more for solving it quickly. Each hint costs a quarter of the word’s value and each wrong try costs 10 points, with a minimum of a fifth of the value. Skipped words score nothing, so it’s worth coming back to them if you have time left.</p>`,
  },
  // ---------- Daily puzzle guides (published one every few days from 21 December 2026). Every board below is a real puzzle from this site's
  // engine (assets/js/engine/puzzles.js, practice generator seeded with 7, or 3 for the Sun & Moon links);
  // tests/puzzles.test.js regenerates them and checks the solutions, so the walkthroughs stay true.
  {
    slug: 'crowns-puzzle-strategy',
    game: 'CROWNS',
    published: '2026-12-21',
    title: 'Crowns Strategy: Place Every Crown Without Guessing',
    metaTitle: 'Crowns Puzzle Strategy: Solve Without Guessing',
    description: 'A step-by-step Crowns solve on a real 6×6 board: start with tiny regions, find regions trapped in one row, and use the no-touching rule to finish.',
    summary: 'A full walkthrough of a real 6×6 Crowns board, using four techniques that solve almost every puzzle without a single guess.',
    shot: { src: '/assets/img/guides/crowns.webp', width: 776, height: 1224, alt: 'Screenshot of an Easy Crowns practice board in BrainBuzz, with two crowns placed by hints', caption: 'An Easy practice board in the game, after two hints. A region of one square, like the blue one here, always holds a crown.' },
    body: `
<p>Crowns looks like a puzzle about crowns, but it’s really a puzzle about <em>where crowns can’t go</em>. Every board has exactly one solution, and you can always reach it by ruling squares out. This guide walks through a real 6×6 board from the game, one deduction at a time, and then sums up the techniques so you can use them on the bigger 7×7 and 8×8 boards.</p>

<h2>The rules in one line</h2>
<p>Place one crown in every row, every column and every colour region, and no two crowns may touch, not even diagonally. In the game, one click marks a square ✕ (no crown), a second click places a crown and a third clears it. Marking ✕ is not optional decoration: it’s how you keep track of the logic.</p>

<h2>The board</h2>
<p>Here is an Easy practice board from the game. Each square shows the first letter of its region’s colour, so you can follow along even if the colours are hard to tell apart.</p>
${crownsGrid(6, [2, 0, 0, 0, 1, 1, 2, 2, 2, 1, 1, 1, 2, 2, 1, 1, 1, 4, 2, 2, 1, 3, 1, 4, 2, 2, 3, 3, 4, 4, 2, 2, 5, 3, 4, 4], new Set(), 'A real 6×6 Crowns board with six regions: Blue (B), Green (G), Orange (O), Pink (P), Yellow (Y) and Red (R).')}
<h2>Step 1: a region of one square</h2>
<p>The Red region is a single square: row 6, column 3. Its crown has nowhere else to go, so place it. Now mark ✕ on the rest of row 6, the rest of column 3, and the three squares above it in row 5 (columns 2, 3 and 4), which touch it.</p>
${tip('Always scan for the smallest regions first. A region of one square is a free crown; a region of two or three squares usually gives you a ✕ or two straight away.')}

<h2>Step 2: a region trapped in one row</h2>
<p>The Blue region is three squares, all in row 1 (columns 2, 3 and 4). Whatever happens, Blue’s crown is in row 1, and row 1 only gets one crown, so every other square in row 1 is ✕: columns 1, 5 and 6. Column 3 is already ✕ from step 1, so Blue’s crown is at column 2 or column 4. We don’t know which yet, and that’s fine.</p>

<h2>Step 3: what’s left of the Pink region</h2>
<p>Pink has four squares: row 4 column 4, row 5 columns 3 and 4, and row 6 column 4. Row 6 is full of ✕ now, and the two Pink squares in row 5 touch the Red crown. Only row 4, column 4 is left, so that’s Pink’s crown. Mark ✕ on the rest of row 4 and column 4, and on the squares around it.</p>

<h2>Step 4: Blue settles itself</h2>
<p>Column 4 is now taken by Pink, so Blue’s crown can’t be at column 4. It goes at row 1, column 2. Mark ✕ on column 2 and on the squares just below it in row 2.</p>

<h2>Step 5: count what’s left</h2>
<p>Three crowns are placed. Rows 2, 3 and 5 still need crowns, and so do columns 1, 5 and 6. Now look at the three regions still waiting:</p>
<ul>
<li><strong>Orange</strong> is the big region down the left side. Columns 2 and 3 are full, so its crown must be in column 1, in row 3 or row 5.</li>
<li><strong>Green</strong> is the winding region in the middle. Rows 1 and 4 are full, columns 3 and 4 are full, and row 3 column 5 touches the Pink crown. That leaves only row 2, column 5 or 6.</li>
<li><strong>Yellow</strong> is in the bottom-right corner. Its free squares are row 3 column 6 and row 5 column 6: both in column 6.</li>
</ul>
<p>Yellow needs column 6, so Green can’t use it. Green goes at row 2, column 5. That crown touches row 3, column 6 diagonally, so Yellow goes at row 5, column 6, and Orange takes the last free row: row 3, column 1.</p>
${crownsGrid(6, [2, 0, 0, 0, 1, 1, 2, 2, 2, 1, 1, 1, 2, 2, 1, 1, 1, 4, 2, 2, 1, 3, 1, 4, 2, 2, 3, 3, 4, 4, 2, 2, 5, 3, 4, 4], new Set([1, 10, 12, 21, 29, 32]), 'The solution: one crown (♛) in every row, column and region, and none touching.')}
<p>Six crowns, and no guess anywhere. That’s typical: when you feel stuck, it almost always means there’s a ✕ you haven’t marked yet.</p>

<h2>The four techniques, in order</h2>
<ol>
<li><strong>Tiny regions.</strong> One square is a crown. Two squares side by side means the squares touching both of them are ✕.</li>
<li><strong>Trapped regions.</strong> If a region sits entirely inside one row (or column), that row belongs to it: ✕ everything else in the row. The same works in bigger groups: if two regions together fit inside two rows, those two rows belong to them and nothing else may use them.</li>
<li><strong>The touching rule.</strong> Every crown rules out up to eight squares around it. When a region’s last options all touch one square, that square is ✕.</li>
<li><strong>Counting.</strong> Late in the puzzle, list the rows and columns still free and the regions still waiting, like step 5. Whichever region has only one way to fit decides the others.</li>
</ol>

<h2>Bigger boards</h2>
<p>Practice puzzles are 6×6 on Easy, 7×7 on Medium and 8×8 on Hard, and today’s daily puzzle is 7×7. The same four ideas solve them; there are just more regions to count. On 8×8 boards, technique 2 in its “two regions in two rows” form becomes the key move, so it’s worth checking each pair of neighbouring rows and columns for it.</p>
${tip('Stuck with a hint button in reach? In Crowns a hint first removes a crown you’ve put in the wrong place, otherwise it places one correct crown. Hints are free, but each one takes 40 points off the puzzle’s score, so try one more pass of technique 2 first.')}

<h2>Scoring</h2>
<p>A solved Crowns board scores 200 points plus 60 per crown, so 560 for 6×6 and 680 for 8×8. Each mistake takes off 15 and each hint 40, and a solve never scores less than 50. The clock doesn’t affect points, only your best time, so it’s always worth taking a moment to mark ✕ properly.</p>`,
  },
  {
    slug: 'sun-and-moon-puzzle-strategy',
    game: 'SUN_MOON',
    published: '2026-12-24',
    title: 'Sun & Moon Strategy: Pairs, Gaps and Counting',
    metaTitle: 'Sun & Moon Puzzle Strategy: How to Solve It',
    description: 'How to solve Sun & Moon binary puzzles: the pair rule, the gap rule, counting to three and using = and × links, shown on a real 6×6 board.',
    summary: 'Three rules solve most of a Sun & Moon grid. We show each one on a real board from the game, then explain the = and × links.',
    shot: { src: '/assets/img/guides/sun-and-moon.webp', width: 776, height: 1224, alt: 'Screenshot of an Easy Sun and Moon practice board in BrainBuzz, partly filled', caption: 'An Easy practice board in the game, partly filled. Squares that break a rule turn red straight away.' },
    body: `
<p>Sun &amp; Moon is a binary puzzle: every square is either a sun or a moon. Each row and each column has exactly three of each, and no more than two of the same symbol may sit side by side in a line. Some neighbouring squares are joined by <strong>=</strong> (same symbol) or <strong>×</strong> (different symbols). Every puzzle has exactly one solution.</p>
<p>Almost every step you’ll ever make comes from three simple rules. Here they are, worked on a real Easy board from the game.</p>
${sunMoonGrid(['....M.', '....MM', '.SM.SM', '....M.', 'M...S.', '.M...S'], 'A real Easy board: ☀ is a sun, ☾ a moon. Rows and columns are counted from the top left.')}

<h2>Rule 1: two in a row means the ends are the other symbol</h2>
<p>Look at row 2: columns 5 and 6 are both moons. A third moon next to them would make three in a row, so column 4 must be a sun. Whenever you see a pair, check both ends.</p>
<p>Column 6 has a pair too: rows 2 and 3 are both moons. So row 1 and row 4 of column 6 are suns.</p>

<h2>Rule 2: count to three</h2>
<p>Each line holds exactly three suns and three moons. Column 5 already has moons in rows 1, 2 and 4: that’s three, so its last empty square (row 6) is a sun. And column 6 now has suns in rows 1, 4 and 6, so its last square, row 5, is a moon.</p>
${tip('Counting is easy to forget because it needs no pattern. Every time you place a symbol, glance along its row and column: if either now has three of that symbol, fill the rest with the other.')}

<h2>Rule 3: a gap between two of the same</h2>
<p>If a line reads sun, empty, sun, the middle square must be a moon, or there would be three suns in a row. This “sandwich” is easy to miss because the pair isn’t touching. Look for it after every few moves.</p>

<h2>Putting it together</h2>
<p>Keep cycling through the three rules and the board fills in. Here’s where this one ends up:</p>
${sunMoonGrid(['SMSMMS', 'SSMSMM', 'MSMSSM', 'SMSMMS', 'MSMSSM', 'MMSMSS'], 'The solution: three suns and three moons in every row and column, never three alike in a line.')}
<p>When the three rules stop giving you anything, try the <strong>balance check</strong>: if a line has two suns placed and three empty squares, ask whether a sun in any of those squares would force three moons together. If it would, that square is a moon.</p>

<h2>Using = and × links</h2>
<p>Medium and Hard boards start with fewer symbols but add links between neighbours. Here is the top of a real Medium board:</p>
${sunMoonGrid(['SS.S..', '..M.SM'], 'Rows 1 and 2 of a Medium board. In the game, the first two squares of row 2 are joined by =.')}
<p>Row 1 first: two suns, a gap, then a sun. The gap must be a moon (rule 1, because of the pair), and that gives the row three suns already, so the last two squares are both moons: sun, sun, moon, sun, moon, moon.</p>
<p>Row 2 is where the link matters. The first two squares are joined by =, so they’re the same symbol. If they were both moons, then with the moon in column 3 there would be three moons in a row. So they’re both suns. Now row 2 has suns in columns 1, 2 and 5, which is three, so column 4 is a moon: sun, sun, moon, moon, sun, moon.</p>
<p>A <strong>×</strong> link works the other way: the two squares are different, so as soon as you know one, you know the other. Two squares joined by × also always give a line one sun and one moon, which helps with counting.</p>

<h2>Mistakes and scoring</h2>
<p>Squares that break a rule turn red straight away, so you never carry a mistake far. A solved board scores 300 points on Easy, 450 on Medium and 600 on Hard (today’s puzzle counts as Medium), minus 15 per mistake and 40 per hint. A hint fixes a wrong square if there is one, otherwise it fills in one empty square correctly.</p>`,
  },
  {
    slug: 'number-trail-path-puzzle-strategy',
    game: 'NUMBER_TRAIL',
    published: '2026-12-28',
    title: 'Number Trail Strategy: Corners, Dead Ends and a Chessboard Trick',
    metaTitle: 'Number Trail Strategy: Path Puzzle Tips',
    description: 'How to solve Number Trail path puzzles: forced corners, avoiding dead ends, and a chessboard colouring check, shown on a real 5×5 board.',
    summary: 'Corners force the path along the edges, dead ends tell you where it can’t go, and colouring the board like a chessboard catches impossible routes early.',
    shot: { src: '/assets/img/guides/number-trail.webp', width: 776, height: 1224, alt: 'Screenshot of an Easy Number Trail practice board in BrainBuzz with the start of a path drawn', caption: 'An Easy 5×5 practice board in the game, with the first squares of the path drawn from 1.' },
    body: `
<p>In Number Trail you draw one path that starts on 1, passes through every square exactly once, moves only up, down, left or right, and reaches the numbers in order, finishing on the highest. Any path that follows those rules is accepted, but on most boards the rules leave very little choice. This guide shows how to find the forced parts quickly.</p>
${trailGrid(5, new Map([[6, 1], [15, 2], [10, 3], [8, 4], [13, 5], [14, 6], [17, 7], [22, 8]]), 'A real 5×5 Easy board from the game, with the numbers 1 to 8.')}

<h2>Corners are forced</h2>
<p>A corner square has only two neighbours. Unless the path starts or ends there, it must arrive from one neighbour and leave by the other. On this board no number sits in a corner, so all four corners are forced:</p>
<ul>
<li>Top left: the path runs along the top edge and down the left edge through the corner.</li>
<li>Top right, bottom left and bottom right: the same, through each corner.</li>
</ul>
<p>That’s eight path segments drawn before you’ve thought about the numbers at all. In the game, draw them in your head first, then start from 1.</p>

<h2>Squares with two free neighbours</h2>
<p>The corner rule is really a special case of a stronger one: <strong>any square that isn’t an end of the path and has only two neighbours still free must use both</strong>. As the path grows, edge squares beside it often drop to two free neighbours, and they become forced too.</p>
<p>The opposite case matters as much: if a square is left with only <em>one</em> free neighbour, it would have to be the end of the path. If it isn’t the last number, you’ve made a dead end, so back up.</p>
${tip('Drag back along your path to undo. Undoing a few squares early is much cheaper than discovering a stranded square at the end.')}

<h2>The chessboard trick</h2>
<p>Colour the board like a chessboard. Every move changes colour, so the path alternates: dark, light, dark, light…</p>
<ul>
<li>On a <strong>5×5</strong> board there are 13 squares of one colour and 12 of the other, and a path through all 25 must start and end on the colour with 13. Here, 1 and 8 are both on that colour, as they must be.</li>
<li>On a <strong>6×6</strong> board (today’s daily size) the colours are 18 and 18, so the path starts and ends on <em>different</em> colours.</li>
<li>The colour also tells you whether a number is an odd or even number of steps from 1. If 1 is on dark and a numbered square is on light, the path reaches it after an odd number of moves. Two numbers on the same colour can never be next to each other on the path.</li>
</ul>
<p>It sounds abstract, but it’s a fast sanity check: if your planned route between two numbers needs the wrong number of moves, it can’t work.</p>

<h2>One solution, drawn out</h2>
<p>Here is a path that solves this board, with each square showing its place on the path. Notice how the four corners sit in the middle of straight runs along the edges, exactly as the corner rule said.</p>
${trailGrid(5, new Map([[6, 1], [15, 2], [10, 3], [8, 4], [13, 5], [14, 6], [17, 7], [22, 8]]), 'A solution: the number in each square is its step on the path (bold squares are the clue numbers).', [6, 11, 16, 21, 20, 15, 10, 5, 0, 1, 2, 3, 4, 9, 8, 7, 12, 13, 14, 19, 24, 23, 18, 17, 22])}
<p>From 1 the path heads down the second column, sweeps round the bottom-left corner to reach 2, steps straight up to 3, then climbs to the top-left corner and runs the whole top row before coming back for 4, 5 and 6. The bottom-right corner leads it back to 7 and finally 8.</p>

<h2>Plan between numbers, not square by square</h2>
<p>Before you draw, look at each number and the next one. Ask which squares must be visited <em>between</em> them, because once the path has passed a region it can rarely come back. On this board, the top row has no numbers, but it has to be visited somewhere; the only sensible time is between 3 and 4, which is why the path climbs up there.</p>

<h2>Scoring and hints</h2>
<p>A solved board scores 150 points plus 10 per square, so 400 for 5×5, 510 for 6×6 and 640 for 7×7, minus 40 per hint (Number Trail has no mistakes to count, because the game won’t let you draw an illegal move). A hint keeps the part of your path that matches the solution and draws the next three squares.</p>`,
  },
  {
    slug: 'sudoku-6x6-strategy',
    game: 'SUDOKU_SIX',
    published: '2026-12-31',
    title: 'Sudoku 6×6 Strategy: Fast Techniques for the Mini Grid',
    metaTitle: 'Sudoku 6×6 Strategy: How to Solve Mini Sudoku',
    description: 'How 6×6 Sudoku differs from 9×9, and the three techniques that solve it fast: last-two-in-a-line, box scanning and row bands. With a real puzzle.',
    summary: 'A 6×6 Sudoku has 2×3 boxes, which changes how you scan it. Three techniques, worked on a real puzzle from the game.',
    shot: { src: '/assets/img/guides/sudoku-6x6.webp', width: 776, height: 1360, alt: 'Screenshot of an Easy Sudoku 6×6 practice puzzle in BrainBuzz with the number pad', caption: 'An Easy practice puzzle in the game. The number pad shows how many of each number are still to place.' },
    body: `
<p>Sudoku 6×6 uses the numbers 1 to 6. Every row, every column and every 2×3 box must contain each of them exactly once. It’s a smaller grid than classic Sudoku, but its boxes are rectangles, not squares, and that changes how you should scan it. If you’re new to Sudoku in general, our <a href="/guides/sudoku-for-beginners/">beginner’s guide to 9×9 Sudoku</a> explains the basics; this guide covers what’s different in 6×6.</p>

<h2>The shape of the grid</h2>
<p>The six boxes are two rows tall and three columns wide. That means:</p>
<ul>
<li>Every <strong>row</strong> passes through two boxes.</li>
<li>Every <strong>column</strong> passes through three boxes.</li>
<li>The grid splits into three horizontal <em>bands</em> of two rows each. Within a band, the two boxes share both their rows.</li>
</ul>
<p>Here is a real Easy puzzle from the game, with 18 clues:</p>
${sudokuSixGrid('005000040506406203302054023401000305', {}, 'A real Easy 6×6 puzzle. Thick lines mark the 2×3 boxes.')}

<h2>Technique 1: the last two in a line</h2>
<p>Look for a row or column with only two empty squares. Row 3 reads 4, _, 6, 2, _, 3, so it needs a 1 and a 5. Column 5 already has a 5 (in row 4), so the 5 can’t go in row 3, column 5. That square is 1, and the other gap in row 3 is 5.</p>
<p>Row 5 works the same way: it reads _, 2, 3, 4, _, 1 and needs 5 and 6. Column 5 has a 5 in row 4, so row 5, column 5 is 6 and row 5, column 1 is 5.</p>
${sudokuSixGrid('005000040506456213302054523461000305', { r3c2: 5, r3c5: 1, r5c1: 5, r5c5: 6 }, 'After technique 1: four numbers placed (highlighted).')}

<h2>Technique 2: scan a box for one number</h2>
<p>Pick a box and a number it’s missing, and check which squares can still take it. The bottom-left box (rows 5 and 6, columns 1 to 3) now holds 5, 2 and 3 and needs 1, 4 and 6. Where can the 4 go? Column 1 already has a 4 (row 3) and column 2 has one (row 2). Only row 6, column 3 is left, so that’s the 4.</p>
${tip('In 6×6, scanning a box is quick because each box only has six squares. Work through the numbers 1 to 6 for one box at a time, rather than one number across the whole grid.')}

<h2>Technique 3: use the bands</h2>
<p>Because the two boxes in a band share their rows, a number placed in one box tells you a lot about the other. If the left box of a band has its 3 in the top row, the right box’s 3 must be in the bottom row. With only three squares per box row, that often leaves just one place. Check this every time you place a number near the start of a band.</p>

<h2>Keep going</h2>
<p>From here, the same three techniques finish the puzzle. Try it in your head, then compare:</p>
${sudokuSixGrid('635142241536456213312654523461164325', {}, 'The solution.')}

<h2>Difficulty, scoring and hints</h2>
<p>Practice puzzles start with about 18 clues on Easy, 13 on Medium and as few as 9 on Hard; every one has exactly one solution. A solve scores 100 points plus 15 for every square that started empty, minus 15 per mistake and 40 per hint. Wrong numbers turn red straight away, and the number buttons show how many of each number are still to place, which is a quick way to spot a number that only has one or two left.</p>`,
  },
  {
    slug: 'odd-one-out-visual-puzzle-tips',
    game: 'ODD_ONE_OUT',
    published: '2027-01-04',
    title: 'Odd One Out: How to Spot the Difference Faster',
    metaTitle: 'Odd One Out Tips: Spot the Difference Faster',
    description: 'Every kind of Odd One Out grid explained, from shapes and sizes to mirrored letters, turned arrows and number rules, with a scanning method for each.',
    shot: { src: '/assets/img/guides/odd-one-out.webp', width: 776, height: 1339, alt: 'Screenshot of a level 1 Odd One Out grid in BrainBuzz: eight squares and one star', caption: 'The first grid of a level 1 round in the game: a shape grid, where the soft stare finds the star at once.' },
    summary: 'Odd One Out uses seven kinds of grid. Knowing which one you’re looking at, and how to scan it, saves seconds on every answer.',
    body: `
<p>Odd One Out shows a grid where every item matches except one, and you have to tap the odd one before the timer runs out. It feels like a pure reflex game, but it isn’t: there are only seven kinds of grid, and each one has a best way to look at it. Recognise the kind in the first half-second and you’ll find the odd one far faster.</p>

<h2>The seven kinds of grid</h2>
${table(['Kind', 'What’s different', 'How to scan'], [
    ['Shape', 'One shape is a different shape, e.g. a pentagon among hexagons', 'Unfocus slightly and look at outlines, not details'],
    ['Size', 'One shape is bigger or smaller', 'Look at the gaps between items: the odd one changes the spacing'],
    ['Arrow direction', 'One arrow points another way', 'Follow the tips, not the shafts'],
    ['Mirrored letter', 'One letter is flipped, like a backwards R', 'Fix on one feature, such as the side the bowl of the R is on'],
    ['Swapped digits', 'One number has its digits swapped, e.g. 47 among 74s', 'Read the first digit only'],
    ['Odd or even', 'All numbers are even except one (or all odd except one)', 'Read last digits only'],
    ['Multiples', 'All are in one times table except one', 'Find the times table from two numbers, then test the rest'],
  ], 'The seven kinds of Odd One Out grid')}

<h2>How the levels change things</h2>
<p>A round is 12 grids. The first six use the gentler kinds and the second six lean on the harder ones. As the levels climb:</p>
<ul>
<li><strong>The grids grow.</strong> 9 items up to level 20, 12 up to level 50, 16 up to level 80 and 20 after that. Number grids always stay at 9 so you can read them.</li>
<li><strong>The clock shrinks.</strong> 16 seconds per grid at level 1, down to 8 at level 100.</li>
<li><strong>The differences get subtler.</strong> On levels 1 to 33 a turned arrow points the opposite way. From level 34 it’s turned a quarter, and in the hardest tier often just 45°. From level 85, it’s always only 45°. Mirrored letters and multiples appear from level 34.</li>
</ul>

<h2>Scanning big grids</h2>
<p>On 16- and 20-item grids, checking items one by one is too slow. Two methods work better:</p>
<ol>
<li><strong>The soft stare.</strong> Look at the centre of the grid and let your eyes relax. A different shape or size often “pops out” on its own within a second, because a break in a pattern is often easier to notice than to search for.</li>
<li><strong>Row sweeps.</strong> If nothing pops out, sweep each row left to right in one smooth movement, comparing each item only to its neighbour. Mirrored letters and 45° arrows are easier to see side by side than against a memory of the “normal” one.</li>
</ol>
${tip('For arrows, decide where the tip of the first arrow points, then only look at tips. The shaft of a 45° arrow looks almost the same as a straight one, but the tip is clearly in a different place.')}

<h2>Number grids</h2>
<p>Number grids reward a fixed order of checks, because you don’t know at first which rule is in play:</p>
<ol>
<li><strong>Are they all the same number?</strong> Then it’s swapped digits: look for the one that starts differently.</li>
<li><strong>Odd or even?</strong> Read only the last digits. If all but one end in 0, 2, 4, 6 or 8, the exception is your answer.</li>
<li><strong>A times table.</strong> If parity doesn’t give it away, take two numbers and find a common factor: 3, 4, 5, 6, 7 or 9. The game picks the odd number so that evenness alone doesn’t betray it, so you do need to test the table. Fives are easy (last digit 0 or 5), threes and nines by adding the digits, fours by halving twice.</li>
</ol>
<p>For example, in 14, 21, 35, 49, 16, 28, 42, 56, 63, the first two share 7, and only 16 isn’t in the seven times table.</p>

<h2>Speed, combos and hints</h2>
<p>A correct answer scores 100 points at level 1, rising to 200 at level 100, with up to 50% more the faster you answer and +10 for every answer in a row (up to +100). A wrong tap breaks the combo, so on a grid you can’t read, it’s usually better to take a moment than to guess. You have 3 hints per round; each one rules out about half of the remaining wrong items, which on a 20-item grid is a big help. Save them for the late, harder grids.</p>`,
  },
  {
    slug: 'clue-link-strategy',
    game: 'CLUE_LINK',
    published: '2027-01-07',
    title: 'Clue Link Strategy: When to Guess, When to Wait',
    metaTitle: 'Clue Link Strategy: When to Guess or Use a Hint',
    description: 'Clue Link scoring worked out: when a guess is worth the risk, why a hint can beat both guessing and the next clue, and how to read early clues.',
    summary: 'We worked through Clue Link’s scoring: if you’re less than about 65% sure between two categories, a hint is worth more than a guess.',
    body: `
<p>Clue Link gives you up to five clues that all belong to one hidden category, such as “Things with keys” or “Words before <em>ball</em>”, and four categories to choose from. You start with one clue. Every wrong guess rules that category out and shows another clue. The fewer clues you need, the more you score. This guide looks at how the clues are built and, using the game’s real scoring, when it pays to guess.</p>

<h2>How the clues are ordered</h2>
<p>Each puzzle has five clues, from the vaguest to the most telling. The first clue is usually chosen because it fits more than one of the four categories, so it’s meant to be ambiguous. The decoy categories are picked to overlap with the early clues: a puzzle about things with a face might offer “Things with hands” as a decoy, so that a first clue like <em>Clock</em> fits both.</p>
<p>So when the first clue fits two categories, that’s by design, not bad luck. The useful question is: <strong>which category could explain a strange clue?</strong> If a clue fits one category in an obvious way and another in a sideways way (a cliff has a <em>face</em>), the sideways reading is often the real link.</p>

<h2>The scoring, in numbers</h2>
${table(['Solved with', 'Points before deductions'], [
    ['1 clue', '500'], ['2 clues', '400'], ['3 clues', '300'], ['4 clues', '200'], ['5 clues', '100'],
  ], 'Clue Link points by clues used')}
<p>On top of that, each wrong guess takes off 15 points and each hint 40, and a solve never scores less than 50. Your three options when you’re unsure each cost something:</p>
<ul>
<li><strong>Guess wrong:</strong> −100 (one more clue showing) and −15 (a mistake), so −115. But the category is ruled out.</li>
<li><strong>Next clue:</strong> −100. You get information, but no category is ruled out.</li>
<li><strong>Hint:</strong> −40. A wrong category is ruled out, but no new clue appears.</li>
</ul>

<h2>When to guess: the 65% rule</h2>
<p>Suppose only two categories are left on the board and you’re torn between them. A hint will remove the wrong one for a certain −40. A guess is either free (if you’re right) or costs −115 (if you’re wrong, and then the remaining category is the answer).</p>
<p>If you’re right with probability <em>p</em>, guessing costs 115 × (1 − <em>p</em>) on average. That equals the hint’s 40 when 1 − <em>p</em> = 40 ÷ 115, so <em>p</em> ≈ 0.65. In plain words:</p>
<p class="gx-tip"><strong>With two categories left: if you’re more than about two-thirds sure, guess. If it’s closer to a coin flip, a hint is worth more.</strong></p>
<p>This holds for clues 1 to 4, because each extra clue lowers the score by the same 100 points either way. Once all five clues are showing, a wrong guess costs only its 15 points, so just guess. And notice that “Next clue” at −100 is almost never the best choice when two categories remain: a hint settles it for less.</p>
<p>With three or four categories still on the board it’s different, because a hint removes a <em>random</em> wrong category, which may be one you’d already dismissed. There, an extra clue or a confident guess is often better value.</p>

<h2>A worked example</h2>
<p>An example (not one of the game’s puzzles): the first clue is <strong>Cliff</strong>, and the categories are “Things at the seaside”, “Things with a face”, “Things with hands” and “Round things”.</p>
<ol>
<li>Cliff fits the seaside obviously and “a face” sideways. “Things with hands” and “Round things” don’t fit, so it’s really a two-way choice.</li>
<li>Are you more than two-thirds sure? The puzzle design says early clues are ambiguous on purpose, and the sideways reading is often the link, so it’s close. A hint here would cost 40 but only has a one-in-three chance of removing the seaside, because it picks randomly among the three wrong categories.</li>
<li>Say you guess seaside. It’s wrong, and the next clue is <strong>Dice</strong>. Dice aren’t at the seaside and don’t have hands, but like a cliff they have faces. Solved with two clues: 400 − 15 = 385 points.</li>
</ol>
${tip('Think about words as well as things. Several categories are about what comes before or after a word, such as words that come before <em>house</em> (greenhouse, lighthouse, treehouse). If a clue seems to have nothing in common with the others as an object, try it as a word.')}

<h2>Practice</h2>
<p>Today’s puzzle is the same for everyone and the same as in the BrainBuzz app; after that, “Another puzzle” gives you practice puzzles from the same collection. Practice is a good place to test the 65% rule on yourself: note how sure you felt before each guess, and see how often you were right.</p>`,
  },
  {
    slug: 'word-ladder-strategy',
    game: 'WORD_LADDER',
    published: '2027-01-11',
    title: 'Word Ladder Strategy: Climb Faster With the Clues',
    metaTitle: 'Word Ladder Tips: Solve Each Rung Faster',
    description: 'How to solve Word Ladder puzzles: which letter usually changes, how to use solved neighbours, and when to use a hint. Based on all 30 BrainBuzz ladders.',
    summary: 'We looked at every rung of the 30 BrainBuzz ladders: the first letter changes most often, and only one change in five swaps a vowel for a vowel.',
    body: `
<p>A word ladder climbs from one four-letter word to another, changing exactly one letter per rung. In BrainBuzz’s Word Ladder the top word is given and every rung below has a clue, so you’re solving clues with a strong extra hint: the answer is one letter away from its neighbours. This guide covers how to use that, with some facts from the game’s own ladders.</p>

<h2>What the ladders look like</h2>
<p>There are 30 ladders in the game. 25 of them have five words (four rungs to find) and five have six words (five rungs). Across all of them there are 125 rungs, and we looked at which letter changes on each:</p>
${table(['Letter that changes', 'Rungs', 'Share'], [
    ['1st letter', '46', '37%'], ['2nd letter', '26', '21%'], ['3rd letter', '25', '20%'], ['4th letter', '28', '22%'],
  ], 'Which letter changes on each Word Ladder rung')}
<p>And by kind of change:</p>
${table(['Kind of change', 'Rungs', 'Share'], [
    ['Consonant to consonant', '77', '62%'], ['Vowel to vowel', '26', '21%'], ['Vowel to consonant, or the other way', '22', '18%'],
  ], 'Kinds of letter change in Word Ladder')}
<p>So the most common change by far is the <strong>first letter</strong>, and most changes swap one consonant for another: think RUST to DUST, or PORT to SORT. Changes that turn a vowel into a consonant (or back) are the rarest.</p>

<h2>A method for each rung</h2>
<ol>
<li><strong>Read the clue, then hold the word above in mind.</strong> Don’t think of every word that fits the clue: think of words that fit the clue <em>and</em> share three letters with the rung above.</li>
<li><strong>Try the first letter first.</strong> Keep the last three letters and run through the alphabet in your head: _UST gives BUST, DUST, GUST, JUST, MUST, RUST. Often the clue picks one out immediately.</li>
<li><strong>Then the vowel.</strong> If no first letter works, keep the consonants and change the vowel: HALL, HELL, HILL, HULL.</li>
<li><strong>Then the end.</strong> Last, try the final letter: SEAT, SEAL, SEAM.</li>
</ol>
${tip('You don’t have to solve the rungs in order. Click any rung and type. A solved rung below an unsolved one gives you three of its letters from the other side, which often makes it obvious.')}

<h2>A worked example</h2>
<p>An example ladder (not one of the game’s puzzles), starting from PEAR:</p>
<ol>
<li>“The top of a mountain”. Try the first letter of _EAR? No mountain word. Try the end: PEA_ gives PEAK. One letter changed (R to K).</li>
<li>“What a bird does with its beak”. _EAK gives BEAK, LEAK, WEAK, none of them right. The vowel: P_CK gives PICK, PACK, PECK. A bird pecks: PECK.</li>
<li>“It joins your head to your body”. First letter: _ECK gives DECK, NECK. NECK.</li>
<li>“A small cut”. First letter of _ECK doesn’t fit; vowel: N_CK gives NICK. Done.</li>
</ol>

<h2>When a word fits but isn’t accepted</h2>
<p>Sometimes the word you type fits the clue but is rejected. Check that it changes only one letter from the solved rung next to it: the game tells you when your word is more than one letter away from a neighbour. If it is one letter away and still wrong, there’s another word that fits better; the clue usually has a detail you’ve skipped.</p>

<h2>Scoring and hints</h2>
<p>A ladder scores 150 points plus 60 per rung, so 390 for four rungs and 450 for five. Each wrong word takes off 15 and each hint 40, and a solve never scores less than 50. A hint keeps the right letters you’ve typed at the start of the rung and adds the next one, so it’s most useful after you’ve tried a first letter: if your first letter was right, the hint gives you the second.</p>`,
  },
];

/** Guides that are live on [date] (YYYY-MM-DD), newest first. */
export function publishedGuides(date) {
  return GUIDES.filter((g) => g.published <= date).sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));
}

/** "16 November 2026" from "2026-11-16". */
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[m - 1]} ${y}`;
}

/** Rough reading time in minutes, at 220 words a minute. */
export function readingMinutes(html) {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 220));
}
