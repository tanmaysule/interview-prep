> [!INTERVIEW]
> - Target **E5**. E5 and E6 run almost the same loop, but E6 adds a second design round. The recruiter call sets the level you're judged against; the committee sets the final one ([Prepfully, Oct 2026](https://prepfully.com/interview-guides/meta-software-engineer) {M}).
> - Trap: a weak behavioral or design round drops E5 to E4. Design is "almost always the biggest driver" of the level decision (same source; [Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M}). How to contest it: [Down-levels](#/compensation/down-level).

> [!JOB]
> - **After you join:** team match comes after the loop, so you pick your team only once you've passed ([Hello Interview Meta E3 guide, 2026](https://www.hellointerview.com/guides/meta/e3) {M}). Questions to ask each manager: [Team matching](#/hiring/team-matching).
> - **Reviews:** the 2026 "Checkpoint" system has 4 ratings with a predicted spread of about 20/70/7/3, and two cycles and bonus payouts a year ([Fortune citing Business Insider, Jan 2026](https://fortune.com/2026/01/13/meta-is-changing-its-performance-review-to-reward-output-over-effort-taking-a-page-from-amazon-and-x) {M}). Keep written evidence of impact from week one ([Reviews and promo](#/reviews-promo)).
> - **Equity:** public stock, 25/25/25/25 vesting, reported quarterly with no cliff ([levels.fyi E5, read Dec 2026](https://www.levels.fyi/companies/meta/salaries/software-engineer/levels/e5) {M}). Refreshers were cut about 10% in 2025 and about 5% in 2026 ([Irish Times, Feb 2026](https://www.irishtimes.com/business/2026/02/20/meta-cuts-staff-stock-awards-for-a-second-straight-year) {M}).

<div data-widget="loop"></div>

## Meta at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** E5 figures for Bengaluru, London and the US are on [Compensation](#/compensation/pay).

## Top 5 Meta tips {#tips}

1. **Drill Meta's most-asked list until it's fast.** You get about 35 minutes for two problems and can't run code ([Meta prep post, 2022](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/) {H} {outdated}). Lists and drills: [Coding](#/coding/at-your-targets).
2. **Practise the AI-enabled round on purpose.** Ask the recruiter for the CoderPad practice environment, then run the 60-minute workflow on [AI-assisted coding](#/ai/ai-coding), with and without the assistant.
3. **Practise design in Mermaid inside CoderPad, with the assistant open.** That is the official format now, not a whiteboard ([Meta hiring process, read 2026-12-30](https://www.metacareers.com/hiring-process/) {H}).
4. **Prepare two stories per behavioral area, each with clearly individual impact,** plus one on using AI safely at work. Behavioral sets the level at E5 ([Behavioral](#/behavioral)).
5. **Ask for the Infra (system design) track** as a backend engineer. The recruiter usually picks your design variant, and product architecture leans on APIs and user flows ([Prepfully, Oct 2026](https://prepfully.com/interview-guides/meta-software-engineer) {M}) {ours}.

## The Meta loop {#loop}

| Stage | What happens | Source |
|---|---|---|
| Recruiter call, ~30 min | Sets your level and track (Infra or Product) | [Prepfully, Oct 2026](https://prepfully.com/interview-guides/meta-software-engineer) {M} |
| Online assessment, ~90 min (reported) | CodeSignal, video- and mic-proctored, no AI. One problem in four unlocking stages (such as a key-value store: get/set, then TTL, point-in-time queries, deletion); most don't finish. Some early-career 2026 candidates got four unrelated easy or medium problems instead. Not on Meta's own page | [Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M}; [Hello Interview Meta E3 guide, 2026](https://www.hellointerview.com/guides/meta/e3) {M} |
| Technical screen, 45 min | CoderPad, **can't run code**: about 5 min intro, 35 min on two problems, 5 min for your questions | [Meta prep post, 2022](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/) {H} {outdated} |
| Coding, 45 min | Classic LeetCode-style round, no AI | [Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M} |
| AI-enabled coding, 60 min | CoderPad with a built-in assistant; replaced one coding round from October 2025. In 5 of 35 reports in one 2026 bank, both coding rounds were AI-enabled. Ask | [Hello Interview, read Dec 2026](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M}; [PracHub, Nov 2026](https://prachub.com/resources/meta-ai-coding-interview) {L} |
| Design, 45 min | System design (Infra) or product architecture (Product), in CoderPad with Mermaid and the same assistant | [Meta hiring process, read 2026-12-30](https://www.metacareers.com/hiring-process/) {H} |
| Behavioral, 45 min | Run by the loop lead, who combines all feedback and makes the hire recommendation | [Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M} |
| Committee, then team match | Team match follows the loop | [Hello Interview Meta E3 guide, 2026](https://www.hellointerview.com/guides/meta/e3) {M} |

## How Meta scores each round {#scoring}

- **Coding:** problem solving, clean and correct code, testing by hand, communication. Meta's advice: practise in a plain editor without highlighting or autocomplete, under time pressure, and find your own bugs before the interviewer does ([Meta prep post, 2022](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/) {H} {outdated}).
- **AI-enabled coding:** the same four areas, where verification means running often, checking AI output and testing edge cases ([Hello Interview, read Dec 2026](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M}). Meta grades how you split the work, check the output and catch its mistakes, not your prompt wording ([Hello Interview Meta E3 guide, 2026](https://www.hellointerview.com/guides/meta/e3) {M}).
- **Design:** start from requirements (scale, latency, storage), explore trade-offs, and spend time on the hard parts ([Meta prep post, 2022](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/) {H} {outdated}).
- **Behavioral:** five areas: resolving conflicts, driving results, embracing ambiguity, growing continuously, communicating effectively. Interviewers dig for your individual part ([Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M}).

## Reported Meta themes {#themes}

Themes only. Practise the pattern, not the exact problem.

| Round | Themes | Source |
|---|---|---|
| Coding, senior list | Minimum Remove to Make Valid Parentheses, Binary Tree Vertical Order Traversal, Basic Calculator II, Kth Largest Element, Valid Word Abbreviation | [Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M} |
| Coding, onsite | Harder DP, graphs, tricky trees; constraints added mid-solution | [Hello Interview Meta E3 guide, 2026](https://www.hellointerview.com/guides/meta/e3) {M} |
| AI-enabled coding | A multi-file codebase you didn't write: fix a bug, build the core feature (such as BFS maze navigation), optimise for larger inputs. Phase-by-phase play: [AI-assisted coding](#/ai/ai-coding) | [Hello Interview, read Dec 2026](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M} |
| Product architecture | Design LeetCode, a "Top K songs" widget, a price-drop tracker, Instagram auctions, ticket booking | [Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M} |
| System design | Ad click aggregator, game leaderboard, ticket booking, top-K system | same |
| Behavioral | Conflict with a coworker, proudest project, tough feedback, changing requirements, plus at least one AI question (shipping faster with AI, using it safely, keeping up) | same; [Hello Interview Meta E3 guide, 2026](https://www.hellointerview.com/guides/meta/e3) {M} |

## Meta AI-tool policy {#ai}

- **Official (read 2026-12-30):** select roles include an authorized assistant in CoderPad, and candidates are "expected to use this AI assistant". No outside AI tools are allowed; design interviews use the assistant too, with Mermaid. The model menu offers Claude, ChatGPT, Gemini and Meta models ([Meta hiring process, read Dec 2026](https://www.metacareers.com/hiring-process/) {H}).
- **The environment (reported):** three panels (files, editor, AI chat). The AI reads the project files but can't edit them, and candidates found it less helpful than in practice ([Hello Interview, read Dec 2026](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M}).
- **For you:** this is the loop where AI practice pays most {ours}. Cross-company rules: [AI policy](#/ai/policy).

## Meta in India and London {#location}

- **London:** Meta's largest engineering hub outside the US in 2022, with 4,000+ staff; King's Cross holds Instagram, Reality Labs and Ads teams ([Meta Newsroom, Mar 2022](https://about.fb.com/news/2022/03/the-prince-of-wales-and-the-duchess-of-cornwall-are-officially-opening-metas-london-kings-cross-offices/) {H} {outdated}). No newer headcount was found.
- **India:** in February 2025 Meta had 41 open Bengaluru roles and was hiring a director to build an India engineering team; a spokesperson called it a "small number" of roles ([TechCrunch, Feb 2025](https://techcrunch.com/2025/02/21/despite-recent-layoffs-meta-is-expanding-in-india) {M} {outdated}). Expect E5 roles in India to be scarce; London or relocation is the realistic path {ours}.

## Meta timeline {#timeline}

- **3-4 weeks** for the E5 interviews at best ([Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M}); **4-12 weeks** end to end with team match ([Hello Interview Meta E3 guide, 2026](https://www.hellointerview.com/guides/meta/e3) {M}).
- Meta sets no fixed timeline and asks you to tell the recruiter about competing deadlines ([Meta hiring process, read Dec 2026](https://www.metacareers.com/hiring-process/) {H}). Start Meta early, alongside Google ([Timing](#/compensation/timing)).

## Before the Meta loop {#before}

- Read a few posts on [Engineering at Meta, checked Dec 2026](https://engineering.fb.com/) {H}. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).

## Meta recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Meta notes from your doc {#from-doc}

Meta is on your target list {doc}. Hello Interview's YouTube walkthroughs (from your doc) match Meta's design prompts: [System design resources](#/system-design/resources). Company tag lists: [Coding resources](#/coding/resources).

<details class="more"><summary>Considered and left out (5)</summary>

- **Pay figures:** Compensation is their one home.
- **The July 2025 internal announcement and older "AI use is optional" wording:** superseded by Meta's current official page.
- **The 1point3acres OA thread:** login-walled, not read.
- **A Blind post saying Infra design questions are "standard":** one report, and it adds nothing beyond the themes above.
- **Hello Interview's junior question list:** it overlaps the senior list.

</details>
