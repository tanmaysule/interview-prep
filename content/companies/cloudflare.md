> [!INTERVIEW]
> - **Target the "Senior Software Engineer" or "Senior Systems Engineer" title.** "Systems Engineer" is Cloudflare's usual title for backend and infra engineers; postings above senior commonly say Principal. Cross-company mapping: [Level mapping](#/compensation/levels).
> - **Level trap:** the internal number is unclear, probably L4 or L5. Levels.fyi lists L1-L5 without titles ([Levels.fyi, Cloudflare, read Dec 2026](https://www.levels.fyi/company/Cloudflare/salaries/Software-Engineer/) {M}); a Jul 2026 guide maps L5 to Senior ([techinterview.org, Jul 2026](https://www.techinterview.org/companies/cloudflare/) {L}). Get the level in writing before comparing offers.

> [!JOB]
> - **After you join: equity is liquid.** Cloudflare is listed (NYSE: NET), so RSUs can be sold. Vesting and valuation: [Comparing offers](#/compensation/compare).
> - **Bengaluru roles are hybrid** with flexible on-site time, for example on the Data Localization Suite team ([Built In posting, removed Jan 2026](https://builtin.com/job/engineering-manager-data-localization/6837860) {M}).
> - **Domain onboarding:** the Cloudflare blog (below) is also the best free source for the networking you'll need on the job {ours}.

<div data-widget="loop"></div>

## Cloudflare at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** Cloudflare L4 figures for Bengaluru, London and the US are on [Compensation](#/compensation/pay).

## Top 5 Cloudflare tips {#tips}

1. **Refresh networking until you can whiteboard it,** above all DNS, the TLS 1.3 handshake, QUIC and anycast {ours}. The full checklist and the one resource: [CS fundamentals](#/system-design/cs-fundamentals).
2. **Practise edge-flavoured design:** CDN cache, global rate limiter, DNS service, config push to thousands of servers, a key-value store at the edge {ours}. Problem list: [Problems to practise](#/system-design/problems).
3. **Get fast at "extend an existing app".** Clone a small web app and add 3-4 features in 60 minutes, once with an AI assistant and once without. A Dec 2025 Bengaluru candidate finished two of four tasks and blamed speed for the rejection ([interviewexperiences.in, Dec 2025](https://interviewexperiences.in/experience/cloudflare/cloudflare-interview-experience-software-engineer-fullstack-frontend-heavy-bengaluru) {L}).
4. **Write a small Cloudflare Worker** (or a toy proxy in Go or Rust). It gives you concrete things to say about isolates, CPU limits and edge constraints, and a real "why Cloudflare" ([techinterview.org, Jul 2026](https://www.techinterview.org/companies/cloudflare/) {L}).
5. **Prepare for the hiring-manager call coming first:** a crisp 3-minute walkthrough of your current system, one deep project story, and 2-3 values stories for Orange Cloud (curiosity, transparency, helping customers) {ours}.

## The Cloudflare loop {#loop}

Cloudflare doesn't publish its process and loops vary by team. The pattern across 2025-2026 reports:

| Stage | Length | Notes |
|---|---|---|
| Hiring-manager call | 30-45 min | Often **first**, before the recruiter; resume-based and can eliminate |
| Recruiter screen | ~30 min | Experience, pay, location |
| Technical screen | 45-60 min | Live coding, often HackerRank |
| Take-home (some roles) | ~4 h | Systems or networking flavour; error handling and following constraints matter |
| Onsite (usually virtual) | 4-7 rounds | Coding; system design (1-2 rounds, up to 90 min); debugging or code review (45-90 min); AI-assisted coding (~45 min, some teams); past-project talk; PM interview (~45 min); Orange Cloud values round (~30 min) |
| Final call | ~15 min | A senior executive, on motivation and fit, before any offer |

Sources: [GitRanks, checked Dec 2026](https://gitranks.com/interviews/cloudflare/mid-senior-software-engineer) {L}, [AceRound, Oct 2026](https://www.aceround.app/blog/cloudflare-software-engineer-interview-ai-assisted-coding) {L} {vendor}, [techinterview.org, Jul 2026](https://www.techinterview.org/companies/cloudflare/) {L}. Small samples.

**Formats to prepare for:**
- **Orange Cloud:** 30 minutes on values, with examples from past work, no technical questions ([GitRanks](https://gitranks.com/interviews/cloudflare/mid-senior-software-engineer) {L}). Story bank: [Behavioral](#/behavioral).
- **Debugging or code review:** London and Austin reports fixed broken routing in a small HTTP server; a Mar 2026 Bengaluru senior spent 90 minutes reviewing a snippet and pointing out gaps ([AceRound](https://www.aceround.app/blog/cloudflare-software-engineer-interview-ai-assisted-coding) {L}, [LeetCode Discuss, Mar 2026](https://leetcode.com/discuss/post/7901539/) {L}). Method: [Practical rounds](#/lld/practical-rounds).
- **PM round:** expect product-sense questions about what you'd build and why customers care. See [Product sense](#/product-sense).

## How Cloudflare scores each round {#scoring}

| Round | What they look for |
|---|---|
| Coding | Medium-hard problems with a systems flavour (protocol handler, rate limiter, connection pool); correctness and edge cases |
| System design | Edge and CDN thinking: caching, anycast, global distribution, DNS, TLS, latency, failure isolation |
| Debugging / code review | Reading unfamiliar code, forming hypotheses, explaining your method |
| AI-assisted coding | Steering an AI in an unfamiliar repo, checking its output, delivery speed |
| Networking deep dive (some teams) | TCP, TLS 1.3, QUIC vs HTTP/2, DNS, BGP basics |
| Orange Cloud, HM, PM | Values, curiosity, ownership, customer focus, working with product |

Sources: [techinterview.org, Jul 2026](https://www.techinterview.org/companies/cloudflare/) {L}, [GitRanks](https://gitranks.com/interviews/cloudflare/mid-senior-software-engineer) {L}.

## Reported Cloudflare themes {#themes}

| Round | Theme | Source |
|---|---|---|
| AI-assisted coding (London, Aug 2026) | Add four features to a React + TypeScript app whose UI and API already exist; Google and AI allowed | [AceRound, Oct 2026](https://www.aceround.app/blog/cloudflare-software-engineer-interview-ai-assisted-coding) {L} |
| System design (Bengaluru senior, Mar 2026) | A batch system that summarises support tickets with a third-party LLM, with rate-limiting pseudocode; a service that pings HTTP endpoints on a schedule | [LeetCode Discuss, Mar 2026](https://leetcode.com/discuss/post/7901539/) {L} |
| System design (Lisbon senior, Dec 2025) | CDN design; feature design; coding with API design | [Glassdoor, read Dec 2026](https://www.glassdoor.es/Entrevista/Cloudflare-Entrevista-E430862-RVW101683192.htm) {L} |
| Concepts | DNS, TLS, CAP theorem | [Glassdoor UK, read Dec 2026](https://www.glassdoor.co.uk/Interview/Cloudflare-Interview-RVW72593443.htm) {L} |

## Cloudflare AI-tool policy {#ai}

- **No published policy** ([AceRound, Oct 2026](https://www.aceround.app/blog/cloudflare-software-engineer-interview-ai-assisted-coding) {L}).
- **It varies by office.** Some Austin and London loops allow Google and AI tools in the AI-assisted round. A Dec 2025 Bengaluru report allowed Google, docs and Stack Overflow but "not AI tools" ([interviewexperiences.in, Dec 2025](https://interviewexperiences.in/experience/cloudflare/cloudflare-interview-experience-software-engineer-fullstack-frontend-heavy-bengaluru) {L}).
- **Elsewhere assume no AI** unless the interviewer says so; one candidate got search and AI in a screen after asking ([GitRanks](https://gitranks.com/interviews/cloudflare/mid-senior-software-engineer) {L}). Every target side by side: [AI policy at your targets](#/ai/policy).

## Cloudflare in India and London {#location}

- **London is the EMEA HQ** and Lisbon has been a technical hub since 2019; many engineering roles are posted as "London or Lisbon" ([Cloudflare blog, Jul 2019](https://blog.cloudflare.com/cloudflare-lisbon-office/) {M} {outdated}).
- **Bengaluru is growing:** a Mar 2026 senior candidate said Cloudflare had started hiring aggressively there ([LeetCode Discuss, Mar 2026](https://leetcode.com/discuss/post/7901539/) {L}). Both India loops found (Dec 2025, Mar 2026) were fully virtual ([interviewexperiences.in](https://interviewexperiences.in/experience/cloudflare/cloudflare-interview-experience-software-engineer-fullstack-frontend-heavy-bengaluru) {L}).
- **The India executive call can take about two weeks to schedule** ([GitRanks](https://gitranks.com/interviews/cloudflare/mid-senior-software-engineer) {L}).

## Cloudflare timeline {#timeline}

- **About 3 to 13 weeks,** GitRanks' estimate from guides and one candidate ([GitRanks](https://gitranks.com/interviews/cloudflare/mid-senior-software-engineer) {L}).
- **Scheduling is slow:** Glassdoor mentions slow written offers after a verbal yes (Lisbon, 2025) ([Glassdoor, read Dec 2026](https://www.glassdoor.com/Interview/Cloudflare-Interview-RVW70652885.htm) {L}), and one Bengaluru candidate applied in July and first met a hiring manager in October 2025 ([interviewexperiences.in](https://interviewexperiences.in/experience/cloudflare/cloudflare-interview-experience-software-engineer-fullstack-frontend-heavy-bengaluru) {L}).
- **Start it early** next to faster loops so offers land together {ours}. Offer timing: [Timing](#/compensation/timing).

## Before the Cloudflare loop {#before}

- Read a few posts on the [Cloudflare blog](https://blog.cloudflare.com/) {H}. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).

## Cloudflare recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Cloudflare notes from your doc {#from-doc}

Cloudflare is on your target list {doc}. Your doc's ByteByteGo protocols link and the backend roadmap live on [System design](#/system-design/resources), and your negotiation rules on [Compensation](#/compensation/rules).

<details class="more"><summary>Considered and left out (5)</summary>

- **Pay figures, posted US ranges and the Bengaluru offer report.** One home: [Compensation](#/compensation/pay).
- **London and Lisbon pay "30-40% below US".** One guide's claim; pay belongs on Compensation.
- **The Dec 2025 Bengaluru frontend app task as a theme.** Kept as tip 3's evidence instead.
- **"Design around your own past projects" (Bengaluru, Dec 2025).** Covered by the past-project talk.
- **A Glassdoor report of a 2-month process.** It predates the 2025-2026 reports above.

</details>
