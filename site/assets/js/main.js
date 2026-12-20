/** Site chrome: theme toggle, mobile menu, header shadow, reveal-on-scroll, game cards, the daily streak card and ad units. */
import { topScore, webData } from './lib/store.js';
import { formatNumber, untilMidnight, icon, ICONS } from './lib/dom.js';
import { todayEpochDay } from './engine/quiz.js';
import { initAnalytics } from './lib/analytics.js';

const root = document.documentElement;

// Theme: follows the system until the visitor picks one.
const themeBtn = document.querySelector('[data-theme-toggle]');
const isDark = () =>
  root.dataset.theme === 'dark' || (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
function syncThemeButton() {
  if (themeBtn) themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme');
}
if (themeBtn) {
  syncThemeButton();
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('bb-theme', next); } catch (e) { /* not saved; still applied */ }
    syncThemeButton();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', syncThemeButton);
}

// Mobile menu.
const toggle = document.querySelector('[data-nav-toggle]');
const menu = document.getElementById('mobile-nav');
if (toggle && menu) {
  const set = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.querySelector('use')?.setAttribute('href', `${ICONS}#${open ? 'close' : 'menu'}`);
  };
  toggle.addEventListener('click', () => set(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      set(false);
      toggle.focus();
    }
  });
  matchMedia('(min-width: 960px)').addEventListener?.('change', (e) => { if (e.matches) set(false); });
}

// Header gets a hairline once the page scrolls.
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

// Reveal on scroll.
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

/** The daily puzzles: their cards show whether today's puzzle is solved. */
const PUZZLES = ['CROWNS', 'SUN_MOON', 'NUMBER_TRAIL', 'SUDOKU_SIX', 'CLUE_LINK', 'WORD_LADDER'];

// Game cards: show this browser's best score, like the app's "New" / best badge.
// Word Detective shows its daily streak and Sudoku Daily the puzzles solved instead.
function cardBadge(type) {
  if (type === 'DETECTIVE') {
    const s = webData('detective').stats || {};
    const live = Number.isInteger(s.lastWonDay) && s.lastWonDay >= todayEpochDay() - 1 && Number.isInteger(s.streak) && s.streak > 0;
    return live ? ['local_fire_department', String(s.streak), `${s.streak}-day streak`] : null;
  }
  if (type === 'SUDOKU') {
    const n = webData('sudoku').solved;
    return Number.isInteger(n) && n > 0 ? ['task_alt', String(n), `${n} ${n === 1 ? 'puzzle' : 'puzzles'} solved`] : null;
  }
  if (PUZZLES.includes(type)) {
    const daily = (webData(type.toLowerCase()).daily || {})[todayEpochDay()];
    return daily && Number.isFinite(daily.ms) ? ['check_circle', 'Solved today', 'Today’s puzzle solved'] : null;
  }
  const best = topScore(type);
  return best === null ? null : ['emoji_events', formatNumber(best), `Your best: ${formatNumber(best)}`];
}
document.querySelectorAll('[data-best]').forEach((chip) => {
  const badge = cardBadge(chip.dataset.best);
  if (badge) {
    chip.textContent = '';
    chip.append(icon(badge[0]), badge[1]);
    chip.setAttribute('aria-label', badge[2]);
    chip.hidden = false;
  }
});

// Category filter on /play/.
const filters = document.querySelector('[data-filters]');
const grid = document.querySelector('[data-game-grid]');
if (filters && grid) {
  filters.hidden = false;
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    filters.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const cat = btn.dataset.filter;
    grid.querySelectorAll('[data-category]').forEach((card) => { card.hidden = !!cat && card.dataset.category !== cat; });
    // The "Keep playing" decoration only fills the gap left by the full list.
    const deco = grid.querySelector('[data-grid-deco]');
    if (deco) deco.hidden = !!cat;
  });
}

// Daily card (Home and /play/): today's date, and once today's word is played, the result plus a countdown
// to the next word. It reads Word Detective's saved days (the Daily Challenge is its daily word).
const dailyCards = document.querySelectorAll('[data-daily-card]');
if (dailyCards.length) {
  const today = todayEpochDay();
  const days = webData('detective').days;
  const day = days && typeof days === 'object' && !Array.isArray(days) ? days[today] : null;
  const done = day && (day.done === 'won' || day.done === 'lost') ? day.done : null;
  const guesses = done && Array.isArray(day.guesses) ? day.guesses.length : 0;
  const dateText = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  dailyCards.forEach((card) => {
    const part = (sel) => card.querySelector(sel);
    part('[data-daily-date]').textContent = dateText;
    if (done) {
      // The result replaces the date, and the countdown to the next word shows.
      const donePill = part('[data-daily-done]');
      donePill.lastChild.textContent = done === 'won' ? `Solved today in ${guesses}/6` : 'Played today · X/6';
      donePill.hidden = false;
      part('[data-daily-today]').hidden = true;
      part('[data-daily-cta] span').textContent = 'View today’s result';
    }
  });
  // The page ships with "New word at midnight" so crawlers and no-JS visitors never see a placeholder;
  // with JavaScript it becomes a live countdown to the viewer's local midnight.
  const clocks = [...document.querySelectorAll('[data-countdown-line]')].map((el) => {
    const clock = document.createElement('span');
    clock.className = 'countdown';
    el.textContent = 'New word in ';
    el.append(clock);
    return clock;
  });
  const tick = () => {
    clocks.forEach((el) => { el.textContent = untilMidnight(); });
    if (todayEpochDay() !== today) location.reload();
  };
  tick();
  setInterval(tick, 1000);
}

// AdSense: request each manual unit once per page load, never again. Ads are optional; nothing waits on them,
// and if adsbygoogle.js is blocked the loader adds html.ads-off, which hides the empty slots.
document.querySelectorAll('ins.adsbygoogle:not([data-adsbygoogle-status])').forEach(() => {
  try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ads unavailable */ }
});

// Firebase Analytics starts once the page is idle, so it never delays the page or the games.
if ('requestIdleCallback' in window) requestIdleCallback(() => initAnalytics(), { timeout: 3000 });
else setTimeout(initAnalytics, 1500);
