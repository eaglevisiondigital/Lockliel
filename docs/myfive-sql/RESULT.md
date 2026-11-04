> Historical partial-run record. The separately authorized completion run is documented in [COMPLETION_RESULT.md](COMPLETION_RESULT.md).

> Historical first-run report. The separately authorized renewed run is documented in [RUN_2_RESULT.md](RUN_2_RESULT.md); neither run completed all required checks.

# My Five disposable SQL validation — partial result, blocked

The sole authorized fixture ran once and was removed. No replacement fixture was created.

## Exact executed source and evidence

Local commit `b9eca8a` preserves the exact executed harness and extension, `executed-source-sha256.txt`, complete synthetic `failed-run.txt` and `cleanup.json`. The implementation/proposal base is `03a3b3aaf17589fae66ca86c2ae99138bbdeb4da`.

The approved command used PostgreSQL 17 from `/opt/homebrew/opt/postgresql@17/bin`, clean subprocess environment, one unique 0700 Unix socket, `listen_addresses=''`, and verified its own data directory and null TCP address. Normal execution-environment approval was obtained. The parent harness successfully stopped only its own cluster before removing its private root. Independent review confirmed that root absent.

## Completed actual SQL evidence

- All 280 unchanged migrations replayed; the existing 17 SQL files passed before the proposal.
- Existing maintenance/readiness/paused-resource checks passed in rolled-back disposable transactions.
- Twelve expansion checks passed: original sixth-person exact cap rejection; proposal transaction rollback; unchanged policy/ACL/trigger/index/role catalog; owner-role creation and complete stable cursor traversal at each of 5, 25, 100 and 1,000 rows; cross-owner SELECT invisibility.
- The scale traversal consumed actual PostgreSQL rows through the reviewed pagination helper. It was not a hosted PostgREST test.

## Failure and limitations

The next test failed because the test helper nested a data-modifying WITH expression inside a SELECT subquery. PostgreSQL correctly requires that WITH at the top level. This is a harness error, not proof of a product SQL defect. The original harness immediately cleaned up as designed.

Cross-owner UPDATE/DELETE/INSERT, anonymous writes, post-change course/privacy tests, concurrent mutation/count behavior, same-row CAS, session revocation observations, Unicode/collation filtering, performance plans and final prospective rollback were **not reached**. Prior unchanged baseline tests do not substitute for these post-correction checks. Timings and plans were held only in memory and were not emitted before failure; performance is **UNKNOWN**. No reconstruction or estimated measurements are reported.

The corrected local harness separates SELECT aggregation from top-level mutation aggregation. Three offline string-structure tests pass; they are not PostgreSQL syntax/runtime verification. The prepared extension additionally covers literal SQL search/status, timestamp ties/offset cursors, update/delete navigation, concurrent CAS, ambiguous duplicate submissions, catalog and cluster receipts, Unicode observations and count consistency. These corrections have **not been executed against PostgreSQL**.

## Remaining exact action

Independent review of the corrected package, followed by a separately authorized additional disposable-fixture run, is required. The previous one-fixture allowance was consumed. No automatic rerun is authorized. No canonical migration should be created from this partial result.

Inherited scope distinctions remain: bare owner-claim RLS does not necessarily enforce active-session revocation; API session checks are separate. Duplicate display-name creation is not idempotent delivery. Locale behavior and provider row limits need their own evidence. Existing privacy-owner, adults-only enforcement, retention and withdrawal decisions remain gates.

## Preservation

No provider access, credentials, production/database connection, hosted Auth, accounts, Netlify activity, pushes, merges, deployment, canonical migration or production change occurred. The 280 migration files and existing operator were not edited. Only the owned disposable database received synthetic SQL; its root was removed. The original application candidate and consumed diagnostic/unused deployment allowances are unchanged.

**DISPOSABLE SQL VALIDATION INCOMPLETE — ADDITIONAL EXECUTION REQUIRES AUTHORIZATION**

## Prepared compatibility integration (offline only)

The next-run package explicitly incorporates only `netlify/lib/my-five-pagination.mjs` and `tests/my-five-sql-compatibility.test.mjs` from reviewed compatibility commit `f49581c`, copied byte-for-byte without merge or cherry-pick. This preserves PostgreSQL character-length semantics for supplementary Unicode. The prepared SQL fixture now requires the 120-character emoji boundary to pass the corrected helper rather than merely recording an observation. Original executed source remains `b9eca8a`; original corrected preparation remains `bfd5de3`. No fixture was created or SQL executed for this integration. Collation-dependent search remains an observation requiring actual future PostgreSQL evidence.
