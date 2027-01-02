> [!INTERVIEW]
> - **Where it counts:** a core round at Uber, Rippling, Stripe, Databricks, Rubrik, Nutanix, Microsoft and Harness. At Google and Meta it shows up only as clean, modular code inside coding rounds ([company table](#/lld/targets)).
> - **The signal:** working code that absorbs several follow-ups in a row and stays correct when you make it thread-safe.

> [!JOB]
> - **Carries over:** clean interfaces, SOLID as code-review vocabulary, testability through injected dependencies, concurrency primitives, state machines {ours}.
> - **Mostly interview-only:** naming many GoF patterns, full UML, extensibility for imagined futures {ours}.
> - **Make it count twice:** score your own old code against the [LLD rubric](#/lld/rubric), and run the [thread-safety probes](#/lld/thread-safety) on the next concurrent change you review, AI-written locks included {ours}. Production depth: [Code review](#/code-review), [Reliability patterns](#/reliability), [Testing](#/testing).

> [!TLDR]
> - "LLD" is four different rounds: whiteboard OOD, machine coding (runnable, 60-120 min), practical rounds (integration, bug bash) and concurrency or system programming. Ask each recruiter which one you'll get ([script](#/lld/formats)).
> - Google L5 and Meta E5 loops have no standard LLD round. Put that time into [Coding](#/coding).
> - Working code beats a pretty design. Get one command running end to end through a driver by minute 40, then add features in priority order.
> - At senior level, expect several "what if" follow-ups in a row, and "now make it thread-safe" whenever state is shared.
> - Build the 15 problems in the [problem set](#/lld/problem-set), each runnable in 90 minutes with tests. Use a pattern only where it removes branching.
> - Practical rounds reward reading and testing: hypothesis-first debugging with a regression test per bug, and integrations that survive retries, duplicates and 429/503 responses.

## Which LLD round you will get {#formats}

| Format | Length | You produce | Must run? | Where it shows up |
|---|---|---|---|---|
| **Whiteboard OOD** | ~35-60 min | Entities, a simplified class diagram, method signatures, pseudocode for key methods | Usually no | Microsoft, Harness, Apple (inside loops), some Airbnb and Uber Freight loops |
| **Machine coding** | 60-120 min | An in-memory app with a `main` or driver, then a demo | Yes | Uber (Coding 2), Rippling, India product companies |
| **Practical** | 45-60 min each | An integration built from API docs, or bug fixes in an unfamiliar repo, in your own IDE | Yes | Stripe; Cloudflare and Rubrik (debugging) |
| **System programming / concurrency** | ~60 min | A thread-safe cache, log writer, crawler or scheduler, often in pseudocode | Sometimes | Databricks (official), Rubrik, Nutanix |
| **AI-assisted codebase** | ~60 min | Fix, extend and optimise a multi-file project with an AI chat | Yes | Meta, Stripe, Rippling, Harness, some Uber loops. Taught on [AI aptitude](#/ai) |

Evidence for each row: [company table](#/lld/targets).

> [!SCRIPT]
> Is there a low-level design, machine-coding or practical round in my loop? Do you expect runnable code or pseudocode? Will I use my own IDE, and is any AI tool allowed in that round?

## LLD at the companies covered {#targets}

LLD-type rounds only; full loops, timelines and question themes are on each company page.

| Company | What to expect at senior level | Concurrency | Sources |
|---|---|---|---|
| [Google](#/google) | No dedicated LLD round at L5. A design-a-data-structure problem (e.g. a logger rate limiter) sometimes appears inside a coding round | Low | [Educative, Google guide](https://www.educative.io/interview/companies/google) {M}; [LeetCode, L5 Bengaluru, Feb 2026](https://leetcode.com/discuss/post/7610148/google-l5-interview-experience-onsite-ba-mk1z/) {L} |
| [Meta](#/meta) | No LLD round at E5. Since Oct 2025 one coding round is AI-assisted on a multi-file codebase, so reading an object model fast is the skill that transfers | Low | [Hello Interview, Meta AI round](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M} |
| [Stripe](#/stripe) | Practical coding, bug bash and integration ([below](#/lld/practical-rounds)). API design sits inside system design | Medium (retries, idempotency) | [Prepfully, Oct 2026](https://prepfully.com/interview-guides/stripe-software-engineer) {M} |
| [Rippling](#/rippling) | A 90-min round in two parts: build something practical (e.g. a small REST service), then discuss changes and scaling. AI optional, with a different rubric | Low-medium | [interviewing.io, Rippling](https://interviewing.io/rippling-interview-questions) {M} |
| [Databricks](#/databricks) | Official "System Programming" round: multithreading, synchronization and I/O in pseudocode, single-threaded first, then multi-threaded. A panel is 4-6 one-hour interviews drawn from six types, so it isn't guaranteed. Coding wants production-quality code with tests. Interviewers keep adding conditions; a staff candidate was expected to know roughly how long an SSD write takes | High | [Databricks prep PDF, Apr 2025](https://www.databricks.com/sites/default/files/2025-04/engineering-careers-site-interview-prep-april-2025-002.pdf) {H} {outdated}; [interviewing.io, Databricks](https://interviewing.io/databricks-interview-questions) {M} |
| [Uber](#/uber) | Coding 2, "Depth in Specialization" (60 min). For backend, reported as runnable, thread-safe OOD with your own tests. One Uber Freight interviewer valued class design over running code: ask | High | [Uber backend guide](https://jobs.uber.com/en/uber-interview-guide/backend-engineering-interview-guide/) {H}; [Educative, Uber LLD, Dec 2026](https://www.educative.io/interview/companies/uber/low-level-design-interview) {M}; [PracHub, Sep 2026](https://prachub.com/interview-questions/low-level-design-of-an-in-memory-file-system-with-mkdir-and-ls) {L} |
| [Airbnb](#/airbnb) | Some loops have an OOD round where the code must run, so you write `main` yourself | Low-medium | [PracHub, Senior+, Sep 2025](https://prachub.com/interview-experiences/airbnb-senior-software-engineer-interview-experience-a-whiteboard-ood-round-where-even-checking-the-docs-had-to-be-documented) {L} |
| [Microsoft](#/microsoft) | ~45-60 min LLD (parking lot, vending machine, logging framework) with a basic working version; SOLID, State and Strategy probed. At IC4 and up it often merges into system design (an India L63 loop had one 1.5-hour design + LLD round) | Low-medium | [Educative, Microsoft LLD, Dec 2026](https://www.educative.io/interview/companies/microsoft/low-level-design-interview) {M}; [LeetCode, Dec 2025](https://leetcode.com/discuss/post/7451130/microsoft-senior-software-engineer-sse-l-1i16/) {L} |
| [Apple](#/apple) | Team-owned loops. OOD tasks (design, code, or review and extend supplied code) appear inside onsite rounds; no confirmed standalone round | Varies by team | [Educative, Apple LLD, Dec 2026](https://www.educative.io/interview/companies/apple/low-level-design-interview) {L} |
| [Cloudflare](#/cloudflare) | Practical live coding (a Battleship-style game in one report), a debugging round in some loops, some take-homes | Medium | [Design Gurus, Sep 2026](https://www.designgurus.io/blog/cloudflare-interview-guide) {L}; [PracHub, Apr 2026](https://prachub.com/interview-experiences/cloudflare-software-engineer-interview-with-battleship-coding-and-austin-office-tour-3f1fddb771) {L} |
| [Rubrik](#/rubrik) | LLD + concurrency rounds, debugging buggy multithreaded code, and a dependency-aware job scheduler | Very high | [LeetCode, L4, May 2025](https://leetcode.com/discuss/post/6730864/swe-l4-interview-experience-at-rubrik-20-gxtp/) {L} {outdated}; [LeetCode, G6, 2026](https://leetcode.com/discuss/post/8026140/rubrik-interview-experience-g6-by-anonym-7tu8/) {L} |
| [Nutanix](#/nutanix) | LLD plus OS, multithreading and LRU-variant questions. Senior 2025-2026 data is thin: prepare OS + concurrency + LLD | High | [LeetCode, Nov 2024](https://leetcode.com/discuss/post/6144324/) {L} {outdated} |
| [Harness](#/harness) | A Jan 2026 India senior loop had its own LLD round (Glassdoor). The official guide names Design and an AI round on an existing codebase, not LLD | Low-medium | [Harness India candidate guide](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H}; [Glassdoor, Jan 2026](https://www.glassdoor.com/Interview/Harness-Interview-E1828521-RVW103198971.htm) {L} |

**India vs US and London.** India loops expect runnable code and a demo in machine coding ([workat.tech, what is machine coding, undated](https://workat.tech/machine-coding/article/what-is-a-machine-coding-round-omfn1w54ojlg) {M}); no London-specific LLD differences were found. Pattern names: see [our call](#/lld/disagree).

## Senior signals in LLD rounds {#senior}

1. **Several "what if we..." follow-ups in a row.** A junior gets little extensibility talk and a mid-level candidate gets one or two ([Hello Interview, LLD delivery](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/delivery) {M}).
2. **Concurrency is the default follow-up.** Hello Interview says it "should be assumed any time shared state exists" ([Hello Interview, concurrency](https://www.hellointerview.com/learn/low-level-design/concurrency/intro) {M}). Answer it with the [thread-safety probes](#/lld/thread-safety).
3. **You drive scope.** Propose the cut yourself: "I'll build X, Y, Z now; A and B are designed for, not built" {ours}.
4. **Uber L5A:** rehearse why your concurrency approach beats the alternatives ([Educative, Uber LLD, Dec 2026](https://www.educative.io/interview/companies/uber/low-level-design-interview) {M}). The L5A past-system round is on [Uber](#/uber).

## Machine coding: the 90-minute round {#machine-coding}

**The format** (Flipkart-style, from the [workattech Flipkart repo](https://github.com/workattech/flipkart-machine-coding-round) {M}):

| Phase | Time | What happens |
|---|---|---|
| Pre-coding | 15 min | Clarify requirements and scope |
| Coding | 90 min | Write executable code, with possible checkpoints |
| Post-coding | 15 min | Demo, then run the interviewer's test cases |

- **No UI, no database, no framework.** Keep state in memory and give the code a `main` or driver so it's easy to test ([workat.tech, what is machine coding](https://workat.tech/machine-coding/article/what-is-a-machine-coding-round-omfn1w54ojlg) {M}).
- **Bring your own laptop:** the provided IDE may be limited (Flipkart repo).
- **Still current.** A Sep 2026 Flipkart report: a 90-min inventory build, then concurrency follow-ups (two threads buying the last unit, locking strategy) ([LeetCode, Sep 2026](https://leetcode.com/discuss/post/8567797/flipkart-sde2-interview-experience-septe-ymsa/) {L}). Uber India and Rippling Bengaluru run similar rounds.

**Run the 90 minutes like this** (time boxes {ours}, built on [workat.tech, how to ace](https://workat.tech/machine-coding/article/how-to-ace-machine-coding-round-hi8lnpp8tlmo) {M}):

1. **0-10 min:** write requirements and out-of-scope items as comments at the top of the file. Mark the must-haves and say your assumptions out loud.
2. **10-20 min:** entities, relationships, interfaces. Estimate time per requirement and rank them.
3. **20-40 min:** get one thin path running end to end through the driver.
4. **40-80 min:** add requirements in priority order. Commit after each one, so a working version always exists.
5. **80-90 min:** error handling, a demo script, 2-3 unit tests.
6. **Demo:** an overview, not a line-by-line tour: what's done and how the design takes new features. Run your sample input, then offer to run theirs.

> [!WARNING] No driver means no demo
> workat.tech calls it "a red flag" to chase extensibility and leave required features unfinished. An Uber L5A India candidate wrote the interfaces and classes but never the driver, and was ghosted ([LeetCode, Jun 2025](https://leetcode.com/discuss/post/6840488/) {L} {outdated}).

**Your reusable skeleton.** Keep this layout in muscle memory so the first 5 minutes of coding are automatic {ours}:

```
model/        plain domain objects (Vehicle, Slot, Ticket) with validation
service/      orchestrators holding business rules (ParkingService)
strategy/     swappable policies (SlotAllocationStrategy, FeeStrategy)
repository/   in-memory storage behind an interface (Map-backed)
exception/    custom exceptions with clear messages
util/         Clock and IdGenerator interfaces (inject for tests)
Main / Driver parses commands or runs a scripted demo
tests/        a few unit tests for core rules
```

## Whiteboard OOD: the 35-minute framework {#whiteboard-ood}

Hello Interview's delivery framework ([LLD delivery](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/delivery) {M}):

1. **Requirements** (~5 min): scope it yourself; write in-scope and out-of-scope.
2. **Entities and relationships** (~3 min).
3. **Class design** (~10-15 min): state and methods per class.
4. **Key methods** (~10 min): pseudocode unless told otherwise; ask. Finish by tracing one concrete scenario through your classes (1-2 min) and fixing bugs live.
5. **Extensibility** (~5 min, if time and level allow): the "what if" follow-ups.

- **Notation:** simplified class notation (class, state, key methods), not full UML, which Hello Interview calls outdated. If asked for UML, ask whether simplified is fine (same source); workat.tech calls UML optional ([how to ace](https://workat.tech/machine-coding/article/how-to-ace-machine-coding-round-hi8lnpp8tlmo) {M}). **Exception:** one 2024 Nutanix Bengaluru mid-level report expected UML and interaction flows ([LeetCode, Feb 2024](https://leetcode.com/discuss/post/4815315/) {L} {outdated}), so ask that recruiter.
- **Code or pseudocode:** US Big Tech leans to partial code in a real language. India and Asia LLD rounds expect structured pseudocode with vaguer requirements ([Hello Interview, LLD intro](https://www.hellointerview.com/learn/low-level-design/in-a-hurry/introduction) {M}). India *machine coding* still needs runnable code.

## Practical rounds: bug bash, integration, build {#practical-rounds}

Stripe is the main example. It publishes no round guide, so this comes from prep sites and candidate reports.

| Round | What happens | How to win it | Sources |
|---|---|---|---|
| **Practical coding** | Algorithm-light, multi-part, scenario-driven problems (around LeetCode Medium) in your local IDE | Compiling, passing code for at least the first two parts. Readable beats clever: Prepfully says Stripe "explicitly penalizes over-engineered code" | [Prepfully, Oct 2026](https://prepfully.com/interview-guides/stripe-software-engineer) {M}; [interviewing.io, Stripe](https://interviewing.io/stripe-interview-questions) {M} |
| **Bug bash / bug squash** | An unfamiliar, undocumented repo with planted bugs (3-5 per Prepfully {vendor}) or failing tests | The steps below. Bugs are independent, so move on when stuck. interviewing.io wants you to "test different approaches" | Prepfully; interviewing.io |
| **Integration** | Read unfamiliar API docs and a repo, then build a working integration in 3-5 incremental tasks (e.g. paginate data, extract from files, call external APIs). Docs and web search allowed | Happy-path code is only part of the score. Handle retries, duplicate webhooks, idempotency, and 400/429/503 responses | Prepfully; [DG Learning, Jun 2026](https://dglearning.substack.com/p/inside-the-stripe-2026-interview) {L} |
| **API design** | Inside system design for senior loops: contracts, idempotency keys, pagination, versioning | Taught on [System design](#/system-design) | Prepfully |
| **AI-assisted programming** | Reported from 2026; sources conflict on whether AI is allowed at all | Taught on [AI aptitude](#/ai). Practise bug bash and integration **without** AI: one 2026 candidate said only web lookups are allowed there ([Prepfully](https://prepfully.com/interview-guides/stripe-software-engineer) {L}) | Prepfully; interviewing.io |

**Bug bash, step by step** (steps 2-4 from Prepfully above; step 1 {ours}):

1. Run the tests and read the failure output before reading code.
2. Say a hypothesis out loud, then confirm it with a print, a debugger or a narrower test.
3. Make the smallest fix that explains the failure.
4. Add a regression test for that bug, then move to the next one.

**Drill it** {ours}: [RepoGym](https://repogym.app/problems?kind=bug-fix) {L} has small repos, each with a bug ticket and tests. A problem is one ticket, not the 3-5 independent bugs of a real bug bash, so do two Intermediate ones or one Hard one per 45-minute sitting, aloud and without AI. Caveats are on [LLD resources](#/lld/resources).

**Integration, step by step** (steps 1 and 4 from Prepfully; 2-3 {ours}):

1. Set up the environment before the day. Setup instructions come in advance; Prepfully reports candidates losing the first 15 minutes to installing tools.
2. Read the docs for auth, pagination and error codes before writing code.
3. Get part 1 working end to end, then add each part in order.
4. Add retries with backoff and jitter, idempotency keys and duplicate handling once the happy path works.

- **Reported themes:** rate limiters, messy financial data parsing, currency conversion as graph search ([DG Learning, Jun 2026](https://dglearning.substack.com/p/inside-the-stripe-2026-interview) {L}); masking card numbers in logs, a simple identity and access system ([interviewing.io, Stripe](https://interviewing.io/stripe-interview-questions) {M}).
- **You may not finish.** In 8 Stripe reports from Feb-Oct 2026, no onsite candidate finished every integration part (about 3.5 of 5), and one got an offer anyway. These were entry-level loops, not senior ([fastprep compilation](https://www.fastprep.io/experience/2025-2026-stripe-engineering-screens-and-onsites-22-experiences-part-1-4q4q2bkk7e) {L} {vendor}).
- **Build round (Rippling):** a tiny REST service in 90 minutes, then what you'd change and how it scales ([company table](#/lld/targets)). Drill it in week 6 of the [practice order](#/lld/practice-order).

## How LLD rounds are scored {#rubric}

Merged from the Flipkart repo, workat.tech, Hello Interview and the Databricks PDF, all linked above {ours}.

| Criterion | Senior "good" | Red flag |
|---|---|---|
| **Working code** | Runs end to end early. Demo with sample input. Bad input doesn't crash it | No driver. Crashes in the demo. "Almost done" |
| **Requirements** | Sharp questions. Scope written down. Must-haves ranked | Assumes unstated rules. Bonus features first |
| **Modularity** | Models, services, strategies, driver. Rules live with the data they guard | A god class. Logic in `main` |
| **Extensibility** | A new vehicle type, fee rule or eviction policy is a new class. Absorbs several follow-ups | `if/else` chains on type. A rewrite per follow-up |
| **Restraint** | A pattern only where it removes real complexity | Pattern soup. An abstract factory for two classes |
| **Testability** | Clock, ID generator and storage injected. A few unit tests or a scripted driver | Hard-coded current time. Static singletons everywhere |
| **Error handling** | Validates input. Custom exceptions or result types | Silent failures. Swallowed exceptions |
| **Concurrency** | Names the shared state. Smallest correct lock scope. I/O outside critical sections | `synchronized` on everything. A lock held during a network call |
| **Self-verification** | Traces a scenario and fixes bugs live | Waits for the interviewer to find bugs |

**SOLID in interview terms** {ours}:
- **S:** `ParkingLot` doesn't calculate fees; a `FeeStrategy` does.
- **O:** a new eviction policy is a new `EvictionPolicy` class; `Cache` doesn't change.
- **L:** any `Vehicle` subtype works wherever `Vehicle` is expected, with no "unsupported" overrides.
- **I:** small interfaces (`Readable`, `Writable`), not one `Storage` with 15 methods.
- **D:** services take `Clock`, `Repository` and `Notifier` interfaces in the constructor, so tests pass fakes.

## Design patterns that show up {#patterns}

| Pattern | Use it for | Problems where it fits |
|---|---|---|
| **Strategy** | Swappable algorithms | Fees, eviction (LRU vs LFU), rate-limit algorithm, split types |
| **State** | Allowed actions depend on current state | Vending machine, ATM, elevator, order lifecycle, circuit breaker |
| **Observer** | Notify many listeners | Elevator displays, alerts, pub-sub |
| **Factory** | Create the right subtype from input | Vehicle types, command parsing |
| **Command + Memento** | Queue, undo and roll back operations | CLI apps, KV store with nested transactions |
| **Composite** | Treat a tree of items uniformly | File system |
| **Decorator** | Add behaviour without subclass explosion | Logger enrichers, middleware |
| **Chain of responsibility** | Pass a request along handlers | Log levels, ATM note dispenser, validation |
| **Singleton** | One shared instance; hurts testability, so prefer passing one instance in | Logger, config |

- **Restraint wins.** Refactoring Guru's own criticism page warns against applying patterns everywhere and notes that Strategy is often just a lambda ([Refactoring Guru](https://refactoring.guru/design-patterns/criticism) {M}).
- **Say the reason first, the name second** ([our call](#/lld/disagree)).

## Concurrency: what to know and code {#concurrency}

**Where it's tested hardest:** Databricks (official round), Uber (follow-ups "usually push" on thread safety, per [Educative](https://www.educative.io/interview/companies/uber/low-level-design-interview) {M}), Rubrik and Nutanix.

**Three problem types** ([Hello Interview, concurrency](https://www.hellointerview.com/learn/low-level-design/concurrency/intro) {M}). Most questions start with correctness; the other two come as follow-ups.

| Type | Symptom | Tools | Typical prompt |
|---|---|---|---|
| **Correctness** | Check-then-act or read-modify-write corrupts shared state | Locks, atomics, thread confinement | Two cars take one spot; last item in stock |
| **Coordination** | Threads hand off work or wait for each other | Blocking queues, actors, event loops (condition variables underneath) | Producer-consumer, async logger, scheduler, crawler |
| **Scarcity** | More demand than resources | Semaphores, resource pools | Connection pool, max N downloads, rate limiter |

**Problems to be able to code** (plus the rate limiter and hit counter in the [problem set](#/lld/problem-set)):

| Problem | Key ideas | Reported at |
|---|---|---|
| **Thread-safe LRU with TTL** | `get` reorders the list, so reads need exclusive access (or striped locks per shard). Lazy expiry plus a background sweeper. Read-write locks as a follow-up | Databricks "cache library" ([Blind, Mar 2025](https://www.teamblind.com/post/databricks-multithreadingconcurrency-round-for-staff-engineer-role-2wiukrs8) {L} {outdated}) |
| **Loading cache, single-flight** | Concurrent misses for one key cause one fetch; others wait on a future. Clear the in-flight entry on failure. A per-key version blocks stale results | Databricks chunked file reader ([DEV, Dec 2026](https://dev.to/sahil_30/databricks-concurrency-interview-the-lock-is-the-easy-part-28pg) {L}) |
| **Bounded blocking queue** | One lock, two conditions (`notFull`, `notEmpty`), always wait in a `while` loop. Say whether full means block, time out or reject | [LeetCode 1188](https://leetcode.com/problems/design-bounded-blocking-queue/) {H} (premium) |
| **Job scheduler** | Priority queue by run time; a worker waits for the earliest deadline and wakes when an earlier task arrives. DAG variant: track in-degree and release a child when its last parent finishes | Rubrik "system coding" ([LeetCode, L4, May 2025](https://leetcode.com/discuss/post/6730864/swe-l4-interview-experience-at-rubrik-20-gxtp/) {L} {outdated}) |
| **Multithreaded crawler** | Mark a URL seen when enqueued, not when fetched. Count outstanding tasks to know when to stop. Bound concurrency | Databricks; [LeetCode 1242](https://leetcode.com/problems/web-crawler-multithreaded/) {H} (premium) |
| **Async logger / log writer** | Callers enqueue; a background thread batches and flushes. Trade throughput, latency and durability (fsync policy). Back-pressure when full; flush on shutdown | Databricks ([interviewing.io, Databricks](https://interviewing.io/databricks-interview-questions) {M}) |
| **Connection pool** | A semaphore for capacity plus a queue of real objects. Release in `finally` | Hello Interview concurrency (above) |
| **Debug a buggy concurrent program** | Races, missing visibility (`volatile`), lock-order deadlocks, `if` instead of `while` around `wait()`, leaked permits | Rubrik: a ~170-180 line "sleeping barber"-style task with a deadlock ([LeetCode, G6, 2026](https://leetcode.com/discuss/post/8026140/rubrik-interview-experience-g6-by-anonym-7tu8/) {L}) |

**Warm-ups.** Do the six free problems in the [LeetCode concurrency set](https://leetcode.com/problemset/concurrency/) {H}. An engineer who went through the Databricks process told interviewing.io the round goes beyond LeetCode, but these are "a huge help" ([interviewing.io, Databricks](https://interviewing.io/databricks-interview-questions) {M}).

**Language notes.** Pick one language for all LLD prep: whatever you write fluently without autocomplete. Databricks is language-agnostic but expects fluency (Databricks PDF).

| Language | Know | Recency note |
|---|---|---|
| **Java** | `ConcurrentHashMap`, `ReentrantLock` + `Condition`, `ReentrantReadWriteLock`, `Semaphore`, `CountDownLatch`, `CyclicBarrier`, executors, atomics, `volatile`. A Rubrik interviewer probed CyclicBarrier vs Semaphore ([LeetCode](https://leetcode.com/discuss/interview-experience/6794886) {L}) | Since JDK 24, blocking inside `synchronized` mostly no longer pins a virtual thread's carrier ([JEP 491](https://openjdk.org/jeps/491) {H}). Know when you'd pick virtual threads over a bounded pool |
| **Python** | `Lock`, `RLock`, `Condition`, `Semaphore`, `queue.Queue`, `concurrent.futures`. Threads help I/O-bound work, not CPU-bound, because of the GIL | The free-threaded build is supported in 3.14 but optional ([PEP 779](https://peps.python.org/pep-0779/) {H}). Assume the GIL in interviews |
| **Go** | Goroutines, channels, `sync.Mutex`, `sync.RWMutex`, `sync.WaitGroup`, `sync.Once`, `context` for cancellation, `go test -race` | |

## Thread-safety probes {#thread-safety}

Use this list in the interview and when reviewing concurrent code at work. From [DEV, Dec 2026](https://dev.to/sahil_30/databricks-concurrency-interview-the-lock-is-the-easy-part-28pg) {L} and [Hello Interview, concurrency](https://www.hellointerview.com/learn/low-level-design/concurrency/intro) {M}:

1. Get a correct single-threaded version first, then add **one** lock and say why.
2. Keep remote or disk I/O **outside** the critical section.
3. Concurrent misses for one key trigger one fetch; a failure clears the in-flight entry so waiters don't hang; versions stop stale results (the single-flight row above).
4. A full bounded queue blocks, times out or rejects. It never drops silently.
5. Tests are deterministic (blocking fakes, latches); mention race detectors or sanitizers.

> [!TIP] Check AI-written locks
> The DEV author warns (as advice, not a reported rubric) that an assistant may produce a "thread-safe" cache that holds a lock across a network call. Check where every lock starts and ends.

## The LLD problem set {#problem-set}

These recur across reports at the companies covered; no list is complete. Tick one only when you've built it runnable, with tests, in 90 minutes or less. The workat.tech list ([resources](#/lld/resources)) supplies several.

- [ ] **Parking lot:** floors and slot types; allocation and fees as Strategy; two cars, one spot. Microsoft, Uber ([Educative, Microsoft LLD](https://www.educative.io/interview/companies/microsoft/low-level-design-interview) {M}) {id:lld-prob-parking}
- [ ] **Rate limiter:** token bucket and sliding window as strategies; per-client state in a concurrent map; injected clock. Stripe, Google, Uber ([interviewing.io, Stripe](https://interviewing.io/stripe-interview-questions) {M}) {id:lld-prob-ratelimiter}
- [ ] **LRU, then LFU cache:** O(1) structures ([LeetCode 146](https://leetcode.com/problems/lru-cache/) {H}, [460](https://leetcode.com/problems/lfu-cache/) {H}); eviction as Strategy. A Nutanix round grew an LRU variant into a two-tier cache ([LeetCode, Nov 2024](https://leetcode.com/discuss/post/6144324/) {L} {outdated}) {id:lld-prob-cache}
- [ ] **KV store with nested transactions:** a stack of layers (write set or undo log); rollback restores deleted keys; commit merges into the parent. A Rippling phone-screen staple ([LeetCode, 2024](https://leetcode.com/discuss/interview-question/4985212/Rippling-or-PhoneScreen-or-KeyValue-Datastore/) {L} {outdated}), also asked at Uber ([Hello Interview community](https://www.hellointerview.com/community/questions/memory-database-transactions/cm6uaoy1y00003b6la4jojd7s) {L}) {id:lld-prob-kv}
- [ ] **In-memory file system:** Composite; path parsing; `mkdir -p`, `ls`, `cd`; follow-ups on `mv`, `cat`, paging huge directories, persistence. Uber Freight ([PracHub, Sep 2026](https://prachub.com/interview-questions/low-level-design-of-an-in-memory-file-system-with-mkdir-and-ls) {L}) {id:lld-prob-fs}
- [ ] **Logger with handlers or async writer:** levels as a chain; sinks as Strategy; async batching. Databricks, Microsoft, Rippling ([PracHub, Rippling AI round](https://prachub.com/resources/rippling-ai-coding-interview-how-the-round-works-and-how-to-prepare) {L} {vendor}) {id:lld-prob-logger}
- [ ] **Elevator:** state per car; dispatch strategy (nearest, SCAN); Observer for displays. Harness ([Glassdoor, undated](https://www.glassdoor.ie/Interview/Harness-Software-Engineer-II-Interview-Questions-EI_IE1828521.0,7_KO8,28.htm) {L}) {id:lld-prob-elevator}
- [ ] **Splitwise:** split types (equal, exact, percent) as Strategy; balance sheet; simplify debts as a follow-up. Uber Coding 2 example ([Educative, Uber, Dec 2026](https://www.educative.io/interview/companies/uber/software-engineer) {M}) {id:lld-prob-splitwise}
- [ ] **Snake & ladder or another board game:** board, players, turn loop, pluggable dice or rules, win detection. Microsoft Snake, Cloudflare Battleship ([PracHub, Apr 2026](https://prachub.com/interview-experiences/cloudflare-software-engineer-interview-with-battleship-coding-and-austin-office-tour-3f1fddb771) {L}) {id:lld-prob-game}
- [ ] **Job scheduler:** priority queue, worker pool, recurring jobs, cancellation, DAG dependencies. Rubrik, Uber, Rippling ([concurrency table](#/lld/concurrency)) {id:lld-prob-scheduler}
- [ ] **Hit counter or expiry counter:** time buckets in a circular buffer; expiry; thread safety. Databricks ([1point3acres](https://www.1point3acres.com/interview/thread/1123626) {L}), Uber L5A ([LeetCode](https://leetcode.com/discuss/post/7043175/uber-l5a-sse-interview-experience-by-nik-qpdr/) {L}) {id:lld-prob-hitcounter}
- [ ] **ATM or vending machine:** State pattern; note dispenser as a chain; transactions. Uber L5A, Microsoft ([LeetCode, Jun 2025](https://leetcode.com/discuss/post/6840488/) {L} {outdated}) {id:lld-prob-atm}
- [ ] **Delivery cost tracker:** money as integer cents, never floats; rate changes effective at a timestamp; running totals for O(1) queries. The top Rippling prompt in PracHub's tally ([PracHub, Oct 2026](https://prachub.com/interview-experiences/rippling-senior-software-engineer-interview-experience-delivery-costs-with-ai-assistance) {L}; [Glassdoor, 2025](https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW97939326.htm) {L}) {id:lld-prob-delivery}
- [ ] **Pub-sub queue:** topics, per-consumer offsets, consumer groups, blocking poll. workat.tech "Distributed Queue" {id:lld-prob-pubsub}
- [ ] **Circuit breaker or retriable function:** CLOSED/OPEN/HALF_OPEN as State, failures counted in a window, one trial call in HALF_OPEN; backoff with jitter, retryable vs fatal errors. Uber ([Educative, Uber LLD](https://www.educative.io/interview/companies/uber/low-level-design-interview) {M}), Airbnb ([PracHub, Feb 2025](https://prachub.com/interview-experiences/airbnb-software-engineer-interview-coderpad-binary-search-retriable-function-lld-and-hotel-reservation-hld) {L} {outdated}) {id:lld-prob-breaker}

## LLD practice order (8 weeks) {#practice-order}

About 5-6 hours a week; compress to 4 weeks if an Uber, Rippling, Databricks or Rubrik loop is booked {ours}. The 16-week calendar, mocks and the bug list are on [Study plan](#/study-plan).

| Week | Focus | Do this |
|---|---|---|
| 1 | Foundations | Patterns table and SOLID. Books B4. Build your skeleton. Snake & ladder in 90 min, timed, with a demo |
| 2 | Classic LLD | Parking lot, Splitwise. Then Elevator whiteboard-only in 40 min with the [35-minute framework](#/lld/whiteboard-ood) |
| 3 | Data-structure-heavy | LRU then LFU. KV store with nested transactions. File system |
| 4 | Concurrency basics | Books B5 (move to week 1 if a Rubrik or Databricks loop is booked). LeetCode concurrency set. Bounded blocking queue from scratch. Make your LRU thread-safe with TTL. Write one deterministic concurrency test |
| 5 | Concurrency applied | Rate limiter (two strategies, per key, injected clock). Job scheduler with a worker pool. Optional, for Databricks loops: async logger with back-pressure |
| 6 | Practical rounds | Two Intermediate RepoGym bug fixes, or one Hard, in 45 min, aloud ([drill](#/lld/practical-rounds)), or plant 3-5 bugs in a small open-source repo yourself. Build a public REST API client from its docs in 45 min: pagination, retries with backoff, idempotency. A tiny REST service in 90 min |
| 7 | Company mocks (top 2) | Uber: 60-min thread-safe OOD with tests. Databricks: crawler, cache or log writer, single- then multi-threaded. Rubrik: debug a 150-200 line multithreaded program; DAG scheduler. Microsoft: parking lot with SOLID questions. Rippling: delivery cost tracker with tests |
| 8 | AI-assisted + polish | Two AI-assisted "fix, extend, optimise" sessions in an unfamiliar repo ([AI aptitude](#/ai)). Redo your 3 weakest problems from scratch, timed |

After each session, score it against the [rubric](#/lld/rubric) and note one thing to fix next time.

## LLD readiness checklist {#checklist}

**Format and logistics**
- [ ] Asked each recruiter the [format script](#/lld/formats): runnable or pseudocode, own IDE, AI allowed {id:lld-ask-format}
- [ ] Local IDE with a test runner; can clone and run a repo in under 5 minutes {id:lld-env}
- [ ] Machine-coding skeleton memorised {id:lld-skeleton}

**Design**
- [ ] Can explain each SOLID principle with an example from a problem {id:lld-solid}
- [ ] Can apply every pattern in the table without notes, and say when **not** to {id:lld-patterns}
- [ ] Clock, ID generator and storage injected in every solution {id:lld-di}

**Concurrency**
- [ ] Bounded blocking queue from scratch (one lock, two conditions, `while` loops) {id:lld-bbq}
- [ ] Thread-safe LRU with TTL; can explain why `get` needs exclusive access {id:lld-lru-ts}
- [ ] Single-flight loading cache with failure cleanup {id:lld-single-flight}
- [ ] Multithreaded crawler with correct termination {id:lld-crawler}
- [ ] Can explain deadlock, livelock, starvation, visibility, lock ordering and read-write locks {id:lld-conc-terms}
- [ ] Found the bugs in at least 2 buggy concurrent programs {id:lld-conc-debug}
- [ ] LeetCode concurrency set done {id:lld-lc-conc}

**Practical rounds**
- [ ] 2 bug-bash drills in unfamiliar repos (45 min each, narrated) {id:lld-bugbash}
- [ ] 2 integration drills against public REST APIs (pagination, retries with backoff and jitter, idempotency) {id:lld-integration}
- [ ] 1 small REST service built in 90 minutes {id:lld-rest}

**Communication**
- [ ] Can give a 2-minute demo walkthrough: what's done, how it extends, what's next {id:lld-demo}
- [ ] Recorded yourself once narrating trade-offs while coding {id:lld-record}

## LLD resources {#resources}

| Need | Resource | Why | Fallback |
|---|---|---|---|
| Machine-coding format, rubric, mock template | [workattech/flipkart-machine-coding-round](https://github.com/workattech/flipkart-machine-coding-round) {M} | The 15/90/15 format and rubric this page uses | — |
| Machine-coding practice problems | [workat.tech: how to practise machine coding](https://workat.tech/machine-coding/article/how-to-practice-for-machine-coding-kp0oj3sw2jca) {M} | 10 problems in the India format. Written "a few years ago"; the format still matches 2026 reports | Once those 10 are done: [ashishps1/awesome-low-level-design](https://github.com/ashishps1/awesome-low-level-design) {M}, 33 problems by difficulty plus 9 concurrency problems |
| Whiteboard framework and senior expectations | [Hello Interview, LLD in a Hurry](https://www.hellointerview.com/learn/low-level-design) {M} | Delivery framework, follow-up expectations, concurrency problem types; some pages are locked | — |
| Bug bash and code-review practice | [RepoGym](https://repogym.app/problems) {L} | 110 small repos, each a ticket plus tests, in 6 languages; 30 are bug fixes and 7 code reviews. The problems we read match the [bug bash format](#/lld/practical-rounds). New and free in beta; it doesn't name who runs it, and running tests needs a verified email. Ignore its company tags, which come from unverified reports | Plant bugs in a small open-source repo yourself ([week 6](#/lld/practice-order)) |
| Pattern lookup | [Refactoring Guru](https://refactoring.guru/design-patterns) {M} | Free, visual, code in 10 languages | — |
| Concurrency drills | [LeetCode concurrency set](https://leetcode.com/problemset/concurrency/) {H} | Small problems that drill wait/notify | — |
| Concurrency from first principles | Books B5 | Why `wait()` sits in a `while` loop; locks, condition variables, semaphores, bug patterns | — |
| When an abstraction is worth it | Books B4 | Keeping a design simple as follow-ups pile up | — |

## Where LLD experts disagree {#disagree}

| Question | Positions | Our call |
|---|---|---|
| UML in LLD rounds | Hello Interview: simplified class notation is enough. workat.tech: UML optional. awesome-low-level-design: teaches five UML diagram types | Simplified notation. Ask India recruiters, since one 2024 Nutanix report expected UML ([whiteboard OOD](#/lld/whiteboard-ood)) |
| Naming patterns | Hello Interview: US Big Tech scores reasoning; India mid-size companies ask for names. ByteByteGo's OOD course lists OOP knowledge, including patterns, as an evaluated area ([ByteByteGo](https://bytebytego.com/courses/object-oriented-design-interview/what-is-an-object-oriented-design-interview) {M}) | Give the reason first, then name the pattern in a word. Drill names only for India mid-size loops {ours} |

<details class="more"><summary>Considered and left out (10)</summary>

- **Full UML (five diagram types):** Hello Interview and workat.tech don't score it; see the [notation rule](#/lld/whiteboard-ood).
- **ByteByteGo's OOD book and *Head First Design Patterns*:** their problems overlap the free sets above, and Refactoring Guru covers pattern lookup.
- **A Java concurrency book:** left out on [Books](#/books); Books B5 plus the Java row above cover the need.
- **Pattern-name drilling and a refactoring curriculum:** the patterns table is the right depth for these rounds.
- **90-minute machine-coding prep for Google or Meta:** neither runs a standard LLD round at L5/E5.
- **Booking systems:** little evidence at the companies covered; double booking is the correctness row above.
- **Full per-company question lists:** they live on each company page, and no list is complete.
- **Builder, Template method and Iterator patterns:** rarely the core of a prompt.
- **Cloudflare Workers take-homes:** not confirmed by a public source.
- **Coding Challenges #27 (rate limiter) and #8 (Redis server):** a second practice source with no slot in the 8-week plan; codingchallenges.fyi itself lives on [System design](#/system-design).

</details>
