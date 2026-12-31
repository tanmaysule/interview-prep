/* app.js: Interview Prep shell (ES module).
   Router, manifest (content/site.json), sidebar, Home, page view, settings, progress storage,
   export/import, service worker registration, and the extension API (window.IP) that
   plan.js and the company features plug into. See README.md "Extension points". */

import * as C from './content.js';

const APP_VERSION = '2026-12-31.8';
const STORE_KEY = 'interview-prep:v1';
const STORE_V = 1;
const SITE_URL = 'content/site.json';
const TEMPLATE_FILES = ['content/interview/_template.md', 'content/companies/_template.md', 'content/job/_template.md'];
const SHELVES = [
  { id: 'interview', title: 'Interview' },
  { id: 'job', title: 'On the job' },
  { id: 'reference', title: 'Reference' }
];
const SHELF_NAME = { interview: 'Interview', job: 'On the job', reference: 'Reference' };
const ABOUT_HREF = '#/experts/how-we-curate';
const GOAL_LINE = 'Two equal goals: pass senior loops (Google L5 / Meta E5 equivalent) at the companies covered here, and do the job very well once hired.';
const params = new URLSearchParams(location.search);
const IS_DEV = params.get('dev') === '1';
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
const PHONE = window.matchMedia('(max-width: 899.98px)');

/* ================================================================ dates */
const pad = (n) => String(n).padStart(2, '0');
const isoLocal = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const TODAY = isoLocal(new Date());

/* ================================================================ storage (FINAL-DESIGN section 8) */
const defaults = () => ({
  v: STORE_V, theme: 'system', loops: [], planStart: null, status: 'preparing', jobStart: null,
  tasks: {}, checks: {}, gates: {}, booked: [], bugs: [], habits: {}, reviewed: {}, recruiter: {},
  lastExport: null, lastVisit: null, recent: [], intro: null
});
// Migrations run whenever v changes: MIGRATIONS[n] turns a v=n object into v=n+1.
const MIGRATIONS = {};

const storage = (() => {
  try { const k = '__ip_probe__'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; } catch (e) { return null; }
})();
let memoryCopy = null; // memory fallback when localStorage is blocked

function migrate(o) {
  let obj = o && typeof o === 'object' ? { ...o } : {};
  if (typeof obj.v !== 'number') obj.v = STORE_V;
  while (obj.v < STORE_V && MIGRATIONS[obj.v]) obj = MIGRATIONS[obj.v](obj);
  return obj;
}
function normalize(o) {
  const d = defaults(), out = Object.assign(d, migrate(o));
  const fix = (k, type) => { const isArr = Array.isArray(out[k]); if (type === 'array' ? !isArr : (typeof out[k] !== 'object' || out[k] === null || isArr)) out[k] = defaults()[k]; };
  ['loops', 'booked', 'bugs', 'recent'].forEach((k) => fix(k, 'array'));
  ['tasks', 'checks', 'gates', 'habits', 'reviewed', 'recruiter'].forEach((k) => fix(k, 'object'));
  if (!['system', 'light', 'dark'].includes(out.theme)) out.theme = 'system';
  if (![null, 'open', 'closed'].includes(out.intro)) out.intro = null;
  out.v = STORE_V;
  return out;
}
function loadStore() {
  let raw = null;
  if (storage) { try { raw = storage.getItem(STORE_KEY); } catch (e) { raw = null; } } else raw = memoryCopy;
  if (!raw) return defaults();
  try { return normalize(JSON.parse(raw)); } catch (e) { return defaults(); }
}
let store = loadStore();
const PREV_VISIT = store.lastVisit;
function save() {
  const s = JSON.stringify(store);
  if (storage) { try { storage.setItem(STORE_KEY, s); } catch (e) { memoryCopy = s; } } else memoryCopy = s;
  emit('store', store);
}
/* ================================================================ small helpers */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = C.esc;
const main = $('#main'), rail = $('#rail'), sidebar = $('#sidebar');

let toastTimer = null;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
function copyText(text) {
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Copied'); } catch (e) { toast('Copy failed'); }
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(() => toast('Copied'), fallback);
  fallback();
  return Promise.resolve();
}

/* ================================================================ events and registries (extension API) */
const listeners = new Map();
function on(name, fn) { if (!listeners.has(name)) listeners.set(name, new Set()); listeners.get(name).add(fn); return () => off(name, fn); }
function off(name, fn) { const s = listeners.get(name); if (s) s.delete(fn); }
function emit(name, detail) {
  const s = listeners.get(name);
  if (s) s.forEach((fn) => { try { fn(detail); } catch (e) { console.error('Listener for "' + name + '" failed', e); } });
}
const widgets = new Map();
const homeSections = [];
const pageEnhancers = [];
const settingsSections = [];
const lintChecks = [];
const byOrder = (a, b) => (a.order ?? 50) - (b.order ?? 50);

/* ================================================================ site manifest */
let site = null, siteRaw = '', allPages = [], pages = [], byId = new Map();
const mdCache = new Map(), renderCache = new Map(), dataCache = new Map();

async function fetchText(url, init) {
  const res = await fetch(url, init);
  if (!res.ok) { const e = new Error(url + ': HTTP ' + res.status); e.status = res.status; throw e; }
  return res.text();
}

function visible(p) { return !p.dev || IS_DEV; }

async function loadSite() {
  siteRaw = await fetchText(SITE_URL, { cache: 'no-cache' });
  const parsed = C.parseJSON(siteRaw);
  if (parsed.error) { const e = new Error('content/site.json does not parse: ' + parsed.error.message); e.json = parsed.error; throw e; }
  site = parsed.value || {};
  site.pages = Array.isArray(site.pages) ? site.pages : [];
  site.situations = Array.isArray(site.situations) ? site.situations : [];
  site.changes = Array.isArray(site.changes) ? site.changes : [];
  site.modules = Array.isArray(site.modules) ? site.modules : [];
  site.data = site.data && typeof site.data === 'object' ? site.data : {};
  allPages = site.pages.filter((p) => p && p.id && p.file);
  pages = allPages.filter(visible);
  byId = new Map(allPages.map((p) => [p.id, p]));
}

