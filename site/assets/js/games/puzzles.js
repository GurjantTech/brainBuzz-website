/**
 * The daily puzzles: Crowns, Sun & Moon, Number Trail, Sudoku 6×6, Clue Link and Word Ladder, as in the
 * app's "Daily puzzles" section. Each has today's puzzle (the same as in the app on this date, and once a
 * day counts) and unlimited practice. Hints are free here. Times and the solved count stay in this browser.
 */
import { h, icon, clear, formatDuration, untilMidnight, prefersReducedMotion, gridKeys } from '../lib/dom.js';
import { KRandom } from '../lib/random.js';
import * as P from '../engine/puzzles.js';
import { todayEpochDay } from '../engine/quiz.js';
import * as store from '../lib/store.js';
import { logAnalyticsEvent } from '../lib/analytics.js';
import { statGrid, confetti, liveRegion, ownsKeys, gameBar, barButton, celebrate, ticker } from './kit.js';
import { openShare } from './share.js';
import { SITE_URL } from '../lib/site.js';

const DAYS_KEPT = 14;
const LABEL = { EASY: 'Easy', MEDIUM: 'Medium', HARD: 'Hard' };
/** Word puzzles have no difficulty: practice is one "Another puzzle" button. */
const WORDY = new Set(['CLUE_LINK', 'WORD_LADDER']);

/** The first line of a shared result. */
const SHARE_EMOJI = { CROWNS: '👑', SUN_MOON: '☀️🌙', NUMBER_TRAIL: '🔢', SUDOKU_SIX: '🧩', CLUE_LINK: '💡', WORD_LADDER: '🪜' };

/**
 * A spoiler-free result for today's puzzle:
 *   👑 BrainBuzz Crowns · Wed, Dec 2
 *   ⏱️ 1:23 · ✨ Flawless
 *   (an optional game line, e.g. Clue Link's clue squares)
 *   Can you beat my time? https://brainbuzzgame.com/play/crowns/
 */
function puzzleShareText(meta, g, ms, extra) {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const parts = [];
  if (g.mistakes === 0 && g.hints === 0) parts.push('✨ Flawless');
  else {
    if (g.mistakes) parts.push(`${g.mistakes} ${g.mistakes === 1 ? 'mistake' : 'mistakes'}`);
    if (g.hints) parts.push(`${g.hints} ${g.hints === 1 ? 'hint' : 'hints'}`);
  }
  const url = `${SITE_URL}/play/${meta.slug}/`;
  const lines = [`${SHARE_EMOJI[meta.type]} BrainBuzz ${meta.title} · ${date}`, `⏱️ ${formatDuration(ms)} · ${parts.join(' · ')}`];
  if (extra) lines.push(extra);
  lines.push('', `Can you beat my time? ${url}`);
  return { text: lines.join('\n'), url };
}

const posInt = (v) => (Number.isInteger(v) && v >= 0 ? v : 0);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

function load(key) {
  const d = store.webData(key);
  const best = {};
  for (const [k, v] of Object.entries(obj(d.best))) if (/^(DAILY|EASY|MEDIUM|HARD)$/.test(k) && Number.isFinite(v) && v > 0) best[k] = v;
  const daily = {};
  for (const [k, v] of Object.entries(obj(d.daily))) if (/^\d+$/.test(k) && v && Number.isFinite(v.ms)) daily[k] = v;
  return { best, daily, solved: posInt(d.solved) };
}

