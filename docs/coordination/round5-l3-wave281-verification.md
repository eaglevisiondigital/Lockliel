# Round 5 Wave 281 SQL and CI verification

GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for `refs/heads/dev/wave281-integrated-20261125` and `refs/pull/6/head`. The audit repair `e9372481` is the source head. Git ancestry returned 1 for the SQL repair `b31300b48f30bfc4f6feec487bd81de964faaea7` and test and CI repair `1acc0f342b02184f388a7c5231a29004d91661a3`. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6)

## Hosted and local SQL

GitHub Actions run `46339199348`, SQL job `141586565361` and build job `141586564992`, both checked out generated merge commit `15aa05746e0c954053f9b6ad554e655707522e73`. Its complete tree `cfe6286762faebc0c51a29f9d299e21150d10397` equals the PR source tree. The SQL job's `npm run test:sql` step ended as follows. [Hosted SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
    at file:///home/runner/work/Lockliel/Lockliel/scripts/test-sql.mjs:151:3
##[error]Process completed with exit code 1.
```

The failing statement is the `sql()` block at `scripts/test-sql.mjs:151`. It seeds the synthetic schema ledger from the full 281 migrations and injects the maintenance-readiness update. The update raises at `supabase/verification/course-release-280/maintenance-readiness-update.sql:15–18` unless the ledger has exactly 280 entries and the prior maintenance state is intact. Hosted and local landed runs both reached this block after migration 281. The prepared SQL patch runs the two rolled-back operational fixtures at `20261001211009`, with the first 280 ledger entries, then applies migration 281 and runs the 17 SQL files. It preserves the migration, fixture and operational SQL inputs. [Landed runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Readiness guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15) · [SQL repair](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7)

Fresh local `npm run test:sql` on Node 22.23.5, npm 10.9.9 and PostgreSQL 17.12 used the repository's disposable socket-only runner. The source replayed 281 migrations and passed 17 SQL files before the same `Expected280 closed maintenance required` error and exit 1. The staged candidate exited 0 with the following output.

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

## Guarded units, build and typecheck

The hosted build compiled successfully in 13.5s, generated `38/38` static pages and isolated form detection in five exported files. The `npm run test:unit` step exited 1 and the following `npm run typecheck` step was skipped. The unit output was: [Hosted build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992)

```text
# tests 2851
# pass 2700
# fail 140
# skipped 11
```

The hosted failure locations and approved repair reconcile to the following groups. [Round 4 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) · [Test and CI repair](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3)

| Failures | Files and cause |
| --- | --- |
| 128 | `fixture-provenance-store.test.mjs` (27), `fixture-provision-independent-security.test.mjs` (10), `fixture-provision-operator.test.mjs` (19), `fixture-provision-wave10ir-security.test.mjs` (27) and `fixture-provision-workflow.test.mjs` (45). Fixture creation requires `/private/tmp`, which the landed Linux workflow leaves absent. The approved workflow provisions the sticky parent while retaining restrictions on fixture children. |
| 6 | `member-hosted-installation-preparation.test.mjs` (1), `member-hosted-wave10im-security.test.mjs` (2), `provider-collector-independent-security.test.mjs` (2) and `provider-evidence-collector.test.mjs` (1 nested run). These fixtures share the missing parent. The copied synthetic bootstrap also needs to seal the running Linux Node binary. |
| 2 | `fixture-provision-protected-input.test.mjs` hard-codes macOS Python and Node paths. The prepared PTY tests use the platform Python and the running Node binary and keep the hidden-input and terminal-restoration assertions. |
| 1 | `member-hosted-recovery-launcher.test.mjs` runs a positive Darwin runtime-pin assertion on Linux. The approved test requires exact `RUNTIME_MISMATCH` on Linux and retains its positive assertion on Darwin. |
| 3 | `myfive-release-migration.test.mjs` (2) and `member-hosted-installation-preparation.test.mjs` (1) require immutable Git objects missing from the default shallow checkout. The approved workflow fetches full history and retains the assertions. |

The approved workflow also provisions `en_US.UTF-8` for the Python manual-handoff fixture, which passed in the hosted source run.

Fresh local `npm run build`, `npm run test:unit` and `npm run typecheck` ran with Node 22.23.5 and npm 10.9.9 in separate non-root Debian containers with networking disabled. Both used full Git history and dependencies installed by `npm ci` on the identical lockfile. The staged container provided a sticky `/private/tmp` and `en_US.UTF-8`. The local build reported `Compiled successfully in 29.2s` on the landed source and `Compiled successfully in 31.4s` on the staged tree. Both builds exited 0, generated `38/38` static pages and reported `Form detection isolation: 5 exported HTML files updated.` Both typechecks exited 0 and printed `Types generated successfully`.

| Fresh local unit run | Exit | Quoted counters |
| --- | --- | --- |
| Landed `e9372481` | 1 | `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11` |
| Staged `ade2ba1b` | 0 | `# tests 2851`, `# pass 2840`, `# fail 0`, `# skipped 11` |

