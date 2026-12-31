/* companies.js: the company features (FINAL-DESIGN 2.2, 5.4, 5.5, 6.1 and 13: M3).
   Loaded through site.json "modules" after plan.js; reads content/companies.json through site.json "data.companies".

   - Company pages: header chips (senior level, AI round, timeline), the "In My loops" toggle, and three widgets:
     <div data-widget="loop"> (rounds in order, each linking to the section that teaches it), "glance" (the
     At a glance table) and "recruiter" (one answer field per "ask" question, saved on this device).
   - Companies overview: <div data-widget="overview"> (the company table: My loops rows highlighted, an
     "Only my loops" toggle, sticky first column) and <div data-widget="compare"> (2-4 companies: shared prep,
     prep only for each, total hours, which process to start first).
   - "May be outdated" is added automatically to any fact dated more than 18 months before its entry's "checked".
   - Home: booked loops show the company's round count and recruiter answers (IP.plan.hooks.bookedDetail).
   - Lint: companies.json completeness, pages and entries match, company widgets present, and company-page
     sources that companies.json dates as old carry {outdated}. Round teach links, tips <= 5 and the
     {t, s, c, d} shape are checked by lint.js itself.
   Track selection is not decided here: IP.plan.hooks.companyTrack reads companies.json "tracks"
   ("lld" On, "lld?" Depends), so Plan, Compare and the Study plan's tracks table share one rule. */

import { IP } from './app.js';

/* ================================================================ constants */
const FACTS = ['level', 'signature', 'ai', 'timeline', 'inperson', 'india', 'ukeu'];
const FACT_NAME = { level: 'Senior level', signature: 'Signature round', ai: 'AI policy', timeline: 'Timeline', inperson: 'In person or virtual', india: 'India', ukeu: 'UK and Europe' };
const KNOWN_KEYS = new Set(['id', 'name', 'checked', 'note', ...FACTS, 'dsa', 'tracks', 'rounds', 'ask', 'salaryAnchor', 'salaryEu']);
const FALLBACK_TRACKS = {
  dsa: 'Coding (DSA)', sd: 'System design', lld: 'LLD and machine coding', concurrency: 'Concurrency',
  practical: 'Practical rounds', 'ai-coding': 'AI-assisted coding', 'ai-design': 'AI system design',
  'cs-fundamentals': 'CS fundamentals', behavioral: 'Behavioral', negotiation: 'Recruiters and negotiation'
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MIN_CMP = 2, MAX_CMP = 4;
const WIDGETS = ['loop', 'glance', 'recruiter'];

/* ================================================================ helpers */
const esc = IP.esc;
const badge = (k) => IP.render.badgeHTML(k);
const isISO = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const plural = (n, w) => n + ' ' + (n === 1 ? w : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's');
const fmtH = (h) => (Math.round((Number(h) || 0) * 10) / 10) + ' h';
const sum = (xs) => xs.reduce((n, x) => n + (Number(x) || 0), 0);
function names(list) { return list.length <= 1 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }
function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'Source'; } }

function parseD(d) {
  const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(String(d == null ? '' : d));
  return m ? { y: +m[1], m: m[2] ? +m[2] : null, d: m[3] ? +m[3] : null } : null;
}
/** "May be outdated": a fact dated more than 18 months before ref (the entry's checked date).
    Month-only dates count as the 28th and year-only dates as old from two calendar years back, as lint.js does. */
