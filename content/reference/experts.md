> [!INTERVIEW]
> - **Two calls on this page change how you prep:** propose 2-3 deep dives with a reason each and let the interviewer redirect, and keep practising algorithms, because every company covered still tests them ([disagreements](#/experts/disagree)) {ours}.
> - **Found a "new" prep resource?** Check the [left-out list](#/experts/left-out) first. Most finds were already on the site or fell below the trust bar {ours}.

> [!JOB]
> - **Staff-level reading is for the job, not the loop:** skip Larson's staff archetypes and Books B11 during prep. Read B11 ch. 5-6 the first time you lead a cross-team project {ours}.
> - **Vet work sources with the same bar:** a public track record you can check, and vendor figures read as a rough guide {ours}.

> [!TLDR]
> - **Who to trust, by topic:** the Books B1 authors for coding practice, Hello Interview and Xu for design, Huynh for behavioral level, Lerner for postponing and the number question, Anthropic and OpenAI for evals and agents {ours}.
> - **interviewing.io and Hello Interview sell prep.** Treat their figures as a rough guide.
> - **Four sources sit below the trust bar on merit:** Jordan has no life for depth on databases and stream processing, codeKarle for end-to-end product walkthroughs, RepoGym for bug-bash practice, designed-to-scale for animated lessons.
> - **Nine more disagreements are settled on the page each one changes** ([list](#/experts/disagree)).

## How this site is curated {#how-we-curate}

- **Who it's for:** engineers preparing for senior roles at large tech companies, roughly Google L5 or Meta E5.
- **Scope:** full guides for 23 large companies; [every company that pays well and hires in Bengaluru](#/bengaluru); [expected salaries](#/salaries) by level in Bengaluru and Europe; and [relocating to Europe](#/europe-relocation). Location notes cover India, the UK and the US where sources exist.
- **How sources are rated:** each source carries a confidence badge (H, M or L). Labels mark our synthesis, vendor data and facts that may be outdated. Each need gets one best resource.
- **Freshness:** every page shows the date it was last checked.
- **Mistakes:** report them via [GitHub issues](https://github.com/tanmaysule/interview-prep/issues) {H}.

## Who we trust, and why {#trusted}

**The trust bar:**
1. **A public track record you can check:** wrote a standard interview book, ran interviews at a large company, or maintains a widely adopted open guide.
2. **Data from companies that sell prep is labelled** {vendor} and treated as a rough guide.
3. **Paywalled parts aren't used.** Credentials are what the person or company states publicly {ours}.

| Expert | Track record | What we use them for | Source |
|---|---|---|---|
| Mike Mroczka and Nil Mamano | Books B1 co-authors. Mroczka: about 4 years at Google. Mamano: ex-Google, PhD in algorithms | [MIKE when stuck](#/coding/when-stuck), [postmortem log and bug list](#/study-plan/after-every-mock), [mixed-topic weeks](#/coding/plan) | [Mamano, Mar 2025](https://nilmamano.com/blog/problem-solving-bctci-style) {H} |
| Aline Lerner | Founder of interviewing.io, Books B1 co-author | [Postpone when not ready](#/study-plan/postpone), [the late-stage number script](#/compensation/no-number) | [Postpone post, read 2026-12-30](https://interviewing.io/blog/its-ok-to-postpone-your-interviews-if-youre-not-ready) {H} |
| interviewing.io data | About 100k interviews on its platform. Sells mocks | [5+ coding mocks](#/study-plan/mock-plan), [Hards after about 100 Mediums](#/coding/plan) | [Practice gap, read 2026-12-30](https://interviewing.io/blog/technical-interview-practice-gap) {M} {vendor} |
| Yangshun Tay | Ex-Meta Staff Engineer, author of Blind 75 and the Tech Interview Handbook | [Scoring mocks on 4 areas](#/study-plan/after-every-mock) | [Rubric page, Dec 2026](https://www.techinterviewhandbook.org/coding-interview-rubrics/) {H} |
| NeetCode (Navdeep Singh) | Ex-Google engineer, creator of NeetCode 150 | [The coding readiness gate](#/study-plan/gates) | [Lesson, Jul 2026](https://neetcode.io/courses/lessons/how-to-use-neetcode-effectively) {H} |
| Hello Interview (Evan King, Stefan Mai) | King: ex-Meta Staff Engineer and interviewer. Mai: 10+ years at Meta and Amazon, thousands of interviews. Sells prep | [Diagnose-first study order](#/system-design/study-order), [practice loop](#/study-plan/sd-practice-loop), [8 patterns](#/system-design/patterns), [default stack](#/system-design/default-stack), [simplified LLD notation](#/lld/whiteboard-ood) | [How to prepare, 2026](https://www.hellointerview.com/learn/system-design/in-a-hurry/how-to-prepare) {M} |
| Alex Xu | Founder of ByteByteGo, author of the system design interview books (Books B3) | [Check before estimating; confirm the design before deep dives](#/system-design/framework) | [Framework chapter, read 2026-12-30](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews) {H} |
| Martin Kleppmann | Cambridge associate professor, Books B2 co-author | [Free lectures for infra loops](#/system-design/resources) | [Course post, Nov 2020](https://martin.kleppmann.com/2020/11/18/distributed-systems-and-elliptic-curves.html) {H} |
| Donne Martin | Author of the System Design Primer, a widely adopted open guide on GitHub | [The engineering-blog line](#/stripe/before) on every company page | The Primer, linked on [System design](#/system-design/resources) |
| Arpit Bhayani | Ex-Google Staff Engineer (self-reported) | [Explain every box one level down](#/study-plan/sd-practice-loop) | [Note, Aug 2023](https://arpitbhayani.me/notes/system-design-is-not-about-drawing-boxes-you-need-to) {M} |
| Gaurav Chandak (workat.tech) | Ex-Flipkart and Microsoft | [UML is optional](#/lld/whiteboard-ood) | [How to ace machine coding, read 2026-12-30](https://workat.tech/machine-coding/article/how-to-ace-machine-coding-round-hi8lnpp8tlmo) {M} |
| Steve Huynh | 17 years at Amazon, Principal Engineer, nearly 1,000 interviews (about 600 as a Bar Raiser) | [Behavioral hours](#/study-plan/tracks), [the level check](#/behavioral/level-check) | [Pragmatic Engineer, Apr 2026](https://newsletter.pragmaticengineer.com/p/learnings-from-conducting-1000-interviews) {H} |
| Anthropic and OpenAI engineering guides | Model vendors; the guides draw on customers' production deployments | [pass^k, eval suites and when to split agents](#/ai/working-with-ai) | [Anthropic, Jan 2026](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) {H}; [OpenAI, Apr 2025](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) {H} |
| Jordan has no life; codeKarle | Credentials not checked to this bar. Kept for free long-form video the trusted sources don't offer: Jordan on databases, replication and stream processing; codeKarle on end-to-end product designs | [Depth videos for gap topics](#/system-design/resources) | Linked on [System design](#/system-design/resources) |
| RepoGym; designed-to-scale (credited to Dilum Sanjaya) | Credentials not checked to this bar: both are new, and RepoGym doesn't name who runs it. Kept because the trusted sources offer nothing like them for free: small repos with tests for bug-bash practice, and animated lessons you step through. Readers suggested both; we read sample problems and lessons first, Jan 2027 | [Bug bash practice](#/lld/resources), [the visual refresher fallback](#/system-design/resources) | Linked on [LLD](#/lld/resources) and [System design](#/system-design/resources) |

Negotiation experts (Haseeb Qureshi, Patrick McKenzie, Levels.fyi) are profiled on [Compensation](#/compensation); Husain and Shankar's evals work is on [AI](#/ai/working-with-ai).

## Where experts disagree {#disagree}

Nine disagreements live on the page they change: [Coding](#/coding/experts-disagree) (stuck time, Hards, problem count), [System design](#/system-design/experts-disagree) (estimation, product names, fundamentals first), [LLD](#/lld/disagree) (UML), [Compensation](#/compensation/disagree) (giving a number) and [AI](#/ai/disagree) (when to start evals).

| Question | Positions | Our call |
|---|---|---|
| Who picks the deep dives in system design? | Hello Interview: the senior candidate finds and leads them ([levels article, read 2026-12-30](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level) {M}). Xu: decide with the interviewer which parts to prioritise ([framework chapter](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews) {H}) | Propose 2-3 dives with a reason each, then ask if the interviewer wants a different focus ([Framework](#/system-design/framework)) {ours} |
| Should a senior engineer still practise algorithms? | Larson: many staff-plus engineers refuse to practise interview coding, as a personal boundary ([StaffEng, read 2026-12-30](https://staffeng.com/guides/interviewing-staff-plus-roles) {H}). Orosz, King and Mai: DSA rounds got harder in 2025, with complete, validated code expected ([Pragmatic Engineer, Apr 2025](https://newsletter.pragmaticengineer.com/p/the-reality-of-tech-interviews) {H}) | Yes: all 13 companies covered run coding rounds ([Coding](#/coding/at-your-targets)). Larson's stance is a staff-plus career choice, not a prep shortcut {ours} |

## What we left out {#left-out}

Don't re-add an item without new evidence. Books left out are on [Books](#/books).

<details class="more"><summary>Considered and left out (29)</summary>

| Item | Why it's out |
|---|---|
| Round habits: real code, test before saying "done", whiteboard spacing | The [45-minute plan](#/coding/round-plan) covers them. The "real code" tip was misattributed to Mroczka, who says to sketch the brute force in indented English |
| A "DP isn't optional" warning | The site never says DP is optional; [AtCoder DP](#/coding/atcoder-dp) is P0 |
| A box comparing problem counts | Coding already picks one main list. A table of counts invites list-hopping |
| A box comparing timelines | Context only. Coding already has 8-, 10- and 12-week versions |
| Watching recorded mocks | Passive, and the replay library has no pass/fail filter. Real mocks and self-scoring calibrate better |
| Six Books B1 reference sheets | They duplicate the pattern signals and the 45-minute plan. The one useful link is already in MIKE and the postmortem step |
| A Books B2 edition correction | Nothing to fix: the site already gives the Mar 2026 edition and says to read by topic |
| Other Xu Vol 2 chapters | Hello Interview's free breakdowns on the site cover them. Only ch. 9 stays (Books B3) |
| Negotiation tactics: negotiate once, competing offers, conditional close, which levers move, exploding offers, email-first, cost of labour, levelling | Already on [Compensation](#/compensation) |
| Benchmarking on tier-3 pay data | Orosz doesn't recommend it. Compensation already uses company, level and city data |
| Tailoring stories per company and interviewer | The story card already names the company values each story fits. Per-interviewer tailoring is too minor |
| Front-load impact; "think defensively" | Already in the [story format](#/behavioral/format) and [red flags](#/behavioral/red-flags) |
| Larson's "debug the loop" questions | The recruiter questions are on [Hiring process](#/hiring/recruiter-screen) |
| Referrals over cold applications in 2026 | The evidence is anecdotal quotes. Referrals are already on [Referrals and resume](#/resume/referrals) |
| Willison's "prove the code works" | The [AI-assisted coding round](#/ai/ai-coding) already drills it |
| A "How do you use AI at work?" answer | The skeleton is already on [Behavioral](#/behavioral/ai-at-work) |
| OpenAI's tool risk ratings | [AI](#/ai/working-with-ai) already has risk tiers and a human fallback |
| Eugene Yan's data-literacy stories | Written for hiring ML and AI engineers, not senior backend |
| Husain and Shankar's trace counts | [AI](#/ai/working-with-ai) already covers error analysis and judges checked against human labels |
| A reading plan for Chip Huyen's book | Our pick, not hers. Shorter free sources cover the need |
| Striver A2Z; Coding Interview University | Beginner courses that take months |
| Full passes of Grind 75 or NeetCode 150/250 | They overlap the main list. Use them only as a final checklist |
| LeetCode contests | No meaningful link to interview results in interviewing.io's data {vendor} |
| Paid Grokking courses (DesignGurus, Educative); InterviewReady; Arpit's Masterclass | Same core content as the free sources on the site |
| Larson's staff archetypes; Books B11 for interview prep | About doing a staff job, not passing a senior loop. Books B11 is in for the job only, ch. 5-6 |
| Tech Interview Handbook negotiation pages | They match Haseeb's ten rules, already on [Compensation](#/compensation/rules) |
| Hello Interview's coding guide; prep-company blogs such as Exponent | The coding guide names no author or credentials, so Hello Interview is trusted for design only. Prep-company blogs fall below the trust bar |
| Paywalled Pragmatic Engineer sections; dollar-gain claims from negotiation services | Unreadable, or marketing |
| Unverified claims: BCtCI's "nearly 15% on being stuck", Meta's "40% → 71%" pass rate, Gaurav Sen's employment history | Not confirmed on a primary page. Don't cite them |

</details>
