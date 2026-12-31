/* plan.js: the study plan features (FINAL-DESIGN 5.1, 5.6, 8 and 13: M2 item 4, M5 item 1).
   Loaded through site.json "modules"; reads content/plan.json through site.json "data.plan".

   - Home in three states: A "Not set up" (setup card), B "Preparing" (KPIs, banners, This week with
     carry-over, Do the job well, gates, My loops, bug list), C "Hired" (first 90 days, habits,
     triggers, Books, archived offer track).
   - Study plan widgets: <div data-widget="tracks">, "calendar" and "gates".
   - "From your plan" on content pages: at most 3 open tasks that link to the page.
   - Settings: My loops (default: every company), plan start date, status (Preparing or Hired), job start date.
   - Banners: compress, postpone, export reminder.
   - Lint checks for plan.json: gate and track links, entry shape, track hours.

   Company-dependent parts (track selection, booked loops) read content/companies.json through
   site.json "data.companies". Until that file exists they fall back to the built-in company
   names, and every track other than DSA, system design, behavioral and recruiters shows "Depends".
   The hooks for the company features live on IP.plan (bottom of this file). */

import { IP } from './app.js';

/* ================================================================ constants */
const FALLBACK_COMPANIES = [
  ['airbnb', 'Airbnb'], ['apple', 'Apple'], ['cloudflare', 'Cloudflare'], ['databricks', 'Databricks'],
  ['google', 'Google'], ['harness', 'Harness'], ['meta', 'Meta'], ['microsoft', 'Microsoft'], ['nutanix', 'Nutanix'],
  ['rippling', 'Rippling'], ['rubrik', 'Rubrik'], ['stripe', 'Stripe'], ['uber', 'Uber']
];
// "DSA, system design and behavioral apply everywhere" (study-plan TL;DR); recruiters and negotiation too.
const CORE_TRACKS = ['dsa', 'sd', 'behavioral', 'negotiation'];
const TRACK_SHORT = {
  dsa: 'Coding', sd: 'System design', lld: 'LLD', concurrency: 'Concurrency', practical: 'Practical rounds',
  'ai-coding': 'AI-assisted coding', 'ai-design': 'AI design', 'cs-fundamentals': 'CS fundamentals',
  behavioral: 'Behavioral', negotiation: 'Recruiters'
};
const TRACK_ABBR = {
  dsa: 'DSA', sd: 'SD', lld: 'LLD', concurrency: 'Conc.', practical: 'Practical', 'ai-coding': 'AI code',
  'ai-design': 'AI design', 'cs-fundamentals': 'CS', behavioral: 'Beh.', negotiation: 'Recr.'
};
const STATUS_LABEL = { on: 'On', off: 'Off', dep: 'Depends' };
const STAGES = [['recruiter', 'Recruiter screen'], ['phone', 'Phone screen'], ['onsite', 'Onsite'], ['team-match', 'Team match'], ['other', 'Other round']];
const STAGE_NAME = Object.fromEntries(STAGES);
const GOALS = ['interview', 'job', 'both'];
const BADGE_KEYS = ['H', 'M', 'L', 'ours', 'vendor', 'outdated'];

/* ================================================================ helpers */
const esc = IP.esc;
const badge = (k) => (BADGE_KEYS.includes(k) ? IP.render.badgeHTML(k) : '');
const pad = (n) => String(n).padStart(2, '0');
const isISO = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const toDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const addDays = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return iso(d); };
const daysBetween = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5); // b minus a, in days
const today = () => IP.today();
const plural = (n, w) => n + ' ' + (n === 1 ? w : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's');
const fmtH = (h) => (Math.round((Number(h) || 0) * 10) / 10) + ' h';
const sumH = (list) => list.reduce((n, t) => n + (Number(t.hours) || 0), 0);
const visible = (p) => !!p && (!p.dev || IP.isDev);
function fmtDate(s) {
  if (!isISO(s)) return '';
  const d = toDate(s), o = { day: 'numeric', month: 'short' };
  if (d.getFullYear() !== toDate(today()).getFullYear()) o.year = 'numeric';
  return d.toLocaleDateString('en-GB', o);
}
function relDays(s) {
  const n = daysBetween(today(), s);
  if (n === 0) return 'today';
  if (n === 1) return 'tomorrow';
  if (n === -1) return 'yesterday';
  return n > 0 ? 'in ' + n + ' days' : -n + ' days ago';
}
function names(list) { return list.length <= 3 ? list.join(', ') : list.slice(0, 3).join(', ') + ' and ' + (list.length - 3) + ' more'; }

/* ================================================================ data */
let plan = null, planError = '', companyData = null;

function companiesFrom(d) {
  const list = Array.isArray(d) ? d : d && Array.isArray(d.companies) ? d.companies : null;
  return list ? list.filter((c) => c && typeof c === 'object' && c.id) : null;
}
function preparePlan(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const arr = (k) => (Array.isArray(raw[k]) ? raw[k] : []).filter((x) => x && typeof x === 'object' && x.id && !x.retired);
  const p = {
    raw,
    weeks: Number.isInteger(raw.weeks) && raw.weeks > 0 ? raw.weeks : 16,
    budget: Array.isArray(raw.budget) && raw.budget.length === 2 ? raw.budget : [17, 18],
    trackHours: raw.trackHours && typeof raw.trackHours === 'object' ? raw.trackHours : {},
    trackInfo: raw.trackInfo && typeof raw.trackInfo === 'object' ? raw.trackInfo : {},
    phases: arr('phases').slice().sort((a, b) => a.from - b.from),
    tasks: arr('tasks'), gates: arr('gates'), first90: arr('first90'), habits: arr('habits'), triggers: arr('triggers')
  };
  p.trackOrder = Object.keys(p.trackInfo);
  p.tasks.forEach((t) => { if (!p.trackOrder.includes(t.track)) p.trackOrder.push(t.track); });
  p.both = p.tasks.filter((t) => t.goal === 'both');
  return p;
}

// Loaded before the first render: app.js awaits this module, so Home can render synchronously.
try { plan = preparePlan(await IP.loadData('plan')); } catch (e) { planError = e.message || String(e); console.warn('plan.js: ' + planError); }
try { companyData = companiesFrom(await IP.loadData('companies')); } catch (e) { companyData = null; console.warn('plan.js: companies data unavailable, using the built-in list (' + (e.message || e) + ')'); }

/* ================================================================ companies, loops and tracks (hooks) */
function companyList() {
  const pages = new Map(IP.companies().map((c) => [c.id, c]));
  if (companyData && companyData.length) {
    return companyData.map((c) => ({ id: c.id, name: c.name || (pages.get(c.id) || {}).name || c.id, page: (pages.get(c.id) || {}).page || null, data: c }));
  }
  const list = FALLBACK_COMPANIES.map(([id, name]) => ({ id, name: (pages.get(id) || {}).name || name, page: (pages.get(id) || {}).page || null, data: null }));
  pages.forEach((c) => { if (!list.some((x) => x.id === c.id)) list.push({ id: c.id, name: c.name, page: c.page, data: null }); });
  return list.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })); // A to Z, like companies.json
}
function companyName(id) { const c = companyList().find((x) => x.id === id); return c ? c.name : id; }
/** My loops; an empty store list means "not chosen yet", which counts as all companies. */
function myLoops() {
  const all = companyList().map((c) => c.id);
  const mine = IP.store.loops.filter((id) => all.includes(id));
  return mine.length ? mine : all;
}

/** Does a company test a track? Reads companies.json "tracks": "lld" (on), "lld?" (depends) or
    { id|track, status: "on"|"depends"|"off", why }. Without data: core tracks on, the rest depend. */
function defaultCompanyTrack(company, trackId) {
  const c = company && company.data;
  const list = c && Array.isArray(c.tracks) ? c.tracks : null;
  if (!list) return { status: CORE_TRACKS.includes(trackId) ? 'on' : 'dep', known: false };
  for (const e of list) {
    if (typeof e === 'string') {
      const m = /^\s*(.+?)(\?)?\s*$/.exec(e);
      if (m && m[1] === trackId) return { status: m[2] ? 'dep' : 'on', known: true };
    } else if (e && typeof e === 'object' && (e.id || e.track || e.t) === trackId) {
      const s = String(e.status || (e.depends ? 'depends' : 'on')).toLowerCase();
      return { status: s.startsWith('dep') ? 'dep' : s === 'off' ? 'off' : 'on', known: true, why: e.why || e.note || '' };
    }
  }
  if (Array.isArray(c.depends) && c.depends.includes(trackId)) return { status: 'dep', known: true };
  return { status: 'off', known: true };
}
const hooks = { companyTrack: defaultCompanyTrack, bookedDetail: null };

