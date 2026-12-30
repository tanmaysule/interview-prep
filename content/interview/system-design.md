> [!INTERVIEW]
> - Every target tests high-level design at senior level (some Stripe loops skip it), and the result sets your level as well as the hire: weak design is a main cause of down-levelling ([interviewing.io, Roblox post](https://interviewing.io/blog/roblox-eng-manager-practices-on-interviewingio) {M}).
> - Rounds run 45 minutes (Meta, most Google) or about 60 (Stripe, Databricks, Airbnb, Microsoft, Rippling). Several loops add a "walk me through a system you built" round: see [Past-project deep dive](#/system-design/past-project).

> [!JOB]
> - **Carries over:** run design reviews in the framework's order (quantified NFRs, API, data model, then failure modes), and size a design doc in minutes with the [estimation numbers](#/system-design/numbers) {ours}.
> - **Interview-only habits to drop:** a blank-page design with no migration, operations, cost or team constraints, and naming tech you have never run {ours}.
> - **Make it count twice:** write one practice problem up as a real design doc with rollout, migration, SLOs and cost ([Design docs](#/design-docs)), and build one codingchallenges.fyi project {ours}.

> [!TLDR]
> - **The senior bar is "drive and go deep".** Scope fast, name the hard part yourself, go deep in about two areas with detail from experience ([Hello Interview, levels](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level) {M}).
> - **Run one framework every time** with time boxes. Propose 2-3 deep dives with reasons, then confirm them with the interviewer ([Framework](#/system-design/framework)).
> - **Practise in the format you'll get.** Meta's design round runs in CoderPad with Mermaid diagrams and, for select roles, its built-in AI assistant ([Meta hiring process](https://www.metacareers.com/hiring-process/) {H}). Google has at least one in-person round, so also practise on paper.
> - **About 15 prompts recur across companies.** Do the P0 set first, tagged with Hello Interview's 8 patterns. Add a problem only if it brings a pattern you haven't practised.
> - **Name a product only if you can explain it one level down.** Set your [default stack](#/system-design/default-stack) before the first loop.
> - **Prepare two of your own systems as deep dives.** Infra loops (Databricks, Rubrik, Nutanix, Cloudflare) also need [CS fundamentals](#/system-design/cs-fundamentals) and Kleppmann's free lectures.

## The round at your targets {#round}

Level names and how they map across companies: [Compensation](#/compensation). AI policy for every round at every target: [AI rounds](#/ai).

| Company | Design rounds at senior level | Length, tool, AI | What's different | Source |
|---|---|---|---|---|
| Google | 1 (staff often 2) | 45-60 min; Google Doc or simple whiteboard; often one round in person | Explain components from fundamentals, not managed services. Constraints added midway; some ask you to implement parts | [Hello Interview L5, 2026](https://www.hellointerview.com/guides/google/l5) {M}, [Aced, Google](https://www.aced.io/blog/google-system-design-interview) {M} |
| Meta | 1: System Design (infra roles) or Product Architecture (product roles) | 45 min; **CoderPad, diagrams in Mermaid Markdown, same built-in AI assistant as coding** (select roles; no outside AI) | Same 4 scoring areas for both. Product Architecture leans on API, pagination, data model and client-server flow; you still design the backend | [Meta hiring process, read 2026-12-30](https://www.metacareers.com/hiring-process/) {H}, [Hello Interview E5, 2026](https://www.hellointerview.com/guides/meta/e5) {M}, [SD vs PA](https://www.hellointerview.com/blog/meta-system-vs-product-design) {M} |
| Stripe | Usually 1; some loops none; staff may get it as the phone screen | 45-60 min; your own tool or Whimsical; no AI "unless otherwise agreed in writing" | API first (shapes, errors, retries), idempotency raised early, exactly-once effects, reconciliation | [Educative Stripe, Dec 2026](https://www.educative.io/interview/companies/stripe/system-design-interview) {M}, [Stripe candidate resource, Jun 2025](https://docs.google.com/document/d/1zvJkO2c7GzukHG-_oqc5wbOLajpuh5FjbmZPcZPU1o0/export?format=pdf) {H} {outdated} |
| Databricks | Architecture ("from database to UI") plus Domain Deep Dive (scaling problems you solved). Database teams: Storage design, Stream Processing design, open-book Database Papers | 1 h each; CoderPad Draw likely, some use Google Docs | Storage, distributed computing, consistency, failure handling. Separate System Programming round ([LLD](#/lld)) | [Databricks prep PDF, Apr 2025](https://www.databricks.com/sites/default/files/2025-04/engineering-careers-site-interview-prep-april-2025-002.pdf) {H} {outdated}, [interviewing.io Databricks](https://interviewing.io/databricks-interview-questions) {M} |
| Uber | Prep sites: 60-min new problem (L4+) and 75-min "previously solved problem" (L5A+). Official Backend guide: design only inside a 60-min phone screen; process "may vary" | Miro or HackerRank; no AI by default | One weak design can outweigh strong coding; a single-team project risks L4. Ask which design rounds your level gets | [Educative Uber, Dec 2026](https://www.educative.io/interview/companies/uber/system-design-interview) {M}, [Uber Backend guide](https://jobs.uber.com/en/uber-interview-guide/backend-engineering-interview-guide/) {H}, [Uber blog, Oct 2022](https://www.uber.com/blog/design-and-architecture-interview-latin-america) {H} {outdated} |
| Airbnb | Design screen, onsite design, plus a technical experience deep dive | 60 min; Miro or Excalidraw | Onsite goes 2-3 areas deep with operational concerns; schema and data-type questions reported | [Hello Interview G9, Feb 2026](https://www.hellointerview.com/guides/airbnb/g9) {M} |
| Microsoft | 1, with behavioral questions mixed in | ~60 min; Teams | Constraints added mid-discussion, frequent interruptions. Make reasonable assumptions instead of stalling | [Hello Interview Microsoft, 2026](https://www.hellointerview.com/guides/microsoft/senior) {M} |
| Apple | 1-2 (one ICT4 loop had 3); varies by team | 45-60 min; some onsites have an AI system design round | Bounded prompts at ICT4. Privacy, auth and on-device vs server trade-offs | [Educative Apple, Dec 2026](https://www.educative.io/interview/companies/apple/system-design-interview) {M}, [Aced, Apple design](https://www.aced.io/blog/apple-system-design-interview) {M}, [Aced, Apple process](https://www.aced.io/blog/apple-interview-process) {M} |
| Rippling | 1, used for levelling | ~1 h; tooling varies | One Bengaluru report: 5 technical rounds of LLD and HLD | [interviewing.io Rippling](https://interviewing.io/rippling-interview-questions) {M}, [Glassdoor, Oct 2025](https://www.glassdoor.co.in/Interview/Rippling-Interview-E2521509-RVW97939326.htm) {L} |
| Cloudflare | 1 | ~1 h | Cloudflare-shaped prompts: edge rate limiter, global KV store, CDN caching. Loop adds a debugging round | [techinterview.org, Jul 2026](https://www.techinterview.org/post/3233476849/cloudflare-engineering-interview/) {L}, [Educative Cloudflare, Feb 2026](https://www.educative.io/blog/cloudflare-system-design-interview) {M} |
| Rubrik | Design round mixes HLD and LLD | Not reported | Separate system-coding rounds (multi-threaded file copy, dependency-aware job scheduler): [LLD](#/lld) | [Blind, Mar 2025](https://www.teamblind.com/post/rubrik-system-design-g7-jt8dy0qc) {L} {outdated}, [LeetCode, May 2025](https://leetcode.com/discuss/post/6730864/swe-l4-interview-experience-at-rubrik-20-gxtp/) {L} {outdated} |
| Nutanix | 1, in person, ~1 h with a staff engineer | Whiteboard | Requirements, API, DB design and estimates expected. Report is from a mid-level (MTS-3) loop | [LeetCode, Feb 2024](https://leetcode.com/discuss/post/4815315/) {L} {outdated} |
| Harness | 1 HLD plus 1 LLD (Bengaluru recruiter list) | Not reported | Official guide lists a "System and design" stage and a project retrospective | [Harness India candidate guide](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H}, [Glassdoor, Jan 2026](https://www.glassdoor.com/Interview/Harness-Interview-E1828521-RVW103198971.htm) {L} |

**What this changes for you:**
- **Meta: draw in Mermaid inside CoderPad.** Use the assistant to sanity-check estimates, not to drive the design ([AI system design round](#/ai/ai-design)).
- **Practise on paper.** Google is bringing back at least one in-person round (Sundar Pichai, June 2025, via [Axios, Aug 2025](https://www.axios.com/2025/08/12/in-person-job-interview-artificial-intelligence) {M}); Hello Interview's 2026 guide says onsites are in person "at many locations".
- **India loops often add an LLD round next to HLD** (Rippling, Harness, Rubrik; low confidence). Budget for both.

## Senior bar and rubric {#senior-bar}

No company publishes a full rubric or levels table for this round. Our synthesis {ours} of [Hello Interview, levels](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level) {M}, Meta's four competencies ([Hello Interview](https://www.hellointerview.com/blog/meta-system-vs-product-design) {M}), Google L5 criteria ([Hello Interview L5](https://www.hellointerview.com/guides/google/l5) {M}), the Databricks PDF and [interviewing.io's guide](https://interviewing.io/guides/system-design-interview) {M}.

### Rubric by level {#rubric}

| Area | Below bar | Mid-level (L4 / E4) | **Senior (L5 / E5): your target** | Staff (L6 / E6) |
|---|---|---|---|---|
| Scoping and the hard part | Starts drawing at once | Gathers requirements when prompted; the interviewer points out the hard parts | 3 core features and quantified NFRs, fast; states assumptions instead of stalling; names the hard part and the design's limits before being asked | Reframes the problem; spots business constraints; challenges a requirement with a reason |
| Solution design | Boxes don't meet the requirements | Working happy path; may be asked what each box does | Basics assumed and covered fast; meets every requirement, simple first, then evolves | Absorbs future change cheaply; anticipates second-order effects at scale |
| Depth | Buzzwords; can't explain internals | Textbook level | Specific mechanisms, from experience: partition and sort keys, isolation levels, cache invalidation, backpressure | Deep in several areas; teaches the interviewer |
| Trade-offs | Lists options, no decision | Knows options; picks with weak reasons | Picks one, says why, what it costs and when you'd switch | Ties trade-offs to org, cost, ops burden and roadmap |
| Reliability and operations | Ignores failure | Mentions replicas | Failure modes, retries, idempotency, monitoring, rollout | Blast radius, multi-region, runbooks |
| Driving and communication | Long silences or monologue | Drives early; the interviewer leads later | Drives most of it, checks in, adapts to new constraints. Long silences hurt more than over-talking | Leads almost all of it; feels like a peer design review |

**What gets seniors down-levelled:**
- **Jumping to the happy path,** e.g. straight to token buckets for a rate limiter, before scoping the business problem and failure cases ([PracHub on dev.to, May 2026](https://dev.to/prachub/the-good-enough-trap-why-senior-engineers-are-getting-down-leveled-in-2026-42hl) {L} {vendor}).
- **Not raising failure modes** (consumer lag, poison messages, stale reads) until asked (same source).
- **Listing options without deciding,** or naming brand-name tech you can't explain ([interviewing.io](https://interviewing.io/guides/system-design-interview) {M}).

## Framework with time boxes {#framework}

Base: [Hello Interview delivery framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery) {M}. The confirm steps come from [Alex Xu's framework chapter](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews) {H}. The 60-minute version is our adaptation {ours}.

### 45 minutes (Google, Meta) {#framework-45}

| Min | Step | Produce | Senior move |
|---|---|---|---|
| 0-5 | Functional requirements | Top 3 "users can…" statements; what's out of scope | Ask 2-3 sharp questions, then decide. Don't list 10 features |
| (same) | Non-functional requirements | 3-5 quantified goals: DAU and QPS, p99 latency, availability, consistency, durability | Name the one that makes this problem hard ("no double booking", "p99 under 200 ms at 100k QPS") |
| 5-7 | Core entities | 4-6 nouns | Keep it rough; detail comes with the API |
| 7-12 | API | Endpoints mapped 1:1 to requirements (REST; gRPC, WebSocket or SSE where needed) | User ID from the auth token, not the body. Pagination. Idempotency keys on writes |
| optional | Data flow | Ordered steps, for pipelines only | Skip for CRUD products |
| 12-27 | High-level design | Boxes and arrows per endpoint; key fields next to each store | Simple first: "I'll revisit X in the deep dives". **Check that the interviewer agrees before the deep dives** |
| 27-40 | Deep dives (2-3) | The hardest NFRs: hot keys, consistency, fan-out, failure handling | **Propose 2-3 dives, each with a reason, then ask if the interviewer wants a different focus.** Tie each to an NFR; give numbers |
| 40-45 | Wrap-up | Bottlenecks, failure modes, monitoring, next steps | Leave room for probes; don't talk over them |

**Estimation.** Do the maths only where the answer changes the design ("does this fit on one Redis node?"). Say so at the start, and estimate at once if the interviewer wants numbers first ([numbers](#/system-design/numbers)).

### 60 minutes (Stripe, Databricks, Airbnb, Rippling, Uber new problem) {#framework-60}

| Min | Step |
|---|---|
| 0-7 | Requirements, functional and quantified non-functional |
| 7-10 | Entities, plus a quick capacity estimate if it matters |
| 10-17 | API. For Stripe: request and response shapes, error codes, retry behaviour, idempotency ([Educative Stripe](https://www.educative.io/interview/companies/stripe/system-design-interview) {M}) |
| 17-32 | High-level design; walk each flow |
| 32-52 | Deep dives (3). Expect the interviewer to add constraints partway ([Aced, Google](https://www.aced.io/blog/google-system-design-interview) {M}) |
| 52-60 | Failure modes, observability, evolution, your questions |

## Past-project deep dive {#past-project}

Asked at Uber ("previously solved problem", reported as 75 minutes at L5A+), Databricks (Domain Deep Dive) and Airbnb (technical experience); sources in [the round table](#/system-design/round). Google's reworked Googleyness and Leadership round adds a design talk about your past work ([Entrepreneur, May 2026](https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews) {M}; scope not public).

**Structure** (our adaptation; Uber scores decisions, challenges, scalability and how you worked with others, per [Educative Uber](https://www.educative.io/interview/companies/uber/system-design-interview) {M}):
1. Context and the business problem (5 min).
2. Requirements and constraints you had, with real numbers (5 min).
3. An architecture diagram you can redraw from memory (15 min).
4. Three key decisions: options considered, why you chose one, what it cost (15 min).
5. Scaling, failures and incidents: what broke and what you changed (10 min).
6. Cross-team influence: who you aligned and how you handled disagreement (10-15 min).
7. What you'd do differently today (5 min).

- **Uber:** pick a project with cross-team scope (same source).
- **Databricks:** drop company-internal jargon. The official PDF says this for the round where you explain past projects, and it applies equally here ([Databricks prep PDF](https://www.databricks.com/sites/default/files/2025-04/engineering-careers-site-interview-prep-april-2025-002.pdf) {H} {outdated}).
- **Write the decision record first.** Rebuilding the decision record behind each project gives you step 4 ([Design docs](#/design-docs)) {ours}.

## Default stack {#default-stack}

Fix these before your first loop ([Hello Interview, key technologies](https://www.hellointerview.com/learn/system-design/in-a-hurry/key-technologies) {M}; [interviewing.io](https://interviewing.io/guides/system-design-interview) {M}):
1. **One core database.** Relational (Postgres) for product prompts; NoSQL (DynamoDB or Cassandra) for infra or write-heavy prompts.
2. **Plus** Redis, Kafka, Elasticsearch and S3.
3. **For each, know the one feature that solves the problem,** e.g. a Redis sorted set for a leaderboard.
4. **If you can't explain it one level down, say the generic part** ("a queue"). "Kafka" invites questions on partitions, lag and poison messages; Google interviewers often expect fundamentals over named products ([Hello Interview L5](https://www.hellointerview.com/guides/google/l5) {M}).
5. **Skip generic SQL-vs-NoSQL comparisons.** Hello Interview calls that debate "a pothole you should completely avoid".

## The 8 patterns {#patterns}

Learn [Hello Interview's 8 recurring patterns](https://www.hellointerview.com/learn/system-design/in-a-hurry/patterns) {M} instead of memorising more problems: **real-time updates · long-running tasks · contention · scaling reads · scaling writes · large blobs · multi-step processes · proximity**. Each problem in [Problems to practise](#/system-design/problems) carries pattern tags {ours}.
- **Stopping rule:** add a problem beyond the core set only if it uses a pattern you haven't practised yet {ours}.
- Proximity barely appears in the core set. Add the Uber problem if Uber is in your loops {ours}.

## Core concepts {#concepts}

What to explain in two minutes, and what a senior adds. Production homes are linked.

| Concept | Explain | Senior adds |
|---|---|---|
| Load balancing | L4 (TCP, content-blind) vs L7 (path, header, cookie); round robin, least connections, weighted, consistent hash | Health checks and connection draining in deploys; stateless servers, not sticky sessions; redundant LBs; global load balancing |
| Caching | Layers from client and CDN to Redis and the DB buffer pool; cache-aside, read-through, write-through, write-behind; LRU, LFU, TTL | Invalidation and staleness budget; stampede (coalescing, locks, early refresh); hot keys; cold or down cache; delete-on-write vs update-on-write |
| CDN | Push vs pull; edge caching | Cache keys, TTLs, purge or versioned URLs, signed URLs, origin shielding, video segments. Cloudflare: anycast and edge compute ([Educative Cloudflare](https://www.educative.io/blog/cloudflare-system-design-interview) {M}) |
| Choosing a store | Start from access patterns and consistency needs: money and inventory want transactions; huge key-based write loads want wide-column or KV | Say what you give up. Airbnb asks schema and data-type detail ([Hello Interview G9](https://www.hellointerview.com/guides/airbnb/g9) {M}) |
| Indexing | B-tree (ranges), LSM tree (write-heavy), hash, inverted (full text), geospatial (geohash, quadtree, S2, H3) | Composite column order; covering indexes; local vs global secondary indexes when sharded; write amplification |
| Replication | Leader-follower (lag gives stale reads), multi-leader (conflicts), leaderless quorums (R + W > N) | Sync vs async; failover and split-brain; read-your-writes by routing a user's reads to the leader briefly ([Dynamo paper, 2007](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) {H}). Depth: Books B2 |
| Sharding | By hash, range, directory, geography or tenant | Shard key from the dominant query; hot partitions (salting, splitting, caching); resharding cost; cross-shard queries. Don't shard early on modern hardware ([Hello Interview, numbers](https://www.hellointerview.com/learn/system-design/core-concepts/numbers-to-know) {M}) |
| Consistency and isolation | Linearizable → sequential → causal → read-your-writes → eventual; read committed, snapshot, serializable; write skew and lost updates | Choose per feature (strong for a seat, eventual for likes); optimistic concurrency (version, compare-and-set) or row locks for contended writes ([Jepsen map](https://jepsen.io/consistency) {H}) |
| CAP and PACELC | In a partition choose C or A; otherwise latency or consistency | Say what users see during a partition and what latency you accept. Abadi classes Dynamo, Cassandra and Riak as PA/EL ([Abadi, 2012](https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf) {H}) |
| Queues and streams | Queue: one consumer, deleted on ack. Log: retained, replayable, ordered per partition | At-most, at-least and effectively-once; partition key and ordering; lag and backpressure; dead-letter queues and poison messages; outbox ([microservices.io](https://microservices.io/patterns/data/transactional-outbox.html) {H}) |
| Idempotency | Same effect when repeated; needed because clients retry | Stripe: the server stores the first result for a client key, even a 500, and replays it; a reused key with new parameters is an error ([Stripe docs](https://docs.stripe.com/api/idempotent_requests) {H}). Store the key in the same transaction as the side effect; handle in-flight duplicates ([Stripe blog, Feb 2017](https://stripe.com/blog/idempotency) {H}). Production: [Reliability](#/reliability) |
| Rate limiting | Token bucket (bursts), leaky bucket, fixed window, sliding log or counter | Ask first: per user, key, IP or tenant; hard or soft. Then placement, Redis plus Lua counters, fail-open vs fail-closed, 429 with `Retry-After`. Stripe runs four limiters, token bucket on Redis, failing open ([Stripe blog, Mar 2017](https://stripe.com/blog/rate-limiters) {H}). 2026 variant: limits in LLM tokens |
| Consistent hashing | Hash ring; adding a node moves about 1/N of keys | Virtual nodes; replicate to the next N nodes; alternatives: rendezvous hashing, range maps with a coordinator |
| Sagas vs 2PC | 2PC blocks and is fragile across services. Saga: local transactions plus compensations, orchestrated or choreographed ([microservices.io](https://microservices.io/patterns/data/saga.html) {H}) | Idempotent compensations; outbox; Temporal or Step Functions for long flows; for money, one ledger transaction where possible |
| Observability | Metrics, logs, traces; four golden signals: latency, traffic, errors, saturation ([Google SRE book ch. 6](https://sre.google/sre-book/monitoring-distributed-systems/) {H}) | SLIs and SLOs from your NFRs; alert on SLO burn, not causes; trace IDs across async hops; reconciliation for money. Production: [SLOs](#/slos) |
| Multi-region | Active-passive vs active-active; data residency | Source of truth per entity; global vs regional IDs; 50-150 ms cross-region round trips; DNS or anycast failover; no synchronous cross-region writes on the hot path unless you need strong consistency |
| Resilience | Timeouts, retries with backoff and jitter, circuit breakers, bulkheads ([AWS Builders' Library](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) {H}) | Production: [Reliability](#/reliability), [Rollouts](#/rollouts), [Migrations](#/migrations) |

**Also expected at senior level:**
- **API styles:** REST, gRPC, GraphQL, WebSockets, SSE (token streaming), long polling, webhooks.
- **IDs:** UUIDv4 or v7, Snowflake-style (time, machine, sequence), per-shard sequences.
- **Blobs:** S3-style storage, presigned URLs, chunked resumable upload.
- **Search and feeds:** inverted index fed by CDC from the primary DB; fan-out on write vs read, hybrid for celebrities.
- **Coordination:** leader election, locks with fencing tokens, etcd or ZooKeeper, Raft basics.
- **Batch vs stream:** Spark, Flink, windows, watermarks, late data.

## CS fundamentals for infra loops {#cs-fundamentals}

The one home for OS, networking and database internals. Study a row only if one of your loops is in its second column; evidence is on each company page (low to medium confidence). "Be able to explain" is ours {ours}.

| Area | Study if your loops include | Be able to explain | One resource |
|---|---|---|---|
| OS: processes, memory, files | Rubrik (India OA, system coding), Nutanix (OS, kernel basics), Databricks System Programming (I/O, buffering, caching) | Process vs thread; context-switch cost; virtual memory, paging, TLB; page cache and `fsync`; system-call cost; buffered file I/O | Books B5 (free online): ch. 4-5 processes, 13 address spaces, 18-19 paging and TLBs, 21-22 swapping, 39-40 files (checked 2026-12-30) |
| Linux troubleshooting | Nutanix; useful on call everywhere | A slow box: CPU, memory, disk, network saturation, then which process and syscall | USE method: [Performance debugging](#/performance) |
| Networking | Cloudflare (DNS, TLS, anycast, BGP; some teams go into TCP, TLS 1.3, QUIC vs HTTP/2) | DNS end to end; TCP handshake and slow start; TLS 1.3 handshake; HTTP/2 vs HTTP/3; anycast; caching headers; DDoS basics | [Cloudflare Learning Center](https://www.cloudflare.com/learning/) {H} |
| Database internals | Databricks database teams (Storage, Database Papers); Microsoft storage teams | B-tree vs LSM and write amplification; WAL and crash recovery; isolation levels and their anomalies; MVCC; how a query uses an index | Books B2 (storage and transactions chapters) |

Skip this block for Google, Meta, Stripe, Airbnb and Uber product loops unless the recruiter names it: no 2025-2026 report we found shows those rounds testing OS or networking directly.

## Problems to practise {#problems}

Ordered by how many targets report them, not by difficulty. Attributions come from prep sites (medium) and forum posts (low), not company data; sources sit on each company page. Pattern tags are ours {ours}.

Do each one timed on paper, then run the [practice loop](#/study-plan/sd-practice-loop). Free breakdowns: [Hello Interview](https://www.hellointerview.com/learn/system-design/problem-breakdowns/overview) {M}.

**P0: every loop**
- [ ] **Rate limiter**, incl. AI-token and edge variants · Microsoft, Stripe, Google, Apple, Cloudflare · scaling writes, contention {id:p0-rate-limiter}
- [ ] **Distributed cache / LRU cache** · Google, Microsoft, Stripe, Cloudflare · scaling reads {id:p0-cache}
- [ ] **Ticket, reservation or hotel booking** · Google, Meta, Airbnb, Apple · contention, multi-step processes {id:p0-booking}
- [ ] **Top-K, trending, leaderboard** · Meta, Microsoft, Uber, Google · scaling writes, scaling reads {id:p0-top-k}
- [ ] **Chat, messaging, presence** · Airbnb, Microsoft, Databricks · real-time updates {id:p0-chat}
- [ ] **News feed or aggregator** · Google, Meta, Uber (Eats feed), Rippling (repeatedly) · scaling reads, scaling writes {id:p0-news-feed}
- [ ] **Metrics, logging, monitoring** · Stripe, Google, Cloudflare · scaling writes {id:p0-metrics}
- [ ] **Payment system, ledger, webhooks** (P0 for Stripe) · Stripe, Google, Uber · multi-step processes, contention {id:p0-payments}

**P1: after P0, or when your loops report them**
- [ ] Job scheduler · Airbnb, Databricks, Apple; Rubrik as system coding · long-running tasks {id:p1-scheduler}
- [ ] Notification system · Airbnb · real-time updates {id:p1-notifications}
- [ ] Ad click aggregator · Meta, Google · scaling writes {id:p1-ad-clicks}
- [ ] Distributed file system, Dropbox, Drive · Databricks, Nutanix, Rippling · large blobs {id:p1-file-storage}
- [ ] Web crawler, incl. peer-to-peer · Apple · long-running tasks {id:p1-crawler}
- [ ] Key-value store, global or regional · Cloudflare, Apple · scaling reads, scaling writes {id:p1-kv-store}
- [ ] Denylist or fraud request blocking · Google · scaling reads {id:p1-denylist}
- [ ] LeetCode or online judge · Meta · long-running tasks, contention {id:p1-online-judge}
- [ ] YouTube · classic breakdown · large blobs {id:p1-youtube}
- [ ] Uber: real-time location tracking and dispatch · Uber ([Educative Uber](https://www.educative.io/interview/companies/uber/system-design-interview) {M}) · proximity, real-time updates {id:p1-uber}
- [ ] LLM serving, RAG or AI agent (rising) · Google L6 2026 · real-time updates, long-running tasks: [LLM serving](#/system-design/llm-serving) {id:p1-llm}

## LLM-serving prompts {#llm-serving}

Reported: a rate limiter for AI agents counted in billing tokens (Google 2026, secondhand: [Blind](https://www.teamblind.com/post/google-l5-swe-interview-process-hx1qpq5z) {L}, [PracHub, Aug 2026](https://prachub.com/interview-experiences/google-software-engineer-interview-experience-phone-screens-then-three-onsite-rounds-including-an-ai-agent-rate-limiter) {L}) and an enterprise AI search agent (Google L6, [Aced](https://www.aced.io/blog/google-system-design-interview) {M}). The AI system design framework, RAG, agents, guardrails and evals live on [AI rounds](#/ai).

**"Design ChatGPT", as Hello Interview scopes it** ([breakdown, May 2026](https://www.hellointerview.com/learn/system-design/problem-breakdowns/chatgpt) {M}):
- **Requirements:** send a prompt and get a streamed response; resume past chats. Treat the model as a black box.
- **NFRs:** time to first token matters more than total time; GPUs are scarce and expensive.
- **Scale example:** ~200M DAU, ~20k prompts/s at peak, ~120k concurrent streams.
- **Deep dives:** streaming, surviving reconnects and deploys, routing across GPU workers, fairness between heavy and paid users, cost as conversations grow, cancellation.

**For the GPU-routing dive:** the KV cache grows with context and limits batch size; PagedAttention reported 2-4x throughput gains ([Kwon et al., SOSP 2023](https://arxiv.org/abs/2309.06180) {H}). Continuous batching swaps requests in and out at each step ([Orca, OSDI 2022](https://www.usenix.org/conference/osdi22/presentation/yu) {H}). Stream over SSE, resumable by offset; a gateway holds token quotas, tier priority, routing and fallbacks.

**Estimation:** about 4 characters or 0.75 English words per token ([OpenAI help](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them) {H}). GPU count = peak tokens/s ÷ tokens/s per GPU; state the per-GPU figure as an assumption.

## Payments and ledgers {#payments}

Stripe, and Google's "payment system". Must cover (our list {ours}, drawing on [Educative Stripe](https://www.educative.io/interview/companies/stripe/system-design-interview) {M}):
1. API with idempotency keys.
2. Payment state machine: created → authorised → captured → settled, failed or refunded.
3. Double-entry, append-only ledger: corrections are new entries, never edits; integer minor units for money.
4. Webhooks with retries, signatures and de-duplication.
5. Reconciliation against processor and bank files; outbox for events; strong consistency for balances.

**Ideas to quote from Stripe's own Ledger** ([Stripe, Feb 2024](https://stripe.dev/blog/ledger-stripe-system-for-tracking-and-validating-money-movement) {H}): an immutable double-entry event log; clearing accounts should be empty at steady state, so a non-zero balance flags a problem; completeness checks match every producer ID to a Ledger event; ~5B events a day; 99.99% of dollar volume fully verified within four days.

Practice: [Hello Interview payment system](https://www.hellointerview.com/learn/system-design/problem-breakdowns/payment-system) {M}, [ledger question](https://www.hellointerview.com/community/questions/internal-ledger-system/cm8lxn4te00033x68eynjv94p) {M}, and the payments section of ByteByteGo System Design 101 ([Resources](#/system-design/resources)).

## Data-platform prompts {#data-platform}

Databricks, plus Uber and Google pipelines. Typical prompts: distributed job scheduler, streaming ingestion, query engine, columnar storage, metrics or logs pipeline, ad-click aggregation ([Databricks prep PDF](https://www.databricks.com/sites/default/files/2025-04/engineering-careers-site-interview-prep-april-2025-002.pdf) {H} {outdated}; [Codemia Databricks, Dec 2026](https://codemia.io/guides/databricks-software-engineer) {M}).

Must cover:
- Partitioning and shuffles.
- Exactly-once processing: idempotent sinks, transactional commits, checkpoints.
- Event time vs processing time; windows, watermarks, late data.
- Delta Lake and Parquet: transaction log, compaction, the small-files problem.
- Backfills and replay; schema evolution; Lambda vs Kappa.
- Schedulers: DAGs, retries, leases and heartbeats, at-least-once execution with idempotent tasks.

## Estimation numbers {#numbers}

| Rule of thumb | Value |
|---|---|
| Seconds in a day | 86,400 ≈ 10^5 |
| 1M / 100M / 1B requests a day | ≈ 12 / 1,200 / 12,000 per second |
| Peak vs average | Assume 2-5x and say so (rule of thumb) |
| Sizes | 2^10 ≈ thousand (KB), 2^20 million (MB), 2^30 billion (GB), 2^40 trillion (TB), 2^50 (PB); UUID 16 bytes, int64 or timestamp 8 bytes |

**Latency** ([Jeff Dean's numbers, ~2012](https://gist.github.com/jboner/2841832) {H}; hardware has improved since):

| Operation | Latency |
|---|---|
| L1 cache reference / main memory | 0.5 ns / 100 ns |
| Random 4 KB SSD read | 150 µs |
| Read 1 MB sequentially: memory / SSD / disk | 250 µs / 1 ms / 20 ms |
| Round trip within a datacenter | 500 µs |
| Disk seek | 10 ms |
| Packet California → Netherlands → California | 150 ms |

**Modern cloud** ([Hello Interview, numbers to know](https://www.hellointerview.com/learn/system-design/core-concepts/numbers-to-know) {M}): under 1 ms within an AZ, 1-2 ms across AZs, 50-150 ms cross-region, 25 Gbps common in-datacenter networking, single instances with 512 GiB to 24 TB of RAM. Old numbers make people shard too early.

**Mini-estimate template:**
1. DAU × actions per user → requests a day → ÷ 10^5 → average QPS → × peak factor.
2. Record size × writes a day × retention days × replication factor → storage.
3. QPS × response size → egress bandwidth.
4. Compare with one node's capacity, and stop as soon as the answer changes a design decision.

## Study order {#study-order}

Our synthesis, not one expert's plan {ours}. Hours, calendar and mock counts: [Study plan](#/study-plan).
1. **Diagnose.** Do one P0 problem, timed, on paper. List what you couldn't explain.
2. **Framework.** Learn the [45- and 60-minute framework](#/system-design/framework).
3. **Gap topics only.** Hello Interview's concept and key-technology pages, or Jordan for depth; the Primer for look-ups, not an end-to-end read. Set your [default stack](#/system-design/default-stack).
4. **Patterns.** Learn the [8 patterns](#/system-design/patterns).
5. **Core problems.** P0, then P1, each with the attempt → review → redo [practice loop](#/study-plan/sd-practice-loop).
6. **Infra loops only.** Kleppmann's lectures and 1-2 codingchallenges.fyi builds.
7. **Before each loop.** Your company page, plus a few posts on that company's engineering blog.
8. **Mocks.** Timed, with several different interviewers ([interviewing.io](https://interviewing.io/guides/system-design-interview) {M}).

## Checklist {#checklist}

Problems are ticked in [Problems to practise](#/system-design/problems).

**Framework and delivery**
- [ ] Run the framework from memory with 45- and 60-minute time boxes {id:framework-timeboxes}
- [ ] Write quantified NFRs on every problem and name the one that makes it hard {id:quantified-nfrs}
- [ ] Propose 2-3 deep dives with reasons, then confirm with the interviewer {id:propose-confirm}
- [ ] Practise on paper or a physical whiteboard {id:paper-practice}
- [ ] Set your default stack and explain each piece one level down {id:default-stack}

**Concepts** (two minutes each, with a trade-off and a failure mode)
- [ ] Load balancing, caching (stampede, hot keys, invalidation), CDN {id:concepts-caching}
- [ ] Choosing a store by access pattern; indexes (B-tree vs LSM, composite, secondary when sharded) {id:concepts-storage}
- [ ] Replication, quorums, failover; shard keys, hot partitions, consistent hashing {id:concepts-replication}
- [ ] Consistency models and isolation levels; CAP and PACELC with examples {id:concepts-consistency}
- [ ] Queues vs logs, delivery semantics, dead-letter queues, backpressure, outbox {id:concepts-queues}
- [ ] Idempotency keys end to end; rate limiter algorithms and distributed counters {id:concepts-idempotency}
- [ ] Sagas vs 2PC; golden signals, SLOs, tracing; multi-region choices {id:concepts-ops}
- [ ] Latency table, powers of two, 1M a day ≈ 12 QPS, modern cloud latencies {id:numbers}

**Your own systems**
- [ ] Two past projects ready as deep dives: diagram, numbers, 3 decisions, 1 incident, cross-team influence {id:own-systems}

**Hands-on**
- [ ] Build 2-3 codingchallenges.fyi projects: rate limiter, Redis or Bitcask, load balancer {id:build-projects}

**Company-specific** (design tips for each loop are in that company page's Top 5 tips)
- [ ] Infra loops: Kleppmann's lectures and your [CS fundamentals](#/system-design/cs-fundamentals) rows {id:co-infra}

## Resources {#resources}

One per need. Every link from your doc is kept; added items are marked "added".

| Need | Resource | Why, and how to use it | Fallback |
|---|---|---|---|
| Interview technique: framework, levels, breakdowns | [Hello Interview YouTube](https://www.youtube.com/@hello_interview/videos) {M} {doc}, with the free written guides ([System Design in a Hurry](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction) {M}, added) | Primary track. Attempt the problem first, then watch or read the breakdown; watching first hides your gaps ([how to prepare](https://www.hellointerview.com/learn/system-design/in-a-hurry/how-to-prepare) {M}) | Premium-only breakdown: the Grokking copy's older walkthrough, if it has that prompt |
| Depth: why components behave as they do | [Jordan has no life](https://www.youtube.com/@jordanhasnolife5163/playlists) {M} {doc} | Databases, replication, consensus, stream processing, CDC. Use it for gap topics and senior follow-up answers | Books B2 (replication, sharding, transactions) if you'd rather read |
| Concept look-up and spaced repetition | [System Design Primer](https://github.com/donnemartin/system-design-primer) {M} {doc} | Look up gap topics; don't read it end to end. Use its Anki decks daily | None needed |
| Quick visual refresher; payments and protocols | [ByteByteGo System Design 101](https://github.com/ByteByteGoHq/system-design-101?tab=readme-ov-file#communication-protocols) {M} {doc} | Skim the night before. Payments section for Stripe. Your link's `#communication-protocols` anchor no longer exists; it still opens the repo | None needed |
| Best article per topic; engineering blogs and papers | [awesome-system-design-resources](https://github.com/ashishps1/awesome-system-design-resources?tab=readme-ov-file) {M} {doc} | Use as a map: pick one post per concept, and find your target's engineering blog | None needed |
| Gap check | [roadmap.sh system design](https://roadmap.sh/system-design) {M} {doc} | At the start and end, tick the topics you can explain | None needed |
| Backend foundations under HLD | [roadmap.sh backend](https://roadmap.sh/backend) {M} {doc} | HTTP, auth, databases, caching, messaging: only rusty topics. After you join, skim it once; job topics this site lacks go on a "learn on the job" list | None needed |
| Hands-on depth ("I built one") | [codingchallenges.fyi](https://codingchallenges.fyi/) {M} {doc} | Build 2-3: rate limiter, Redis or Bitcask, load balancer. Helps with Google's "implement it" and system-programming rounds | None needed |
| Breadth of end-to-end product designs | [codeKarle](https://www.youtube.com/@codeKarle/videos) {M} {doc} | WhatsApp-, Uber-, Netflix-style walkthroughs. Critics say it adds a box for everything and skips estimates ([Blind, 2022](https://www.teamblind.com/post/is-codekarle-bullshit-bvg8wzwx) {L}) | Hello Interview breakdowns, for depth |
| Booking and reservation prompts | [Scaler hotel booking design](https://www.youtube.com/watch?v=ctDvzgZj6vw) {M} {doc} | Airbnb reservation; ticket booking at Google and Meta. Focus on double-booking prevention | Hello Interview Ticketmaster breakdown |
| Extra classic practice prompts | [Grokking System Design, GitHub copy](https://github.com/Jeevan-kumar-Raj/Grokking-System-Design/tree/master) {L} {doc} | TinyURL, Instagram, Dropbox, Twitter. Unofficial, undated copy of the older course: prompts only | Hello Interview breakdowns |
| Distributed-systems theory (infra loops or a diagnosed gap) | [Kleppmann's Cambridge lectures](https://martin.kleppmann.com/2020/11/18/distributed-systems-and-elliptic-curves.html) {H} (added) | 8 lectures, ~7 h, 87 pages of notes: clocks, quorums, Raft, linearizability, 2PC, CRDTs. Recorded 2020; still taught in 2026-27 ([Cambridge](https://www.cl.cam.ac.uk/teaching/2627/ConcDisSys/) {H}) | Books B2 for replication lag, sharding and isolation |
| OS, networking, database internals | One resource per area in [CS fundamentals](#/system-design/cs-fundamentals) (added) | Only for the loops that test them | None needed |

## Experts disagree {#experts-disagree}

| Question | Positions | Our call |
|---|---|---|
| Estimate up front? | DesignGurus: up front ([guide](https://www.designgurus.io/course-play/grokking-the-system-design-interview/doc/system-design-interviews-a-step-by-step-guide) {M}). Xu: after the high-level design, and only after checking with the interviewer ([framework](https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews) {H}). Hello Interview: only when the number changes the design ([delivery](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery) {M}) | Say you'll estimate at decision points; estimate at once if asked |
| Product names or generic parts? | Hello Interview: a concrete technology and its features ([key technologies](https://www.hellointerview.com/learn/system-design/in-a-hurry/key-technologies) {M}). interviewing.io: the generic name unless you know the product well ([guide](https://interviewing.io/guides/system-design-interview) {M}) | Name a product only if you can explain it one level down |
| Fundamentals first or a problem first? | The Primer and Grokking: topics first. Hello Interview, for experienced engineers: attempt a question first to find your gaps ([how to prepare](https://www.hellointerview.com/learn/system-design/in-a-hurry/how-to-prepare) {M}) | Diagnose with one timed problem, then fill only the gaps |

<details class="more"><summary>Considered and left out (12)</summary>

- **Paid courses:** Grokking (DesignGurus or Educative), InterviewReady, Arpit Bhayani's Masterclass. Same core content as the free resources above.
- **Gaurav Sen's videos.** Add nothing beyond Hello Interview and Xu.
- **Reading Books B2 cover to cover.** Too slow; read it by topic, plus the lectures for infra loops.
- **Xu's other Vol 2 chapters.** Hello Interview's free breakdowns cover them. Only the object-storage chapter stays, on the Nutanix and Rubrik pages.
- **A fixed problem or week count.** No trusted expert sets one (Xu, Hello Interview, the Primer, DesignGurus checked).
- **Hello Interview's full breakdown list by difficulty.** The P0/P1 list orders by cross-company reports, which matters more.
- **Capacity rules of thumb** (DB node QPS, Redis ops/s, Kafka partition MB/s). Unverified, and Hello Interview's figures are paywalled: state your own assumption aloud.
- **Per-company prompt lists; Stripe and Databricks reading lists.** They live on each company page.
- **A per-company design checklist.** It repeated each company page's Top 5 tips (rule 3).
- **The full AI system design framework and RAG walkthrough.** They live on [AI rounds](#/ai).
- **"System design has moved into mid-level loops."** One newsletter, May 2026, citing no sources.
- **Rubrik HLD prompts from a Nov 2024 Blind thread.** The one answer came from a non-Rubrik commenter: no evidence.

</details>