The landed local result has three more passes and three fewer failures than the hosted source result. Full history resolves the three missing-object cases. The local source reproduces the remaining four groups with counts 128, 6, 2 and 1. The staged result matches the Round 2 fix-state proof and Round 4 staged reading, with all 137 local source failures resolved. Both local runs reported the same reason for each of the 11 skips, `Explicit installed official toolchain not supplied.` The preserved positive macOS runtime test still requires the pinned Darwin environment. The reproduced failures are covered by the two approved patches. [Round 2 fix-state proof](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md)

## Prepared applications and certification remainders

The prepared linear sequence is `e93724814767dc8b59bcc6fa85f71cc9c251ef86` → `584942341a49e109dd98ecbb6ff720da4d61ee63` → `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`. The first staged commit and its original have stable patch ID `a417eff65de912a459131286f1354eae4723a486`. Their repaired SQL runner and README blobs match. The staged continuity document also contains the already-landed audit entry. The second staged commit and its original have stable patch ID `d73b5306751f101475c9f5c1de7a52c8ac0847b0` and identical complete tree `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. [Published staged sequence](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round3-l3-20261130)

The prior source push created ready Deploy Preview `6b0cdb04476a591442c77e2f` despite `[skip netlify]`. The no-deploy gate blocks both prepared source pushes. David owns the preview decision. After verified permitted suppression or a separate scope decision, R5-L3 can fast-forward the source first to `584942341a49e109dd98ecbb6ff720da4d61ee63`, read back the source and PR head and verify the patch, then repeat for `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`. The PR synchronize event is expected to run the audit, build, guarded units, typecheck and SQL replay on the resulting state. [Round 4 gate evidence](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-round3-establishment.md) · [Round 4 staged verification and application order](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md#verified-application-sequence-and-remaining-evidence)

| Round 4 checklist item | Round 5 disposition |
| --- | --- |
| SQL replay repair and test/CI fix landed in order | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The confirmed automatic Deploy Preview leaves the approved source updates blocked. R5-L3 owns both applications and their GitHub readbacks after the separately listed David decision clears the gate. |
| Hosted SQL replay | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The landed runner injects the exact-280 fixture after applying migration 281. R5-L3 owns verification of passing hosted replay after the SQL application. |
| Hosted guarded unit suite | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The five groups above account for the 140 failures on landed source. R5-L3 owns a green hosted rerun after the test and CI application. |
| Hosted typecheck | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The preceding guarded-unit failure caused GitHub Actions to skip typecheck. R5-L3 owns hosted readback after the guarded suite clears. |
| Local guarded units on the landed source | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The local source has 137 failures across the missing fixture parent, related synthetic bootstrap and collector cases, hard-coded PTY paths and platform-specific runtime pin. R5-L3 owns a green local guarded run on the updated source after both applications. |
| Green hosted closeout and local build and units on the final repaired source | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The preview gate keeps the green candidate evidence separate from the current source, and hosted SQL and units fail there. R5-L3 owns replay, build, units and typecheck, with R5-L2 owning the associated audit evidence. |
| Fresh certification record required by the Wave 281 integrated CI closeout work order | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Hosted SQL and units fail, hosted typecheck is skipped, and final repaired source evidence is pending. R5-L5 owns the record after the replay, build, unit and typecheck evidence is complete. |
