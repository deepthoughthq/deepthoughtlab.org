/* Deep Thought Lab · newsletter pop-up. No dependencies, no network calls.
   Shows once, after the reader has scrolled about half a page or moves to leave (desktop),
   never before 8 seconds. Closing it keeps it away for 30 days; signing up keeps it away for good.
   The only thing stored is a date in this browser (localStorage), the same way the theme choice is kept. */
(function () {
  'use strict';
  var d = document;
  var pop = d.querySelector('[data-nl-pop]');
  var KEY_CLOSED = 'dtl-nl-closed', KEY_JOINED = 'dtl-nl-joined', DAYS = 30;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Any signup form on the page: remember the reader joined.
  Array.prototype.forEach.call(d.querySelectorAll('[data-nl-form]'), function (f) {
    f.addEventListener('submit', function () { set(KEY_JOINED, String(Date.now())); });
  });
  if (!pop) return;

  var force = /[?&]nlpop=1\b/.test(location.search);
  var closedAt = Number(get(KEY_CLOSED) || 0);
  if (!force && (get(KEY_JOINED) || (closedAt && Date.now() - closedAt < DAYS * 864e5))) return;

  var shown = false, ready = force, last = null;
  function halfway() { var h = d.documentElement.scrollHeight - innerHeight; return h > 0 && scrollY / h > 0.5; }
  // If the reader already went past halfway before 8 seconds, open as soon as the 8 seconds are up.
  setTimeout(function () { ready = true; if (halfway()) open(); }, 8000);

  function open() {
    if (shown || !ready) return;
    shown = true; last = d.activeElement;
    pop.hidden = false;
    requestAnimationFrame(function () { pop.classList.add('is-open'); });
    var input = pop.querySelector('input[type=email]');
    // On phones the sign-up rises from the bottom as a sheet; do not pop the keyboard open.
    if (sheet()) { pop.querySelector('.nlpop__dialog').setAttribute('aria-modal', 'false'); }
    else if (input) input.focus({ preventScroll: true });
    d.addEventListener('keydown', onKey);
  }
  function sheet() { return window.matchMedia('(max-width: 640px)').matches; }
  function close() {
    pop.classList.remove('is-open'); pop.hidden = true;
    set(KEY_CLOSED, String(Date.now()));
    d.removeEventListener('keydown', onKey);
    if (last && last.focus) last.focus({ preventScroll: true });
  }
  function onKey(e) {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { // keep focus inside the dialog
      var f = pop.querySelectorAll('button, input, a[href]');
      var first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && d.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  }
  Array.prototype.forEach.call(pop.querySelectorAll('[data-nl-close]'), function (b) { b.addEventListener('click', close); });

  // Swipe the sheet down to close it (phones).
  var dlg = pop.querySelector('.nlpop__dialog'), y0 = null, dy = 0;
  dlg.addEventListener('touchstart', function (e) {
    if (!sheet() || e.target.closest('input, button')) return;
    y0 = e.touches[0].clientY; dy = 0; dlg.style.transition = 'none';
  }, { passive: true });
  dlg.addEventListener('touchmove', function (e) {
    if (y0 === null) return;
    dy = Math.max(0, e.touches[0].clientY - y0); dlg.style.transform = 'translateY(' + dy + 'px)';
  }, { passive: true });
  dlg.addEventListener('touchend', function () {
    if (y0 === null) return;
    dlg.style.transition = ''; dlg.style.transform = ''; y0 = null;
    if (dy > 80) close();
  });

  if (force) { open(); return; }
  window.addEventListener('scroll', function () {
    if (halfway()) open();
  }, { passive: true });
  d.addEventListener('mouseout', function (e) { if (!e.relatedTarget && e.clientY <= 0) open(); });
})();