function pageHref(id, anchor) { return '#/' + id + (anchor ? '/' + anchor : ''); }
function hrefPage(href) { const m = /^#\/([^/?#]+)/.exec(href || ''); return m ? byId.get(decodeURIComponent(m[1])) : null; }
function booksPageId() { const p = byId.get('books'); return p && visible(p) ? 'books' : null; }
function companies() { return pages.filter((p) => p.company).map((p) => ({ id: p.company, name: p.title, page: p.id })); }
function companiesPage() { const p = byId.get('companies'); return p && visible(p) ? p : null; }

function loadMarkdown(p) {
  const key = p.file + '|' + (p.checked || '');
  if (!mdCache.has(key)) {
    const url = p.file + '?v=' + encodeURIComponent(p.checked || site.version || APP_VERSION);
    const pr = fetchText(url);
    pr.catch(() => mdCache.delete(key));
    mdCache.set(key, pr);
  }
  return mdCache.get(key);
}

/** Render a page once (detached). Views clone meta.el; search and lint read it. */
function getRendered(p) {
  const key = p.id + '|' + (p.checked || '');
  if (!renderCache.has(key)) {
    const pr = loadMarkdown(p).then((md) => {
      const meta = C.renderPage(window.marked, md, p, { booksPage: booksPageId() });
      meta.md = md;
      return meta;
    });
    pr.catch(() => renderCache.delete(key));
    renderCache.set(key, pr);
  }
  return renderCache.get(key);
}

/** Optional JSON data declared in site.json "data" (plan, companies). Resolves null when not declared. */
function loadData(name) {
  const path = site && site.data && site.data[name];
  if (!path) return Promise.resolve(null);
  if (!dataCache.has(name)) {
    const pr = fetchText(path, { cache: 'no-cache' }).then((text) => {
      const r = C.parseJSON(text);
      if (r.error) { const e = new Error(path + ' does not parse: ' + r.error.message + ' (line ' + r.error.line + ', column ' + r.error.col + ')'); e.json = r.error; throw e; }
      return r.value;
    });
    pr.catch(() => dataCache.delete(name));
    dataCache.set(name, pr);
  }
  return dataCache.get(name);
}

/* ================================================================ theme */
const THEME_ICONS = {
  system: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
  light: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  dark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
};
const THEME_NAME = { system: 'match system', light: 'light', dark: 'dark' };
function applyTheme() {
  const t = store.theme, root = document.documentElement;
  if (t === 'system') { delete root.dataset.theme; root.style.colorScheme = ''; } else { root.dataset.theme = t; root.style.colorScheme = t; }
  const metas = $$('meta[name="theme-color"]');
  if (t === 'system') {
    if (metas[0]) { metas[0].setAttribute('media', '(prefers-color-scheme: light)'); metas[0].content = '#ffffff'; }
    if (metas[1]) { metas[1].setAttribute('media', '(prefers-color-scheme: dark)'); metas[1].content = '#0e1014'; }
  } else metas.forEach((m) => { m.removeAttribute('media'); m.content = t === 'dark' ? '#0e1014' : '#ffffff'; });
  const b = $('#theme-btn');
  b.innerHTML = THEME_ICONS[t];
  b.setAttribute('aria-label', 'Theme: ' + THEME_NAME[t] + '. Change theme');
  b.title = 'Theme: ' + THEME_NAME[t];
}
function setTheme(t) { store.theme = t; save(); applyTheme(); }

/* ================================================================ sidebar */
const openGroups = {};
let current = { key: '', page: null };

function navLink(p) {
  let st = '';
  if (isUpdated(p)) st = '<span class="st upd" title="Updated since you reviewed it"><span aria-hidden="true">\u25cf</span><span class="sr"> (updated since you reviewed it)</span></span>';
  else if (store.reviewed[p.id]) st = '<span class="st ok" title="Reviewed"><span aria-hidden="true">\u2713</span><span class="sr"> (reviewed)</span></span>';
  const cur = current.page === p.id ? ' aria-current="page"' : '';
  return '<li><a href="' + pageHref(p.id) + '" data-goal="' + esc(p.goal || 'both') + '"' + cur + '>' + esc(p.title) + st + '</a></li>';
}
function isUpdated(p) { const r = store.reviewed[p.id]; return !!(r && p.checked && p.checked > r); }

function shelfItems(shelf) {
  const items = [], groups = new Map();
  pages.filter((p) => p.shelf === shelf).forEach((p) => {
    if (!p.group) { items.push({ page: p }); return; }
    if (!groups.has(p.group)) { const g = { group: p.group, pages: [] }; groups.set(p.group, g); items.push(g); }
    groups.get(p.group).pages.push(p);
  });
  return items;
}
/** Closed by default, except each shelf's first group and, once My loops is set, the group with company pages. */
function defaultOpen(g, first) { return !!first || (store.loops.length > 0 && g.pages.some((p) => p.company)); }
function groupHTML(g, first) {
  const hasCurrent = g.pages.some((p) => p.id === current.page);
  const open = hasCurrent || (openGroups[g.group] ?? defaultOpen(g, first));
  const upd = g.pages.some(isUpdated) ? '<span class="st upd" title="Has updated pages"><span aria-hidden="true">\u25cf</span><span class="sr"> (has updated pages)</span></span>' : '';
  let list;
  const cos = g.pages.filter((p) => p.company);
  if (cos.length && store.loops.length) {
    const rest = g.pages.filter((p) => !p.company);
    const mine = cos.filter((p) => store.loops.includes(p.company)), other = cos.filter((p) => !store.loops.includes(p.company));
    list = rest.map(navLink).join('') + (mine.length ? '<li class="sub-label">My loops</li>' + mine.map(navLink).join('') + (other.length ? '<li class="sub-label">Other companies</li>' : '') : '') + other.map(navLink).join('');
  } else list = g.pages.map(navLink).join('');
  return '<li><details data-group="' + esc(g.group) + '"' + (open ? ' open' : '') + '><summary>' + esc(g.group) + upd + '<span class="count" aria-label="' + g.pages.length + ' pages">' + g.pages.length + '</span></summary><ul>' + list + '</ul></details></li>';
}
function renderSidebar() {
  const y = sidebar.scrollTop;
  let h = '<ul class="nav"><li><a href="#/"' + (current.page === '__home' ? ' aria-current="page"' : '') + ' data-goal="both">Home</a></li></ul>';
  SHELVES.forEach((s) => {
    const items = shelfItems(s.id);
    if (s.id === 'reference' && !items.length) return;
    const firstGroup = items.find((it) => !it.page);
    // Reference opens with the About section as its own row (a link into Experts, never the current page).
    const about = s.id === 'reference' ? '<li><a href="' + ABOUT_HREF + '">How this site is curated</a></li>' : '';
    h += '<div class="shelf shelf-' + s.id + '"><h2 class="shelf-title">' + esc(s.title) + '</h2>';
    h += items.length ? '<ul class="nav">' + about + items.map((it) => (it.page ? navLink(it.page) : groupHTML(it, it === firstGroup))).join('') + '</ul>' : '<p class="shelf-empty">No pages yet.</p>';
    h += '</div>';
  });
  h += '<p class="side-foot">' + (IS_DEV ? '<strong>Dev mode:</strong> dev pages are listed. ' : '') + 'Progress is saved in this browser only. Export it from Settings.</p>';
  sidebar.innerHTML = h;
  sidebar.scrollTop = y;
  const a = sidebar.querySelector('a[aria-current="page"]');
  if (a && (a.offsetTop < sidebar.scrollTop + 40 || a.offsetTop > sidebar.scrollTop + sidebar.clientHeight - 60)) sidebar.scrollTop = Math.max(0, a.offsetTop - sidebar.clientHeight / 3);
}
// Remember only what the reader chose: a click (or Enter/Space) on a group's summary, which fires before the toggle.
// Opens done by code (the current page's group, print, defaults) are never stored.
sidebar.addEventListener('click', (e) => { const s = e.target.closest('details[data-group] > summary'); if (s && sidebar.contains(s)) openGroups[s.parentElement.dataset.group] = !s.parentElement.open; });

/* ================================================================ drawer and tab bar */
function setBehindDrawerInert(on) { main.inert = on; rail.inert = on; }
function openDrawer() {
  document.body.classList.add('nav-open');
  setBehindDrawerInert(true);
  $('#browse-btn').setAttribute('aria-expanded', 'true');
  const a = sidebar.querySelector('a[aria-current="page"]') || sidebar.querySelector('a, summary');
  if (a) requestAnimationFrame(() => a.focus({ preventScroll: false }));
}
function closeDrawer(returnFocus) {
  if (!document.body.classList.contains('nav-open')) return;
  document.body.classList.remove('nav-open');
  setBehindDrawerInert(false);
  $('#browse-btn').setAttribute('aria-expanded', 'false');
  if (returnFocus) $('#browse-btn').focus();
}
$('#browse-btn').addEventListener('click', () => (document.body.classList.contains('nav-open') ? closeDrawer(false) : openDrawer()));
$('#scrim').addEventListener('click', () => closeDrawer(false));
PHONE.addEventListener('change', (e) => { if (!e.matches) closeDrawer(false); });
function updateTabbar() {
  const home = $('#tabbar [data-tab="home"]'), co = $('#tabbar [data-tab="companies"]');
  const isHome = current.page === '__home';
  const p = current.page && byId.get(current.page);
  const isCo = current.page === 'companies' || current.view === 'companies' || !!(p && p.company);
  home.toggleAttribute('aria-current', false); co.toggleAttribute('aria-current', false);
  if (isHome) home.setAttribute('aria-current', 'page');
  if (isCo) co.setAttribute('aria-current', 'page');
}

/* ================================================================ shared fragments */
function setTitle(t) { document.title = (t ? t + ' \u00b7 ' : '') + 'Interview Prep'; }
const CRUMB_SEP = ' <span class="crumb-sep" aria-hidden="true">\u203a</span> ';
function crumbCurrent(title) { return '<span aria-current="page" title="' + esc(title) + '">' + esc(title) + '</span>'; }
function crumbsHTML(p) {
  let h = '<a href="#/">Home</a>';
  // The shelf crumb and its separator hide below 700px, so the line stays short enough not to wrap.
  if (p.shelf && SHELF_NAME[p.shelf]) h += '<span class="crumb-shelf">' + CRUMB_SEP + esc(SHELF_NAME[p.shelf]) + '</span>';
  // Company pages: the group crumb opens the overview; other group crumbs are plain text.
  if (p.group) h += CRUMB_SEP + (p.company && companiesPage() ? '<a href="' + pageHref('companies') + '">' + esc(p.group) + '</a>' : '<span>' + esc(p.group) + '</span>');
  return '<nav class="crumbs" aria-label="Breadcrumb">' + h + CRUMB_SEP + crumbCurrent(p.title) + '</nav>';
}
function simpleCrumbs(title) { return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>' + CRUMB_SEP + crumbCurrent(title) + '</nav>'; }
function reviewBtnHTML(p) {
  const r = store.reviewed[p.id];
  return '<button class="btn" type="button" data-review aria-pressed="' + (r ? 'true' : 'false') + '">' + (r ? '\u2713 Reviewed ' + esc(r) : 'Mark reviewed') + '</button>';
}
function meterHTML(done, total, label) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '" aria-label="' + esc(label) + '" aria-valuetext="' + done + ' of ' + total + '"><span style="width:' + pct + '%"></span></div>';
}
function githubUrl(kind, file) { return 'https://github.com/' + (site.repo || 'tanmaysule/interview-prep') + '/' + kind + '/' + (site.branch || 'main') + '/' + file; }
function remember(p) {
  store.recent = [p.id].concat(store.recent.filter((x) => x !== p.id)).slice(0, 5);
  save();
}

/* ================================================================ views */
function viewBootError(err) {
  const where = err && err.json ? ' (line ' + err.json.line + ', column ' + err.json.col + ')' : '';
  main.innerHTML = '<article class="article"><h1 tabindex="-1">Interview Prep</h1><div class="error-card" role="alert"><h2>The site could not start</h2><p>' + esc(err && err.message ? err.message : String(err)) + esc(where) + '</p>' +
    '<p>Pages are still readable as Markdown in the <a href="https://github.com/tanmaysule/interview-prep/tree/main/content">content folder on GitHub</a>.</p></div></article>';
  rail.hidden = true;
  setTitle('Error');
}

function homeCtx() { return { IP, store, site, pages, today: TODAY, prevVisit: PREV_VISIT, esc, pill: C.pillHTML }; }

/** "Jump to a situation" (D17), shared by the setup block and plan.js's Preparing lane: every visible situation,
    no cap, under two sub-headings one level below `tag`: interview situations, then the rest (on the job). */
function situationsHTML(hid, tag) {
  const lvl = Math.min(Math.max(Number(String(tag).slice(1)) || 2, 2), 5), sub = 'h' + (lvl + 1);
  const head = '<h' + lvl + ' class="' + (lvl === 2 ? 'sec' : 'sub') + '" id="' + esc(hid) + '">Jump to a situation</h' + lvl + '>';
  const list = site.situations.filter((s) => { const p = hrefPage(s.href); return !p || visible(p); });
  if (!list.length) return head + '<p class="empty-note">Situations appear here as pages are published.</p>';
  const group = (key, title, items) => {
    if (!items.length) return '';
    const id = esc(hid + '-' + key);
    return '<div class="sit-group"><' + sub + ' class="sit-h" id="' + id + '">' + title + '</' + sub + '><ul class="situations" aria-labelledby="' + id + '">' +
      items.map((x) => '<li><a href="' + esc(x.href) + '"><span>' + esc(x.t) + '</span></a></li>').join('') + '</ul></div>';
  };
  return head + '<div class="sit-groups">' + group('int', 'Interview situations', list.filter((s) => s.goal === 'interview')) +
    group('job', 'On-the-job situations', list.filter((s) => s.goal !== 'interview')) + '</div>';
}
function situationsSection() { return situationsHTML('h-sit', 'h2'); }
/** The latest 5 changes whose page is visible, newest first (What changed and the hero's "(N new)" count). */
function changesList() {
  return site.changes.filter((c) => { const p = byId.get(c.page); return !p || visible(p); })
    .map((c, i) => ({ c, i })).sort((a, b) => (b.c.date || '').localeCompare(a.c.date || '') || a.i - b.i).map((x) => x.c).slice(0, 5);
}
const isNewChange = (c) => !!(PREV_VISIT && c.date > PREV_VISIT);
function newChangeCount() { return changesList().filter(isNewChange).length; }
function changesSection() {
  const list = changesList(), isNew = isNewChange;
  const n = list.filter(isNew).length; // the same count as newChangeCount() in the hero
  let h = '<h2 class="sec" id="h-new">What changed' + (n ? ' <span class="new">' + n + ' new since your last visit</span>' : '') + '</h2>';
  if (!list.length) return h + '<p class="empty-note">Nothing yet.</p>';
  // A change names its page, or none for a site-wide entry. "replaces" (rule 9) is for editors and is not shown.
  h += '<ul class="changes" aria-labelledby="h-new">' + list.map((c) => {
    const p = byId.get(c.page);
    const head = p ? '<a href="' + pageHref(p.id) + '">' + esc(p.title) + '</a>' : c.page ? esc(c.page) : '';
    const tag = isNew(c) ? '<span class="new">New</span>' : '';
    return '<li><time datetime="' + esc(c.date) + '">' + esc(c.date) + '</time><span>' + (head ? head + tag + ': ' + esc(c.text) : esc(c.text) + tag) + '</span></li>';
  }).join('') + '</ul>';
  return h;
}

const GH_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const repoUrl = () => 'https://github.com/' + (site.repo || 'tanmaysule/interview-prep');
// Home hero (D15), the same in every mode: the goal line and four links always show; "How this site works"
// opens only when the reader chose it (store.intro === 'open'; null and 'closed' are closed). The choice is
// saved from summary clicks in the global click handler, never from code-driven opens such as print.
function introHTML() {
  const ext = (href, html, cls) => '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(href) + '" target="_blank" rel="noopener">' + html + '<span class="sr"> (opens in a new tab)</span></a>';
  const n = newChangeCount();
  return '<div class="intro"><p class="goal-line">' + esc(GOAL_LINE) + '</p>' +
    '<p class="intro-links">' + ext(repoUrl(), GH_SVG + 'GitHub repo', 'intro-repo') +
    ext(repoUrl() + '/issues/new/choose', 'Suggest an update or report a mistake') +
    '<a href="' + ABOUT_HREF + '">How this site is curated</a>' +
    '<button type="button" class="linkish" data-jump="h-new">What changed' + (n ? ' (' + n + ' new)' : '') + '</button></p>' +
    '<details class="intro-more" id="intro-more"' + (store.intro === 'open' ? ' open' : '') + '><summary>How this site works</summary>' +
    '<ul class="intro-list">' +
    '<li><strong>Where it comes from:</strong> curated from public expert guides, company sources and pay data. Every claim links its source, a confidence rating and the date it was checked (<a href="' + ABOUT_HREF + '">how it\'s curated</a>).</li>' +
    '<li><strong>How to use it:</strong> set your companies and a start date below for a week-by-week plan, or press <kbd>/</kbd> to search any topic. Your progress stays in this browser.</li>' +
    '<li><strong>Want something updated or added?</strong> It\'s open source: open an issue on GitHub.</li>' +
    '</ul></details></div>';
}

/** No plan yet: same rule as plan.js mode() === 'setup' (not hired, no ISO plan start date). */
function setupMode() { return store.status !== 'hired' && !(typeof store.planStart === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(store.planStart)); }
/** Home map (D16): one card per shelf from site.json (start rows, then every group with its blurb and page titles),
    then the Reference line. Dev pages never show here. `setup` adds the "Set up your plan" jump to the Study plan row. */
function mapHTML(opts = {}) {
  const link = (p) => '<a href="' + pageHref(p.id) + '">' + esc(p.title) + '</a>';
  const links = (list) => '<ul class="map-links">' + list.map((p) => '<li>' + link(p) + '</li>').join('') + '</ul>';
  const blurbs = site.groups && typeof site.groups === 'object' ? site.groups : {};
  const live = (shelf) => pages.filter((p) => p.shelf === shelf && !p.dev);
  const cards = SHELVES.filter((s) => s.id !== 'reference').map((s) => {
    const shelfPages = live(s.id);
    if (!shelfPages.length) return '';
    // Start rows: pages with a "start" label, in site.json order (a top-level page without one still gets a row).
    const starts = shelfPages.filter((p) => p.start || !p.group).map((p) => {
      const btn = opts.setup && p.id === 'study-plan' && IP.plan && IP.plan.data
        ? '<button type="button" class="btn map-setup" data-jump="setup-card" data-focus="input[data-setup-loop]">Set up your plan</button>' : '';
      return '<li>' + (p.start ? '<span class="map-start">' + esc(p.start) + ':</span> ' : '') + link(p) +
        (p.blurb ? '<span class="map-blurb">' + esc(p.blurb) + '</span>' : '') + btn + '</li>';
    });
    const groups = shelfItems(s.id).filter((it) => !it.page).map((g) => ({ group: g.group, pages: g.pages.filter((p) => !p.dev) })).filter((g) => g.pages.length);
    const groupsHTML = groups.map((g) => {
      const b = blurbs[g.group] && typeof blurbs[g.group].blurb === 'string' ? '<p class="map-blurb">' + esc(blurbs[g.group].blurb) + '</p>' : '';
      // A group over 10 pages (Companies) shows its first page and a computed count of the rest.
      const body = g.pages.length > 10
        ? '<ul class="map-links"><li>' + link(g.pages[0]) + ' <span class="muted">and ' + (g.pages.length - 1) + ' company guides, A to Z</span></li></ul>'
        : links(g.pages);
      return '<div class="map-group"><h4>' + esc(g.group) + '</h4>' + b + body + '</div>';
    }).join('');
    return '<div class="door door-' + s.id + '"><h3>' + esc(s.title) + '</h3>' + (starts.length ? '<ul class="map-starts">' + starts.join('') + '</ul>' : '') + groupsHTML + '</div>';
  }).join('');
  const ref = SHELVES.find((s) => s.id === 'reference'), refPages = live('reference');
  const refHTML = refPages.length ? '<div class="map-ref"><span class="map-ref-h">' + esc(ref.title) + ':</span>' + links(refPages) + '</div>' : '';
  return '<h2 class="sr" id="h-map">What this site covers</h2><div class="doors">' + cards + '</div>' + refHTML;
}

function viewHome() {
  const art = document.createElement('article');
  art.className = 'article home';
  art.innerHTML = '<header class="hero"><p class="eyebrow slot" data-slot="home-eyebrow"></p><h1 tabindex="-1">Interview Prep</h1>' + introHTML() + '</header>';
  // Setup mode: map (20), then plan.js's setup card (25) and situations (50). Plan modes: plan.js's dashboard (10),
  // then the same map closed under "Browse the site" (80). What changed (90) always closes the page.
  const core = [
    { id: 'start', order: 20, render: () => (setupMode() ? mapHTML({ setup: true }) : null) },
    { id: 'situations', order: 50, render: situationsSection },
    { id: 'browse', order: 80, render: () => (setupMode() ? null : '<details class="browse"><summary>Browse the site</summary>' + mapHTML() + '</details>') },
    { id: 'changes', order: 90, render: changesSection }
  ];
  const ctx = homeCtx();
  ctx.eyebrow = art.querySelector('[data-slot="home-eyebrow"]');
  const sections = core.filter((s) => !homeSections.some((m) => m.id === s.id)).concat(homeSections).sort(byOrder);
  sections.forEach((s) => {
    let out;
    try { out = s.render(ctx); } catch (e) { console.error('Home section "' + s.id + '" failed', e); return; }
    if (out == null || out === false) return;
    const wrap = document.createElement('section');
    wrap.className = 'home-sec';
    wrap.dataset.home = s.id;
    if (typeof out === 'string') wrap.innerHTML = out; else wrap.appendChild(out);
    art.appendChild(wrap);
  });
  main.replaceChildren(art);
  rail.hidden = false;
  rail.innerHTML = '<div class="rail-card" style="margin-top:0"><p class="rail-title">Shortcuts</p><dl class="keys"><dt><kbd>/</kbd></dt><dd>Search</dd><dt><kbd>&#8984;</kbd> <kbd>K</kbd></dt><dd>Search anywhere</dd><dt><kbd>?</kbd></dt><dd>All shortcuts</dd></dl></div>' +
    '<div class="rail-card"><p class="rail-title">Your progress</p><p>Saved in this browser only' + (store.lastExport ? '. Last export ' + esc(store.lastExport) : '') + '.</p><button class="btn btn-sm" type="button" data-export>Export progress</button></div>';
  setTitle('');
  emit('home', { article: art, ctx });
}

/** The section a "Go to checklist" link targets: the one around the first checkbox; if that sits in the lead,
    the first section holding a checkbox; '' when no section holds one. */
function checkSec(root) {
  const first = root.querySelector('input[data-check]');
  if (!first) return '';
  const sec = first.closest('section[data-sec]') || $$('section[data-sec]', root).find((s) => s.querySelector('input[data-check]'));
  return sec ? sec.dataset.sec : '';
}
function checkText(meta) { return meta.checks.filter((c) => store.checks[c.key]).length + ' of ' + meta.checks.length + ' checked'; }
const checkLabel = (text) => 'Checklist: ' + text + ', go to checklist';
function metaProgressHTML(p, meta, sec) {
  const text = checkText(meta);
  return sec ? '<a class="meta-progress" href="' + pageHref(p.id, sec) + '" aria-label="' + esc(checkLabel(text)) + '">' + text + '</a>' : '<span class="meta-progress">' + text + '</span>';
}
/** Pages of the same group, then the group's extra links, when site.json gives the group a "strip". */
function sibsHTML(p) {
  const g = p.group && site.groups && site.groups[p.group];
  if (!g || !Array.isArray(g.strip)) return '';
  const items = pages.filter((q) => q.group === p.group).map((q) => '<li><a href="' + pageHref(q.id) + '"' + (q === p ? ' aria-current="page"' : '') + '>' + esc(q.title) + '</a></li>');
  g.strip.forEach((s) => { if (s && s.t && s.href) items.push('<li><a href="' + esc(s.href) + '">' + esc(s.t) + '</a></li>'); });
  return '<nav class="sibs" aria-label="' + esc(p.group + ' pages') + '"><ul>' + items.join('') + '</ul></nav>';
}
function headerHTML(p, meta, sec) {
  const mins = meta ? Math.max(1, Math.round(meta.words / 230)) : null;
  return crumbsHTML(p) +
    '<div class="title-row"><h1 tabindex="-1">' + esc(p.title) + '</h1><div class="page-actions">' + reviewBtnHTML(p) + '<span class="slot" data-slot="header-actions"></span></div></div>' +
    '<div class="page-meta">' + C.pillHTML(p.goal || 'both') +
    (isUpdated(p) ? '<span class="new">Updated since you reviewed it</span>' : '') +
    (mins ? '<span>' + mins + ' min read</span>' : '') +
    (meta && meta.checks.length ? metaProgressHTML(p, meta, sec) : '') +
    (p.checked ? '<span class="muted">Checked ' + esc(p.checked) + '</span>' : '<span class="muted">Not checked yet</span>') +
    (p.dev ? '<span class="new">Dev page</span>' : '') + '</div>' +
    sibsHTML(p) +
    '<div class="slot" data-slot="header-chips"></div>';
}
function sourcesHTML(body) {
  const seen = new Set(), items = [];
  $$('a.ext', body).forEach((a) => {
    const href = a.getAttribute('href');
    if (seen.has(href)) return;
    seen.add(href);
    let conf = '';
    for (let n = a.nextSibling; n; n = n.nextSibling) {
      if (n.nodeType === 3 && !n.textContent.trim()) continue;
      if (n.nodeType === 1 && n.matches('.conf,.lbl')) { if (n.matches('.conf')) { conf = n.dataset.badge; break; } continue; }
      break;
    }
    let host = '';
    try { host = new URL(href).hostname.replace(/^www\./, ''); } catch (e) { host = ''; }
    items.push('<li><a class="ext" href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(C.textOf(a)) + '<span class="sr"> (opens in a new tab)</span></a>' +
      (conf ? ' ' + C.badgeHTML(conf) : '') + (host ? ' <span class="muted">' + esc(host) + '</span>' : '') + '</li>');
  });
  return items.length ? '<details class="more sources-block"><summary>Sources (' + items.length + ')</summary><ol class="sources">' + items.join('') + '</ol></details>' : '';
}
/** "Next", or "Next: <shelf>" / "Next: <group>" when the neighbour sits on another shelf or in another group. */
function neighbourLabel(word, p, q) {
  if (q.shelf !== p.shelf) return word + ': ' + (SHELF_NAME[q.shelf] || q.shelf);
  if (q.group && q.group !== p.group) return word + ': ' + q.group;
  return word;
}
function prevNextHTML(p) {
  if (p.dev) return '';
  const order = pages.filter((q) => !q.dev), i = order.indexOf(p), prev = i > 0 ? order[i - 1] : null, next = i >= 0 ? order[i + 1] : null;
  if (!prev && !next) return '';
  return '<nav class="prevnext" aria-label="Previous and next page">' +
    (prev ? '<a class="prev" href="' + pageHref(prev.id) + '"><small>' + esc(neighbourLabel('Previous', p, prev)) + '</small>' + esc(prev.title) + '</a>' : '<span></span>') +
    (next ? '<a class="next" href="' + pageHref(next.id) + '"><small>' + esc(neighbourLabel('Next', p, next)) + '</small>' + esc(next.title) + '</a>' : '') + '</nav>';
}
function footHTML(p) {
  const ext = (href, html, cls) => '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(href) + '" target="_blank" rel="noopener">' + html + '<span class="sr"> (opens in a new tab)</span></a>';
  const issue = repoUrl() + '/issues/new?template=correction.yml&title=' + encodeURIComponent('Correction: ' + p.title) + '&page=' + encodeURIComponent(location.origin + location.pathname + pageHref(p.id));
  return '<footer class="page-foot"><a href="' + ABOUT_HREF + '">About</a>' + ext(issue, 'Report a mistake') + ext(githubUrl('edit', p.file), 'Edit on GitHub') +
    ext(githubUrl('blob', p.file), 'Source: <code>' + esc(p.file) + '</code>', 'foot-src') +
    '<p class="foot-note">Independent guide, not affiliated with or endorsed by any company named.</p></footer>';
}
function tocHTML(art, pageId) {
  return $$('section[data-sec] > h2, section[data-sec] > h3', art).map((h) =>
    '<li class="toc-' + h.tagName.toLowerCase() + '"><a href="' + pageHref(pageId, h.id) + '" data-toc="' + esc(h.id) + '">' + esc(h.dataset.label) + '</a></li>').join('');
}
function railProgress(p, meta, sec) {
  const done = meta.checks.filter((c) => store.checks[c.key]).length, total = meta.checks.length;
  return '<div class="rail-card" id="rail-progress-card"><p class="rail-title">This page</p><p id="rail-progress">' + done + ' of ' + total + ' checklist items done</p>' + meterHTML(done, total, 'Checklist progress on this page') +
    (sec ? '<p class="rail-go"><a href="' + pageHref(p.id, sec) + '">Go to checklist</a></p>' : '') + '</div>';
}
/* Below 1240px "On this page" sits in a bar under the header, with a Top button. The bar is sticky on pages with
   6 or more entries (H2s and H3s), so Expected salaries (4 H2s, 11 H3s) gets one and an 800-word page with 4 does not. */
const STICKY_TOC_ENTRIES = 6;
function tocBarHTML(toc, sticky) {
  return '<div class="toc-bar' + (sticky ? ' is-sticky' : '') + '"><details class="more toc-inline"><summary>On this page<span class="toc-cur" aria-hidden="true"></span></summary><ul class="toc">' + toc + '</ul></details>' +
    '<button class="toc-top" type="button" aria-label="Back to top of page">Top</button></div>';
}

/* On the page's own copy (lint and search read the cached render, where the strip comes first):
   the TL;DR moves above the two-goal strip, and each strip column becomes a <details> with a count,
   open from 700px up at render time and closed on phones. */
const WIDE_STRIP = window.matchMedia('(min-width: 700px)');
function arrangeLead(body) {
  const lead = body.querySelector(':scope > section.lead');
  const strip = lead && lead.querySelector(':scope > .goals');
  if (!strip) return;
  const tldr = lead.querySelector(':scope > .tldr');
  if (tldr) strip.before(tldr);
  const open = WIDE_STRIP.matches;
  [...strip.querySelectorAll(':scope > .goal-col')].forEach((col) => {
    const det = document.createElement('details');
    [...col.attributes].forEach((a) => det.setAttribute(a.name, a.value));
    const sum = document.createElement('summary');
    const head = document.createElement('span');
    head.className = 'goal-head';
    const oldHead = col.querySelector(':scope > .goal-head');
    if (oldHead) { head.append(...oldHead.childNodes); oldHead.remove(); }
    sum.appendChild(head);
    const n = col.querySelectorAll(':scope > ul > li, :scope > ol > li').length;
    if (n) sum.insertAdjacentHTML('beforeend', '<span class="goal-count">' + n + (n === 1 ? ' point' : ' points') + '</span>');
    sum.insertAdjacentHTML('beforeend', '<span class="goal-chev" aria-hidden="true"></span>');
    det.append(sum, ...col.childNodes);
    det.open = open;
    col.replaceWith(det);
  });
}

async function viewPage(p, token) {
  main.innerHTML = '<article class="article"><p class="boot">Loading ' + esc(p.title) + '…</p></article>';
  let meta;
  try { meta = await getRendered(p); } catch (e) {
    if (token !== routeToken) return false;
    main.innerHTML = '<article class="article">' + crumbsHTML(p) + '<h1 tabindex="-1">' + esc(p.title) + '</h1><div class="error-card" role="alert"><p>Could not load <code>' + esc(p.file) + '</code>: ' + esc(e.message) + '.</p>' +
      (IS_DEV ? '<p>Check the path in site.json, then open the <a href="#/lint">curation check</a>.</p>' : '<p>Reload to try again, or read <a href="' + esc(githubUrl('blob', p.file)) + '" target="_blank" rel="noopener">this page on GitHub<span class="sr"> (opens in a new tab)</span></a>.</p>') + '</div></article>';
    rail.hidden = true; setTitle(p.title);
    return true;
  }
  if (token !== routeToken) return false;
  const art = document.createElement('article');
  art.className = 'article page-' + (p.goal || 'both');
  const body = meta.el.cloneNode(true);
  arrangeLead(body);
  const sec = checkSec(body);
  art.innerHTML = headerHTML(p, meta, sec);
  art.appendChild(body);
  // Slot right after the two-goal strip (or at the top of the body): "From your plan", loop strip, etc.
  const strip = body.querySelector('.goals');
  const after = document.createElement('div');
  after.className = 'slot';
  after.dataset.slot = 'after-strip';
  if (strip) strip.after(after); else body.prepend(after);
  art.insertAdjacentHTML('beforeend', sourcesHTML(body) + prevNextHTML(p) + footHTML(p));
  main.replaceChildren(art);
  C.enhance(art, { page: p, store, widgets, companies: companies(), loops: store.loops, widgetCtx: { IP, page: p, store, site, loadData } });
  const toc = tocHTML(art, p.id);
  const sticky = !!toc && $$('section[data-sec] > h2, section[data-sec] > h3', art).length >= STICKY_TOC_ENTRIES;
  if (toc) art.querySelector('[data-slot="header-chips"]').insertAdjacentHTML('afterend', tocBarHTML(toc, sticky));
  document.documentElement.classList.toggle('has-tocbar', sticky);
  rail.hidden = false;
  rail.innerHTML = (meta.checks.length ? railProgress(p, meta, sec) : '') +
    (toc ? '<p class="rail-title">On this page</p><ul class="toc">' + toc + '</ul>' : '') +
    '<div class="rail-card"><p class="rail-title">Labels</p><ul class="labels-key">' +
    '<li>' + C.badgeHTML('H') + ' ' + C.badgeHTML('M') + ' ' + C.badgeHTML('L') + ' Source confidence: high, medium or low</li>' +
    '<li>' + C.badgeHTML('ours') + ' Our own view, not a source\u2019s</li>' +
    '<li>' + C.badgeHTML('vendor') + ' Figures from a company that sells interview prep</li>' +
    '<li>' + C.badgeHTML('outdated') + ' A company-process fact more than 18 months old</li></ul></div>';
  startSpy(art);
  setTitle(p.title);
  remember(p);
  const slots = { headerActions: art.querySelector('[data-slot="header-actions"]'), headerChips: art.querySelector('[data-slot="header-chips"]'), afterStrip: after };
  const ctx = { IP, page: p, article: art, body, meta, slots, store, site, loadData };
  pageEnhancers.forEach((fn) => { try { fn(ctx); } catch (e) { console.error('Page enhancer failed', e); } });
  emit('page', ctx);
  return true;
}

function viewCompaniesPlaceholder() {
  main.innerHTML = '<article class="article">' + simpleCrumbs('Companies') + '<h1 tabindex="-1">Companies</h1>' +
    '<p class="empty-note">No company pages are published yet.</p></article>';
  rail.hidden = true;
  setTitle('Companies');
}
function viewNotFound(id) {
  main.innerHTML = '<article class="article">' + simpleCrumbs('Not found') + '<h1 tabindex="-1">Page not found</h1><p>No page is called <code>' + esc(id) + '</code>. <button class="link-btn" type="button" data-open-search="' + esc(id) + '">Search for it</button> or go <a href="#/">home</a>.</p></article>';
  rail.hidden = true;
  setTitle('Not found');
}

/* ---------- lazy modules: search and lint */
let searchMod = null;
function loadSearch() { if (!searchMod) searchMod = import('./search.js').then((m) => { m.init(IP); return m; }); return searchMod; }
let lintMod = null;
function loadLint() { if (!lintMod) lintMod = import('./lint.js'); return lintMod; }

async function viewSearch(q, token) {
  main.innerHTML = '<article class="article search-page">' + simpleCrumbs('Search') + '<h1 tabindex="-1">Search</h1><p class="boot">Loading search…</p></article>';
  rail.hidden = true;
  setTitle('Search');
  const m = await loadSearch();
  if (token !== routeToken) return false;
  await m.renderPage(q, main.querySelector('.search-page'));
  return true;
}
async function viewLint(token) {
  main.innerHTML = '<article class="article">' + simpleCrumbs('Curation check') + '<h1 tabindex="-1">Curation check</h1><p class="boot" id="lint-status" aria-live="polite">Checking every page…</p></article>';
  rail.hidden = true;
  setTitle('Curation check');
  const m = await loadLint();
  const results = await m.run(IP);
  window.__lint = results;
  document.documentElement.dataset.lint = results.ok ? 'pass' : 'fail';
  window.dispatchEvent(new CustomEvent('ip:lint', { detail: results }));
  if (token !== routeToken) return false;
  m.renderView(results, main.querySelector('.article'), IP);
  return true;
}

/* ---------- TOC scrollspy: marks the section being read in the rail and the "On this page" bar. */
// Safari has no 'scrollend' event: there, a scroll pause of 120 ms stands in for it.
const HAS_SCROLLEND = 'onscrollend' in window;
let spy = null, spySync = null, spyOnScroll = null, spyTimer = 0;
function startSpy(art) {
  if (spy) spy.disconnect();
  if (spyOnScroll) { window.removeEventListener('scrollend', spyOnScroll); window.removeEventListener('scroll', spyOnScroll); }
  clearTimeout(spyTimer);
  spy = spySync = spyOnScroll = null;
  if (!('IntersectionObserver' in window)) return;
  const heads = $$('section[data-sec] > h2, section[data-sec] > h3', art);
  const setActive = (id) => {
    $$('[data-toc]').forEach((a) => { if (a.dataset.toc === id) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
    const cur = art.querySelector('.toc-cur'), link = id && art.querySelector('.toc-bar [data-toc="' + CSS.escape(id) + '"]');
    if (cur) cur.textContent = link ? ' \u00b7 ' + link.textContent : '';
  };
  // The band starts below the top bar and the sticky "On this page" bar: the same offset anchors scroll to.
  const top = Math.round(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)) || 72;
  spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-' + top + 'px 0px -70% 0px' });
  heads.forEach((h) => spy.observe(h));
  // A jump (scrollbar drag, Home/End, a fling) can carry every heading past the band between two frames:
  // when scrolling stops, mark the last heading above the band's lower edge.
  spySync = () => {
    if (!art.isConnected) return;
    const limit = window.innerHeight * 0.3;
    let act = null;
    for (const h of heads) { if (h.getBoundingClientRect().top <= limit) act = h; else break; }
    setActive(act ? act.id : '');
  };
  spyOnScroll = HAS_SCROLLEND ? spySync : () => { clearTimeout(spyTimer); spyTimer = setTimeout(spySync, 120); };
  window.addEventListener(HAS_SCROLLEND ? 'scrollend' : 'scroll', spyOnScroll, { passive: true });
}

/* ================================================================ router */
let routeToken = 0;
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: '__home' };
  const parts = raw.split('/');
  if (parts[0] === 'search') return { view: 'search', q: decodeURIComponent(parts.slice(1).join('/')) };
  if (parts[0] === 'lint') return { view: 'lint' };
  return { page: decodeURIComponent(parts[0]), anchor: parts[1] ? decodeURIComponent(parts[1]) : '' };
}
function scrollToAnchor(id) {
  const el = document.getElementById(id);
  if (!el || !main.contains(el)) return false;
  // Open every details around the target (a strip column, a "more" block, Sources), innermost first.
  for (let d = el.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true;
  el.scrollIntoView({ behavior: REDUCED.matches ? 'auto' : 'smooth', block: 'start' });
  if (!el.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(el.tagName)) el.tabIndex = -1;
  try { el.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  return true;
}
function focusH1() {
  window.scrollTo(0, 0);
  const h1 = main.querySelector('h1');
  if (h1) { try { h1.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
}
async function route(opts = {}) {
  if (!site) return;
  if (location.hash && !location.hash.startsWith('#/')) {
    // Plain #id fragment (skip link and similar): leave it alone.
    return;
  }
  const r = parseHash();
  const key = r.view ? r.view + ':' + (r.q || '') : r.page;
  if (!opts.force && key === current.key && site) { if (r.anchor) scrollToAnchor(r.anchor); else if (!opts.keepScroll) focusH1(); return; }
  const token = ++routeToken;
  current = Object.assign({ key }, r);
  document.documentElement.classList.remove('has-tocbar'); // viewPage sets it again for a page with a sticky bar
  closeDrawer(false);
  if (dialogs.search.open && !opts.keepDialog) dialogs.search.close();
  let shown = true;
  if (r.view === 'search') shown = await viewSearch(r.q, token);
  else if (r.view === 'lint') shown = await viewLint(token);
  else if (r.page === '__home') viewHome();
  else {
    const p = byId.get(r.page);
    if (p) shown = await viewPage(p, token);
    else if (r.page === 'companies') { current.view = 'companies'; viewCompaniesPlaceholder(); }
    else viewNotFound(r.page);
  }
  if (!shown || token !== routeToken) return;
  renderSidebar();
  updateTabbar();
  emit('route', { route: r });
  if (opts.keepScroll) return;
  if (r.anchor) requestAnimationFrame(() => { if (!scrollToAnchor(r.anchor)) focusH1(); });
  else focusH1();
}
function rerender() {
  const y = window.scrollY, f = document.activeElement && document.activeElement.id;
  route({ force: true, keepScroll: true, keepDialog: true }).then(() => {
    window.scrollTo(0, y);
    if (f && document.getElementById(f)) document.getElementById(f).focus({ preventScroll: true });
  });
}
function navigate(href) {
  if (dialogs.search.open) dialogs.search.close();
  if (location.hash === href) route({ force: false }); else location.hash = href;
}

/* ================================================================ dialogs */
const dialogs = { search: $('#search-dialog'), settings: $('#settings-dialog'), keys: $('#keys-dialog') };
const returnFocus = new WeakMap();
function showDialog(d) {
  if (d.open) return;
  returnFocus.set(d, document.activeElement);
  d.showModal();
}
Object.values(dialogs).forEach((d) => d.addEventListener('close', () => {
  const el = returnFocus.get(d);
  if (el && el.isConnected && typeof el.focus === 'function') el.focus({ preventScroll: true });
}));
// Click on the backdrop closes a dialog.
Object.values(dialogs).forEach((d) => d.addEventListener('click', (e) => {
  if (e.target !== d) return;
  const r = d.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
}));

async function openSearch(q) {
  closeDrawer(false);
  showDialog(dialogs.search);
  const input = $('#search-input');
  if (typeof q === 'string') input.value = q;
  input.focus();
  input.select();
  const m = await loadSearch();
  m.open();
}

/* ---------- settings */
function settingsCore() {
  return [
    { id: 'theme', order: 10, render: () => '<fieldset class="set-sec"><legend>Theme</legend><div class="seg">' +
      ['system', 'light', 'dark'].map((t) => '<input type="radio" name="set-theme" id="set-theme-' + t + '" value="' + t + '"' + (store.theme === t ? ' checked' : '') + '><label for="set-theme-' + t + '">' + { system: 'System', light: 'Light', dark: 'Dark' }[t] + '</label>').join('') +
      '</div></fieldset>' },
    { id: 'progress', order: 80, render: () => '<section class="set-sec" aria-labelledby="set-progress"><h3 id="set-progress">Progress</h3><div class="set-row">' +
      '<button class="btn" type="button" id="set-export" data-export>Export (.json)</button>' +
      '<button class="btn" type="button" id="set-import" data-import>Import…</button><input type="file" id="import-file" accept="application/json,.json" hidden>' +
      '<button class="btn btn-danger" type="button" id="set-reset" data-reset>Reset</button></div>' +
      '<p>Saved in this browser only' + (storage ? '' : ' (storage is blocked, so progress lasts for this session only)') + '. Safari can delete site data after 7 days without a visit, so export after big sessions.' + (store.lastExport ? ' Last export: ' + esc(store.lastExport) + '.' : ' No export yet.') + '</p></section>' },
    { id: 'tools', order: 90, render: () => '<section class="set-sec" aria-labelledby="set-tools"><h3 id="set-tools">Tools</h3><div class="set-row">' + (IS_DEV ? '<a class="btn" href="#/lint" data-close-settings>Curation check</a>' : '') + '<button class="btn" type="button" data-keys>Keyboard shortcuts</button></div>' +
      '<p class="muted">Version ' + esc(site ? site.version || APP_VERSION : APP_VERSION) + (IS_DEV ? ' \u00b7 dev mode' : '') + '</p></section>' }
  ];
}
function renderSettings() {
  const body = $('#settings-body');
  const had = document.activeElement && body.contains(document.activeElement) ? document.activeElement.id : '';
  body.replaceChildren();
  const all = settingsCore().filter((s) => !settingsSections.some((m) => m.id === s.id)).concat(settingsSections).sort(byOrder);
  all.forEach((s) => {
    let out;
    try { out = s.render({ IP, store, site }); } catch (e) { console.error('Settings section "' + s.id + '" failed', e); return; }
    if (out == null || out === false) return;
    if (typeof out === 'string') body.insertAdjacentHTML('beforeend', out); else body.appendChild(out);
  });
  // Keep focus where it was (give controls an id to opt in), so re-rendering never drops focus to <body>.
  if (had && document.getElementById(had)) document.getElementById(had).focus();
}
function openSettings() { renderSettings(); showDialog(dialogs.settings); }

/* ---------- export, import, reset */
function exportProgress() {
  store.lastExport = TODAY;
  save();
  const data = JSON.stringify(Object.assign({ site: 'Interview Prep', exported: TODAY }, store), null, 2);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  a.download = 'interview-prep-progress-' + TODAY + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('Progress exported');
}
function mergeImport(incoming) {
  const inc = normalize(incoming), out = { ...store };
  ['tasks', 'checks', 'gates', 'habits', 'reviewed'].forEach((k) => { out[k] = Object.assign({}, store[k], inc[k]); });
  out.recruiter = { ...store.recruiter };
  Object.keys(inc.recruiter).forEach((co) => { out.recruiter[co] = Object.assign({}, store.recruiter[co], inc.recruiter[co]); });
  const union = (a, b) => { const seen = new Set(), res = []; a.concat(b).forEach((x) => { const k = JSON.stringify(x); if (!seen.has(k)) { seen.add(k); res.push(x); } }); return res; };
  out.loops = union(store.loops, inc.loops);
  out.booked = union(store.booked, inc.booked);
  out.bugs = union(store.bugs, inc.bugs);
  out.recent = union(inc.recent, store.recent).slice(0, 5);
  ['planStart', 'jobStart', 'lastExport'].forEach((k) => { if (inc[k]) out[k] = inc[k]; });
  if (incoming.status) out.status = inc.status;
  Object.keys(incoming).forEach((k) => { if (!(k in out) && k !== 'site' && k !== 'exported') out[k] = incoming[k]; });
  out.theme = store.theme; // the theme stays a per-device choice
  out.v = STORE_V;
  return out;
}
function importFile(file) {
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const o = JSON.parse(rd.result);
      if (!o || typeof o !== 'object' || typeof o.v !== 'number') throw new Error('not an export');
      if (o.v > STORE_V) { toast('That export is from a newer version of the site'); return; }
      store = mergeImport(o);
      save(); applyTheme();
      if (dialogs.settings.open) { renderSettings(); $('#set-import').focus(); }
      rerender();
      toast('Imported and merged ' + Object.keys(store.checks).length + ' checklist items');
    } catch (e) { toast('That file is not an Interview Prep export'); }
  };
  rd.readAsText(file);
}
function resetProgress() {
  if (!confirm('Clear all progress in this browser: checklists, reviewed pages, loops, plan dates and notes? Export first if unsure.')) return;
  store = Object.assign(defaults(), { theme: store.theme, lastVisit: TODAY });
  save(); renderSettingsIfOpen(); rerender();
  toast('Progress reset');
}

/* ================================================================ global events */
$('#theme-btn').addEventListener('click', () => {
  const next = { system: 'light', light: 'dark', dark: 'system' }[store.theme];
  setTheme(next);
  toast('Theme: ' + THEME_NAME[next]);
});
$('#settings-btn').addEventListener('click', openSettings);
$('#search-trigger').addEventListener('click', () => openSearch());
$('#tab-search').addEventListener('click', () => openSearch());
$('#search-dialog [data-close-search]').addEventListener('click', () => dialogs.search.close());

document.addEventListener('click', (e) => {
  const t = e.target;
  let b;
  // "How this site works": the click (or Enter/Space) comes before the toggle, so the new state is the opposite of
  // the current one. Nothing listens to toggle, so print and code-driven opens never write store.intro.
  if ((b = t.closest('.intro-more > summary'))) { store.intro = b.parentElement.open ? 'closed' : 'open'; save(); return; }
  // Jump buttons (hero "What changed", map "Set up your plan"): open and scroll to the target, focus it, then
  // focus a control inside it when data-focus names one.
  if ((b = t.closest('[data-jump]'))) {
    const id = b.dataset.jump;
    if (scrollToAnchor(id) && b.dataset.focus) {
      const f = document.getElementById(id).querySelector(b.dataset.focus);
      if (f) { try { f.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    }
    return;
  }
  if ((b = t.closest('[data-export]'))) { exportProgress(); renderSettingsIfOpen(); return; }
  if ((b = t.closest('[data-import]'))) { $('#import-file').click(); return; }
  if ((b = t.closest('[data-reset]'))) { resetProgress(); return; }
  if ((b = t.closest('[data-keys]'))) { if (dialogs.settings.open) dialogs.settings.close(); showDialog(dialogs.keys); return; }
  if ((b = t.closest('[data-close-settings]'))) { if (dialogs.settings.open) dialogs.settings.close(); return; }
  if ((b = t.closest('[data-open-search]'))) { openSearch(b.dataset.openSearch); return; }
  if ((b = t.closest('[data-review]'))) {
    const p = byId.get(current.page);
    if (!p) return;
    if (store.reviewed[p.id]) delete store.reviewed[p.id]; else store.reviewed[p.id] = TODAY;
    save();
    b.setAttribute('aria-pressed', store.reviewed[p.id] ? 'true' : 'false');
    b.textContent = store.reviewed[p.id] ? '\u2713 Reviewed ' + store.reviewed[p.id] : 'Mark reviewed';
    const upd = main.querySelector('.page-meta .new');
    if (upd && !isUpdated(p) && /Updated/.test(upd.textContent)) upd.remove();
    renderSidebar();
    return;
  }
  if ((b = t.closest('.copy'))) {
    const box = b.closest('.script, figure, div');
    const src = box && box.querySelector('.script-body, pre, blockquote');
    if (src) copyText(src.innerText.trim());
    return;
  }
  if ((b = t.closest('a.anchor'))) { copyText(location.href.split('#')[0] + b.getAttribute('href')); return; }
  if ((b = t.closest('.toc-top'))) {
    focusH1();
    // Pressed while a smooth scroll to a section is still running, Chromium applies one more animation frame after the jump.
    const settle = (n) => requestAnimationFrame(() => { if (window.scrollY) window.scrollTo(0, 0); if (n) settle(n - 1); });
    settle(1);
    return;
  }
  if ((b = t.closest('.toc-bar .toc a'))) { const d = b.closest('details'); if (d) d.open = false; } // then follow the link as usual
  if ((b = t.closest('a[href^="#/"]')) && b.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
});
function renderSettingsIfOpen() { if (dialogs.settings.open) renderSettings(); }
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.matches('input[data-check]')) {
    if (t.checked) store.checks[t.dataset.check] = true; else delete store.checks[t.dataset.check];
    save();
    const p = byId.get(current.page);
    if (p) getRendered(p).then((meta) => {
      const art = main.querySelector('.article'), sec = art ? checkSec(art) : '';
      const card = $('#rail-progress-card'); if (card) card.outerHTML = railProgress(p, meta, sec);
      const mp = main.querySelector('.meta-progress');
      if (mp) { mp.textContent = checkText(meta); if (mp.hasAttribute('aria-label')) mp.setAttribute('aria-label', checkLabel(mp.textContent)); }
    });
    return;
  }
  if (t.name === 'set-theme') { setTheme(t.value); return; }
  if (t.id === 'import-file') { const f = t.files && t.files[0]; if (f) importFile(f); t.value = ''; }
});
$('.skip').addEventListener('click', (e) => { e.preventDefault(); const h1 = main.querySelector('h1'); (h1 || main).focus(); });

document.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
  if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey) && !e.altKey) {
    e.preventDefault();
    if (dialogs.search.open) dialogs.search.close(); else openSearch();
    return;
  }
  if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { closeDrawer(true); return; }
  const anyDialog = Object.values(dialogs).some((d) => d.open);
  if (typing || anyDialog || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === '/') { e.preventDefault(); openSearch(); } else if (e.key === '?') { e.preventDefault(); showDialog(dialogs.keys); }
});
window.addEventListener('beforeprint', () => $$('details').forEach((d) => { d.dataset.wasOpen = d.open ? '1' : ''; d.open = true; }));
window.addEventListener('afterprint', () => $$('details').forEach((d) => { if ('wasOpen' in d.dataset) { d.open = d.dataset.wasOpen === '1'; delete d.dataset.wasOpen; } }));
window.addEventListener('hashchange', () => route());

