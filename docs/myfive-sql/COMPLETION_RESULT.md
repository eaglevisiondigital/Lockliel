# My Five disposable completion fixture result

**LOCAL DATABASE CORRECTION VERIFIED** — scoped to the disposable local cap correction; no canonical migration or hosted release is authorized.

## Exact source and execution

The owner explicitly authorized one new completion fixture from corrected preparation `5724adfb46894313801d07d227b0b26b7317691b`. Independently reviewed narrow additions were committed as **`962464e9c2a6111d6e7bbb4d3c1c704dbd9f3ebe`**: owner query plans at all four sizes, explicit original-inviter/mentor separation, and a bounded same-fixture manual repair path. Eight offline harness/control tests and scoped lint passed before execution.

Normal execution-environment approval was obtained. One PostgreSQL 17.11 fixture used a unique 0700 Unix socket, `listen_addresses=''`, clean child environment, no provider credentials, and verified its own data directory/TCP absence. The run exited zero. No repair, retry or replacement fixture was needed. Prior failed runs and their exact sources remain preserved separately.

## Actual SQL validation

- All **280 unchanged migrations** replayed; all **17 retained SQL test files** passed before the proposal, plus the existing operational maintenance/readiness/paused-read checks.
- **38 explicit expansion checks passed**; eight scale-specific EXPLAIN observations and the final metadata/plan observations were captured without errors. These counts overlap retained test files and are not additive unique assertion totals.
- Original sixth-active-person rejection was reproduced. The unnumbered proposed function correction applied only in the fixture; policies, column privileges, triggers, indexes, function owner/security/ACL and role attributes matched the pre-correction catalog.
- Authenticated-owner insertion and stable cursor traversal completed at 5,25,100,1000 relationships. Search/status filtering, timestamp/UUID ties, timezone-equivalent cursor, mutation/deletion continuity and supplementary-Unicode character limits passed.
- Cross-owner reads/updates/deletes were hidden, cross-owner insertion and identity rewrites denied, anonymous reads denied. Private notes, consent, linked-account uniqueness, original-inviter attribution and course privacy remained covered.
- Synthetic approved mentor setup preserved the distinct original inviter, did not grant staff, and paused mentorship revoked follow-up permission. Fixture-superuser setup is **not** evidence that a real operator may grant leadership.
- Reactivation above five succeeded. Stale and simultaneous same-row CAS produced zero stale rows / one winner. Concurrent inserts and removals retained expected rows; the qualifying reach count matched **6 recorded / 6 actual** for the exercised interleaving.
- Duplicate display-name submissions created two rows: the flow has no fabricated idempotency guarantee and must reconcile uncertain acknowledgments before retrying.
- Three course SQL files passed after the correction. Trusted course rules and source files were not modified.

## Performance and query plans

| Relationships | Insert wall time ms | 25-row pages | Owner page execution ms | Active/search execution ms |
|---:|---:|---:|---:|---:|
| 5 | 64.97 | 1 | 0.361 | 0.437 |
| 25 | 272.09 | 1 | 2.095 | 0.210 |
| 100 | 657.94 | 4 | 0.213 | 0.282 |
| 1000 | 1015.79 | 40 | 1.278 | 3.052 |

Insert measurements include psql process startup, transaction and synchronous triggers. EXPLAIN execution timings are database execution measurements, with planning times separately retained in `run-3/performance-summary.json`. Each is a single local synthetic sample, not a benchmark distribution or production latency/throughput guarantee. Workload, cache and concurrent host activity vary.

Both authenticated-owner query shapes used `reach_contacts_owner_status_idx` followed by sorting. The 100/1000-row plans used top-N heapsort and scanned the eligible owner rows rather than an index matching `(owner_id,created_at,id)`. No new index was created. Additional indexing/hosted workload acceptance needs separate review; bounded output alone does not imply constant-time work.

## Important inherited boundaries

The active-session predicate returned true for the synthetic session and false after its deletion. **Bare owner JWT claims still read 1008 owned contact rows through the existing owner-only RLS policy after session deletion.** This is an observed existing database boundary, not a new cap-correction regression or evidence of hosted token misuse. Application `requireSession` enforcement is separate; do not claim database-enforced revocation from this fixture. Any policy change requires separate review.

The local database uses `C` collation/ctype. Direct comparisons `I ILIKE ı`, `İ ILIKE i`, and `É ILIKE é` were false. Supplementary Unicode length was 120 and its corrected response projection passed. This does not establish the hosted provider's collation or universal Unicode case equivalence; provider acceptance remains required. The SQL predicate tests are not a live PostgREST transport test. Pagination is not a snapshot and no exact total/provider truncation guarantee is inferred.

## Rollback, cleanup and preservation

The final rollback restored the exact original function definition and security catalog while preserving all expanded rows. A subsequent active insertion was rejected by the restored original five-person rule, demonstrating prospective rollback rather than data deletion.

The harness successfully stopped its own cluster and removed only:
`/var/folders/ks/d_d9y4vx1mq1nm63bjgh8n_40000gn/T/lockliel-myfive-sql-Jbw9MW`.
Cleanup receipt and an independent absence check are retained. Raw synthetic evidence is under `run-3/`; it contains no credentials or private member data. All 280 migration SHA256 values matched the run baseline. No canonical migration was created or applied.

No Supabase/managed database connection, hosted Auth, production access, real accounts, messages, payments, Netlify reservation, deployment, push or merge occurred. The protected deployment operator and original application candidate were untouched. Prior diagnostic allowance remains consumed; application deployment reservation remains unused.

## Next gate

Review this local evidence and inherited session/collation/performance limitations alongside the pending adults-only, contact-data, consent/withdrawal, retention and accountable privacy-owner decisions. Any canonical migration, hosted acceptance or production action needs separate exact authorization.
