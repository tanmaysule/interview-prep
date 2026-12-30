/* content.js: Markdown -> DOM for Interview Prep.
   1. marked extensions for the FINAL-DESIGN section 6.2 conventions (badges, labels, callouts,
      the two-goal strip, TL;DR, SCRIPT, stable heading ids, saved checklists, "Books Bn" links).
   2. A render-time DOM pass (strip grouping, H2 sections, table regions) that needs no live state,
      so the page view, the search index and the curation check all share one pipeline.
   3. enhance(): the live pass for a page on screen (heading anchors, checkbox state, widgets, loop rows). */

export const BADGES = {
  H: { cls: 'conf conf-H', text: 'H', label: 'Confidence: high (primary or official source)' },
  M: { cls: 'conf conf-M', text: 'M', label: 'Confidence: medium (trusted secondary source or vendor data)' },
  L: { cls: 'conf conf-L', text: 'L', label: 'Confidence: low (single report or forum post)' },
  ours: { cls: 'lbl lbl-ours', text: 'our synthesis', label: 'Our own view, not a source\u2019s' },
  vendor: { cls: 'lbl lbl-vendor', text: 'vendor data', label: 'Figures from a company that sells interview prep' },
  doc: { cls: 'lbl lbl-doc', text: 'from your doc', label: 'From your original prep doc' },
  outdated: { cls: 'lbl lbl-old', text: 'may be outdated', label: 'Company-process fact more than 18 months old' }
};

export const WIDGET_INFO = {
  tracks: 'Tracks for your loops (On, Off or Depends, with reasons and hours), from companies.json and plan.json.',
  calendar: 'The 16-week calendar with the current phase highlighted, from plan.json.',
  gates: 'Readiness gates, sharing their state with Home, from plan.json.',
  overview: 'The company table: senior level, signature round, DSA weight, AI, timeline, India and UK/EU for every target, from companies.json.',
  compare: 'Compare 2-4 companies: shared prep, prep only for each, total hours and which process to start first, from companies.json.',
  loop: 'The loop strip: rounds in order with their lengths, each linking to the section that teaches it, from companies.json.',
  glance: 'At a glance: level, AI policy, in person or virtual, timeline, India, UK/EU, from companies.json.',
  recruiter: 'Recruiter answers, saved on this device: one field per question in companies.json "ask".'
};

const CALLOUT_LABEL = { NOTE: 'Note', TIP: 'Tip', WARNING: 'Warning', IMPORTANT: 'Important', CAUTION: 'Caution' };
const GOAL_LABEL = { interview: 'Interview', job: 'On the job', both: 'Both' };

