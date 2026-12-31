# Interview Prep

A free, open-source guide to senior software-engineer interviews at large tech companies, and to doing the job well once hired. It is an independent guide, not affiliated with or endorsed by any company it names.

- **Live site:** https://tanmaysule.github.io/interview-prep/ (installable as an app on desktop and phone)
- **Where it comes from:** curated from public expert guides, company sources and pay data. Every claim links its source, a confidence rating and the date it was checked.
- **How to use it:** set your companies and a start date on the home page for a week-by-week plan, or search any topic. Progress stays in your browser.
- **Want something updated or added, or found a mistake?** [Open an issue](https://github.com/tanmaysule/interview-prep/issues/new/choose). There are forms for corrections, additions and pay data, and every page has a "Report a mistake" link that fills in the page for you.

It is plain Markdown plus JSON, rendered in the browser by a small app. There is no build step, no `package.json` and no `node_modules`. GitHub Pages serves the root of `main`.

## Preview locally

```sh
cd interview-prep
python3 -m http.server 8000
# open http://localhost:8000/        (add ?dev=1 to list dev-only pages, e.g. the sample)
```

`fetch()` does not work on `file://`, so always use a local server. Open `http://localhost:8000/?dev=1#/dev-sample` to see every convention rendered, and `#/lint` for the curation check.

## Run the curation check before every commit that touches `content/`

Open `#/lint` (with `?dev=1`, Settings also has a Curation check button). Every row should say **Pass** (or **n/a** where its data does not exist yet). It checks curation rules 1, 3, 4, 5, 6, 7, 8, 9 and 11, plus data integrity: JSON parse errors with line numbers, missing files, duplicate ids, H2s without a `{#id}`, unknown `{labels}`, the two-goal strip coming first, Markdown H1s and stray HTML-looking text. Add `?dev=1` to include dev pages.

For headless runs the results are also on `window.__lint` (JSON), and `<html data-lint="pass|fail">` is set when the run finishes, so a browser test can wait for it and read the results.

## Files

```
index.html             shell: top bar, sidebar, main, rail, phone tab bar, dialogs; pinned marked tag with SRI
manifest.webmanifest   PWA manifest (name, icons, standalone display)
sw.js                  service worker: network-first for this site, cache-first for pinned CDN files
.nojekyll              keep: GitHub Pages must serve raw .md files and the _dev folder
assets/app.css         tokens (light-dark()), layout, components, print
assets/app.js          router, site.json, sidebar, Home, page view, settings, storage, export/import, extension API
assets/content.js      marked extensions for the conventions below + the DOM pass (strip, sections, tables, widgets)
assets/plan.js         site.json module: Home states A/B/C, Study plan widgets, "From your plan", plan settings, banners, plan lint checks
assets/companies.js    site.json module: company page header, loop strip, At a glance, recruiter answers, overview table, Compare, company lint checks
assets/search.js       lazy: MiniSearch 7.3.0 section index and the search dialog
assets/lint.js         lazy: the curation check (#/lint)
assets/icons/          icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png
content/site.json      the manifest (contract below)
content/plan.json      phases, track hours, tasks, gates, first 90 days, habits, triggers
content/companies.json comparable facts for every company with a guide (shape under "Add a company")
content/_dev/sample.md dev-only page that exercises every convention (hidden unless ?dev=1)
                       keep its "dev-sample" entry in site.json: automated tests open ?dev=1#/dev-sample
content/interview/_template.md, content/companies/_template.md, content/job/_template.md
```

Pinned libraries (hashes re-verified 2026-12-30 with `curl` and `openssl dgst -sha384 -binary | openssl base64 -A`):

| Library | URL | SRI |
|---|---|---|
| marked 18.4.5 | `https://cdn.jsdelivr.net/npm/marked@18.4.5/lib/marked.umd.js` | `sha384-tVaVilzWswaJjthsz/Ae2W18+a01p/VwON5ZPyNwRltEpUKnzvti2sIN0wzU49S/` |
| MiniSearch 7.3.0 (loaded on first search) | `https://cdn.jsdelivr.net/npm/minisearch@7.3.0/dist/umd/index.js` | `sha384-uMzRu8yp+SmVVA08PHq3hURD4jIhQc1QQFICQjvRRyC30+oBdJKZYTQlLGIKCB9u` |

If the CDN ever fails for good, copy the same two files into `assets/vendor/`, check the hashes match, and point the `src` in `index.html` (marked) and `MS_URL` in `assets/search.js` at them.

## Markdown conventions (the whole authoring vocabulary)

| Write | Renders as |
|---|---|
| `## Heading {#stable-id}` | An H2 with a stable anchor. Put a `{#id}` on every H2 (lint checks it). H3s may have one too |
| `[Source, Mon YYYY](url) {H}` / `{M}` / `{L}` | A link plus a confidence badge: H filled (primary or official), M tinted (trusted secondary or vendor), L dashed (single report) |
| `{ours}` `{vendor}` `{outdated}` | Labels: "our synthesis", "vendor data", "may be outdated". Lint reports any other `{word}` left in the text |
| `> [!INTERVIEW]` then `> [!JOB]` | The two-goal strip. It must be the first block on every page, in that order |
| `> [!TLDR]` | The TL;DR box (at most 6 bullets) |
| `> [!SCRIPT] {ours}` | A script or template with a Copy button. One per situation |
| `> [!WARNING] Title`, `> [!NOTE]`, `> [!TIP]` (also `IMPORTANT`, `CAUTION`) | Callouts, in GitHub's alert syntax, so files preview well on GitHub |
| `- [ ] Do the thing {id:stable-id}` | A saved checkbox, key `page-id:stable-id`. Without an id the key is a slug of the text, so add an id if the wording may change |
| `<details class="more"><summary>Considered and left out (3)</summary>` + blank line + content + blank line + `</details>` | A collapsed block (the blank lines let Markdown render inside it) |
| `<div data-widget="tracks"></div>` (also `calendar`, `gates`, `overview`, `compare`, `loop`, `glance`, `recruiter`) | A live widget rendered from JSON. `loop`, `glance` and `recruiter` go on company pages (they read the page's `company`); `overview` and `compare` go on the Companies overview. Until its module ships, a labelled placeholder shows |
| `Books B2` | Links to the Books page row automatically (`#/books/b2`). Until a `books` page exists it renders as plain bold text. Mention books by ID only |

Also automatic: the page header (breadcrumb, H1 from site.json, Mark reviewed, goal pill, reading time, checklist progress linking to the checklist, checked date; the sibling strip on groups with a `strip`), "On this page" (in the rail from 1240px; below that a bar under the header with a Top button, sticky on pages with 6 or more H2/H3 sections), the collected **Sources** list, external-link markers, the footer (About, Report a mistake, Edit on GitHub, source file and the not-affiliated note) and previous/next links.

Writing rules that lint enforces: paragraphs of at most 3 sentences and 60 words; quotes under 15 words; absolute dates (never "recently", "this year", "nowadays"); no filler phrases; no "SDE" or level in a page title. Write `&lt;` for a literal `<` (text like `<reason>` would be read as an HTML tag).

## site.json contract

`content/site.json` is the only manifest: GitHub Pages cannot list a folder, so every page is registered here. It is fetched with `cache: 'no-cache'`; each page is fetched with `?v=<checked>`, so bumping `checked` busts GitHub Pages' ~10-minute cache.

```json
{
  "version": "2026-12-30.1",
  "repo": "tanmaysule/interview-prep",
  "branch": "main",
  "modules": [],
  "data": { "plan": null, "companies": null },
  "pages": [
    { "id": "system-design", "title": "System design", "shelf": "interview", "group": "Rounds", "goal": "both",
      "file": "content/interview/system-design.md", "checked": "2026-12-30" }
  ],
  "situations": [ { "t": "I just got my first mentee", "href": "#/mentoring/modes", "goal": "job" } ],
  "changes": [
    { "date": "2026-12-30", "text": "Site launched.", "replaces": "nothing (first version)" },
    { "date": "2026-12-30", "page": "microsoft", "text": "Top tip 5 now cites a source.", "replaces": "the unsourced line \"Loops differ by team.\"" }
  ]
}
```

| Key | Required | Meaning |
|---|---|---|
| `version` | yes | Bump on any content release. Shown in Settings |
| `repo`, `branch` | yes / no (`main`) | Used for the "Edit on GitHub", source and "Report a mistake" links |
| `modules` | no | ES modules loaded after site.json and before the first render, e.g. `["assets/plan.js"]`. See Extension points |
| `data.plan`, `data.companies` | no | Paths to `content/plan.json` and `content/companies.json` (`null` turns one off, so nothing 404s). Read with `IP.loadData('plan')`; lint parses them and reports errors with line numbers |
| `groups` | no | Per sidebar group: `{ "<group>": { "blurb": "one line", "strip": [{ "t", "href" }] } }`. `blurb` describes the group; `strip` adds extra links to the group's sibling strip |
| `pages[]` | yes | Sidebar order is array order (it also sets previous/next and the search "Pages" order). Fields below |
| `situations[]` | no | "Jump to a situation" on Home (all of them, in two groups: `goal` `interview`, then the rest) and in the empty search box (the first 8). `t`, `href` (`#/page/section`), `goal` |
| `changes[]` | no | The "What changed" feed on Home (latest 5). `date`, `text`, `page` (omit it for a site-wide entry) and `replaces` (rule 9: lint fails without it; it is a note for editors and is not shown on Home) |

Page fields:

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | Lowercase, digits and hyphens; unique; also the route (`#/id`). `search` and `lint` are reserved |
| `title` | yes | The H1 and tab title. No "SDE" and no level (rule 11) |
| `shelf` | yes | `interview`, `job` or `reference` |
| `group` | no | Collapsible sidebar group within the shelf (e.g. `Rounds`, `Companies`, `Design and ship`). Empty or omitted for a top-level page |
| `start`, `blurb` | no | A start label (e.g. `Start here`) and a one-line description for the page's start row on Home |
| `goal` | yes | `interview`, `job` or `both` (goal pill, search filter) |
| `file` | yes | Path to the `.md` file, relative to the site root |
| `checked` | yes | `YYYY-MM-DD`. Drives "Checked", the cache-busting `?v=`, and the ● "updated since you reviewed it" marker |
| `company` | no | Company id (matches `companies.json`). Marks a company page: "My loops" ordering, tab-bar highlighting, company lint checks |
| `dev` | no | `true` hides the page from the sidebar, prev/next, search, Home and lint unless the URL has `?dev=1` |

Special ids: a page with id `companies` is the Companies tab target (until it exists, the tab shows a placeholder); a page with id `books` turns every `Books Bn` into a link to its table rows (a table whose first column is `ID` with values `B1`…`B10` gets row anchors `b1`…`b10`).

## Recipes

**Update a fact**
1. Edit the line with the page footer's "Edit on GitHub" link. Keep its link, badge and date.
2. Bump `checked` for that page in `site.json`.
3. If the change replaces text, add a `changes` entry saying what it replaces (rule 9).
4. Open `#/lint`.

**Add a page**
1. Copy the right `_template.md` (`content/interview/`, `content/job/` or `content/companies/`).
2. Add one line to `site.json` `pages`.
3. Link to it from its parent page in one line.
4. Open `#/lint`.

**Add a company**
1. Add an entry to `companies.json` (shape below), with every fact as `{t, s, c, d}`: text, source URL, confidence `H`/`M`/`L`, source date (`YYYY`, `YYYY-MM` or `YYYY-MM-DD`).
2. Copy `content/companies/_template.md`.
3. Add one line to `site.json` with `"group": "Companies"` and `"company": "<id>"`. Company pages and `companies.json` entries are both kept A to Z by name, after the overview.
4. Open `#/lint`: it checks the entry is complete, its round `teach` links resolve, the page has the `loop`, `glance` and `recruiter` widgets and at most 5 tips, and that page links to old sources carry `{outdated}`.

```json
{ "id": "stripe", "name": "Stripe", "checked": "2026-12-30",
  "level":     { "t": "L3", "note": "the title trap, one line", "s": "https://…", "c": "M", "d": "2026-12-30" },
  "signature": { "t": "Bug Bash, Integration, AI-assisted programming", "s": "https://…", "c": "M", "d": "2026" },
  "ai":        { … }, "inperson": { … }, "india": { … }, "ukeu": { … },
  "timeline":  { "t": "~4 weeks", "slow": false, "s": "https://…", "c": "H", "d": "2025-06" },
  "dsa": "medium",
  "tracks": [ "dsa", "sd", "practical", "ai-coding", "behavioral", "negotiation", "lld?" ],
  "rounds": [ { "name": "Bug Bash", "len": "45-60 min", "ai": false, "teach": "lld/practical-rounds" } ],
  "ask": [ "Which rounds allow AI, and which tool?" ] }
```

- **`tracks` is the one home for track selection.** `"lld"` is On, `"lld?"` is Depends, a missing track is Off. Track ids are the keys of `plan.json` `trackInfo`. Home, the Study plan's tracks table and Compare all compute from it.
- **`salaryAnchor`** (required) is the id of the company's Bengaluru table in Expected salaries (`blr-bigtech`, `blr-product` and so on); **`salaryEu: true`** marks a company that also has European rows.
- **`timeline.slow: true`** puts the company in Compare's "Start first" list.
- **`rounds`** are in loop order; `teach` is the `page/section` that teaches the round (the loop strip links there). `ai: true` marks a round where AI is allowed or expected.
- **`ask`** holds the questions only a recruiter can settle. Answers are saved per question text, so rewording a question moves its old answer under "Earlier answers".
- **"May be outdated"** is added automatically to any fact dated more than 18 months before the entry's `checked`.

**Add a plan task:** append it to `plan.json` with a new id. To retire one, set `"retired": true`; never delete or reuse an id.

**Add a book:** edit `books.md` only. The cap is 10, so name the book it replaces.

**Drop content:** move it to the page's "Considered and left out" block with a one-line reason (rule 10).

## Progress, export and the app

- All progress (checklists, reviewed pages, loops, plan dates, bug list, recruiter answers) lives in one localStorage key, `interview-prep:v1`. If storage is blocked it is kept in memory for the session.
- **Export after big sessions.** Safari can delete site data after 7 days without a visit. Settings has Export, Import (checks the version and merges) and Reset.
- Mark reviewed stores today's date; the sidebar shows ✓ for reviewed pages and ● when a page's `checked` date moves past your review.
- **Install:** desktop Chrome/Edge: the install icon in the address bar. iPhone Safari: Share, then Add to Home Screen. Android Chrome: menu, then Install app.
- **Service worker (`sw.js`):** network-first for every file of this site, so online you always get the latest version and the cached copy is used only offline. Pinned CDN files are cache-first (their URLs never change). Bump `VERSION` in `sw.js` when you change the precache list; old caches are deleted on activation. Add `?sw=0` to a URL once to unregister it and clear its caches.

## Extension points (for `plan.js` and the company features)

`assets/app.js` exports `IP` (also `window.IP`). Add a module to `site.json` `modules`, then register hooks at its top level:

```js
// assets/plan.js
import { IP } from './app.js';

IP.registerHomeSection({ id: 'dashboard', order: 10, render: (ctx) => '<h2 class="sec">This week</h2>…' });
IP.registerWidget('gates', (el, { store, loadData }) => { /* fill el */ });
IP.registerPageEnhancer(({ page, slots }) => { slots.afterStrip.innerHTML = '…From your plan…'; });
IP.registerSettingsSection({ id: 'loops', order: 20, render: () => '<fieldset class="set-sec">…</fieldset>' });
IP.registerLintCheck({ rule: 3, name: 'Plan gates link to a page', run: ({ data, siteIssue }) => [] });
IP.on('store', (store) => {});   // also 'ready', 'route', 'page', 'home'
```

| Hook | What it gives you |
|---|---|
| `registerHomeSection({ id, order, render(ctx) })` | A Home block. Core blocks: `start` (order 20, the site map, setup mode only), `situations` (50), `browse` (80, the same map under "Browse the site", plan modes only) and `changes` (90); registering the same id replaces one. `ctx.eyebrow` is the empty eyebrow line above the H1 (e.g. "Preparing · Week 3 of 16"). `IP.situationsHTML(id, 'h2' \| 'h3')` renders the situations list |
| `registerWidget(name, fn(el, ctx))` | Renders `<div data-widget="name">`. `ctx` has `IP`, `page`, `store`, `site`, `loadData` |
| `registerPageEnhancer(fn(ctx))` | Runs after each content page renders. `ctx.slots.afterStrip` (under the two-goal strip: "From your plan", loop strip), `ctx.slots.headerChips` (under the meta line: company chips), `ctx.slots.headerActions` (next to Mark reviewed: "In My loops") |
| `registerSettingsSection({ id, order, render })` | A block in Settings. Core: `theme` (10), `progress` (80), `tools` (90) |
| `registerLintCheck({ rule, name, run(ctx) })` | Return issues (`ctx.at(page, node, text)` or `ctx.siteIssue(text)`), or `null` for "n/a" |
| `IP.store`, `IP.save()`, `IP.update(fn)` | The `interview-prep:v1` object (shape in `defaults()` in `app.js`). Keys `loops`, `planStart`, `status`, `jobStart`, `tasks`, `gates`, `booked`, `bugs`, `habits`, `recruiter` are reserved for plan and company features |
| `IP.loadData(name)`, `IP.getRendered(page)`, `IP.pages`, `IP.page(id)`, `IP.companies()` | Data access: JSON from `site.data`, a rendered page (sections, checklists, headings), visible pages, company pages |
| `IP.rerender()`, `IP.navigate(href)`, `IP.toast(msg)`, `IP.copyText(text)`, `IP.pill(goal)`, `IP.esc(s)` | UI helpers |

Base styles for the components those features need are already in `app.css`: `.kpis`/`.kpi`, `.banner`, `.card`, `.task-row`, `.chip`, `details.carry`, `.status-on|off|dep`, `ol.loop` with `.chip-round`, `.meter` (`role="progressbar"`) and `.situations`.

### The plan module (`assets/plan.js`)

Listed in `site.json` `modules`. It reads `content/plan.json` through `data.plan`.

- **Home:** state A (no plan start date) shows the setup card, closed, under the site map (`setup`, order 25), and the situations. State B (Preparing) shows KPIs, banners, This week with carry-over, Do the job well, gates, My loops and the bug list. State C (Status set to Hired) shows the first 90 days, habits, When it happens, Books and the archived offer track.
- **Weeks:** week 0 (diagnosis) starts on `planStart`, and week n starts 7n days later. Day 1 is `jobStart`.
- **Saved state:** done tasks and done first-90 steps go in `tasks` as `id: date`. Gates are `id: true`, habits are `id: last-done date`, and booked loops are `{company, stage, date, asked}`. An empty `loops` means all companies.
- **Links:** a task links to `page/section`. If the page isn't in `site.json`, the row shows no link. If the section is missing, following the link opens the page instead. `#/lint` reports both.
- **Company data:** tracks come from `companies.json` (`data.companies`). Without it, the 13 built-in names from the first edition are used: coding, system design, behavioral and recruiters are On, and every other track is Depends.
- **Gates:** a gate shows when a loop in My loops tests its track. The AI gate needs a loop whose AI track is On; a Depends AI track keeps the AI tasks but hides the gate, with a note to ask the recruiter. The postpone banner counts the gates for the booked loop's company, and the compress banner names the tracks that company doesn't test.

Hooks on `IP.plan`, for the company features:

| Hook | Use |
|---|---|
| `IP.plan.hooks.companyTrack = (company, trackId) => ({ status: 'on'\|'dep'\|'off', known, why })` | Replace the track selection rule. The default reads `companies.json` `tracks`: `"lld"` is On, `"lld?"` is Depends, and `{ id, status, why }` is also accepted |
| `IP.plan.hooks.bookedDetail = (booking, company) => html` | A line under each booked loop on Home. `companies.js` sets it: the round count and how many recruiter answers are saved |
| `IP.plan.registerSideCard({ id, order, render(snapshot, IP) })` | Add or replace a card in Home B's right column. Built in: `gates` (10), `loops` (20, booked loops), `bugs` (30) |
| `IP.plan.companies()`, `myLoops()`, `trackStatuses()`, `nextLoop()`, `booked()`, `weekInfo()`, `dayInfo()`, `mode()` | Read the computed plan state |
| `IP.plan.setCompaniesData(list)`, `IP.plan.refresh()` | Hand in company data loaded another way, or recount Home in place |

### The company module (`assets/companies.js`)

Listed in `site.json` `modules` after `plan.js`. It reads `content/companies.json` through `data.companies`.

- **Company pages:** chips under the meta line (senior level, AI round, timeline), an "In My loops" toggle next to Mark reviewed, and the `loop`, `glance` and `recruiter` widgets. Each round chip links to its `teach` section; recruiter answers are saved in `recruiter` (`{company: {question: answer}}`) and travel with Export.
- **Overview (`content/companies/overview.md`, page id `companies`):** the `overview` table (My loops rows highlighted with a bar and a "My loop" tag, an "Only my loops" toggle, sticky first column) and `compare` (2-4 companies; My loops are ticked by default when they number 2-4). Compare shows shared prep, prep only for each company with its signature round, Depends tracks to ask about, the total hours from `plan.json` track hours, and Start first (slow processes, longest first).
- **Everywhere:** the sidebar lists My loops companies first, and rows of Markdown tables whose first cell names a My loops company are highlighted.
- **`IP.companyData`:** `entries`, `entry(id)`, `isOld(date, checked)`, `statusOf(entry, track)`, `chosenLoops()`, `compare(ids)`.