/* ================================================================ service worker (PWA, network-first; see sw.js) */
function setupServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  if (params.get('sw') === '0') {
    navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.unregister()));
    if (window.caches) caches.keys().then((ks) => ks.filter((k) => k.startsWith('interview-prep-')).forEach((k) => caches.delete(k)));
    return;
  }
  const register = () => navigator.serviceWorker.register('sw.js', { scope: './' }).catch((err) => console.warn('Service worker not registered:', err && err.message));
  if (document.readyState === 'complete') register(); else window.addEventListener('load', register, { once: true });
}

/* ================================================================ extension API */
export const IP = {
  version: APP_VERSION,
  isDev: IS_DEV,
  today: () => TODAY,
  prevVisit: PREV_VISIT,
  get store() { return store; },
  get site() { return site; },
  get siteRaw() { return siteRaw; },
  /** Pages visible in this mode (dev pages only with ?dev=1), in site.json order. */
  get pages() { return pages; },
  get allPages() { return allPages; },
  get current() { return current; },
  page: (id) => byId.get(id) || null,
  companies,
  companiesPage,
  templates: TEMPLATE_FILES,
  save,
  update(fn) { fn(store); save(); },
  rerender,
  navigate,
  route,
  toast,
  copyText,
  on, off, emit,
  loadMarkdown, getRendered, loadData, fetchText,
  openSearch, openSettings,
  render: C,
  pill: C.pillHTML,
  esc,
  /** <div data-widget="name"> renderer: fn(el, { IP, page, store, site, loadData }). */
  registerWidget(name, fn) { widgets.set(name, fn); },
  /** "Jump to a situation" HTML: situationsHTML(headingId, 'h2' | 'h3'); groups use the next heading level down. */
  situationsHTML,
  /** Home block: { id, order, render(ctx) -> string | Node | null }. Core ids: start (20, setup mode: the site map),
      situations (50), browse (80, plan modes: the map under "Browse the site"), changes (90). Same id replaces a core block. */
  registerHomeSection(def) { const i = homeSections.findIndex((s) => s.id === def.id); if (i >= 0) homeSections.splice(i, 1); homeSections.push(def); },
  /** Runs after a content page renders: fn({ page, article, body, meta, slots: { headerActions, headerChips, afterStrip } }). */
  registerPageEnhancer(fn) { pageEnhancers.push(fn); },
  /** Settings block: { id, order, render(ctx) -> string | Node }. Core ids: theme (10), progress (80), tools (90). */
  registerSettingsSection(def) { const i = settingsSections.findIndex((s) => s.id === def.id); if (i >= 0) settingsSections.splice(i, 1); settingsSections.push(def); },
  /** Curation check: { rule, name, run(ctx) -> issues[] | null (null = not applicable) }. */
  registerLintCheck(def) { lintChecks.push(def); },
  get lintChecks() { return lintChecks; }
};
window.IP = IP;

/* ================================================================ boot */
async function waitForMarked() {
  if (window.marked) return true;
  if (document.readyState === 'loading') await new Promise((r) => document.addEventListener('DOMContentLoaded', r, { once: true }));
  return !!window.marked;
}

async function boot() {
  store.lastVisit = TODAY;
  save();
  applyTheme();
  setupServiceWorker();
  $('#dev-flag').hidden = !IS_DEV;
  try {
    const [, ok] = await Promise.all([loadSite(), waitForMarked()]);
    if (!ok) throw new Error('The Markdown library (marked 18.4.5) did not load from the CDN. Check the connection, or copy it into assets/vendor/ as the README describes.');
  } catch (err) {
    console.error(err);
    viewBootError(err);
    return;
  }
  for (const m of site.modules) {
    try { await import(new URL(m, document.baseURI).href); } catch (err) { console.error('Module ' + m + ' failed to load', err); }
  }
  emit('ready', IP);
  await route({ force: true });
}
boot();