function mount(stage, meta) {
  const TYPE = meta.type;
  const KEY = TYPE.toLowerCase();
  const { el: live, announce } = liveRegion();
  const view = h('div.stage-inner');
  clear(stage).append(view, live);
  let stopTimer = () => {};
  const show = (...nodes) => { stopTimer(); clear(view).append(...nodes.filter(Boolean)); };
  const save = (patch) => store.saveWebData(KEY, { ...store.webData(KEY), ...patch });

  // ---------- Setup ----------

  function practiceButtons(primary = false) {
    if (WORDY.has(TYPE)) {
      return h('div.btn-row.pz-practice', {},
        h(`button.btn.${primary ? 'btn-primary' : 'btn-secondary'}`, { type: 'button', onclick: () => start(false, 'MEDIUM') }, icon('refresh'), h('span', {}, 'Another puzzle')));
    }
    return h('div.pz-practice', {},
      h('p.pz-label', {}, 'Practice puzzles'),
      h('div.btn-row', {}, ['EASY', 'MEDIUM', 'HARD'].map((d) => h('button.btn.btn-secondary', { type: 'button', onclick: () => start(false, d) }, h('span', {}, LABEL[d])))));
  }

  function countdown(prefix) {
    const el = h('span.countdown', {}, '');
    ticker(el, () => { el.textContent = untilMidnight(); });
    return h('p.pz-next', {}, icon('schedule'), h('span', {}, `${prefix} `, el));
  }

  function setupView() {
    const today = todayEpochDay();
    const data = load(KEY);
    const done = data.daily[today];
    const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    show(
      gameBar({ type: TYPE, title: meta.title, subtitle: 'Daily puzzle' }),
      h('div.pz-setup', {},
        h('div.pz-today', {},
          h('span.pz-today-icon', {}, icon(done ? 'check_circle' : 'calendar_month')),
          h('div', {},
            h('h2', {}, done ? 'Today’s puzzle is solved' : 'Today’s puzzle'),
            h('p.muted', {}, done ? `${date} · your time ${formatDuration(done.ms)}` : `${date} · the same puzzle as in the BrainBuzz app today`)),
          done ? null : h('button.btn.btn-primary.pz-play', { type: 'button', onclick: () => start(true, 'MEDIUM') }, icon('play_arrow'), h('span', {}, 'Play today’s puzzle'))),
        done ? countdown('New puzzle in') : null,
        practiceButtons(!!done),
        data.solved ? h('p.muted.pz-count', {}, `${data.solved} ${data.solved === 1 ? 'puzzle' : 'puzzles'} solved in this browser`) : null,
        h('p.results-note', {}, 'Today’s puzzle changes at midnight, your time. Times and progress are saved in this browser only, not in the Android app.')),
    );
  }

  // ---------- Play ----------

  function start(daily, difficulty) {
    const day = todayEpochDay();
    const random = daily ? P.dailyRandom(TYPE, day) : KRandom.fresh();
    const g = { daily, difficulty, day, elapsed: 0, mistakes: 0, hints: 0, done: false };
    logAnalyticsEvent('web_game_start', { game: KEY, mode: daily ? 'daily' : 'practice', level: difficulty });

    const timeEl = h('span', {}, '0:00');
    const mistakesEl = h('span', {}, '');
    const hintsEl = h('span', {}, '');
    const mistakesPill = h('span.pill', {}, icon('cancel'), mistakesEl);
    const hintsPill = h('span.pill', { hidden: true }, icon('lightbulb'), hintsEl);
    const status = h('p.status-line.pz-status', { 'aria-live': 'polite' });
    const boardHost = h('div.pz-board-host');
    const tools = h('div.pz-tools');
    const hintBtn = h('button.gb-btn.hint', { type: 'button', title: 'Hint', 'aria-label': 'Hint', onclick: () => game.hint && runHint() }, icon('lightbulb'));
    const backBtn = barButton('arrow_back', 'Back to the puzzle menu', () => setupView());

    const ctx = {
      random,
      say: (text) => { status.textContent = text || ''; if (text) announce(text); },
      mistake: (text) => { g.mistakes++; hud(); ctx.say(text); },
      cheer: (text) => { celebrate(boardHost, text, { y: 0.4 }); announce(text); },
      finish: (baseScore, detail) => finish(g, baseScore, detail, game.shareLine ? game.shareLine() : null),
      isDone: () => g.done,
    };
    const game = BOARDS[TYPE](ctx, difficulty, daily ? day : null);
    if (!game.mistakes) mistakesPill.hidden = true;

    function hud() {
      mistakesEl.textContent = `${g.mistakes} ${g.mistakes === 1 ? 'mistake' : 'mistakes'}`;
      hintsPill.hidden = !g.hints;
      hintsEl.textContent = `${g.hints} ${g.hints === 1 ? 'hint' : 'hints'}`;
    }
    function runHint() {
      if (g.done) return;
      const text = game.hint();
      if (text === null) { ctx.say('Nothing to hint right now.'); return; }
      g.hints++;
      hud();
      if (!g.done) ctx.say(text);
    }

    show(
      gameBar({ type: TYPE, title: meta.title, subtitle: daily ? 'Today’s puzzle' : WORDY.has(TYPE) ? 'Practice' : `Practice · ${LABEL[difficulty]}`, leading: backBtn, actions: [hintBtn] }),
      h('div.hud', {}, h('span.pill.hud-time', { 'aria-label': 'Time' }, icon('timer'), timeEl), mistakesPill, hintsPill),
      status,
      boardHost,
      tools,
    );
    boardHost.append(game.board);
    if (game.tools) tools.append(...game.tools);
    if (game.footer) tools.before(game.footer);
    hud();

    const onKey = (e) => {
      if (!game.board.isConnected) { document.removeEventListener('keydown', onKey); return; }
      if (g.done || !game.key || !ownsKeys(stage, e)) return;
      if (game.key(e)) e.preventDefault();
    };
    document.addEventListener('keydown', onKey);

    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const dt = Math.min(now - last, 2000);
      last = now;
      if (!game.board.isConnected) return stopTimer();
      if (document.hidden) return undefined;
      g.elapsed += dt;
      timeEl.textContent = formatDuration(g.elapsed);
      return undefined;
    }, 500);
    const onVis = () => { last = performance.now(); };
    document.addEventListener('visibilitychange', onVis);
    stopTimer = () => { clearInterval(timer); document.removeEventListener('visibilitychange', onVis); stopTimer = () => {}; };

    const top = stage.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * 0.4) stage.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    if (game.focus) game.focus();
  }

  // ---------- Results ----------

  function finish(g, baseScore, detail, shareLine) {
    if (g.done) return;
    g.done = true;
    stopTimer();
    const data = load(KEY);
    const ms = Math.round(g.elapsed);
    const key = g.daily ? 'DAILY' : g.difficulty;
    const prevBest = data.best[key] || null;
    const isBest = prevBest === null || ms < prevBest;
    const best = { ...data.best };
    if (isBest) best[key] = ms;
    const daily = { ...data.daily };
    let counts = !g.daily;
    if (g.daily && !daily[g.day]) {
      daily[g.day] = { ms, mistakes: g.mistakes, hints: g.hints };
      counts = true;
    }
    for (const d of Object.keys(daily)) if (Number(d) < g.day - DAYS_KEPT) delete daily[d];
    const solved = data.solved + (counts ? 1 : 0);
    save({ best, daily, solved });
    const score = Math.max(50, baseScore - g.mistakes * 15 - g.hints * 40);
    store.recordScore(TYPE, key, score);
    logAnalyticsEvent('web_game_complete', { game: KEY, mode: g.daily ? 'daily' : 'practice', level: g.difficulty, time_ms: ms, mistakes: g.mistakes, hints: g.hints, score });

    setTimeout(() => {
      if (!prefersReducedMotion()) confetti(stage);
      const heading = h('h2', { tabindex: '-1' }, g.mistakes === 0 && g.hints === 0 ? 'Flawless!' : 'Solved!');
      const label = g.daily ? 'today’s puzzle' : WORDY.has(TYPE) ? 'practice' : `${LABEL[g.difficulty]} practice`;
      show(h('div.results', {},
        isBest ? h('span.pill.pill-amber', {}, icon('emoji_events'), prevBest === null ? 'First solve!' : 'New best time!')
          : h('span.pill', {}, icon('emoji_events'), `Best time: ${formatDuration(prevBest)}`),
        heading,
        h('div.big-score', {}, formatDuration(ms), h('small', {}, detail || label)),
        statGrid([
          ['cancel', String(g.mistakes), 'Mistakes'],
          ['lightbulb', String(g.hints), 'Hints'],
          ['bolt', String(score), 'Points'],
        ]),
        g.daily ? h('div.btn-row', {}, h('button.btn.btn-primary.pz-share', {
          type: 'button',
          onclick: () => {
            const { text, url } = puzzleShareText(meta, g, ms, shareLine);
            openShare({ text, url, game: KEY, note: 'No spoilers: friends see your time, not the answer.' });
          },
        }, icon('share'), h('span', {}, 'Share result'))) : null,
        g.daily ? countdown('New puzzle in') : null,
        practiceButtons(!g.daily),
        h('div.btn-row', {}, h('a.btn.btn-ghost', { href: '/play/' }, icon('arrow_back'), h('span', {}, 'All games'))),
        h('p.results-note', {}, 'Times are saved in this browser only. Get BrainBuzz on Android to earn score, streaks and missions with every puzzle.')));
      heading.focus({ preventScroll: true });
      announce(`Solved in ${formatDuration(ms)}.`);
    }, 450);
  }

  setupView();
}

