> [!INTERVIEW]
> - Target **L5 (Senior Software Engineer)**. Trap: a posting titled "Software Engineer III" is **L4**, mid-level ([levels.fyi L4, read Dec 2026](https://www.levels.fyi/companies/google/salaries/software-engineer/levels/l4) {M}). Ask which level you're slotted for before the loop ([level mapping](#/compensation/levels)).
> - The hiring committee and G&L weigh most in L5 vs L4, with system design close behind ([Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M}).

> [!JOB]
> - **After you join:** your team comes from team match, and a few approved candidates never match ([DG Learning, May 2026](https://dglearning.substack.com/p/inside-the-google-2026-loop-rounds) {L}). Treat each match call as a team choice ([Team matching](#/hiring/team-matching)).
> - **Reviews:** an April 2025 change let more people get "Outstanding Impact" and slightly trimmed the "Significant" and "Moderate Impact" multipliers ([HRKatha, Apr 2025](https://www.hrkatha.com/news/google-overhauls-performance-ratings-to-sharpen-focus-on-high-achievers/) {M} {outdated}). Ask your manager how the current cycle works ([Reviews and promo](#/reviews-promo)).
> - **Equity:** public stock. levels.fyi shows front-loaded 38/32/20/10 vesting; some 2026 guides say 33/33/22/12, so ask which applies ([levels.fyi, read Dec 2026](https://www.levels.fyi/companies/google/salaries/software-engineer) {M}).

<div data-widget="loop"></div>

## Google at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** L5 figures for Bengaluru, Hyderabad, London and the US are on [Compensation](#/compensation/pay).

## Top 5 Google tips {#tips}

1. **Drill variations, not just the standard problems.** Interviewers move the goalposts once you solve the main problem ([interviewing.io, read Dec 2026](https://interviewing.io/guides/hiring-process/google) {M}). Use the [follow-up drills](#/coding/follow-ups) and [AtCoder DP A-P](#/coding/atcoder-dp).
2. **Write compile-ready code without running it.** Phone screens have no code execution ([Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M}). Practise in a plain editor and dry-run your own tests out loud.
3. **Prepare L5 design for vague prompts.** Scope "distributed cache", "trending hashtags" or "global VM monitoring" yourself, lead with requirements and failure modes, and explain components from fundamentals ([45-minute framework](#/system-design/framework-45)).
4. **Prepare one past system you can defend in depth.** G&L now includes a technical discussion of a past design ([Entrepreneur, May 2026](https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews) {M}). Know its numbers, trade-offs and what you'd change ([Past-project deep dive](#/system-design/past-project)).
5. **Confirm L5 in writing, and ask about in-person and Gemini rounds,** before the loop. At the offer, contest an L4 decision before you negotiate pay ([Down-levels](#/compensation/down-level)).

## The Google loop {#loop}

| Stage | What happens | Source |
|---|---|---|
| Recruiter screen, ~30 min | Background and L5 fit; the recruiter's notes go to the panel | [Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M} |
| Phone screen, 1-2 × 45 min | Google Meet and a shared editor, **no code execution**, about one Medium each. Some 2026 L5 candidates had one coding screen swapped for a behavioral one | same |
| Coding, 2-3 × 45 min | Harder problems; code quality and edge cases count. An extra round can be added after mixed feedback | same; [nerddesignlab, Nov 2024](https://nerddesignlab.substack.com/p/interview-experience-l5-google-bangalore) {L} {outdated} |
| System design, 45 min | A vague prompt you scope yourself. Virtual rounds may use Google Drawings | [Google candidate guide, May 2025](https://services.google.com/fh/files/misc/general_virtual_interviews_candidate_resource.pdf) {H} {outdated} |
| RRK or extra coding, 45 min | Role-related knowledge on domain tracks, otherwise more coding | [Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M} |
| Googleyness & Leadership, 45 min | Behavioral, plus (from 2026) a technical discussion of your past work | [Entrepreneur, May 2026](https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews) {M} |
| Hiring committee, 1-2+ weeks | Senior engineers who didn't interview you review the packet | [interviewing.io, read Dec 2026](https://interviewing.io/guides/hiring-process/google) {M} |
| Team match, 2-6+ weeks | **Order disputed:** Aced says it now comes before the committee; interviewing.io and Educative say after. Ask | [Aced, read Dec 2026](https://www.aced.io/guides/google-software-engineer-interview) {M}; [Educative, Dec 2026](https://www.educative.io/interview/companies/google) {M} |

- **In person again.** Pichai said Google would add at least one in-person round ([Entrepreneur, Aug 2025](https://www.entrepreneur.com/business-news/google-mckinsey-reintroduce-in-person-interviews-due-to-ai/496041) {M}). Many 2026 onsites are in person; phone screens mostly stay virtual ([Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M}).

## How Google scores each round {#scoring}

- **The packet:** each interviewer rates you from Strong No Hire to Strong Hire. A packet of only "Leaning Hire" ratings can still end in No Hire ([interviewing.io, read Dec 2026](https://interviewing.io/guides/hiring-process/google) {M}).
- **Coding:** understanding the problem, choice of approach, correct code, complexity, testing and communication. Google is "process oriented": your reasoning counts, not only the answer (same source).
- **System design at L5:** clarify requirements, then trade-offs, failures and scale. Fundamentals beat named products ([Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M}).
- **G&L:** thriving in ambiguity, valuing feedback, challenging the status quo, putting users first, doing the right thing, caring about the team. Leadership means influence without authority (same source). Map stories on [Behavioral](#/behavioral).

## Reported Google themes {#themes}

Themes only. Practise the pattern, not the exact problem.

| Round | Themes | Source |
|---|---|---|
| Coding | Graphs called the top 2026 topic; grid moves that depend on the previous cell; ranking from pairwise results (topological sort); DP sped up with binary search | [LeetCode Discuss, 2026](https://leetcode.com/discuss/post/8546037/google-2026-interviews-8-leetcode-proble-6c8a/) {L} |
| Coding | Car rental optimisation, merge intervals, string template substitution, logger rate limiter, closed islands | [Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M} |
| Coding follow-ups | Change the problem, optimise, make it production-ready, then scale it (shard a trie) | [nerddesignlab, Nov 2024](https://nerddesignlab.substack.com/p/interview-experience-l5-google-bangalore) {L} {outdated} |
| System design | Distributed denylist, distributed cache, global VM monitoring, trending hashtags, ticket booking | [Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M} |
| System design, Bengaluru | A "TikTok-style Google News" feed; avoiding duplicate summaries of one article from several sources | [LeetCode Discuss, Jan 2025](https://leetcode.com/discuss/post/6349651/) {L} {outdated}; [LeetCode Discuss, 2025](https://leetcode.com/discuss/post/7610148/) {L} |
| G&L | Disagreeing with a teammate, proudest project, adapting your leadership style, a setback | [Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M} |

## Google AI-tool policy {#ai}

- **Default:** no AI. The official candidate guide says AI use "will result in disqualification", and bans submitting code from blogs or others ([Google candidate guide, May 2025](https://services.google.com/fh/files/misc/general_virtual_interviews_candidate_resource.pdf) {H} {outdated}).
- **Gemini pilot (from H2 2026):** a "code comprehension" round where you read, debug and improve an existing codebase with Gemini, judged on prompting, checking output and debugging. It started with early and mid-career roles on select US teams ([Entrepreneur, May 2026](https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews) {M}).
- **October 2026:** a spokesperson confirmed AI fluency is required for all SWE jobs; the new formats "remain in the pilot phase" ([Tech Times UK, Oct 2026](https://www.techtimes.co.uk/google-ai-fluency-software-engineering-interviews-1809326) {M}) but have spread beyond the first test groups ([Tekedia, Oct 2026](https://www.tekedia.com/google-expands-ai-powered-hiring-tests-making-ai-fluency-mandatory-for-software-engineers/) {M}).
- **For you:** no source places the pilot in L5, India or London loops. Expect the no-AI loop, ask the recruiter, and have a 2-minute answer on how you use AI and check its output ([AI questions](#/ai/ai-questions)) {ours}.

## Google in India and London {#location}

- **India:** Bengaluru's Ananta campus, opened February 2025, is one of Google's largest offices worldwide ([Google India blog, Feb 2025](https://blog.google/intl/en-in/company-news/welcome-to-ananta-google-indias-new-campus-in-bengaluru/) {H} {outdated}). Pune has had a Cloud product engineering office since 2022 ([Google India blog, Jan 2022](https://blog.google/intl/en-in/company-news/inside-google/new-google-cloud-office-pune/) {H} {outdated}).
- **India loop:** the same shape (3 coding, 1 design, 1 G&L). Some candidates had to solve two problems in about 40 minutes, so speed matters ([LeetCode Discuss, Jan 2025](https://leetcode.com/discuss/post/6349651/) {L} {outdated}).
- **London:** King's Cross holds "thousands of Googlers" working on Android and other products ([Google UK blog, Apr 2022](https://blog.google/company-news/inside-google/around-the-globe/google-europe/united-kingdom/kings-cross/) {H} {outdated}). No London-specific format difference was found.

## Google timeline {#timeline}

- **About 6-10 weeks** from first call to the committee decision ([Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M}).
- **Team match adds 2-6 weeks, sometimes 8+.** An unmatched approval can expire after about 6-12 months ([DG Learning, May 2026](https://dglearning.substack.com/p/inside-the-google-2026-loop-rounds) {L}).
- **Declined after passing?** You may be able to re-engage within about a year ([interviewing.io, read Dec 2026](https://interviewing.io/guides/hiring-process/google) {M}).
- **Running several loops:** start Google first so offers land together ([Timing](#/compensation/timing)).

## Before the Google loop {#before}

- Read a few posts on the [Google Research blog, checked Dec 2026](https://research.google/blog/) {H}. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).

## Google recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Google notes from your doc {#from-doc}

Google is on your target list {doc}. Your Google-variation notes (AtCoder DP, state-machine DP, knapsack, Dijkstra, two deques) live on [Your algorithm notes](#/coding/your-notes) and [AtCoder DP](#/coding/atcoder-dp); company tag lists on [Coding resources](#/coding/resources).

<details class="more"><summary>Considered and left out (5)</summary>

- **Pay figures by level:** Compensation is their one home.
- **Google's "four attributes" (cognitive ability, RRK, leadership, Googleyness):** from a 2017 interview, with no 2025-2026 official restatement. The G&L attributes above replace them.
- **interviewing.io's Google-style question set:** their own mocks, not confirmed Google questions. Topic coverage lives on Coding.
- **"Interview 3 times in 5 years":** one interviewer's remark, not a stated rule.
- **Hyderabad and Gurugram teams:** mentioned in the research without a source.

</details>
