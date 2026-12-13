// Deep Thought Lab · static site generator.
// No dependencies. Run:  node src/build.mjs   → writes the site to ./docs
//
// Content lives in src/content/ (en.mjs, ko.mjs, questions.json).
// Styles, scripts, fonts and images live in src/static/ and are copied as they are.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import en from './content/en.mjs';
import ko from './content/ko.mjs';

const SRC = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(SRC, '..', 'docs');
const SITE_URL = 'https://deepthoughtlab.org';
const EMAIL = 'hello@deepthoughtlab.org';
// Only the 404 page needs absolute paths. Use BASE_PATH=/repo-name/ when the site
// is served from a project path instead of the domain root.
const BASE_PATH = process.env.BASE_PATH || '/';
// PREVIEW=1 keeps a preview copy (for example on github.io) out of search engines.
const PREVIEW = process.env.PREVIEW === '1';
// Languages to publish. English only for now; the Korean pack (content/ko.mjs) is kept for later: LANGS=en,ko
const LANGS = (process.env.LANGS || 'en').split(',').map((s) => s.trim()).filter((l) => l === 'en' || l === 'ko');
const MULTI = LANGS.length > 1;
// Payment link for the support page (Stripe). Without it, the page and its footer link are not built.
const SUPPORT_URL = process.env.SUPPORT_URL || '';
// Newsletter signup endpoint (a plain HTML form POST, e.g. Buttondown embed-subscribe). Without it, the home page keeps RSS + email only.
const NEWSLETTER_ACTION = process.env.NEWSLETTER_ACTION || '';
// Which service receives the form: 'kit' (field email_address) or 'buttondown' (field email + embed=1).
const NL_PROVIDER = process.env.NEWSLETTER_PROVIDER === 'buttondown' ? 'buttondown' : 'kit';
const NL_FIELD = NL_PROVIDER === 'buttondown' ? 'email' : 'email_address';
const NL = Boolean(NEWSLETTER_ACTION);
// Kit form per spot, so we can see which spot brings readers. Use NEWSLETTER_ACTION=https://app.kit.com/forms/{id}/subscriptions
const KIT_FORMS = { 'nlpop-email': '10322606', 'follow-email': '10322608', 'strip-email': '10322608', 'card-email': '10322609', 'page-email': '10322611', 'letter-email': '10322611' };
const nlAction = (id) => NEWSLETTER_ACTION.replace('{id}', KIT_FORMS[id] || KIT_FORMS['page-email']);