// ---------- Boards ----------
// Each returns { board, tools?, footer?, hint() → message or null, key?(event) → handled, focus?(), mistakes? }.

const tool = (ic, label, onclick) => h('button.btn.btn-secondary.btn-sm', { type: 'button', onclick, onmousedown: (e) => e.preventDefault() }, icon(ic), h('span', {}, label));
const REGION_COLORS = ['#FFC9DE', '#B9E4FF', '#C3F0C8', '#FFE08A', '#DCC8FF', '#FFCBA4', '#A8EDE3', '#E6E6E6', '#F7B4B4'];

function crownsBoard(ctx, difficulty) {
  const p = P.crowns(difficulty, ctx.random);
  const n = p.size;
  const EMPTY = 0; const CROSS = 1; const CROWN = 2;
  let marks = new Array(n * n).fill(EMPTY);
  const hinted = new Set();
  const history = [];
  const crownSet = () => new Set(marks.map((m, i) => (m === CROWN ? i : -1)).filter((i) => i >= 0));
  const cells = marks.map((_, i) => {
    const r = Math.floor(i / n); const c = i % n;
    const style = { background: REGION_COLORS[p.regions[i] % REGION_COLORS.length] };
    if (c < n - 1 && p.regions[i + 1] !== p.regions[i]) style['border-right'] = '3px solid #2b2140';
    if (r < n - 1 && p.regions[i + n] !== p.regions[i]) style['border-bottom'] = '3px solid #2b2140';
    return h('button.pz-cell.cr-cell', { type: 'button', 'data-cell': '', style, onclick: () => tap(i) });
  });
  const grid = h('div.pz-grid.cr-grid', { role: 'group', 'aria-label': `Crowns board, ${n} by ${n}`, style: { '--n': String(n) } }, cells);
  gridKeys(grid, n);

  function render() {
    const bad = P.crownConflicts(p, crownSet());
    cells.forEach((cell, i) => {
      const m = marks[i];
      cell.textContent = m === CROWN ? '👑' : m === CROSS ? '✕' : '';
      cell.classList.toggle('bad', bad.has(i));
      cell.classList.toggle('cross', m === CROSS);
      cell.setAttribute('aria-label', `Row ${Math.floor(i / n) + 1}, column ${(i % n) + 1}, colour ${p.regions[i] + 1}: ${m === CROWN ? (bad.has(i) ? 'crown, breaks a rule' : 'crown') : m === CROSS ? 'marked empty' : 'empty'}`);
    });
    return bad;
  }
  function set(next, record = true) {
    if (record) history.push(marks);
    marks = next;
    const bad = render();
    if (P.crownsSolved(p, crownSet())) ctx.finish(200 + n * 60, `${n} crowns on a ${n}×${n} board`);
    return bad;
  }
  function tap(i) {
    if (ctx.isDone() || hinted.has(i)) return;
    const next = marks.slice();
    next[i] = (marks[i] + 1) % 3;
    const bad = set(next);
    ctx.say(next[i] === CROWN && bad.has(i) ? 'Crowns can’t share a row, column or colour, or touch.' : '');
  }
  render();
  return {
    board: grid,
    tools: [
      tool('undo', 'Undo', () => { if (!ctx.isDone() && history.length) { marks = history.pop(); render(); ctx.say(''); } }),
      tool('refresh', 'Clear', () => { if (!ctx.isDone()) { set(marks.map((m, i) => (hinted.has(i) ? m : EMPTY))); ctx.say(''); } }),
    ],
    hint() {
      const wrong = [...crownSet()].find((i) => p.solution[Math.floor(i / n)] !== i % n);
      if (wrong !== undefined) {
        const next = marks.slice(); next[wrong] = EMPTY; set(next);
        return `That crown in row ${Math.floor(wrong / n) + 1} doesn’t belong there.`;
      }
      const row = p.solution.findIndex((col, r) => marks[r * n + col] !== CROWN);
      if (row < 0) return null;
      const cell = row * n + p.solution[row];
      hinted.add(cell);
      const next = marks.slice(); next[cell] = CROWN; set(next);
      return `Row ${row + 1}’s crown is placed.`;
    },
    focus: () => cells[0].focus({ preventScroll: true }),
  };
}

