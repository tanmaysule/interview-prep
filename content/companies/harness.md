> [!INTERVIEW]
> - **Target Senior Software Engineer II.** The ladder runs SE I, SE II, Senior SE I, Senior SE II, Staff, Principal ([Levels.fyi, Harness India, read Dec 2026](https://www.levels.fyi/company/Harness/salaries/Software-Engineer/) {M}). Aim for Staff only with 10+ years and a strong design record; the mapping is ours {ours}. Cross-company mapping: [Level mapping](#/compensation/levels).
> - **Level trap:** Senior SE I is one step below the target, with a clear pay gap in the same Levels.fyi data ([Senior pay](#/compensation/pay)). Settle Senior I vs Senior II before discussing money.

> [!JOB]
> - **After you join: smaller and riskier than your other targets.** Harness is private: after merging with Traceable, it raised at a $5.5B valuation in Dec 2025, including a $40M employee tender ([TechCrunch, Dec 2025](https://techcrunch.com/2025/12/11/harness-hits-5-5b-valuation-with-240m-to-automate-ais-after-code-gap) {M}). Equity: [Private stock](#/compensation/private).
> - **1,200+ employees in 14 offices** ([Harness India candidate guide, read Dec 2026](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H}). You prefer established MNCs, so weigh this.
> - **India teams** work on Software Delivery (CI/CD), Security Testing, Runtime Protection and Cost Management ([Harness India candidate guide](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H}). Tip 2's CI/CD domain doubles as onboarding: [Rollouts](#/rollouts).

<div data-widget="loop"></div>

## Harness at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** Harness Senior SE I and II figures for Bengaluru (US: Senior I only) are on [Compensation](#/compensation/pay).

## Top 5 Harness tips {#tips}

1. **Do 90-minute machine-coding drills** (runnable, modular): task scheduler with delayed and recurring jobs, elevator, thread-safe parking lot, rate limiter, in-memory pub/sub {ours}. Method: [Machine coding](#/lld/machine-coding).
2. **Learn the CI/CD domain:** pipelines as DAGs, build caching, artefact stores, canary and blue-green deploys, rollback, feature flags, policy-as-code (OPA), GitOps. It makes HLD and "why Harness" much easier {ours}.
3. **Practise the existing-codebase task.** Clone a mid-size open-source Go or Java service, add a feature that follows its patterns, then fix a planted bug while narrating the root cause. Do it once with an AI assistant and once without {ours}. Method: [AI-assisted coding](#/ai/ai-coding).
4. **Prepare a project retrospective in the official format** (stage 4 below). The guide asks about challenges and disagreements, so include a real setback ([Harness India candidate guide](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H}). Structure: [Past-project deep dive](#/system-design/past-project).
5. **For backend roles, brush up Java and Spring Boot basics** (one India backend loop had a short in-office round on them before coding), plus Java collections, basic concurrency and tree and interval DSA ([GitRanks, checked Dec 2026](https://gitranks.com/interviews/harness/software-engineer-india) {L}).

## The Harness loop {#loop}

**Official (India engineering candidate guide):** six stages; order varies by role and level, and no durations are given ([Harness India candidate guide](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H}).

| Stage | What it assesses (summarised) |
|---|---|
| 1. Initial conversation (HM or recruiter) | Background, motivation, role fit, ownership and growth |
| 2. Coding and problem solving (one or more) | Breaking problems down, complexity and trade-offs, clean code, explaining choices as follow-ups change the problem |
| 3. System and design | Structuring services, scalability and reliability, trade-offs, ambiguity and new constraints |
| 4. Project retrospective | A past project: problem, decisions, challenges, evolution, collaboration, disagreements, lessons |
| 5. **AI-based assessment** | Reading, changing and reasoning about an **existing codebase**: build a mental model, pick the right change, follow conventions, find root causes. Judgement, "not tool usage" |
| 6. Collaboration and leadership | Communication, cross-team work, disagreements; for senior roles, mentoring and technical leadership |

**What Bengaluru candidates report (2025-2026):** an HM or recruiter screen, 1-2 coding rounds of ~60 min (LeetCode Medium, sometimes Hard), an **LLD or machine-coding round (60-90 min)**, and a final ~1-hour manager round ([GitRanks](https://gitranks.com/interviews/harness/software-engineer-india) {L}).
- **HLD appears in some senior reports,** but GitRanks found no report confirming the design and project-review rounds in the guide.
- **Some rounds are in the office:** one backend candidate had quick Java and Spring Boot questions in person; a senior frontend hire had four technical rounds plus two in-office "fitment" talks with senior leaders ([Jointaro, Oct 2025](https://www.jointaro.com/interviews/companies/harness/experiences/senior-software-engineer-frontend-bengaluru-october-4-2025-accepted-offer-positive-e8e601a6/) {L}).
- **The AI-based assessment is official, but no candidate has described it yet** (rechecked Dec 2026).

## How Harness scores each round {#scoring}

| Round | What candidates say matters |
|---|---|
| DSA | Mostly Medium: arrays and strings, hash maps, stacks and queues, linked lists, recursion and backtracking, trees, plus Java collections and basic concurrency |
| LLD / machine coding | Clarifying requirements, clean class responsibilities, a working main flow, extensibility, sometimes thread safety. Some wrote a full program in 90 minutes; others did a 60-minute whiteboard design |
| HLD | CI/CD-style distributed systems, scalability, policy and governance |
| Leadership / HM | Past work, scenarios, sometimes a quick technical check (a basic CDN question in one report) |

Sources: [GitRanks](https://gitranks.com/interviews/harness/software-engineer-india) {L}, [Glassdoor, read Dec 2026](https://www.glassdoor.com/Interview/Harness-Interview-E1828521-RVW103198971.htm) {L}.

## Reported Harness themes {#themes}

| Round | Theme | Source |
|---|---|---|
| LLD (Dec 2025) | Async task processor that also schedules tasks at set times or intervals | [Glassdoor Bengaluru, read Dec 2026](https://www.glassdoor.com/Interview/Harness-Bangalore-Interview-Questions-EI_IE1828521.0,7_IL.8,17_IM1091.htm) {L} |
| LLD | Elevator system; thread-safe parking lot; abstracting SQL queries over several data stores regardless of dialect | [Glassdoor senior SWE, read Dec 2026](https://www.glassdoor.co.in/Interview/Harness-Senior-Software-Engineer-Interview-Questions-EI_IE1828521.0,7_KO8,32.htm) {L} |
| Machine coding (Jan 2026) | An e-commerce-like application | [interviewexperiences.in, read Dec 2026](https://interviewexperiences.in/company/harness/senior-software-engineer) {L} |
| DSA (2026) | Tree-based interval problem (Jan); "streaming ingredient" cooking-decision problem (Jul, rejected despite solving it); a hard round after the HM talk (Feb) | [interviewexperiences.in](https://interviewexperiences.in/company/harness/senior-software-engineer) {L}, [Glassdoor, read Dec 2026](https://www.glassdoor.com/Interview/Harness-Interview-E1828521-RVW103198971.htm) {L} |
| HLD | Design a CI/CD SaaS service | [Glassdoor, read Dec 2026](https://www.glassdoor.com/Interview/Harness-Interview-E1828521-RVW86920308.htm) {L} |

## Harness AI-tool policy {#ai}

- **The official guide has an AI-based assessment** but doesn't say which tools you may use, and it stresses judgement over tool use ([Harness India candidate guide](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H}).
- **For DSA, LLD and HLD there is no published rule.** Assume no AI unless told, and ask which tool the AI round uses {ours}. Every target side by side: [AI policy at your targets](#/ai/policy).

## Harness in India and London {#location}

- **Bengaluru is the main engineering hub outside the US;** most open engineering roles are posted there. In Dec 2025 Harness said it would hire "hundreds of engineers" in Bengaluru ([TechCrunch, Dec 2025](https://techcrunch.com/2025/12/11/harness-hits-5-5b-valuation-with-240m-to-automate-ais-after-code-gap) {M}).
- **UK:** London and Belfast offices are listed. In Dec 2026 all three open London roles were sales or services; Belfast may be the UK engineering option, so check postings ([Built In London, read Dec 2026](https://builtinlondon.uk/company/harness) {L}).
- **Recruitment scams:** real emails come only from the @harness.io domain ([Harness careers, read Dec 2026](https://harness.io/company/careers/?utm_id=1704975) {H}).

## Harness timeline {#timeline}

- **Highly variable:** from about 1 day (referral, SE II) to about 4 weeks or even 3 months ([Glassdoor SE II, read Dec 2026](https://www.glassdoor.ie/Interview/Harness-Software-Engineer-II-Interview-Questions-EI_IE1828521.0,7_KO8,28.htm) {L}). Harness publishes no timeline.
- **Chase silence early:** the one full senior-backend path on GitRanks (Bengaluru, Apr 2025) ended with no offer and no answer after the final round ([GitRanks](https://gitranks.com/interviews/harness/software-engineer-india) {L} {outdated}). Offer timing: [Timing](#/compensation/timing).

## Before the Harness loop {#before}

- Read a few posts on the [Harness engineering blog](https://www.harness.io/blog-categories/engineering-blog) {H}. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).

## Harness recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Harness notes from your doc {#from-doc}

Your target list spells it "Harnass" {doc}: it is Harness (harness.io), the AI software-delivery platform (CI/CD, feature flags, cloud cost, security testing). Your doc's machine-coding links live on [LLD](#/lld/resources), the DSA sheets on [Coding](#/coding/resources), and your negotiation rules on [Compensation](#/compensation/rules).

<details class="more"><summary>Considered and left out (4)</summary>

- **India pay figures (Levels.fyi averages).** One home: [Compensation](#/compensation/pay).
- **Expected ARR (~$250M in 2025) and the ~$5B merger valuation.** The Dec 2025 round supersedes them for valuing equity.
- **Per-stage durations.** The guide gives none, and reports are too few to average.
- **A generic Glassdoor list of HLD topics beyond CI/CD.** Covered by [System design](#/system-design).

</details>
