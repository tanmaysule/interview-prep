> [!INTERVIEW]
> - **Target L3.** L1-L3 are all titled "Software Engineer" and Staff starts at L4, so the title hides the level ([Levels.fyi, Stripe L3, read Dec 2026](https://www.levels.fyi/company/Stripe/salaries/Software-Engineer/L3) {M}). Cross-company mapping: [Level mapping](#/compensation/levels).
> - **Level trap:** the level is set after the loop by a candidate review team ([Stripe candidate resource, Jun 2025](https://docs.google.com/document/d/1zvJkO2c7GzukHG-_oqc5wbOLajpuh5FjbmZPcZPU1o0/export?format=pdf) {H} {outdated}), and the behavioral round may be run by a "Leveler" ([interviewing.io, Stripe, read Dec 2026](https://interviewing.io/stripe-interview-questions) {M}). Bring L3-scope stories to every round {ours}.

> [!JOB]
> - **After you join: team match** starts in the hiring-manager round. Matching with a manager you haven't met can add a 30-minute call ([Stripe candidate resource, Jun 2025](https://docs.google.com/document/d/1zvJkO2c7GzukHG-_oqc5wbOLajpuh5FjbmZPcZPU1o0/export?format=pdf) {H} {outdated}). Treat it as a team choice ([Team matching](#/hiring/team-matching)).
> - **Equity is private.** Liquidity comes through tender offers; the Feb 2026 tender valued Stripe at $159B ([Stripe newsroom, Feb 2026](https://stripe.com/newsroom/news/stripe-2025-update) {H}). How to value it: [Private stock](#/compensation/private).
> - **Office rules differ by org.** Most office-based staff spend at least 50% of the month in the office; Stripe Delivery Center roles in Bengaluru and Dublin are 100% in office ([Stripe Bengaluru posting, Dec 2026](https://stripe.com/careers/listing/software-engineer-financial-business-insights/7543868) {H}).

<div data-widget="loop"></div>

## Stripe at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** Stripe L3 figures for Bengaluru, London and the US are on [Compensation](#/compensation/pay).

## Top 5 Stripe tips {#tips}

1. **Practise in a real IDE, not a whiteboard.** Clone a mid-size open-source repo, run its tests, break something and time the fix. Set up your runtime, test runner and Git the day before, because Bug Bash and Integration run in your own environment {ours}. Method: [Practical rounds](#/lld/practical-rounds).
2. **Write code that part 3 can extend.** Multi-part problems reward modular code you don't rewrite later: clear names, a quick test, bad input handled {ours}.
3. **Do one API-integration drill a week.** Read a public REST API's docs cold and build a small client with pagination, retries, idempotency keys and error handling in 45 minutes {ours}.
4. **Study payments-flavoured design:** idempotency, webhooks with retries, double-entry ledgers, exactly-once vs at-least-once, rate limiting. Use [Payments and ledgers](#/system-design/payments).
5. **Map your stories to Stripe's operating principles** ("Users first", "Move with urgency and focus", "Collaborate egolessly" and others), with 2-3 technical decisions made under constraints ([Stripe: How we operate, read Dec 2026](https://stripe.com/jobs/culture) {H}).

## The Stripe loop {#loop}

| Stage | Length | What happens |
|---|---|---|
| Online assessment (some candidates) | ~60 min | One long, multi-part HackerRank problem, often before any recruiter call; usually a 7-14 day window |
| Recruiter screen | ~30 min | Background, interests, location |
| Technical screen | 45-60 min | Practical multi-part coding, not LeetCode-style. HackerRank, CoderPad or your own IDE |
| Onsite (virtual) | ~5 × 1 h | Coding, Bug Bash, Integration, System design, Experience & Goals (hiring manager). Some 2026 loops add or swap in AI-assisted programming |
| Debrief, review team, references, offer | varies | The review team confirms hire and level; references come after the loop |

Sources: [Aced, Stripe guide, 2026](https://www.aced.io/guides/stripe-software-engineer-interview) {M}, [DG Learning, Jun 2026](https://dglearning.substack.com/p/inside-the-stripe-2026-interview) {M}, [interviewing.io](https://interviewing.io/stripe-interview-questions) {M}, [Stripe candidate resource, Jun 2025](https://docs.google.com/document/d/1zvJkO2c7GzukHG-_oqc5wbOLajpuh5FjbmZPcZPU1o0/export?format=pdf) {H} {outdated}. Round types are well agreed; the mix changes by team and level.

**Formats to prepare for:**
- **Bug Bash (Bug Squash):** an unfamiliar repo with failing tests or a reported issue, 45-60 minutes, and you run the tests. A Nov 2026 senior candidate got a Flow-to-TypeScript repo, a failing Jest suite and three bugs ([PracHub, Nov 2026](https://prachub.com/interview-experiences/stripe-senior-software-engineer-interview-experience-five-one-hour-rounds-with-ai-coding-and-a-bug-bash) {L}).
- **Integration:** wire up an existing API or library in a real repo, with docs and web search allowed. Candidates for the Integrations org may skip it ([interviewing.io](https://interviewing.io/stripe-interview-questions) {M}).
- **AI-assisted programming (2026):** HackerRank with an AI assistant; the interviewer can follow your chat live. One candidate heard about the switch only shortly before ([PracHub, Nov 2026](https://prachub.com/resources/stripe-ai-coding-interview-how-the-round-works-and-how-to-prepare) {L}). How to run it: [AI-assisted coding](#/ai/ai-coding).

## How Stripe scores each round {#scoring}

| Round | What they look for |
|---|---|
| Coding | Clean, working code for a practical multi-part problem. Tests and edge cases beat clever algorithms |
| Bug Bash | Reading unfamiliar code fast, forming hypotheses, using the debugger and tests, narrating as you go |
| Integration | Reading docs, HTTP calls, error handling and retries in a real dev environment |
| AI-assisted | Steering the tool, checking its output, still owning the design; Aced adds architecture, testing and optimisation ([Aced, 2026](https://www.aced.io/guides/stripe-software-engineer-interview) {M}) |
| System design | Reliability first: idempotency, delivery guarantees, consistency, ledgers, retries; API design often in scope |
| Experience & Goals | Past projects, decisions, ownership, cross-team work, judged against the operating principles |

Sources: [DG Learning, Jun 2026](https://dglearning.substack.com/p/inside-the-stripe-2026-interview) {M}, [interviewing.io](https://interviewing.io/stripe-interview-questions) {M}, [Stripe: How we operate](https://stripe.com/jobs/culture) {H}.

## Reported Stripe themes {#themes}

Themes only, all anecdotal. Don't memorise: follow-ups change.

| Round | Theme | Source |
|---|---|---|
| Coding | Rate limiter; masking card numbers in logs; simple access control (IAM) | [interviewing.io](https://interviewing.io/stripe-interview-questions) {M} |
| Coding | Parsing messy transaction data; currency conversion as a graph | [DG Learning, Jun 2026](https://dglearning.substack.com/p/inside-the-stripe-2026-interview) {L} |
| AI-assisted | A rule parser (senior, Nov 2026) | [PracHub, Nov 2026](https://prachub.com/interview-experiences/stripe-senior-software-engineer-interview-experience-five-one-hour-rounds-with-ai-coding-and-a-bug-bash) {L} |
| Integration | Request replay with de-duplication: normalise JSON payloads, replay each unique request once | [TechPrep, read Dec 2026](https://www.techprep.app/companies/stripe/rounds/integration) {L} |
| System design | Promo codes at checkout plus a get-coupons API (senior, Nov 2026) | [PracHub, Nov 2026](https://prachub.com/interview-experiences/stripe-senior-software-engineer-interview-experience-five-one-hour-rounds-with-ai-coding-and-a-bug-bash) {L} |
| System design | Webhook delivery; distributed ledger | [DG Learning, Jun 2026](https://dglearning.substack.com/p/inside-the-stripe-2026-interview) {L} |

## Stripe AI-tool policy {#ai}

- **Default: no AI.** No AI assistants or copilots "unless otherwise agreed in writing"; using them may disqualify you ([Stripe candidate resource, Jun 2025](https://docs.google.com/document/d/1zvJkO2c7GzukHG-_oqc5wbOLajpuh5FjbmZPcZPU1o0/export?format=pdf) {H} {outdated}).
- **The exception is the AI-assisted round:** HackerRank's assistant, with internet access, and the chat is visible to the interviewer ([PracHub, Nov 2026](https://prachub.com/resources/stripe-ai-coding-interview-how-the-round-works-and-how-to-prepare) {L}).
- **Per round:** library and syntax lookups are allowed in Integration; AI is not allowed in Bug Bash, and whether web search is allowed there is unclear ([Aced, 2026](https://www.aced.io/guides/stripe-software-engineer-interview) {M}, [Educative, read Dec 2026](https://www.educative.io/interview/companies/stripe/debugging-interview) {M}). So practise Bug Bash and Integration without AI.
- Every target side by side: [AI policy at your targets](#/ai/policy).

## Stripe in India and London {#location}

- **Bengaluru** hires backend and infra engineers. An open Dec 2026 posting (Financial Business Insights, Infrastructure & Corporate Tech) asks for 8+ years designing and running large-scale APIs, a marker of the senior India bar ([Stripe Bengaluru posting](https://stripe.com/careers/listing/software-engineer-financial-business-insights/7543868) {H}).
- **Some Bengaluru loops look shorter:** online assessment, coding, AI-assisted coding plus a bug fix, then a manager chat ([Glassdoor, Bengaluru entry, read Dec 2026](https://www.glassdoor.com/Interview/Stripe-Software-Engineer-Interview-Questions-EI_IE671932.0,6_KO7,24.htm) {L}).
- **Dublin, not London, is the UK-side move.** The Dublin HQ, one of Stripe's two global headquarters, opened in Oct 2025 to house expanding engineering teams ([RTÉ, Oct 2025](https://www.rte.ie/news/business/2025/1009/1537731-stripe-opens-its-new-dublin-headquarters) {M}). No London engineering loop reports were found.
- **AMER/EMEA hires** are hybrid if they live within 35 miles (56 km) of an office, otherwise remote. Interviews are language-agnostic; the backend is mostly Ruby, Python and Java ([Stripe candidate resource, Jun 2025](https://docs.google.com/document/d/1zvJkO2c7GzukHG-_oqc5wbOLajpuh5FjbmZPcZPU1o0/export?format=pdf) {H} {outdated}).

## Stripe timeline {#timeline}

- **Stripe's own figure: about 4 weeks** on average ([Stripe candidate resource, Jun 2025](https://docs.google.com/document/d/1zvJkO2c7GzukHG-_oqc5wbOLajpuh5FjbmZPcZPU1o0/export?format=pdf) {H} {outdated}).
- **Third-party range: 2-8 weeks.** interviewing.io says about 6 weeks, 2 with a referral ([interviewing.io](https://interviewing.io/stripe-interview-questions) {M}); DG Learning says 4-8 weeks from recruiter screen to decision ([DG Learning, Jun 2026](https://dglearning.substack.com/p/inside-the-stripe-2026-interview) {M}).
- **References come after the loop,** so line them up before the onsite, especially on an Indian notice period {ours}. Timing offers together: [Timing](#/compensation/timing).

## Before the Stripe loop {#before}

- Read a few posts on [Stripe's engineering blog](https://stripe.dev/blog/topic/engineering) {H}. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).
- The three Stripe posts to read first are already on System design: idempotency and rate limiters in [Core concepts](#/system-design/concepts), Ledger in [Payments and ledgers](#/system-design/payments).

## Stripe recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Stripe notes from your doc {#from-doc}

Stripe is on your target list {doc}. Your doc's practice links live on [Coding](#/coding/resources), [LLD](#/lld/resources) and [System design](#/system-design/resources), and your negotiation rules on [Compensation](#/compensation/rules).

<details class="more"><summary>Considered and left out (5)</summary>

- **Pay figures (Levels.fyi US average for L3).** Pay has one home: [Compensation](#/compensation/pay).
- **Staff (L4+) presentation round,** which replaces Integration. Not expected at L3.
- **A 2025 Glassdoor report of REST calls to a provided server.** Same theme as the newer Integration rows.
- **Named Bengaluru teams (Payments & Risk, Core Technology, Internal Systems).** The postings behind them closed or were renamed by Dec 2026.
- **Stripe's original Dublin hub blog post and the "first hub outside the US" claim.** Superseded by the Oct 2025 HQ report, which doesn't repeat it.

</details>