function sunMoonBoard(ctx, difficulty) {
  const p = P.sunMoon(difficulty, ctx.random);
  const { SIZE, EMPTY, SUN, MOON } = P.SM;
  let values = p.givens.slice();
  const hinted = new Set();
  const history = [];
  const locked = (i) => p.givens[i] !== EMPTY || hinted.has(i);
  const cells = values.map((_, i) => h('button.pz-cell.sm-cell', { type: 'button', 'data-cell': '', onclick: () => tap(i) }));
  const grid = h('div.pz-grid.sm-grid', { role: 'group', 'aria-label': 'Sun and Moon board, 6 by 6', style: { '--n': '6' } }, cells);
  gridKeys(grid, SIZE);
  const badge = (link, x, y) => h('span.sm-link', { 'aria-hidden': 'true', style: { left: `${x}%`, top: `${y}%` } }, link === 'SAME' ? '=' : '×');
  const links = [];
  p.right.forEach((link, i) => links.push(badge(link, ((i % SIZE) + 1) / SIZE * 100, (Math.floor(i / SIZE) + 0.5) / SIZE * 100)));
  p.down.forEach((link, i) => links.push(badge(link, ((i % SIZE) + 0.5) / SIZE * 100, (Math.floor(i / SIZE) + 1) / SIZE * 100)));
  const wrap = h('div.sm-wrap', {}, grid, links);
  const linkText = (i) => {
    const parts = [];
    if (p.right.has(i)) parts.push(`${p.right.get(i) === 'SAME' ? 'same as' : 'different from'} the square to the right`);
    if (p.down.has(i)) parts.push(`${p.down.get(i) === 'SAME' ? 'same as' : 'different from'} the square below`);
    return parts.length ? `, ${parts.join(', ')}` : '';
  };

  function render() {
    const bad = P.smMistakes(p, values);
    cells.forEach((cell, i) => {
      const v = values[i];
      clear(cell);
      if (v === SUN) cell.append(h('span.sm-sun'));
      if (v === MOON) cell.append(h('span.sm-moon'));
      cell.classList.toggle('locked', locked(i));
      cell.classList.toggle('bad', bad.has(i));
      cell.setAttribute('aria-label', `Row ${Math.floor(i / SIZE) + 1}, column ${(i % SIZE) + 1}: ${v === SUN ? 'sun' : v === MOON ? 'moon' : 'empty'}${locked(i) ? ', given' : ''}${bad.has(i) ? ', breaks a rule' : ''}${linkText(i)}`);
    });
    ctx.say(bad.size ? 'Something on the board breaks a rule.' : '');
    if (P.smSolved(p, values)) ctx.finish({ EASY: 300, MEDIUM: 450, HARD: 600 }[difficulty]);
  }
  function set(next, record = true) {
    if (record) history.push(values);
    values = next;
    render();
  }
  function tap(i) {
    if (ctx.isDone() || locked(i)) return;
    const next = values.slice();
    next[i] = values[i] === EMPTY ? SUN : values[i] === SUN ? MOON : EMPTY;
    set(next);
  }
  render();
  return {
    board: wrap,
    tools: [
      tool('undo', 'Undo', () => { if (!ctx.isDone() && history.length) set(history.pop(), false); }),
      tool('refresh', 'Clear', () => { if (!ctx.isDone()) set(values.map((v, i) => (locked(i) ? v : EMPTY))); }),
    ],
    hint() {
      const wrong = values.findIndex((v, i) => v !== EMPTY && v !== p.solution[i]);
      const empties = values.map((v, i) => (v === EMPTY ? i : -1)).filter((i) => i >= 0);
      const cell = wrong >= 0 ? wrong : empties.length ? empties[Math.floor(Math.random() * empties.length)] : -1;
      if (cell < 0) return null;
      hinted.add(cell);
      const next = values.slice(); next[cell] = p.solution[cell]; set(next);
      return `Row ${Math.floor(cell / SIZE) + 1}, column ${(cell % SIZE) + 1} is ${p.solution[cell] === SUN ? 'a sun' : 'a moon'}.`;
    },
    focus: () => cells[0].focus({ preventScroll: true }),
  };
}

