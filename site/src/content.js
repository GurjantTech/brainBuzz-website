/**
 * Per-game page copy. Every number here follows the game rules in assets/js/engine
 * (ported from the Android app), so keep them in sync if the rules change.
 */
import { tiles } from './guides.js';

export const GAME_COPY = {
  DAILY: {
    metaTitle: 'Daily Challenge: A Free Daily Five-Letter Word Puzzle',
    description: 'Play today’s BrainBuzz Daily Challenge free in your browser: crack the hidden five-letter word in six guesses, with two free hints. A new word every midnight.',
    intro: [
      'The Daily Challenge is one puzzle a day: today’s hidden five-letter word from Word Detective. You have six guesses, and every guess must be a real word. After each one, the letters show how close you are: teal with a check means the right letter in the right place, amber with a dot means the letter is in the word but somewhere else, and grey means it isn’t in the word at all.',
      'Everyone gets the same word on the same date, including players in the BrainBuzz Android app, so it’s a fair way to compare results with friends. A new word arrives at midnight, your local time.',
      'Solve it to build your daily streak. When you finish, the results screen shows your games played, win rate, current and best streak, and how many guesses each win took. The home page and the Play page show today’s result and a countdown to the next word.',
    ],
    scoring: 'The daily word tracks games played, your win rate, your current and best streak, and how many guesses each win took. Each day counts once: replaying or reloading it never adds to your stats.',
    hint: 'You have 2 free hints a day. Each one reveals a letter of the word in its right place, starting with the leftmost letter you haven’t found yet.',
    tips: [
      'Start with a word that uses common letters, such as E, A, R, T and S.',
      'Save your hints for when you’re stuck: a hinted letter shows faintly in the row you’re typing.',
      'You can play the Daily Challenge once a day in each browser. Your result stays until the next word arrives.',
    ],
  },
  MATRIX: {
    metaTitle: 'Memory Matrix: Free Visual Memory Game Online',
    description: 'Play Memory Matrix free: watch the tiles light up, then tap them back. Patterns grow every round. 3 lives, 10 rounds, 100 levels. No sign-up.',
    intro: [
      'Memory Matrix tests your visual short-term memory. Tiles light up one at a time; when they go dark, tap the same tiles. Clear a round and the next pattern is one tile longer, and the grid grows as the patterns do.',
      'Miss and you lose one of your three lives, but the next pattern gets a tile shorter so you can recover. The game ends after 10 rounds or when your lives run out. Level 1 starts with 2 tiles on a 3×3 grid; higher levels start with longer patterns on bigger grids and flash faster, and from level 41 you must also repeat the tiles in the order they lit up.',
    ],
    scoring: 'A cleared round scores 25 points per tile, multiplied by the level bonus: ×1 at level 1, rising to ×2 at level 100. A missed round scores nothing. Using a hint replays the pattern but halves that round’s points.',
    hint: 'You have 3 hints. Each one plays the pattern again; tiles you’ve already found stay found.',
    tips: [
      'Group the tiles into shapes such as lines, corners or an L instead of remembering single squares.',
      'From level 41, say the order to yourself: “top left, middle, bottom right”.',
      'When you miss, the whole pattern stays on screen for a moment. Use it to see what tripped you up.',
    ],
  },
  MEMORY: {
    metaTitle: 'Memory Match: Free Card Pairs Memory Game',
    description: 'Play Memory Match free in your browser. Memorise the cards during the preview, then flip two at a time to find every pair in as few moves as you can.',
    intro: [
      'Memory Match is the classic pairs game. Every card is shown face up for a short preview (2.6 seconds at level 1, down to 0.8 seconds at level 100), then they all flip over.',
      'Turn over two cards at a time; matching cards stay face up. Find every pair as quickly as you can, in as few moves as possible: 3 pairs at level 1, growing to 12 pairs at level 100.',
    ],
    scoring: 'You start with 120 points per pair, multiplied by the level bonus (×1 at level 1, rising to ×2 at level 100). Every move beyond one per pair costs 15 points, every second costs 3 and every hint 50, but you always keep at least 20 points per pair. A move is two cards turned over.',
    hint: 'You have 2 hints. Each one shows every card for 1.5 seconds.',
    tips: [
      'During the preview, pick out two or three pairs and lock them in rather than trying to remember everything.',
      'Turn over a card you haven’t seen yet before guessing at one you half remember.',
      'Say the symbols out loud in your head (“sun, rocket, bee”) to remember positions better.',
    ],
  },
  LOGIC_PATH: {
    metaTitle: 'Logic Path: Free Pipe Rotation Puzzle Game',
    description: 'Play Logic Path free: rotate the pipe tiles to link the start arrow to the goal. 3 boards against the clock, 100 levels from 4×4 to 7×7 with decoy T-pieces.',
    intro: [
      'Logic Path is a pipe-rotation puzzle. Tap any tile to turn it a quarter turn clockwise and link the arrow on the left edge to the flag on the right. Pipes connected to the start light up and show a dot, so you can see how far your path reaches.',
      'Solve 3 boards before the clock runs out. Boards are 4×4 up to level 25, 5×5 up to level 60, 6×6 up to level 90 and 7×7 after that, and the clock gets shorter as you climb. Each board has a longer, twistier path than the one before, and from level 16 decoy T-pieces join in to mislead you, more of them the higher you go.',
    ],
    scoring: 'Each board is worth 12 points per tile, multiplied by the level bonus (×1 at level 1, rising to ×2 at level 100), so a level 1 board is worth 192 points. You lose 4 points for each tap beyond the fewest needed, 2 per second and a quarter of the board’s value per hint, but always keep at least a quarter.',
    hint: 'You have 3 hints. Each one turns a tile on the solution path into place and locks it.',
    tips: [
      'Work backwards from the exit as well as forwards from the start; the two routes meet in the middle.',
      'Corners decide where the path turns. Straights just fill the gaps between them.',
      'Tiles away from the path don’t matter, so don’t spend taps tidying them up.',
    ],
  },
  ODD_ONE_OUT: {
    metaTitle: 'Odd One Out: Free Visual Puzzle Game',
    description: 'Play Odd One Out free: spot the shape, arrow, mirrored letter or number that doesn’t belong. 12 timed grids, 100 levels, no sign-up needed.',
    intro: [
      'Odd One Out is a test of quick visual attention. Every grid has exactly one item that doesn’t match: a different shape, size or direction, a mirrored letter, or a number that breaks the rule the others follow, such as all being even or all being multiples of 7.',
      'Find it before the timer runs out: 16 seconds per grid at level 1, down to 8 seconds at level 100. There are 12 grids, with 9 items on the first levels growing to 20 on the highest, and the second half of the round gets trickier.',
    ],
    scoring: 'A correct answer scores 100 points at level 1, rising to 200 at level 100, up to 50% more the faster you answer, plus +10 for every answer in a row (up to +100).',
    hint: 'You have 3 hints. Each one rules out about half of the remaining wrong items.',
    tips: [
      'Look at the whole grid at once rather than checking items one by one; the odd one often “pops out”.',
      'For arrows, follow the tip, not the shaft. On the highest levels the odd one may only be turned 45°.',
      'For numbers, check even or odd first, then try the times tables: 3, 4, 5, 6, 7 and 9.',
    ],
  },
  WORD_SCRAMBLE: {
    metaTitle: 'Word Scramble: Free Unscramble the Word Game',
    description: 'Play Word Scramble free: unscramble words using the clues, from 4-letter words at level 1 to 8-letter words at level 100. Tap or type to play.',
    intro: [
      'Word Scramble gives you jumbled words to unscramble, shortest first: 5 words on the first levels, 8 from level 25. Tap the letter tiles to spell the word, or just type on your keyboard. Tap a placed letter to send it back.',
      'Levels 1 to 12 use 4-letter words, up to level 33 words have 4–5 letters, up to level 66 they have 6 and after that 7–8. Every word shows a clue until level 80; from there the clue stays hidden until you use a hint. The clock for the whole round gets shorter per word as you climb.',
    ],
    scoring: 'Each word is worth 20 points per letter, multiplied by the level bonus (×1 at level 1, rising to ×2 at level 100), with up to 30% more for solving it quickly. Each hint costs a quarter of the word’s value and each wrong try 10 points, with a minimum of a fifth of the value. Skipped words score nothing.',
    hint: 'You have 6 hints for the round. A hint shows the clue if it’s hidden, otherwise it places the next letter for you (never the last one).',
    tips: [
      'Start with common endings such as -ER, -ET, -LE and -ING, or a likely first letter.',
      'Use Shuffle. Seeing the letters in a new order often makes the word jump out.',
      'Stuck for more than a few seconds? Skip, because the clock is shared by every word in the round.',
    ],
  },
  SEQUENCE: {
    metaTitle: 'Number Sequence Master: Free Number Pattern Puzzles',
    description: 'Play Number Sequence Master free: find the next number in 10 patterns, from simple steps to primes, cubes and Fibonacci. Timed, 100 levels.',
    intro: [
      'Number Sequence Master shows you five numbers that follow a rule. Work out the rule and pick the number that comes next from four choices. There are 10 patterns, with 30 seconds each at level 1, down to 10 seconds at level 100.',
      'Levels 1 to 33 use steady steps and doubling. Levels 34 to 66 add multiplying, growing gaps, square numbers and alternating steps. From level 67 come Fibonacci-style sums, cubes, triangular numbers, primes and mixed operations. After each answer you’ll see the rule.',
    ],
    scoring: 'A correct answer scores 100 points at level 1, rising to 200 at level 100, up to 50% more for the time you have left, plus +10 for every answer in a row (up to +100).',
    hint: 'You have 3 hints. Each one removes two wrong answers and shows the rule.',
    tips: [
      'Write down, or picture, the gaps between neighbours. If the gaps change, look at the gaps between the gaps.',
      'Numbers that grow very fast usually mean multiplying, squaring or cubing.',
      'If the numbers zig-zag, there are probably two rules taking turns.',
    ],
  },
  MATH: {
    metaTitle: 'Quick Math Rush: Free 60-Second Mental Maths Game',
    description: 'Play Quick Math Rush free: solve as many sums as you can in 60 seconds. 100 levels, sums that adapt to you, and combo bonuses for answers in a row.',
    intro: [
      'Quick Math Rush is a 60-second mental arithmetic sprint. Answer as many sums as you can. Level 1 is small additions and subtractions; times tables join at level 8, division at 20, two-step sums at 45 and squares at 60, and the numbers keep growing up to level 100.',
      'The sums follow you. Four correct answers in a row make them 5 levels harder and two misses in a row make them 5 levels easier, but never more than 10 levels away from the level you chose. Pass a level with at least 8 right answers and 60% accuracy.',
    ],
    scoring: 'Each correct answer scores at the level it was asked: 100 points at level 1, rising to 200 at level 100. Answer within about 6 seconds for up to 50% more, and build a combo for +10 per answer in a row (up to +100).',
    hint: 'You have 3 hints. Each one removes two wrong answers.',
    tips: [
      'Round and adjust: 49 + 36 is 50 + 36 − 1.',
      'Check the last digit first. It often rules out two of the four answers.',
      'Keep moving. The clock doesn’t stop between sums, and a miss only costs your combo.',
    ],
  },
  // Website-only games (not in the Android app).
  MERGE: {
    metaTitle: '2048 Merge Challenge: Free Number Tile Puzzle',
    description: 'Play 2048 Merge Challenge free in your browser: slide the tiles, merge equal numbers and reach 2048. Swipe or use the arrow keys. Your best score is saved.',
    intro: [
      '2048 Merge Challenge is a sliding number puzzle on a 4×4 board. Every move slides all the tiles as far as they can go in one direction, and two tiles with the same number merge into one with double the value: 2 and 2 make 4, 4 and 4 make 8, all the way up to 2048.',
      'After every move a new 2 (or sometimes a 4) appears in an empty cell. Reach the 2048 tile to win, then keep going for a bigger tile and a higher score. The game ends when the board is full and no two neighbouring tiles match.',
    ],
    scoring: 'Every merge adds the value of the new tile to your score: merging two 64s adds 128. Your best score is saved in this browser, and your current board is saved after every move so you can come back to it.',
    hint: 'There are no hints or timer. Take as long as you like over each move. A move that can’t shift any tile does nothing, so it never costs you a tile.',
    tips: [
      'Keep your biggest tile in one corner and build the row next to it in order.',
      'Use two or three directions most of the time, and the fourth only when you have to.',
      'Merge small tiles early so they don’t clog the board around your big ones.',
    ],
  },
  DETECTIVE: {
    metaTitle: 'Word Detective: Free Daily Five-Letter Word Game',
    description: 'Play Word Detective free: crack the hidden five-letter word in six guesses with letter clues. A new daily word, streaks, stats and unlimited practice.',
    intro: [
      'Word Detective hides a five-letter word, and you have six guesses to find it. Every guess must be a real word. After each one, the letters show how close you are: teal with a check means the right letter in the right place, amber with a dot means the letter is in the word but somewhere else, and grey means it isn’t in the word at all.',
      'There’s a new daily word at midnight, your local time, and everyone gets the same word on the same date. Finish it to build your streak, then play as many practice words as you like. Practice games never change your daily stats.',
    ],
    scoring: 'The daily puzzle tracks games played, your win rate, your current and best streak, and how many guesses each win took. Each daily word counts once: replaying or reloading it never adds to your stats.',
    hint: 'The daily word has 2 free hints a day, each revealing a letter in its place; practice words have just the letter clues. Repeated letters are marked only as many times as they appear in the answer, so a grey second E means the word has just one.',
    tips: [
      'Start with a word that uses common letters, such as E, A, R, T and S.',
      'Use your second guess to test new letters rather than repeating the ones you know.',
      'Watch for double letters: words like APPLE or SHEEP repeat a letter.',
    ],
  },
  SUDOKU: {
    metaTitle: 'Sudoku Daily: Free Online Sudoku, 100 Levels',
    description: 'Play Sudoku Daily free: 100 levels from easy to expert, plus a new puzzle every day. Notes, hints, mistake checks and best times.',
    intro: [
      'Sudoku Daily is the classic 9×9 number puzzle. Fill every empty cell so that each row, each column and each 3×3 box contains the numbers 1 to 9 exactly once. Every puzzle has exactly one solution.',
      'There are 100 levels. Level 1 has about 46 clues and every level after it has fewer, down to about 24 at level 100. Up to level 70 every puzzle can be solved step by step without guessing; after that they need more advanced techniques. Solve a level to unlock the next. There’s also a daily puzzle that’s the same for everyone on the same date.',
    ],
    scoring: 'Sudoku Daily times each puzzle and counts your mistakes and hints. You earn three stars for a solve with no mistakes and no hints, two with up to 3 mistakes and 1 hint, and one otherwise. Your stars, best time for each level and the daily puzzles you’ve solved are saved in this browser, and an unfinished puzzle is saved as you play.',
    hint: 'Hints are unlimited. Each one fills in a correct number, in the selected cell if it needs one or otherwise in the cell with the fewest possibilities. Wrong numbers are marked in red straight away.',
    tips: [
      'Look for a number that can only go in one cell of a row, column or box.',
      'Use notes to pencil in candidates when a cell has only two or three options.',
      'When you place a number, notes for it in the same row, column and box are cleared for you.',
    ],
  },
  CROWNS: {
    metaTitle: 'Crowns: Free Daily Logic Puzzle Online',
    description: 'Play Crowns free: place one crown in every row, column and colour region, with no two crowns touching. A new puzzle every day, plus unlimited practice.',
    intro: [
      'Crowns is a logic puzzle on a square board split into colour regions. Place exactly one crown in every row, every column and every colour region, and keep crowns apart: no two crowns may touch, not even diagonally.',
      'Every board has exactly one solution, so you never need to guess. Today’s puzzle is the same for everyone and the same as in the BrainBuzz app, on a 7×7 board. Practice puzzles are 6×6 on Easy, 7×7 on Medium and 8×8 on Hard.',
    ],
    scoring: 'Crowns times each puzzle. Bigger boards score more points; each hint takes a little off. Today’s puzzle counts once a day, and your best times are saved in this browser.',
    hint: 'Hints are free. A hint first removes a crown that’s in the wrong place, otherwise it places one correct crown that can’t be moved.',
    tips: [
      'Start with the smallest colour regions: a region of one or two squares leaves very few places for its crown.',
      'Mark squares with ✕ as soon as you rule them out. Every square around a crown, and the rest of its row, column and region, is a ✕.',
      'If a colour region fits entirely inside one row or column, no other region can use that row or column.',
    ],
  },
  SUN_MOON: {
    metaTitle: 'Sun & Moon: Free Daily Binary Logic Puzzle',
    description: 'Play Sun & Moon free: fill a 6×6 grid so every row and column has three suns and three moons, never three in a row. A new puzzle every day.',
    intro: [
      'Sun & Moon is a 6×6 logic puzzle. Fill every square with a sun or a moon so that each row and each column has three of each, and no more than two of the same symbol sit side by side in a line.',
      'Some neighbouring squares are linked: = means the two squares hold the same symbol, × means they’re different. Every puzzle has exactly one solution. Today’s puzzle is the same for everyone and the same as in the BrainBuzz app.',
    ],
    scoring: 'Sun & Moon times each puzzle; harder puzzles start with fewer symbols on the board and score more. Squares that break a rule turn red straight away. Today’s puzzle counts once a day.',
    hint: 'Hints are free. A hint fixes a square that’s wrong, or otherwise fills in one empty square correctly.',
    tips: [
      'Two of the same side by side? The squares on both ends of the pair must be the other symbol.',
      'A gap between two of the same symbol (sun, empty, sun) must be the other symbol.',
      'Once a line has three suns, all its empty squares are moons, and the other way round.',
    ],
  },
  NUMBER_TRAIL: {
    metaTitle: 'Number Trail: Free Daily Path Puzzle Online',
    description: 'Play Number Trail free: draw one path through every square of the grid, visiting the numbers in order. A new puzzle every day, plus practice.',
    intro: [
      'Number Trail is a path puzzle. Starting on 1, draw one line that passes through every square of the grid exactly once, moving up, down, left or right. The line has to reach the numbered squares in order, 1, 2, 3 and so on, and finish on the highest number.',
      'Drag with your finger or mouse to draw, drag back to undo, or use the arrow keys. Today’s puzzle is 6×6 and the same as in the BrainBuzz app; practice boards are 5×5, 6×6 or 7×7 with fewer numbers on harder boards.',
    ],
    scoring: 'Number Trail times each puzzle; bigger boards score more points. Any path that follows the rules counts. Today’s puzzle counts once a day.',
    hint: 'Hints are free. A hint keeps the part of your path that matches the solution and draws the next three squares.',
    tips: [
      'Corner squares have only two neighbours, so the path must enter and leave them along the edges.',
      'Don’t leave a square that can only be reached from one side: it would have to be the end of the path.',
      'Look at where each number is and plan the route between it and the next one before you draw.',
    ],
  },
  SUDOKU_SIX: {
    metaTitle: 'Sudoku 6×6: Free Daily Mini Sudoku Online',
    description: 'Play Sudoku 6×6 free: fill the grid so every row, column and 2×3 box has 1 to 6. A new puzzle every day, plus Easy, Medium and Hard practice.',
    intro: [
      'Sudoku 6×6 is a quicker take on the classic number puzzle. Fill every empty square so that each row, each column and each 2×3 box contains the numbers 1 to 6 exactly once. Every puzzle has exactly one solution.',
      'Today’s puzzle is the same for everyone and the same as in the BrainBuzz app. Practice puzzles start with about 18 clues on Easy, 13 on Medium and as few as 9 on Hard.',
    ],
    scoring: 'Sudoku 6×6 times each puzzle and counts mistakes; wrong numbers are marked in red straight away. Emptier puzzles score more, and each mistake or hint takes a little off.',
    hint: 'Hints are free. A hint fills in the selected square if it needs a number, otherwise the first square that does.',
    tips: [
      'Each box is two rows by three columns, so a box shares its rows with only one other box.',
      'Look for a number that can only go in one square of a row, column or box.',
      'The number buttons show how many of each number are still to place.',
    ],
  },
  CLUE_LINK: {
    metaTitle: 'Clue Link: Free Daily Category Word Puzzle',
    description: 'Play Clue Link free: five clues share a hidden category. Guess it with as few clues as you can. A new puzzle every day.',
    intro: [
      'Clue Link is a word puzzle about connections. Five clues all belong to one hidden category, such as “Things with keys” or “Words before ball”. You start with just one clue and four categories to choose from.',
      'Every wrong guess rules that category out and reveals another clue, from the vaguest to the most telling. Today’s puzzle is the same for everyone and the same as in the BrainBuzz app.',
    ],
    scoring: 'Solving on the first clue scores 500 points, then 400, 300, 200 and 100 for each extra clue showing. Each wrong guess and hint also takes a little off.',
    hint: 'Hints are free. A hint rules out one wrong category without showing another clue.',
    tips: [
      'Early clues are chosen to fit more than one category. Ask which choice could explain a strange clue.',
      'Think about words, not just things: some categories are about what comes before or after the word.',
      'Not sure yet? “Next clue” shows another clue without using up a guess, for the same points as a wrong guess.',
    ],
  },
  WORD_LADDER: {
    metaTitle: 'Word Ladder: Free Daily Word Puzzle with Clues',
    description: 'Play Word Ladder free: climb from one four-letter word to another, changing one letter per rung. Each rung has a clue. A new ladder every day.',
    intro: [
      'Word Ladder is a classic word game with clues. The top word is given. Each rung below it is a new four-letter word that changes exactly one letter of the word above, and every rung has a clue to help you find it.',
      'Click a rung and type the word, with your keyboard or the letters on screen. Today’s ladder is the same for everyone and the same as in the BrainBuzz app.',
    ],
    scoring: 'Longer ladders score more points; each wrong word and hint takes a little off. Today’s ladder counts once a day, and your best times are saved in this browser.',
    hint: 'Hints are free. A hint keeps the right letters you’ve typed on a rung and adds the next one.',
    tips: [
      'Solve the rungs you’re sure of first: a solved neighbour tells you three of the four letters.',
      'If a word fits the clue but isn’t accepted, check it changes only one letter from the solved rung next to it.',
      'Use the arrow keys to move between rungs without the mouse.',
    ],
  },
};