function trackStatuses() {
  const all = companyList();
  const loops = myLoops().map((id) => all.find((c) => c.id === id)).filter(Boolean);
  const out = new Map();
  plan.trackOrder.forEach((tid) => {
    const on = [], dep = [];
    let unknown = 0;
    loops.forEach((c) => {
      const r = hooks.companyTrack(c, tid) || { status: 'dep' };
      if (!r.known) unknown++;
      if (r.status === 'on') on.push(c.name); else if (r.status === 'dep') dep.push(c.name);
    });
    let status, why;
    if (on.length) {
      status = 'on';
      why = unknown === loops.length ? 'Every loop tests it' : on.length === loops.length ? 'Every loop in My loops tests it' : 'Tested at ' + names(on);
    } else if (dep.length) {
      status = 'dep';
      why = unknown === loops.length ? 'Only some loops test it: the recruiter\u2019s written round list decides' : 'Depends on the team at ' + names(dep) + ': ask the recruiter';
    } else {
      status = 'off';
      why = 'None of your loops tests it';
    }
    const info = plan.trackInfo[tid] || {};
    out.set(tid, { id: tid, status, why, known: unknown < loops.length, onAt: on, depAt: dep, name: info.name || tid, link: info.link || '', hours: Number(plan.trackHours[tid]) || sumH(plan.tasks.filter((t) => t.track === tid)) });
  });
  return out;
}
const isDone = (t) => !!IP.store.tasks[t.id];
const isActive = (t, st) => t.goal === 'both' || (st.get(t.track) || {}).status !== 'off';
// A gate applies when a loop tests its track. The AI gate needs a loop that is known to test AI
// (status On in companies.json); "Depends" keeps the AI tasks but not the gate (FINAL-DESIGN 13, M3).
// Without company data nothing is known, so every gate whose track might be tested shows.
const CONFIRM_TRACKS = ['ai-coding', 'ai-design'];
function gateApplies(g, st) {
  const s = st.get(g.track) || {};
  if (s.status === 'off') return false;
  return !(CONFIRM_TRACKS.includes(g.track) && s.known && s.status !== 'on');
}
const activeGates = (st) => plan.gates.filter((g) => gateApplies(g, st));
/** Gates for one booked loop: its company's tracks when companies.json knows it, else the gates for all loops. */
function gatesFor(companyId, st) {
  const c = companyList().find((x) => x.id === companyId);
  if (!c || !c.data) return activeGates(st);
  return plan.gates.filter((g) => {
    const r = hooks.companyTrack(c, g.track) || {};
    return r.status === 'on' || (r.status === 'dep' && !CONFIRM_TRACKS.includes(g.track));
  });
}
/** Tracks still in the plan that one booked loop's company doesn't test (null when unknown). */
function tracksToDrop(companyId, st) {
  const c = companyList().find((x) => x.id === companyId);
  if (!c || !c.data) return null;
  return plan.trackOrder.filter((tid) => (st.get(tid) || {}).status !== 'off' && (hooks.companyTrack(c, tid) || {}).status === 'off')
    .map((tid) => TRACK_SHORT[tid] || (plan.trackInfo[tid] || {}).name || tid);
}
const gateDone = (g) => IP.store.gates[g.id] === true;

/* ================================================================ calendar maths */
function mode() {
  const s = IP.store;
  if (s.status === 'hired') return 'hired';
  return isISO(s.planStart) ? 'preparing' : 'setup';
}
function phaseOf(w) { return plan.phases.find((p) => w >= p.from && w <= p.to) || null; }
const phaseRange = (p) => (p.from === p.to ? 'week ' + p.from : 'weeks ' + p.from + '-' + p.to);
const weekStart = (w) => addDays(IP.store.planStart, 7 * w);
/** Week 0 (diagnosis) starts on planStart; weeks 1-16 follow. */
function weekInfo() {
  const start = IP.store.planStart;
  if (!isISO(start)) return null;
  const d = daysBetween(start, today());
  const raw = d < 0 ? -1 : Math.floor(d / 7);
  const shown = Math.min(Math.max(raw, 0), plan.weeks);
  return { raw, shown, start, end: addDays(start, (plan.weeks + 1) * 7 - 1), phase: phaseOf(shown), notStarted: raw < 0, finished: raw > plan.weeks, daysToStart: -d };
}
/** Day 1 is the job start date; the days before it count down (-1 is the day before day 1). */
function dayInfo() {
  const js = IP.store.jobStart;
  if (!isISO(js)) return { known: false, day: null, started: false };
  const off = daysBetween(js, today());
  const day = off >= 0 ? off + 1 : off;
  return { known: true, day, started: day >= 1, js };
}
function booked() { return IP.store.booked.filter((b) => b && isISO(b.date)).slice().sort((a, b) => a.date.localeCompare(b.date)); }
function nextLoop() { return booked().find((b) => b.date >= today()) || null; }
const loopLabel = (b) => companyName(b.company) + ' ' + (STAGE_NAME[b.stage] || b.stage || 'loop').toLowerCase();
function snapshot() { return { st: trackStatuses(), wk: weekInfo(), dy: dayInfo() }; }

/* ================================================================ links (graceful when a page or section is missing) */
const sectionOk = new Map(); // "page/section" -> true | false, learned when a link is followed
/** plan.json link "page/section" -> { href, page, sec }, or null when the page isn't published. */
function target(link) {
  const [pg, sec] = String(link || '').replace(/^#\//, '').split('/');
  const p = IP.page(pg);
  if (visible(p)) {
    const ok = sec ? sectionOk.get(pg + '/' + sec) : true;
    return { href: '#/' + pg + (sec && ok !== false ? '/' + sec : ''), page: p, sec: sec && ok !== false ? sec : '' };
  }
  if (pg === 'companies') return { href: '#/companies', page: null, sec: '' }; // the Companies tab target always routes
  return null;
}
function openLink(tg, title, text = 'Open', arrow = '\u2192') {
  const data = tg.sec && tg.page ? ' data-plan-page="' + esc(tg.page.id) + '" data-plan-sec="' + esc(tg.sec) + '"' : '';
  return '<a class="open" href="' + esc(tg.href) + '"' + data + '>' + esc(text) + '<span class="sr">: ' + esc(title) + '</span> <span aria-hidden="true">' + arrow + '</span></a>';
}
function bookRef(label) {
  const id = label.replace(/^Books\s+/, '').toLowerCase();
  const bp = IP.page('books');
  return visible(bp) ? '<a class="book-ref" href="#/books/' + esc(id) + '">' + esc(label) + '</a>' : '<span class="book-ref">' + esc(label) + '</span>';
}
const linkBooks = (text) => esc(text).replace(/Books B\d{1,2}\b/g, (m) => bookRef(m));

/* ================================================================ shared fragments */
function meter(done, total, label) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '" aria-label="' + esc(label) + '" aria-valuetext="' + done + ' of ' + total + '"><span style="width:' + pct + '%"></span></div>';
}
function kpi(label, value, sub, extra = '') {
  return '<div class="kpi"><p class="kpi-label">' + esc(label) + '</p><p class="kpi-value">' + esc(value) + '</p>' + (sub ? '<p class="kpi-sub">' + sub + '</p>' : '') + extra + '</div>';
}
function banner(kind, title, text, action = '') {
  return '<div class="banner" role="note" data-banner="' + kind + '"><strong>' + esc(title) + '</strong> ' + esc(text) + (action ? ' ' + action : '') + '</div>';
}
function linkTo(link, text) { const tg = target(link); return tg ? '<a href="' + esc(tg.href) + '">' + esc(text) + '</a>' : ''; }
const openState = {}; // <details data-keep> open state survives re-renders
const openAttr = (id, dflt = false) => ((openState[id] ?? dflt) ? ' open' : '');

/** One task (or first-90 step) row: saved checkbox, chips, and an "Open" link with a descriptive name. */
function taskRow(t, ctx, opts = {}) {
  const done = isDone(t);
  const chips = [];
  if (opts.week) chips.push('<span class="chip">Week ' + esc(t.week) + '</span>');
  if (opts.when && t.when) chips.push('<span class="chip">' + esc(t.when) + '</span>');
  if (t.hours != null) chips.push('<span class="chip">' + fmtH(t.hours) + '</span>');
  if (t.goal === 'both' && !opts.noPill) chips.push(IP.pill('both'));
  const tg = opts.noLink ? null : opts.here || target(t.link);
  if (tg) chips.push(openLink(tg, t.title, opts.here ? 'Section' : 'Open', opts.here ? '\u2193' : '\u2192'));
  return '<div class="task-row"><label class="check"><input type="checkbox" id="' + esc('pt-' + ctx + '-' + t.id) + '" data-task="' + esc(t.id) + '"' + (done ? ' checked' : '') + '>' +
    '<span>' + esc(t.title) + (t.milestone ? '<span class="ms">Milestone: ' + esc(t.milestone) + '</span>' : '') + '</span></label>' +
    '<div class="chips">' + chips.join('') + '</div></div>';
}
// "Jump to a situation" comes from app.js (IP.situationsHTML), shared with the setup block: all of them, in two groups.
const situationsHTML = (hid, tag) => IP.situationsHTML(hid, tag);

/* ================================================================ Home state A: setup card */
function setupCard() {
  const all = companyList(), loops = IP.store.loops.length ? myLoops() : all.map((c) => c.id);
  const chips = all.map((c) => '<label class="chip-check"><input type="checkbox" data-setup-loop value="' + esc(c.id) + '"' + (loops.includes(c.id) ? ' checked' : '') + '>' + esc(c.name) + '</label>').join('');
  const n = all.filter((c) => loops.includes(c.id)).length;
  // Closed by default (D18); data-keep and openState keep it open across re-renders, in memory only.
  return '<div class="plan plan-setup" data-plan-root><details class="card setup-card" id="setup-card" data-keep' + openAttr('setup-card') + '>' +
    '<summary id="h-setup">Set up your plan</summary>' +
    '<form id="setup-form" class="setup-form" novalidate>' +
    '<fieldset class="pf-fs"><legend>My loops <span class="muted">(untick any company you are not interviewing at)</span></legend>' +
    '<div class="setup-tools"><button type="button" class="btn btn-sm" data-setup-all aria-label="Select all companies">Select all</button>' +
    '<button type="button" class="btn btn-sm" data-setup-none aria-label="Clear company selection">Clear</button>' +
    '<span id="setup-count" class="muted" aria-live="polite">' + setupCountText(n, all.length) + '</span></div>' +
    '<div class="chip-checks">' + chips + '</div></fieldset>' +
    '<div class="plan-field"><label for="setup-start">Plan start date</label><input class="pf-input" type="date" id="setup-start" value="' + esc(today()) + '" required></div>' +
    '<p class="card-sub">Week 0 diagnoses; weeks 1-16 follow at ' + esc(plan.budget[0]) + '-' + esc(plan.budget[1]) + ' h a week. You can change both later in Settings.</p>' +
    '<button class="btn btn-primary" type="submit" id="setup-go">Start</button>' +
    '</form></details></div>';
}
const setupCountText = (n, total) => n + ' of ' + total + ' selected';
/** Recount "N of M selected" after a chip, Select all or Clear changes the setup form. */
function updateSetupCount(form) {
  const boxes = [...form.querySelectorAll('input[data-setup-loop]')], out = form.querySelector('#setup-count');
  if (out) out.textContent = setupCountText(boxes.filter((x) => x.checked).length, boxes.length);
}

