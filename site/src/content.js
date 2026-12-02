/**
 * Per-game page copy. Every number here follows the game rules in assets/js/engine
 * (ported from the Android app), so keep them in sync if the rules change.
 */
export const GAME_COPY = {
  DAILY: {
    metaTitle: 'Daily Challenge: A Free Daily Five-Letter Word Puzzle',
    description: 'Play today’s BrainBuzz Daily Challenge free in your browser: crack the hidden five-letter word in six guesses, with two free hints. A new word every midnight.',
    intro: [
      'The Daily Challenge is one puzzle a day: today’s hidden five-letter word from Word Detective. You have six guesses, and every guess must be a real word. After each one, the letters show how close you are: teal with a check means the right letter in the right place, amber with a dot means the letter is in the word but somewhere else, and grey means it isn’t in the word at all.',
      'Everyone gets the same word on the same date, including players in the BrainBuzz Android app, so it’s a fair way to compare results with friends. A new word arrives at midnight, your local time.',
      'Solve it to build your daily streak. Your streak, best streak and the last seven days show on the BrainBuzz home page.',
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
      'Odd One Out trains your visual attention. Every grid has exactly one item that doesn’t match: a different shape, size or direction, a mirrored letter, or a number that breaks the rule the others follow, such as all being even or all being multiples of 7.',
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
