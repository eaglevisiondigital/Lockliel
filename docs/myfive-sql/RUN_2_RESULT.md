> Historical partial-run record. The separately authorized completion run is documented in [COMPLETION_RESULT.md](COMPLETION_RESULT.md).

# Renewed single-fixture SQL validation — incomplete

The owner explicitly renewed authorization for one additional disposable fixture. That allowance was used once. No automatic replacement was created.

Executed source: `aef4e0283223bd89b1505d6b729c18b3f4b1f865`. Exact source hashes and actual evidence are under `run-2/`; evidence preservation commit is `00df4a94ac5e9de9cc8b7fc6c164bc597f306f9a`. Run 1's evidence remains under `run-1/` and its original source commit.

## Actual results

PostgreSQL 17.11; unique private Unix socket, TCP disabled, own data-directory verification. All 280 unchanged migrations replayed. All 17 baseline SQL files and existing operational checks passed. **36 expansion checks passed**, including:

- Original five-person limit reproduction; transactional proposal rollback and catalog/security equality.
- Authenticated owner creation and complete stable paging at 5,25,100,1000 rows.
- Cross-owner SELECT/UPDATE/DELETE invisibility, cross-owner INSERT and owner/linked-identity rewrite denial; anonymous SELECT denial.
- Post-proposal private notes, consent, inviter/recipient and authorization tests.
- More-than-five reactivation; actual SQL search/status; tied timestamps and offset-equivalent cursors; no page repetition after edit/deletion.
- Corrected supplementary-Unicode character boundary.
- Stale and concurrent same-row CAS (one winner/one loser); duplicate-name creation explicitly not idempotent; concurrent inserts/removals and linked-profile unique constraint.
- Three post-change course SQL files; recorded qualifying count 6 matched actual count 6 for this bounded interleaving.
- Active-session predicate true before deletion and false afterward.

These checks overlap retained files; do not add them to baseline totals as unique assertions. Synthetic database claims are not hosted Auth or PostgREST acceptance.

## Measured performance and limits

One insert measurement at each size, including psql startup, transaction and synchronous triggers:

| Rows | Milliseconds | 25-row cursor pages |
|---:|---:|---:|
| 5 | 27.28 | 1 |
| 25 | 21.66 | 1 |
| 100 | 22.24 | 4 |
| 1000 | 71.83 | 40 |

These are local synthetic single samples, not service latency/SLA or concurrency performance guarantees. Query plans were not reached.

## Safe stop

The next metadata query used `current_setting('lc_collate')`, which PostgreSQL17 rejected as an unrecognized configuration parameter. This is a harness metadata compatibility error. Own-cluster stop succeeded and cleanup removed `/var/folders/ks/d_d9y4vx1mq1nm63bjgh8n_40000gn/T/lockliel-myfive-sql-1FTJA0`; independent review confirmed absence.

The bare-claim revoked-session row-count query ran after the last saved checkpoint, but its numeric value was not retained. It remains **UNKNOWN**; the active-session predicate result must not substitute for owner-RLS revocation evidence. Collation metadata, owner/superuser EXPLAIN and final prospective cap restoration were not reached. Unicode search observations are nonconclusive: empty accent results and a bounded generic-name page do not prove locale equivalence.

## Offline correction prepared, not executed

The locale query now uses `pg_catalog.pg_database.datcollate/datctype` for `current_database()`, verified against the installed PostgreSQL17 `catalog/pg_database.h` and `postgres.bki` and the official [PG17 catalog contract](https://www.postgresql.org/docs/17/catalog-pg-database.html). Observation checkpoints are immediate; outside-check failures record their phase; read-only metadata/plan failures are independently retained without skipping unrelated forensic reads, and the overall result still fails. Final rollback additionally compares the exact function definition. These changes have not been executed against PostgreSQL.

A separately approved additional disposable validation run is required. No proposal became a numbered migration. All 280 migrations remain unchanged. No managed database/provider/production/Auth access, credentials, hosted mutation, push, merge or deployment occurred.

**DISPOSABLE SQL VALIDATION INCOMPLETE — FURTHER EXECUTION REQUIRES AUTHORIZATION**