function trailBoard(ctx, difficulty) {
  const p = P.numberTrail(difficulty, ctx.random);
  const n = p.size;
  let path = [p.start];
  const SVG = 'http://www.w3.org/2000/svg';
  const cells = Array.from({ length: n * n }, (_, i) => {
    const num = p.numbers.get(i);
    return h('div.tr-cell', {}, num ? h('span.tr-num', {}, String(num)) : null);
  });
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `0 0 ${n} ${n}`);
  svg.setAttribute('class', 'tr-path');
  svg.setAttribute('aria-hidden', 'true');
  const line = document.createElementNS(SVG, 'polyline');
  svg.appendChild(line);
  const board = h('div.tr-board', {
    role: 'application', tabindex: '0', style: { '--n': String(n) },
    'aria-label': `Number trail board, ${n} by ${n}. Use the arrow keys to extend the path from its end and Backspace to undo.`,
  }, h('div.tr-grid', {}, cells), svg);

  function render() {
    const on = new Set(path);
    cells.forEach((cell, i) => {
      cell.classList.toggle('on', on.has(i));
      cell.classList.toggle('head', i === path[path.length - 1]);
    });
    line.setAttribute('points', path.map((c) => `${(c % n) + 0.5},${Math.floor(c / n) + 0.5}`).join(' '));
    board.setAttribute('aria-description', `${path.length} of ${n * n} squares on the path; next number ${Math.min(P.trailNext(p, path), p.last)}.`);
  }
  function setPath(next) {
    path = next;
    render();
    ctx.say('');
    if (P.trailSolved(p, path)) ctx.finish(150 + n * n * 10, `${n * n} squares, ${p.last} numbers`);
    else if (path.length === n * n) ctx.say(`Every square is filled, but the path must end on ${p.last}.`);
  }
  function moveTo(cell) {
    if (ctx.isDone() || cell === path[path.length - 1]) return;
    if (path.length >= 2 && cell === path[path.length - 2]) { setPath(path.slice(0, -1)); return; }
    if (P.trailCanExtend(p, path, cell)) setPath([...path, cell]);
    else if (p.numbers.has(cell) && !path.includes(cell) && P.adjacent(n, path[path.length - 1], cell)) ctx.say(`Reach ${P.trailNext(p, path)} before ${p.numbers.get(cell)}.`);
  }
  function press(cell) {
    if (ctx.isDone()) return;
    const at = path.indexOf(cell);
    if (at >= 0) setPath(path.slice(0, at + 1)); else moveTo(cell);
  }
  const cellAt = (e) => {
    const r = board.getBoundingClientRect();
    const c = Math.floor(((e.clientX - r.left) / r.width) * n);
    const row = Math.floor(((e.clientY - r.top) / r.height) * n);
    return c >= 0 && c < n && row >= 0 && row < n ? row * n + c : null;
  };
  let dragging = false;
  board.addEventListener('pointerdown', (e) => {
    const cell = cellAt(e);
    if (cell === null) return;
    dragging = true;
    board.setPointerCapture(e.pointerId);
    press(cell);
  });
  board.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const cell = cellAt(e);
    if (cell !== null) moveTo(cell);
  });
  const stop = () => { dragging = false; };
  board.addEventListener('pointerup', stop);
  board.addEventListener('pointercancel', stop);
  render();
  return {
    board,
    tools: [
      tool('undo', 'Undo', () => { if (!ctx.isDone() && path.length > 1) setPath(path.slice(0, -1)); }),
      tool('refresh', 'Clear', () => { if (!ctx.isDone()) setPath([p.start]); }),
    ],
    hint() {
      let same = 0;
      while (same < path.length && path[same] === p.solution[same]) same++;
      const keep = Math.max(1, same);
      const cut = keep < path.length;
      setPath(p.solution.slice(0, Math.min(keep + 3, p.solution.length)));
      return cut ? 'Part of your path went the wrong way, so it was cut back.' : 'The next 3 squares are drawn.';
    },
    key(e) {
      const head = path[path.length - 1];
      const moves = { ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1 };
      if (e.key in moves) {
        const next = head + moves[e.key];
        if ((e.key === 'ArrowLeft' && head % n === 0) || (e.key === 'ArrowRight' && head % n === n - 1) || next < 0 || next >= n * n) return true;
        moveTo(next);
        return true;
      }
      if (e.key === 'Backspace') { if (path.length > 1) setPath(path.slice(0, -1)); return true; }
      return false;
    },
    focus: () => board.focus({ preventScroll: true }),
  };
}