/** A row of symbols for the Sun & Moon example (☀ sun, ☾ moon, · empty). */
const line = (cells) => `<span class="gx-line" role="img" aria-label="${[...cells].map((c) => ({ S: 'sun', M: 'moon', '.': 'empty' }[c])).join(', ')}">${[...cells].map((c) => `<span>${{ S: '☀', M: '☾', '.': '·' }[c]}</span>`).join('')}</span>`;

/**
 * A worked example for every game page: one short, concrete walk through the rules. The scores follow
 * assets/js/engine/scoring.js. Word examples are checked with engine/detective.js and are deliberately
 * not taken from the real Clue Link or Word Ladder lists, so they never spoil a daily puzzle.
 */
export const GAME_EXAMPLES = {
  DAILY: `<p>Suppose today’s hidden word were HOTEL. A first guess of LEVEL comes back like this:</p>
<p>${tiles('LEVEL', '...GG')}</p>
<p>The fourth letter is E and the fifth is L. The other E and L are grey even though the word contains both letters, because each letter is marked only as many times as it appears in the answer, and HOTEL has just one E and one L. V is ruled out completely. A second guess of MOTEL fits everything so far:</p>
<p>${tiles('MOTEL', '.GGGG')}</p>
<p>Only the first letter is left, M is out, and HOTEL is the obvious word to try next: solved in three. Had you been stuck at this point, a hint would have shown the H.</p>`,
  MATRIX: `<p>At level 1 the grid is 3×3 and the first pattern is 2 tiles, say the top-left corner and the centre. Tap both, in any order, and the round is cleared for 2 × 25 = 50 points. The next pattern has 3 tiles, worth 75.</p>
<p>Now suppose you miss a tile in round 3. You lose one of your three lives, the round scores nothing, and the next pattern is one tile <em>shorter</em>, so you get a chance to recover. If you’d used a hint in a round instead, the pattern would replay and the round would be worth half: 75 becomes 37.</p>`,
  MEMORY: `<p>Level 1 has 3 pairs and a 2.6-second preview. Say you find all three pairs in 5 moves (a move is two cards turned over) and 12 seconds:</p>
<ul><li>Base: 3 pairs × 120 = 360 points</li><li>Moves: 5 moves is 2 more than the 3 you need, so 2 × 15 = −30</li><li>Time: 12 seconds × 3 = −36</li></ul>
<p>That’s 294 points. Using the preview to lock in even one pair before the cards turn over saves moves, which is where most points go.</p>`,
  LOGIC_PATH: `<p>A level 1 board is 4×4, so it’s worth 4 × 4 × 12 = 192 points. Suppose the fewest taps that solve it is 6, and you take 9 taps and 20 seconds:</p>
<ul><li>3 taps over the minimum: 3 × 4 = −12</li><li>20 seconds: 20 × 2 = −40</li></ul>
<p>The board scores 140. A hint would have cost a quarter of the board (48 points), but you never drop below a quarter of its value, however slow you are. Since the clock covers all three boards, it often pays to accept a few extra taps rather than stop to plan every turn.</p>`,
  ODD_ONE_OUT: `<p>From level 34, some number grids hide a times-table rule. Say a grid shows 14, 21, 35, 49, 16, 28, 42, 56 and 63. Shapes and sizes are all the same, so look for a number rule. They are all multiples of 7 except 16, so 16 is the odd one out.</p>
<p>Scoring works the same way at every level. At level 1 a correct answer is worth 100 points. Answer with half the time still on the clock and you get half of the 50% speed bonus, +25. If it’s your third right answer in a row, the combo adds +20, for 145 in all. Higher levels are worth more: up to 200 base points at level 100.</p>`,
  WORD_SCRAMBLE: `<p>The letters are N, T, E, W, I and R, with the clue “a season”. The -ER ending stands out, which leaves W, I, N and T: WINTER.</p>
<p>A six-letter word is worth 6 × 20 = 120 points at level 1, plus up to 30% for a quick answer. One hint would cost a quarter of the base (−30) and a wrong try −10, but a solved word never scores less than a fifth of its base, 24 here.</p>`,
  SEQUENCE: `<p>The pattern is 2, 5, 4, 7, 6, … The numbers go up and down, which usually means two steps taking turns. Here it’s +3, then −1, then +3, then −1. The next step is +3, so the answer is 9.</p>
<p>A correct answer at level 1 scores 100 points plus a speed bonus of up to 50% for the time left. A hint would remove two of the four choices and show you the rule.</p>`,
  MATH: `<p>The sum is 7 + 8 and the choices are 13, 14, 15 and 16. You can answer from the last digit alone: 7 + 8 ends in 5, and 15 is the only choice that does.</p>
<p>At level 1 that’s 100 points, up to 150 if you answer within about 6 seconds. Get four right in a row and the next sums are asked at 5 levels harder, and they score at that level too.</p>`,
  MERGE: `<p>Take a row that reads 2, 2, 4, 8 and swipe left.</p>
<ul><li>The two 2s merge into a 4. That new 4 can’t merge again in the same move, so the row becomes 4, 4, 8 and an empty cell. Score +4.</li>
<li>Swipe left again: the 4s merge into 8, giving 8, 8. Score +8.</li>
<li>Once more: 16. Score +16.</li></ul>
<p>Three moves turned a crowded row into one tile, which is why the corner method keeps a row in order next to your biggest tile.</p>`,
  DETECTIVE: `<p>Suppose the hidden word is PLANT. A common opening, STARE, gives:</p>
<p>${tiles('STARE', '.YG..')}</p>
<p>A is third, T is in the word but not second, and S, R and E are out. GIANT tests the end of the word:</p>
<p>${tiles('GIANT', '..GGG')}</p>
<p>Now the word is _ _ A N T. Guessing CHANT, then PLANT, could take two more tries. Instead, CLAMP tests C, L and P at once:</p>
<p>${tiles('CLAMP', '.GG.Y')}</p>
<p>L is second, P is in the word but not last, and C is out. The only fit is PLANT, solved on the fourth guess.</p>`,
  SUDOKU: `<p>Row 5 already has 1, 2, 3, 5, 6, 8 and 9, so its two empty cells need a 4 and a 7. The column of the first empty cell already has a 7, so that cell must be the 4 and the other cell the 7.</p>
<p>Once its column rules out the 7, the first cell has only one possible number left, which solvers call a <em>naked single</em>. Up to level 70, every puzzle can be solved with simple steps like this, without guessing.</p>`,
  CROWNS: `<p>Imagine the purple region is just two squares, side by side in row 3. Its crown has to be in one of them, so it’s in row 3. That means no other square in row 3 can hold a crown: mark them all ✕.</p>
<p>Next, look at the squares around the two purple ones. The squares directly above and below the pair touch <em>both</em> purple squares, so whichever one gets the crown, they’d be touching it. Mark those ✕ too. Two small facts have cleared a whole row and several squares beside it, before a single crown is placed.</p>`,
  SUN_MOON: `<p>A row reads ${line('SS.M..')}. Two suns sit side by side, so the third square can’t be a sun: it’s a moon, giving ${line('SSMM..')}.</p>
<p>Now the row has two suns and two moons, so the last two squares need one of each. If the fifth square were a moon, squares 3, 4 and 5 would be three moons in a row, which isn’t allowed. So the fifth is a sun and the last a moon: ${line('SSMMSM')}. That’s three of each, with no three alike in a line.</p>`,
  NUMBER_TRAIL: `<p>On a 3×3 board, say 1 is in the top-left corner, 2 in the centre and 3 in the bottom-right corner. The path must visit all nine squares and end on 3.</p>
<p>The top-right corner has only two neighbours, so the path has to pass through it along the edge: top-middle, top-right, middle-right. Following that, one route is 1 → top-middle → top-right → middle-right → 2 (centre) → middle-left → bottom-left → bottom-middle → 3. Every square is used once and the numbers come in order. Any path that follows the rules counts, not only the one the puzzle was made from.</p>`,
  SUDOKU_SIX: `<p>A 2×3 box holds 1, 2, 3, 5 and 6, with one square empty. The only missing number is 4, so that square is 4.</p>
<p>When a box has two gaps, check the rows: each box shares its two rows with just one other box, so a number already in one of those rows can only go in the other row of the box.</p>`,
  CLUE_LINK: `<p>An example (not one of the real puzzles): the first clue is <strong>Cliff</strong>, and the choices are “Things at the seaside”, “Things with a face”, “Things with hands” and “Round things”.</p>
<p>Cliff fits the seaside best, so you guess that. It’s wrong, the category is ruled out, and a second clue appears: <strong>Dice</strong>. Dice aren’t at the seaside and don’t have hands, but a cliff and dice both have faces. Guess “Things with a face” and you’ve solved it on two clues: 400 points, minus 15 for the wrong guess, so 385.</p>
<p>Had the clues been <strong>Watch</strong> and <strong>Clock</strong>, “Things with hands” would still have been possible: the more clues fit two choices, the more it pays to wait for the next one.</p>`,
  WORD_LADDER: `<p>An example ladder (not one of the real puzzles), starting from PEAR:</p>
<ol><li>PEAR (given)</li><li>“The top of a mountain”: PEAK, changing R to K</li><li>“What a bird does with its beak”: PECK, changing A to C</li><li>“It joins your head to your body”: NECK, changing P to N</li><li>“A small cut”: NICK, changing E to I</li></ol>
<p>Each rung differs from the one above by one letter. Four rungs climbed scores 150 + 4 × 60 = 390 points, less 15 for each wrong word and 40 for each hint.</p>`,
};