/* ================================================================ Home state B: Preparing */
function eyebrowPreparing(wk) {
  if (wk.notStarted) return 'Preparing \u00b7 Starts ' + fmtDate(wk.start) + ' (in ' + plural(wk.daysToStart, 'day') + ')';
  if (wk.finished) return 'Preparing \u00b7 Week ' + plan.weeks + ' of ' + plan.weeks + ' done \u00b7 Check every gate';
  const p = wk.phase;
  return 'Preparing \u00b7 Week ' + wk.shown + ' of ' + plan.weeks + (p ? ' \u00b7 ' + p.name + ' (' + phaseRange(p) + ')' : '');
}
function kpisPreparing(S) {
  const { st, wk } = S;
  const act = plan.tasks.filter((t) => isActive(t, st));
  const tot = sumH(act), doneH = sumH(act.filter(isDone)), doneN = act.filter(isDone).length;
  const pct = tot ? Math.round((doneH / tot) * 100) : 0;
  const bothDone = plan.both.filter(isDone).length;
  const cur = act.filter((t) => t.week === wk.shown);
  const nx = nextLoop();
  const days = nx ? daysBetween(today(), nx.date) : 0;
  return kpi('Get the offer', pct + '%', doneN + ' of ' + act.length + ' tasks done', meter(doneN, act.length, 'Interview tasks done')) +
    kpi('Do the job well', bothDone + ' of ' + plan.both.length, 'Both tasks done', meter(bothDone, plan.both.length, 'Both tasks done')) +
    kpi('This week', fmtH(sumH(cur)), 'of ' + esc(plan.budget[0]) + '-' + esc(plan.budget[1]) + ' h budget \u00b7 ' + fmtH(sumH(cur.filter(isDone))) + ' done') +
    (nx ? kpi('Next loop', days === 0 ? 'Today' : plural(days, 'day'), esc(loopLabel(nx)) + ', ' + esc(fmtDate(nx.date)))
      : kpi('Next loop', 'None', 'Add one under My loops'));
}
function exportBanner() {
  const s = IP.store;
  let ref = s.lastExport;
  if (!isISO(ref)) {
    // Never exported: count from the first saved progress, so a brand-new set-up gets no nagging.
    const dates = [s.planStart, ...Object.values(s.tasks), ...Object.values(s.habits), ...s.bugs.map((b) => b && b.date)].filter((d) => isISO(d) && d <= today()).sort();
    ref = dates[0];
    if (!ref) return '';
  }
  const days = daysBetween(ref, today());
  if (days < 14) return '';
  return '<div class="banner" role="note" data-banner="export"><strong>Export your progress.</strong> ' +
    (isISO(s.lastExport) ? 'Your last export was ' + plural(days, 'day') + ' ago.' : 'You haven\u2019t exported yet.') +
    ' Safari can delete site data after 7 days without a visit. <button class="btn btn-sm" type="button" data-export>Export now</button></div>';
}
function bannersHTML(S, m) {
  const out = [];
  const nx = nextLoop();
  if (m === 'preparing' && nx && S.wk) {
    const days = daysBetween(today(), nx.date);
    const gs = gatesFor(nx.company, S.st), open = gs.filter((g) => !gateDone(g)).length;
    if (days <= 14 && open) {
      out.push(banner('postpone', 'Postpone?', 'Your ' + loopLabel(nx) + ' is ' + relDays(nx.date) + ' and ' + open + ' of ' + gs.length + ' readiness gates are still open. Ask for at least double the time you think you need.', linkTo('study-plan/postpone', 'How to postpone')));
    }
    if (nx.date < S.wk.end) {
      const drop = tracksToDrop(nx.company, S.st);
      const what = drop === null ? 'Drop the tracks it doesn\u2019t test' : drop.length ? 'Drop what ' + companyName(nx.company) + ' doesn\u2019t test (' + names(drop) + ')' : companyName(nx.company) + ' tests every track still in your plan, so cut depth, not tracks';
      out.push(banner('compress', 'Compress the plan.', 'Your ' + loopLabel(nx) + ' (' + fmtDate(nx.date) + ') comes before the plan ends on ' + fmtDate(S.wk.end) + '. ' + what + ' and switch to the short plans.', linkTo('study-plan/compress', 'The 4 compress steps')));
    }
  }
  out.push(exportBanner());
  return out.join('');
}
function weekCard(S) {
  const { st, wk } = S;
  const act = plan.tasks.filter((t) => isActive(t, st));
  const cur = act.filter((t) => t.week === wk.shown);
  const carry = act.filter((t) => t.week < wk.shown && !isDone(t));
  const ws = weekStart(wk.shown);
  const title = wk.notStarted ? 'First week: week 0' : wk.finished ? 'Last week: week ' + wk.shown : 'This week: week ' + wk.shown;
  let h = '<section class="card week-card" aria-labelledby="h-week"><h2 class="sec" id="h-week">' + esc(title) + '</h2>' +
    '<p class="card-sub">' + esc(fmtDate(ws)) + ' to ' + esc(fmtDate(addDays(ws, 6))) + ' \u00b7 <span data-bind="week">' + esc(binds(S).week) + '</span></p>';
  if (carry.length) {
    h += '<details class="carry" id="plan-carry" data-keep' + openAttr('plan-carry') + '><summary><span data-bind="carry">' + esc(binds(S).carry) + '</span></summary><div class="carry-body">' +
      carry.map((t) => taskRow(t, 'carry', { week: true })).join('') + '</div></details>';
  }
  if (!cur.length) h += '<p class="empty-note">No tasks this week in the tracks your loops test.</p>';
  plan.trackOrder.forEach((tid) => {
    const ts = cur.filter((t) => t.track === tid);
    if (!ts.length) return;
    h += '<h3 class="track-head"><span>' + esc((plan.trackInfo[tid] || {}).name || tid) + '</span><span>' + fmtH(sumH(ts)) + '</span></h3>' + ts.map((t) => taskRow(t, 'wk')).join('');
  });
  return h + '</section>';
}
function jobLane(S) {
  return '<section class="card job-lane" aria-labelledby="h-job"><h2 class="sec" id="h-job">Do the job well</h2>' +
    '<p class="card-sub">The six Both tasks sit inside the interview hours, so goal 2 costs no extra time.</p>' +
    '<h3 class="sub" id="h-both">Start now: the Both tasks <span class="count" data-bind="both">' + esc(binds(S).both) + '</span></h3>' +
    plan.both.map((t) => taskRow(t, 'both', { week: true, noPill: true })).join('') +
    situationsHTML('h-sit-lane', 'h3') + '</section>';
}
function gatesList(st, prefix) {
  const gs = activeGates(st);
  if (!gs.length) return '<p class="empty-note">No readiness gates apply to your loops.</p>';
  return '<ul class="gate-list">' + gs.map((g) => {
    const src = /^https?:\/\//.test(g.src || '') ? '<span class="gate-src"><a class="ext" href="' + esc(g.src) + '" target="_blank" rel="noopener">' + esc(g.who || 'Source') + '<span class="sr"> (opens in a new tab)</span></a> ' + badge(g.c) + (g.label ? ' ' + badge(g.label) : '') + '</span>' : '';
    return '<li><label class="check"><input type="checkbox" id="' + esc(prefix + g.id) + '" data-gate="' + esc(g.id) + '"' + (gateDone(g) ? ' checked' : '') + '><span><strong>' + esc(TRACK_SHORT[g.track] || (plan.trackInfo[g.track] || {}).name || g.track) + ':</strong> ' + esc(g.text) + '</span></label>' + src + '</li>';
  }).join('') + '</ul>';
}
function gatesCard(S) {
  const how = linkTo('study-plan/gates', 'How to check each gate');
  return '<section class="card side-card" aria-labelledby="h-gates"><h2 class="sec" id="h-gates">Readiness gates <span class="count" data-bind="gates">' + esc(binds(S).gates) + '</span></h2>' +
    gatesList(S.st, 'hg-') + (how ? '<p class="small side-foot-link">' + how + '</p>' : '') + '</section>';
}
function loopsCard() {
  const all = companyList(), loops = myLoops();
  const list = booked();
  const items = list.map((b) => {
    const i = IP.store.booked.indexOf(b);
    const c = all.find((x) => x.id === b.company);
    const nm = c && c.page ? '<a href="#/' + esc(c.page) + '">' + esc(c.name) + '</a>' : esc(companyName(b.company));
    const what = esc(STAGE_NAME[b.stage] || b.stage || 'Loop');
    let detail = '';
    if (typeof hooks.bookedDetail === 'function') { try { detail = hooks.bookedDetail(b, c) || ''; } catch (e) { console.error('bookedDetail hook failed', e); } }
    return '<li class="' + (b.date < today() ? 'is-past' : '') + '"><span class="bk-main"><strong>' + nm + '</strong> ' + what + ' \u00b7 <time datetime="' + esc(b.date) + '">' + esc(fmtDate(b.date)) + '</time> <span class="muted">(' + esc(relDays(b.date)) + ')</span></span>' + detail +
      '<label class="check"><input type="checkbox" id="bk-asked-' + i + '" data-asked="' + i + '"' + (b.asked ? ' checked' : '') + '><span>Round list asked in writing</span></label>' +
      '<button class="link-btn" type="button" data-booked-del="' + i + '">Remove<span class="sr"> ' + esc(companyName(b.company) + ' ' + (STAGE_NAME[b.stage] || '') + ' ' + b.date) + '</span></button></li>';
  }).join('');
  const opt = (c) => '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>';
  const mine = all.filter((c) => loops.includes(c.id)), rest = all.filter((c) => !loops.includes(c.id));
  return '<section class="card side-card" aria-labelledby="h-loops"><h2 class="sec" id="h-loops">My loops</h2>' +
    '<p class="card-sub">' + plural(loops.length, 'company') + ' in My loops. <button class="link-btn" type="button" data-plan-settings>Change</button></p>' +
    (items ? '<ul class="booked-list" aria-label="Booked loops">' + items + '</ul>' : '<p class="card-sub">No loop booked yet. Add one when a recruiter gives you a date.</p>') +
    '<form class="pf-form" data-booked-form novalidate>' +
    '<div class="pf-row"><label for="bk-company">Company</label><select class="pf-input" id="bk-company">' + mine.map(opt).join('') + (rest.length ? '<optgroup label="Other companies">' + rest.map(opt).join('') + '</optgroup>' : '') + '</select></div>' +
    '<div class="pf-row"><label for="bk-stage">Stage</label><select class="pf-input" id="bk-stage">' + STAGES.map(([v, t]) => '<option value="' + v + '"' + (v === 'onsite' ? ' selected' : '') + '>' + esc(t) + '</option>').join('') + '</select></div>' +
    '<div class="pf-row"><label for="bk-date">Date</label><input class="pf-input" type="date" id="bk-date" required></div>' +
    '<button class="btn btn-sm" type="submit">Add loop</button></form></section>';
}
function bugsCard() {
  const bugs = IP.store.bugs.map((b, i) => ({ b, i })).filter((x) => x.b && x.b.text).reverse();
  return '<section class="card side-card" aria-labelledby="h-bugs"><h2 class="sec" id="h-bugs">Bug list</h2>' +
    '<p class="card-sub">Mistakes you repeat in mocks. Reread it before each mock.</p>' +
    (bugs.length ? '<ul class="bug-list">' + bugs.map(({ b, i }) => '<li><span>' + esc(b.text) + '</span>' + (isISO(b.date) ? '<time class="muted small" datetime="' + esc(b.date) + '">' + esc(fmtDate(b.date)) + '</time>' : '') +
      '<button class="link-btn" type="button" data-bug-del="' + i + '">Remove<span class="sr">: ' + esc(b.text) + '</span></button></li>').join('') + '</ul>' : '') +
    '<form class="pf-form" data-bug-form novalidate><div class="pf-row pf-wide"><label for="bug-text">Add a repeated mistake</label><input class="pf-input" type="text" id="bug-text" maxlength="300" autocomplete="off" placeholder="Coded before the approach was agreed"></div>' +
    '<button class="btn btn-sm" type="submit">Add</button></form></section>';
}
// Right-hand column on Home B. The company features can replace "loops" (or add cards) with IP.plan.registerSideCard.
const sideCards = [];
function registerSideCard(def) { const i = sideCards.findIndex((c) => c.id === def.id); if (i >= 0) sideCards.splice(i, 1); sideCards.push(def); }
registerSideCard({ id: 'gates', order: 10, render: gatesCard });
registerSideCard({ id: 'loops', order: 20, render: loopsCard });
registerSideCard({ id: 'bugs', order: 30, render: bugsCard });
function renderSide(def, S) { try { return def.render(S, IP) || ''; } catch (e) { console.error('Side card "' + def.id + '" failed', e); return ''; } }
function sideCardsHTML(S) {
  return sideCards.slice().sort((a, b) => (a.order ?? 50) - (b.order ?? 50)).map((d) => '<div class="side-slot" data-side="' + esc(d.id) + '">' + renderSide(d, S) + '</div>').join('');
}
function rerenderSide(id) {
  const slot = document.querySelector('[data-side="' + id + '"]'), def = sideCards.find((c) => c.id === id);
  if (slot && def) slot.innerHTML = renderSide(def, snapshot());
  refresh();
}
function preparingView(ctx) {
  const S = snapshot();
  if (ctx.eyebrow) ctx.eyebrow.textContent = eyebrowPreparing(S.wk);
  return '<div class="plan plan-preparing" data-plan-root>' +
    '<div class="kpis" data-plan="kpis">' + kpisPreparing(S) + '</div>' +
    '<div class="plan-banners" data-plan="banners">' + bannersHTML(S, 'preparing') + '</div>' +
    '<div class="plan-grid"><div class="plan-col">' + weekCard(S) + jobLane(S) + '</div>' +
    '<div class="plan-col plan-side">' + sideCardsHTML(S) + '</div></div></div>';
}

