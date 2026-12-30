/* lint.js (lazy): the curation check at #/lint (FINAL-DESIGN section 7).
   Runs the mechanical parts of CURATION-RULES.md over every page in site.json (dev pages only with ?dev=1),
   plus data-integrity checks. Results are also exposed as JSON on window.__lint for headless runs. */

import { esc, textOf, rawTextOf, parseJSON } from './content.js';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MON_RE = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(20\d\d)\b/g;
const ISO_RE = /\b(20\d\d)-(\d\d)(?:-(\d\d))?\b/g;
const VAGUE = /\b(recently|this year|last year|next year|this month|last month|nowadays|these days|lately)\b/gi;
const FILLER = /\b(stay confident|stay positive|practi[cs]e a lot|good luck|best of luck|in this section|on this page we|in conclusion|to sum up|in summary|it is important to note|it's important to note|needless to say|at the end of the day|you've got this|believe in yourself|don't worry|let's dive in|without further ado|as mentioned above)\b/gi;
const NAMING = /\bSDE\d?\b|\b(?:L|E|IC)\d{1,2}\b/i;
const SHELVES = ['interview', 'job', 'reference'];
const GOALS = ['interview', 'job', 'both'];
const RESERVED = ['search', 'lint'];

const parseISO = (s) => { const a = String(s).split('-').map(Number); return new Date(a[0], (a[1] || 1) - 1, a[2] || 1); };
const secOf = (node) => { const s = node && node.closest && node.closest('section[data-sec]'); return s ? s.dataset.sec : ''; };
const clip = (s, n = 100) => (s.length > n ? s.slice(0, n - 1) + '\u2026' : s);
const normUrl = (u) => String(u || '').trim().replace(/#.*$/, '').replace(/\/+$/, '');
const words = (s) => s.split(/\s+/).filter(Boolean).length;

function sentenceCount(t) {
  return t.replace(/\b(e\.g|i\.e|vs|ch|etc|approx|no|ed|pp|vol|mr|ms|dr|st|inc|ltd|jr|sr|cf|fig)\./gi, '$1')
    .split(/[.!?]+["\u201d')\]]*(?=\s+["\u201c(]?[A-Z0-9])/).filter((x) => x.trim()).length;
}

function oldDate(t, checked) {
  if (!checked) return null;
  const ref = parseISO(checked), limit = new Date(ref);
  limit.setMonth(limit.getMonth() - 18);
  let m;
  MON_RE.lastIndex = 0;
  while ((m = MON_RE.exec(t))) { const d = new Date(+m[2], MONTHS.indexOf(m[1].toLowerCase().slice(0, 3)), 28); if (d < limit) return m[0]; }
  ISO_RE.lastIndex = 0;
  while ((m = ISO_RE.exec(t))) { const d = new Date(+m[1], +m[2] - 1, +(m[3] || 28)); if (d < limit) return m[0]; }
  const y = /\b(20[0-2]\d)\b/.exec(t.replace(MON_RE, '').replace(ISO_RE, ''));
  if (y && +y[1] <= ref.getFullYear() - 2) return y[1];
  return null;
}

/** Sibling badges after a link: returns { conf, doc, outdated } flags. */
function badgesAfter(a) {
  const out = { conf: null, doc: false, outdated: false };
  for (let n = a.nextSibling; n; n = n.nextSibling) {
    if (n.nodeType === 3) { if (!n.textContent.trim()) continue; break; }
    if (n.nodeType !== 1 || !n.matches('.conf,.lbl')) break;
    if (n.matches('.conf')) out.conf = n.dataset.badge;
    else if (n.dataset.badge === 'doc') out.doc = true;
    else if (n.dataset.badge === 'outdated') out.outdated = true;
  }
  return out;
}
/** Inside a "Considered and left out" block: a record of what was dropped (rule 10), not a current claim. */
function inLeftOut(node) {
  const d = node.closest && node.closest('details');
  const s = d && d.querySelector(':scope > summary');
  return !!(s && /considered and left out/i.test(s.textContent));
}

function tablesWithHeader(el, re) {
  return [...el.querySelectorAll('table')].map((t) => {
    const ths = [...t.querySelectorAll('thead th')];
    const ci = ths.findIndex((th) => re.test(th.textContent.trim()));
    return ci < 0 ? null : { t, ci, rows: [...(t.tBodies[0] ? t.tBodies[0].rows : [])] };
  }).filter(Boolean);
}

function templateHeadings(texts) {
  const exact = new Set(), prefixes = [];
  texts.forEach((md) => {
    (md || '').split('\n').forEach((line) => {
      const m = /^##\s+(.+?)\s*(\{#[^}]*\})?\s*$/.exec(line);
      if (!m) return;
      const title = m[1].toLowerCase().trim();
      if (title.includes('[')) prefixes.push(title.split('[')[0].trim()); else exact.add(title);
    });
  });
  return (t) => { const x = t.toLowerCase().trim(); return exact.has(x) || prefixes.some((p) => p && x.startsWith(p)); };
}

export async function run(IP) {
  const site = IP.site;
  const pages = IP.pages;
  const byId = new Map(pages.map((p) => [p.id, p]));
  const rendered = new Map();
  const loadErrors = [];
  await Promise.all(pages.map(async (p) => {
    try { rendered.set(p.id, await IP.getRendered(p)); } catch (e) { loadErrors.push({ p, e }); }
  }));
  const templates = await Promise.all(IP.templates.map((f) => IP.fetchText(f).catch(() => '')));
  const isTemplateHeading = templateHeadings(templates);
  const data = {}, dataErrors = [];
  for (const name of ['plan', 'companies']) {
    try { data[name] = await IP.loadData(name); } catch (e) { data[name] = null; dataErrors.push({ name, e }); }
  }
  const companyNames = IP.companies().map((c) => c.name).concat(Array.isArray(data.companies) ? data.companies.map((c) => c && c.name).filter(Boolean) : []);
  const companyRe = companyNames.length ? new RegExp('^\\s*(' + companyNames.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'i') : null;
  const booksPage = byId.get('books') || null;
  const each = (fn) => pages.forEach((p) => { const m = rendered.get(p.id); if (m) fn(p, m.el, m); });
  const at = (p, node, text, detail) => ({ page: p ? p.id : null, title: p ? p.title : 'site.json', href: p ? '#/' + p.id + (secOf(node) ? '/' + secOf(node) : '') : null, text, detail: detail || '' });
  const siteIssue = (text, detail) => ({ page: null, title: 'site.json', href: null, text, detail: detail || '' });

  const checks = [];
  const add = (rule, name, fn) => {
    let issues;
    try { issues = fn(); } catch (e) { console.error('Lint check failed:', name, e); issues = [siteIssue('The check itself failed: ' + e.message)]; }
    checks.push({ rule, name, status: issues === null ? 'n/a' : issues.length ? 'fail' : 'pass', count: issues ? issues.length : 0, issues: issues || [] });
  };

  /* ---------- Rule 1: one best resource per need */
  add(1, 'Resources: no two rows with the same Need on a page', () => {
    const out = [];
    each((p, el) => tablesWithHeader(el, /^need$/i).forEach(({ ci, rows }) => {
      const seen = new Map();
      rows.forEach((r) => { const v = r.cells[ci] ? textOf(r.cells[ci]).toLowerCase() : ''; if (!v) return; if (seen.has(v)) out.push(at(p, r, 'Need "' + v + '" appears twice')); seen.set(v, 1); });
    }));
    return out;
  });

  /* ---------- Rule 3: one home per topic */
  add(3, 'No duplicate H2 titles across pages (template headings allowed)', () => {
    const seen = new Map(), out = [];
    each((p, el) => el.querySelectorAll('section[data-sec] > h2').forEach((h) => {
      const t = (h.dataset.label || textOf(h)).trim();
      if (isTemplateHeading(t)) return;
      const k = t.toLowerCase();
      if (seen.has(k) && seen.get(k) !== p.id) out.push(at(p, h, '"' + t + '" is also an H2 on ' + seen.get(k)));
      else seen.set(k, p.id);
    }));
    return out;
  });
  add(3, 'Book titles appear only on Books (elsewhere as "Books Bn")', () => {
    if (!booksPage || !rendered.get('books')) return null;
    const titles = [];
    tablesWithHeader(rendered.get('books').el, /^id$/i).forEach(({ rows }) => rows.forEach((r) => {
      if (!r.id || !r.cells[1]) return;
      const em = r.cells[1].querySelector('em, strong');
      const title = (em ? textOf(em) : textOf(r.cells[1]).split(/\s*[,(:\u2014]|\s+by\s+/)[0]).trim();
      if (title.split(/\s+/).length >= 2) titles.push({ id: r.id.toUpperCase(), title });
    }));
    const out = [];
    each((p, el) => {
      if (p.id === 'books') return;
      el.querySelectorAll('p, li, td').forEach((n) => {
        if (n.querySelector('p, li, td')) return;
        const t = textOf(n);
        titles.forEach((b) => { if (t.toLowerCase().includes(b.title.toLowerCase()) && !/Books B\d/.test(t)) out.push(at(p, n, '"' + b.title + '" without "Books ' + b.id + '"')); });
      });
    });
    return out;
  });
  add(3, 'Each {doc} link lives on one page only', () => {
    const where = new Map();
    each((p, el) => el.querySelectorAll('a.ext').forEach((a) => {
      if (!badgesAfter(a).doc) return;
      const u = normUrl(a.getAttribute('href'));
      if (!where.has(u)) where.set(u, new Set());
      where.get(u).add(p.id);
    }));
    const out = [];
    where.forEach((set, u) => { if (set.size > 1) out.push(siteIssue(u + ' is marked {doc} on ' + set.size + ' pages', [...set].join(', '))); });
    return out;
  });
  add(3, 'Every docLinks URL appears on the site', () => {
    const all = new Set();
    each((p, el) => el.querySelectorAll('a.ext').forEach((a) => all.add(normUrl(a.getAttribute('href')))));
    return (site.docLinks || []).filter((u) => !all.has(normUrl(u))).map((u) => siteIssue('docLinks URL not linked from any page: ' + u));
  });
  const resolves = (pageId, section) => {
    if (!byId.has(pageId)) return false;
    if (!section) return true;
    const m = rendered.get(pageId);
    return !!(m && m.el.querySelector('#' + CSS.escape(section)));
  };
  add(3, 'Internal links, situations and change entries resolve', () => {
    const out = [];
    each((p, el) => el.querySelectorAll('a[href^="#/"]').forEach((a) => {
      const href = a.getAttribute('href');
      const parts = href.slice(2).split('/');
      if (!parts[0] || parts[0] === 'search' || parts[0] === 'lint') return;
      if (!resolves(decodeURIComponent(parts[0]), parts[1] ? decodeURIComponent(parts[1]) : '')) out.push(at(p, a, 'Broken link ' + href, '"' + textOf(a) + '"'));
    }));
    (site.situations || []).forEach((s) => {
      const parts = String(s.href || '').replace(/^#\//, '').split('/');
      const target = IP.allPages.find((x) => x.id === parts[0]);
      if (target && target.dev && !IP.isDev) return; // hidden with its dev page
      if (!s.href || !String(s.href).startsWith('#/') || !resolves(parts[0], parts[1] || '')) out.push(siteIssue('Situation "' + (s.t || '?') + '" points to ' + (s.href || 'nothing')));
    });
    (site.changes || []).forEach((c) => { if (c.page && !IP.allPages.some((x) => x.id === c.page)) out.push(siteIssue('Change entry ' + (c.date || '') + ' names unknown page "' + c.page + '"')); });
    return out;
  });
  add(3, 'Plan task, 90-day, habit and trigger links resolve', () => {
    if (!data.plan) return null;
    const out = [];
    ['tasks', 'first90', 'habits', 'triggers'].forEach((k) => (data.plan[k] || []).forEach((t) => {
      if (!t || t.retired || !t.link) return;
      const [pg, sec] = String(t.link).replace(/^#\//, '').split('/');
      if (!resolves(pg, sec || '')) out.push(siteIssue('plan.json ' + k + ' "' + (t.id || '?') + '" links to ' + t.link));
    }));
    return out;
  });
  add(3, 'Company round "teach" links resolve', () => {
    if (!Array.isArray(data.companies)) return null;
    const out = [];
    data.companies.forEach((c) => (c && c.rounds || []).forEach((r) => {
      if (!r || !r.teach) return;
      const [pg, sec] = String(r.teach).replace(/^#\//, '').split('/');
      if (!resolves(pg, sec || '')) out.push(siteIssue('companies.json ' + (c.id || '?') + ' round "' + (r.name || '?') + '" teaches ' + r.teach));
    }));
    return out;
  });

  /* ---------- Rule 4: capped lists */
  add(4, 'TL;DR: at most 6 bullets', () => {
    const out = [];
    each((p, el) => el.querySelectorAll('[data-tldr]').forEach((t) => { const n = t.querySelectorAll(':scope > ul > li, :scope > ol > li').length; if (n > 6) out.push(at(p, t, n + ' bullets')); }));
    return out;
  });
  add(4, 'Company tips: at most 5', () => {
    const cos = pages.filter((p) => p.company && rendered.get(p.id));
    if (!cos.length) return null;
    const out = [];
    cos.forEach((p) => rendered.get(p.id).el.querySelectorAll('section[data-sec]').forEach((s) => {
      const h = s.querySelector(':scope > h2');
      if (!(s.dataset.sec === 'tips' || /^top( \d+)? tips/i.test(h ? h.dataset.label || '' : ''))) return;
      const n = s.querySelectorAll(':scope > ol > li, :scope > ul > li').length;
      if (n > 5) out.push(at(p, h, n + ' tips'));
    }));
    return out;
  });
  add(4, '"Experts disagree": at most 3 rows', () => {
    const out = [];
    each((p, el) => el.querySelectorAll('section[data-sec]').forEach((s) => {
      const h = s.querySelector(':scope > h2');
      if (!h || !/experts disagree/i.test(h.dataset.label || '')) return;
      s.querySelectorAll(':scope > .table-wrap > table').forEach((t) => { const k = t.tBodies[0] ? t.tBodies[0].rows.length : 0; if (k > 3) out.push(at(p, h, k + ' rows')); });
    }));
    return out;
  });
  add(4, 'Added resources: at most 8 per page (plus {doc} links)', () => {
    const out = [];
    each((p, el) => {
      let n = 0, first = null;
      tablesWithHeader(el, /^need$/i).forEach(({ rows }) => rows.forEach((r) => { if (!r.querySelector('[data-badge="doc"]')) { n++; first = first || r; } }));
      if (n > 8) out.push(at(p, first, n + ' added resources'));
    });
    return out;
  });
  add(4, 'Books: at most 10', () => {
    if (!booksPage || !rendered.get('books')) return null;
    const n = rendered.get('books').el.querySelectorAll('tr[id^="b"]').length;
    return n > 10 ? [at(booksPage, null, n + ' books')] : [];
  });

  /* ---------- Rule 5: structure over prose */
  add(5, 'Paragraphs: at most 3 sentences and 60 words', () => {
    const out = [];
    each((p, el) => el.querySelectorAll('p').forEach((par) => {
      if (par.matches('.goal-head, .callout-title') || par.closest('.script')) return; // scripts are words to say, not prose
      const t = textOf(par), w = words(t), s = sentenceCount(t);
      if (w > 60 || s > 3) out.push(at(p, par, clip(t), w + ' words, ' + s + ' sentences'));
    }));
    return out;
  });

  /* ---------- Rule 6: source, confidence, date */
  add(6, 'Every source link has a confidence badge ({H}/{M}/{L}, or {doc})', () => {
    const out = [];
    each((p, el) => el.querySelectorAll('a.ext').forEach((a) => {
      const b = badgesAfter(a);
      if (!b.conf && !b.doc) out.push(at(p, a, 'No badge after "' + clip(textOf(a), 60) + '"', a.getAttribute('href')));
    }));
    return out;
  });
  add(6, 'No relative dates ("recently", "this year", "nowadays"...)', () => {
    const out = [];
    each((p, el) => {
      const c = el.cloneNode(true);
      c.querySelectorAll('code, pre, .script-body').forEach((x) => x.remove());
      [...c.querySelectorAll('p, li, td, th, h2, h3, h4, summary, dd')].filter((n) => !n.querySelector('p, li, td')).forEach((n) => {
        const t = textOf(n);
        let m;
        VAGUE.lastIndex = 0;
        while ((m = VAGUE.exec(t))) out.push(at(p, n, '"' + m[0] + '"', clip('\u2026' + t.slice(Math.max(0, m.index - 40), m.index + 50) + '\u2026', 110)));
      });
    });
    return out;
  });
  add(6, 'Every page has a checked date', () => IP.allPages.filter((p) => !/^\d{4}-\d{2}-\d{2}$/.test(String(p.checked || ''))).map((p) => siteIssue('Page "' + p.id + '" has no valid "checked" date')));
  add(6, 'Company facts carry source, confidence and date {t, s, c, d}', () => {
    if (!Array.isArray(data.companies)) return null;
    const out = [];
    data.companies.forEach((c) => {
      if (!c || typeof c !== 'object') return;
      Object.entries(c).forEach(([k, v]) => {
        if (!v || typeof v !== 'object' || Array.isArray(v) || !('t' in v)) return;
        const miss = ['s', 'c', 'd'].filter((f) => !v[f]);
        if (v.c && !/^[HML]$/.test(v.c)) miss.push('c must be H, M or L');
        if (v.d && !/^20\d\d(-\d\d){0,2}$/.test(String(v.d))) miss.push('d must be YYYY, YYYY-MM or YYYY-MM-DD');
        if (miss.length) out.push(siteIssue('companies.json ' + (c.id || '?') + '.' + k + ': missing or invalid ' + miss.join(', ')));
      });
    });
    return out;
  });
  // A source's date is written in its link text ("[Source, Mon YYYY](url) {H}"), so each source link on a
  // company page (or in a company row elsewhere) dated more than 18 months before the page's checked date
  // needs {outdated} right after its badge. Years in prose ("replaced in 2024") are events, not sources, and
  // "Considered and left out" records what was dropped. companies.json facts are flagged automatically.
  add(6, 'Company-process sources older than 18 months carry {outdated}', () => {
    const out = [];
    each((p, el) => el.querySelectorAll('a.ext').forEach((a) => {
      const row = a.closest('tr');
      const isCompanyRow = !!(row && companyRe && row.cells[0] && companyRe.test(row.cells[0].textContent));
      if (!p.company && !isCompanyRow) return;
      if (inLeftOut(a) || badgesAfter(a).outdated) return;
      const old = oldDate(textOf(a), p.checked);
      if (old) out.push(at(p, a, 'Add {outdated} after "' + clip(textOf(a), 70) + '"', 'source dated ' + old));
    }));
    return out;
  });

  /* ---------- Rule 7: copyright */
  add(7, 'Quotes: under 15 words', () => {
    const out = [];
    each((p, el) => {
      const c = el.cloneNode(true);
      c.querySelectorAll('code, pre, .script').forEach((x) => x.remove());
      [...c.querySelectorAll('p, li, td, dd')].filter((n) => !n.querySelector('p, li, td')).forEach((n) => {
        const t = textOf(n);
        const re = /"([^"]{3,}?)"|\u201c([^\u201d]{3,}?)\u201d/g;
        let m;
        while ((m = re.exec(t))) { const q = m[1] || m[2]; if (words(q) >= 15) out.push(at(p, null, clip('\u201c' + q + '\u201d'), words(q) + ' words')); }
      });
      c.querySelectorAll('blockquote').forEach((b) => { const t = textOf(b); if (words(t) >= 15) out.push(at(p, null, clip(t), 'block quote, ' + words(t) + ' words')); });
    });
    return out;
  });

  /* ---------- Rule 8: no filler */
  add(8, 'No filler phrases', () => {
    const out = [];
    each((p, el) => { const t = rawTextOf(el); let m; FILLER.lastIndex = 0; while ((m = FILLER.exec(t))) out.push(at(p, null, '"' + m[0] + '"')); });
    return out;
  });

  /* ---------- Rule 9: edit, don't append */
  add(9, 'Every change entry says what it replaces', () => (site.changes || []).filter((c) => !c || !String(c.replaces || '').trim()).map((c) => siteIssue('Change ' + ((c && c.date) || '?') + ' on "' + ((c && c.page) || '?') + '" has no "replaces"', clip((c && c.text) || ''))));

  /* ---------- Rule 11: naming */
  add(11, 'No "SDE" or level (L5, E5, IC4...) in page titles or H1s', () => {
    const out = IP.allPages.filter((p) => NAMING.test(p.title || '')).map((p) => siteIssue('Title "' + p.title + '"'));
    each((p, el, m) => m.h1s.forEach((h) => { if (NAMING.test(h)) out.push(at(p, null, 'H1 "' + h + '"')); }));
    return out;
  });

  /* ---------- Data integrity */
  add('data', 'JSON files parse (site.json, plan.json, companies.json)', () => {
    const out = [];
    const r = parseJSON(IP.siteRaw);
    if (r.error) out.push(siteIssue('site.json: ' + r.error.message, 'line ' + r.error.line + ', column ' + r.error.col));
    dataErrors.forEach(({ name, e }) => out.push(siteIssue((site.data[name] || name) + ': ' + e.message, e.json ? 'line ' + e.json.line + ', column ' + e.json.col : '')));
    return out;
  });
  add('data', 'site.json entries are complete and unique', () => {
    const out = [], ids = new Set(), files = new Set();
    IP.allPages.forEach((p, i) => {
      const where = 'pages[' + i + ']' + (p && p.id ? ' "' + p.id + '"' : '');
      if (!p || typeof p !== 'object') { out.push(siteIssue(where + ' is not an object')); return; }
      if (!/^[a-z0-9][a-z0-9-]*$/.test(p.id || '')) out.push(siteIssue(where + ': id must be lowercase letters, digits and hyphens'));
      if (RESERVED.includes(p.id)) out.push(siteIssue(where + ': id "' + p.id + '" is a reserved route'));
      if (ids.has(p.id)) out.push(siteIssue(where + ': duplicate id')); ids.add(p.id);
      if (!p.title) out.push(siteIssue(where + ': missing title'));
      if (!SHELVES.includes(p.shelf)) out.push(siteIssue(where + ': shelf must be ' + SHELVES.join(', ')));
      if (!GOALS.includes(p.goal)) out.push(siteIssue(where + ': goal must be ' + GOALS.join(', ')));
      if (!/\.md$/.test(p.file || '')) out.push(siteIssue(where + ': file must be a .md path'));
      if (files.has(p.file)) out.push(siteIssue(where + ': file used twice')); files.add(p.file);
    });
    (site.pages || []).forEach((p, i) => { if (!p || !p.id || !p.file) out.push(siteIssue('pages[' + i + '] needs at least id and file')); });
    (site.situations || []).forEach((s, i) => { if (!s || !s.t || !s.href || !GOALS.includes(s.goal)) out.push(siteIssue('situations[' + i + '] needs t, href and goal')); });
    (site.changes || []).forEach((c, i) => { if (!c || !/^\d{4}-\d{2}-\d{2}$/.test(c.date || '') || !c.page || !c.text) out.push(siteIssue('changes[' + i + '] needs date (YYYY-MM-DD), page and text')); });
    (site.docLinks || []).forEach((u, i) => { if (typeof u !== 'string' || !/^https?:\/\//.test(u)) out.push(siteIssue('docLinks[' + i + '] must be a URL string')); });
    if (!site.version) out.push(siteIssue('Missing "version"'));
    if (!/^[\w.-]+\/[\w.-]+$/.test(site.repo || '')) out.push(siteIssue('"repo" must be owner/name'));
    return out;
  });
  add('data', 'Every site.json file loads', () => loadErrors.map(({ p, e }) => siteIssue('"' + p.id + '": ' + e.message, p.file)));
  add('data', 'No duplicate ids (sections, checklists, tasks, gates)', () => {
    const out = [];
    each((p, el, m) => {
      m.dupIds.forEach((id) => out.push(at(p, null, 'Section id {#' + id + '} is used twice')));
      m.dupChecks.forEach((k) => out.push(at(p, null, 'Checklist key "' + k + '" is used twice', 'add {id:...} to one of them')));
    });
    if (data.plan) {
      const seen = new Set();
      ['tasks', 'gates', 'first90', 'habits', 'triggers', 'phases'].forEach((k) => (data.plan[k] || []).forEach((t) => {
        if (!t || !t.id) { out.push(siteIssue('plan.json ' + k + ' entry without an id')); return; }
        if (seen.has(t.id)) out.push(siteIssue('plan.json id "' + t.id + '" is used twice')); seen.add(t.id);
      }));
    }
    if (Array.isArray(data.companies)) {
      const seen = new Set();
      data.companies.forEach((c) => { if (!c || !c.id) out.push(siteIssue('companies.json entry without an id')); else { if (seen.has(c.id)) out.push(siteIssue('companies.json id "' + c.id + '" is used twice')); seen.add(c.id); } });
    }
    return out;
  });
  add('data', 'Every H2 has a stable {#id}', () => {
    const out = [];
    each((p, el) => el.querySelectorAll('section[data-sec] > h2:not([data-explicit-id])').forEach((h) => out.push(at(p, h, '"' + (h.dataset.label || textOf(h)) + '" has no {#id}', 'auto id: ' + h.id))));
    return out;
  });
  add('data', 'Two-goal strip comes first: [!INTERVIEW] then [!JOB]', () => {
    const out = [];
    each((p, el) => {
      const lead = el.querySelector(':scope > section.lead');
      const first = lead && lead.firstElementChild;
      const cols = first && first.matches('.goals') ? [...first.querySelectorAll(':scope > [data-strip]')].map((c) => c.dataset.strip) : [];
      if (cols.join(',') !== 'interview,job') out.push(at(p, null, cols.length ? 'Strip order is ' + cols.join(' then ') : 'The page does not start with the two-goal strip'));
    });
    return out;
  });
  add('data', 'No Markdown H1 (the title comes from site.json)', () => {
    const out = [];
    each((p, el, m) => m.h1s.forEach((h) => out.push(at(p, null, '# ' + h))));
    return out;
  });
  add('data', 'No unknown HTML tags (write &lt; for a literal <)', () => {
    const out = [];
    each((p, el) => el.querySelectorAll('*').forEach((n) => { if (n instanceof HTMLUnknownElement) out.push(at(p, n, '<' + n.tagName.toLowerCase() + '> is not HTML', 'escape it as &lt;' + n.tagName.toLowerCase() + '&gt;')); }));
    return out;
  });

  /* ---------- Checks registered by modules (plan.js, companies) */
  for (const def of IP.lintChecks) {
    add(def.rule, def.name, () => def.run({ IP, pages, rendered, data, site, at, siteIssue }));
  }

  const total = checks.reduce((n, c) => n + c.count, 0);
  return {
    ok: total === 0,
    total,
    generated: new Date().toISOString(),
    version: site.version || '',
    dev: IP.isDev,
    pages: pages.map((p) => p.id),
    checks
  };
}

export function renderView(results, root) {
  const fails = results.checks.filter((c) => c.status === 'fail');
  let h = '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a> <span aria-hidden="true">\u203a</span> <span aria-current="page">Curation check</span></nav>' +
    '<h1 tabindex="-1">Curation check</h1>' +
    '<p class="page-meta">The mechanical parts of CURATION-RULES.md and the data-integrity checks, run in your browser over ' + results.pages.length + ' page' + (results.pages.length === 1 ? '' : 's') + (results.dev ? ' (dev mode: dev pages included)' : '') + '. Rules 2 and 10 still need an editor.</p>' +
    '<p id="lint-summary" role="status"><strong class="' + (results.ok ? 'lint-ok' : 'lint-bad') + '">' + (results.ok ? '\u2713 All checks pass.' : results.total + ' issue' + (results.total === 1 ? '' : 's') + ' to fix.') + '</strong> Run this before every commit that touches <code>content/</code>.</p>' +
    '<div class="table-wrap" role="region" aria-label="Table: curation check results" tabindex="0"><table><thead><tr><th scope="col">Rule</th><th scope="col">Check</th><th scope="col">Result</th></tr></thead><tbody>' +
    results.checks.map((c) => '<tr><td>' + esc(c.rule === 'data' ? 'Data' : c.rule) + '</td><td>' + esc(c.name) + '</td><td>' +
      (c.status === 'pass' ? '<span class="lint-ok">Pass</span>' : c.status === 'n/a' ? '<span class="lint-na">n/a (no data yet)</span>' : '<span class="lint-bad">' + c.count + ' to fix</span>') + '</td></tr>').join('') +
    '</tbody></table></div>';
  if (fails.length) {
    h += '<h2 id="issues">Issues</h2><div class="lint-issues">' + fails.map((c) => '<h3>' + esc((c.rule === 'data' ? 'Data' : 'Rule ' + c.rule) + ': ' + c.name) + '</h3><ul>' +
      c.issues.map((i) => '<li>' + (i.href ? '<a href="' + esc(i.href) + '">' + esc(i.title) + '</a>' : '<strong>' + esc(i.title) + '</strong>') + ': ' + esc(i.text) + (i.detail ? ' <span class="muted">(' + esc(i.detail) + ')</span>' : '') + '</li>').join('') + '</ul>').join('') + '</div>';
  }
  h += '<p style="margin-top:24px"><button class="btn btn-sm" type="button" id="lint-copy">Copy results as JSON</button> <span class="muted small">Also on <code>window.__lint</code> for headless runs.</span></p>';
  root.innerHTML = h;
  root.querySelector('#lint-copy').addEventListener('click', () => window.IP.copyText(JSON.stringify(results, null, 2)));
}