const L = { en, ko };
const questions = JSON.parse(fs.readFileSync(path.join(SRC, 'content', 'questions.json'), 'utf8'));
// Letters: the full text lives only in subscribers' inboxes. The site shows a teaser, and only from the send date
// (LETTERS_PREVIEW=1 shows future ones for local review).
const LETTERS = JSON.parse(fs.readFileSync(path.join(SRC, 'content', 'letters.json'), 'utf8'));
const LETTER_OPEN_DAYS = 28; // full text opens to everyone 4 weeks after the send date (subscribers get it first)
const letterBody = (l) => {
  const f = path.join(SRC, 'content', 'letters', `${String(l.n).padStart(2, '0')}.md`);
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
};
// Tiny markdown for letters: ## heading, > quote, 1. list, - list, paragraphs (single newlines = <br>), **bold**, *em*.
function mdToHtml(md) {
  const e = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inl = (x) => e(x).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  return md.trim().split(/\n\s*\n/).map((b) => {
    const ls = b.split('\n');
    if (b.startsWith('## ')) return `<h2>${inl(b.slice(3))}</h2>`;
    if (ls.every((x) => x.startsWith('> '))) { const q = ls.map((x) => x.slice(2)); return `<blockquote><p>${inl(q[0])}</p>${q.slice(1).map((c) => `<cite>${inl(c)}</cite>`).join('')}</blockquote>`; }
    if (ls.every((x) => /^\d+\. /.test(x))) return `<ol>${ls.map((x) => `<li>${inl(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    if (ls.every((x) => x.startsWith('- '))) return `<ul>${ls.map((x) => `<li>${inl(x.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${ls.map(inl).join('<br>')}</p>`;
  }).join('\n');
}
const addDays = (iso, d) => new Date(Date.parse(iso + 'T00:00:00Z') + d * 864e5).toISOString().slice(0, 10);
const letterIsOpen = (l) => addDays(l.date, LETTER_OPEN_DAYS) <= TODAY && Boolean(letterBody(l));
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const PAGES = { home: '', questions: 'questions/', engine: 'engine/', diary: 'diary/', experiments: 'experiments/', about: 'about/', support: 'support/', newsletter: 'newsletter/', nlThanks: 'newsletter/thanks/', nlConfirmed: 'newsletter/confirmed/', letters: 'letters/' };

// ---------- helpers ----------

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad2 = (n) => String(n).padStart(2, '0');
const prefix = (lang) => (lang === 'ko' ? 'ko/' : '');
const other = (lang) => (lang === 'ko' ? 'en' : 'ko');
const abs = (p) => `${SITE_URL}/${p}`;
const hasCard = (n) => Boolean(en.cards[n] && ko.cards[n]);
const cardPath = (n) => `questions/${pad2(n)}/`;
const chapterRange = (c) => {
  const qs = questions.filter((q) => q.chapter === c);
  return [qs[0].n, qs[qs.length - 1].n];
};

function todayKST() {
  const k = new Date(Date.now() + 9 * 3600 * 1000);
  return k.toISOString().slice(0, 10);
}
const TODAY = process.env.BUILD_TODAY || todayKST(); // BUILD_TODAY only for local previews
const CURRENT = questions.reduce((cur, q) => (q.date <= TODAY ? q.n : cur), 0);

function fmtDate(iso, lang, style = 'long') {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (lang === 'ko') return style === 'long' ? `${y}년 ${m}월 ${d}일` : `${y}. ${m}. ${d}`;
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: style === 'long' ? 'long' : 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

// The mark is a Q that opens into a ? (ring plus a wren-tail that settles into a dot). Colours come from CSS.
const MARK = (cls = 'brand__mark') =>
  `<svg class="${cls}" viewBox="28 22 164 164" fill="none" aria-hidden="true"><path class="mark__ring" d="M42,90 A58,58 0 1,1 100,148 A58,58 0 0,1 42,90" stroke="currentColor" stroke-width="14" stroke-linecap="round"/><path class="mark__tail" d="M132.71,116.35 C148.48,126.74 164.25,137.12 180.01,147.51 C186.95,153.75 187.52,160.1 181.72,166.54 C175.92,172.98 169.55,173.08 162.62,166.83 C150.64,152.23 138.66,137.64 126.69,123.04 C128.69,120.81 130.7,118.58 132.71,116.35 Z"/></svg>`;
const ARROW = `<svg class="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Newsletter signup form. Plain HTML POST: no third-party script is loaded on the lab's pages.
const signupForm = (f, { id, variant = 'inline', button } = {}) => `<form class="nlform nlform--${variant}" action="${esc(nlAction(id))}" method="post" data-nl-form>
  <label class="visually-hidden" for="${id}">${esc(f.label)}</label>
  <input id="${id}" class="nlform__input" type="email" name="${NL_FIELD}" required autocomplete="email" placeholder="${esc(f.placeholder)}">${NL_PROVIDER === 'buttondown' ? '<input type="hidden" name="embed" value="1">' : ''}
  <button class="nlform__btn" type="submit">${esc(button || f.button)}</button>
</form>`;
const CLOSE_X = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`;
const DOWN = `<svg class="move__arrow" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M11 4v14M5.5 12.5 11 18l5.5-5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function heroArt() {
  // 42 ticks on the outer ring, one for each question. The first one is lit.
  let ticks = '';
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2 - Math.PI / 2;
    const r1 = 186, r2 = i === 0 ? 200 : 194;
    const x1 = (200 + r1 * Math.cos(a)).toFixed(1), y1 = (200 + r1 * Math.sin(a)).toFixed(1);
    const x2 = (200 + r2 * Math.cos(a)).toFixed(1), y2 = (200 + r2 * Math.sin(a)).toFixed(1);
    ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${i === 0 ? 2.4 : 1}" stroke-opacity="${i === 0 ? 1 : 0.35}" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 400 400" fill="none" aria-hidden="true">
  ${ticks}
  <circle cx="200" cy="200" r="150" stroke="currentColor" stroke-opacity=".22" stroke-dasharray="1.5 7"/>
  <circle cx="200" cy="200" r="104" stroke="currentColor" stroke-opacity=".3"/>
  <g class="orbit"><circle cx="200" cy="50" r="4.5" fill="currentColor"/></g>
  <g class="orbit orbit--2"><circle cx="304" cy="200" r="3.5" fill="currentColor" fill-opacity=".85"/></g>
  <g class="orbit orbit--3"><circle cx="94" cy="306" r="2.5" fill="currentColor" fill-opacity=".6"/></g>
  <g transform="translate(200 200) scale(.8) translate(-100 -107)"><path class="mark__ring" d="M42,90 A58,58 0 1,1 100,148 A58,58 0 0,1 42,90" stroke="currentColor" stroke-width="14" stroke-linecap="round"/><path class="mark__tail" fill="currentColor" d="M132.71,116.35 C148.48,126.74 164.25,137.12 180.01,147.51 C186.95,153.75 187.52,160.1 181.72,166.54 C175.92,172.98 169.55,173.08 162.62,166.83 C150.64,152.23 138.66,137.64 126.69,123.04 C128.69,120.81 130.7,118.58 132.71,116.35 Z"/></g>
</svg>`;
}

// ---------- layout ----------

function layout({ lang, sub, title, description, main, scripts = [], ogType = 'website' }) {
  const t = L[lang];
  const here = prefix(lang) + sub;
  const depth = here.split('/').filter(Boolean).length;
  const root = depth ? '../'.repeat(depth) : './';
  const to = (p) => root + p || './';
  const link = (id) => to(prefix(lang) + PAGES[id]);
  const alt = prefix(other(lang)) + sub;
  const nav = [...(NL && t.nav.newsletter ? ['newsletter'] : []), 'questions', 'engine', 'diary', 'experiments', 'about']
    .map((id) => {
      const current = sub === PAGES[id] || (id === 'questions' && sub.startsWith('questions/'));
      return `<li><a class="nav__link" href="${link(id)}"${current ? ' aria-current="page"' : ''}>${esc(t.nav[id])}</a></li>`;
    })
    .join('');
  const jsonld =
    sub === ''
      ? `\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Deep Thought Lab', url: SITE_URL + '/', email: EMAIL, description: en.site.description })}</script>`
      : '';

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">${PREVIEW ? '\n<meta name="robots" content="noindex, nofollow">' : ''}
<link rel="canonical" href="${abs(here)}">
${MULTI ? `<link rel="alternate" hreflang="en" href="${abs(sub)}">
<link rel="alternate" hreflang="ko" href="${abs('ko/' + sub)}">
<link rel="alternate" hreflang="x-default" href="${abs(sub)}">
` : ''}<link rel="alternate" type="application/rss+xml" title="${esc(t.ui.feedTitle)}" href="${abs(prefix(lang) + 'feed.xml')}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Deep Thought Lab">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(here)}">
<meta property="og:image" content="${abs('assets/img/og.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang === 'ko' ? 'ko_KR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f6f4ee" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f1514" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${to('assets/img/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${to('assets/img/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${to('assets/img/apple-touch-icon.png')}">
<link rel="preload" href="${to('assets/fonts/newsreader/newsreader-latin-opsz-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${to('assets/css/fonts.css')}">
<link rel="stylesheet" href="${to('assets/css/site.css')}">${jsonld}
</head>
<script>try{var t=localStorage.getItem("dtl-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>
<body data-l-now="${esc(t.ui.now)}" data-l-next="${esc(t.ui.next)}" data-l-past="${esc(t.ui.past)}" data-l-published="${esc(t.ui.published)}" data-l-starts="${esc(t.ui.starts)}" data-l-count="${esc(t.ui.count)}" data-l-open="${esc(t.ui.open)}" data-l-list="${esc(t.ui.list)}">
<a class="skip" href="#main">${esc(t.ui.skip)}</a>
<header class="site-header">
  <div class="container site-header__inner">
    <a class="brand" href="${link('home')}" aria-label="Deep Thought Lab">${MARK()}<span>Deep Thought Lab</span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${esc(t.ui.menu)}" data-nav-toggle>
      <svg class="bars" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M3 7h16M3 15h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      <svg class="x" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M5 5l12 12M17 5 5 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
    </button>
    <nav class="nav" id="site-nav" aria-label="${lang === 'ko' ? '주 메뉴' : 'Primary'}">
      <ul class="nav__list">${nav}</ul>
      <button class="theme-btn" type="button" data-theme-toggle aria-label="${esc(t.ui.theme)}" title="${esc(t.ui.theme)}"><svg class="moon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>
      ${MULTI ? `<a class="nav__lang" href="${to(alt)}" lang="${other(lang)}" hreflang="${other(lang)}">${esc(t.otherLangLabel)}</a>` : ''}
    </nav>
  </div>
</header>
<main id="main">
${main({ t, lang, to, link, root })}
</main>
<footer class="site-footer">
  <div class="container">
    <div class="site-footer__top">
      <div class="site-footer__brand">
        <a class="brand" href="${link('home')}">${MARK()}<span>Deep Thought Lab</span></a>
        <p class="site-footer__tag">${esc(t.site.tagline)}</p>
      </div>
      <div>
        <h3>${esc(t.footer.explore)}</h3>
        <ul>
          <li><a href="${link('questions')}">${esc(t.nav.questions)}</a></li>
          <li><a href="${link('engine')}">${esc(t.nav.engine)}</a></li>
          <li><a href="${link('diary')}">${esc(t.nav.diary)}</a></li>
          <li><a href="${link('experiments')}">${esc(t.nav.experiments)}</a></li>
        </ul>
      </div>
      <div>
        <h3>${esc(t.footer.lab)}</h3>
        <ul>
          <li><a href="${link('about')}">${esc(t.footer.charter)}</a></li>
          ${NL && t.newsletter ? `<li><a href="${link('newsletter')}">${esc(t.nav.newsletter)}</a></li>` : ''}
          <li><a href="${link('about')}#privacy">${esc(t.footer.privacy)}</a></li>
          ${SUPPORT_URL && t.support ? `<li><a href="${link('support')}">${esc(t.footer.support)}</a></li>` : ''}
          <li><a href="${to(prefix(lang) + 'feed.xml')}">${esc(t.footer.feed)}</a></li>
        </ul>
      </div>
      <div>
        <h3>${esc(t.footer.contact)}</h3>
        <ul>
          <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
          ${MULTI ? `<li><a href="${to(alt)}" lang="${other(lang)}" hreflang="${other(lang)}">${esc(t.otherLangLabel)}</a></li>` : ''}
        </ul>
      </div>
    </div>
    <div class="site-footer__bottom"><span>${esc(t.footer.rights)}</span><span>${esc(t.footer.promise)}</span></div>
  </div>
</footer>
${NL && t.newsletter && ![PAGES.newsletter, PAGES.nlThanks, PAGES.nlConfirmed].includes(sub) ? popup(t.newsletter) : ''}
${(NL && t.newsletter ? [...scripts, 'newsletter.js'] : scripts).map((s) => `<script src="${to('assets/js/' + s)}" defer></script>`).join('\n')}
</body>
</html>
`;
}

const pageHead = ({ eyebrow, h1, lead, meta = [] }) => `<section class="page-head">
  <div class="container">
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1 class="page-head__title">${esc(h1)}</h1>
    <p class="page-head__lead">${esc(lead)}</p>
    ${meta.length ? `<div class="page-head__meta">${meta.map((m) => `<span class="badge badge--plain">${esc(m)}</span>`).join('')}</div>` : ''}
  </div>
</section>`;

const sectionHead = ({ eyebrow, title, intro }) => `<div class="section__head">
      <p class="eyebrow">${esc(eyebrow)}</p>
      <div>
        <h2 class="section__title">${esc(title)}</h2>
        ${intro ? `<p class="section__intro">${esc(intro)}</p>` : ''}
      </div>
    </div>`;

// ---------- pages ----------

// FS-style pieces: a quiet pop-up with a faint close mark, a full-width band, and a slim strip.
function popup(n) {
  const p = n.popup;
  return `<div class="nlpop" data-nl-pop hidden>
  <div class="nlpop__backdrop" data-nl-close></div>
  <div class="nlpop__dialog" role="dialog" aria-modal="true" aria-labelledby="nlpop-title">
    <span class="nlpop__grip" aria-hidden="true"></span>
    <button class="nlpop__close" type="button" aria-label="${esc(p.close)}" data-nl-close>${CLOSE_X}</button>
    <h2 class="nlpop__title" id="nlpop-title">${esc(p.title)}</h2>
    ${p.lines.map((x) => `<p class="nlpop__line">${esc(x)}</p>`).join('')}
    ${signupForm(n.form, { id: 'nlpop-email', variant: 'stack', button: p.button })}
    <p class="nlpop__note">${esc(p.note)}</p>
    <button class="nlpop__later" type="button" data-nl-close>${esc(p.later || 'Not now')}</button>
  </div>
</div>`;
}

function nlBand(n, id) {
  const b = n.band;
  return `<section class="nlband">
  <div class="container nlband__inner">
    <div>
      <p class="eyebrow">${esc(b.eyebrow)}</p>
      <h2 class="nlband__title">${esc(b.title)}</h2>
    </div>
    <div>
      ${signupForm(n.form, { id, variant: 'inline' })}
      <p class="nlband__note">${esc(b.note)}</p>
    </div>
  </div>
</section>`;
}

function home(lang) {
  const t = L[lang];
  const h = t.home;
  const q = questions[(CURRENT || 1) - 1];
  return layout({
    lang,
    sub: '',
    title: h.title,
    description: t.site.description,
    scripts: ['questions.js', 'site.js'],
    main: ({ to, link }) => `<section class="hero">
  <div class="container hero__inner">
    <div>
      <p class="eyebrow">${esc(h.hero.eyebrow)}</p>
      <h1 class="hero__title">${esc(h.hero.title1)} <em>${esc(h.hero.title2)}</em></h1>
      <p class="hero__lead">${esc(h.hero.lead)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="#this-week">${esc(h.hero.cta1)} ${ARROW}</a>
        <a class="btn btn--ghost" href="${link('about')}">${esc(h.hero.cta2)}</a>
      </div>
    </div>
    <div class="hero__art">${heroArt()}</div>
  </div>
  <div class="facts">
    <div class="container">
      <dl class="facts__list">
        ${h.facts.map(([n, label]) => `<div class="facts__item"><dt class="facts__num">${esc(n)}</dt><dd class="facts__label">${esc(label)}</dd></div>`).join('\n        ')}
      </dl>
    </div>
  </div>
</section>
${NL && t.newsletter ? `<section class="nlstrip">
  <div class="container nlstrip__inner">
    <div>
      <h2 class="nlstrip__title">${esc(t.newsletter.strip.title)}</h2>
      <p class="nlstrip__text">${esc(t.newsletter.strip.text)}</p>
    </div>
    <div>
      ${signupForm(t.newsletter.form, { id: 'strip-email', variant: 'inline' })}
      <p class="nlstrip__note"><strong>${esc(t.newsletter.strip.noteLead)}</strong> ${esc(t.newsletter.strip.note)}</p>
    </div>
  </div>
</section>` : ''}

<section class="section" id="this-week">
  <div class="container">
    <article class="qcard" data-week>
      <div class="qcard__meta">
        <span class="badge" data-week-badge>${esc(CURRENT ? t.ui.now : t.ui.starts)}</span>
        <span class="mono muted" data-week-n>${esc(t.ui.count.replace('{n}', q.n))}</span>
        <span class="mono muted" data-week-chapter>${ROMAN[q.chapter - 1]} · ${esc(t.chapters[q.chapter - 1].title)}</span>
        <span class="mono muted" data-week-date>${fmtDate(q.date, lang)}</span>
      </div>
      <h2 class="qcard__q" data-week-q>${esc(q[lang])}</h2>
      <div class="qcard__foot">
        <a class="link-arrow" href="${hasCard(q.n) ? link('questions') + pad2(q.n) + '/' : link('questions') + '#q' + pad2(q.n)}" data-week-link data-base="${link('questions')}"><span data-week-link-text>${esc(hasCard(q.n) ? t.ui.open : t.ui.list)}</span> ${ARROW}</a>
        <a class="link-arrow" href="${link('questions')}" style="color:var(--muted)">${esc(t.ui.all)}</a>
      </div>
    </article>
  </div>
</section>

<section class="section section--line">
  <div class="container">
    ${sectionHead(h.work)}
    <div class="pillars">
      ${h.work.items
        .map(
          (it, i) => `<article class="pillar">
        <span class="pillar__num">${pad2(i + 1)}</span>
        <h3 class="pillar__title">${esc(it.title)}</h3>
        <p class="pillar__text">${esc(it.text)}</p>
        <a class="link-arrow" href="${link(it.to)}">${esc(it.link)} ${ARROW}</a>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="container">
    ${sectionHead(h.method)}
    <div class="moves">
      ${h.method.moves
        .map(
          (m) => `<div class="move">
        <span class="move__k">${esc(m.k)}</span>
        <p class="move__before">${esc(m.before)}</p>
        ${DOWN}
        <p class="move__after">${esc(m.after)}</p>
      </div>`
        )
        .join('\n      ')}
    </div>
    <p class="moves__note">${esc(h.method.note)} <a class="link-arrow" href="${link('experiments')}#e1">${esc(h.method.noteLink)} ${ARROW}</a></p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(h.chapters)}
    <div class="chapters">
      ${t.chapters
        .map((c, i) => {
          const [a, b] = chapterRange(i + 1);
          return `<a class="chapter" data-ch="${i + 1}" href="${link('questions')}#chapter-${i + 1}">
        <span class="chapter__roman">${ROMAN[i]}</span>
        <h3 class="chapter__title">${esc(c.title)}</h3>
        <p class="chapter__text">${esc(c.text)}</p>
        <span class="chapter__range">${esc(h.chapters.range.replace('{a}', a).replace('{b}', b))}</span>
      </a>`;
        })
        .join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="container">
    ${sectionHead(h.beliefs)}
    <ol class="beliefs">
      ${h.beliefs.items.map(([text]) => `<li class="belief"><p class="belief__text">${esc(text)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(h.timeline)}
    <ol class="timeline">
      ${h.timeline.items
        .map(
          (it) => `<li class="tl${it.now ? ' tl--now' : ''}">
        <p class="tl__date">${esc(it.date)}</p>
        <h3 class="tl__title">${esc(it.title)}</h3>
        <p class="tl__text">${esc(it.text)}</p>
      </li>`
        )
        .join('\n      ')}
    </ol>
  </div>
</section>

${NL && t.newsletter ? nlBand(t.newsletter, 'follow-email') : `<section class="follow">
  <div class="container follow__inner">
    <div>
      <p class="eyebrow">${esc(h.follow.eyebrow)}</p>
      <h2 class="follow__title">${esc(h.follow.title)}</h2>
      <p class="follow__text">${esc(h.follow.text)}</p>
    </div>
    <div class="follow__actions">
      <a class="btn btn--primary" href="${to(prefix(lang) + 'feed.xml')}">${esc(h.follow.feed)} ${ARROW}</a>
      <a class="btn btn--ghost" href="mailto:${EMAIL}">${EMAIL}</a>
    </div>
  </div>
</section>`}`,
  });
}

function questionsPage(lang) {
  const t = L[lang];
  const p = t.questions;
  return layout({
    lang,
    sub: PAGES.questions,
    title: p.title,
    description: p.description,
    scripts: ['questions.js', 'site.js'],
    main: ({ link }) => `${pageHead(p)}
<div class="container">
  ${t.chapters
    .map((c, i) => {
      const rows = questions
        .filter((q) => q.chapter === i + 1)
        .map((q) => {
          const state = q.n < CURRENT ? 'past' : q.n === CURRENT ? 'now' : 'next';
          const label = state === 'now' ? t.ui.now : state === 'next' ? t.ui.next : hasCard(q.n) ? t.ui.published : t.ui.past;
          const extra = t.qnotes[q.n] || {};
          const text = hasCard(q.n) ? `<a href="${link('questions')}${pad2(q.n)}/">${esc(q[lang])}</a>` : esc(q[lang]);
          return `<li class="qrow" data-ch="${q.chapter}" id="q${pad2(q.n)}" data-q="${q.n}"${hasCard(q.n) ? ' data-card' : ''} data-state="${state}">
        <span class="qrow__n">Q${pad2(q.n)}</span>
        <h3 class="qrow__q">${text}${extra.tag ? ` <span class="qtag">${esc(extra.tag)}</span>` : ''}</h3>
        ${extra.note ? `<p class="qrow__note">${esc(extra.note)}</p>` : ''}
        <div class="qrow__side"><time class="qrow__date" datetime="${q.date}">${fmtDate(q.date, lang, 'short')}</time><span class="qstate" data-q-state>${esc(label)}</span></div>
      </li>`;
        })
        .join('\n      ');
      return `<section class="qchapter" data-ch="${i + 1}" id="chapter-${i + 1}" aria-labelledby="chapter-${i + 1}-title">
    <div class="qchapter__head">
      <p class="qchapter__roman">${ROMAN[i]}</p>
      <h2 class="qchapter__title" id="chapter-${i + 1}-title">${esc(c.title)}</h2>
      <p class="qchapter__text">${esc(c.text)}</p>
    </div>
    <ol class="qrows">
      ${rows}
    </ol>
  </section>`;
    })
    .join('\n  ')}
</div>
<div style="height:clamp(40px,6vw,80px)"></div>`,
  });
}

function cardPage(lang, n) {
  const t = L[lang];
  const c = t.cards[n];
  const q = questions[n - 1];
  const k = t.card.labels;
  const nextQ = questions[n];
  const block = (label, html) => `<div class="qblock"><div class="qblock__k">${esc(label)}</div><div class="qblock__v">${html}</div></div>`;
  return layout({
    lang,
    sub: cardPath(n),
    title: `Q${pad2(n)}. ${q[lang]} · Deep Thought Lab`,
    description: c.description,
    ogType: 'article',
    scripts: ['site.js'],
    main: ({ link }) => `<section class="qhero">
  <div class="container">
    <div class="qhero__crumbs">
      <a href="${link('questions')}">← ${esc(t.card.back)}</a>
      <span class="badge">${esc(t.ui.count.replace('{n}', n))}</span>
      <span class="badge badge--plain" data-ch="${q.chapter}">${ROMAN[q.chapter - 1]} · ${esc(t.chapters[q.chapter - 1].title)}</span>
      <span class="badge badge--plain"><time datetime="${q.date}">${fmtDate(q.date, lang)}</time></span>
    </div>
    <h1 class="qhero__q">${esc(q[lang])}</h1>
  </div>
</section>
<section class="section" style="padding-top:clamp(8px,2vw,24px)">
  <div class="container">
    <div class="qbody">
      ${block(k.why, c.why.map((p) => `<p>${esc(p)}</p>`).join(''))}
      ${block(
        k.rewrite,
        `<div class="rewrite">
          <div class="rewrite__row"><span class="score">${c.rewrite.before.s}/10</span><p class="big" style="color:var(--muted)">${esc(c.rewrite.before.q)}</p></div>
          <div class="rewrite__row"><span class="score score--high">${c.rewrite.after.s}/10</span><p class="big">${esc(c.rewrite.after.q)}</p></div>
        </div><p class="rules">${esc(c.rewrite.note)}</p>`
      )}
      ${block(k.experiment, c.experiment.map((p) => `<p>${esc(p)}</p>`).join(''))}
      ${block(k.alone, `<p class="big">${esc(c.alone)}</p>`)}
      ${block(k.together, `<p>${esc(c.together)}</p><p class="rules">${esc(t.card.rules)}</p>`)}
      ${block(k.source, `<p>${esc(c.source)}</p>`)}
    </div>
    <div class="qnav">
      <a class="link-arrow" href="${link('engine')}">${esc(t.card.scoreIt)} ${ARROW}</a>
      ${nextQ ? `<a class="link-arrow" href="${hasCard(nextQ.n) ? link('questions') + pad2(nextQ.n) + '/' : link('questions') + '#q' + pad2(nextQ.n)}" style="color:var(--muted)">${esc(t.card.next)}: Q${pad2(nextQ.n)} · ${fmtDate(nextQ.date, lang, 'short')} ${ARROW}</a>` : ''}
    </div>
  </div>
</section>
${NL && t.newsletter ? nlBand(t.newsletter, 'card-email') : ''}`,
  });
}

function enginePage(lang) {
  const t = L[lang];
  const p = t.engine;
  const step = (n, s) => `<div class="step__head"><span class="step__n">${pad2(n)}</span><h2 class="step__title">${esc(s.title)}</h2></div><p class="step__hint">${esc(s.hint)}</p>`;
  const attrs = [
    ...Object.entries(p.verdicts).map(([k, v]) => `data-verdict-${k}="${esc(v)}"`),
    ...Object.entries(p.hints).map(([k, v]) => `data-hint-${k}="${esc(v)}"`),
  ].join(' ');
  return layout({
    lang,
    sub: PAGES.engine,
    title: p.title,
    description: p.description,
    scripts: ['site.js', 'engine.js'],
    main: () => `${pageHead(p)}
<section class="section" style="padding-top:clamp(36px,5vw,64px)">
  <div class="container">
    <div class="engine" data-engine ${attrs}>
      <div>
        <div class="step" data-step="1">
          ${step(1, p.steps.s1)}
          <textarea class="field" rows="2" data-engine-input placeholder="${esc(p.steps.s1.placeholder)}" aria-label="${esc(p.steps.s1.title)}"></textarea>
          <div class="hints" data-hints aria-live="polite"></div>
        </div>
        <div class="step" data-step="2">
          ${step(2, p.steps.s2)}
          <div class="checks">
            ${p.criteria.map(([a, b]) => `<label class="check"><input type="checkbox" data-criterion><span><span class="check__t">${esc(a)}</span><span class="check__d">${esc(b)}</span></span></label>`).join('\n            ')}
          </div>
        </div>
        <div class="step" data-step="3">
          ${step(3, p.steps.s3)}
          <div class="checks">
            ${p.traps.map(([a, b]) => `<label class="check check--trap"><input type="checkbox" data-trap><span><span class="check__t">${esc(a)}</span><span class="check__d">${esc(b)}</span></span></label>`).join('\n            ')}
          </div>
        </div>
        <div class="step" data-step="4" style="border-bottom:0">
          ${step(4, p.steps.s4)}
          <div class="rewrites">
            ${p.rewrites.map(([a, b]) => `<div class="rw"><span class="rw__k">${esc(a)}</span><div class="rw__row"><input class="field" type="text" data-rewrite placeholder="${esc(b)}" aria-label="${esc(a)}"><button class="btn btn--ghost btn--small" type="button" data-rewrite-go>${esc(p.rewriteBtn)}</button></div></div>`).join('\n            ')}
          </div>
        </div>
      </div>
      <aside class="panel">
        <p class="panel__label">${esc(p.panel.label)}</p>
        <div class="panel__score" aria-live="polite"><span class="panel__num" data-score>2</span><span class="panel__den">/ 10</span></div>
        <div class="meter" data-meter aria-hidden="true">${'<i></i>'.repeat(10)}</div>
        <p class="panel__verdict" data-verdict>${esc(p.verdicts.empty)}</p>
        <p class="panel__q" data-echo hidden></p>
        <p class="panel__how">${esc(p.panel.how)}</p>
        <p style="margin-top:16px"><button class="btn btn--primary btn--small" type="button" data-keep>${esc(p.panel.keep)}</button></p>
        <div class="history">
          <div class="history__head"><span class="panel__label">${esc(p.panel.history)}</span><button class="textbtn" type="button" data-history-clear hidden>${esc(p.panel.clear)}</button></div>
          <p class="history__empty" data-history-empty>${esc(p.panel.empty)}</p>
          <ul class="history__list" data-history></ul>
        </div>
      </aside>
    </div>
    <p class="note">${p.note}</p>
  </div>
</section>`,
  });
}

function diaryPage(lang) {
  const t = L[lang];
  const p = t.diary;
  let day = 0;
  return layout({
    lang,
    sub: PAGES.diary,
    title: p.title,
    description: p.description,
    scripts: ['site.js', 'diary.js'],
    main: () => `${pageHead(p)}
<div data-diary data-progress-template="${esc(p.progress)}">
<section class="section" style="padding-bottom:0;padding-top:clamp(36px,5vw,64px)">
  <div class="container">
    <ol class="howto">
      ${p.howto.map(([a, b], i) => `<li class="howto__item"><span class="howto__n">${pad2(i + 1)}</span><p class="howto__t">${esc(a)}</p><p class="howto__d">${esc(b)}</p></li>`).join('\n      ')}
    </ol>
    <div class="progress">
      <div class="progress__bar"><i data-progress-bar></i></div>
      <span class="progress__text" data-progress-text>${esc(p.progress.replace('{n}', 0))}</span>
      <div class="progress__actions"><button class="textbtn" type="button" data-diary-reset>${esc(p.reset)}</button><button class="btn btn--ghost btn--small" type="button" data-print>${esc(p.print)}</button></div>
    </div>
  </div>
</section>
<div class="container">
  ${p.weeks
    .map(
      (w, i) => `<section class="dweek">
    <div>
      <p class="dweek__k">${esc(p.weekLabel.replace('{n}', i + 1))}</p>
      <h2 class="dweek__title">${esc(w.title)}</h2>
      <div class="dweek__task"><b>${esc(p.taskLabel)}</b>${esc(w.task)}</div>
    </div>
    <div>
      ${w.days
        .map((q) => {
          day += 1;
          return `<label class="day"><input type="checkbox" data-day="${day}"><span class="day__n">${esc(p.dayLabel)} ${pad2(day)}</span><span class="day__q">${esc(q)}${day === 27 ? ' *' : ''}</span></label>`;
        })
        .join('\n      ')}
      ${i === 3 ? `<p class="footnote">* ${esc(p.footnote)}</p>` : ''}
    </div>
  </section>`
    )
    .join('\n  ')}
</div>
</div>
<section class="closing">
  <div class="container">
    <p class="eyebrow">${esc(p.closing.eyebrow)}</p>
    <p class="closing__q">${esc(p.closing.q)}</p>
  </div>
</section>
<section class="section section--tint no-print">
  <div class="container">
    ${sectionHead(p.routine)}
    <div class="routine">
      ${[p.routine.morning, p.routine.evening].map(([k, list]) => `<div class="routine__card"><p class="routine__k">${esc(k)}</p><ol class="routine__list">${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('\n      ')}
    </div>
    <p class="note">${p.note}</p>
  </div>
</section>`,
  });
}

function experimentsPage(lang) {
  const t = L[lang];
  const p = t.experiments;
  const split = (s) => `<div class="split"><h2 class="split__title">${esc(s.title)}</h2><div class="split__body">${s.body.map((b) => `<p>${b}</p>`).join('')}</div></div>`;
  return layout({
    lang,
    sub: PAGES.experiments,
    title: p.title,
    description: p.description,
    scripts: ['site.js'],
    main: () => `${pageHead(p)}
<section class="section" style="padding-top:clamp(36px,5vw,64px)">
  <div class="container">
    <div class="exps">
      ${p.items
        .map(
          (e) => `<article class="exp" id="${e.id.toLowerCase()}">
        <div class="exp__top"><span class="exp__id">${e.id}</span><span class="badge${e.status === 'open' ? '' : ' badge--plain'}">${esc(p.status[e.status])}</span></div>
        <h2 class="exp__title">${esc(e.title)}</h2>
        <dl class="exp__dl">
          <div><dt>${esc(p.labels.claim)}</dt><dd>${esc(e.claim)}</dd></div>
          <div><dt>${esc(p.labels.method)}</dt><dd>${esc(e.method)}</dd></div>
          <div><dt>${esc(p.labels.measure)}</dt><dd>${esc(e.measure)}</dd></div>
          <div><dt>${esc(p.labels.when)}</dt><dd>${esc(e.when)}</dd></div>
        </dl>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>
<section class="section section--line"><div class="container">${split(p.report)}</div></section>
<section class="section section--line"><div class="container">${split({ ...p.check })}</div></section>`,
  });
}

function aboutPage(lang) {
  const t = L[lang];
  const p = t.about;
  return layout({
    lang,
    sub: PAGES.about,
    title: p.title,
    description: p.description,
    scripts: ['site.js'],
    main: () => `${pageHead(p)}
<section class="section">
  <div class="container">
    <p class="eyebrow">${esc(p.mission.eyebrow)}</p>
    <p class="mission" style="margin-top:20px">${esc(p.mission.text)}</p>
  </div>
</section>
<section class="section section--tint">
  <div class="container">
    ${sectionHead({ eyebrow: t.home.beliefs.eyebrow, title: t.home.beliefs.title, intro: t.home.beliefs.intro })}
    <ol class="beliefs">
      ${t.home.beliefs.items.map(([text]) => `<li class="belief"><p class="belief__text">${esc(text)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: p.promises.eyebrow, title: p.promises.title })}
    <div class="promises">
      ${p.promises.items.map(([a, b], i) => `<div class="promise"><span class="promise__n">${pad2(i + 1)}</span><h3 class="promise__t">${esc(a)}</h3><p class="promise__d">${esc(b)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
${p.sections
  .map(
    (s) => `<section class="section section--line" id="${s.id}" style="padding-block:clamp(44px,6vw,80px)">
  <div class="container">
    <div class="split">
      <h2 class="split__title">${esc(s.title)}</h2>
      <div class="split__body">${(s.body || []).map((b) => `<p>${b}</p>`).join('')}${s.list ? `<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
    </div>
  </div>
</section>`
  )
  .join('\n')}`,
  });
}

function newsletterPage(lang) {
  const t = L[lang];
  const n = t.newsletter;
  const p = n.page;
  return layout({
    lang,
    sub: PAGES.newsletter,
    title: p.title,
    description: p.description,
    scripts: ['site.js'],
    main: () => `<section class="nlpage">
  <div class="container nlpage__inner">
    <h1 class="nlpage__title">${esc(p.h1)}</h1>
    <div class="nlpage__body">
      <p class="nlpage__quote">${esc(p.quote)}</p>
      ${p.body.map((x) => `<p>${esc(x)}</p>`).join('')}
      ${signupForm(n.form, { id: 'page-email', variant: 'inline' })}
      <p class="nlpage__ps">${esc(p.ps)}</p>
    </div>
  </div>
</section>
<section class="section section--line nlinside">
  <div class="container">
    <div class="split">
      <h2 class="split__title">${esc(p.inside.title)}</h2>
      <div class="split__body">
        <ol class="nlinside__list">${p.inside.items.map(([k, v]) => `<li><strong>${esc(k)}</strong><span>${esc(v)}</span></li>`).join('')}</ol>
        <p class="note">${esc(p.inside.note)}</p>
      </div>
    </div>
  </div>
</section>`,
  });
}

const letterPath = (l) => `${PAGES.letters}${pad2(l.n)}/`;
const visibleLetters = () => LETTERS.filter((l) => process.env.LETTERS_PREVIEW === '1' || l.date <= TODAY).sort((a, b) => b.n - a.n);

function lettersPage(lang) {
  const t = L[lang];
  const ls = visibleLetters();
  return layout({
    lang,
    sub: PAGES.letters,
    title: 'Letters · The Monday Question',
    description: 'Every Monday, one question and one word, dug all the way down. The full letters go to subscribers.',
    scripts: ['site.js'],
    main: () => `<section class="nlpage">
  <div class="container nlpage__inner">
    <h1 class="nlpage__title">The Monday Question</h1>
    <div class="nlpage__body">
      <p>One question and one word, every Monday. Subscribers get each letter first, in their inbox. Four weeks later it opens here for everyone.</p>
      ${[...new Set(ls.map((l) => l.date.slice(0, 4)))].map((y) => `<h2 class="letters__year">${y}</h2>
      <ol class="letters__list">${ls.filter((l) => l.date.startsWith(y)).map((l) => `<li><a href="../${prefix(lang)}${letterPath(l)}"><span class="letters__no">No. ${l.n}</span> <strong>${esc(l.subject)}</strong> <span class="letters__meta">${esc(fmtDate(l.date, 'en'))} · the word: ${esc(l.word)}${letterIsOpen(l) ? '' : ' · subscribers first'}</span></a></li>`).join('')}</ol>`).join('')}
      ${signupForm(t.newsletter.form, { id: 'letter-email', variant: 'inline' })}
    </div>
  </div>
</section>`,
  });
}

function letterTeaserPage(lang, l) {
  const t = L[lang];
  const q = questions.find((x) => x.n === l.question);
  return layout({
    lang,
    sub: letterPath(l),
    title: `${l.subject} · The Monday Question No. ${l.n}`,
    description: l.teaser[0],
    scripts: ['site.js'],
    ogType: 'article',
    main: () => `<section class="nlpage letter">
  <div class="container nlpage__inner">
    <p class="letter__kicker">The Monday Question · No. ${l.n} · ${esc(fmtDate(l.date, 'en'))}</p>
    <h1 class="nlpage__title">${esc(l.subject)}</h1>
    <div class="nlpage__body">
      ${q ? `<p class="letter__q">This week's question: ${esc(q.en || q.text || '')}</p>` : ''}
      ${letterIsOpen(l) ? `<div class="letter__full">${mdToHtml(letterBody(l))}</div>
      <div class="letter__gate">
        <p><strong>This letter reached subscribers four weeks before it appeared here.</strong> Get the next one on Monday morning.</p>
        ${signupForm(t.newsletter.form, { id: 'letter-email', variant: 'inline' })}
      </div>` : `<div class="letter__teaser">${l.teaser.map((x) => `<p>${esc(x).replace(/\n/g, '<br>')}</p>`).join('')}</div>
      <div class="letter__gate">
        <p><strong>The rest of this letter went to subscribers on ${esc(fmtDate(l.date, 'en'))}.</strong> It opens here for everyone on ${esc(fmtDate(addDays(l.date, LETTER_OPEN_DAYS), 'en'))}.</p>
        <p>Inside: ${l.inside.map(esc).join(' · ')}.</p>
        <p>Subscribe and next Monday's letter arrives in your inbox. Free. One email a week.</p>
        ${signupForm(t.newsletter.form, { id: 'letter-email', variant: 'inline' })}
      </div>`}
      <p><a href="../../${prefix(lang)}${PAGES.letters}">All letters</a></p>
    </div>
  </div>
</section>`,
  });
}

// Where Kit sends people after they sign up (thanks) and after they click the confirm link (confirmed).
function nlNotePage(lang, key) {
  const t = L[lang];
  const p = t.newsletter[key];
  const sub = key === 'thanks' ? PAGES.nlThanks : PAGES.nlConfirmed;
  return layout({
    lang,
    sub,
    title: p.title,
    description: p.title,
    scripts: ['site.js'],
    main: () => `<section class="nlpage">
  <div class="container nlpage__inner">
    <h1 class="nlpage__title">${esc(p.h1)}</h1>
    <div class="nlpage__body">
      ${p.body.map((x) => `<p>${esc(x)}</p>`).join('')}
      <p><a href="../../${prefix(lang)}${PAGES.questions}">${esc(p.link)}</a></p>
    </div>
  </div>
</section>`,
  });
}

function supportPage(lang) {
  const t = L[lang];
  const p = t.support;
  return layout({
    lang,
    sub: PAGES.support,
    title: p.title,
    description: p.description,
    scripts: ['site.js'],
    main: () => `${pageHead(p)}
<section class="section">
  <div class="container">
    <div class="split">
      <h2 class="split__title">${esc(p.give.title)}</h2>
      <div class="split__body">${p.give.body.map((x) => `<p>${x}</p>`).join('')}<p><a class="btn btn--primary" href="${esc(SUPPORT_URL)}" rel="noopener">${esc(p.give.cta)}</a></p><p class="note">${esc(p.give.note)}</p></div>
    </div>
  </div>
</section>
<section class="section section--line" style="padding-block:clamp(44px,6vw,80px)">
  <div class="container">
    <div class="split">
      <h2 class="split__title">${esc(p.promise.title)}</h2>
      <div class="split__body"><ul>${p.promise.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div>
  </div>
</section>`,
  });
}

function notFound() {
  const a = en.lost;
  const base = BASE_PATH;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(a.title)}</title>
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}assets/css/fonts.css">
<link rel="stylesheet" href="${base}assets/css/site.css">
</head>
<body>
<header class="site-header"><div class="container site-header__inner"><a class="brand" href="${base}">${MARK()}<span>Deep Thought Lab</span></a></div></header>
<main id="main">
  <section class="lost">
    <div class="container">
      <p class="lost__code">${esc(a.code)}</p>
      <h1 class="lost__title">${esc(a.h1)}</h1>
      <p class="lost__text">${esc(a.text)}</p>
      <p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn btn--primary" href="${base}">${esc(a.home)}</a><a class="btn btn--ghost" href="${base}questions/">${esc(a.all)}</a></p>
    </div>
  </section>
</main>
</body>
</html>
`;
}

function feed(lang) {
  const t = L[lang];
  const items = questions
    .filter((q) => hasCard(q.n) && q.date <= TODAY)
    .reverse()
    .map((q) => {
      const c = t.cards[q.n];
      const url = abs(prefix(lang) + cardPath(q.n));
      return `    <item>
      <title>${esc(`Q${pad2(q.n)}. ${q[lang]}`)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(q.date + 'T00:00:00+09:00').toUTCString()}</pubDate>
      <description>${esc(c.why[0])}</description>
    </item>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(t.ui.feedTitle)}</title>
    <link>${abs(prefix(lang))}</link>
    <atom:link href="${abs(prefix(lang) + 'feed.xml')}" rel="self" type="application/rss+xml"/>
    <description>${esc(t.site.description)}</description>
    <language>${lang}</language>
${items}
  </channel>
</rss>
`;
}

// ---------- write ----------

function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(SRC, 'static'), OUT, { recursive: true });

const urls = [];
for (const lang of LANGS) {
  const p = prefix(lang);
  const add = (sub, html) => { write(p + sub + 'index.html', html); urls.push(p + sub); };
  add('', home(lang));
  add(PAGES.questions, questionsPage(lang));
  for (const q of questions) if (hasCard(q.n)) add(cardPath(q.n), cardPage(lang, q.n));
  add(PAGES.engine, enginePage(lang));
  add(PAGES.diary, diaryPage(lang));
  add(PAGES.experiments, experimentsPage(lang));
  add(PAGES.about, aboutPage(lang));
  if (SUPPORT_URL && L[lang].support) add(PAGES.support, supportPage(lang));
  if (NL && L[lang].newsletter) {
    add(PAGES.newsletter, newsletterPage(lang));
    add(PAGES.nlThanks, nlNotePage(lang, 'thanks'));
    add(PAGES.nlConfirmed, nlNotePage(lang, 'confirmed'));
    if (lang === 'en' && visibleLetters().length) {
      add(PAGES.letters, lettersPage(lang));
      for (const l of visibleLetters()) add(letterPath(l), letterTeaserPage(lang, l));
    }
  }
  write(p + 'feed.xml', feed(lang));
}

write('404.html', notFound());
write('.nojekyll', '');
write('robots.txt', PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${abs(u)}</loc></url>`).join('\n')}\n</urlset>\n`
);
write(
  'assets/js/questions.js',
  `window.DTL_QUESTIONS=${JSON.stringify(questions.map((q) => ({ n: q.n, d: q.date, c: q.chapter, ...Object.fromEntries(LANGS.map((l) => [l, q[l]])), card: hasCard(q.n) })))};\nwindow.DTL_CHAPTERS=${JSON.stringify(en.chapters.map((c, i) => Object.fromEntries(LANGS.map((l) => [l, L[l].chapters[i].title]))))};\n`
);
if (process.env.CNAME) write('CNAME', process.env.CNAME + '\n');

console.log(`Built ${urls.length} pages (${LANGS.join(', ')}) → docs/${PREVIEW ? '  [PREVIEW: noindex]' : ''}  (today ${TODAY} KST, current question ${CURRENT || 'not started'})`);
