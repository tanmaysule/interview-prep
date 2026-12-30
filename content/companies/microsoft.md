> [!INTERVIEW]
> - Target **63 (Senior Software Engineer)**; 64 is the top of the same senior band ([levels.fyi levels compared, Nov 2026](https://www.levels.fyi/blog/big-tech-engineering-levels-compared.html) {M}). Trap: "SDE II" (61-62) is mid-level, and one source puts Principal at 64 ([ShiftMag, Apr 2026](https://shiftmag.dev/microsofts-software-engineering-career-ladder-9318/) {L}). Ask whether the role is posted at 63 or 64.
> - The step from 64 to 65 is reported as the hardest common promotion at Microsoft ([DesignGurus, Sep 2026](https://www.designgurus.io/blog/microsoft-software-engineer-levels) {M}), so the level you join at matters for years ([level mapping](#/compensation/levels)).

> [!JOB]
> - **After you join:** Microsoft hires per team, and each team runs its own loop ([Educative, Dec 2026](https://www.educative.io/interview/companies/microsoft) {M}). There's no separate team match, so ask your team questions during the loop ([Team matching](#/hiring/team-matching)) {ours}.
> - **Reviews:** from April 2025, underperformers choose a PIP or leaving; leavers can't be rehired for two years, and low-rated or on-PIP staff can't transfer internally ([People Matters citing Business Insider, Apr 2025](https://www.peoplematters.in/news/performance-management/microsoft-chro-confirms-new-layoffs-enforces-2-year-rehire-ban-for-underperformers-45282) {M} {outdated}). Ask your manager how the current cycle works ([Reviews and promo](#/reviews-promo)).
> - **Equity:** public stock with even 25/25/25/25 vesting ([levels.fyi, read Dec 2026](https://www.levels.fyi/companies/microsoft/salaries/software-engineer/locations/greater-bengaluru) {M}).

<div data-widget="loop"></div>

## Microsoft at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** 63 and 64 figures for Bengaluru, Hyderabad, London and the US are on [Compensation](#/compensation/pay).

## Top 5 Microsoft tips {#tips}

1. **Write runnable code, not pseudocode, and test it out loud.** You compile and run code in the round, and testing is one of the four scored areas ([Microsoft technical interviewing, read Dec 2026](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) {H}).
2. **Go deep on design.** "Not deep enough" is the most common senior rejection reason candidates give ([Educative, Dec 2026](https://www.educative.io/interview/companies/microsoft) {M}). Cover the official list: CAP, partitioning, replication, auto-scaling, high availability ([60-minute framework](#/system-design/framework-60)).
3. **For India loops, be ready for LLD** (often reported, not guaranteed): SOLID, patterns, worker pools, thread-safe structures ([Whiteboard OOD](#/lld/whiteboard-ood)). For team roles such as Azure Storage, revise that domain's internals ([CS fundamentals](#/system-design/cs-fundamentals)).
4. **Treat the AA as a real interview, even if it's billed as informal.** Prepare a 10-minute deep dive on your strongest project and two growth-mindset stories (a failure and what you learned) ([Past-project deep dive](#/system-design/past-project)) {ours}.
5. **Ask about the team's loop:** which rounds, OA or phone screen, whether any round allows AI, and 63 or 64. Each team runs its own loop ([Educative, Dec 2026](https://www.educative.io/interview/companies/microsoft) {M}).

## The Microsoft loop {#loop}

| Stage | What happens | Source |
|---|---|---|
| Recruiter or hiring-manager screen, ~30 min | Teams call; some strong candidates skip it | [Hello Interview senior, 2026](https://www.hellointerview.com/guides/microsoft/senior) {M} |
| OA **or** phone screen | For 63-64: a 90-min HackerRank OA (two problems, no retakes) or a ~60-min screen with 2-3 easy-to-medium problems. Some India senior candidates report a 135-min OA | same; [LeetCode Discuss, Dec 2025](https://leetcode.com/discuss/post/7451130/microsoft-senior-software-engineer-sse-l-1i16/) {L} |
| Interview loop | 2-4 conversations of up to an hour each (guides report 3-5), by phone, on Teams or in person | [Microsoft How we hire, read Dec 2026](https://careers.microsoft.com/v2/global/en/hiring-tips.html) {H} |
| Technical rounds, 45 min | A coding tool where you run and compile code. "Don't use pseudocode" | [Microsoft technical interviewing, read Dec 2026](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) {H} |
| As-Appropriate (AA), 30 min-2 h | Usually last, with a senior manager, director or the hiring manager: behavioral, project deep dive, sometimes coding | [Educative, Dec 2026](https://www.educative.io/interview/companies/microsoft) {M} |

- **Is the AA always held?** A Microsoft engineer wrote that "Everybody got an 'As appropriate' interview" ([Raymond Chen, Microsoft DevBlogs, Oct 2023](https://devblogs.microsoft.com/oldnewthing/20231017-00/?p=108897) {H} {outdated}). Hello Interview calls it optional and says an invite is a positive sign ([Hello Interview senior, 2026](https://www.hellointerview.com/guides/microsoft/senior) {M}). Ask.

## How Microsoft scores each round {#scoring}

- **Four official areas:** problem solving (clarify, then plan before coding), design, coding ("clean, concise, and bug free") and testing (security, stress, boundaries, error cases) ([Microsoft technical interviewing, read Dec 2026](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) {H}).
- **Official design topics:** distributed systems, SOA, n-tier architecture, resiliency, high availability, auto-scaling, replication, CAP, partitioning (same page).
- **Behavioral sits inside the technical rounds.** Below 64 there's no separate behavioral round; each round carries a behavioral part, often announced beforehand. At 63-64 you're expected to make reasonable assumptions on your own ([Hello Interview senior, 2026](https://www.hellointerview.com/guides/microsoft/senior) {M}).
- **Values:** the candidate code of conduct names respect, integrity and accountability ([Microsoft How we hire, read Dec 2026](https://careers.microsoft.com/v2/global/en/hiring-tips.html) {H}); Educative adds growth mindset ([Educative, Dec 2026](https://www.educative.io/interview/companies/microsoft) {M}).

## Reported Microsoft themes {#themes}

Themes only. Practise the pattern, not the exact problem.

| Round | Themes | Source |
|---|---|---|
| Coding, senior list | LRU Cache, Integer to English Words, Serialize and Deserialize Binary Tree, Minimum Edge Reversals So Every Node Is Reachable, Merge Sorted Array | [Hello Interview senior, 2026](https://www.hellointerview.com/guides/microsoft/senior) {M} |
| System design | Rate limiter, distributed cache, presence service API, chat, top-K; constant follow-up questions | same |
| Domain design, Azure Storage (63/64) | Storage internals, such as which data structure (a bitmap) tracks free chunks; the candidate's thin storage background hurt one round | [LeetCode Discuss, Mar 2026](https://leetcode.com/discuss/post/8300781/) {L} |
| LLD | SOLID, explaining each principle (some SDE II loops) | [Educative, Dec 2026](https://www.educative.io/interview/companies/microsoft) {M} |
| Design | A worker-thread library that runs tasks in parallel | [Glassdoor India, undated](https://www.glassdoor.co.in/Interview/Microsoft-Interview-E1651-RVW96886061.htm) {L} |
| Coding | Medium array and string problems; reviewing or debugging an existing app in some loops | [Glassdoor, undated](https://static-pc.glassdoor.fr/Interview/Microsoft-Senior-Software-Developer-Engineer-Interview-Questions-EI_IE1651.0,9_KO10,44_IP6.htm) {L} |

## Microsoft AI-tool policy {#ai}

- **Default:** AI is fine for preparation. In assessments and interviews, candidates show their own skills "without outside assistance unless explicitly permitted" ([Microsoft How we hire, read Dec 2026](https://careers.microsoft.com/v2/global/en/hiring-tips.html) {H}).
- **Reported:** some CoreAI, GitHub, Copilot and Windows loops include an AI-assisted round where recruiters allowed Copilot, Claude, Claude Code or ChatGPT. No format or rubric is published ([Educative, Dec 2026](https://www.educative.io/interview/companies/microsoft) {M}). Permission may cover only part of a round, such as the coding but not the follow-ups ([PracHub, Aug 2026](https://prachub.com/resources/microsoft-ai-assisted-coding-interview-guide-2026-tools-rules-and-scoring) {L}).
- **For you:** get it in writing which rounds allow AI and which tool. If one does, set up your IDE, Copilot and Git beforehand ([AI-assisted coding](#/ai/ai-coding)) {ours}.

## Microsoft in India and London {#location}

- **India Development Center:** Hyderabad (the original site, since 1998), Bengaluru and Noida. A 15-acre Noida campus for AI, cloud and security work broke ground in March 2025 ([Microsoft Source Asia, Mar 2025](https://news.microsoft.com/source/asia/2025/03/08/groundbreaking-ceremony-for-india-development-centre-idc-campus-in-noida/) {H} {outdated}).
- **India loops vary.** One September 2025 Bengaluru senior loop had 2 DSA, 1 design, a managerial and an HR round; an October 2025 one had 3 DSA rounds ([Jointaro, Sep 2025](https://www.jointaro.com/interviews/companies/microsoft/experiences/senior-software-developer-bengaluru-september-4-2025-no-offer-positive-21b8fe40) {L}; [Jointaro, Oct 2025](https://www.jointaro.com/interviews/companies/microsoft/experiences/senior-software-engineer-bengaluru-karnataka-october-11-2025-accepted-offer-neutral-e185a2d8) {L}).
- **India extras:** reports often mention an OA (up to 135 min) and an LLD or SOLID discussion. No source compares India and US loops, so treat "India adds LLD" as likely, not certain {ours}.
- **London:** no London-specific differences were found in 2025-2026 sources.

## Microsoft timeline {#timeline}

- **No published timeline.** Glassdoor's self-reported average is about 40 days overall and about 20 days for Senior SWE, from a small sample ([Glassdoor, undated](https://static.glassdoor.es/Interview/Microsoft-Senior-Software-Developer-Engineer-Interview-Questions-EI_IE1651.0,9_KO10,44_IP5.htm) {L}).
- **After the OA:** you usually hear about the next stage in 3 days to 2 weeks. In one report a pass stayed valid in a "talent pool" for 6 months ([Educative, Dec 2026](https://www.educative.io/interview/companies/microsoft) {L}).

## Before the Microsoft loop {#before}

- Read a few posts on [Microsoft Dev Blogs, checked Dec 2026](https://devblogs.microsoft.com/) {H}, starting with the blog for your team's product. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).

## Microsoft recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Microsoft notes from your doc {#from-doc}

Microsoft is on your target list {doc}. Your LLD and machine-coding links (workat.tech, the Flipkart repo) live on [LLD resources](#/lld/resources); company tag lists on [Coding resources](#/coding/resources).

<details class="more"><summary>Considered and left out (4)</summary>

- **Pay figures:** Compensation is their one home.
- **A 2021 Blind thread on how much the AA can veto:** old, one report, and the disagreement above already says "ask".
- **The rest of the December 2025 L63 India report:** LeetCode blocked automated reading past the OA. Read it yourself if you get an India loop.
- **A 2021 Noida expansion post:** the 2025 campus news supersedes it.

</details>
