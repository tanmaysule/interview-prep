> [!INTERVIEW]
> - **Interview reading is 20-26 h, taken from the existing track blocks:** Books B1, B4, B2 (ch. 6-8) and B5, each when its phase starts ([Study plan](#/study-plan/tracks)) {ours}.
> - **Loop extras, 6-7.5 h:** B2 ch. 4 and 12 for Databricks, Rubrik, Nutanix or Cloudflare. B3 ch. 9 before a Nutanix or Rubrik loop {ours}.

> [!JOB]
> - **First 90 days, 10.5-12 h:** Books B10 (ch. 11, 12, 16, 18), B13 before your first design doc, B14 before your first project update, and B10 ch. 3-4 before your first review cycle {ours}.
> - **Later, about 4 h, only when it happens:** B15 ch. 2 at your first mentee, and B11 ch. 5-6 the first time you lead a cross-team project {ours}.

> [!TLDR]
> - **Read only the listed chapters, and only when their phase starts.** Nothing here is upfront reading {ours}.
> - **Interview order:** B1 in coding weeks 1-2, B4 in LLD week 1, B2 as system design gap reading, B5 in LLD week 4. For a Rubrik or Databricks loop, move B5 to LLD week 1.
> - **Check chapter numbers against your copy** for B1, B2 and B14 ([what's still open](#/books/verify)).
> - **The list is full at 10.** Adding a book means removing one ([How a book gets in](#/books/rules)) {ours}.

## The list {#list}

**10 of 10 slots used.** Hours, chapter picks and the last column are our synthesis {ours} unless a source is linked. All sources checked 2026-12-30.

| ID | Book | The one thing it teaches | Goal | When to read | Chapters | Hours | Why not something shorter |
|---|---|---|---|---|---|---|---|
| B1 | [*Beyond Cracking the Coding Interview*](https://bctci.co/) {H}, McDowell, Mroczka, Lerner and Mamano, 1st ed., Jan 2025 | What to do when stuck on an unseen problem: work out the target complexity from the input bounds, then improve the brute force with a few "boosters" | Interview | Coding weeks 1-2, before problem volume ramps up ([Ten-week plan](#/coding/plan)) | "Boundary Thinking" and "Problem-Solving Boosters" only (**chapters: verify**). Optional: the pattern chapter for a topic that keeps failing | 3-4 | [MIKE](#/coding/when-stuck) gives the steps; these chapters teach the reasoning, with worked problems. The free chapters cover the job search plus "Sliding Windows" and "Binary Search" ([interviewing.io, nine free chapters](https://interviewing.io/blog/nine-free-chapters-of-beyond-cracking-the-coding-interview) {H}) |
| B4 | [*A Philosophy of Software Design*](https://web.stanford.edu/~ouster/cgi-bin/aposd.php) {H}, Ousterhout, 2nd ed., Jul 2021 | Keeping a design simple as requirements pile up: deep modules behind small interfaces, information hiding, fewer special cases, and sketching two designs before picking one | Both | LLD week 1, before the first timed machine-coding problem ([LLD order](#/lld/practice-order)) | Ch. 1-11 and ch. 21 "Decide What Matters". Ch. 21 and the reworked ch. 6 are free in the [2nd-edition extract](https://web.stanford.edu/~ouster/cgi-bin/aposd2ndEdExtract.pdf) {H} | 4-5 | Machine-coding rounds (Stripe, Rippling, Apple) add one requirement at a time and score how well the code absorbs it. Refactoring Guru teaches patterns, not when an abstraction pays. The 1-hour [Talks at Google](https://www.youtube.com/watch?v=bmSAYlu0NcY) {H} gives only the core idea |
| B2 | [*Designing Data-Intensive Applications*](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html) {H}, Kleppmann and Riccomini, 2nd ed., Mar 2026 | How replication, sharding and transactions behave underneath (replication lag, rebalancing, isolation anomalies), so you can explain a box one level down and defend a choice | Both | Gap reading after the diagnostic problem ([study order](#/system-design/study-order), step 3). **Only if** you have an infra loop: ch. 4 and 12 at step 6 | All loops: ch. 6 Replication, 7 Sharding, 8 Transactions. Infra loops (Databricks, Rubrik, Nutanix, Cloudflare): add ch. 4 Storage and Retrieval and ch. 12 Stream Processing (**chapters: verify**) | 8-10, plus 5-6 for infra loops | Hello Interview's deep dives teach how to use Kafka or Postgres, not why they behave as they do; that "why" is the specific-mechanisms column of the [rubric](#/system-design/rubric). Kleppmann's free [lectures, Nov 2020](https://martin.kleppmann.com/2020/11/18/distributed-systems-and-elliptic-curves.html) {H} cover consensus and quorums, not failover, lag, sharding or isolation |
| B5 | [*Operating Systems: Three Easy Pieces*](https://pages.cs.wisc.edu/~remzi/OSTEP/) {H}, Arpaci-Dusseau, v1.10, Nov 2023, free | Writing correct concurrent code from first principles: locks, condition variables, semaphores and the bug patterns that keep recurring | Both | LLD week 4 ([LLD order](#/lld/practice-order)). **Only if** a Rubrik or Databricks loop is booked: LLD week 1 | Ch. 26 Concurrency and Threads, 28 Locks, 29 Locked Data Structures, 30 Condition Variables, 31 Semaphores, 32 Concurrency Bugs. Skim ch. 27 | 5-7, including coding a bounded buffer and a reader-writer lock yourself | Databricks, Rubrik, Nutanix and Uber test these primitives directly ([Concurrency](#/lld/concurrency)). Hello Interview's concurrency pages are mostly locked, and the LeetCode set doesn't explain, for example, why `wait()` sits inside a `while` loop |
| B3 | [*System Design Interview: An Insider's Guide, Volume 2*](https://blog.bytebytego.com/p/system-design-interview-books-volume) {H}, Xu and Lam, 2022 | How an S3-style object store is built: the data and metadata split, and durability through replication or erasure coding | Interview | **Only if** a Nutanix or Rubrik loop is booked, before that loop | Ch. 9 "S3-like Object Storage" only. Xu says Vol 1 isn't required first | 1-1.5 | Distributed storage is the most common design area in Nutanix loops, and Rubrik's design rounds are storage-flavoured ([Nutanix](#/nutanix/before), [Rubrik](#/rubrik/before)). The free breakdowns on the site don't build an object store at this depth |
| B10 | [*The Software Engineer's Guidebook*](https://www.engguidebook.com/) {H}, Orosz, 2023 | What good looks like for a senior engineer and tech lead at a large tech company: getting things done, teamwork, running a project, managing stakeholders | On the job | [First 90 days](#/first-90-days). Ch. 3-4 before your first review cycle ([Reviews and promotion](#/reviews-promo)) | Ch. 11 Getting things done, 12 Collaboration and teamwork, 16 Project management, 18 Stakeholder management. Before reviews: ch. 3 Performance reviews, 4 Promotions | 3-4, plus 1.5-2 for ch. 3-4 | The author's newsletter covers these topics in pieces, many paywalled. The book puts them in one level-by-level frame written for big tech. Ch. 12 also covers code review, feedback and influencing other teams |
| B13 | [*The Product-Minded Engineer*](https://www.oreilly.com/library/view/the-product-minded-engineer/9781098173722/) {M}, Hoskins, O'Reilly, 2025 | Product sense as an engineering practice: work from user scenarios, treat errors and warnings as part of the product, and shape a design around users and the business | On the job | First 90 days, before your first design doc ([Product sense](#/product-sense)) | First Orosz's free [article, 2019, updated 2022](https://blog.pragmaticengineer.com/the-product-minded-engineer/) {H} (20 min). Then ch. 1 The Foundations of Product Thinking and ch. 9 Product Architecture. Ch. 3 is mostly free in the [Pragmatic Engineer excerpt, Jan 2026](https://newsletter.pragmaticengineer.com/p/the-product-minded-engineer) {H} | ~3 | Orosz's article names the traits but not how to build them; the book teaches the practice, with exercises. The author was an engineer for about 20 years at Microsoft, Facebook and Stripe |
| B14 | [*Writing for Busy Readers*](https://penguinrandomhouse.com/books/706548/writing-for-busy-readers-by-todd-rogers-and-jessica-lasky-fink) {H}, Rogers and Lasky-Fink, Dutton, Sep 2023 | Writing updates, asks and decision requests that busy stakeholders read and act on | On the job | First 90 days, before your first project update or decision request ([Stakeholders](#/stakeholders), [Alignment](#/alignment)) | The six principle chapters: less is more; make reading easy; design for easy navigation; use enough formatting but no more; tell readers why they should care; make responding easy (**chapters: verify**) | ~3 | The principles fit on one line each but are hard to apply; the before-and-after rewrites, based on the authors' field experiments, change habits. Google's free Technical Writing courses teach sentence clarity, not getting a busy reader to act. **Short on time:** rewrite your next three updates against the six principles |
| B15 | [*The Manager's Path*](https://www.oreilly.com/library/view/the-managers-path/9781491973882/) {M}, Fournier, O'Reilly, 2017 | How to mentor an intern or new hire until they're productive, written for engineers | On the job | **Only when** you're first given a mentee, intern or new hire ([Mentoring](#/mentoring)) | Ch. 2 Mentoring only | ~1 | B10 ch. 12's mentoring section is short. This chapter is the fuller playbook: setting up an intern's project, onboarding a new hire, and what managers expect from mentors |
| B11 | [*The Staff Engineer's Path*](https://noidea.dog/staff) {H}, Reilly, O'Reilly, 2022 | Leading a project that spans several teams: setting it up, keeping the teams aligned, and restarting it when it stalls | On the job | **Only when** you first lead a cross-team project, often months 3-12 ([Project leadership](#/project-leadership)). Not during interview prep | Ch. 5 Leading Big Projects, ch. 6 Why Have We Stopped? | ~3 | B10 ch. 16 covers team-scope projects; this goes further on cross-team alignment and stalled projects. Read B10 first |

## Read by stage {#by-stage}

Tick a book when you've read its listed chapters. Hours per stage are our synthesis {ours}.

### Interview prep, all loops: 20-26 h {#read-interview}

- [ ] B1, the two chapters, in coding weeks 1-2 {id:read-b1}
- [ ] B4, ch. 1-11 and 21, in LLD week 1 {id:read-b4}
- [ ] B2, ch. 6-8, as system design gap reading {id:read-b2-core}
- [ ] B5, ch. 26-32, in LLD week 4 {id:read-b5}

### Only if you have an infra loop: 6-7.5 h more {#read-infra}

- [ ] B2, ch. 4 and 12, for Databricks, Rubrik, Nutanix or Cloudflare {id:read-b2-infra}
- [ ] B3, ch. 9, before a Nutanix or Rubrik loop {id:read-b3}

### First 90 days: 10.5-12 h {#read-first-90}

- [ ] B10, ch. 11, 12, 16 and 18 {id:read-b10}
- [ ] B13: Orosz's article, then ch. 1 and 9, before your first design doc {id:read-b13}
- [ ] B14, the six principle chapters, before your first project update {id:read-b14}
- [ ] B10, ch. 3-4, before your first performance review cycle {id:read-b10-reviews}

### When the moment comes: about 4 h {#read-later}

- [ ] B15, ch. 2, when you get your first mentee, intern or new hire {id:read-b15}
- [ ] B11, ch. 5-6, when you first lead a cross-team project {id:read-b11}

## How a book gets in {#rules}

1. **It teaches one specific thing** that matters for the interviews or the job.
2. **No shorter or free resource on the site** teaches that thing as well.
3. **We can name the chapters to read.**

The cap is 10. To add a book, edit this page only and name the book it replaces {ours}.

## Check against your copy {#verify}

Each edition in the list was the newest found on 2026-12-30. These chapter details are still open.

| Book | Still to verify | Why it's open |
|---|---|---|
| B1 | Chapter numbers | The titles come from the authors' [free-resources page, Aug 2025](https://nilmamano.com/blog/bctci-free-resources) {H}, but the contents are published only as an image |
| B2 | Chapter numbers | Taken from the [translation project's English contents](https://ddia.vonng.com/en/toc) {M}, because O'Reilly blocks fetching |
| B14 | Chapter numbers for the six principles | The publisher lists the principles, not their chapter numbers |
| B13 | Ch. 9 title | Seen only through search ([O'Reilly ch. 9](https://www.oreilly.com/library/view/the-product-minded-engineer/9781098173722/ch09.html) {M}) |
| B11 | Ch. 5 and 6 titles | Seen only through search ([O'Reilly ch. 5](https://oreilly.com/library/view/the-staff-engineers/9781098118723/ch05.html) {M}) |
| B15 | Ch. 2 title and scope | Seen through search, plus a reader's [ch. 2 summary](https://robsutter-com.pages.dev/posts/leadership/book-club/the-managers-path/chapter-2-mentoring) {L} |

<details class="more"><summary>Considered and left out (21 books, 6 chapter cuts)</summary>

Don't re-add these without new evidence (rule 10).

| Book | Why it's out |
|---|---|
| *Java Concurrency in Practice* (Goetz et al., 2006) | B5 teaches the primitives, and [Concurrency](#/lld/concurrency) maps them to Java. It's 8-10 h and predates virtual threads. **Only if** a Java round goes deep into the memory model, revisit it |
| *Site Reliability Engineering* (Google, 2016, free) | Free web chapters, already linked where they're used ([SLOs](#/slos), [On-call](#/on-call), [Postmortems](#/postmortems), [Reliability](#/reliability)). A list here would be a second home |
| *Release It!*, 2nd ed. (Nygard, 2018) | [Reliability](#/reliability) covers the same stability patterns from free sources |
| *AI Engineering* (Huyen, Dec 2024 digital, Jan 2025 print) | Newer free sources on [AI](#/ai/working-with-ai) cover the evals method of its ch. 3-4. A 2024 book ages fast in this field |
| *Staff Engineer* (Larson, 2021) | About staff-plus roles. Most of it is free on [staffeng.com](https://staffeng.com/book) {H}, and it overlaps B10 and B11 |
| *Never Split the Difference* (Voss and Raz, 2016) | [Compensation](#/compensation) has free scripts written for software offers |
| *The First 90 Days* (Watkins, 2013) | Written for managers taking over a unit; [First 90 days](#/first-90-days) uses Eugene Yan's free post for the engineer's version. A revised edition is listed for 23 Feb 2027 ([Apple Books](https://books.apple.com/book/id1604872032) {M}): revisit then |
| *Technical Behavioral Interview* (Huynh, ByteByteGo, 2026) | Its key idea, the scope, contribution, impact and difficulty check, is already on the [story card](#/behavioral/level-check). **Only if** two or more mocks say "not senior enough", read it (chapters: verify) |
| *Head First Design Patterns*, 2nd ed. (2020) | Refactoring Guru plus B4 cover it |
| *Refactoring*, 2nd ed. (Fowler, 2018) | Refactoring Guru's free code-smells catalogue covers code-review rounds; B4 covers design judgement |
| *Software Engineering at Google* (2020, free) | Already a chapter source on [Testing](#/testing). If you join Google, internal docs replace it |
| *System Design Interview* Vol 1 (Xu, 2020) | Xu says it isn't required, and the site's free framework covers its fundamentals |
| *Object-Oriented Design Interview* (ByteByteGo, 2025) | Its problems overlap the free sets on [LLD](#/lld/problem-set) |
| *Elements of Programming Interviews* (2017); *Cracking the Coding Interview*, 6th ed. (2015) | Older, and replaced by B1 |
| *Clean Code*, 2nd ed. (Martin, 2025) | Same need as B4. One book per need |
| *Understanding Distributed Systems*, 2nd ed. (Vitillo, 2022) | Same need as B2 plus Kleppmann's lectures |
| *Generative AI System Design Interview* (ByteByteGo, 2024) | Written for ML-engineer rounds. [AI](#/ai/ai-design) covers backend AI system design with free guides |
| *Inspired* (Cagan); *The Mom Test* (Fitzpatrick) | Written for product managers and founders; B13 is the engineer's version |
| *Crucial Conversations*; *Influence Without Authority* | Broad interpersonal books; B10 ch. 12 and B14 cover the engineering version |
| *Resilient Management* (Hogan) | Same need as B15, but aimed at new managers |
| Chip Huyen's ML interviews book, ch. 3 (in your doc) | Used as a negotiation article on [Compensation](#/compensation), not as a book to read |

| Chapters cut from kept books | Why |
|---|---|
| B1: "Anatomy of a Coding Interview", "How To Practice", "Trigger Thinking" | Already on the site: the [45-minute plan](#/coding/round-plan), the [postmortem log and bug list](#/study-plan/after-every-mock), and the signal lines in [Patterns and problems](#/coding/patterns) |
| B2: ch. 9 The Trouble with Distributed Systems, ch. 10 Consistency and Consensus | Kleppmann's free lectures cover them for infra loops ([System design resources](#/system-design/resources)). Product loops rarely go that deep. Ch. 6 stays for all loops: the lectures skip failover, lag and read-your-writes |
| B5: ch. 27 (skim only), ch. 33 Event-based Concurrency | Ch. 27 is the C pthreads API; your language's API is on [Concurrency](#/lld/concurrency). Ch. 33 matters only for networking-heavy loops |
| B10: ch. 17 Shipping to production; ch. 13-15 (engineering, testing, architecture) | The job pages cover the same ground from free primary sources ([Rollouts](#/rollouts), [Testing](#/testing)) |
| B11: ch. 4 Finite Time | It's about choosing which work to take on at staff scope, not about leading a project |
| B15: ch. 3 Tech Lead | B10 ch. 16 and 18 cover the tech-lead job. One source per need |

</details>