/* ================================================================ Home state C: Hired */
function eyebrowHired(dy) {
  if (!dy.known) return 'Hired \u00b7 Set your job start date';
  if (!dy.started) return 'Hired \u00b7 Day 1 is ' + fmtDate(dy.js) + ' (in ' + plural(-dy.day, 'day') + ')';
  return 'Hired \u00b7 Day ' + dy.day + (dy.day <= 90 ? ' of 90' : ' \u00b7 First 90 days done');
}
/** Which first-90 steps are current, earlier (still open) and later, for today's day number. */
function f90Split(dy) {
  const d = dy.known ? dy.day : 0; // no start date yet: treat today as "between offer and day 1"
  const cur = plan.first90.filter((s) => s.from <= d && d <= s.to);
  const earlier = plan.first90.filter((s) => s.to < d && !isDone(s));
  const later = plan.first90.filter((s) => s.from > d);
  return { cur, earlier, later };
}
function habitState(h, dy) {
  const last = IP.store.habits[h.id];
  const since = isISO(last) ? daysBetween(last, today()) : null;
  const due = dy.started && (since === null || since >= (Number(h.every) || 7));
  return { last: isISO(last) ? last : null, due, next: isISO(last) ? addDays(last, Number(h.every) || 7) : null, doneToday: last === today() };
}
function habitMeta(h, dy) {
  const hs = habitState(h, dy);
  return (h.cadence || 'Every ' + h.every + ' days') + (hs.last ? ' \u00b7 last done ' + fmtDate(hs.last) : ' \u00b7 not done yet') +
    (hs.due ? ' \u00b7 due now' : !dy.started ? ' \u00b7 starts on day 1' : hs.next ? ' \u00b7 next ' + fmtDate(hs.next) : '');
}
function habitRow(h, dy, ctx = 'hab') {
  const hs = habitState(h, dy), tg = target(h.link);
  return '<div class="task-row habit" data-habit-row="' + esc(h.id) + '"><div class="habit-main"><span class="habit-title">' + esc(h.title) + '</span><span class="habit-meta" data-habit-meta="' + esc(h.id) + '">' + esc(habitMeta(h, dy)) + '</span></div>' +
    '<div class="chips"><span class="chip chip-due" data-habit-due="' + esc(h.id) + '"' + (hs.due ? '' : ' hidden') + '>Due</span>' +
    '<button class="btn btn-sm" type="button" id="' + esc(ctx + '-' + h.id) + '" data-habit="' + esc(h.id) + '" aria-pressed="' + hs.doneToday + '"><span class="hb-t">' + (hs.doneToday ? '\u2713 Done today' : 'Done today') + '</span><span class="sr">: ' + esc(h.title) + '</span></button>' +
    (tg ? openLink(tg, h.title) : '') + '</div></div>';
}
function windowsHTML(steps, ctx, opts = {}) {
  const groups = [];
  steps.forEach((s) => { let g = groups.find((x) => x.when === s.when); if (!g) groups.push(g = { when: s.when, from: s.from, to: s.to, items: [] }); g.items.push(s); });
  return groups.map((g) => '<h3 class="track-head"><span>' + esc(g.when || 'Steps') + '</span><span>' + (g.to < 1 ? 'before day 1' : 'days ' + Math.max(1, g.from) + '-' + g.to) + '</span></h3>' +
    g.items.map((s) => taskRow(s, ctx, opts)).join('')).join('');
}
function kpisHired(S) {
  const { st, dy } = S;
  const f90 = plan.first90, done = f90.filter(isDone).length;
  const due = plan.habits.filter((h) => habitState(h, dy).due).length;
  const act = plan.tasks.filter((t) => isActive(t, st)), tot = sumH(act);
  const pct = tot ? Math.round((sumH(act.filter(isDone)) / tot) * 100) : 0;
  const gs = activeGates(st);
  const dayV = !dy.known ? 'Not set' : !dy.started ? 'In ' + plural(-dy.day, 'day') : dy.day + (dy.day <= 90 ? ' of 90' : '');
  const daySub = !dy.known ? 'Set the job start date' : !dy.started ? 'Day 1 is ' + esc(fmtDate(dy.js)) : dy.day > 90 ? 'First 90 days done' : 'Started ' + esc(fmtDate(dy.js));
  return kpi('First 90 days', done + ' of ' + f90.length, 'steps done', meter(done, f90.length, 'First 90 days steps done')) +
    kpi('Day', dayV, daySub) +
    kpi('Habits due', String(due), 'of ' + plural(plan.habits.length, 'habit')) +
    kpi('Offer track', 'Archived', pct + '% done \u00b7 ' + gs.filter(gateDone).length + ' of ' + gs.length + ' gates');
}
function onJobCard(S) {
  const { dy } = S;
  const sp = f90Split(dy);
  const habits = plan.habits.slice().sort((a, b) => Number(habitState(b, dy).due) - Number(habitState(a, dy).due));
  let h = '<section class="card onjob-card" aria-labelledby="h-onjob"><h2 class="sec" id="h-onjob">This week on the job</h2>' +
    '<p class="card-sub"><span data-bind="f90now">' + esc(binds(S).f90now) + '</span></p>';
  if (sp.earlier.length) {
    h += '<details class="carry" id="plan-f90-carry" data-keep' + openAttr('plan-f90-carry') + '><summary><span data-bind="f90carry">' + esc(binds(S).f90carry) + '</span></summary><div class="carry-body">' +
      windowsHTML(sp.earlier, 'f90e') + '</div></details>';
  }
  h += sp.cur.length ? windowsHTML(sp.cur, 'f90') : '<p class="empty-note">' + (dy.known && dy.day > 90 ? 'The first 90 days are done. Keep the habits going.' : 'No first-90 steps fall in this window.') + '</p>';
  h += '<h3 class="track-head"><span>Habits</span><span data-bind="habits">' + esc(binds(S).habits) + '</span></h3>' + habits.map((x) => habitRow(x, dy)).join('');
  if (sp.later.length) {
    h += '<details class="more later" id="plan-f90-later" data-keep' + openAttr('plan-f90-later') + '><summary>Later steps (' + sp.later.length + ')</summary><div class="later-body">' + windowsHTML(sp.later, 'f90l') + '</div></details>';
  }
  return h + '</section>';
}
function whenCard() {
  return '<section class="card when-card" aria-labelledby="h-when"><h2 class="sec" id="h-when">When it happens</h2><ul class="trigger-list">' +
    plan.triggers.map((t) => { const tg = target(t.link); const w = esc(t.when); return '<li>' + (tg ? '<a href="' + esc(tg.href) + '">' + w + '</a>' : '<strong>' + w + '</strong>') + (t.do ? '<span>' + linkBooks(t.do) + '</span>' : '') + '</li>'; }).join('') +
    '</ul></section>';
}
function booksCard() {
  const re = /Books (B\d{1,2})((?:\s+ch\.\s*\d+(?:\s*(?:-|,|and)\s*\d+)*)?)/g;
  const seen = new Set(), items = [];
  const add = (m, ctx) => { const k = m[1] + (m[2] || ''); if (seen.has(k)) return; seen.add(k); items.push(bookRef('Books ' + m[1]) + esc(m[2] || '') + ': ' + esc(ctx)); };
  plan.first90.forEach((s) => { let m; re.lastIndex = 0; while ((m = re.exec(s.title || ''))) { const rest = s.title.replace(m[0], '').replace(/^[\s,;:]+/, '').trim(); add(m, (s.when || '') + (rest ? ', ' + rest : '')); } });
  plan.triggers.forEach((t) => { let m; re.lastIndex = 0; while ((m = re.exec(t.do || ''))) add(m, 'when ' + String(t.when || '').charAt(0).toLowerCase() + String(t.when || '').slice(1)); });
  if (!items.length) return '';
  return '<section class="card side-card" aria-labelledby="h-read"><h2 class="sec" id="h-read">Read in this stage</h2><ul class="books-list">' + items.map((x) => '<li>' + x + '</li>').join('') + '</ul></section>';
}
function archiveCard(S) {
  const act = plan.tasks.filter((t) => isActive(t, S.st)), tot = sumH(act);
  const pct = tot ? Math.round((sumH(act.filter(isDone)) / tot) * 100) : 0;
  const gs = activeGates(S.st);
  const rows = plan.trackOrder.map((tid) => { const ts = act.filter((t) => t.track === tid); return ts.length ? '<li>' + esc((plan.trackInfo[tid] || {}).name || tid) + ': ' + ts.filter(isDone).length + ' of ' + ts.length + ' tasks</li>' : ''; }).join('');
  const sp = linkTo('study-plan', 'Study plan');
  return '<section class="card side-card" aria-labelledby="h-archive"><h2 class="sec" id="h-archive">Offer track</h2>' +
    '<p class="card-sub">Archived: ' + pct + '% of tasks done, ' + gs.filter(gateDone).length + ' of ' + gs.length + ' gates passed' + (isISO(IP.store.planStart) ? ', started ' + esc(fmtDate(IP.store.planStart)) : '') + '.</p>' +
    '<details class="more archive" id="plan-archive" data-keep' + openAttr('plan-archive') + '><summary>Open the archive</summary><ul class="archive-list">' + rows + '</ul>' +
    '<p class="small">' + (sp ? sp + '. ' : '') + 'Interviewing again? Set Status to Preparing in <button class="link-btn" type="button" data-plan-settings>Settings</button>.</p></details></section>';
}
function hiredView(ctx) {
  const S = snapshot();
  if (ctx.eyebrow) ctx.eyebrow.textContent = eyebrowHired(S.dy);
  const prompt = S.dy.known ? '' : '<div class="banner" role="note" data-banner="job-start"><strong>Set your job start date</strong> to date the first 90 days. ' +
    '<span class="plan-field inline"><label for="hired-job-start">Job start date</label><input class="pf-input" type="date" id="hired-job-start"></span></div>';
  return '<div class="plan plan-hired" data-plan-root>' +
    '<div class="kpis" data-plan="kpis">' + kpisHired(S) + '</div>' + prompt +
    '<div class="plan-banners" data-plan="banners">' + bannersHTML(S, 'hired') + '</div>' +
    '<div class="plan-grid"><div class="plan-col">' + onJobCard(S) + whenCard() + '</div>' +
    '<div class="plan-col plan-side">' + booksCard() + archiveCard(S) + '</div></div></div>';
}