/**
 * More per-game copy for each game page: common mistakes and a few short questions. Like GAME_COPY, every
 * rule and number here follows assets/js/engine, so keep both in sync when a game changes.
 */
export const GAME_MORE = {
  DAILY: {
    mistakes: [
      'Repeating letters you’ve already placed. Until you’re close to the answer, each guess should test some new letters as well.',
      'Misreading repeated letters. If one E is teal and a second E in the same guess is grey, the word has exactly one E, not none.',
      'Using both hints on the first row. A hint reveals the leftmost letter you haven’t found yet, so it helps most once you have a few letters in place.',
    ],
    faq: [
      ['Is the Daily Challenge the same as Word Detective?', 'It uses the same daily word. The Daily Challenge is the quickest way to today’s word; the Word Detective page also has unlimited practice words.'],
      ['When does the next word arrive?', 'At midnight on your device’s clock. Players in different time zones get the new word at different moments, but everyone gets the same word for the same date.'],
      ['Do I need an account to keep my streak?', 'No. Your result and stats are saved in this browser. Clearing this site’s data, or playing in another browser, starts them fresh.'],
    ],
  },
  MATRIX: {
    mistakes: [
      'Remembering each tile on its own. Four separate squares are hard to hold in mind; one L-shape or a diagonal line is easy.',
      'From level 41, tapping the right tiles in the wrong order. From then on the order counts, so rehearse it while the tiles light up.',
      'Using a hint at the first doubt. A hint replays the pattern but halves the round’s points, so keep hints for long patterns where a miss would cost a life.',
    ],
    faq: [
      ['Why did the next pattern get shorter?', 'After a miss the next pattern is one tile shorter, so a single slip doesn’t snowball. Clear it and the patterns start growing again.'],
      ['When does the game end?', 'After 10 rounds, or earlier if you lose all three lives. Each round you clear adds to your score.'],
    ],
  },
  MEMORY: {
    mistakes: [
      'Turning over two cards you’ve both seen and know don’t match. That move tells you nothing new and still costs 15 points.',
      'Thinking for too long. Every second costs 3 points, so a quick move that shows you a new card often beats a long pause.',
      'Spending a hint when only a couple of pairs are left. A hint costs 50 points and shows every card for 1.5 seconds, so it’s worth most while many pairs are still hidden.',
    ],
    faq: [
      ['What counts as a move?', 'Turning over two cards. A perfect game takes one move per pair: 3 moves at level 1, 12 at level 100.'],
      ['Can a pair score zero?', 'No. However many moves, seconds and hints you use, each pair is worth at least 20 points, multiplied by the level bonus.'],
    ],
  },
  LOGIC_PATH: {
    mistakes: [
      'Turning tiles that aren’t on the route. Tiles away from the path don’t matter, and every tap beyond the fewest needed costs 4 points.',
      'Building the path through a T-piece. The solution is made only of straights and corners, so from level 16 any T-piece is a decoy.',
      'Planning every board in full before the first tap. The clock covers all three boards and costs 2 points a second, so a few extra taps are often cheaper than a long pause.',
    ],
    faq: [
      ['How can I tell which pipes are connected?', 'Pipes linked to the start arrow light up and show a dot, so you can see exactly how far your path reaches.'],
      ['Can I turn a tile the other way?', 'No. Each tap turns a tile a quarter turn clockwise, so a tile that is one turn too far needs three more taps to come back. Count before you tap.'],
    ],
  },
  ODD_ONE_OUT: {
    mistakes: [
      'Stopping at shape and size. On higher levels the difference may be direction only: the odd arrow can be turned just 45°.',
      'Missing mirrored letters. A reversed letter looks right at a glance, so check which side its curve or stroke is on.',
      'Tapping before you’re sure. A wrong answer, or running out of time, resets your combo, which can be worth up to +100 points per answer.',
    ],
    faq: [
      ['How is the speed bonus worked out?', 'It’s up to 50% of the base points, in proportion to the time left. Answer with half the clock left and you get half the bonus.'],
      ['How many items are in each grid?', 'There are 12 grids per round, with 9 items on the first levels rising to 20 on the highest. You get 16 seconds per grid at level 1 and 8 at level 100.'],
    ],
  },
  WORD_SCRAMBLE: {
    mistakes: [
      'Staying on one word too long. The clock is shared by every word in the round, so one stubborn word can cost you several easy ones.',
      'Guessing to see what happens. Each wrong try costs 10 points; shuffling the letters is free.',
      'Ignoring the clue. Up to level 80 every word has one, and it usually narrows the answer to a single topic.',
    ],
    faq: [
      ['Can I type instead of tapping?', 'Yes. Type on your keyboard, or tap the letter tiles. Tap a placed letter to send it back.'],
      ['What does a hint do once the clue is showing?', 'It places the next letter for you, but never the last one, so you always finish the word yourself.'],
    ],
  },
  SEQUENCE: {
    mistakes: [
      'Looking at the numbers instead of the gaps. Write down the difference between each pair of neighbours; the rule is often easier to see there.',
      'Expecting a single rule when the numbers zig-zag. Two steps often take turns, such as +3 then −1.',
      'Picking the first choice that fits one step. Check the rule against all five numbers before you answer.',
    ],
    faq: [
      ['Do I see the rule if I get it wrong?', 'Yes. After each answer the game shows the rule, so a wrong answer still teaches you the pattern for next time.'],
      ['Which patterns come up?', 'Levels 1 to 33 use steady steps and doubling. Levels 34 to 66 add multiplying, growing gaps, square numbers and alternating steps. From level 67 there are Fibonacci-style sums, cubes, triangular numbers, primes and mixed operations.'],
    ],
  },
  MATH: {
    mistakes: [
      'Working out the whole sum when the last digit is enough to pick the answer.',
      'Pausing after a miss. The clock keeps running between sums, and a miss costs only your combo.',
      'Choosing a level far above your comfort zone. The sums adapt to you, but never more than 10 levels from the level you chose.',
    ],
    faq: [
      ['What do I need to pass a level?', 'At least 8 right answers and 60% accuracy in the 60 seconds.'],
      ['Why did the sums get harder in the middle of a game?', 'Four right answers in a row make the next sums 5 levels harder, and they score at that level too. Two misses in a row make them 5 levels easier.'],
    ],
  },
  MERGE: {
    mistakes: [
      'Pressing the direction that pulls your biggest tile out of its corner. Small tiles then fill the corner and the big tile gets stuck in the middle.',
      'Chasing one merge in the middle of the board while the row next to your corner fills up with small tiles.',
      'Using all four directions equally. Two or three directions most of the time keep the board in order.',
    ],
    faq: [
      ['Is there a time limit?', 'No. There is no timer and no hints, so take as long as you like over each move.'],
      ['Is my game saved?', 'Yes. The board is saved in this browser after every move, so you can close the page and carry on later.'],
      ['What happens after I reach 2048?', 'You’ve won, and you can keep going for a bigger tile and a higher score until the board fills up.'],
    ],
  },
  DETECTIVE: {
    mistakes: [
      'Guessing one candidate at a time when several fit. If five words differ only in one letter, a guess that tests several of those letters at once is faster, as CLAMP does in the example above.',
      'Misreading repeated letters. Letters are marked only as many times as they appear in the answer, so a grey second E means the word has just one.',
      'Starting with a vowel-heavy word such as ADIEU. In our guide it ranked 920th of 3,124 openers tested against every answer.',
    ],
    faq: [
      ['Do practice words change my streak?', 'No. Only the daily word counts towards your stats and streak, and each day counts once.'],
      ['Is the daily word the same for everyone?', 'Yes, everyone gets the same word on the same date, here and in the BrainBuzz app. It changes at midnight, your local time.'],
    ],
  },
  SUDOKU: {
    mistakes: [
      'Guessing. Up to level 70 every puzzle can be solved step by step, so if you feel you must guess, there is a single you haven’t found yet.',
      'Skipping notes on harder levels. Pencilling in the two or three candidates of a cell makes the next deduction much easier to see.',
      'Checking only the row and column. Each number must also be unique in its 3×3 box, which is often what rules a cell out.',
    ],
    faq: [
      ['How many clues does a puzzle have?', 'About 46 at level 1, falling to about 24 at level 100.'],
      ['Do hints cost anything?', 'Hints are unlimited, but they affect your stars: three stars need no mistakes and no hints, and two allow up to 3 mistakes and 1 hint.'],
    ],
  },
  CROWNS: {
    mistakes: [
      'Placing crowns before marking ✕s. Most of the work is ruling squares out; crowns follow once a row, column or region has one square left.',
      'Forgetting the diagonals. Crowns can’t touch even corner to corner, so all eight squares around a crown are ✕.',
      'Starting with the big regions. Small regions have the fewest places for their crown, so they give you the first sure moves.',
    ],
    faq: [
      ['Do I ever have to guess?', 'No. Every board has exactly one solution, and it can be reached by ruling squares out.'],
      ['How big are the boards?', 'Today’s puzzle is 7×7. Practice puzzles are 6×6 on Easy, 7×7 on Medium and 8×8 on Hard.'],
      ['How do I place a crown?', 'Click a square once to mark it ✕, twice for a crown and three times to clear it.'],
    ],
  },
  SUN_MOON: {
    mistakes: [
      'Ignoring the = and × signs. They often settle a square before any other rule does.',
      'Checking only the rows. Every column has the same rules: three suns, three moons and never three alike in a line.',
      'Forgetting the count. Once a line has three of one symbol, every empty square left in it must be the other.',
    ],
    faq: [
      ['What do = and × mean?', '= means the two linked squares hold the same symbol, and × means they hold different ones.'],
      ['What happens if I break a rule?', 'Squares that break a rule turn red straight away, so you can fix them before going on.'],
    ],
  },
  NUMBER_TRAIL: {
    mistakes: [
      'Racing to the next number and leaving squares behind. Any square you skip must still be reached later, and it may be cut off.',
      'Cutting off a corner. A corner has only two neighbours; if the path uses one of them without entering the corner, the corner can only be the very end of the path.',
      'Ending on the wrong square. The path has to finish on the highest number, so plan the last stretch towards it.',
    ],
    faq: [
      ['Does my path have to match the puzzle’s solution?', 'No. Any path that passes through every square once and reaches the numbers in order counts.'],
      ['Can the path move diagonally?', 'No, only up, down, left or right.'],
      ['How do I undo a step?', 'Drag back along your path to undo it, as far back as you like.'],
    ],
  },
  SUDOKU_SIX: {
    mistakes: [
      'Picturing the boxes as squares. Each box is two rows by three columns, so it shares its rows with only one other box.',
      'Guessing. Every puzzle has exactly one solution, so there is always a square that can be worked out.',
      'Overlooking the number buttons. They show how many of each number are still to place, which tells you which numbers to look for first.',
    ],
    faq: [
      ['How many clues does a puzzle have?', 'Practice puzzles start with about 18 clues on Easy, 13 on Medium and as few as 9 on Hard.'],
      ['How is it different from 9×9 Sudoku?', 'The rules are the same, with numbers 1 to 6 and 2×3 boxes instead of 1 to 9 and 3×3 boxes, so a puzzle takes a few minutes. For the full-size game, try Sudoku Daily.'],
    ],
  },
  CLUE_LINK: {
    mistakes: [
      'Guessing on the first clue when it fits two choices. Early clues are chosen to be vague, so waiting for the next one can save points.',
      'Thinking only about objects. Some categories are about the words themselves, such as what comes before or after them.',
      'Forgetting that hints are free. A hint rules out one wrong category without showing another clue.',
    ],
    faq: [
      ['How are points worked out?', 'Solving on the first clue scores 500, then 400, 300, 200 and 100 for each extra clue showing. Each wrong guess and hint also takes a little off.'],
      ['Should I guess or ask for the next clue?', '“Next clue” shows another clue without using up a guess, for the same points as a wrong guess. If you can’t choose between two categories, it’s usually the better move.'],
    ],
  },
  WORD_LADDER: {
    mistakes: [
      'Changing two letters at once. Each rung changes exactly one letter of the word next to it.',
      'Working strictly from top to bottom. Solve the rungs you’re sure of first; a solved neighbour gives you three of the four letters.',
      'Typing a word that fits the clue but not the ladder. If it isn’t accepted, check that it differs by only one letter from the solved rungs beside it.',
    ],
    faq: [
      ['How long are the words?', 'Every rung is a four-letter word.'],
      ['Do I have to solve the rungs in order?', 'No. Click any rung and type the word, with your keyboard or the letters on screen.'],
    ],
  },
};
