/* 30-Day Question Diary · progress is kept in this browser only. */
(function () {
  'use strict';
  var d = document;
  var root = d.querySelector('[data-diary]');
  if (!root) return;

  var KEY = 'dtl.diary.v1';
  var boxes = root.querySelectorAll('[data-day]');
  var bar = root.querySelector('[data-progress-bar]');
  var text = root.querySelector('[data-progress-text]');
  var template = root.getAttribute('data-progress-template');

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }

  function render() {
    var done = 0;
    for (var i = 0; i < boxes.length; i++) if (boxes[i].checked) done++;
    bar.style.width = (done / boxes.length * 100) + '%';
    text.textContent = template.replace('{n}', done);
  }

  var saved = load();
  for (var i = 0; i < boxes.length; i++) {
    boxes[i].checked = saved.indexOf(+boxes[i].getAttribute('data-day')) !== -1;
  }

  root.addEventListener('change', function (e) {
    if (!e.target.matches('[data-day]')) return;
    var list = [];
    for (var j = 0; j < boxes.length; j++) if (boxes[j].checked) list.push(+boxes[j].getAttribute('data-day'));
    save(list);
    render();
  });

  var resetBtn = root.querySelector('[data-diary-reset]');
  if (resetBtn) resetBtn.addEventListener('click', function () {
    for (var j = 0; j < boxes.length; j++) boxes[j].checked = false;
    save([]);
    render();
  });

  var printBtn = root.querySelector('[data-print]');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  render();
})();
