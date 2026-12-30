> [!INTERVIEW]
> - Target **G9 (Senior)**, the old "L5". The G number is the old L number plus 4, so don't confuse G7 (entry) with the old L7 ([Rora, Oct 2022](https://teamrora.com/post/airbnb-salary-negotiation) {M} {outdated}; [DesignGurus, Oct 2026](https://www.designgurus.io/blog/airbnb-software-engineer-levels) {M}). Airbnb publishes no level matrix, so confirm with the recruiter ([level mapping](#/compensation/levels)).
> - The G9 bar is cross-team scope in the experience deep dive. Senior loops have fewer coding rounds and often two design rounds, and values feedback can override strong technical scores ([Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {M}).

> [!JOB]
> - **After you join:** a leveling committee sets your level, then you meet 1-4 hiring managers in team match ([Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {M}). Questions to ask: [Team matching](#/hiring/team-matching).
> - **Equity:** public stock, front-loaded 35/30/20/15, reported to vest quarterly ([levels.fyi, read Dec 2026](https://www.levels.fyi/companies/airbnb/salaries/software-engineer) {M}). Compare offers year by year ([Comparing offers](#/compensation/compare)).
> - **"Live and work anywhere":** you can work anywhere regulations allow, but Airbnb can only hire where it has registered entities ([Airbnb Careers, read Dec 2026](https://careers.airbnb.com/) {H}).

<div data-widget="loop"></div>

## Airbnb at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** G9 figures for Bengaluru and the US are on [Compensation](#/compensation/pay).

## Top 5 Airbnb tips {#tips}

1. **Practise long, implementation-heavy problems to fully running code** in 45-60 minutes on CoderPad, with your own tests. One India candidate: "45 min for the implementation is what makes it difficult" ([Aced experiences, May 2026](https://www.aced.io/guides/airbnb-software-engineer-interview/experiences) {L}).
2. **Practise code review against the clock.** Skim every PR first, list bugs by severity (logic and security first, style last), explain each fix, and save enough time for the biggest PR ([review order](#/code-review/order)). Few other companies run this round, so it's easy to under-prepare {ours}.
3. **Master marketplace design:** availability without double-booking, idempotent payments, search ranking, consistency under concurrency ([Payments and ledgers](#/system-design/payments)).
4. **Prepare 2 stories per core value,** especially "Be a Host" and "Champion the Mission", told without jargon: values interviews are often run by non-engineers ([interviewing.io, 2024](https://interviewing.io/airbnb-interview-questions) {M} {outdated}).
5. **Pick one deep-dive project with cross-team scope,** the G9 bar. Cover experiments, an incident and measurable results ([Past-project deep dive](#/system-design/past-project)).

## The Airbnb loop {#loop}

| Stage | What happens | Source |
|---|---|---|
| Recruiter screen, ~30 min | Background, "why Airbnb", how you've shown the core values | [Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {M} |
| Hiring-manager screen, 30-45 min | Some teams only: past projects and an incident you owned | same |
| Phone screen, 45-60 min | CoderPad, any language. **Code must run**; pseudocode isn't accepted | same |
| System design screen, ~60 min | Senior loops; video call with Miro or Excalidraw | [Hello Interview G9, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M} |
| Coding, 1-2 × 60 min | Fewer at senior level | [Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {M} |
| Code review, 45-60 min | About 3 prepared PRs, usually Python or Java: find the real bugs and rank them by severity. Hello Interview describes one code sample instead. It replaced the second coding round in 2024 | same; [Hello Interview G9, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M} |
| System design, 1-2 × 60-75 min | Marketplace-style problems | [Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {M} |
| Experience deep dive, ~60 min | A project you led end to end, including experiments and incidents | same |
| Core values, 2+ × 30-60 min | With people outside the hiring team. Hello Interview describes one ~30-min behavioral round instead | same; [Hello Interview G9, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M} |

## How Airbnb scores each round {#scoring}

- **Coding:** working, runnable code and testing as you go. Problems come dressed as booking or listing scenarios, and the difficulty is usually in the implementation, not a trick ([techinterview.org, Jul 2026](https://www.techinterview.org/post/3233476842/airbnb-interview-guide/) {L}). Interviewers add requirements as you go, and you needn't fully solve the problem ([Hello Interview G9, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M}).
- **Code review:** the bugs you find (logic and security), the quality of your feedback, and how you rank severity ([techinterview.org, Jul 2026](https://www.techinterview.org/post/3233476842/airbnb-interview-guide/) {L}).
- **System design:** scoping a vague prompt, consistency trade-offs, race conditions such as double-booking, idempotent payments (same source).
- **Core values:** Champion the Mission, Be a Host, Embrace the Adventure, Be a Cereal Entrepreneur ([Life at Airbnb, read Dec 2026](https://careers.airbnb.com/life-at-airbnb/) {H}).

## Reported Airbnb themes {#themes}

Themes only. Practise the pattern, not the exact problem.

| Round | Themes | Source |
|---|---|---|
| Coding, senior list | Maximum Candies You Can Get from Boxes, Design Excel Sum Formula, Maximum Profit in Job Scheduling, a URL query-string parser, a payment management system; one candidate had one Hard per coding round | [Hello Interview G9, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M} |
| Coding | Medium-hard, with lots of DP | [techinterview.org, Jul 2026](https://www.techinterview.org/post/3233476842/airbnb-interview-guide/) {L} |
| Code review | About 3 PRs seeded with logic and security bugs. The common failure is going deep on early PRs and running out of time on the big last one; one senior candidate was rejected for exactly that | [Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {M}; [Blind, undated](https://www.teamblind.com/post/airbnb-senior-swe-full-loop-experience-need-a-reality-check-se6pwt8c) {L} |
| System design | Search, availability without double-booking, idempotent payments, booking; Staff adds multi-region and multi-tenant | same |
| System design, senior list | Notification system, reservation system, booking waitlist, chat, job scheduler | [Hello Interview G9, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M} |
| Deep dive | A high-impact project you led: complexity, key decisions, experiments, incidents | [Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {M} |

## Airbnb AI-tool policy {#ai}

- **Default:** Airbnb has published no candidate AI policy. Live coding is reported without AI, and the OA is proctored with AI banned. Some US onsites may include an "AI coding interview" of unknown format ([Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {L}).
- **For you:** prepare the loop without AI and ask about each round ([AI policy](#/ai/policy)) {ours}.

## Airbnb in India and London {#location}

- **India:** 2026 Bangalore postings covered senior and staff roles in Trust & Safety, Guest & Host, BizTech (including AI products) and Payments. They had closed by 2026-12-30; check [Airbnb Careers, read Dec 2026](https://careers.airbnb.com/) {H}.
- **India team size:** small next to Google, Microsoft or Uber, so openings are fewer but less crowded {ours}.
- **London:** no 2025-2026 source on Airbnb engineering hiring in London was found.

## Airbnb timeline {#timeline}

- **About 3-8 weeks** from recruiter call to decision ([Educative, Dec 2026](https://www.educative.io/interview/companies/airbnb/software-engineer) {M}). Other guides say 3-5 weeks ([techinterview.org, Jul 2026](https://www.techinterview.org/post/3233476842/airbnb-interview-guide/) {L}) and 2-5 weeks for G9 ([Hello Interview G9, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M}).
- **After the onsite:** a decision usually in 3-7 days, the offer about a week after team match, and no detailed feedback if rejected (Educative, above).

## Before the Airbnb loop {#before}

- Read a few posts on the [Airbnb Tech Blog, checked Dec 2026](https://airbnb.tech/blog/) {H}. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).

## Airbnb recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Airbnb notes from your doc {#from-doc}

Airbnb is on your target list {doc}. The hotel-booking design video from your doc is direct practice for Airbnb's reservation and double-booking prompts: [System design resources](#/system-design/resources). Company tag lists: [Coding resources](#/coding/resources).

<details class="more"><summary>Considered and left out (4)</summary>

- **Pay figures:** Compensation is their one home.
- **interviewing.io's 2024 Airbnb question list:** dated, and it doesn't mention code review. The design prompts it lists (cache, voting, trending topics) are covered on System design.
- **A Glassdoor report of a LeetCode-hard BFS maze:** review and date not verified.
- **An LLD round where you write `main` yourself:** one low-confidence report. It sits in the [LLD company table](#/lld/targets).

</details>