function isOld(d, ref) {
  const p = parseD(d), r = parseD(ref);
  if (!p || !r || !r.m) return false;
  if (!p.m) return p.y <= r.y - 2;
  const limit = new Date(r.y, r.m - 1, r.d || 1);
  limit.setMonth(limit.getMonth() - 18);
  return new Date(p.y, p.m - 1, p.d || 28) < limit;
}
function fmtMonth(d) { const p = parseD(d); if (!p) return String(d || ''); return p.m ? MONTHS[p.m - 1] + ' ' + p.y : String(p.y); }
/** A short chip version of a fact: the first clause, cut at the first comma when still long. */
function short(t, max = 60) {
  let s = String(t || '').split(/;\s|\.\s| \(/)[0].trim();
  if (s.length > max) s = s.split(', ')[0];
  if (s.length > max) s = s.slice(0, max - 1).replace(/\s+\S*$/, '') + '\u2026';
  return s;
}

/* ================================================================ data */
let entries = null, dataError = '';
function listFrom(d) {
  const l = Array.isArray(d) ? d : d && Array.isArray(d.companies) ? d.companies : null;
  return l ? l.filter((c) => c && typeof c === 'object' && typeof c.id === 'string') : null;
}
try { entries = listFrom(await IP.loadData('companies')); } catch (e) { dataError = e.message || String(e); console.warn('companies.js: ' + dataError); }

const entry = (id) => (entries || []).find((c) => c.id === id) || null;
const refDate = (c) => (c && isISO(c.checked) ? c.checked : IP.today());
const visible = (p) => !!p && (!p.dev || IP.isDev);
function pageOf(id) { const c = IP.companies().find((x) => x.id === id); return c ? IP.page(c.page) : null; }
/** Every company id the site knows (companies.json, or plan.js's built-in list without it), in order. */
function companyIds() {
  if (IP.plan && typeof IP.plan.companies === 'function') return IP.plan.companies().map((c) => c.id);
  return (entries || []).map((c) => c.id).concat(IP.companies().map((c) => c.id).filter((id) => !entry(id)));
}
const chosenLoops = () => IP.store.loops.filter((id) => companyIds().includes(id)); // explicit choices only
const inMyLoops = (id) => { const l = chosenLoops(); return !l.length || l.includes(id); }; // none chosen = all

function plan() { return IP.plan && IP.plan.data ? IP.plan.data : null; }
function trackOrder() { const p = plan(); return p ? p.trackOrder : Object.keys(FALLBACK_TRACKS); }
function trackName(t) { const p = plan(); return (p && p.trackInfo[t] && p.trackInfo[t].name) || FALLBACK_TRACKS[t] || t; }
function trackHours(t) { const p = plan(); return p ? Number(p.trackHours[t]) || 0 : null; }
function trackLink(t, text) {
  const p = plan(), info = p && p.trackInfo[t];
  const tg = info && IP.plan.target ? IP.plan.target(info.link) : null;
  return tg ? '<a href="' + esc(tg.href) + '">' + esc(text) + '</a>' : esc(text);
}
/** On, Off or Depends for one company and track: the plan's rule when plan.js is loaded, else the same parse. */
function statusOf(c, t) {
  if (IP.plan && IP.plan.hooks && typeof IP.plan.hooks.companyTrack === 'function') {
    const r = IP.plan.hooks.companyTrack({ id: c.id, name: c.name, data: c }, t) || {};
    return r.status || 'dep';
  }
  for (const e of Array.isArray(c.tracks) ? c.tracks : []) {
    if (typeof e === 'string') { const m = /^\s*(.+?)(\?)?\s*$/.exec(e); if (m && m[1] === t) return m[2] ? 'dep' : 'on'; }
  }
  return 'off';
}
/** The page section a round's "teach" link points to, or null when its page isn't published. */
function teachTarget(link) {
  if (IP.plan && IP.plan.target) return IP.plan.target(link);
  const [pg, sec] = String(link || '').replace(/^#\//, '').split('/');
  const p = IP.page(pg);
  return visible(p) ? { href: '#/' + pg + (sec ? '/' + sec : ''), page: p, sec: sec || '' } : null;
}

/* ================================================================ shared fragments */
function srcHTML(f, ref, label) {
  if (!f || !/^https?:\/\//.test(f.s || '')) return '';
  return '<span class="fact-src"><a class="ext" href="' + esc(f.s) + '" target="_blank" rel="noopener">' + esc(host(f.s) + (f.d ? ', ' + fmtMonth(f.d) : '')) +
    '<span class="sr"> (source' + (label ? ' for ' + esc(label) : '') + ', opens in a new tab)</span></a> ' +
    (/^[HML]$/.test(f.c || '') ? badge(f.c) : '') + (isOld(f.d, ref) ? ' ' + badge('outdated') : '') + '</span>';
}
function factHTML(f, ref, opts = {}) {
  if (!f || typeof f !== 'object' || !f.t) return '<span class="muted">Not known yet: ask the recruiter</span>';
  return '<span class="fact-t">' + esc(f.t) + '</span>' + (opts.note && f.note ? '<span class="fact-note">' + esc(f.note) + '</span>' : '') +
    (opts.slow && f.slow ? '<span class="fact-note"><span class="chip chip-slow">Slow process</span> start it early</span>' : '') + srcHTML(f, ref, opts.label);
}
function missing(what) {
  return '<p class="widget-ph" role="note"><strong>' + esc(what) + '</strong> renders from the site\u2019s company data' +
    (dataError ? ', which could not load: ' + esc(dataError) : ', which is not set up') + '.</p>';
}
function aiRound(c) {
  const s = statusOf(c, 'ai-coding');
  return s === 'on' ? 'yes' : s === 'dep' ? 'depends' : 'none reported';
}

/* ================================================================ company page: header chips and the "In My loops" toggle */
function chipsHTML(c) {
  const chip = (k, v, extra = '') => '<span class="chip co-chip"><b>' + esc(k) + ':</b> ' + esc(v) + extra + '</span>';
  return '<div class="co-chips" role="group" aria-label="' + esc(c.name) + ' at a glance">' +
    (c.level && c.level.t ? chip('Senior level', c.level.t) : '') +
    chip('AI round', aiRound(c)) +
    (c.timeline && c.timeline.t ? chip('Timeline', short(c.timeline.t), c.timeline.slow ? ' <span class="chip-flag">slow</span>' : '') : '') + '</div>';
}
function toggleHTML(id) {
  const on = inMyLoops(id);
  return '<button class="btn" type="button" id="loop-toggle" data-loop-toggle="' + esc(id) + '" aria-pressed="' + on + '"><span aria-hidden="true">' + (on ? '\u2713' : '+') + '</span> In My loops</button>';
}
function toggleLoop(id) {
  const all = companyIds();
  let cur = chosenLoops();
  if (!cur.length) cur = all.slice();
  const on = cur.includes(id);
  if (on && cur.length === 1) { IP.toast('Keep at least one company in My loops'); return; }
  const next = on ? cur.filter((x) => x !== id) : cur.concat(id);
  IP.update((s) => { s.loops = all.filter((x) => next.includes(x)); });
  IP.emit('loops', IP.store.loops);
  const c = entry(id), nm = c ? c.name : id;
  IP.toast(on ? 'Removed ' + nm + ' from My loops' : 'Added ' + nm + ' to My loops');
  IP.rerender();
}
IP.registerPageEnhancer(({ page, slots }) => {
  if (!page || !page.company || !slots) return;
  if (slots.headerActions) slots.headerActions.innerHTML = toggleHTML(page.company);
  const c = entry(page.company);
  if (c && slots.headerChips) slots.headerChips.innerHTML = chipsHTML(c);
});

/* ================================================================ company page widgets: loop, glance, recruiter */
function loopWidget(el, ctx) {
  const id = ctx.page && ctx.page.company, c = entry(id);
  if (!c) { el.innerHTML = entries ? '<p class="widget-ph" role="note">The site\u2019s company data has no entry for "' + esc(id || ctx.page.id) + '" yet.</p>' : missing('The loop strip'); return; }
  const rounds = Array.isArray(c.rounds) ? c.rounds.filter((r) => r && r.name) : [];
  if (!rounds.length) { el.innerHTML = '<p class="widget-ph" role="note">The site\u2019s company data lists no rounds for ' + esc(c.name) + ' yet.</p>'; return; }
  const items = rounds.map((r) => {
    const meta = [r.len, r.ai ? 'AI round' : ''].filter(Boolean).join(' \u00b7 ');
    const inner = esc(r.name) + (meta ? '<small>' + esc(meta) + '</small>' : '');
    const tg = r.teach ? teachTarget(r.teach) : null;
    if (!tg) return '<li><span class="chip-round">' + inner + '</span></li>';
    const data = tg.sec && tg.page ? ' data-plan-page="' + esc(tg.page.id) + '" data-plan-sec="' + esc(tg.sec) + '"' : '';
    return '<li><a class="chip-round" href="' + esc(tg.href) + '"' + data + '>' + inner + '<span class="sr">: how to prepare</span></a></li>';
  }).join('');
  el.classList.add('co-widget');
  el.innerHTML = '<ol class="loop" aria-label="' + esc(c.name) + ' loop: ' + rounds.length + ' rounds in order">' + items + '</ol>' +
    '<p class="widget-foot">Rounds in order; each links to the section that teaches it. \u201cAI round\u201d means AI is allowed or expected there. Which rounds you get: ask the recruiter (<a href="#/' + esc(ctx.page.id) + '/recruiter">answers below</a>).</p>';
}

function tracksLine(c) {
  const on = [], dep = [];
  trackOrder().forEach((t) => { const s = statusOf(c, t); if (s === 'on') on.push(trackName(t)); else if (s === 'dep') dep.push(trackName(t)); });
  return '<span class="fact-t"><strong>On:</strong> ' + esc(on.join(', ') || 'none') + '</span>' + (dep.length ? '<span class="fact-t"><strong>Depends:</strong> ' + esc(dep.join(', ')) + '</span>' : '') +
    '<span class="fact-src">From the site\u2019s company data; these tracks drive your plan ' + badge('ours') + '</span>';
}
/* Last glance row, right above the page's "Pay:" line: the company's Bengaluru level table and, for companies
   with London, Ireland/Netherlands or DACH rows, the Europe tables on Expected salaries. */
function payRow(c, row) {
  const salaries = IP.page('salaries');
  if (!visible(salaries) || typeof c.salaryAnchor !== 'string' || !c.salaryAnchor) return '';
  const links = ['<a href="#/salaries/' + esc(c.salaryAnchor) + '">Bengaluru level table</a>'];
  if (c.salaryEu === true) links.push('<a href="#/salaries/europe">Europe level tables</a>');
  return row('Pay by level', '<span class="fact-t">' + links.join(' \u00b7 ') + '</span>');
}
function glanceWidget(el, ctx) {
  const id = ctx.page && ctx.page.company, c = entry(id);
  if (!c) { el.innerHTML = entries ? '<p class="widget-ph" role="note">The site\u2019s company data has no entry for "' + esc(id || ctx.page.id) + '" yet.</p>' : missing('At a glance'); return; }
  const ref = refDate(c);
  const row = (k, html) => '<tr><th scope="row">' + esc(k) + '</th><td>' + html + '</td></tr>';
  const rows = FACTS.map((k) => row(FACT_NAME[k], factHTML(c[k], ref, { note: k === 'level', slow: k === 'timeline', label: c.name + ': ' + FACT_NAME[k].toLowerCase() }))).join('') +
    (c.dsa ? row('DSA weight', '<span class="fact-t">' + esc(c.dsa) + ' ' + badge('ours') + '</span>') : '') +
    row('Tracks it tests', tracksLine(c)) + payRow(c, row);
  el.classList.add('co-widget');
  el.innerHTML = '<div class="table-wrap" role="region" aria-label="Table: ' + esc(c.name) + ' at a glance" tabindex="0"><table class="co-glance"><thead><tr><th scope="col">Fact</th><th scope="col">What we know</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="widget-foot">From the site\u2019s company data, checked ' + esc(ref) + '. Facts dated more than 18 months earlier are marked \u201cmay be outdated\u201d automatically. Every company side by side: <a href="#/companies">Overview and compare</a>.</p>';
}

function recruiterWidget(el, ctx) {
  const id = ctx.page && ctx.page.company, c = entry(id);
  if (!c) { el.innerHTML = entries ? '<p class="widget-ph" role="note">The site\u2019s company data has no entry for "' + esc(id || ctx.page.id) + '" yet.</p>' : missing('Recruiter answers'); return; }
  const asks = Array.isArray(c.ask) ? c.ask.filter((q) => typeof q === 'string' && q.trim()) : [];
  const saved = IP.store.recruiter[c.id] || {};
  const field = (q, i, orphan) => '<div class="rec-q"><label for="rec-' + esc(c.id) + '-' + (orphan ? 'old-' : '') + i + '">' + esc(q) + '</label>' +
    '<textarea class="rec-a" id="rec-' + esc(c.id) + '-' + (orphan ? 'old-' : '') + i + '" rows="2" data-rec-co="' + esc(c.id) + '" data-rec-q="' + esc(q) + '" autocomplete="off" spellcheck="true">' + esc(saved[q] || '') + '</textarea></div>';
  const orphans = Object.keys(saved).filter((q) => !asks.includes(q));
  el.classList.add('co-widget');
  el.innerHTML = '<p class="widget-foot">Ask in writing, then paste each answer here. Saved in this browser only, so export from Settings after big sessions.</p>' +
    asks.map((q, i) => field(q, i, false)).join('') +
    (orphans.length ? '<details class="more rec-old"><summary>Earlier answers (' + orphans.length + ')</summary><div class="rec-old-body"><p class="small muted">Their questions have since been reworded in the site\u2019s company data.</p>' + orphans.map((q, i) => field(q, i, true)).join('') + '</div></details>' : '') +
    '<div class="set-row rec-foot"><button class="btn btn-sm" type="button" id="rec-copy-' + esc(c.id) + '" data-rec-copy="' + esc(c.id) + '">Copy the questions</button>' +
    '<span class="small muted" data-rec-status="' + esc(c.id) + '" aria-live="polite">' + esc(recStatus(c)) + '</span></div>';
}
function recStatus(c) {
  const asks = Array.isArray(c.ask) ? c.ask : [], saved = IP.store.recruiter[c.id] || {};
  return asks.filter((q) => saved[q]).length + ' of ' + asks.length + ' answered';
}
let recTimer = null;
function setRecruiter(t, now) {
  const co = t.dataset.recCo, q = t.dataset.recQ, v = t.value.trim();
  const s = IP.store;
  const obj = Object.assign({}, s.recruiter[co]);
  if (v) obj[q] = v; else delete obj[q];
  if (Object.keys(obj).length) s.recruiter[co] = obj; else delete s.recruiter[co];
  clearTimeout(recTimer);
  if (now) IP.save(); else recTimer = setTimeout(() => IP.save(), 400);
  const c = entry(co), st = document.querySelector('[data-rec-status="' + CSS.escape(co) + '"]');
  if (c && st) st.textContent = recStatus(c);
}
function copyQuestions(id) {
  const c = entry(id);
  if (!c) return;
  const asks = (c.ask || []).filter(Boolean);
  IP.copyText('Before I prepare, could you confirm a few things about my ' + c.name + ' loop?\n' + asks.map((q, i) => (i + 1) + '. ' + q).join('\n'));
}

/* ================================================================ overview widget: the company table */
let onlyMine = false;
function overviewWidget(el) {
  if (!entries) { el.innerHTML = missing('The company table'); return; }
  const chosen = chosenLoops();
  const cell = (c, k, opts = {}) => '<td>' + factHTML(c[k], refDate(c), Object.assign({ label: c.name + ': ' + FACT_NAME[k].toLowerCase() }, opts)) + '</td>';
  const rows = entries.map((c) => {
    const p = pageOf(c.id), mine = chosen.includes(c.id);
    const nm = p ? '<a href="#/' + esc(p.id) + '">' + esc(c.name) + '</a>' : esc(c.name);
    return '<tr data-company="' + esc(c.id) + '"' + (mine ? ' class="in-loop"' : '') + '><td>' + nm + (mine ? '<span class="loop-tag">My loop</span>' : '') + '</td>' +
      cell(c, 'level', { note: true }) + cell(c, 'signature') + '<td>' + esc(c.dsa || '') + '</td>' + cell(c, 'ai') + cell(c, 'timeline', { slow: true }) + cell(c, 'india') + cell(c, 'ukeu') + '</tr>';
  }).join('');
  const checked = entries.map((c) => c.checked).filter(isISO).sort().pop() || IP.today();
  const toggle = chosen.length
    ? '<label class="check ov-mine"><input type="checkbox" id="ov-mine"' + (onlyMine ? ' checked' : '') + '><span>Only my loops (' + chosen.length + ' of ' + entries.length + ')</span></label>'
    : '<p class="widget-foot">Choose My loops in <button class="link-btn" type="button" data-plan-settings>Settings</button> to highlight your rows and compare them.</p>';
  el.classList.add('co-widget');
  el.innerHTML = toggle +
    '<div class="table-wrap ov-wrap' + (onlyMine && chosen.length ? ' ov-only' : '') + '" role="region" aria-label="Table: companies covered, side by side" tabindex="0"><table class="ov-table"><thead><tr>' +
    ['Company', 'Senior level', 'Signature round', 'DSA weight', 'AI in interviews', 'Timeline', 'India', 'UK and Europe'].map((h) => '<th scope="col">' + h + '</th>').join('') +
    '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="widget-foot">From the site\u2019s company data, checked ' + esc(checked) + '. Each fact links its source; facts dated more than 18 months earlier get \u201cmay be outdated\u201d. DSA weight is our reading of each loop\u2019s coding rounds ' + badge('ours') + '. Detail, tips and recruiter questions are on each company page.</p>';
}

/* ================================================================ compare widget */
let cmpSel = [], cmpTouched = false;
function defaultSel() { const l = chosenLoops().filter((id) => entry(id)); return l.length >= MIN_CMP && l.length <= MAX_CMP ? l : []; }
/** Upper bound of a timeline text in weeks ("~6-10 weeks ... plus 2-6+ weeks" = 16), to order slow processes. */
function maxWeeks(t) {
  const re = /(\d+(?:\.\d+)?)(?:\s*[-\u2013]\s*(\d+(?:\.\d+)?))?\+?\s*(day|week|month)s?/gi;
  return sum(String(t || '').split(/,?\s+plus\s+/i).map((part) => {
    let best = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(part))) { const n = Number(m[2] || m[1]), f = /^d/i.test(m[3]) ? 1 / 7 : /^m/i.test(m[3]) ? 4.3 : 1; best = Math.max(best, n * f); }
    return best;
  }));
}
function compareHTML(ids) {
  const cos = ids.map(entry).filter(Boolean);
  if (cos.length < MIN_CMP) return '<p class="empty-note">Tick 2-4 companies to see the prep they share, the prep only one needs, the total hours and which process to start first.</p>';
  const rows = trackOrder().map((t) => ({ t, on: cos.filter((c) => statusOf(c, t) === 'on'), dep: cos.filter((c) => statusOf(c, t) === 'dep') }));
  const shared = rows.filter((r) => r.on.length === cos.length);
  const some = rows.filter((r) => r.on.length > 1 && r.on.length < cos.length);
  const depends = rows.filter((r) => !r.on.length && r.dep.length);
  const hasH = trackHours('dsa') !== null;
  const h = (r) => (hasH ? ' <span class="muted">' + fmtH(trackHours(r.t)) + '</span>' : '');
  const li = (r, extra = '') => '<li>' + trackLink(r.t, trackName(r.t)) + h(r) + extra + '</li>';
  const card = (title, body, cls = '') => '<section class="card cmp-card' + cls + '"><h3>' + title + '</h3>' + body + '</section>';
  const onUnion = rows.filter((r) => r.on.length);
  const total = sum(onUnion.map((r) => trackHours(r.t))), withDep = total + sum(depends.map((r) => trackHours(r.t)));
  const P = plan();
  let sumLine = '';
  if (hasH) {
    const wk = P && Array.isArray(P.budget) ? Math.ceil(total / ((Number(P.budget[0]) + Number(P.budget[1])) / 2)) : 0;
    sumLine = '<p class="cmp-sum"><strong>Total: about ' + fmtH(total) + '</strong> for the tracks these loops test' + (wk ? ', about ' + plural(wk, 'week') + ' at ' + esc(P.budget[0]) + '-' + esc(P.budget[1]) + ' h a week' : '') +
      (withDep > total ? '; up to ' + fmtH(withDep) + ' if every Depends track applies' : '') + ' ' + badge('ours') + '. Hours come from the study plan\u2019s track hours.</p>';
  }
  let cards = card('Shared prep: do it once', shared.length ? '<ul>' + shared.map((r) => li(r)).join('') + '</ul>' : '<p class="small">No track is tested by all of them.</p>');
  const groups = new Map();
  some.forEach((r) => { const k = r.on.map((c) => c.id).join('+'); if (!groups.has(k)) groups.set(k, { cos: r.on, rows: [] }); groups.get(k).rows.push(r); });
  groups.forEach((g) => { cards += card('Shared by ' + esc(names(g.cos.map((c) => c.name))), '<ul>' + g.rows.map((r) => li(r)).join('') + '</ul>'); });
  cos.forEach((c) => {
    const only = rows.filter((r) => r.on.length === 1 && r.on[0] === c);
    const extra = hasH && only.length ? ' <span class="muted">(+' + fmtH(sum(only.map((r) => trackHours(r.t)))) + ')</span>' : '';
    const p = pageOf(c.id), nm = p ? '<a href="#/' + esc(p.id) + '">' + esc(c.name) + '</a>' : esc(c.name);
    const sig = c.signature && c.signature.t ? '<p class="small"><strong>Signature round:</strong> ' + esc(c.signature.t) + '</p>' : '';
    cards += card('Only for ' + nm + extra, (only.length ? '<ul>' + only.map((r) => li(r)).join('') + '</ul>' : '<p class="small">No extra track beyond the shared prep.</p>') + sig);
  });
  if (depends.length) {
    cards += card('Depends: ask the recruiter', '<ul>' + depends.map((r) => li(r, ' <span class="small">at ' + esc(names(r.dep.map((c) => c.name))) + '</span>')).join('') + '</ul>', ' cmp-dep');
  }
  const order = cos.slice().sort((a, b) => (Number(!!(b.timeline && b.timeline.slow)) - Number(!!(a.timeline && a.timeline.slow))) || (maxWeeks(b.timeline && b.timeline.t) - maxWeeks(a.timeline && a.timeline.t)));
  const slow = order.filter((c) => c.timeline && c.timeline.slow);
  const timing = visible(IP.page('compensation')) ? '<a href="#/compensation/timing">make your offers land together</a>' : 'make your offers land together';
  const start = '<section class="card cmp-card cmp-start"><h3>Start first</h3>' +
    '<p class="small">' + (slow.length ? 'Start the slow ' + (slow.length === 1 ? 'process' : 'processes') + ' first, longest first, so the offers arrive within the same 2-4 weeks: ' + timing + '.'
      : 'None of these is a slow process: start them close together, the longest first, to ' + timing + '.') + ' ' + badge('ours') + '</p>' +
    '<ol class="cmp-order">' + order.map((c) => '<li><strong>' + esc(c.name) + '</strong>' + (c.timeline && c.timeline.slow ? ' <span class="chip chip-slow">Slow</span>' : '') +
      (c.timeline && c.timeline.t ? '<span class="fact-note">' + esc(c.timeline.t) + '</span>' + srcHTML(c.timeline, refDate(c), c.name + ' timeline') : '') + '</li>').join('') + '</ol></section>';
  return sumLine + '<div class="cmp-grid">' + cards + '</div>' + start;
}
function compareWidget(el) {
  if (!entries) { el.innerHTML = missing('Compare'); return; }
  if (!cmpTouched) cmpSel = defaultSel();
  cmpSel = cmpSel.filter((id) => entry(id));
  const chosen = chosenLoops();
  const chips = entries.map((c) => '<label class="chip-check' + (chosen.includes(c.id) ? ' is-mine' : '') + '"><input type="checkbox" id="cmp-' + esc(c.id) + '" data-cmp="' + esc(c.id) + '"' + (cmpSel.includes(c.id) ? ' checked' : '') + '>' + esc(c.name) + (chosen.includes(c.id) ? '<span class="sr"> (in My loops)</span>' : '') + '</label>').join('');
  el.classList.add('co-widget', 'cmp');
  el.innerHTML = '<fieldset class="cmp-picker"><legend>Pick 2-4 companies <span class="muted" data-cmp-count>(' + cmpSel.length + ' picked)</span></legend><div class="chip-checks">' + chips + '</div>' +
    (cmpSel.length || !chosen.length ? '' : '<p class="widget-foot">My loops holds ' + plural(chosen.length, 'company') + ', so none is ticked for you.</p>') + '</fieldset>' +
    '<p class="sr" role="status" data-cmp-status></p><div class="cmp-out" data-cmp-out>' + compareHTML(cmpSel) + '</div>';
}
/** One short line for screen readers when the picks change (the panel itself is not a live region). */
function compareStatus(ids) {
  const cos = ids.map(entry).filter(Boolean);
  if (cos.length < MIN_CMP) return 'Pick at least 2 companies to compare.';
  const total = sum(trackOrder().filter((t) => cos.some((c) => statusOf(c, t) === 'on')).map((t) => trackHours(t)));
  return 'Comparing ' + names(cos.map((c) => c.name)) + (trackHours('dsa') !== null ? ': about ' + fmtH(total) + ' in total.' : '.');
}
function onCompareChange(t) {
  const id = t.dataset.cmp;
  if (t.checked && cmpSel.length >= MAX_CMP) { t.checked = false; IP.toast('Compare up to 4 companies'); return; }
  cmpTouched = true;
  cmpSel = t.checked ? cmpSel.concat(id) : cmpSel.filter((x) => x !== id);
  cmpSel = (entries || []).map((c) => c.id).filter((x) => cmpSel.includes(x));
  const root = t.closest('.cmp');
  if (!root) return;
  const out = root.querySelector('[data-cmp-out]'), n = root.querySelector('[data-cmp-count]'), st = root.querySelector('[data-cmp-status]');
  if (out) out.innerHTML = compareHTML(cmpSel);
  if (n) n.textContent = '(' + cmpSel.length + ' picked)';
  if (st) st.textContent = compareStatus(cmpSel);
}

/* ================================================================ registration */
IP.registerWidget('loop', loopWidget);
IP.registerWidget('glance', glanceWidget);
IP.registerWidget('recruiter', recruiterWidget);
IP.registerWidget('overview', overviewWidget);
IP.registerWidget('compare', compareWidget);

/* Home: each booked loop shows the company's round count and recruiter answers. */
if (IP.plan && IP.plan.hooks) {
  IP.plan.hooks.bookedDetail = (b, company) => {
    const c = entry(b.company);
    if (!c) return '';
    const pg = (company && company.page) || (pageOf(c.id) || {}).id;
    const parts = [];
    const n = Array.isArray(c.rounds) ? c.rounds.length : 0;
    if (n && pg) parts.push('<a href="#/' + esc(pg) + '">' + plural(n, 'round') + '<span class="sr"> in the ' + esc(c.name) + ' loop</span></a>');
    if (Array.isArray(c.ask) && c.ask.length) {
      const tg = pg ? teachTarget(pg + '/recruiter') : null, txt = recStatus(c).replace('answered', 'recruiter answers');
      parts.push(tg ? '<a href="' + esc(tg.href) + '"' + (tg.sec ? ' data-plan-page="' + esc(pg) + '" data-plan-sec="recruiter"' : '') + '>' + esc(txt) + '<span class="sr"> for ' + esc(c.name) + '</span></a>' : esc(txt));
    }
    return parts.length ? '<span class="bk-detail small">' + parts.join(' \u00b7 ') + '</span>' : '';
  };
}

document.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof Element)) return;
  let b;
  if ((b = t.closest('[data-loop-toggle]'))) { toggleLoop(b.dataset.loopToggle); return; }
  if ((b = t.closest('[data-rec-copy]'))) { copyQuestions(b.dataset.recCopy); }
});
document.addEventListener('input', (e) => { const t = e.target; if (t instanceof HTMLTextAreaElement && t.dataset.recCo) setRecruiter(t, false); });
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t instanceof HTMLTextAreaElement && t.dataset.recCo) { setRecruiter(t, true); return; }
  if (!(t instanceof HTMLInputElement)) return;
  if (t.matches('[data-cmp]')) { onCompareChange(t); return; }
  if (t.id === 'ov-mine') {
    onlyMine = t.checked;
    const w = t.closest('.co-widget'), wrap = w && w.querySelector('.ov-wrap');
    if (wrap) wrap.classList.toggle('ov-only', onlyMine);
  }
});

