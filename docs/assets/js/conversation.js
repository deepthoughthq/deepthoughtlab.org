/* Deep Thought Lab · Open Conversations: pick a side, add a few words, read what others wrote.
   Talks only to the lab's own server (api.deepthoughtlab.org). Without JavaScript the buttons stay email links. */
(function () {
  'use strict';
  var d = document, box = d.querySelector('[data-conv]');
  if (!box) return;
  var slug = box.getAttribute('data-conv'), API = 'https://api.deepthoughtlab.org/replies', KEY = 'dtl-conv-' + slug;
  var LABEL = { agree: 'I agree', disagree: 'I disagree', unsure: 'Not sure' };
  var ASK = { agree: 'What makes you agree?', disagree: 'What makes you disagree?', unsure: 'What are you still weighing?' };
  var q = function (s) { return box.querySelector(s); };
  var form = q('form'), status = q('[data-status]'), tally = q('[data-tally]'), listEl = q('[data-list]'), send = form.querySelector('button');
  var me = {};
  try { me = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  // randomUUID also keeps the reader anonymous: it means nothing outside this one conversation.
  if (!me.id) me.id = crypto.randomUUID();
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch (e) {} }

  var btns = Array.prototype.map.call(box.querySelectorAll('[data-stance]'), function (a) {
    var b = d.createElement('button');
    b.type = 'button'; b.className = 'btn btn--ghost btn--small'; b.textContent = a.textContent;
    b.setAttribute('data-stance', a.getAttribute('data-stance'));
    b.addEventListener('click', function () { choose(b.getAttribute('data-stance')); });
    a.replaceWith(b);
    return b;
  });
  q('[data-nojs]').remove();
  q('[data-js]').hidden = false;

  function paint() {
    btns.forEach(function (b) {
      var on = b.getAttribute('data-stance') === me.stance;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('btn--primary', on); b.classList.toggle('btn--ghost', !on);
      b.disabled = Boolean(me.sent);
    });
    form.hidden = !me.stance || Boolean(me.sent);
    if (me.stance) q('[data-ask]').textContent = ASK[me.stance];
  }
  function post(extra) {
    return fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ c: slug, id: me.id, stance: me.stance }, extra)) })
      .then(function (r) { if (!r.ok && r.status !== 409) throw new Error(r.status); });
  }
  function choose(stance) {
    me.stance = stance; paint(); status.textContent = '';
    form.elements.text.focus({ preventScroll: true });
    post().then(function () { keep(); return load(); }).catch(function () { status.textContent = 'Your choice did not reach us. You can still write below, or try again.'; });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, text = f.text.value.trim();
    if (!text) { f.text.focus(); return; }
    send.disabled = true; status.textContent = 'Sending…';
    post({ text: text, name: f.name.value, website: f.website.value }).then(function () {
      me.sent = true; keep(); paint();
      status.textContent = 'Thank you. We read every reply before it appears here.';
      q('[data-next]').hidden = false;
      return load();
    }).catch(function () {
      status.textContent = 'That did not go through. Your words are still in the box. Try again, or email hello@deepthoughtlab.org.';
    }).then(function () { send.disabled = false; });
  });

  function el(tag, cls, text) { var n = d.createElement(tag); n.className = cls; n.textContent = text; return n; }
  function load() {
    return fetch(API + '?c=' + encodeURIComponent(slug)).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (data) {
      var c = data.counts, n = c.agree + c.disagree + c.unsure;
      // Numbers appear only after you choose, so the crowd does not choose for you.
      tally.textContent = !me.stance || !n ? '' : n === 1 ? 'You are the first to answer.' : 'So far: ' + c.agree + ' agree, ' + c.disagree + ' disagree, ' + c.unsure + ' not sure.';
      listEl.replaceChildren.apply(listEl, data.replies.map(function (r) {
        var li = el('li', 'conv__reply', '');
        li.append(el('span', 'conv__who', LABEL[r.stance] || ''), el('p', '', r.text), el('span', 'conv__by', (r.name || 'Anonymous') + ', ' + new Date(r.created + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })));
        return li;
      }));
      q('[data-empty]').hidden = data.replies.length > 0;
    }).catch(function () { q('[data-empty]').textContent = 'Replies could not be loaded just now.'; });
  }
  paint();
  if (me.sent) status.textContent = 'You have answered this one. Thank you.';
  load();
})();
