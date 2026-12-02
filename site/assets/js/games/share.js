/**
 * The share window for results (Word Detective, the Daily Challenge and the daily puzzles). Instead of copying
 * silently, it opens a dialog that shows exactly what will be shared, with a big Copy button that visibly
 * confirms ("Copied!" plus a toast), the device's own share sheet where there is one, and one-tap
 * WhatsApp, X and Telegram links. If the clipboard is blocked, the text is selected so it can be copied by hand.
 */
import { h, icon } from '../lib/dom.js';
import { logAnalyticsEvent } from '../lib/analytics.js';

/** A short "Copied!" note at the bottom of the screen, so a copy is never silent. */
export function toast(text) {
  document.querySelectorAll('.share-toast').forEach((el) => el.remove());
  const el = h('div.share-toast', { role: 'status' }, icon('check_circle'), h('span', {}, text));
  document.body.append(el);
  requestAnimationFrame(() => el.classList.add('in'));
  setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 300); }, 2200);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) { /* blocked: fall back below */ }
  return false;
}

/**
 * Opens the share window. [text] is the full message (it ends with [url]); [title] heads the dialog;
 * [game] names the game in analytics; [note] is a line under the preview, e.g. "No spoilers: …".
 */
export function openShare({ title = 'Share your result', text, url, game, note = null }) {
  const message = text;
  const preview = h('pre.share-preview', { tabindex: '0', 'aria-label': 'What will be shared' }, message);
  const status = h('p.share-status', { 'aria-live': 'polite' });

  const copyLabel = h('span', {}, 'Copy result');
  const copyBtn = h('button.btn.btn-primary.share-copy', { type: 'button' }, icon('content_copy'), copyLabel);
  let resetTimer = null;
  copyBtn.addEventListener('click', async () => {
    const ok = await copyText(message);
    logAnalyticsEvent('share', { method: ok ? 'copy' : 'copy_manual', content_type: game });
    if (ok) {
      copyBtn.classList.add('done');
      copyBtn.replaceChildren(icon('check'), h('span', {}, 'Copied!'));
      status.textContent = 'Copied. Paste it in any chat or post.';
      toast('Result copied, paste it anywhere');
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { copyBtn.classList.remove('done'); copyBtn.replaceChildren(icon('content_copy'), copyLabel); }, 2500);
    } else {
      // No clipboard access: select the text so Ctrl+C / long-press copy works straight away.
      const range = document.createRange();
      range.selectNodeContents(preview);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      preview.focus();
      status.textContent = 'Your browser blocked copying. The text is selected: press Ctrl+C (or long-press and choose Copy).';
    }
  });

  const encoded = encodeURIComponent(message);
  const link = (cls, label, href, method) => h(`a.share-app.${cls}`, {
    href, target: '_blank', rel: 'noopener noreferrer',
    onclick: () => logAnalyticsEvent('share', { method, content_type: game }),
  }, h('span.share-app-dot', { 'aria-hidden': 'true' }, label[0]), h('span', {}, label));
  const apps = h('div.share-apps', {},
    link('wa', 'WhatsApp', `https://wa.me/?text=${encoded}`, 'whatsapp'),
    link('x', 'X', `https://twitter.com/intent/tweet?text=${encoded}`, 'x'),
    link('tg', 'Telegram', `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(message.replace(url, '').trim())}`, 'telegram'));

  const canNative = typeof navigator.share === 'function' && (!navigator.canShare || navigator.canShare({ text: message }));
  const nativeBtn = canNative ? h('button.btn.btn-secondary', {
    type: 'button',
    onclick: async () => {
      try {
        await navigator.share({ text: message });
        logAnalyticsEvent('share', { method: 'native', content_type: game });
        close();
        toast('Shared!');
      } catch (e) { /* closed the share sheet */ }
    },
  }, icon('share'), h('span', {}, 'More apps…')) : null;

  const dialog = h('dialog.share-dialog', { 'aria-labelledby': 'share-title' },
    h('div.share-head', {},
      h('span.share-head-icon', {}, icon('share')),
      h('h2#share-title', {}, title),
      h('button.share-close', { type: 'button', 'aria-label': 'Close', onclick: () => close() }, icon('close'))),
    preview,
    note ? h('p.share-note', {}, note) : null,
    copyBtn,
    status,
    h('p.share-label', {}, 'Or send it with'),
    apps,
    nativeBtn);

  function close() {
    if (dialog.open) dialog.close();
  }
  dialog.addEventListener('close', () => setTimeout(() => dialog.remove(), 0));
  // A click on the dimmed backdrop (outside the card) closes it.
  dialog.addEventListener('click', (e) => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) close();
  });
  document.body.append(dialog);
  if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  copyBtn.focus();
  logAnalyticsEvent('share_open', { content_type: game });
  return dialog;
}