/* ================================================================ live values (updated in place, so focus and open groups stay put) */
function binds(S) {
  const out = {};
  const st = S.st;
  const gs = activeGates(st);
  out.gates = gs.filter(gateDone).length + ' of ' + gs.length + ' passed';
  out.both = plan.both.filter(isDone).length + ' of ' + plan.both.length + ' done';
  if (S.wk) {
    const act = plan.tasks.filter((t) => isActive(t, st));
    const cur = act.filter((t) => t.week === S.wk.shown), carry = act.filter((t) => t.week < S.wk.shown && !isDone(t));
    out.week = cur.filter(isDone).length + ' of ' + cur.length + ' done, ' + fmtH(sumH(cur.filter(isDone))) + ' of ' + fmtH(sumH(cur));
    out.carry = plural(carry.length, 'task') + ' carried over (' + fmtH(sumH(carry)) + ')';
  }
  const dy = S.dy, sp = f90Split(dy);
  out.f90now = (dy.known ? (dy.started ? 'Day ' + dy.day : 'Before day 1') : 'Offer to day 1') + ' \u00b7 ' + sp.cur.filter(isDone).length + ' of ' + sp.cur.length + ' steps in this window done';
  out.f90carry = plural(sp.earlier.length, 'open step') + ' from earlier windows';
  out.habits = plan.habits.filter((h) => habitState(h, dy).due).length + ' due';
  return out;
}
let refreshQueued = false;
function queueRefresh() { if (refreshQueued) return; refreshQueued = true; queueMicrotask(() => { refreshQueued = false; refresh(); }); }
function refresh() {
  if (!plan) return;
  const main = document.getElementById('main');
  if (!main) return;
  const kp = main.querySelector('[data-plan="kpis"]'), bn = main.querySelector('[data-plan="banners"]'), bs = main.querySelectorAll('[data-bind]');
  if (!kp && !bn && !bs.length) return;
  const m = mode(), S = snapshot();
  if (kp) kp.innerHTML = m === 'hired' ? kpisHired(S) : S.wk ? kpisPreparing(S) : kp.innerHTML;
  if (bn) {
    const had = bn.contains(document.activeElement);
    const html = bannersHTML(S, m);
    if (bn.innerHTML !== html) bn.innerHTML = html;
    if (had && !bn.contains(document.activeElement)) { const h1 = main.querySelector('h1'); if (h1) h1.focus({ preventScroll: true }); }
  }
  const vals = binds(S);
  bs.forEach((el) => { const v = vals[el.dataset.bind]; if (v != null && el.textContent !== v) el.textContent = v; });
}
IP.on('store', queueRefresh);
document.addEventListener('toggle', (e) => { const d = e.target; if (d && d.matches && d.matches('details[data-keep]') && d.id) openState[d.id] = d.open; }, true);

/* ================================================================ Home registration */
IP.registerHomeSection({
  id: 'dashboard', order: 10,
  render(ctx) {
    if (!plan) return planError ? '<p class="empty-note" role="note">The study plan (content/plan.json) could not load: ' + esc(planError) + '</p>' : null;
    const m = mode();
    if (m === 'hired') return hiredView(ctx);
    if (m === 'preparing') return preparingView(ctx);
    if (ctx.eyebrow) ctx.eyebrow.textContent = '';
    return null; // setup mode: the map (20) comes first, then the closed setup card (25)
  }
});
// State A: the setup card, closed, right under the site map.
IP.registerHomeSection({ id: 'setup', order: 25, render: () => (plan && mode() === 'setup' ? setupCard() : null) });
// State A shows all situations as their own block; B shows them in the "Do the job well" lane; C has "When it happens".
IP.registerHomeSection({ id: 'situations', order: 50, render: () => (!plan || mode() === 'setup' ? situationsHTML('h-sit', 'h2') : null) });