function sudokuSixBoard(ctx, difficulty) {
  const p = P.sudokuSix(difficulty, ctx.random);
  const values = p.puzzle.slice();
  const hinted = new Set();
  let selected = values.indexOf(0);
  const given = (i) => p.puzzle[i] !== 0;
  const locked = (i) => given(i) || hinted.has(i);
  const wrong = (i) => values[i] !== 0 && values[i] !== p.solution[i];
  const cells = values.map((_, i) => h('button.pz-cell.s6-cell', { type: 'button', 'data-cell': '', onclick: () => select(i) }));
  const grid = h('div.pz-grid.s6-grid', { role: 'group', 'aria-label': 'Sudoku grid, 6 by 6', style: { '--n': '6' } }, cells);
  gridKeys(grid, 6);
  const pad = h('div.s6-pad', { role: 'group', 'aria-label': 'Numbers' }, [1, 2, 3, 4, 5, 6].map((d) => h('button.sd-num', { type: 'button', onclick: () => input(d), onmousedown: (e) => e.preventDefault() }, h('b', {}, String(d)), h('small', {}))));

  function render() {
    const sv = selected >= 0 ? values[selected] : 0;
    cells.forEach((cell, i) => {
      const related = selected >= 0 && i !== selected && (P.s6Row(i) === P.s6Row(selected) || P.s6Col(i) === P.s6Col(selected) || P.s6Box(i) === P.s6Box(selected));
      const cls = ['pz-cell', 's6-cell'];
      if (given(i)) cls.push('given'); else if (hinted.has(i)) cls.push('hinted'); else if (values[i]) cls.push('user');
      if (wrong(i)) cls.push('wrong');
      if (i === selected) cls.push('selected'); else if (related) cls.push('related');
      if (sv && values[i] === sv && i !== selected) cls.push('same');
      if (P.s6Col(i) === 2) cls.push('box-r');
      if (P.s6Row(i) % 2 === 1 && P.s6Row(i) < 5) cls.push('box-b');
      cell.className = cls.join(' ');
      cell.textContent = values[i] ? String(values[i]) : '';
      cell.tabIndex = i === selected ? 0 : -1;
      cell.setAttribute('aria-label', `Row ${P.s6Row(i) + 1}, column ${P.s6Col(i) + 1}: ${values[i] || 'empty'}${given(i) ? ', clue' : wrong(i) ? ', wrong' : ''}`);
    });
    [...pad.children].forEach((b, k) => {
      const d = k + 1;
      const left = 6 - values.filter((x, i) => x === d && x === p.solution[i]).length;
      b.lastChild.textContent = left ? String(left) : '';
      b.disabled = left === 0;
      b.setAttribute('aria-label', left ? `${d}, ${left} left to place` : `${d}, all placed`);
    });
  }
  function select(i) { selected = i; render(); cells[i].focus({ preventScroll: true }); }
  function done() {
    if (values.every((v, i) => v === p.solution[i])) ctx.finish(100 + p.puzzle.filter((v) => v === 0).length * 15);
  }
  function unitsDone(i) {
    const all = [...Array(36).keys()];
    const ok = (cells2) => cells2.every((c) => values[c] === p.solution[c]);
    const names = [];
    if (ok(all.filter((c) => P.s6Row(c) === P.s6Row(i)))) names.push(`Row ${P.s6Row(i) + 1}`);
    if (ok(all.filter((c) => P.s6Col(c) === P.s6Col(i)))) names.push(`Column ${P.s6Col(i) + 1}`);
    if (ok(all.filter((c) => P.s6Box(c) === P.s6Box(i)))) names.push('Box');
    if (names.length && !values.every((v, k) => v === p.solution[k])) ctx.cheer(`${names.join(' + ')} complete!`);
  }
  function input(d) {
    if (ctx.isDone()) return;
    if (selected < 0) { ctx.say('Pick a square first.'); return; }
    if (locked(selected)) { ctx.say('That number is part of the puzzle.'); return; }
    if (values[selected] === d) return;
    values[selected] = d;
    render();
    if (d !== p.solution[selected]) { ctx.mistake(`${d} doesn’t go there.`); return; }
    ctx.say('');
    unitsDone(selected);
    done();
  }
  function erase() {
    if (ctx.isDone() || selected < 0 || locked(selected)) return;
    values[selected] = 0;
    render();
    ctx.say('');
  }
  render();
  return {
    board: grid,
    footer: pad,
    tools: [tool('ink_eraser', 'Erase', erase)],
    mistakes: true,
    hint() {
      const open = (i) => !locked(i) && values[i] !== p.solution[i];
      const target = selected >= 0 && open(selected) ? selected : values.findIndex((_, i) => open(i));
      if (target < 0) return null;
      values[target] = p.solution[target];
      hinted.add(target);
      selected = target;
      render();
      unitsDone(target);
      done();
      return `${p.solution[target]} goes in row ${P.s6Row(target) + 1}, column ${P.s6Col(target) + 1}.`;
    },
    key(e) {
      if (/^[1-6]$/.test(e.key)) { input(Number(e.key)); return true; }
      if (['Backspace', 'Delete', '0'].includes(e.key)) { erase(); return true; }
      return false;
    },
    focus: () => { if (selected >= 0) cells[selected].focus({ preventScroll: true }); },
  };
}

