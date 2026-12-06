/* Question Engine v0 · self-check edition.
   Everything runs in the browser. Nothing typed here leaves the page. */
(function () {
  'use strict';
  var d = document;
  var root = d.querySelector('[data-engine]');
  if (!root) return;

  var KEY = 'dtl.engine.v0';
  var input = root.querySelector('[data-engine-input]');
  var criteria = root.querySelectorAll('[data-criterion]');
  var traps = root.querySelectorAll('[data-trap]');
  var numEl = root.querySelector('[data-score]');
  var meter = root.querySelectorAll('[data-meter] i');
  var verdictEl = root.querySelector('[data-verdict]');
  var echoEl = root.querySelector('[data-echo]');
  var hintsEl = root.querySelector('[data-hints]');
  var historyEl = root.querySelector('[data-history]');
  var emptyEl = root.querySelector('[data-history-empty]');
  var clearBtn = root.querySelector('[data-history-clear]');

  function count(list) { var c = 0; for (var i = 0; i < list.length; i++) if (list[i].checked) c++; return c; }

  // Every question starts at 2. Each criterion adds 1, each trap takes 1 away. Range 1 to 10.
  function score() { return Math.max(1, Math.min(10, 2 + count(criteria) - count(traps))); }

  function verdict(s) {
    var k = s <= 3 ? 'low' : s <= 6 ? 'mid' : s <= 8 ? 'high' : 'top';
    return root.getAttribute('data-verdict-' + k);
  }

  var RX = {
    why: /^\s*why\b|(^|\s)왜(\s|$)/i,
    closedEn: /^\s*(is|are|am|was|were|do|does|did|can|could|should|would|will|have|has|had|isn't|aren't|don't|doesn't|can't)\b/i,
    openKo: /(무엇|뭐|뭘|어떻게|어떤|어느|왜|언제|어디|누구|누가|얼마|몇|무슨)/,
    hangul: /[가-힣]/,
    absolute: /\b(always|never|nothing|everyone|no one|nobody|impossible|only me)\b|항상|맨날|절대|도저히|나만|밖에|불가능/i
  };

  function hints(text) {
    var out = [];
    var t = text.trim();
    if (!t) return out;
    if (!/[?？]\s*$/.test(t)) out.push('statement');
    if (RX.why.test(t)) out.push('why');
    var closed = RX.hangul.test(t) ? (/[?？]\s*$/.test(t) && !RX.openKo.test(t)) : RX.closedEn.test(t);
    if (closed) out.push('closed');
    if (RX.absolute.test(t)) out.push('absolute');
    return out;
  }

  function render() {
    var s = score();
    numEl.textContent = s;
    for (var i = 0; i < meter.length; i++) meter[i].className = i < s ? 'on' : '';
    var text = input.value.trim();
    verdictEl.textContent = text ? verdict(s) : root.getAttribute('data-verdict-empty');
    echoEl.textContent = text;
    echoEl.hidden = !text;
    var hs = hints(text);
    hintsEl.textContent = '';
    for (var h = 0; h < hs.length; h++) {
      var p = d.createElement('p');
      p.className = 'hint';
      p.textContent = root.getAttribute('data-hint-' + hs[h]);
      hintsEl.appendChild(p);
    }
  }

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, 20))); } catch (e) {} }

  function renderHistory() {
    var list = load();
    historyEl.textContent = '';
    emptyEl.hidden = list.length > 0;
    clearBtn.hidden = list.length === 0;
    for (var i = 0; i < list.length; i++) {
      var li = d.createElement('li');
      li.className = 'history__item';
      var s = d.createElement('span'); s.className = 'history__s'; s.textContent = list[i].s + '/10';
      var q = d.createElement('span'); q.textContent = list[i].q;
      li.appendChild(s); li.appendChild(q);
      historyEl.appendChild(li);
    }
  }

  function keep() {
    var text = input.value.trim();
    if (!text) return;
    var list = load();
    if (list.length && list[0].q === text) list.shift();
    list.unshift({ q: text, s: score(), t: Date.now() });
    save(list);
    renderHistory();
  }

  function reset() {
    for (var i = 0; i < criteria.length; i++) criteria[i].checked = false;
    for (var j = 0; j < traps.length; j++) traps[j].checked = false;
  }

  input.addEventListener('input', render);
  root.addEventListener('change', function (e) {
    if (e.target.matches('[data-criterion], [data-trap]')) render();
  });

  var saveBtn = root.querySelector('[data-keep]');
  if (saveBtn) saveBtn.addEventListener('click', keep);

  var rewriteBtns = root.querySelectorAll('[data-rewrite-go]');
  for (var b = 0; b < rewriteBtns.length; b++) {
    rewriteBtns[b].addEventListener('click', function (e) {
      var field = e.currentTarget.parentNode.querySelector('[data-rewrite]');
      var next = field.value.trim();
      if (!next) { field.focus(); return; }
      keep();
      input.value = next;
      field.value = '';
      reset();
      render();
      root.querySelector('[data-step="2"]').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  clearBtn.addEventListener('click', function () { save([]); renderHistory(); });

  render();
  renderHistory();
})();
