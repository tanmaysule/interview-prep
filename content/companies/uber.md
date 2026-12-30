> [!INTERVIEW]
> - Target **L5A (Senior Software Engineer)**. Trap: since the March 2022 renaming, **L5B is Staff**; older posts that call L5B "Senior II" use the old names ([Pragmatic Engineer, Apr 2023](https://blog.pragmaticengineer.com/uber-engineering-levels/) {M} {outdated}; [level mapping](#/compensation/levels)).
> - Down-levelling from L5A to L4 is common, especially when your experience covers only one team ([Educative, Dec 2026](https://www.educative.io/interview/companies/uber) {M}). Show cross-team scope in the past-system round.

> [!JOB]
> - **After you join:** team match follows a positive verdict and can take weeks; a manager's headcount can close in the meantime ([Educative, Dec 2026](https://www.educative.io/interview/companies/uber) {M}). Ask how long matching takes in your org ([Team matching](#/hiring/team-matching)).
> - **Equity:** public stock, front-loaded 35/28/22/15, reported to vest monthly ([levels.fyi, read Dec 2026](https://www.levels.fyi/companies/uber/salaries/software-engineer/locations/greater-bengaluru) {M}). Year 1 pays more than year 4, so compare offers year by year ([Comparing offers](#/compensation/compare)).

<div data-widget="loop"></div>

## Uber at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** L5A figures for Bengaluru, Hyderabad and the US are on [Compensation](#/compensation/pay).

## Top 5 Uber tips {#tips}

1. **Make machine coding your strongest skill.** In 60 minutes, build a working, extensible, thread-safe solution: rate limiter, expiry counter, booking or allocation system ([Machine coding](#/lld/machine-coding)).
2. **Prepare your "previously solved" design.** L5A has a reported 75-minute deep dive on a system you built. Rehearse it with numbers, trade-offs, failures and what you'd redo ([Past-project deep dive](#/system-design/past-project)).
3. **Practise Uber-domain designs:** dispatch and matching, geospatial heat maps, surge pricing, payments ledgers, food delivery ([Problems to practise](#/system-design/problems)) {ours}.
4. **Map 8-10 stories to the 7 success attributes,** and keep what *you* did apart from what the team did ([Prepfully, Nov 2026](https://prepfully.com/interview-guides/uber-software-engineer) {M}).
5. **Lock the level in writing before the loop,** and confirm it again after the debrief ([Down-levels](#/compensation/down-level)).

## The Uber loop {#loop}

The official Backend guide lists these stages ([Uber Backend Engineering Interview Guide, read Dec 2026](https://jobs.uber.com/en/uber-interview-guide/backend-engineering-interview-guide/) {H}):

| Stage | What happens | Source |
|---|---|---|
| Recruiter or sourcer call, 30 min | Background and role | Backend guide (above) |
| HackerRank assessment | Coding; length not stated | same |
| Business Phone Screen, 60 min | Coding plus design and architecture, reported as ~45 min coding and ~15 min design or project talk | Backend guide; [Educative, Dec 2026](https://www.educative.io/interview/companies/uber) {M} |
| Coding 1: algorithms and data structures, 60 min | DSA | Backend guide (above) |
| Coding 2: depth in specialization, 60 min | For backend, usually machine coding or LLD: readable, concurrent, extensible OOP code | [Prepfully, Nov 2026](https://prepfully.com/interview-guides/uber-software-engineer) {M} |
| Collaboration & Leadership, 60 min | Behavioral, usually with the hiring manager | Backend guide (above) |

**Added at senior level (reported, not on the official page)** ([Educative, Dec 2026](https://www.educative.io/interview/companies/uber) {M}; [Prepfully, Nov 2026](https://prepfully.com/interview-guides/uber-software-engineer) {M}):
- **L4 and up:** a 60-minute system design round on a new problem.
- **L5A:** a 75-minute design discussion of a problem you solved before, combined with collaboration questions.
- **The debrief:** a bar raiser moderates it to keep the hire decision consistent.

## How Uber scores each round {#scoring}

- **Official competencies:** Collaboration & Leadership, Design & Architecture, Software Engineering. **Success attributes:** Adaptability, Bias Towards Action, Collaboration, Entrepreneurial, Grit, Interpersonal Influence, Inquisitiveness. Interviewers also check values such as "Trip Obsessed" ([Uber Backend guide, read Dec 2026](https://jobs.uber.com/en/uber-interview-guide/backend-engineering-interview-guide/) {H}).
- **DSA:** medium-hard problems with follow-ups that change constraints; clean, testable code ([Prepfully, Nov 2026](https://prepfully.com/interview-guides/uber-software-engineer) {M}).
- **Machine coding:** get a working version first, then discuss production changes. Judged on readability, concurrency, design patterns and SOLID (same source).
- **System design:** define API contracts and data entities before drawing boxes; start small, then scale. At L5A you're expected to lead the discussion (same source).

## Reported Uber themes {#themes}

Themes only. Practise the pattern, not the exact problem.

| Round | Themes | Source |
|---|---|---|
| Machine coding | An expiry counter; concurrency-focused, extensible OOP design | [LeetCode Discuss, L5A, undated](https://leetcode.com/discuss/post/7043175/uber-l5a-sse-interview-experience-by-nik-qpdr/) {L} |
| LLD | A train-platform management system (L4, 2025) | [LeetCode Discuss, L4 Bengaluru, 2025](https://leetcode.com/discuss/post/7182332/) {L} |
| LLD or design | "Food delivery on a train" (order from restaurants near upcoming stations); unclear whether the poster was asked it | [LeetCode Discuss, Oct 2026](https://leetcode.com/discuss/post/8589914/) {L} |
| System design | A heat map of driver locations (staff-level bar raiser), a delivery app, merchant payments | [LeetCode Discuss, L5A, undated](https://leetcode.com/discuss/post/7292727/interview-experience-for-uber-l5a-by-ano-r4kt/) {L} |
| DSA | A binary tree with parent pointers. One April-May 2026 L5A candidate took the Business Phone Screen as a DSA round at the Bengaluru office | [LeetCode Discuss, L5 India, undated](https://leetcode.com/discuss/interview-experience/7166233/) {L}; [LeetCode Discuss, 2026](https://leetcode.com/discuss/post/8302340/) {L} |

Uber's tag list is graph-heavy (topological sort, union-find, BFS): see [Coding](#/coding/at-your-targets).

## Uber AI-tool policy {#ai}

- **Default:** the official guides have an FAQ, "Can I use AI during my interview?", which blocks automated reading. Read it yourself on the [Backend guide, read Dec 2026](https://jobs.uber.com/en/uber-interview-guide/backend-engineering-interview-guide/) {H}.
- **Reported:** AI tools aren't allowed unless the recruiter says otherwise, and some technical interviews provide an AI agent in the coding environment, announced in advance ([Educative, Dec 2026](https://www.educative.io/interview/companies/uber) {M}; [Prepfully, Nov 2026](https://prepfully.com/interview-guides/uber-software-engineer) {M}). One reported task was debugging a money-transfer app, in Java or Go only ([Educative, AI-assisted round, Dec 2026](https://www.educative.io/interview/companies/uber/ai-assisted-coding-interview) {L}).
- **For you:** if the recruiter announces an AI round, run the drills on [AI-assisted coding](#/ai/ai-coding) in the stated language {ours}.

## Uber in India and London {#location}

- **India** is a core Uber engineering base: new Bengaluru (~5,000 seats) and Hyderabad (~4,600 seats) campuses are due by the end of 2027 ([TechCrunch, May 2026](https://techcrunch.com/2026/05/14/uber-to-open-2-campuses-in-india-to-support-product-development-operations/) {M}). Senior pay there is strong ([Compensation](#/compensation/pay)).
- **India loops** strongly emphasise the machine-coding round; most India reports above mention it {ours}.
- **London:** no 2025-2026 source on Uber engineering hiring in London was found. Check jobs.uber.com for UK roles.

## Uber timeline {#timeline}

- **3-6 weeks** ([Prepfully, Nov 2026](https://prepfully.com/interview-guides/uber-software-engineer) {M}) to **4-8 weeks** ([Educative, Dec 2026](https://www.educative.io/interview/companies/uber) {M}). Most waiting falls between the screen and the loop, and in team match.
- **Results** usually come 2 days to a week after the debrief (Educative, above).

## Before the Uber loop {#before}

- Read a few posts on the [Uber Engineering blog, checked Dec 2026](https://www.uber.com/blog/engineering/) {H}. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).

## Uber recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Uber notes from your doc {#from-doc}

Uber is on your target list {doc}. Your workat.tech and Flipkart machine-coding sets, the most useful doc items for Uber, live on [LLD resources](#/lld/resources); codeKarle's Uber-style walkthroughs on [System design resources](#/system-design/resources); company tag lists on [Coding resources](#/coding/resources).

<details class="more"><summary>Considered and left out (4)</summary>

- **Pay figures:** Compensation is their one home.
- **Uber's ML and AI engineering interview guide:** a different track from backend.
- **A Bengaluru candidate moved from L4 to L5A after the loop:** the detail couldn't be tied to one post.
- **The L5B "impact: efficiency and quality" interview:** Staff only.

</details>