function clueBoard(ctx, _difficulty, day) {
  const puzzle = day !== null ? P.clueDaily(day) : ctx.random.pick(P.CLUE_PUZZLES.filter((x) => x !== P.clueDaily(todayEpochDay())));
  const options = P.clueOptions(puzzle, ctx.random);
  let revealed = 1;
  const ruledOut = new Set();
  const clueEls = puzzle.clues.map((_, i) => h('li.cl-clue', {}, h('span.cl-n', {}, String(i + 1)), h('span.cl-text', {})));
  const optionEls = options.map((o) => h('button.cl-option', { type: 'button', onclick: () => guess(o) }, o));
  const nextBtn = tool('skip_next', 'Next clue', () => {
    if (ctx.isDone() || revealed >= P.CLUES) return;
    revealed++;
    render();
    ctx.say('');
  });
  const board = h('div.cl-board', {},
    h('p.pz-label', {}, 'What links these?'),
    h('ol.cl-clues', {}, clueEls),
    h('p.pz-label', {}, 'Pick the category'),
    h('div.cl-options', { role: 'group', 'aria-label': 'Categories' }, optionEls));

  function render() {
    clueEls.forEach((el, i) => {
      const shown = i < revealed;
      el.classList.toggle('shown', shown);
      el.lastChild.textContent = shown ? puzzle.clues[i] : '?';
      el.setAttribute('aria-label', shown ? `Clue ${i + 1}: ${puzzle.clues[i]}` : `Clue ${i + 1}, hidden`);
    });
    optionEls.forEach((el, k) => {
      const out = ruledOut.has(options[k]);
      el.disabled = out;
      el.classList.toggle('out', out);
    });
    nextBtn.disabled = revealed >= P.CLUES;
  }
  function guess(option) {
    if (ctx.isDone() || ruledOut.has(option)) return;
    if (option === puzzle.answer) {
      const used = revealed;
      solvedWith = used;
      revealed = P.CLUES;
      optionEls[options.indexOf(option)].classList.add('right');
      render();
      ctx.finish(P.clueScore(used), `Solved with ${used} ${used === 1 ? 'clue' : 'clues'}`);
      return;
    }
    ruledOut.add(option);
    revealed = Math.min(P.CLUES, revealed + 1);
    render();
    ctx.mistake(`Not “${option}”. Here’s another clue.`);
  }
  render();
  let solvedWith = 0;
  return {
    board,
    tools: [nextBtn],
    mistakes: true,
    shareLine: () => `${'🟨'.repeat(Math.max(0, solvedWith - 1))}🟩${'⬜'.repeat(P.CLUES - solvedWith)} solved on clue ${solvedWith} of ${P.CLUES}`,
    hint() {
      const left = options.filter((o) => o !== puzzle.answer && !ruledOut.has(o));
      if (!left.length) return null;
      const decoy = left[Math.floor(Math.random() * left.length)];
      ruledOut.add(decoy);
      render();
      return `It’s not “${decoy}”.`;
    },
    focus: () => optionEls[0].focus({ preventScroll: true }),
  };
}