/* ---------------------------------------------------------------- utilities */
export const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const escRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function slug(s) {
  return String(s == null ? '' : s).toLowerCase()
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\{[^}]*\}/g, '')
    .replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[`*_~]/g, '')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48).replace(/-+$/, '');
}

/** Visible text of a node, without screen-reader-only text, badges, anchors and pills. */
export function textOf(node) {
  const c = node.cloneNode(true);
  c.querySelectorAll('.sr,.conf,.lbl,.anchor,.pill,.copy,.goal-head,.callout-title').forEach((x) => x.remove());
  c.querySelectorAll('td,th,li,p,div,h2,h3,h4,dt,dd,small,summary,figcaption,blockquote,pre').forEach((x) => x.insertAdjacentText('beforeend', ' '));
  // Removing a badge can leave "content ." behind: close the gap before punctuation.
  return c.textContent.replace(/\s+/g, ' ').replace(/ ([.,;:!?)])/g, '$1').replace(/\( /g, '(').trim();
}

/** Like textOf, but keeps badge text, so lint can read the page as an author wrote it. */
export function rawTextOf(node) {
  const c = node.cloneNode(true);
  c.querySelectorAll('.sr,.anchor,.copy').forEach((x) => x.remove());
  c.querySelectorAll('td,th,li,p,div,h2,h3,h4,dt,dd,summary,figcaption').forEach((x) => x.insertAdjacentText('beforeend', ' '));
  return c.textContent.replace(/\s+/g, ' ').trim();
}

export function pillHTML(goal, srPrefix = true) {
  const g = GOAL_LABEL[goal] ? goal : 'both';
  return '<span class="pill pill-' + g + '">' + (srPrefix ? '<span class="sr">Goal: </span>' : '') + GOAL_LABEL[g] + '</span>';
}

export function badgeHTML(key) {
  const b = BADGES[key];
  return '<span class="' + b.cls + '" title="' + esc(b.label) + '" data-badge="' + key + '"><span aria-hidden="true">' + b.text + '</span><span class="sr">' + esc(b.label) + '</span></span>';
}

/** JSON.parse with a line and column for errors in every browser (WebKit gives no position). */
export function parseJSON(text) {
  try { return { value: JSON.parse(text) }; } catch (e) {
    const pos = jsonErrorOffset(text);
    const before = text.slice(0, Math.max(0, pos));
    const line = before.split('\n').length, col = pos - before.lastIndexOf('\n');
    return { error: { message: e.message, line, col } };
  }
}
function jsonErrorOffset(s) {
  let i = 0;
  const NUM = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null/y;
  const ws = () => { while (i < s.length && ' \t\n\r'.indexOf(s[i]) >= 0) i++; };
  const fail = () => { throw i; };
  const str = () => { i++; while (i < s.length) { const c = s[i]; if (c === '"') { i++; return; } if (c === '\\') { i += 2; continue; } if (c < ' ') fail(); i++; } fail(); };
  const value = () => {
    ws();
    const c = s[i];
    if (c === '{') {
      i++; ws(); if (s[i] === '}') { i++; return; }
      for (;;) { ws(); if (s[i] !== '"') fail(); str(); ws(); if (s[i] !== ':') fail(); i++; value(); ws(); if (s[i] === ',') { i++; continue; } if (s[i] === '}') { i++; return; } fail(); }
    }
    if (c === '[') {
      i++; ws(); if (s[i] === ']') { i++; return; }
      for (;;) { value(); ws(); if (s[i] === ',') { i++; continue; } if (s[i] === ']') { i++; return; } fail(); }
    }
    if (c === '"') { str(); return; }
    NUM.lastIndex = i; const m = NUM.exec(s);
    if (m && m[0]) { i += m[0].length; return; }
    fail();
  };
  try { value(); ws(); if (i < s.length) fail(); return s.length; } catch (p) { return typeof p === 'number' ? p : 0; }
}

/* ---------------------------------------------------------------- marked setup */
// Per-render state. Rendering is synchronous, so one module-level slot is safe.
let R = null;
let configured = false;

function uniqueId(base) {
  let id = base || 'section', n = 2;
  while (R.ids.has(id)) id = base + '-' + (n++);
  R.ids.add(id);
  return id;
}

function decode(html) {
  return html.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function safeHref(href) {
  try { return encodeURI(href).replace(/%25/g, '%'); } catch (e) { return null; }
}

function calloutHTML(type, title, body) {
  if (type === 'INTERVIEW' || type === 'JOB') {
    const job = type === 'JOB';
    return '<div class="goal-col goal-' + (job ? 'job' : 'interview') + '" data-strip="' + (job ? 'job' : 'interview') + '">' +
      '<p class="goal-head"><span class="dot" aria-hidden="true"></span>' + (job ? 'On the job' : 'In the interview') + '</p>' + body + '</div>\n';
  }
  if (type === 'TLDR') {
    return '<div class="callout tldr" role="note" aria-label="TL;DR" data-tldr=""><p class="callout-title">TL;DR</p>' + body + '</div>\n';
  }
  if (type === 'SCRIPT') {
    return '<figure class="script" data-script=""><figcaption>Script' + (title ? ' ' + title : '') + '</figcaption>' +
      '<div class="script-body">' + body + '</div><button class="copy" type="button" aria-label="Copy script">Copy</button></figure>\n';
  }
  const label = CALLOUT_LABEL[type] || (type.charAt(0) + type.slice(1).toLowerCase());
  const head = title ? '<span class="sr">' + label + ': </span>' + title : label;
  return '<div class="callout callout-' + type.toLowerCase() + '" role="note"><p class="callout-title">' + head + '</p>' + body + '</div>\n';
}

const badgeExtension = {
  name: 'ipBadge',
  level: 'inline',
  start(src) { const i = src.search(/\{(?:H|M|L|ours|vendor|doc|outdated)\}/); return i < 0 ? undefined : i; },
  tokenizer(src) {
    const m = /^\{(H|M|L|ours|vendor|doc|outdated)\}/.exec(src);
    if (m) return { type: 'ipBadge', raw: m[0], key: m[1] };
    return undefined;
  },
  renderer(token) { return badgeHTML(token.key); }
};

const bookExtension = {
  name: 'ipBook',
  level: 'inline',
  start(src) { const i = src.search(/Books B\d/); return i < 0 ? undefined : i; },
  tokenizer(src) {
    if (this.lexer.state.inLink) return undefined;
    const m = /^Books B(\d{1,2})(?![\w-])/.exec(src);
    if (m) return { type: 'ipBook', raw: m[0], n: Number(m[1]) };
    return undefined;
  },
  renderer(token) {
    const id = 'b' + token.n;
    R.books.push(id);
    if (R.ctx.booksPage) return '<a class="book-ref" href="#/' + esc(R.ctx.booksPage) + '/' + id + '" data-book="' + id + '">Books B' + token.n + '</a>';
    return '<span class="book-ref" data-book="' + id + '" title="The Books page is not published yet">Books B' + token.n + '</span>';
  }
};

const renderer = {
  heading({ tokens, depth }) {
    let html = this.parser.parseInline(tokens), id = null;
    html = html.replace(/\s*\{#([A-Za-z0-9_-]+)\}\s*$/, (m, a) => { id = a; return ''; }).trim();
    const explicit = !!id;
    if (explicit && R.ids.has(id)) R.dupIds.push(id);
    id = uniqueId(id || slug(decode(html).replace(/^\d+[.)]\s*/, '')));
    // Markdown H1s are demoted: the page title (from site.json) is the only H1. Lint reports them.
    const level = depth === 1 ? 2 : Math.min(depth, 6);
    if (depth === 1) R.h1s.push(decode(html));
    return '<h' + level + ' id="' + id + '"' + (explicit ? ' data-explicit-id=""' : '') + (depth === 1 ? ' data-md-h1=""' : '') + '>' + html + '</h' + level + '>\n';
  },
  blockquote({ tokens }) {
    const html = this.parser.parse(tokens);
    const m = /^<p>\[!([A-Za-z]+)\][ \t]*([^\n]*?)(\n|<\/p>\n?)/.exec(html);
    if (!m) return '<blockquote>\n' + html + '</blockquote>\n';
    let body = html.slice(m[0].length);
    if (m[3] === '\n') body = '<p>' + body;
    return calloutHTML(m[1].toUpperCase(), m[2].trim(), body);
  },
  link({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const url = safeHref(href);
    if (url === null) return text;
    const t = title ? ' title="' + esc(title) + '"' : '';
    if (/^https?:\/\//i.test(url)) {
      return '<a href="' + esc(url) + '" class="ext" target="_blank" rel="noopener"' + t + '>' + text + '<span class="sr"> (opens in a new tab)</span></a>';
    }
    return '<a href="' + esc(url) + '"' + t + '>' + text + '</a>';
  },
  checkbox() { return ''; },
  list(token) {
    if (!token.items.some((it) => it.task)) return false;
    const tag = token.ordered ? 'ol' : 'ul';
    const start = token.ordered && token.start !== 1 && token.start !== '' ? ' start="' + token.start + '"' : '';
    let body = '';
    for (const item of token.items) body += this.listitem(item);
    return '<' + tag + ' class="tasks"' + start + '>\n' + body + '</' + tag + '>\n';
  },
  listitem(item) {
    if (!item.task) return false;
    const nested = item.tokens.filter((t) => t.type === 'list');
    const main = item.tokens.filter((t) => t.type !== 'list' && t.type !== 'checkbox');
    let inner = this.parser.parse(main).replace(/<\/p>\s*<p>/g, '<br>').replace(/<\/?p>/g, '').trim();
    let id = null;
    inner = inner.replace(/\s*\{id:([A-Za-z0-9_-]+)\}/, (m, a) => { id = a; return ''; }).trim();
    const plain = String(item.text || '').replace(/^\s*\[[ xX]\]\s*/, '').replace(/\{id:[^}]*\}/, '').split('\n')[0];
    const key = R.page + ':' + (id || slug(plain));
    if (R.checkKeys.has(key)) R.dupChecks.push(key);
    R.checkKeys.add(key);
    R.checks.push({ key, explicit: !!id, text: decode(inner) });
    return '<li class="task"><label class="check"><input type="checkbox" data-check="' + esc(key) + '"><span>' + inner + '</span></label>' +
      nested.map((l) => this.parser.parse([l])).join('') + '</li>\n';
  }
};

export function configure(marked) {
  if (configured) return;
  configured = true;
  marked.use({ gfm: true, breaks: false, extensions: [badgeExtension, bookExtension], renderer });
}

/* ---------------------------------------------------------------- render pipeline */

/**
 * Render one Markdown page into a detached element.
 * @param {object} marked  the marked instance (window.marked)
 * @param {string} md      Markdown source
 * @param {object} page    the site.json entry
 * @param {object} ctx     { booksPage: id|null, pageTitle }
 * @returns {{el: HTMLElement, checks: Array, headings: Array, words: number, dupIds: Array, dupChecks: Array, h1s: Array, books: Array}}
 */
export function renderPage(marked, md, page, ctx = {}) {
  configure(marked);
  R = { page: page.id, ctx, ids: new Set(), dupIds: [], checks: [], checkKeys: new Set(), dupChecks: [], h1s: [], books: [] };
  let html;
  try { html = marked.parse(String(md).replace(/\r\n?/g, '\n')); } finally { /* keep R for collection below */ }
  const el = document.createElement('div');
  el.className = 'md-body';
  el.innerHTML = html;
  groupStrip(el);
  groupSections(el);
  wrapTables(el, page);
  // Code blocks can scroll sideways, so they are focusable, labelled regions (keyboard users can scroll them).
  el.querySelectorAll('pre').forEach((pre) => { pre.tabIndex = 0; pre.setAttribute('role', 'region'); pre.setAttribute('aria-label', 'Code block'); });
  const headings = [...el.querySelectorAll('section[data-sec] > h2, section[data-sec] > h3')].map((h) => {
    h.dataset.label = textOf(h);
    return { id: h.id, level: h.tagName === 'H2' ? 2 : 3, label: h.dataset.label, explicit: h.hasAttribute('data-explicit-id') };
  });
  const out = { el, checks: R.checks, headings, words: textOf(el).split(' ').filter(Boolean).length, dupIds: R.dupIds, dupChecks: R.dupChecks, h1s: R.h1s, books: R.books };
  R = null;
  return out;
}

function groupStrip(root) {
  const kids = [...root.children];
  for (let i = 0; i < kids.length; i++) {
    if (!kids[i].matches('.goal-col')) continue;
    const wrap = document.createElement('div');
    wrap.className = 'goals';
    wrap.setAttribute('data-strip-group', '');
    kids[i].before(wrap);
    while (i < kids.length && kids[i].matches('.goal-col')) { wrap.appendChild(kids[i]); i++; }
    i--;
  }
}

function groupSections(root) {
  const lead = document.createElement('section');
  lead.className = 'lead';
  const all = [lead];
  let cur = lead;
  for (const n of [...root.childNodes]) {
    if (n.nodeType === 1 && n.tagName === 'H2') {
      cur = document.createElement('section');
      cur.dataset.sec = n.id;
      all.push(cur);
    }
    cur.appendChild(n);
  }
  root.replaceChildren(...all.filter((s) => s.childNodes.length && (s !== lead || s.textContent.trim() || s.querySelector('[data-widget],img,table'))));
}

function wrapTables(root, page) {
  root.querySelectorAll('table').forEach((t) => {
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    const det = t.closest('details');
    const sec = t.closest('section[data-sec]');
    const h = sec && sec.querySelector(':scope > h2');
    const summary = det && det.querySelector('summary');
    const name = summary ? textOf(summary) : h ? textOf(h) : page.title;
    wrap.setAttribute('aria-label', 'Table: ' + name);
    t.before(wrap);
    wrap.appendChild(t);
    t.querySelectorAll('thead th').forEach((th) => th.setAttribute('scope', 'col'));
    // Rows whose first cell is a book ID (B1, B2...) get an anchor, so "Books B2" can deep-link.
    const first = t.querySelector('thead th');
    if (first && /^id$/i.test(first.textContent.trim())) {
      [...(t.tBodies[0] ? t.tBodies[0].rows : [])].forEach((r) => {
        const v = r.cells[0] && r.cells[0].textContent.trim();
        if (/^B\d{1,2}$/i.test(v)) r.id = v.toLowerCase();
      });
    }
  });
}

/* ---------------------------------------------------------------- live enhancement */

/**
 * Enhance a rendered page that is now on screen.
 * @param {HTMLElement} root the article
 * @param {object} ctx { page, store, widgets: Map, companies: [{id,name}], loops: [], widgetCtx }
 */
export function enhance(root, ctx) {
  const { page } = ctx;
  root.querySelectorAll('section[data-sec] > h2, section[data-sec] > h3').forEach((h) => {
    h.tabIndex = -1;
    h.insertAdjacentHTML('beforeend', '<a class="anchor" href="#/' + esc(page.id) + '/' + esc(h.id) + '" aria-label="Copy link to section: ' + esc(h.dataset.label || textOf(h)) + '">#</a>');
  });
  root.querySelectorAll('input[data-check]').forEach((cb) => { cb.checked = !!(ctx.store.checks && ctx.store.checks[cb.dataset.check]); });
  markLoopRows(root, ctx.companies || [], ctx.loops || []);
  mountWidgets(root, ctx);
}

export function markLoopRows(root, companies, loops) {
  if (!companies.length) return;
  root.querySelectorAll('.table-wrap table').forEach((t) => {
    [...(t.tBodies[0] ? t.tBodies[0].rows : [])].forEach((r) => {
      const cell = r.cells[0] && r.cells[0].textContent.trim();
      const co = cell && companies.find((c) => new RegExp('^' + escRe(c.name) + '\\b', 'i').test(cell));
      const mine = !!(co && loops.includes(co.id));
      r.classList.toggle('in-loop', mine);
      if (co) r.dataset.company = co.id;
      // Colour is never the only signal: the first cell also gets a left bar (CSS) and hidden text.
      const sr = r.cells[0] && r.cells[0].querySelector(':scope > .loop-sr');
      if (mine && !sr) r.cells[0].insertAdjacentHTML('beforeend', '<span class="sr loop-sr"> (in My loops)</span>');
      else if (!mine && sr) sr.remove();
    });
  });
}

export function mountWidgets(root, ctx) {
  root.querySelectorAll('[data-widget]').forEach((el) => {
    const name = el.dataset.widget;
    const fn = ctx.widgets && ctx.widgets.get(name);
    if (fn) {
      try { fn(el, ctx.widgetCtx || ctx); } catch (e) { console.error('Widget "' + name + '" failed', e); el.innerHTML = '<p class="widget-ph">The ' + esc(name) + ' widget failed to render.</p>'; }
      return;
    }
    el.classList.add('widget-ph');
    el.setAttribute('role', 'note');
    el.innerHTML = '<strong>Live widget: ' + esc(name) + '.</strong> ' + esc(WIDGET_INFO[name] || 'Renders from the site data once its module ships.') + ' <span class="muted">Not built yet.</span>';
  });
}
