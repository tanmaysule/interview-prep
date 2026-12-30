> [!INTERVIEW]
> - **System design follow-ups** such as "How would you change the shard key or schema with no downtime?" Answer with expand, migrate, contract {ours}.
> - **[Apple](#/apple):** "migrate data off a legacy storage system without disrupting customers" was a reported design prompt ([Educative, Dec 2026](https://www.educative.io/interview/companies/apple/system-design-interview) {M}).
> - **Behavioral:** a migration you finished, with the old path deleted, makes a strong story ([story slots](#/behavioral/story-slots)) {ours}.

> [!JOB]
> - No downtime, and every step is reversible ([Sato on martinfowler.com, 2014](https://martinfowler.com/bliki/ParallelChange.html) {H}).
> - Old and new code both work at every step, because both versions run at once during a rolling deploy {ours}.
> - The migration is finished: the old path is deleted, not left running beside the new one {ours}.

> [!TLDR]
> - **Expand, migrate, contract:** add the new shape, dual-write, backfill, verify, move reads, move writes, delete the old.
> - **Ship schema changes and code changes in separate deploys,** so each can be rolled back on its own.
> - **On a live Postgres table, build indexes with `CREATE INDEX CONCURRENTLY`.**
> - **Treat any visible behaviour as API** (Hyrum's Law), and never reuse a protobuf tag number.
> - **Don't start a migration you can't staff to the end.** "Migration needed or in progress" tops Google's tech-debt list.

## Expand, migrate, contract {#expand-contract}

The shape is [Sato's parallel change, 2014](https://martinfowler.com/bliki/ParallelChange.html) {H}. Steps 2-7 follow Stripe's four-step dual-write pattern on a payments database ([Stripe, 2017](https://stripe.com/blog/online-migrations) {H}).

1. **Expand:** add the new column or table, nullable, with no reader yet. Ship this alone.
2. **Dual-write** to old and new. Ramp up by percentage while you watch database load.
3. **Backfill** old rows in throttled batches. Stripe ran its backfills offline from database snapshots, not as heavy production queries.
4. **Verify:** run old and new reads side by side and alert on mismatches. Stripe used GitHub's Scientist library for this.
5. **Move reads** to the new path.
6. **Move writes** to the new path only. Make any access to the old field raise an error, so leftover callers show up (Stripe did this).
7. **Contract:** delete the old data and code.

Stripe also never changed more than a few hundred lines at a time (same source, 2017 practice {outdated}).

## Practices {#practices}

1. **Build Postgres indexes on live tables with `CREATE INDEX CONCURRENTLY`;** a normal build blocks writes. The concurrent build is slower and can't run inside a transaction. If it fails, drop the `INVALID` index it leaves and rebuild ([Postgres docs, checked Dec 2026](https://www.postgresql.org/docs/current/sql-createindex.html) {H}).
2. **Ship schema changes and code changes in separate deploys,** so each can be rolled back on its own {ours}.
3. **Evolve protobuf messages safely:** never reuse a tag number; reserve the numbers and names of deleted fields; don't change a field's type or default; don't add required fields ([protobuf.dev, checked Dec 2026](https://protobuf.dev/best-practices/dos-donts/) {H}).
4. **Treat visible behaviour changes as API changes.** Hyrum's Law: with enough users, someone depends on every behaviour your system shows, documented or not ([hyrumslaw.com, checked Dec 2026](https://www.hyrumslaw.com/) {H}).
5. **Staff it to the end before you start.** Name an owner and a finish date in the plan {ours}.

## Script: migration plan {#script}

One line per step, each shipped and verified before the next. The steps are from the section above; the layout is ours {ours}.

> [!SCRIPT] · migration plan
> ```text
> Migration: <old> → <new>
> Owner: <name> · Staffed to finish by: <date>
> Each step: what ships · check before the next step · rollback
> 1 Expand: new column or table, nullable, no reader · <check> · <how>
> 2 Dual-write: old and new, ramped by percent · database load · <how>
> 3 Backfill: throttled batches or a snapshot job · <check> · <how>
> 4 Verify: old and new reads side by side · mismatch alerts quiet · <how>
> 5 Reads: move to the new path · <check> · <how>
> 6 Writes: new path only; old field raises on use · no stray callers · <how>
> 7 Contract: delete old data and code · no old code deployed · n/a
> ```

## Failure modes {#failure-modes}

- A big-bang migration with no dual-write period.
- A backfill nobody verified.
- Dropping a column while old code is still deployed.
- A migration left half-done, so two systems run forever. At Google, "migration needed or in progress" was the most-reported tech-debt category, and "poorly executed or abandoned" is another ([Tech debt](#/tech-debt/categories)).

<details class="more"><summary>Considered and left out (1)</summary>

| Item | Why it's out |
|---|---|
| Replication, sharding and consistency theory | Lives on [Core concepts](#/system-design/concepts). This page keeps only the steps for changing a live system |

</details>
