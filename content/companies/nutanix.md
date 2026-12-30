> [!INTERVIEW]
> - **Target MTS4 or Senior MTS.** The ladder runs MTS1, MTS2, MTS3, MTS4, Senior MTS, Staff, Senior Staff ([Levels.fyi, Nutanix, read Dec 2026](https://www.levels.fyi/company/Nutanix/salaries/Software-Engineer/) {M}). With strong experience, ask whether Staff is possible. Cross-company mapping: [Level mapping](#/compensation/levels).
> - **Level trap:** MTS-3 is mid-level, and even employees use the titles inconsistently. One placed Sr MTS near the high end of Google L4, with pay reaching low L5; another called MTS4 a step below Amazon L5 ([Blind, 2019](https://www.teamblind.com/post/expected-nutanix-offer-lcoqlys2) {L} {outdated}).

> [!JOB]
> - **After you join: equity is liquid.** Nutanix is a public company with even vesting. Details: [Comparing offers](#/compensation/compare).
> - **India is the largest R&D hub** (Bengaluru and Pune), per the CEO in Sep 2025 ([Stocktwits summary of CNBC-TV18, Sep 2025](https://stocktwits.com/news-articles/markets/equity/nutanix-ceo-rajiv-ramaswami-bets-big-on-india-largest-r-d-hub-key-market-for-growth-19686714/chDVbtAR3IE) {M}).
> - **Systems depth is the daily work:** the product is hyperconverged infrastructure (compute, storage and virtualisation), and teams are often storage, virtualisation, cloud or AI infra ([Glassdoor, read Dec 2026](https://www.glassdoor.com/Interview/Nutanix-Interview-E429159-RVW85143321.htm) {L}).

<div data-widget="loop"></div>

## Nutanix at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** Nutanix MTS4 and Senior MTS figures for Bengaluru and the US are on [Compensation](#/compensation/pay).

## Top 5 Nutanix tips {#tips}

1. **Cover the DSA core thoroughly;** the loops are DSA-heavy. After the core sheet, add binary search on the answer, BFS and DFS, sweep line and Dijkstra variants. [Dijkstra with an extra constraint](#/coding/note-dijkstra) prepares the Aug 2026 maximum-probability-path question {ours}.
2. **Brush up OS and Linux,** including debugging a slow box with `top`, `iostat`, `vmstat` and `strace` {ours}. The OS and Linux rows, with the one resource, are on [CS fundamentals](#/system-design/cs-fundamentals).
3. **Study distributed storage design:** replication factor, quorum reads and writes, consistency models, erasure coding vs replication, metadata services, rebalancing. It's the most common design area {ours}. Add Books B3 (see "Before the loop").
4. **Prepare for two design rounds:** one HLD (for example a distributed file store) and one LLD or deep dive {ours}. Use [Problems to practise](#/system-design/problems) and [Whiteboard OOD](#/lld/whiteboard-ood).
5. **Negotiate level first, money second.** The MTS4 to Senior MTS gap is larger than most single-number bumps; get competing offers in writing first {ours}. Figures and scripts: [Down-levels](#/compensation/down-level) and [Asking for more](#/compensation/counter).

## The Nutanix loop {#loop}

No official description. 2025-2026 reports, mostly from Bengaluru, show a classic Indian big-tech loop:

| Stage | Length | Notes |
|---|---|---|
| Online assessment (common, esp. MTS1-3) | 60-120 min | HackerRank-style DSA; a Feb 2026 report had a 2-hour OA for an IC4/5 role |
| Hiring-manager conversation | ~30-60 min | Sometimes first, sometimes last |
| DSA rounds | 2-3 × ~60 min | LeetCode Medium (sometimes Hard), plus OS and concurrency questions |
| LLD | ~60 min | Object design or an implementation task, more common at MTS2-4 |
| HLD / system design | 1-2 × ~60 min | Senior loops often have **two** design rounds |
| HR | | |

Sources: [interviewexperiences.in, 12 write-ups, 2025 to Jun 2026](https://interviewexperiences.in/company/nutanix) {L}, [Glassdoor MTS-3, read Dec 2026](https://www.glassdoor.co.in/Interview/Nutanix-MTS-3-Interview-Questions-EI_IE429159.0,7_KO8,13.htm) {L}.

**Recent examples:**
- **Senior+ SWE, Aug 2026 (rejected):** a casual phone screen, a ~90-minute three-question HackerRank OA, then two algorithm interviews, though the intro had promised a coding round, an "advanced problem-solving" round and a project presentation ([PracHub, Aug 2026](https://prachub.com/interview-experiences/nutanix-seniorplus-software-engineer-interview-experience-guidelines-promised-three-rounds-got-two-algorithm-interviews-instead) {L}). It's the most recent senior data point, so get the round list in writing.
- **MTS-3, Apr 2026:** coding screen, second technical screen, hiring manager, two system design rounds, about 4 weeks ([Glassdoor MTS-3](https://www.glassdoor.co.in/Interview/Nutanix-MTS-3-Interview-Questions-EI_IE429159.0,7_KO8,13.htm) {L}).
- **MTS-4, Mar 2025 (6.5 years' experience, rejected):** OA, coding, LLD, HLD ([interviewexperiences.in](https://interviewexperiences.in/company/nutanix) {L} {outdated}).
- **A Senior MTS prep page lists a simpler loop** (HR, 45-min coding, 60-min distributed design, 45-min managerial) with no OS questions ([ScaleEngineer, read Dec 2026](https://scaleengineer.com/interviews/nutanix/senior-mts-software-engineer) {L}). The OS emphasis rests on Glassdoor reports.

## How Nutanix scores each round {#scoring}

| Round | What they look for |
|---|---|
| OA and DSA | Arrays, graphs (BFS/DFS), trees, linked lists, DP; clean, correct code |
| OS and concurrency questions | Multithreading, system calls, kernel basics, Linux troubleshooting, virtualisation concepts |
| LLD | Class design and a working implementation of a small system |
| System design | Distributed storage and file systems: replication, consistency models, availability, CAP, consensus |
| Hiring manager | Depth on your projects, ownership, fit with the team |

Source: [Glassdoor, read Dec 2026](https://www.glassdoor.com/Interview/Nutanix-Interview-E429159-RVW85143321.htm) {L}.

## Reported Nutanix themes {#themes}

| Round | Theme | Source |
|---|---|---|
| DSA (Senior+, Aug 2026) | Peak memory and its time window from process start, end and memory records (sweep line; watch equal start and end times); maximum-probability path in a graph (a Dijkstra variant) | [PracHub, Aug 2026](https://prachub.com/interview-experiences/nutanix-seniorplus-software-engineer-interview-experience-guidelines-promised-three-rounds-got-two-algorithm-interviews-instead) {L} |
| System design | Google Drive-like file storage; a DBMS for unstructured data with replication factor 3, with trade-offs | [Glassdoor UK, read Dec 2026](https://www.glassdoor.co.uk/Interview/Nutanix-Interview-E429159-RVW97015382.htm) {L} |
| System design follow-ups | Consistency models and replication in scalable file storage | [Glassdoor](https://www.glassdoor.com/Interview/Nutanix-Interview-E429159-RVW85143321.htm) {L} |
| Senior MTS (Apr 2025) | A "page hotness" check (memory and caching flavour) | [Glassdoor UK, Apr 2025](https://www.glassdoor.co.uk/Interview/Nutanix-Interview-E429159-RVW96227657.htm) {L} {outdated} |
| DSA (MTS-2, Jun 2026) | Custom array transformation; book allocation (binary search on the answer) | [interviewexperiences.in](https://interviewexperiences.in/company/nutanix) {L} |
| OS and systems | Linux internals, boot sequence, multithreading, system calls, virtualisation, networking | [Glassdoor India, some older](https://www.glassdoor.co.in/Interview/Nutanix-Interview-E429159-RVW3327967.htm) {L} {outdated} |

## Nutanix AI-tool policy {#ai}

- **Not published, and no AI-allowed rounds reported** (rechecked Dec 2026, including the Aug 2026 senior report). Assume no AI and confirm with the recruiter {ours}.
- Every target side by side: [AI policy at your targets](#/ai/policy).

## Nutanix in India and London {#location}

- **The loop above is effectively the India loop:** most reports come from Bengaluru and Pune.
- **UK:** the only UK engineering postings are junior roles in Cambridge (Junior Rust Engineer, Junior Software Engineer, virtualisation and systems). No senior UK roles or London loop reports were found ([Nutanix careers, read Dec 2026](https://jobs.jobvite.com/nutanix) {H}).

## Nutanix timeline {#timeline}

- **About 3-5 weeks** in most 2025-2026 reports; one Apr 2026 MTS-3 took about 4 weeks ([Glassdoor MTS-3](https://www.glassdoor.co.in/Interview/Nutanix-MTS-3-Interview-Questions-EI_IE429159.0,7_KO8,13.htm) {L}). Offer timing: [Timing](#/compensation/timing).

## Before the Nutanix loop {#before}

- Read a few posts on the [Nutanix engineering blog (nutanix.dev)](https://www.nutanix.dev/category/engineering/) {H}. Read for what problem each component solves and where it fails, not for the details. The method comes from the System Design Primer's author ([Experts](#/experts)).
- **Storage-heavy loop:** read Books B3, ch. 9 "S3-like Object Storage" only; Vol 1 isn't needed first. Matching the chapter to Nutanix is ours {ours}.

## Nutanix recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Nutanix notes from your doc {#from-doc}

Nutanix is on your target list {doc}. Your doc's Striver sheet, AtCoder DP and Dijkstra note live on [Coding](#/coding/resources), Jordan has no life and Hello Interview on [System design](#/system-design/resources), and your negotiation rules on [Compensation](#/compensation/rules).

<details class="more"><summary>Considered and left out (5)</summary>

- **India pay figures and the MTS4 vs Senior MTS gap in rupees.** One home: [Compensation](#/compensation/pay).
- **"About 40% of patents come from India."** One secondary source, unverified, and changes nothing you do.
- **MTS-1 and MTS-2/3 loops (command-line archive utility, three DSA rounds).** Junior and mid-level loops.
- **An older MTS-3 whiteboard design report (LeetCode).** Mid-level and pre-2025; the 2026 reports above replace it.
- **UML and interaction-flow expectations** from one older mid-level report. Ask the recruiter instead.

</details>
