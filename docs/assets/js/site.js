/* Deep Thought Lab · shared behaviour. No dependencies, no network calls. */
(function () {
  'use strict';
  var d = document;
  var lang = d.documentElement.lang === 'ko' ? 'ko' : 'en';
  var body = d.body;

  // Mobile navigation
  var toggle = d.querySelector('[data-nav-toggle]');
  var nav = d.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Colour theme: follows the system until the visitor picks one; the choice stays in this browser only.
  var themeBtn = d.querySelector('[data-theme-toggle]');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var root = d.documentElement;
      var cur = root.getAttribute('data-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('dtl-theme', next); } catch (e) {}
    });
  }

  // The weekly schedule runs on Korea Standard Time (UTC+9).
  function todayKST() {
    var now = new Date();
    var k = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    return k.getFullYear() + '-' + pad(k.getMonth() + 1) + '-' + pad(k.getDate());
  }

  function formatDate(iso) {
    var p = iso.split('-');
    var date = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    try {
      return new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-GB', {
        day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
      }).format(date);
    } catch (e) { return iso; }
  }

  var Q = window.DTL_QUESTIONS || [];
  if (!Q.length) return;

  var today = todayKST();
  var current = 0; // 0 = the series has not started yet
  for (var i = 0; i < Q.length; i++) { if (Q[i].d <= today) current = Q[i].n; }

  // Question list: mark each row as asked, this week or upcoming.
  var rows = d.querySelectorAll('[data-q]');
  for (var r = 0; r < rows.length; r++) {
    var n = +rows[r].getAttribute('data-q');
    var state = n < current ? 'past' : n === current ? 'now' : 'next';
    rows[r].setAttribute('data-state', state);
    var label = rows[r].querySelector('[data-q-state]');
    if (label) {
      var hasCard = rows[r].hasAttribute('data-card');
      label.textContent = state === 'now' ? body.getAttribute('data-l-now')
        : state === 'next' ? body.getAttribute('data-l-next')
        : body.getAttribute(hasCard ? 'data-l-published' : 'data-l-past');
    }
  }

  // Home page: show the current week's question.
  var card = d.querySelector('[data-week]');
  if (card) {
    var q = Q[(current || 1) - 1];
    var set = function (sel, text) { var el = card.querySelector(sel); if (el) el.textContent = text; };
    set('[data-week-badge]', current ? body.getAttribute('data-l-now') : body.getAttribute('data-l-starts'));
    set('[data-week-n]', body.getAttribute('data-l-count').replace('{n}', q.n));
    set('[data-week-date]', formatDate(q.d));
    var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    set('[data-week-chapter]', (window.DTL_CHAPTERS || [])[q.c - 1] ? ROMAN[q.c - 1] + ' · ' + window.DTL_CHAPTERS[q.c - 1][lang] : '');
    set('[data-week-q]', q[lang]);
    var link = card.querySelector('[data-week-link]');
    if (link) {
      var base = link.getAttribute('data-base');
      var num = (q.n < 10 ? '0' : '') + q.n;
      link.setAttribute('href', q.card ? base + num + '/' : base + '#q' + num);
      var linkText = link.querySelector('[data-week-link-text]');
      if (linkText) linkText.textContent = body.getAttribute(q.card ? 'data-l-open' : 'data-l-list');
    }
  }
})();