/* ================================================================ Study plan widgets */
const missing = (what) => '<p class="widget-ph" role="note"><strong>' + esc(what) + '</strong> needs content/plan.json' + (planError ? ', which could not load: ' + esc(planError) : ' (site.json data.plan)') + '.</p>';
function tracksWidget() {
  const st = trackStatuses(), loops = myLoops(), total = companyList().length;
  let on = 0, dep = 0;
  const rows = plan.trackOrder.map((tid) => {
    const s = st.get(tid), tg = target(s.link);
    if (s.status === 'on') on += s.hours; else if (s.status === 'dep') dep += s.hours;
    return '<tr data-track="' + esc(tid) + '"><td>' + (tg ? '<a href="' + esc(tg.href) + '">' + esc(s.name) + '</a>' : esc(s.name)) + '</td><td><span class="status status-' + s.status + '">' + STATUS_LABEL[s.status] + '</span></td><td>' + esc(s.why) + '</td><td class="num">' + fmtH(s.hours) + '</td></tr>';
  }).join('');
  return '<div class="table-wrap" role="region" aria-label="Table: tracks for your loops" tabindex="0"><table><thead><tr><th scope="col">Track</th><th scope="col">Status</th><th scope="col">Why</th><th scope="col">Hours</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="widget-foot">On: about ' + fmtH(on) + (dep ? '; with every Depends track, about ' + fmtH(on + dep) : '') + ' ' + badge('ours') + '. My loops: ' + loops.length + ' of ' + total + ' companies. <button class="link-btn" type="button" data-plan-settings>Change My loops</button></p>' +
    (companyData ? '' : '<p class="widget-foot muted">Company data (companies.json) isn\u2019t published yet, so only coding, system design, behavioral and recruiters are On. The rest show Depends until a recruiter\u2019s round list decides.</p>');
}
function calendarWidget() {
  const st = trackStatuses(), wk = mode() === 'preparing' ? weekInfo() : null;
  const live = wk && !wk.notStarted && !wk.finished;
  const act = plan.tasks.filter((t) => isActive(t, st));
  const phases = plan.phases.map((p) => {
    const cur = live && wk.shown >= p.from && wk.shown <= p.to;
    let weeks = '';
    for (let w = p.from; w <= p.to; w++) {
      const ts = act.filter((t) => t.week === w), dn = ts.filter(isDone).length, now = live && wk.shown === w;
      const mix = plan.trackOrder.map((tid) => { const h = sumH(ts.filter((t) => t.track === tid)); return h ? (TRACK_ABBR[tid] || tid) + ' ' + (Math.round(h * 10) / 10) : ''; }).filter(Boolean).join(' \u00b7 ');
      weeks += '<li class="cal-wk' + (now ? ' is-now' : '') + '"' + (now ? ' aria-current="date"' : '') + '><p class="wk-h"><strong>Week ' + w + '</strong>' + (wk ? ' <span class="muted">' + esc(fmtDate(weekStart(w))) + '</span>' : '') + (now ? ' <span class="chip chip-now">This week</span>' : '') + '</p>' +
        '<p class="wk-m">' + fmtH(sumH(ts)) + ' \u00b7 ' + dn + ' of ' + ts.length + ' done</p>' + (mix ? '<p class="wk-t">' + esc(mix) + '</p>' : '') + '</li>';
    }
    return '<li class="cal-phase' + (cur ? ' is-current' : '') + '"' + (cur ? ' aria-current="step"' : '') + '><p class="cal-ph"><strong>' + esc(p.name) + '</strong> <span class="muted">' + esc(phaseRange(p)) + ' \u00b7 ' + esc(p.hours) + ' h a week</span>' + (cur ? ' <span class="chip chip-now">Current phase</span>' : '') + '</p><ol class="cal-weeks">' + weeks + '</ol></li>';
  }).join('');
  const head = wk ? 'Week 0 started ' + fmtDate(wk.start) + '; week ' + plan.weeks + ' ends ' + fmtDate(wk.end) + '.' : 'Set a plan start date on Home or in Settings to date the weeks.';
  return '<p class="widget-foot">' + esc(head) + ' Hours per week count only the tracks your loops test (track hours in each cell).</p><ol class="cal" aria-label="The ' + plan.weeks + '-week calendar">' + phases + '</ol>';
}
function gatesWidget() {
  const st = trackStatuses(), hidden = plan.gates.filter((g) => !gateApplies(g, st));
  const off = hidden.filter((g) => (st.get(g.track) || {}).status === 'off'), dep = hidden.filter((g) => (st.get(g.track) || {}).status === 'dep');
  const label = (g) => TRACK_SHORT[g.track] || g.track;
  return '<p class="widget-foot"><strong>Passed: <span data-bind="gates">' + esc(binds({ st, wk: null, dy: dayInfo() }).gates) + '</span></strong>. Ticks are shared with Home.</p>' + gatesList(st, 'gw-') +
    (off.length ? '<p class="widget-foot muted">Hidden because none of your loops tests it: ' + esc(off.map(label).join(', ')) + '.</p>' : '') +
    (dep.length ? '<p class="widget-foot muted">Hidden until a loop is confirmed to test it: ' + esc(dep.map((g) => label(g) + ' (Depends at ' + names((st.get(g.track) || {}).depAt || []) + ')').join(', ')) + '. Ask the recruiter.</p>' : '');
}
function widget(name, fn) {
  IP.registerWidget(name, (el) => {
    el.classList.add('plan-widget');
    el.innerHTML = plan ? fn() : missing({ tracks: 'Tracks for your loops', calendar: 'The calendar', gates: 'Readiness gates' }[name]);
  });
}
widget('tracks', tracksWidget);
widget('calendar', calendarWidget);
widget('gates', gatesWidget);

/* ================================================================ "From your plan" on content pages */
function fromPlanItems(pageId) {
  const linksHere = (x) => String(x.link || '').replace(/^#\//, '').split('/')[0] === pageId;
  const m = mode();
  if (m === 'hired') {
    const dy = dayInfo(), d = dy.known ? dy.day : 0;
    const steps = plan.first90.filter((s) => linksHere(s) && !isDone(s) && s.from <= d + 7).sort((a, b) => a.to - b.to).map((s) => ({ kind: 'step', x: s }));
    const habits = plan.habits.filter(linksHere).map((h) => ({ kind: 'habit', x: h }));
    return steps.concat(habits).slice(0, 3);
  }
  if (m !== 'preparing') return [];
  const st = trackStatuses(), w = weekInfo().shown;
  const open = plan.tasks.filter((t) => linksHere(t) && isActive(t, st) && !isDone(t));
  const now = open.filter((t) => t.week <= w).sort((a, b) => a.week - b.week), soon = open.filter((t) => t.week > w).sort((a, b) => a.week - b.week);
  return now.concat(soon).slice(0, 3).map((t) => ({ kind: 'task', x: t }));
}
IP.registerPageEnhancer(({ page, slots, meta }) => {
  if (!plan || !slots || !slots.afterStrip) return;
  const items = fromPlanItems(page.id);
  if (!items.length) return;
  const dy = dayInfo();
  const rows = items.map(({ kind, x }) => {
    if (kind === 'habit') return habitRow(x, dy, 'fph');
    const sec = String(x.link || '').split('/')[1];
    const here = sec && meta && meta.el && meta.el.querySelector('#' + CSS.escape(sec)) ? { href: '#/' + page.id + '/' + sec, page, sec } : null;
    // Already on the page: link to the section when it exists, otherwise no link at all.
    return taskRow(x, 'fp', { week: kind === 'task', when: kind === 'step', noPill: true, here, noLink: !here });
  }).join('');
  slots.afterStrip.insertAdjacentHTML('beforeend', '<section class="from-plan card" aria-labelledby="fp-h"><h2 class="fp-h" id="fp-h">From your plan</h2>' + rows +
    '<p class="fp-foot"><a href="#/">' + (mode() === 'hired' ? 'This week on the job' : 'This week') + ' on Home</a></p></section>');
});

/* ================================================================ Settings: My loops, plan start, status, job start */
IP.registerSettingsSection({
  id: 'loops', order: 4,
  render: () => {
    const loops = myLoops();
    return '<fieldset class="set-sec plan-set"><legend>My loops</legend><div class="chip-checks">' +
      companyList().map((c) => '<label class="chip-check"><input type="checkbox" id="set-loop-' + esc(c.id) + '" data-set-loop="' + esc(c.id) + '"' + (loops.includes(c.id) ? ' checked' : '') + '>' + esc(c.name) + '</label>').join('') +
      '</div><p>Tracks, tasks, the AI gate and the Companies list follow these. Keep at least one.</p></fieldset>';
  }
});
IP.registerSettingsSection({
  id: 'plan', order: 6,
  render: () => {
    const s = IP.store;
    const radio = (v, t) => '<input type="radio" name="set-status" id="set-status-' + v + '" value="' + v + '"' + ((s.status === 'hired') === (v === 'hired') ? ' checked' : '') + '><label for="set-status-' + v + '">' + t + '</label>';
    return '<fieldset class="set-sec plan-set"><legend>Plan and status</legend>' +
      '<div class="plan-field"><label for="set-plan-start">Plan start date</label><input class="pf-input" type="date" id="set-plan-start" value="' + esc(isISO(s.planStart) ? s.planStart : '') + '"></div>' +
      '<p>Week 0 (diagnosis) starts on this date, then weeks 1-' + (plan ? plan.weeks : 16) + '. Clear it to see the setup card again.</p>' +
      '<div class="plan-field"><span class="pf-label" id="set-status-label">Status</span><div class="seg" role="radiogroup" aria-labelledby="set-status-label">' + radio('preparing', 'Preparing') + radio('hired', 'Hired') + '</div></div>' +
      '<div class="plan-field"><label for="set-job-start">Job start date</label><input class="pf-input" type="date" id="set-job-start" value="' + esc(isISO(s.jobStart) ? s.jobStart : '') + '"></div>' +
      '<p>Hired switches Home to the first 90 days, habits and triggers. The offer track stays as an archive.</p></fieldset>';
  }
});

/* ================================================================ events */
function setTask(id, on) { IP.update((s) => { if (on) s.tasks[id] = today(); else delete s.tasks[id]; }); }
document.addEventListener('change', (e) => {
  const t = e.target;
  if (!(t instanceof HTMLInputElement)) return;
  if (t.matches('[data-task]')) {
    setTask(t.dataset.task, t.checked);
    document.querySelectorAll('input[data-task="' + CSS.escape(t.dataset.task) + '"]').forEach((x) => { x.checked = t.checked; });
    return;
  }
  if (t.matches('[data-gate]')) {
    IP.update((s) => { if (t.checked) s.gates[t.dataset.gate] = true; else delete s.gates[t.dataset.gate]; });
    return;
  }
  if (t.matches('[data-asked]')) {
    const b = IP.store.booked[Number(t.dataset.asked)];
    if (b) { b.asked = t.checked; IP.save(); }
    return;
  }
  if (t.matches('[data-setup-loop]')) { if (t.form) updateSetupCount(t.form); return; }
  if (t.matches('[data-set-loop]')) {
    const ids = [...document.querySelectorAll('input[data-set-loop]')].filter((x) => x.checked).map((x) => x.dataset.setLoop);
    if (!ids.length) { t.checked = true; IP.toast('Keep at least one company in My loops'); return; }
    IP.update((s) => { s.loops = ids; });
    IP.emit('loops', ids);
    IP.rerender();
    return;
  }
  if (t.id === 'set-plan-start') { IP.update((s) => { s.planStart = isISO(t.value) ? t.value : null; }); IP.rerender(); return; }
  if (t.name === 'set-status') { IP.update((s) => { s.status = t.value === 'hired' ? 'hired' : 'preparing'; }); IP.rerender(); return; }
  if (t.id === 'set-job-start') { IP.update((s) => { s.jobStart = isISO(t.value) ? t.value : null; }); IP.rerender(); return; }
  if (t.id === 'hired-job-start' && isISO(t.value)) { IP.update((s) => { s.jobStart = t.value; }); IP.route({ force: true }); }
});

const habitPrev = new Map(); // lets a second click undo "Done today" in this session
function toggleHabit(b) {
  const id = b.dataset.habit, h = plan && plan.habits.find((x) => x.id === id);
  if (!h) return;
  IP.update((s) => {
    if (s.habits[id] === today()) { const prev = habitPrev.get(id); if (prev) s.habits[id] = prev; else delete s.habits[id]; } else { habitPrev.set(id, s.habits[id] || null); s.habits[id] = today(); }
  });
  const dy = dayInfo(), hs = habitState(h, dy);
  document.querySelectorAll('button[data-habit="' + CSS.escape(id) + '"]').forEach((x) => { x.setAttribute('aria-pressed', String(hs.doneToday)); x.querySelector('.hb-t').textContent = hs.doneToday ? '\u2713 Done today' : 'Done today'; });
  document.querySelectorAll('[data-habit-meta="' + CSS.escape(id) + '"]').forEach((x) => { x.textContent = habitMeta(h, dy); });
  document.querySelectorAll('[data-habit-due="' + CSS.escape(id) + '"]').forEach((x) => { x.hidden = !hs.due; });
}
document.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof Element)) return;
  let b;
  if ((b = t.closest('[data-plan-settings]'))) { IP.openSettings(); return; }
  if ((b = t.closest('button[data-setup-all], button[data-setup-none]'))) {
    const f = b.closest('form'), on = b.hasAttribute('data-setup-all');
    if (f) { f.querySelectorAll('input[data-setup-loop]').forEach((x) => { x.checked = on; }); updateSetupCount(f); }
    return;
  }
  if ((b = t.closest('button[data-habit]'))) { toggleHabit(b); return; }
  if ((b = t.closest('button[data-booked-del]'))) {
    const i = Number(b.dataset.bookedDel);
    IP.update((s) => { s.booked.splice(i, 1); });
    rerenderSide('loops');
    const f = document.getElementById('bk-company'); if (f) f.focus();
    IP.toast('Loop removed');
    return;
  }
  if ((b = t.closest('button[data-bug-del]'))) {
    const i = Number(b.dataset.bugDel);
    IP.update((s) => { s.bugs.splice(i, 1); });
    rerenderSide('bugs');
    const f = document.getElementById('bug-text'); if (f) f.focus();
    return;
  }
  // A plan link to a section that doesn't exist (yet) opens the page instead (graceful degradation).
  if ((b = t.closest('a[data-plan-sec]')) && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    const pg = b.dataset.planPage, sec = b.dataset.planSec, key = pg + '/' + sec, p = IP.page(pg);
    if (!p || sectionOk.get(key) === true) return;
    e.preventDefault();
    const href = b.getAttribute('href');
    IP.getRendered(p).then((m) => {
      const ok = !!m.el.querySelector('#' + CSS.escape(sec));
      sectionOk.set(key, ok);
      IP.navigate(ok ? href : '#/' + pg);
    }, () => IP.navigate('#/' + pg));
  }
});
document.addEventListener('submit', (e) => {
  const f = e.target;
  if (!(f instanceof HTMLFormElement)) return;
  if (f.id === 'setup-form') {
    e.preventDefault();
    const ids = [...f.querySelectorAll('input[data-setup-loop]')].filter((x) => x.checked).map((x) => x.value);
    if (!ids.length) { IP.toast('Pick at least one company for My loops'); return; }
    const v = f.querySelector('#setup-start').value, start = isISO(v) ? v : today();
    IP.update((s) => { s.loops = ids; s.planStart = start; if (s.status !== 'hired') s.status = 'preparing'; });
    IP.emit('loops', ids);
    IP.route({ force: true });
    IP.toast('Plan started: week 0 begins ' + fmtDate(start));
    return;
  }
  if (f.matches('[data-bug-form]')) {
    e.preventDefault();
    const inp = f.querySelector('#bug-text'), v = inp.value.trim();
    if (!v) { inp.focus(); IP.toast('Type the mistake first'); return; }
    IP.update((s) => { s.bugs.push({ text: v.slice(0, 300), date: today() }); });
    rerenderSide('bugs');
    const n = document.getElementById('bug-text'); if (n) n.focus();
    IP.toast('Added to the bug list');
    return;
  }
  if (f.matches('[data-booked-form]')) {
    e.preventDefault();
    const company = f.querySelector('#bk-company').value, stage = f.querySelector('#bk-stage').value, date = f.querySelector('#bk-date').value;
    if (!isISO(date)) { f.querySelector('#bk-date').focus(); IP.toast('Pick the loop date first'); return; }
    IP.update((s) => { s.booked.push({ company, stage, date, asked: false }); });
    rerenderSide('loops');
    const n = document.getElementById('bk-company'); if (n) n.focus();
    IP.toast('Loop added: ' + companyName(company) + ', ' + fmtDate(date));
  }
});

