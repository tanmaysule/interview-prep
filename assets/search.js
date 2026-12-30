/* search.js (lazy): section-level search with MiniSearch 7.3.0.
   Loaded on first search. Fetches every page listed in site.json, renders it through the same
   pipeline as the page view, and indexes one document per page lead, H2 section and H3 section.
   Options per FINAL-DESIGN section 12: prefix: true, fuzzy: 0.2, boost { heading: 3, pageTitle: 2 }. */

import { esc, escRe, textOf, pillHTML } from './content.js';

const MS_URL = 'https://cdn.jsdelivr.net/npm/minisearch@7.3.0/dist/umd/index.js';
const MS_SRI = 'sha384-uMzRu8yp+SmVVA08PHq3hURD4jIhQc1QQFICQjvRRyC30+oBdJKZYTQlLGIKCB9u';
const SHELF_NAME = { interview: 'Interview', job: 'On the job', reference: 'Reference' };
const MODAL_LIMIT = 30;

let IP = null;
let index = null;          // MiniSearch instance
let docCount = 0;
let building = null;       // Promise while the index builds
let builtFor = '';         // site version + page list the index was built for
const filters = { interview: false, job: false, loops: false };
let active = 0, items = [];

const $ = (s, el = document) => el.querySelector(s);

export function init(ip) {
  IP = ip;
  bindDialog();
}

/* ---------------------------------------------------------------- index */
function loadMiniSearch() {
  if (window.MiniSearch) return Promise.resolve(window.MiniSearch);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = MS_URL;
    s.integrity = MS_SRI;
    s.crossOrigin = 'anonymous';
    s.onload = () => (window.MiniSearch ? resolve(window.MiniSearch) : reject(new Error('MiniSearch did not load')));
    s.onerror = () => reject(new Error('Could not load MiniSearch from the CDN'));
    document.head.appendChild(s);
  });
}

function docsForPage(p, meta) {
  const out = [];
  const base = { page: p.id, pageTitle: p.title, goal: p.goal || 'both', shelf: p.shelf || '', company: p.company || '' };
  const el = meta.el;
  const lead = el.querySelector(':scope > section.lead');
  out.push({ ...base, heading: p.title, anchor: '', parent: '', text: lead ? textOf(lead) : '' });
  el.querySelectorAll(':scope > section[data-sec]').forEach((sec) => {
    const h2 = sec.querySelector(':scope > h2');
    if (!h2) return;
    const h2t = h2.dataset.label || textOf(h2);
    let intro = '', cur = null, curText = '';
    const flush = () => { if (cur) out.push({ ...base, heading: cur.dataset.label || textOf(cur), anchor: cur.id, parent: h2t, text: curText.trim() }); };
    [...sec.children].forEach((n) => {
      if (n === h2) return;
      if (n.tagName === 'H3') { flush(); cur = n; curText = ''; } else if (cur) curText += ' ' + textOf(n); else intro += ' ' + textOf(n);
    });
    flush();
    out.push({ ...base, heading: h2t, anchor: h2.id, parent: '', text: intro.trim() });
  });
  return out;
}

function ensureIndex() {
  const sig = (IP.site.version || '') + '|' + IP.pages.map((p) => p.id + '@' + (p.checked || '')).join(',');
  if (index && builtFor === sig) return Promise.resolve(index);
  if (building) return building;
  building = (async () => {
    const MiniSearch = await loadMiniSearch();
    const metas = await Promise.all(IP.pages.map((p) => IP.getRendered(p).then((m) => [p, m]).catch(() => null)));
    const docs = [];
    metas.filter(Boolean).forEach(([p, m]) => docsForPage(p, m).forEach((d) => { d.id = docs.length; docs.push(d); }));
    const ms = new MiniSearch({
      fields: ['heading', 'pageTitle', 'text'],
      storeFields: ['page', 'pageTitle', 'heading', 'anchor', 'parent', 'goal', 'shelf', 'company', 'text'],
      searchOptions: { prefix: true, fuzzy: 0.2, boost: { heading: 3, pageTitle: 2 } }
    });
    ms.addAll(docs);
    index = ms;
    docCount = docs.length;
    builtFor = sig;
    return ms;
  })();
  building.finally(() => { building = null; });
  return building;
}

