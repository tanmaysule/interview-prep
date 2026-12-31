> [!INTERVIEW]
> - **Where it counts:** all 13 companies covered. Google, Meta, Uber, Microsoft, Nutanix, Rubrik and Harness run classic LeetCode-style rounds; Stripe, Rippling, Apple and Cloudflare lean practical; Airbnb and Databricks mix both ([table](#/coding/at-your-targets)).
> - **The signal:** how you work. Reach the optimal idea alone, write clean code, test it yourself, state complexity precisely, handle follow-ups ([senior bar](#/coding/senior-bar)).
> - **Keep it in its lane:** DSA mustn't eat the system design and behavioral blocks. Candidates who prep only algorithms get rejected or down-levelled in onsite design ([Lerner, interviewing.io, read Dec 2026](https://interviewing.io/blog/its-ok-to-postpone-your-interviews-if-youre-not-ready) {H}). Hours: [Study plan](#/study-plan/tracks).

> [!JOB]
> - **Carries over:** spotting O(n²) loops and repeated queries in [code review](#/code-review), picking the right structure (heap for top-K, hash map, trie), and graph traversal for dependency and workflow ordering {ours}.
> - **Mostly interview-only:** contrived DP, [AtCoder-style](#/coding/atcoder-dp) variations, puzzle tricks, and solving at speed with no tools, docs or tests. Worth it for the loop, rarely used at work {ours}.
> - **Make it count twice:** after each problem, write one line on where the pattern runs in a system you know, and always write the tests ([Testing](#/testing)) {ours}.

> [!TLDR]
> - Prepare two styles: classic LeetCode rounds and practical "build it, then extend it" rounds.
> - "Design a small class with state, then extend it" is the largest single question type: 24.2% of 2,818 reported questions, and 41.8% at Databricks ([PracHub, Aug 2026](https://prachub.com/resources/most-common-coding-interview-patterns-by-company-analysis-of-prachub-question-data) {M} {vendor}).
> - Medium is the core. Expect follow-ups at Google, two Mediums per round at Meta, and Hard-leaning problems at Databricks, Airbnb and Uber.
> - Google L5 candidates must reach the optimal solution without guidance; L4 may get hints ([DG Learning, May 2026](https://dglearning.substack.com/p/inside-the-google-2026-loop-rounds) {M}).
> - The path: Striver's 180 → AtCoder DP A–P → liquidslr company lists → stateful-class problems → mocks. About 10 weeks at 12 hours a week; the Study plan fits it beside the other tracks at 6-11 h a week ([plan](#/coding/plan)).
> - Stuck in a round: run [MIKE](#/coding/when-stuck). Stuck in practice for 25 minutes: read the solution, then redo it from scratch 2 days later.

## The coding round at the companies covered {#at-your-targets}

| Company | Coding rounds at senior level | Style | DSA weight | Drill first |
|---|---|---|---|---|
| [Google](#/google) | 2-3 rounds of 45 min, one Medium to Medium-Hard problem each ([DG Learning, May 2026](https://dglearning.substack.com/p/inside-the-google-2026-loop-rounds) {M}). At least one round in person ([Entrepreneur, Aug 2025](https://www.entrepreneur.com/business-news/google-mckinsey-reintroduce-in-person-interviews-due-to-ai/496041) {H}) | Disguised classics; constraints change mid-round; "process oriented" ([interviewing.io, read Dec 2026](https://interviewing.io/guides/hiring-process/google) {M}) | Very high | Tier 1, Dijkstra and BFS variants, [follow-up drills](#/coding/follow-ups), paper practice |
| [Meta](#/meta) | Two: at E6 and below, one classic round plus one 60-min AI-assisted round, rolling out for back-end roles in 2026; confirm with the recruiter ([DG Learning, Apr 2026](https://dglearning.substack.com/p/inside-metas-new-ai-enabled-coding) {M}) | Classic round: two problems of 10-30 min each; plain editor ([Meta Careers, Oct 2022](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/) {H} {outdated}) | Very high | Speed on Tier 1: strings, two pointers, trees, heaps |
| [Stripe](#/stripe) | Coding, Bug Bash, Integration. An AI-assisted round replaces one classic coding round in many 2026 loops ([Educative, Dec 2026](https://www.educative.io/interview/companies/stripe/ai-assisted-coding-interview) {M}) | Practical, multi-part. Readable, tested code beats clever tricks ([DG Learning, Jun 2026](https://dglearning.substack.com/p/inside-the-stripe-2026-interview) {M}) | Medium | Hash maps, sorting, intervals, BFS/DFS, prefix sums, parsing |
| [Rippling](#/rippling) | Multi-part HackerRank screen; AI-enabled onsite round on an existing codebase ([TrueInterview on dev.to, Dec 2026](https://dev.to/kevin2023code/rippling-interview-process-questions-263d) {M}) | Object-oriented business logic (payouts, rules engines) | Low-Medium | Design classes, heaps, Merge k Sorted Lists |
| [Databricks](#/databricks) | Official panel: Coding, Algorithm, System Programming ([Databricks prep guide, Apr 2025](https://www.databricks.com/sites/default/files/2025-04/engineering-careers-site-interview-prep-april-2025-002.pdf) {H} {outdated}) | Production-quality code with tests, plus classic DSA; often Hard ([interviewing.io, read Dec 2026](https://interviewing.io/databricks-interview-questions) {M}) | High | Stateful classes, state BFS, bit manipulation (IP to CIDR), [concurrency](#/lld/concurrency) |
| [Uber](#/uber) | Two 60-min rounds: algorithms, then specialization or a practical build ([Educative, Dec 2026](https://www.educative.io/interview/companies/uber/coding-interview) {M}) | Graph-heavy; described as harder than at many peers | High | Topological sort, union-find, BFS, binary search on the answer |
| [Airbnb](#/airbnb) | 60-min screen; onsite coding plus a code review round, which replaced the second coding round ([Hello Interview, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M}) | Real-work problems; code must run and pass your own tests ([Educative, read Dec 2026](https://www.educative.io/interview/companies/airbnb/coding-interview) {M}) | Medium-High; 17 of 56 tagged problems are Hard | Hards with runnable code; [code review practice](#/lld/practical-rounds) |
| [Microsoft](#/microsoft) | 1-hour DSA rounds, often mixed with LLD or HLD in India reports ([LeetCode Discuss, Dec 2025](https://leetcode.com/discuss/post/7451130/) {L}) | Mostly Medium, increasingly modified; extend logic with classes ([Pragmatic Engineer, Sep 2025](https://newsletter.pragmaticengineer.com/i/173949799/big-tech-interview-questions-really-are-tougher) {H}) | High | Tier 1 Mediums, sliding window, BFS |
| [Apple](#/apple) | Team-owned; 45-60 min, usually CoderPad ([aced.io, read Dec 2026](https://www.aced.io/guides/apple-software-engineer-interview) {M}) | Staged class extensions with tests; concurrency follow-ups | Medium | Design classes, thread-safety follow-ups |
| [Cloudflare](#/cloudflare) | Varies: live coding, debugging, an AI-assisted round ([Glassdoor, Dec 2025](https://www.glassdoor.com.br/Entrevista/Cloudflare-Entrevista-E430862-RVW101683192.htm) {L}) | Small data structures with tests, e.g. a circular queue ([Jointaro, Sep 2025](https://www.jointaro.com/interviews/companies/cloudflare/experiences/software-engineer-austin-tx-september-14-2025-no-offer-positive-32171771) {L}) | Medium | Circular queue, LRU, rate limiter, hit counter |
| [Rubrik](#/rubrik) | Online assessment, "system coding" (DSA plus concurrency), debugging, hiring manager ([Jointaro, Mar 2025](https://www.jointaro.com/interviews/companies/rubrik/experiences/senior-software-engineer-bengaluru-march-1-2025-accepted-offer-positive-975b25b1) {L} {outdated}) | DSA plus heavy multithreading. Its math-heavy tag list looks like assessment questions: don't over-index | High | Concurrency, assessment-style math, debugging |
| [Nutanix](#/nutanix) | 2 DSA rounds, design, hiring manager (MTS-3 report; senior is MTS4) ([Glassdoor, Apr 2026](https://static.glassdoor.co.uk/Interview/Nutanix-MTS-3-Interview-Questions-EI_IE429159.0,7_KO8,13.htm) {L}) | Classic DSA; explain time and space | High | Monotonic stack and deque, sliding window, tree DP |
| [Harness](#/harness) | Reports: DSA with two Mediums, then LLD and HLD ([Glassdoor, Jan 2026](https://www.glassdoor.com/Interview/Harness-Interview-E1828521-RVW103198971.htm) {L}). The official guide adds an AI-based codebase assessment ([Harness, read Dec 2026](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H}) | Mediums, sometimes a Hard | Medium | Sliding window, DP, design classes |

**What this changes for you:**

- **AI-assisted rounds** replace one coding round at Meta, in many Stripe loops and on some Microsoft teams. Google's pilot started with junior and mid-level US roles ([aced.io, read Dec 2026](https://www.aced.io/blog/google-ai-coding-interview) {M}), and no source places it in L5 loops: expect a classic loop and ask. Drills: [AI-assisted coding](#/ai/ai-coding).
- **DSA still pays, even there.** No Big Tech interviewer in a 2025 survey of 63 reported dropping algorithm rounds ([Pragmatic Engineer, Sep 2025](https://newsletter.pragmaticengineer.com/i/173949799/big-tech-interview-questions-really-are-tougher) {H}). AI rounds still need you to judge and fix the AI's code ([interviewing.io, read Dec 2026](https://interviewing.io/blog/how-to-use-ai-in-meta-s-ai-assisted-coding-interview-with-real-prompts-and-examples) {M}).
- **Code reading replaces some coding rounds:** Airbnb's code review, Stripe's Bug Bash, Rubrik's debugging round. Practise them on [Practical rounds](#/lld/practical-rounds).
- **India loops** often add an online assessment (Rubrik), machine coding (Uber) or LLD (Harness, Microsoft) ([Uber L5A report, read Dec 2026](https://leetcode.com/discuss/post/7043175/uber-l5a-sse-interview-experience-by-nik-qpdr/) {L}). No London-specific differences were found, so assume the global format.

## What gets asked {#what-gets-asked}

- **By question type** ([PracHub, Aug 2026](https://prachub.com/resources/most-common-coding-interview-patterns-by-company-analysis-of-prachub-question-data) {M} {vendor}): stateful implementation 24.2%, strings and parsing 14.4%, trees and graphs 13.8%, arrays and hashing 13.1%, intervals and sorting 5.9%. Meta leads with trees and graphs (26.4%). It's a question bank, not a random sample, and it undercounts DP.
- **Do these six first.** They recur across the most 2025 liquidslr tag lists (counted 2026-12-30; [repo](#/coding/resources)): Merge Intervals (7+ lists), LRU Cache, Number of Islands (6+), Top K Frequent, Merge k Sorted Lists, Trapping Rain Water (5+). Tags are user-reported and mix assessment and onsite questions, so treat them as topic guides.

Topic priority, by how widely each topic shows up in the lists and data above {ours}:

| Tier | Topics |
|---|---|
| **1: be fluent** | Hashing and prefix sums, two pointers, sliding window, monotonic stack, binary search (index and answer), heaps and k-way merge, intervals, tree DFS/BFS, grid and graph BFS/DFS, topological sort, union-find, stateful class design, core DP (1D, knapsack, LIS, grid, two strings) |
| **2: for Google, Uber, Databricks, Airbnb** | Dijkstra and variants, state BFS, 0-1 BFS, monotonic deque, tries, backtracking, tree, interval and bitmask DP, greedy with an exchange argument, bit manipulation |
| **3: know they exist** | Segment and Fenwick trees, KMP and rolling hash, A*, digit DP, max flow |

## Senior vs mid-level in coding rounds {#senior-bar}

Cells without a link are our synthesis {ours}.

| Signal | Passes at mid-level | Expected at senior |
|---|---|---|
| Approach | Reaches the optimal idea with hints | Gets there alone and drives: brute force, then the better idea, agreed before coding ([DG Learning, May 2026](https://dglearning.substack.com/p/inside-the-google-2026-loop-rounds) {M}) |
| Code | Works | Modular, readable, maintainable; runnable where required (Stripe, Airbnb, Databricks) |
| Testing | Tests when asked | Designs own cases and finds own bugs before being asked; Meta and Databricks say so ([Meta Careers, Oct 2022](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/) {H} {outdated}; [Databricks prep guide, Apr 2025](https://www.databricks.com/sites/default/files/2025-04/engineering-careers-site-interview-prep-april-2025-002.pdf) {H} {outdated}) |
| Complexity | States Big-O | Precise, including heap and recursion-stack cost |
| Hints | Needs them | Builds on a hint instead of ignoring it |
| Follow-ups | Handles a small change | Adapts to new constraints; talks trade-offs if there's no time; bridges to thread safety and scale. One Uber author says Hire vs Strong Hire came down to follow-ups ([LeetCode Discuss, Apr 2026](https://leetcode.com/discuss/post/8476675/uber-sde-ii-interview-experience-by-anon-vntx/) {L}) |

- **Google: every round counts.** Several lean-hire rounds can add up to a no-hire, and borderline candidates may be down-levelled to L4 ([interviewing.io, read Dec 2026](https://interviewing.io/guides/hiring-process/google) {M}).
- **Meta: code something.** Working non-optimal code beats an idea alone ([Meta Careers, Oct 2022](https://www.metacareers.com/blog/preparing-for-your-software-engineering-interview-at-meta/) {H} {outdated}), so code the brute force if the better idea isn't coming {ours}.

## The 45-minute plan {#round-plan}

For one-problem rounds (Google, Uber, Databricks, Airbnb) {ours}:

| Minutes | Do this |
|---|---|
| 0-5 | Restate the problem. Ask about input sizes, ranges, duplicates, empty input and output format. Write 1-2 examples. |
| 5-12 | State the brute force and its cost, then the better idea and why it works. Get agreement before coding. Stuck here: run [MIKE](#/coding/when-stuck). |
| 12-30 | Write clean code with small helpers and clear names. Talk while you type. |
| 30-37 | Walk an example by hand. Test empty, single element, all equal and extremes. Fix your own bugs. |
| 37-45 | State time and space precisely. Handle the follow-up, or talk through trade-offs if there's no time to code it. |

- **Meta pace:** about 15-18 minutes per problem. Clarify fast, go to a known pattern, code, dry-run once. Practise two Mediums back to back in 35-40 minutes with no IDE {ours}.
- **Practise in each loop's environment:** paper or a plain doc (Google), a plain editor (Meta), CoderPad with running tests (Databricks, Airbnb, Apple). Company pages list the tools.

## When you're stuck: MIKE {#when-stuck}

From Mike Mroczka and Nil Mamano, two of the authors of Books B1 ([Mamano, Mar 2025](https://nilmamano.com/blog/problem-solving-bctci-style) {H}; [Pragmatic Engineer, Aug 2025](https://newsletter.pragmaticengineer.com/p/how-to-get-unstuck-during-coding-interviews) {H}, partly paywalled):

1. **M: Minimally sketch the brute force** in indented English, not code, and state its cost.
2. **I: Identify bounds.** The upper bound comes from the brute force and the input size; the lower bound from the output size.
3. **K: Look for keywords** that point to a pattern (the signal lines in the [checklist](#/coding/patterns)). They are hints, not proof.
4. **E: Employ boosters:** optimise the brute force, solve a non-trivial example by hand to spot properties, or split the problem into parts.

- Note trivial edge cases as a one-line TODO instead of coding them.
- Run it in every practice session until it's automatic. Boosters diagram: [resources](#/coding/resources).
- **In practice, not in a round:** after 25 minutes stuck, read the solution or watch a video, then redo the problem from scratch 2 days later {ours}.

## Google-style follow-ups {#follow-ups}

Google problems are often disguised classics, and constraints change after your first solution ([interviewing.io, read Dec 2026](https://interviewing.io/guides/hiring-process/google) {M}). Its interviewers reported more multi-part questions in 2025 ([Pragmatic Engineer, Sep 2025](https://newsletter.pragmaticengineer.com/i/173949799/big-tech-interview-questions-really-are-tougher) {H}).

After every solved problem, write down 2 of these and solve at least one {ours}:

| Follow-up | Example move |
|---|---|
| Change a constraint | Huge weights: index by value (AtCoder E). A time limit: state becomes (node, time) (the [LC 1928 note](#/coding/note-dijkstra)) |
| Generalise a parameter | 2 steps to k (AtCoder B); one transaction to k |
| Many queries | Prefix sums, sparse table or Fenwick tree |
| Updates arrive | Fenwick or segment tree, ordered map; union-find online |
| Return the witness | The path or string, not just its value |
| Stream or big data | Windows, heaps, external sort, sharding; one 2024 Bangalore L5 loop asked to shard a trie ([Nerd Design Lab, Nov 2024](https://nerddesignlab.substack.com/p/interview-experience-l5-google-bangalore) {L} {outdated}) |
| Change the cost model | BFS to Dijkstra; 0/1 weights to 0-1 BFS |
| Concurrency | "Now many threads call get and put" |
| Productionise | APIs, input validation, errors, tests |

- Every 10 problems, do one disguised problem: reword a known problem's story yourself, or take one from a company list {ours}.
- **DP at Google:** 2021 Blind posters disagreed on whether DP is discouraged; several got DP ([Blind, Feb 2021](https://www.teamblind.com/post/how-often-does-google-ask-dp-lc-hard-for-l5-candidates-snprobc5) {L} {outdated}). Learn core DP and AtCoder A–P, but don't add weeks of exotic DP for Google.

## Worked notes: DP and graphs {#your-notes}

### DP by state machine {#note-state-machine}

- [ ] [Best Time to Buy and Sell Stock with Cooldown: state-machine solution](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/solutions/75928/share-my-dp-solution-by-state-machine-thinking) {H} {id:dsa-stock-cooldown}

When each step leaves you in one of a few named states (holding, sold, resting), keep one DP variable per state and one transition per arrow. Space is O(1).

- Reuse it on the [state-machine group](#/coding/patterns), AtCoder C (Vacation), and any "can't do X twice in a row" rule.
- Draw the state diagram before coding: it shows structured thinking out loud.

### 0/1 knapsack in disguise {#note-knapsack}

- [ ] [Painting the Walls](https://leetcode.com/problems/painting-the-walls/description/) {H} {id:dsa-painting-the-walls}

Paying for wall i costs cost[i] and covers time[i] + 1 walls (that wall plus those the free painter finishes meanwhile). You need coverage of at least n at minimum cost: a 0/1 knapsack where capacity is walls covered, capped at n.

- The general signal: each item is picked once, adds to a budget, and you optimise something else.
- Practise with the [knapsack group](#/coding/patterns) and AtCoder D and E. E has huge weights, so you index by value instead: the constraint swap Google likes.

### Dijkstra with an extra constraint {#note-dijkstra}

- [ ] [Minimum Cost to Reach Destination in Time](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/description/) {H} {id:dsa-min-cost-in-time}

It's in the 2025 all-time tag lists for Databricks and Airbnb ([Databricks CSV](https://github.com/liquidslr/leetcode-company-wise-problems/blob/main/Databricks/5.%20All.csv) {M}; [Airbnb CSV](https://github.com/liquidslr/leetcode-company-wise-problems/blob/main/Airbnb/5.%20All.csv) {M}). You minimise the fee under a time limit.

- **DP over the bounded resource:** dp[t][v] = minimum fee to reach v at time t. It works because the time limit is small.
- **Dijkstra keyed on fee:** push a state only if it reaches a node faster than any cheaper path did.
- **Rule to keep:** when a follow-up adds a constraint, put it in the state as (node, resource). Practise with the [Dijkstra group](#/coding/patterns).

### Sliding-window min and max with two deques {#note-two-deques}

- [ ] [Longest Continuous Subarray With Absolute Diff ≤ Limit](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/description/) {H} {id:dsa-abs-diff-limit}

- Keep one deque of indices with decreasing values (front = window max) and one with increasing values (front = window min).
- When max − min exceeds the limit, move the left edge and drop expired indices from the deque fronts.
- Each index enters and leaves each deque once, so the pass is O(n). Same tool: the [monotonic deque group](#/coding/patterns), including Sliding Window Maximum from Nutanix's list.

## AtCoder DP for Google-style variations {#atcoder-dp}

[AtCoder Educational DP Contest, tasks A–Z](https://atcoder.jp/contests/dp/tasks) {H}: 26 problems from January 2019, one per classic DP type. They aren't sorted by difficulty, and the contest page recommends fast languages such as C++ or Java ([contest page](https://atcoder.jp/contests/dp) {H}).

Why it helps at Google {ours}: each task is one clean DP type, and Google's twists move a known problem into another type.

- [ ] Tasks A–H, in plan week 7 {id:dsa-atcoder-a-h}
- [ ] Tasks I–P, in plan week 8 {id:dsa-atcoder-i-p}

| Task | DP type |
|---|---|
| A Frog 1, B Frog 2 | 1D linear. B generalises A to k steps, a typical follow-up |
| C Vacation | State machine (pairs with the [LC 309 note](#/coding/note-state-machine)) |
| D Knapsack 1, E Knapsack 2 | 0/1 knapsack. E swaps the dimension because weights are huge |
| F LCS | Two strings, plus reconstructing the string |
| G Longest Path | DP on a DAG |
| H Grid 1 | Grid paths with blocked cells |
| I Coins | Probability |
| J Sushi | Expected value (optional) |
| K Stones | Game: winning and losing states |
| L Deque | Interval DP as a minimax game |
| M Candies | Counting with a prefix-sum speed-up |
| N Slimes | Interval DP (merge cost) |
| O Matching | Bitmask |
| P Independent Set | Tree DP |

Q–Z are closer to competitive programming. X Tower (exchange-argument sort plus knapsack) is the one most worth doing; the 12-week plan adds Q, V and X.

## Ten-week plan {#plan}

About 12 hours a week: 1.5 hours on four weekdays plus 6 at the weekend {ours}. Do Striver's 180 modules in this order, not the sheet's.

The [Study plan](#/study-plan/calendar) runs these as calendar weeks 1-10 at 11 h a week, cut to 6-7 h from week 6 (about 10 new problems a week), then adds 4 h a week of re-solves and mocks in weeks 11-16.

| Week | Focus | Milestone |
|---|---|---|
| 1 | Arrays, hashing, prefix sums, two pointers. [Toolkit](#/coding/toolkit) drill. Books B1, two chapters | Baseline: 2 Mediums in 45 min, timed |
| 2 | Sliding window, stacks, monotonic stack and deque ([two-deque note](#/coding/note-two-deques)) | Explain the atMost(K) and two-deque tricks out loud |
| 3 | Binary search, including on the answer; intervals, sorting, heaps, greedy | A bug-free lower-bound template |
| 4 | Linked lists, trees, BSTs, tries | First mock |
| 5 | Graphs I: BFS/DFS, grids, multi-source, topological sort, union-find | Union-find and Kahn's algorithm from memory, under 5 min each |
| 6 | Graphs II: Dijkstra variants ([LC 1928 note](#/coding/note-dijkstra)), 0-1 BFS, state BFS, K-stops. Backtracking | One Dijkstra problem with an extra state dimension |
| 7 | DP I: 1D, state machine, knapsack, LIS, grid. AtCoder A–H. The [LC 309](#/coding/note-state-machine) and [Painting the Walls](#/coding/note-knapsack) notes | Draw the state diagram before coding, every time |
| 8 | DP II: strings, interval, tree, bitmask, DP plus binary search. Bit manipulation. AtCoder I–P | Reconstruct the answer, not just its value, in 2 DP problems |
| 9 | Stateful classes. liquidslr 3- and 6-month lists for your top 2 companies | 2 mocks; one is "design a class, then extend it" |
| 10 | Top 25-30 problems for companies 3-4. Follow-up drills. Re-solve weak problems | 3 mocks: one in a plain doc (Google), one with 2 problems in 40 min (Meta) |

**Weekly rhythm**

- 15-20 new problems (about 10 in weeks 6-10 on the Study plan), about 70% Medium, plus 5 earlier problems re-solved from memory {ours}.
- From week 4, take re-solves and mock problems from mixed topics, so you practise choosing the pattern yourself ([Mamano, Toolkit-X, Dec 2025](https://nilmamano.com/blog/toolkit) {H}; [Tech Interview Handbook, Dec 2026](https://www.techinterviewhandbook.org/coding-interview-study-plan/) {H}).
- After about 100 Mediums, make the non-Medium problems popular Hards; the data shows correlation, not proof ([Mroczka, interviewing.io, read Dec 2026](https://interviewing.io/blog/how-well-do-leetcode-ratings-predict-interview-performance) {M} {vendor}).
- One timed mock a week from week 4; 2-3 a week in weeks 9-10. The rest lives on Study plan: [mock count](#/study-plan/mock-plan), [readiness gate](#/study-plan/gates), [postponing](#/study-plan/postpone) and [postmortems](#/study-plan/after-every-mock).

**Shorter or longer**

- **8 weeks:** merge weeks 1+2 and 3+4. Do AtCoder A–H plus K, L, N, O and P. Keep weeks 9-10 as written.
- **12 weeks:** week 11 adds Tier 3 ([Range Module](https://leetcode.com/problems/range-module/) {H}, [Count Integers in Intervals](https://leetcode.com/problems/count-integers-in-intervals/) {H}, [The Skyline Problem](https://leetcode.com/problems/the-skyline-problem/) {H}) and AtCoder Q, V and X. Week 12 is Hard mixed sets from Airbnb, Databricks and Uber, plus 3 mocks.
- If a loop has a confirmed AI-assisted round, add the drills on [AI-assisted coding](#/ai/ai-coding).

## Language toolkit {#toolkit}

Know these cold so syntax doesn't cost interview minutes {ours}:

- **Python:** `heapq` (min-heap only; negate values for a max-heap), `collections.deque`, `bisect`, `Counter`, `defaultdict`, `functools.cache`. The standard library has no sorted container; `sortedcontainers` is third-party, so check the interview environment.
- **Java:** `PriorityQueue`, `ArrayDeque`, `TreeMap` and `TreeSet` (floor, ceiling), `HashMap`.

## Patterns and problems {#patterns}

Tick a problem once you solve it unaided in 25 minutes; (P) means LeetCode Premium. Company names come from the 2025 liquidslr tag lists ([resources](#/coding/resources)); an untagged problem is the pattern's template. Signal lines are our synthesis {ours}, and the worked notes' problems are ticked in [Worked notes](#/coding/your-notes).

### Hashing and prefix sums

*Signal:* pairs, frequency, "subarray sum equals K".

- [ ] [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) {H} · Google, Microsoft {id:dsa-subarray-sum-equals-k}
- [ ] [Contiguous Array](https://leetcode.com/problems/contiguous-array/) {H} · Microsoft {id:dsa-contiguous-array}
- [ ] [Minimum Penalty for a Shop](https://leetcode.com/problems/minimum-penalty-for-a-shop/) {H} · Stripe {id:dsa-minimum-penalty-for-a-shop}

### Two pointers

*Signal:* sorted input, pairs or triplets, palindromes, in-place partitioning.

- [ ] [3Sum](https://leetcode.com/problems/3sum/) {H} · Google, Meta {id:dsa-3sum}
- [ ] [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) {H} · Google, Meta, Airbnb, Microsoft, Nutanix {id:dsa-trapping-rain-water}
- [ ] [Move Pieces to Obtain a String](https://leetcode.com/problems/move-pieces-to-obtain-a-string/) {H} · Google {id:dsa-move-pieces}

### Sliding window

*Signal:* longest or shortest substring or subarray with a condition. *Follow-up:* exactly K = atMost(K) − atMost(K−1).

- [ ] [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) {H} · Google {id:dsa-longest-substring-no-repeat}
- [ ] [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) {H} · Rippling, Harness, Microsoft {id:dsa-minimum-window-substring}
- [ ] [Subarrays with K Different Integers](https://leetcode.com/problems/subarrays-with-k-different-integers/) {H} · the exactly-K trick {id:dsa-subarrays-k-different}
- [ ] [Permutation in String](https://leetcode.com/problems/permutation-in-string/) {H} · Databricks. Missing its fixed-size window cost one Microsoft India candidate the offer ([LeetCode Discuss, Dec 2025](https://leetcode.com/discuss/post/7433909/microsoft-sde-2-india-dec-2025-rejected-myk37/) {L}) {id:dsa-permutation-in-string}

### Monotonic stack

*Signal:* next greater or smaller, spans, histograms, visibility.

- [ ] [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) {H} {id:dsa-daily-temperatures}
- [ ] [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) {H} {id:dsa-largest-rectangle}
- [ ] [Number of Visible People in a Queue](https://leetcode.com/problems/number-of-visible-people-in-a-queue/) {H} · Rippling {id:dsa-visible-people}

### Monotonic deque

*Signal:* max or min of a sliding window; DP over a window. Start with the [two-deque note](#/coding/note-two-deques).

- [ ] [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) {H} · Nutanix {id:dsa-sliding-window-maximum}
- [ ] [Shortest Subarray with Sum at Least K](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/) {H} · deque over prefix sums {id:dsa-shortest-subarray-sum-k}
- [ ] [Jump Game VI](https://leetcode.com/problems/jump-game-vi/) {H} · DP plus deque {id:dsa-jump-game-vi}

### Binary search on an index or the answer

*Signal:* sorted data; "minimise the maximum"; "smallest capacity so that…". *Follow-up:* combine the check with BFS or union-find.

- [ ] [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) {H} · Google, Meta {id:dsa-first-last-position}
- [ ] [Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) {H} · Google, Nutanix {id:dsa-split-array-largest-sum}
- [ ] [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/) {H} · Google, Meta, Rippling, Microsoft {id:dsa-median-two-sorted}
- [ ] [Find the Safest Path in a Grid](https://leetcode.com/problems/find-the-safest-path-in-a-grid/) {H} · Google, Uber; binary search plus BFS {id:dsa-safest-path}

### Intervals and sweep line

*Signal:* meetings, merging, free time, calendars. *Follow-up:* online insertion with an ordered map.

- [ ] [Merge Intervals](https://leetcode.com/problems/merge-intervals/) {H} · 7+ lists {id:dsa-merge-intervals}
- [ ] [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/) {H} (P) · Google, Nutanix {id:dsa-meeting-rooms-ii}
- [ ] [Employee Free Time](https://leetcode.com/problems/employee-free-time/) {H} (P) · Airbnb {id:dsa-employee-free-time}
- [ ] [My Calendar I](https://leetcode.com/problems/my-calendar-i/) {H} · Uber {id:dsa-my-calendar-i}

### Heaps, top-K and k-way merge

*Signal:* "k largest", median of a stream, scheduling. *Follow-up:* sliding median with lazy deletion.

- [ ] [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) {H} · Google, Meta, Rippling {id:dsa-top-k-frequent}
- [ ] [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) {H} · Rippling, Airbnb, Microsoft, Apple, Cloudflare {id:dsa-merge-k-sorted}
- [ ] [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) {H} · Uber, Rippling {id:dsa-median-data-stream}
- [ ] [Task Scheduler](https://leetcode.com/problems/task-scheduler/) {H} · Google, Rubrik, Nutanix {id:dsa-task-scheduler}

### Trees

*Signal:* LCA, path sums, serialisation, views. *Follow-up:* iterative traversal for very deep trees.

- [ ] [Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) {H} · Meta {id:dsa-lca-binary-tree}
- [ ] [Step-By-Step Directions From a Binary Tree Node to Another](https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/) {H} · Databricks {id:dsa-step-by-step-directions}
- [ ] [Serialize and Deserialize Binary Tree](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) {H} · Nutanix {id:dsa-serialize-tree}
- [ ] [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) {H} · Nutanix {id:dsa-tree-max-path-sum}

### BFS: grid, multi-source, state

*Signal:* shortest path with unweighted edges; spreading; levels. *Follow-up:* state = (node, keys or obstacles left); bidirectional BFS.

- [ ] [Number of Islands](https://leetcode.com/problems/number-of-islands/) {H} · 6+ lists {id:dsa-number-of-islands}
- [ ] [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) {H} · Databricks; the coding part of one Microsoft India senior round {id:dsa-rotting-oranges}
- [ ] [Shortest Path in a Grid with Obstacles Elimination](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/) {H} · Databricks {id:dsa-obstacles-elimination}
- [ ] [Bus Routes](https://leetcode.com/problems/bus-routes/) {H} · Uber {id:dsa-bus-routes}

### Topological sort

*Signal:* dependencies, build order, cycle detection. *Follow-up:* lexicographically smallest order; spotting an ambiguous order.

- [ ] [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) {H} · Uber, Apple, Nutanix {id:dsa-course-schedule-ii}
- [ ] [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) {H} (P) · Uber, Airbnb {id:dsa-alien-dictionary}
- [ ] [Longest Increasing Path in a Matrix](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) {H} · Nutanix {id:dsa-longest-increasing-path}

### Union-find

*Signal:* connectivity over time, merging groups, "earliest moment". *Follow-up:* online additions; processing offline in reverse.

- [ ] [The Earliest Moment When Everyone Become Friends](https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/) {H} (P) · Uber {id:dsa-earliest-moment}
- [ ] [Number of Islands II](https://leetcode.com/problems/number-of-islands-ii/) {H} (P) · Uber {id:dsa-number-of-islands-ii}
- [ ] [Accounts Merge](https://leetcode.com/problems/accounts-merge/) {H} · Airbnb {id:dsa-accounts-merge}
- [ ] [Making A Large Island](https://leetcode.com/problems/making-a-large-island/) {H} · Uber {id:dsa-large-island}

### Dijkstra and variants

*Signal:* weighted shortest path, minimum effort, cost under a limit. *Follow-up:* put the new constraint in the state. Start with the [LC 1928 note](#/coding/note-dijkstra).

- [ ] [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) {H} · Stripe, Airbnb {id:dsa-cheapest-flights}
- [ ] [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) {H} · Nutanix {id:dsa-minimum-effort}
- [ ] [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) {H} · minimax path {id:dsa-swim-rising-water}
- [ ] [Minimum Cost to Make at Least One Valid Path in a Grid](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/) {H} · 0-1 BFS {id:dsa-valid-path-0-1-bfs}

### Backtracking

*Signal:* enumerate subsets, permutations or paths. *Follow-up:* pruning, memoisation.

- [ ] [Subsets](https://leetcode.com/problems/subsets/) {H} · Meta {id:dsa-subsets}
- [ ] [Word Search](https://leetcode.com/problems/word-search/) {H} · Uber, Microsoft {id:dsa-word-search}
- [ ] [Brace Expansion](https://leetcode.com/problems/brace-expansion/) {H} (P) · Stripe {id:dsa-brace-expansion}

### Tries

*Signal:* prefix search, word dictionaries, autocomplete.

- [ ] [Implement Trie](https://leetcode.com/problems/implement-trie-prefix-tree/) {H} · Nutanix {id:dsa-implement-trie}
- [ ] [Word Search II](https://leetcode.com/problems/word-search-ii/) {H} · Airbnb {id:dsa-word-search-ii}
- [ ] [Design File System](https://leetcode.com/problems/design-file-system/) {H} (P) · Airbnb {id:dsa-design-file-system}

### DP: state machine

*Signal:* each step leaves you in one of a few named states. Start with the [LC 309 note](#/coding/note-state-machine).

- [ ] [Best Time to Buy and Sell Stock with Transaction Fee](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/) {H} {id:dsa-stock-fee}
- [ ] [Best Time to Buy and Sell Stock IV](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/) {H} · state = transactions used × holding {id:dsa-stock-iv}

### DP: knapsack

*Signal:* each item is used once (or without limit), adds to a budget, and you optimise something else. Start with the [Painting the Walls note](#/coding/note-knapsack).

- [ ] [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) {H} {id:dsa-partition-equal-subset}
- [ ] [Ones and Zeroes](https://leetcode.com/problems/ones-and-zeroes/) {H} · 2D capacity {id:dsa-ones-and-zeroes}
- [ ] [Coin Change](https://leetcode.com/problems/coin-change/) {H} · Microsoft, Airbnb; unbounded {id:dsa-coin-change}
- [ ] [Coin Change II](https://leetcode.com/problems/coin-change-ii/) {H} · Apple {id:dsa-coin-change-ii}

### DP: LIS and sequences

*Signal:* best increasing chain; non-overlapping jobs. *Follow-up:* O(n log n) with binary search.

- [ ] [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) {H} {id:dsa-lis}
- [ ] [Russian Doll Envelopes](https://leetcode.com/problems/russian-doll-envelopes/) {H} · Google; 2D LIS {id:dsa-russian-doll}
- [ ] [Maximum Profit in Job Scheduling](https://leetcode.com/problems/maximum-profit-in-job-scheduling/) {H} · Airbnb; DP plus binary search {id:dsa-job-scheduling}

### DP: grid and two strings

*Signal:* grid paths; matching or editing two strings. *Follow-up:* reconstruct the answer; one-row memory.

- [ ] [Maximal Square](https://leetcode.com/problems/maximal-square/) {H} · Google, Airbnb {id:dsa-maximal-square}
- [ ] [Edit Distance](https://leetcode.com/problems/edit-distance/) {H} {id:dsa-edit-distance}
- [ ] [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) {H} {id:dsa-lcs}
- [ ] [Cherry Pickup](https://leetcode.com/problems/cherry-pickup/) {H} · Harness {id:dsa-cherry-pickup}

### DP: interval, partition, tree, bitmask

*Signal:* merge or split ranges; subtree results; small sets as masks.

- [ ] [Minimum Difficulty of a Job Schedule](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/) {H} · Microsoft; partition {id:dsa-job-difficulty}
- [ ] [Burst Balloons](https://leetcode.com/problems/burst-balloons/) {H} · interval {id:dsa-burst-balloons}
- [ ] [Binary Tree Cameras](https://leetcode.com/problems/binary-tree-cameras/) {H} · Nutanix; tree {id:dsa-tree-cameras}
- [ ] [Optimal Account Balancing](https://leetcode.com/problems/optimal-account-balancing/) {H} (P) · Stripe; bitmask {id:dsa-account-balancing}

### Greedy

*Signal:* scheduling, reach, fuel. *Follow-up:* prove it with an exchange argument, or show a counterexample.

- [ ] [Jump Game](https://leetcode.com/problems/jump-game/) {H} · Google {id:dsa-jump-game}
- [ ] [Gas Station](https://leetcode.com/problems/gas-station/) {H} · Meta {id:dsa-gas-station}
- [ ] [Minimum Number of Refueling Stops](https://leetcode.com/problems/minimum-number-of-refueling-stops/) {H} · Uber {id:dsa-refueling-stops}

### Bit manipulation

*Signal:* a single odd one out, subsets as masks, IP addresses and CIDR blocks.

- [ ] [Single Number](https://leetcode.com/problems/single-number/) {H} · the XOR trick {id:dsa-single-number}
- [ ] [IP to CIDR](https://leetcode.com/problems/ip-to-cidr/) {H} (P) · Databricks, Airbnb {id:dsa-ip-to-cidr}

### Stateful class design

*Signal:* "design X" with operations such as get, put, hit or snapshot. *Follow-up:* thread safety, TTL, persistence, scale.

- [ ] [Time Based Key-Value Store](https://leetcode.com/problems/time-based-key-value-store/) {H} · Databricks, Rippling {id:dsa-time-based-kv}
- [ ] [Snapshot Array](https://leetcode.com/problems/snapshot-array/) {H} · Databricks, Rubrik, Nutanix {id:dsa-snapshot-array}
- [ ] [Simple Bank System](https://leetcode.com/problems/simple-bank-system/) {H} · Stripe, Airbnb {id:dsa-simple-bank}
- [ ] [Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) {H} · Apple {id:dsa-insert-delete-getrandom}

LRU, LFU and the hit counter are ticked on the [LLD problem set](#/lld/problem-set), with their thread-safe follow-ups; the concurrency set is on [Concurrency](#/lld/concurrency).

### Parsing and simulation

*Signal:* messy input, rules, step-by-step state (Stripe, Airbnb, Apple).

- [ ] [Text Justification](https://leetcode.com/problems/text-justification/) {H} · Airbnb, Nutanix {id:dsa-text-justification}
- [ ] [Basic Calculator II](https://leetcode.com/problems/basic-calculator-ii/) {H} · Apple, Airbnb {id:dsa-basic-calculator-ii}
- [ ] [Invalid Transactions](https://leetcode.com/problems/invalid-transactions/) {H} · Stripe {id:dsa-invalid-transactions}
- [ ] [Simplify Path](https://leetcode.com/problems/simplify-path/) {H} · Meta {id:dsa-simplify-path}

## Coding resources, one per need {#resources}

| Need | Resource | Why, and how to use it | Fallback |
|---|---|---|---|
| Main problem list | [Striver's 180, read Dec 2026](https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems) {H} | P0. 179 problems in 17 pattern modules, heaviest on graphs (29) and DP (19), which suits Google and Uber. Thin on tries, bit manipulation and design classes: the [checklist](#/coding/patterns) fills those | No second list. Grind 75 or NeetCode 150 only as a last "missed a classic?" check, because they overlap heavily |
| DP types and Google-style variations | AtCoder Educational DP: [link, A–P table and order](#/coding/atcoder-dp) | P0. One task per DP type, ideal for constraint-change follow-ups | None needed |
| Company tag lists | [liquidslr/leetcode-company-wise-problems](https://github.com/liquidslr/leetcode-company-wise-problems) {M} | Freshest free data (README 1 June 2025, description 20 Oct 2025). Start with the 3- and 6-month CSVs | LeetCode Premium for one month before the loop: live tags beat any snapshot |
| Older tag lists (history only) | [krishnadey30/LeetCode-Questions-CompanyWise](https://github.com/krishnadey30/LeetCode-Questions-CompanyWise) {M} (bulk data Aug 2020) · [hxu296/leetcode-company-wise-problems-2022](https://github.com/hxu296/leetcode-company-wise-problems-2022) {M} (May 2022) | Shows long-running favourites | Don't plan from them |
| A walkthrough after 25 minutes stuck | NeetCode videos, via the [NeetCode 250 list](https://neetcode.io/practice/practice/neetcode250) {H} | Pattern-organised videos; watch, then redo the problem 2 days later | Striver's video for the same problem |
| Getting unstuck: the reasoning | [Mamano, free resources, Aug 2025](https://nilmamano.com/blog/bctci-free-resources) {H} | The boosters diagram and interview checklist behind [MIKE](#/coding/when-stuck) | Books B1, two chapters |

## Where coding experts disagree {#experts-disagree}

| Question | Positions | Our call |
|---|---|---|
| How long to stay stuck before reading the solution | NeetCode: 15-20 minutes ([lesson, Jul 2026](https://neetcode.io/courses/lessons/how-to-use-neetcode-effectively) {H}). Mroczka and Mamano: try first, no number. This page: 25 minutes | Keep 25 minutes, then redo from scratch 2 days later. The [readiness gate](#/study-plan/gates) tells you when to stop |
| When to add Hards | Tech Interview Handbook: only in the final week ([study plan, Dec 2026](https://www.techinterviewhandbook.org/coding-interview-study-plan/) {H}). interviewing.io data: popular Hards after about 100 Mediums ([Mroczka, read Dec 2026](https://interviewing.io/blog/how-well-do-leetcode-ratings-predict-interview-performance) {M} {vendor}) | After about 100 Mediums. Google, Databricks, Airbnb and Uber lean Hard |
| How many problems | Grind 75, up to 169 ([Grind 75, Dec 2026](https://www.techinterviewhandbook.org/grind75/about) {H}); NeetCode 150 or 250; Striver's 180. interviewing.io data: returns flatten past about 500 ([Mroczka, read Dec 2026](https://interviewing.io/blog/how-well-do-leetcode-ratings-predict-interview-performance) {M} {vendor}) | No count target. One main list plus company lists; track patterns covered |

<details class="more"><summary>Considered and left out (8)</summary>

- **Separate passes through Blind 75, Grind 75 or NeetCode 150/250:** they overlap Striver's 180 heavily.
- **Striver A2Z and Coding Interview University:** beginner courses that take months.
- **LeetCode Patterns (Sean Prashad):** the signal lines in the checklist do the same job.
- **The Books B1 reference sheets (Trigger Catalog and others):** they duplicate the checklist signals and the 45-minute plan.
- **Tech Interview Handbook's advice that DP is low priority** ([study plan, Dec 2026](https://www.techinterviewhandbook.org/coding-interview-study-plan/) {H}): it doesn't fit Google-style loops, so AtCoder DP stays P0.
- **Google's banned-question list (Blind, 2017):** old and unconfirmed; it changes nothing you do.
- **Single-report question examples (Google India, Uber geometry):** reported themes live on company pages.
- **LeetCode contests:** contest rating showed no meaningful link to interview results ([Mroczka, read Dec 2026](https://interviewing.io/blog/how-well-do-leetcode-ratings-predict-interview-performance) {M} {vendor}).

</details>