/* ================================================================ lint checks (FINAL-DESIGN section 7, M3 item 5) */
const allCompanies = (data) => listFrom(data.companies);
const isURL = (s) => typeof s === 'string' && /^https?:\/\/\S+$/.test(s);
IP.registerLintCheck({
  rule: 'data', name: 'companies.json entries are complete (facts, tracks, rounds with teach links, ask)',
  run: ({ data, rendered, siteIssue }) => {
    const list = allCompanies(data);
    if (!list) return null;
    const out = [], bad = (c, t) => out.push(siteIssue('companies.json ' + ((c && c.id) || '?') + ': ' + t));
    // "Pay by level" links: salaryAnchor (and "europe" with salaryEu) must be sections of Expected salaries, when it rendered.
    const sal = rendered && rendered.get('salaries'), salHas = (id) => !sal || !!sal.el.querySelector('#' + CSS.escape(String(id)));
    const tracks = data.plan && data.plan.trackInfo ? Object.keys(data.plan.trackInfo) : Object.keys(FALLBACK_TRACKS);
    list.forEach((c) => {
      if (!/^[a-z0-9][a-z0-9-]*$/.test(c.id)) bad(c, 'id must be lowercase letters, digits and hyphens');
      if (!c.name || typeof c.name !== 'string') bad(c, 'needs a name');
      if (!isISO(c.checked)) bad(c, '"checked" must be YYYY-MM-DD');
      else if (c.checked > IP.today()) bad(c, '"checked" is in the future');
      Object.keys(c).forEach((k) => { if (!KNOWN_KEYS.has(k)) bad(c, 'unknown field "' + k + '"' + (k === 'tracksDepends' ? ' (write Depends tracks inside "tracks" as "id?")' : '')); });
      FACTS.forEach((k) => {
        const f = c[k];
        if (!f || typeof f !== 'object' || Array.isArray(f)) { bad(c, 'missing fact "' + k + '" {t, s, c, d}'); return; }
        const miss = [];
        if (!f.t || typeof f.t !== 'string') miss.push('t');
        if (!isURL(f.s)) miss.push('s (a URL)');
        if (!/^[HML]$/.test(f.c || '')) miss.push('c (H, M or L)');
        if (!parseD(f.d)) miss.push('d (YYYY, YYYY-MM or YYYY-MM-DD)');
        else if (isISO(c.checked) && String(f.d) > c.checked) miss.push('d after "checked"');
        if (miss.length) bad(c, k + ': missing or invalid ' + miss.join(', '));
      });
      if (c.timeline && typeof c.timeline === 'object' && typeof c.timeline.slow !== 'boolean') bad(c, 'timeline.slow must be true or false');
      if (!c.dsa || typeof c.dsa !== 'string') bad(c, '"dsa" (coding weight) must be a short text');
      if (!Array.isArray(c.tracks) || !c.tracks.length) bad(c, '"tracks" must list at least one track');
      else {
        const seen = new Set();
        c.tracks.forEach((e) => {
          const id = typeof e === 'string' ? e.replace(/\?$/, '').trim() : e && typeof e === 'object' ? e.id || e.track : '';
          if (!tracks.includes(id)) bad(c, 'unknown track "' + (typeof e === 'string' ? e : JSON.stringify(e)) + '" (known: ' + tracks.join(', ') + ')');
          else if (seen.has(id)) bad(c, 'track "' + id + '" is listed twice');
          seen.add(id);
        });
      }
      if (!Array.isArray(c.rounds) || !c.rounds.length) bad(c, '"rounds" must list the loop in order');
      else c.rounds.forEach((r, i) => {
        const w = 'rounds[' + i + ']' + (r && r.name ? ' "' + r.name + '"' : '');
        if (!r || typeof r !== 'object') { bad(c, w + ' is not an object'); return; }
        const miss = ['name', 'len', 'teach'].filter((k) => !r[k] || typeof r[k] !== 'string');
        if (typeof r.ai !== 'boolean') miss.push('ai (true or false)');
        if (miss.length) bad(c, w + ': missing ' + miss.join(', '));
      });
      if (typeof c.salaryAnchor !== 'string' || !c.salaryAnchor) bad(c, '"salaryAnchor" must name the company\u2019s Bengaluru table on Expected salaries (a blr-* section id)');
      else if (!salHas(c.salaryAnchor)) bad(c, 'salaryAnchor "' + c.salaryAnchor + '" is not a section of Expected salaries');
      if ('salaryEu' in c && c.salaryEu !== true) bad(c, '"salaryEu" must be true or left out');
      else if (c.salaryEu === true && !salHas('europe')) bad(c, 'salaryEu needs a "europe" section on Expected salaries');
      if (!Array.isArray(c.ask) || !c.ask.length) bad(c, '"ask" must list the questions only a recruiter can settle');
      else {
        if (c.ask.some((q) => typeof q !== 'string' || !q.trim())) bad(c, '"ask" has an empty question');
        if (new Set(c.ask).size !== c.ask.length) bad(c, '"ask" repeats a question (answers are saved by question text)');
      }
    });
    return out;
  }
});
IP.registerLintCheck({
  rule: 3, name: 'Every company page has a companies.json entry, and every entry a page',
  run: ({ data, pages, siteIssue }) => {
    const list = allCompanies(data);
    if (!list) return null;
    const ids = new Set(list.map((c) => c.id)), withPage = new Set(pages.filter((p) => p.company).map((p) => p.company));
    const out = [];
    pages.filter((p) => p.company && !ids.has(p.company)).forEach((p) => out.push(siteIssue('Page "' + p.id + '" names company "' + p.company + '", which companies.json does not list')));
    list.filter((c) => !withPage.has(c.id)).forEach((c) => out.push(siteIssue('companies.json "' + c.id + '" has no page with "company": "' + c.id + '" in site.json')));
    return out;
  }
});
IP.registerLintCheck({
  rule: 3, name: 'Company pages render the loop, glance and recruiter widgets (comparable facts live in companies.json)',
  run: ({ data, pages, rendered, at }) => {
    if (!allCompanies(data)) return null;
    const out = [];
    pages.filter((p) => p.company && rendered.get(p.id)).forEach((p) => {
      const el = rendered.get(p.id).el;
      WIDGETS.forEach((w) => { if (!el.querySelector('[data-widget="' + w + '"]')) out.push(at(p, null, 'No <div data-widget="' + w + '"></div>')); });
      if (!el.querySelector('#recruiter')) out.push(at(p, null, 'No "Recruiter answers" section {#recruiter} (Home links to it from booked loops)'));
    });
    return out;
  }
});
IP.registerLintCheck({
  rule: 6, name: 'Company-page links to sources companies.json dates over 18 months old carry {outdated}',
  run: ({ data, pages, rendered, at }) => {
    const list = allCompanies(data);
    if (!list) return null;
    const norm = (u) => String(u || '').trim().replace(/#.*$/, '').replace(/\/+$/, '');
    const out = [];
    list.forEach((c) => {
      const p = pages.find((x) => x.company === c.id), m = p && rendered.get(p.id);
      if (!m) return;
      const old = new Map();
      FACTS.forEach((k) => { const f = c[k]; if (f && isURL(f.s) && isOld(f.d, refDate(c))) old.set(norm(f.s), k + ', ' + f.d); });
      if (!old.size) return;
      m.el.querySelectorAll('a.ext').forEach((a) => {
        const why = old.get(norm(a.getAttribute('href')));
        if (!why) return;
        let flagged = false;
        for (let n = a.nextSibling; n; n = n.nextSibling) {
          if (n.nodeType === 3) { if (!n.textContent.trim()) continue; break; }
          if (n.nodeType !== 1 || !n.matches('.conf,.lbl')) break;
          if (n.dataset.badge === 'outdated') { flagged = true; break; }
        }
        if (!flagged) out.push(at(p, a, 'Add {outdated} after "' + IP.render.textOf(a).slice(0, 60) + '"', 'companies.json dates it ' + why));
      });
    });
    return out;
  }
});

/* ================================================================ styles (layout only; components use app.css) */
const CSS_TEXT = `
.co-chips{display:flex;flex-wrap:wrap;gap:6px;margin:calc(-1 * var(--s1)) 0 var(--s4)}
.co-chip{white-space:normal;line-height:1.35;font-weight:500;color:var(--text-2)}
.co-chip b{font-weight:700;color:var(--text)}
.chip-flag{font-weight:700;color:var(--warn-ink)}
.chip-slow{color:var(--warn-ink);background:var(--warn-tint);border-color:var(--warn-line)}
.co-widget{margin:var(--s3) 0 var(--s4)}
.co-widget .widget-foot{font-size:var(--fs-sm);color:var(--text-2);margin:var(--s2) 0;max-width:72ch}
.co-widget ol.loop{margin-bottom:var(--s2)!important}
.fact-t,.fact-note,.fact-src{display:block}
.fact-note{color:var(--text-2);font-size:var(--fs-xs);margin-top:2px}
.fact-note .chip{margin-right:4px}
.fact-src{font-size:var(--fs-xs);color:var(--text-3);margin-top:2px}
.fact-src a{overflow-wrap:anywhere}
.ov-mine{margin:0 0 var(--s2);font-size:var(--fs-sm);font-weight:600}
.ov-table td{min-width:12.5rem}
.ov-table td:first-child{min-width:7rem}
.ov-table td:nth-child(4){min-width:6.5rem}
@media (max-width:699.98px){.ov-table td{min-width:10.5rem}}
.ov-only tbody tr:not(.in-loop){display:none}
.loop-tag{display:block;font:700 var(--fs-xs)/1.3 var(--font-sans);color:var(--int-ink);margin-top:2px}
.co-glance tbody th{position:sticky;left:0;z-index:1;background:var(--bg);font-weight:600;white-space:normal;min-width:7rem;box-shadow:1px 0 0 var(--border)}
.co-glance td{min-width:12rem}
.rec-q{margin:var(--s3) 0;max-width:72ch}
.rec-q label{display:block;font-size:var(--fs-sm);font-weight:600;margin-bottom:4px}
.rec-a{display:block;width:100%;min-height:2.8rem;padding:8px 10px;border:1px solid var(--border-strong);border-radius:var(--r);background:var(--bg);color:var(--text);font:inherit;font-size:16px;line-height:1.45;resize:vertical}
.rec-foot{align-items:center;margin-top:var(--s2)}
.rec-old .rec-old-body{padding:0 var(--s3) var(--s2)}
.cmp-picker{border:0;margin:0 0 var(--s3);padding:0;min-width:0}
.cmp-picker legend{font-size:var(--fs-sm);font-weight:600;padding:0}
.chip-check.is-mine{border-style:dashed}
.chip-check.is-mine:has(input:checked){border-style:solid}
.cmp-sum{font-size:var(--fs-sm);margin:var(--s3) 0;max-width:72ch}
.cmp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(13.5rem,1fr));gap:var(--s3);margin:var(--s3) 0}
.cmp-card{padding:var(--s3) var(--s4);min-width:0}
.article .cmp-card h3{display:block;font-size:var(--fs-sm);margin:0 0 var(--s2);line-height:1.35}
.cmp-card ul,.cmp-card ol{margin:0;padding-left:1.15em;font-size:var(--fs-sm)}
.cmp-card li{margin:2px 0}
.cmp-card p{margin:var(--s2) 0 0}
.cmp-card p:first-of-type:not(:last-child){margin-top:0}
.cmp-dep{border-color:var(--warn-line);background:var(--warn-tint)}
.cmp-start{margin:var(--s3) 0}
.cmp-order{margin-top:var(--s2)!important}
.cmp-order>li{margin:var(--s2) 0}
.bk-detail{display:block;color:var(--text-2)}
@media print{.cmp-picker,.ov-mine,.rec-foot,#loop-toggle{display:none!important}}
`;
if (!document.getElementById('companies-css')) {
  const st = document.createElement('style');
  st.id = 'companies-css';
  st.textContent = CSS_TEXT;
  document.head.appendChild(st);
}

/* ================================================================ API for other modules and the console */
IP.companyData = {
  get entries() { return entries; },
  get error() { return dataError; },
  entry, isOld, statusOf, chosenLoops,
  compare: (ids) => compareHTML(ids)
};
IP.emit('companies', IP.companyData);