/* ---------------------------------------------------------------- querying */
function passes(r) {
  if (filters.interview !== filters.job) {
    const want = filters.interview ? 'interview' : 'job';
    if (r.goal !== want && r.goal !== 'both') return false;
  }
  if (filters.loops && r.company && !IP.store.loops.includes(r.company)) return false;
  return true;
}
function query(q) {
  if (!index || !q.trim()) return { all: [], res: [], terms: [] };
  let all = index.search(q, { combineWith: 'AND' });
  if (!all.length) all = index.search(q);
  const terms = new Set(q.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 1));
  all.forEach((r) => (r.terms || []).forEach((t) => terms.add(String(t).toLowerCase())));
  return { all, res: all.filter(passes), terms: [...terms].sort((a, b) => b.length - a.length) };
}
function highlight(s, terms) {
  let h = esc(s);
  if (!terms.length) return h;
  const re = new RegExp('(' + terms.filter((t) => !/^(amp|lt|gt|quot)$/.test(t)).map(escRe).join('|') + ')', 'gi');
  // Highlight only outside entities.
  return h.split(/(&[a-z#0-9]+;)/i).map((part) => (/^&[a-z#0-9]+;$/i.test(part) ? part : part.replace(re, '<mark>$1</mark>'))).join('');
}
function snippet(text, terms) {
  if (!text) return '';
  const lower = text.toLowerCase();
  let pos = -1;
  terms.forEach((t) => { const i = lower.indexOf(t); if (i >= 0 && (pos < 0 || i < pos)) pos = i; });
  const start = Math.max(0, pos - 60);
  let s = text.slice(start, start + 200);
  if (start > 0) s = '\u2026' + s.replace(/^\S*\s/, '');
  if (start + 200 < text.length) s += '\u2026';
  return highlight(s, terms);
}
function hrefOf(r) { return '#/' + r.page + (r.anchor ? '/' + r.anchor : ''); }
function crumbOf(r) { return [SHELF_NAME[r.shelf] || 'Pages', r.pageTitle].concat(r.parent ? [r.parent] : []).join(' \u203a '); }

/* ---------------------------------------------------------------- filters UI */
function facetsHTML() {
  const noLoops = !IP.store.loops.length;
  const chip = (key, label, extra = '') => '<button type="button" class="chip-t" data-sf="' + key + '" aria-pressed="' + filters[key] + '"' + extra + '>' + label + '</button>';
  return chip('interview', 'Interview') + chip('job', 'On the job') +
    chip('loops', 'Only my loops', noLoops ? ' aria-disabled="true" title="Pick your loops in Settings first"' : '');
}
function toggleFacet(btn) {
  const k = btn.dataset.sf;
  if (k === 'loops' && !IP.store.loops.length) { IP.toast('Pick your loops first'); return false; }
  filters[k] = !filters[k];
  return true;
}

/* ---------------------------------------------------------------- modal */
function els() {
  return { dialog: $('#search-dialog'), input: $('#search-input'), list: $('#search-results'), status: $('#search-status'), facets: $('#search-facets'), count: $('#search-count'), more: $('#search-more') };
}

function optionHTML(i, href, crumb, headHTML, goal, snipHTML) {
  return '<li class="result" role="option" id="sr-' + i + '" aria-selected="' + (i === active) + '" data-href="' + esc(href) + '">' +
    (crumb ? '<span class="r-crumb">' + esc(crumb) + '</span>' : '') + '<span class="r-head">' + headHTML + '</span>' + (goal ? pillHTML(goal) : '') +
    (snipHTML ? '<span class="r-snip">' + snipHTML + '</span>' : '') + '</li>';
}

function renderModal() {
  const e = els();
  const q = e.input.value;
  e.facets.innerHTML = facetsHTML();
  items = [];
  e.more.innerHTML = '';
  if (!q.trim()) {
    const situations = (IP.site.situations || []).filter((s) => { const m = /^#\/([^/]+)/.exec(s.href || ''); const p = m && IP.page(m[1]); return !p || !p.dev || IP.isDev; }).slice(0, 8);
    const recent = IP.store.recent.map((id) => IP.page(id)).filter((p) => p && IP.pages.includes(p));
    let h = '';
    situations.forEach((s) => { items.push(s.href); h += optionHTML(items.length - 1, s.href, 'Situation', esc(s.t), s.goal || 'both', ''); });
    recent.forEach((p) => { items.push('#/' + p.id); h += optionHTML(items.length - 1, '#/' + p.id, 'Recently viewed \u203a ' + (SHELF_NAME[p.shelf] || 'Pages'), esc(p.title), '', ''); });
    e.list.innerHTML = h;
    e.list.hidden = !items.length;
    e.status.textContent = items.length ? '' : (index ? 'Type to search ' + docCount + ' sections.' : 'Type to search every section.');
    e.count.textContent = index ? docCount + ' sections indexed' : '';
  } else if (!index) {
    e.list.hidden = true;
    e.list.innerHTML = '';
    e.status.textContent = 'Loading the search index\u2026';
  } else {
    const r = query(q);
    if (!r.res.length) {
      e.list.hidden = true;
      e.list.innerHTML = '';
      e.status.textContent = 'No sections match \u201c' + q + '\u201d' + (r.all.length ? ' with these filters. ' + r.all.length + ' match without them.' : '.');
      e.count.textContent = '0 results';
    } else {
      const shown = r.res.slice(0, MODAL_LIMIT);
      e.list.innerHTML = shown.map((x, i) => { items.push(hrefOf(x)); return optionHTML(i, hrefOf(x), crumbOf(x), highlight(x.heading, r.terms), x.goal, snippet(x.text, r.terms)); }).join('');
      e.list.hidden = false;
      e.status.textContent = r.res.length + ' result' + (r.res.length === 1 ? '' : 's');
      e.count.textContent = '';
      if (r.res.length > MODAL_LIMIT) e.more.innerHTML = '<a href="#/search/' + encodeURIComponent(q) + '">See all ' + r.res.length + ' results</a>';
    }
  }
  if (active >= items.length) active = 0;
  e.input.setAttribute('aria-expanded', String(items.length > 0));
  if (items.length) e.input.setAttribute('aria-activedescendant', 'sr-' + active); else e.input.removeAttribute('aria-activedescendant');
}

function move(delta) {
  if (!items.length) return;
  const e = els();
  active = (active + delta + items.length) % items.length;
  e.list.querySelectorAll('.result').forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
  const el = $('#sr-' + active);
  if (el) el.scrollIntoView({ block: 'nearest' });
  e.input.setAttribute('aria-activedescendant', 'sr-' + active);
}

let bound = false;
function bindDialog() {
  if (bound) return;
  bound = true;
  const e = els();
  e.input.addEventListener('input', () => { active = 0; renderModal(); });
  e.input.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); move(1); } else if (ev.key === 'ArrowUp') { ev.preventDefault(); move(-1); } else if (ev.key === 'Enter') {
      ev.preventDefault();
      if (items[active]) IP.navigate(items[active]);
      else if (e.input.value.trim()) IP.navigate('#/search/' + encodeURIComponent(e.input.value.trim()));
    }
  });
  e.list.addEventListener('click', (ev) => { const li = ev.target.closest('.result'); if (li) IP.navigate(li.dataset.href); });
  e.facets.addEventListener('click', (ev) => { const b = ev.target.closest('[data-sf]'); if (b && toggleFacet(b)) { active = 0; renderModal(); e.input.focus(); } });
  e.more.addEventListener('click', (ev) => { if (ev.target.closest('a')) e.dialog.close(); });
}

/** Called each time the dialog opens. */
export function open() {
  active = 0;
  renderModal();
  ensureIndex().then(() => { if (els().dialog.open) renderModal(); }).catch((err) => {
    console.error(err);
    els().status.textContent = 'Search could not load: ' + err.message;
  });
}

/* ---------------------------------------------------------------- full results page (#/search/q) */
export async function renderPage(q, root) {
  root.innerHTML = '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a> <span aria-hidden="true">\u203a</span> <span aria-current="page">Search</span></nav><h1 tabindex="-1">Search</h1>' +
    '<div class="search-input-row"><label for="sp-input" class="sr">Search pages and sections</label><input id="sp-input" type="search" autocomplete="off" spellcheck="false" value="' + esc(q) + '" placeholder="Search pages and sections"></div>' +
    '<div class="facets" id="sp-facets" role="group" aria-label="Filters"></div><p class="muted small" id="sp-status" aria-live="polite">Loading the search index\u2026</p><ol class="results" id="sp-results" hidden></ol>';
  const input = $('#sp-input', root), list = $('#sp-results', root), status = $('#sp-status', root), facets = $('#sp-facets', root);
  const paint = () => {
    facets.innerHTML = facetsHTML();
    const query_ = input.value;
    if (!query_.trim()) { list.hidden = true; status.textContent = 'Type to search ' + docCount + ' sections.'; return; }
    const r = query(query_);
    if (!r.res.length) { list.hidden = true; status.textContent = 'No sections match \u201c' + query_ + '\u201d' + (r.all.length ? ' with these filters. ' + r.all.length + ' match without them.' : '.'); return; }
    status.textContent = r.res.length + ' result' + (r.res.length === 1 ? '' : 's');
    list.innerHTML = r.res.map((x) => '<li><a class="result" href="' + esc(hrefOf(x)) + '"><span class="r-crumb">' + esc(crumbOf(x)) + '</span><span class="r-head">' + highlight(x.heading, r.terms) + '</span>' + pillHTML(x.goal) + '<span class="r-snip">' + snippet(x.text, r.terms) + '</span></a></li>').join('');
    list.hidden = false;
  };
  facets.addEventListener('click', (ev) => { const b = ev.target.closest('[data-sf]'); if (b && toggleFacet(b)) paint(); });
  let t = null;
  input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { history.replaceState(null, '', '#/search/' + encodeURIComponent(input.value)); paint(); }, 150); });
  try { await ensureIndex(); } catch (err) { status.textContent = 'Search could not load: ' + err.message; return; }
  paint();
}