function ladderBoard(ctx, _difficulty, day) {
  const rungs = day !== null ? P.ladderDaily(day) : ctx.random.pick(P.LADDERS.filter((x) => x !== P.ladderDaily(todayEpochDay())));
  const len = rungs[0].word.length;
  const entries = rungs.map((r, i) => (i === 0 ? r.word : ''));
  const solved = new Set([0]);
  let selected = 1;
  let wrongRung = null;
  const rows = rungs.map((r, i) => h('button.ld-rung', { type: 'button', onclick: () => select(i) },
    h('span.ld-tiles', {}, Array.from({ length: len }, () => h('span.ld-tile'))),
    h('span.ld-clue', {}, i === 0 ? `Start: ${r.clue}` : r.clue)));
  const keys = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, k) => h('div.ld-keyrow', {},
    [...row].map((ch) => h('button.ld-key', { type: 'button', onclick: () => type(ch), onmousedown: (e) => e.preventDefault() }, ch)),
    k === 2 ? h('button.ld-key.wide', { type: 'button', 'aria-label': 'Delete', onclick: () => back(), onmousedown: (e) => e.preventDefault() }, icon('backspace')) : null));
  const board = h('div.ld-board', {}, rows);
  const keyboard = h('div.ld-keys', { role: 'group', 'aria-label': 'Letters' }, keys);

  function render() {
    rows.forEach((row, i) => {
      const done = solved.has(i);
      row.classList.toggle('solved', done);
      row.classList.toggle('selected', i === selected && !done);
      row.classList.toggle('wrong', i === wrongRung);
      row.disabled = done;
      [...row.firstChild.children].forEach((t, k) => { t.textContent = entries[i][k] || ''; });
      row.setAttribute('aria-label', `Rung ${i + 1}: ${rungs[i].clue}. ${done ? `Solved: ${entries[i]}` : entries[i] ? `Typed: ${entries[i]}` : 'Empty'}`);
    });
  }
  function select(i) {
    if (ctx.isDone() || solved.has(i)) return;
    selected = i;
    render();
    ctx.say('');
  }
  function setEntry(i, text) {
    entries[i] = text;
    wrongRung = null;
    render();
    ctx.say('');
    if (text.length === len) check(i);
  }
  function check(i) {
    const word = entries[i];
    if (word === rungs[i].word) {
      solved.add(i);
      const order = [...rungs.keys()];
      const next = order.find((k) => !solved.has(k) && k > i) ?? order.find((k) => !solved.has(k));
      if (next === undefined) {
        render();
        ctx.finish(150 + (rungs.length - 1) * 60);
        return;
      }
      selected = next;
      render();
      ctx.cheer(`${word}!`);
      return;
    }
    wrongRung = i;
    render();
    const near = [i - 1, i + 1].filter((k) => solved.has(k)).map((k) => rungs[k].word);
    ctx.mistake(near.some((w) => !P.oneApart(w, word)) ? 'Each rung changes just one letter from its neighbours.' : `${word} isn’t it. Try again.`);
  }
  function type(ch) {
    if (ctx.isDone() || solved.has(selected) || entries[selected].length >= len) return;
    setEntry(selected, entries[selected] + ch);
  }
  function back() {
    if (ctx.isDone() || solved.has(selected)) return;
    setEntry(selected, entries[selected].slice(0, -1));
  }
  render();
  return {
    board,
    footer: keyboard,
    mistakes: true,
    shareLine: () => `${'🟩'.repeat(rungs.length - 1)} ${rungs.length - 1} rungs climbed`,
    hint() {
      const i = solved.has(selected) ? [...rungs.keys()].find((k) => !solved.has(k)) : selected;
      if (i === undefined) return null;
      const answer = rungs[i].word;
      let right = 0;
      while (right < entries[i].length && entries[i][right] === answer[right]) right++;
      selected = i;
      setEntry(i, answer.slice(0, right + 1));
      return `Rung ${i + 1} starts with ${answer.slice(0, right + 1)}.`;
    },
    key(e) {
      if (/^[a-z]$/i.test(e.key)) { type(e.key.toUpperCase()); return true; }
      if (e.key === 'Backspace') { back(); return true; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const step = e.key === 'ArrowDown' ? 1 : -1;
        for (let k = selected + step; k >= 0 && k < rungs.length; k += step) if (!solved.has(k)) { select(k); break; }
        return true;
      }
      return false;
    },
  };
}

const BOARDS = {
  CROWNS: crownsBoard,
  SUN_MOON: sunMoonBoard,
  NUMBER_TRAIL: trailBoard,
  SUDOKU_SIX: sudokuSixBoard,
  CLUE_LINK: clueBoard,
  WORD_LADDER: ladderBoard,
};

export default { mount };