/* ================================================================ lint checks (FINAL-DESIGN section 7; task, 90-day, habit and
   trigger links and duplicate ids are checked by lint.js itself) */
function linkProblem(link, pages, rendered) {
  const [pg, sec] = String(link || '').replace(/^#\//, '').split('/');
  if (!pg) return 'has no link';
  if (!pages.some((p) => p.id === pg)) return 'links to ' + link + ', but no page "' + pg + '" is in site.json';
  if (!sec) return '';
  const m = rendered.get(pg);
  if (!m) return 'links to ' + link + ', but page "' + pg + '" did not load';
  return m.el.querySelector('#' + CSS.escape(sec)) ? '' : 'links to ' + link + ', but ' + pg + ' has no section {#' + sec + '}';
}
IP.registerLintCheck({
  rule: 3, name: 'Plan gate tracks and track page links resolve',
  run: ({ data, pages, rendered, siteIssue }) => {
    const p = data.plan;
    if (!p) return null;
    const out = [], info = p.trackInfo || {};
    (p.gates || []).forEach((g) => {
      if (!g || g.retired) return;
      if (!info[g.track]) out.push(siteIssue('plan.json gate "' + (g.id || '?') + '" names unknown track "' + g.track + '"'));
      if (g.link) { const why = linkProblem(g.link, pages, rendered); if (why) out.push(siteIssue('plan.json gate "' + g.id + '" ' + why)); }
    });
    Object.entries(info).forEach(([tid, t]) => { const why = linkProblem(t && t.link, pages, rendered); if (why) out.push(siteIssue('plan.json trackInfo "' + tid + '" ' + why)); });
    return out;
  }
});
IP.registerLintCheck({
  rule: 'data', name: 'plan.json entries are well formed (weeks, tracks, goals, windows)',
  run: ({ data, siteIssue }) => {
    const p = data.plan;
    if (!p) return null;
    const out = [], bad = (t) => out.push(siteIssue('plan.json ' + t));
    const weeks = p.weeks, info = p.trackInfo || {};
    if (!Number.isInteger(weeks) || weeks < 1) bad('"weeks" must be a whole number of weeks');
    if (!Array.isArray(p.budget) || p.budget.length !== 2 || !p.budget.every((n) => typeof n === 'number')) bad('"budget" must be [low, high] hours a week');
    Object.keys(p.trackHours || {}).forEach((k) => { if (!info[k]) bad('trackHours "' + k + '" has no trackInfo entry'); });
    Object.entries(info).forEach(([k, t]) => { if (!t || !t.name || !t.link) bad('trackInfo "' + k + '" needs name and link'); });
    const live = (k) => (Array.isArray(p[k]) ? p[k] : []).filter((x) => x && !x.retired);
    const phases = live('phases').slice().sort((a, b) => a.from - b.from);
    let next = 0;
    phases.forEach((ph) => {
      if (!ph.name || !Number.isInteger(ph.from) || !Number.isInteger(ph.to) || ph.from > ph.to) bad('phase "' + (ph.id || '?') + '" needs name and from <= to');
      else { if (ph.from !== next) bad('phases leave a gap or overlap at week ' + next); next = ph.to + 1; }
    });
    if (phases.length && Number.isInteger(weeks) && next !== weeks + 1) bad('phases must cover weeks 0-' + weeks);
    live('tasks').forEach((t) => {
      const w = 'task "' + (t.id || '?') + '"';
      if (!t.title) bad(w + ' has no title');
      if (!Number.isInteger(t.week) || t.week < 0 || t.week > weeks) bad(w + ': week must be 0-' + weeks);
      if (!info[t.track]) bad(w + ': unknown track "' + t.track + '"');
      if (!GOALS.includes(t.goal)) bad(w + ': goal must be interview, job or both');
      if (!(Number(t.hours) > 0)) bad(w + ': hours must be a positive number');
    });
    live('gates').forEach((g) => {
      const w = 'gate "' + (g.id || '?') + '"';
      if (!g.text) bad(w + ' has no text');
      if (!/^https?:\/\//.test(g.src || '')) bad(w + ': src must be a source URL');
      if (!/^[HML]$/.test(g.c || '')) bad(w + ': c must be H, M or L');
      if (g.label && !['ours', 'vendor', 'outdated'].includes(g.label)) bad(w + ': label must be ours, vendor or outdated');
    });
    live('first90').forEach((s) => { if (!s.title || !s.when || !Number.isInteger(s.from) || !Number.isInteger(s.to) || s.from > s.to) bad('first90 "' + (s.id || '?') + '" needs title, when and whole-day from <= to'); });
    live('habits').forEach((h) => { if (!h.title || !(Number(h.every) > 0)) bad('habit "' + (h.id || '?') + '" needs title and every > 0 days'); });
    live('triggers').forEach((t) => { if (!t.when || !t.link) bad('trigger "' + (t.id || '?') + '" needs when and link'); });
    return out;
  }
});
IP.registerLintCheck({
  rule: 3, name: 'plan.json trackHours equal the sum of task hours (one home for hours)',
  run: ({ data, siteIssue }) => {
    const p = data.plan;
    if (!p || !p.trackHours) return null;
    const sums = {};
    (p.tasks || []).forEach((t) => { if (t && !t.retired) sums[t.track] = (sums[t.track] || 0) + (Number(t.hours) || 0); });
    const out = [];
    new Set([...Object.keys(p.trackHours), ...Object.keys(sums)]).forEach((k) => {
      const want = Number(p.trackHours[k]) || 0, got = Math.round((sums[k] || 0) * 10) / 10;
      if (Math.abs(want - got) > 0.05) out.push(siteIssue('trackHours "' + k + '" is ' + want + ' h but its tasks add up to ' + got + ' h'));
    });
    return out;
  }
});

/* ================================================================ styles (layout only; components use app.css) */
const CSS_TEXT = `
.home{container-type:inline-size}
.plan-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--s4);margin-top:var(--s4)}
@container (min-width:720px){.plan-grid{grid-template-columns:minmax(0,1fr) 15.5rem}}
.plan-col{display:flex;flex-direction:column;gap:var(--s4);min-width:0}
.plan .card{min-width:0}
.home .plan .card h2.sec{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px var(--s2);margin:0 0 var(--s2)}
.plan .count{font-size:var(--fs-sm);font-weight:600;color:var(--text-2);letter-spacing:0;text-transform:none}
.plan .card-sub,.from-plan .card-sub{font-size:var(--fs-sm);color:var(--text-2);margin:0 0 var(--s2)}
.plan h3.track-head,.from-plan h3.track-head{display:flex;justify-content:space-between;gap:var(--s2);font-size:var(--fs-xs);font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--text-2);margin:var(--s4) 0 0;padding:0}
.plan h3.track-head>span+span{text-transform:none;letter-spacing:0;font-weight:600;white-space:nowrap}
.plan h3.sub{font-size:var(--fs-sm);margin:var(--s4) 0 var(--s1);display:flex;flex-wrap:wrap;gap:4px var(--s2);align-items:baseline}
.task-row .check{min-height:24px}
.task-row .check>span{min-width:0}
.task-row .ms{display:block;font-size:var(--fs-xs);color:var(--text-3);margin-top:2px}
.task-row .chips{margin-left:auto}
.task-row .open{display:inline-flex;align-items:center;gap:3px;min-height:24px;font-size:var(--fs-sm);font-weight:600;white-space:nowrap}
.plan-banners:empty{display:none}
.plan .banner .plan-field.inline{display:inline-flex;margin:var(--s2) 0 0}
details.carry .carry-body{padding-bottom:var(--s2)}
details.carry .task-row:first-child{border-top-color:var(--warn-line)}
.plan details.later .later-body{padding:0 var(--s3) var(--s2)}
.plan-side .card{padding:var(--s3) var(--s4)}
.plan-side h2.sec{font-size:var(--fs-base)}
.gate-list,.booked-list,.bug-list,.trigger-list,.books-list,.archive-list{list-style:none;padding:0!important;margin:0}
.gate-list>li,.booked-list>li,.bug-list>li,.trigger-list>li,.books-list>li{padding:var(--s2) 0;border-top:1px solid var(--border);margin:0!important;font-size:var(--fs-sm)}
.gate-list .check{font-size:var(--fs-sm)}
.gate-src{display:block;font-size:var(--fs-xs);color:var(--text-3);padding-left:calc(1.1rem + var(--s2))}
.booked-list>li{display:flex;flex-direction:column;gap:2px}
.booked-list>li.is-past .bk-main{color:var(--text-3)}
.booked-list .link-btn,.bug-list .link-btn{align-self:flex-start;min-height:24px;font-size:var(--fs-sm)}
.bug-list>li{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px var(--s2)}
.bug-list>li>span{flex:1 1 10rem;min-width:0}
.trigger-list>li>span{display:block;color:var(--text-2)}
.trigger-list a{font-weight:600}
.side-foot-link{margin:var(--s2) 0 0}
.chip-checks{display:flex;flex-wrap:wrap;gap:6px;margin:var(--s2) 0 0}
.chip-check{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px 0 10px;border:1px solid var(--border-strong);border-radius:999px;background:var(--bg);color:var(--text-2);font-size:var(--fs-sm);font-weight:600;cursor:pointer}
.chip-check input{width:1rem;height:1rem;margin:0;accent-color:var(--int);cursor:pointer}
.chip-check:has(input:checked){background:var(--int-tint);border-color:var(--int-line);color:var(--int-ink)}
.pf-fs{border:0;margin:0 0 var(--s3);padding:0;min-width:0}
.pf-fs legend{font-size:var(--fs-sm);font-weight:600;padding:0}
.plan-field{display:flex;flex-wrap:wrap;align-items:center;gap:6px var(--s3);margin:var(--s3) 0}
.plan-field label,.plan-field .pf-label{font-size:var(--fs-sm);font-weight:600;color:var(--text)}
.pf-input{min-height:40px;padding:0 10px;border:1px solid var(--border-strong);border-radius:var(--r);background:var(--bg);color:var(--text);max-width:100%;min-width:0;font-size:16px}
select.pf-input{padding-right:6px}
.pf-form{display:flex;flex-wrap:wrap;gap:var(--s2);align-items:flex-end;margin-top:var(--s3)}
.pf-row{display:flex;flex-direction:column;gap:2px;flex:1 1 8rem;min-width:0}
.pf-row.pf-wide{flex-basis:100%}
.pf-row label{font-size:var(--fs-xs);font-weight:600;color:var(--text-2)}
.pf-row .pf-input{width:100%}
.btn-primary{background:var(--link);border-color:var(--link);color:var(--bg)}
.btn-primary:hover{background:var(--link);filter:brightness(1.1)}
.setup-card .btn-primary{min-height:44px;padding:0 var(--s5)}
details.setup-card{padding:0 var(--s4)}
details.setup-card[open]{padding-bottom:var(--s4)}
details.setup-card>summary{display:flex;align-items:center;gap:var(--s2);min-height:44px;margin:0 calc(-1 * var(--s4));padding:var(--s2) var(--s4);cursor:pointer;list-style:none;font-size:var(--fs-h3);font-weight:700;color:var(--text);border-radius:var(--r-lg)}
details.setup-card>summary::-webkit-details-marker{display:none}
details.setup-card>summary::after{content:"";flex:none;width:7px;height:7px;margin:0 3px 0 auto;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;color:var(--text-2);transform:rotate(-45deg)}
details.setup-card[open]>summary::after{transform:rotate(45deg)}
details.setup-card[open]>summary{margin-bottom:var(--s2)}
.setup-tools{display:flex;flex-wrap:wrap;align-items:center;gap:6px var(--s2);margin:var(--s2) 0 0}
.setup-tools #setup-count{font-size:var(--fs-sm)}
@media (max-width:699.98px){.setup-tools .btn{min-height:44px;padding:0 var(--s4)}}
@container (min-width:560px){.job-lane .sit-groups .situations{grid-template-columns:1fr 1fr}}
.job-lane .sit-h{font-size:var(--fs-xs)}
.habit .habit-main{flex:1 1 14rem;min-width:0;display:flex;flex-direction:column}
.habit-meta{font-size:var(--fs-xs);color:var(--text-3)}
.chip-due,.chip-now{color:var(--warn-ink);background:var(--warn-tint);border-color:var(--warn-line)}
.chip-now{color:var(--int-ink);background:var(--int-tint);border-color:var(--int-line)}
.books-list .book-ref{white-space:nowrap}
.archive-list{font-size:var(--fs-sm);padding:var(--s2) 0!important}
.from-plan{margin:0 0 var(--s5);padding:var(--s3) var(--s4)}
.article .from-plan h2.fp-h{font-size:var(--fs-xs);font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--text-2);margin:0 0 var(--s1);padding:0;border:0}
.from-plan .fp-foot{font-size:var(--fs-sm);margin:var(--s2) 0 0}
.plan-widget{margin:var(--s3) 0 var(--s4)}
.plan-widget .widget-foot{font-size:var(--fs-sm);color:var(--text-2);margin:var(--s2) 0}
.plan-widget td.num{white-space:nowrap}
.plan-widget .gate-list{margin:var(--s2) 0}
.cal{list-style:none;padding:0!important;margin:var(--s3) 0}
.cal>.cal-phase{border:1px solid var(--border);border-radius:var(--r-lg);padding:var(--s3);margin:0 0 var(--s3)!important}
.cal>.cal-phase.is-current{border-color:var(--int);box-shadow:inset 3px 0 0 var(--int)}
.cal-ph{margin:0 0 var(--s2)!important;font-size:var(--fs-sm);display:flex;flex-wrap:wrap;gap:4px var(--s2);align-items:center}
.cal-weeks{list-style:none;padding:0!important;margin:0!important;display:grid;grid-template-columns:repeat(auto-fill,minmax(8.5rem,1fr));gap:6px}
.cal-wk{border:1px solid var(--border);border-radius:var(--r);padding:6px 8px;margin:0!important;font-size:var(--fs-xs);background:var(--bg);min-width:0}
.cal-wk p{margin:0!important}
.cal-wk.is-now{border-color:var(--int);background:var(--int-tint)}
.cal-wk .wk-h{font-size:var(--fs-sm);display:flex;flex-wrap:wrap;gap:2px 6px;align-items:center}
.cal-wk .wk-t{color:var(--text-3)}
@media print{.pf-form,.plan-banners,[data-plan-settings]{display:none!important}}
`;
if (!document.getElementById('plan-css')) {
  const st = document.createElement('style');
  st.id = 'plan-css';
  st.textContent = CSS_TEXT;
  document.head.appendChild(st);
}

/* ================================================================ hooks for the company features (M3) */
IP.plan = {
  get data() { return plan; },
  get error() { return planError; },
  get companiesData() { return companyData; },
  /** Hand in companies.json data loaded some other way (it is normally read from site.json data.companies). */
  setCompaniesData(list) { companyData = companiesFrom(list); IP.rerender(); },
  companies: companyList,
  myLoops,
  trackStatuses: () => (plan ? trackStatuses() : new Map()),
  /** hooks.companyTrack(company, trackId) -> { status: 'on'|'dep'|'off', known, why }. Replace to change track selection.
      hooks.bookedDetail(booking, company) -> html shown under a booked loop on Home (set by companies.js). */
  hooks,
  /** Home B right column: { id, order, render(snapshot, IP) -> html }. Built in: gates (10), loops (20), bugs (30). */
  registerSideCard,
  /** Does a readiness gate apply to My loops? (The AI gate needs a loop that is known to test AI.) */
  gateApplies: (g) => (plan ? gateApplies(g, trackStatuses()) : true),
  mode, weekInfo: () => (plan ? weekInfo() : null), dayInfo, nextLoop, booked, target,
  refresh
};
IP.emit('plan', IP.plan);
