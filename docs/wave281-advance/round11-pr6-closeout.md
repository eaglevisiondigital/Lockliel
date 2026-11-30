# Round 11 PR #6 CI closeout

GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for `refs/heads/dev/wave281-integrated-20261125` and `refs/pull/6/head`. PR #6 remains open draft into `main`. The separately authorized suppression push was blocked on its original R5-L5 verification record. The two other approved applications remained held before transmission by the preview gate documented below, so all current checks in this record apply to the unchanged `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. GitHub also returned `c7883956d7d8fcf474f42d56c9fdce40e24749ae` for `main` and `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098` for PR #4, which remains open draft. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4) · [R11-2 disposition](https://github.com/eaglevisiondigital/Lockliel/blob/7e83fa74a4443c33adcba05e52ad40f702e62ceb/docs/wave281-advance/round11-l2-suppression-retrieval.md)

## Consumed Round 10 record

`refs/heads/codex/lockliel-round10-l3` read back at `1d20864243dfd553774e9d0edd192842cfee4698`. Its `docs/wave281-advance/round10-pr6-closeout.md` supplies the six engineering inputs. The archived Round 10 task transcript remains a named record gap owned by DT for task-only wording. The published handoff document supplies the closing positions below. [R10-3 record](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md) · [R11-1 establishment](https://github.com/eaglevisiondigital/Lockliel/blob/67928699f0651d6574a735ef606c1af401c1ea31/docs/wave281-advance/round11-round10-establishment.md#e-ci-closeout-as-round-10-left-it)

| Input | R10-3 closing state and source |
| --- | --- |
| a. Seven FAILs | All seven remained CARRIED WITH A NAMED CAUSE AND A NAMED OWNER, in issued order. The closing register below preserves the issued terms and compares the causes and owners against current evidence. [R10 register](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#checklist-and-fail-register) |
| b. Certification checklist | 6 PASS, 7 FAIL and 1 DAVID-DECISION, in agreement with the register and original Round 4 frame. R9-3 recorded no movement from Round 4 to Round 9 and R10-3 carried the same counts. [R10 checklist](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#checklist-and-fail-register) |
| c. Approved applications | R10-3 recorded `e9372481` as “**Landed**,” and both remaining pushes as “held before transmission.” It verified original and staged ancestry, patch equivalence and application order. The independent GitHub ref and content checks below agree. [R10 applications](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#approved-applications-and-preview-gate) |
| d. No-deploy gate | The gate sits at the source-update decision, informed by Netlify's GitHub PR integration. A ready exact-head preview followed the push carrying the commit marker. The engineer must verify permitted preview prevention before either SQL or test/CI update. An alternative control and technical implementation owner remain record gaps. [R10 gate](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#approved-applications-and-preview-gate) |
| e. Staged candidate and landed positions | Staged `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` on `codex/lockliel-round3-l3-20261130`, tree `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`, adds `58494234` then `ade2ba1b` beyond the landed audit repair. Staged proof reports both exact-280 rollback checks, 281 migrations, 17 SQL files, 38/38 pages, guarded units 2851 / 2840 / 0 / 11 and passing typecheck. Round 10 re-read the existing hosted run `46339199348`, also cited by Rounds 7–9. Its checkout tree matches the landed source. It recorded hosted audit 0, 38/38 build, units 2851 / 2700 / 140 / 11, SQL failed after 17 files and hosted typecheck skipped. Round 10's local exact-head commands reported audit 0, 38/38 build, units 2851 / 2703 / 137 / 11, typecheck pass and the same SQL failure. It consumed and verified the completed R9-3 SQL root diagnosis quoted below. [R10 hosted and local positions](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#hosted-checks-at-e93724814767dc8b59bcc6fa85f71cc9c251ef86) · [Staged proof](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md) |
| f. Main and inventory | At unchanged main, the carried audit exited 1 with nine findings. Moderate: `ajv`, `ajv-formats`, `fast-uri`. High: `@hookform/resolvers`, `postcss`, `sharp`, `source-map-js`, `zod`. Critical: `next`. David owns the main-specific remediation and verification scope. The cause of the historical five-versus-nine variance remains a named record gap. Main's guarded suite is carried at 502 / 497 / 5 / 0 and the separately staged Auth test correction at 502 / 498 / 4 / 0. The working inventory accounts for the 63 inherited IDs and their Round 10 end states. [R10 main and inventory](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#round-10-working-inventory) · [R11 inventory](round11-working-inventory.md) |

## Ordered applications and preview gate

Fresh refs and original Git objects returned these results for `git merge-base --is-ancestor <commit> origin/dev/wave281-integrated-20261125`, stable patch ID and tree/blob comparisons. Exit 0 is present in source history. Exit 1 is absent.

| Order | Approved original | Result on source `e93724814767dc8b59bcc6fa85f71cc9c251ef86` | Content verification |
| --- | --- | --- | --- |
| 1 | `e93724814767dc8b59bcc6fa85f71cc9c251ef86` | Landed as the exact GitHub head. Ancestry 0. | Stable patch ID `7b3af012f82d179438b98bd52fc2d609dbb27fb9`. |
| 2 | `b31300b48f30bfc4f6feec487bd81de964faaea7` | Unlanded, ancestry 1 for original and prepared `584942341a49e109dd98ecbb6ff720da4d61ee63`. BUILD-NOW under the 16:13 approval, implementation held at the gate. | Both patch IDs `a417eff65de912a459131286f1354eae4723a486`. Identical `README.md` and `scripts/test-sql.mjs` blobs. Prepared `CURRENT_BUILD_STATE.md` retains the landed audit entry. Prepared parent is `e9372481`. |
| 3 | `1acc0f342b02184f388a7c5231a29004d91661a3` | Unlanded, ancestry 1 for original and prepared `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`. BUILD-NOW under the 16:13 approval, implementation held at the gate and sequenced after SQL. | Both patch IDs `d73b5306751f101475c9f5c1de7a52c8ac0847b0` and full trees `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. Prepared parent is `58494234`. |

[Audit application](https://github.com/eaglevisiondigital/Lockliel/commit/e93724814767dc8b59bcc6fa85f71cc9c251ef86) · [Original SQL](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7) · [Prepared SQL](https://github.com/eaglevisiondigital/Lockliel/commit/584942341a49e109dd98ecbb6ff720da4d61ee63) · [Original test/CI](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) · [Prepared test/CI](https://github.com/eaglevisiondigital/Lockliel/commit/ade2ba1bcb876c0d11294e78b94bdf81c4b64b13)

The prior audit commit contains `[skip netlify]`. The Netlify readback returned `id=6b0cdb04476a591442c77e2f`, `state=ready`, `context=deploy-preview`, `review_id=6` and `commit_ref=e93724814767dc8b59bcc6fa85f71cc9c251ef86`. GitHub's exact-head Netlify Deploy Preview check also shows success. Ancestry, patch and tree verification succeeded while that ready preview remained visible. The gate held both updates before transmission. The engineer owns verifying permitted prevention. R11-3 owns refreshing the source readback, verifying the ordered application route against that head, and pushing and reading back SQL then test/CI after gate clearance. A different preventive mechanism requires David's D1 word. The specific verified alternative control and technical implementation owner remain named record gaps in the R10 closeout and decision package. [Netlify Deploy Preview](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f) · [D1 and gate](https://github.com/eaglevisiondigital/Lockliel/blob/3cf8ded7c564a90535689fc7a7be27b5b9595d35/docs/wave281-advance/round11-david-package.md)

## Hosted CI and dependency audit on `e93724814767dc8b59bcc6fa85f71cc9c251ef86`

The GitHub connector returned one PR-triggered workflow run for this source, `46339199348`, completed with failure. Both jobs checked out PR merge commit `15aa05746e0c954053f9b6ad554e655707522e73`. The fetched merge and source both resolved to tree `cfe6286762faebc0c51a29f9d299e21150d10397`. Build job `141586564992` recorded these steps as successful: checkout, Node setup, install, Netlify validation, tooling lint, production audit and build. The unit step failed and typecheck was skipped. SQL job `141586565361` installed PostgreSQL 17 successfully and failed its replay. [GitHub run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
HEAD is now at 15aa057 Merge e93724814767dc8b59bcc6fa85f71cc9c251ef86 into c7883956d7d8fcf474f42d56c9fdce40e24749ae
found 0 vulnerabilities
✓ Compiled successfully in 13.5s
✓ Generating static pages using 3 workers (38/38) in 950ms
Form detection isolation: 5 exported HTML files updated.
# tests 2851
# pass 2700
# fail 140
# skipped 11
##[error]Process completed with exit code 1.
```

Historical `45723545735` at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` failed audit and skipped build, units and typecheck. All five findings map to the landed audit patch in the security record: moderate `@hookform/resolvers → ajv → fast-uri` 3.1.8 to 3.1.9, critical `next` 16.3.6 to 16.4.5, high `next → sharp` 0.35.4 to 0.35.6, high `next → postcss → source-map-js` 1.2.1 to 1.2.4, and high `zod` through the resolver peer, 3.25.76 to 4.6.7. Round 8 and Round 10 cited the same source tree and run for the zero-vulnerability result. A permitted ordered source update triggers PR synchronization for repaired-head checks. [Historical run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) · [Published audit mapping](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/SECURITY_MODEL.md#integrated-wave-281-production-dependency-audit-2026-11-29)

## SQL replay on the standing PR #6 head

**Diagnosed-and-owned.** Run `46339199348` reached the historical migration-280 readiness guard after successfully replaying 281 migrations and passing all 17 regular SQL files. Local replay reproduced the same failure at the same guard. R11-3 owns the approved SQL application after verified preview prevention, followed by local and hosted replay on the resulting head. [Hosted workflow](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

The hosted SQL job was `141586565361`. PostgreSQL installation succeeded and `Run npm run test:sql` failed. Its log names checkout `15aa05746e0c954053f9b6ad554e655707522e73` as the merge of source `e93724814767dc8b59bcc6fa85f71cc9c251ef86` into main `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. A fresh fetch of `refs/pull/6/merge` resolved those parents. The merge and source trees both resolve to `cfe6286762faebc0c51a29f9d299e21150d10397`. R10-3 explicitly carried the same run read by R7–R9. The older run `45723545735`, SQL job `139587561198`, shows the same 281/17/guard failure on prior source `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, merged into `1599ab271e0120a5cdc4e38e225ba749dd214721`. [Hosted SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361) · [Round 10 source](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#hosted-checks-at-e93724814767dc8b59bcc6fa85f71cc9c251ef86) · [Older SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587561198)

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
    at file:///home/runner/work/Lockliel/Lockliel/scripts/test-sql.mjs:151:3
##[error]Process completed with exit code 1.
```

R10-3 preserved R9-3's completed root diagnosis verbatim.

> The runner replays all 281 migrations and then passes all 17 SQL test files. For the independent rolled-back operational readiness check, `scripts/test-sql.mjs:147` maps the same full migration list to a synthetic ledger and line 151 executes `tests/fixtures/course-280-readiness/checks.sql` against it. That fixture inserts the exact `supabase/verification/course-release-280/maintenance-readiness-update.sql` statement. Its guard requires 280 ledger entries, the migration 280 checkpoint and the paused prior state. The 281-entry ledger deterministically trips the guard.

On `e93724814767dc8b59bcc6fa85f71cc9c251ef86`, the runner's default replay loop applies the lexically sorted migration list through `20261104142104_lockliel_expand_my_five_relationship_capacity.sql` as migration 281. Its subsequent operational fixture creates the synthetic ledger from the same complete list. The inserted statement at `tests/fixtures/course-280-readiness/checks.sql:10` uses the operational update's guard `count(*) <> 280`. This is the migration-281-before-280 operational-fixture defect. The readiness check stops before the later paused-read fixture. [R10-3 diagnosis](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#sql-root-cause) · [Runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L107) · [Fixture injection point](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/tests/fixtures/course-280-readiness/checks.sql#L10) · [Guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15)

The approved repair `b31300b48f30bfc4f6feec487bd81de964faaea7` invokes both rolled-back exact-280 operational fixtures immediately after applying migration 280, builds their synthetic ledger from precisely those 280 versions, resumes replay through 281, and runs the ordinary 17 SQL files on the final schema. GitHub served the original by exact SHA and the prepared form `584942341a49e109dd98ecbb6ff720da4d61ee63` via `codex/lockliel-round3-l3-20261130`. Both have stable patch ID `a417eff65de912a459131286f1354eae4723a486`, identical `README.md` and `scripts/test-sql.mjs` blobs, and ancestry exit `1` against the standing source. The staged candidate includes the approved test/CI repair after the SQL repair. The migration paths have zero diff between staged and standing source. [Original repair](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7) · [Prepared repair](https://github.com/eaglevisiondigital/Lockliel/commit/584942341a49e109dd98ecbb6ff720da4d61ee63) · [Staged candidate](https://github.com/eaglevisiondigital/Lockliel/commit/ade2ba1bcb876c0d11294e78b94bdf81c4b64b13)

Fresh local replay used the workflow command `npm run test:sql` with no arguments or database configuration against a clean checkout of the exact standing source. The runner initializes a disposable, TCP-disabled PostgreSQL cluster and verifies its socket and data-directory identity. The first local run used Node `24.22.3`, npm `11.19.1`, and PostgreSQL `17.12` from Debian and matches R10-3's local command, exit state, file count and failure. A second comparison used the hosted exact Node version `22.23.5`, npm `10.9.9`, and the same PostgreSQL `17.12` patch version with the Debian package build. [Workflow](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/.github/workflows/lockliel-preview-check.yml#L29) · [R10-3 local comparison](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#fresh-local-checks-at-e93724814767dc8b59bcc6fa85f71cc9c251ef86)

Both runs on `e93724814767dc8b59bcc6fa85f71cc9c251ef86` exited `1`. The matching local output excerpts were:

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
    at file:///workspace/work/r11-3-sql/scripts/test-sql.mjs:151:3
```

A fresh local run of the same workflow command and matching-version toolchain on the GitHub-retrieved staged candidate `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` exited `0`. It verified both operational checks in order at migration 280, continued through migration 281 and passed all 17 regular SQL files. This result covers the staged source. Hosted and local SQL on PR #6's standing source remain failed. [Staged source on GitHub](https://github.com/eaglevisiondigital/Lockliel/commit/ade2ba1bcb876c0d11294e78b94bdf81c4b64b13)

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

## Local build, typecheck, audit and units on `e93724814767dc8b59bcc6fa85f71cc9c251ef86`

An isolated clean checkout used the hosted Node and npm versions, `22.23.5` and `10.9.9`. The full Git fetch included `wave281-closeout` and resolved the pinned fixture objects. The checkout was clean before and after validation. The first installation attempt with the environment's default npm cache exited 254 and printed `ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'`. The successful CI-matched retry used a workspace cache with the unmodified lockfile. The unit suite followed the complete static build, with the repository network guard active. [Workflow commands](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/.github/workflows/lockliel-preview-check.yml#L15-L30)

| Command | Exit | Output |
| --- | ---: | --- |
| `npm ci` | 0 | `added 733 packages in 33s` |
| `npm run validate:netlify` | 0 | `Validated 84 Netlify modules; imported 63 handlers.` |
| `npm run lint:tooling` | 0 | Ran the workflow's configured ESLint file set without diagnostics. |
| `npm audit --omit=dev --audit-level=high` | 0 | `found 0 vulnerabilities` |
| `npm run build` | 0 | `✓ Compiled successfully in 18.5s`, `✓ Generating static pages using 4 workers (38/38) in 1066ms`, `Form detection isolation: 5 exported HTML files updated.` Zero errors. |
| `npm run test:unit` | 1 | `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11` |
| `npm run typecheck` | 0 | `✓ Types generated successfully`. Zero errors. |

### Classification of all unit failures

Parsed all top-level failed TAP cases in the hosted and fresh local logs by file and exact test name. Every one of the 137 local failed cases also failed in the hosted reading. Exactly three hosted failed cases passed locally. Cases and counts reconcile as follows. [Hosted TAP and checkout](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [Published test/CI patch](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3)

| Group | Hosted | Fresh local | Affected files and evidenced cause | Close |
| --- | ---: | ---: | --- | --- |
| 1. Missing fixture temp parent | 128 | 128 | `fixture-provenance-store.test.mjs` 27, `fixture-provision-independent-security.test.mjs` 10, `fixture-provision-operator.test.mjs` 19, `fixture-provision-wave10ir-security.test.mjs` 27, `fixture-provision-workflow.test.mjs` 45. The tests call `mkdtemp` on paths under an absent `/private/tmp` parent. Output: `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-provenance-offline-XXXXXX'`. The approved workflow provides the parent with sticky-bit permissions. | Diagnosed-and-owned by R11-3. Following SQL and gate clearance, apply the approved test/CI patch and verify both full suites. |
| 2. Related fixture and synthetic bootstrap prerequisites | 6 | 6 | `member-hosted-installation-preparation.test.mjs` 1, `member-hosted-wave10im-security.test.mjs` 2, `provider-collector-independent-security.test.mjs` 2, `provider-evidence-collector.test.mjs` 1. They depend on the same absent parent directly or in a test subprocess. The hosted bootstrap reports `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-im-bootstrap-security-tVDZJV'`. The approved patch also seals the running Node binary for the copied synthetic bootstrap and provisions the UTF-8 fixture locale. The locale prerequisite is satisfied in this local environment. | Diagnosed-and-owned by R11-3. Apply the approved test/CI patch and verify the full suites. |
| 3. PTY executable selection | 2 | 2 | `fixture-provision-protected-input.test.mjs` hard-codes macOS Python and Node paths for both PTY cases. Linux receives missing executables and the status comparison prints `null !== 0`. The approved patch selects platform Python and the running Node binary. | Diagnosed-and-owned by R11-3. Apply the approved test/CI patch and verify the full suites. |
| 4. Darwin runtime assertion on Linux | 1 | 1 | `member-hosted-recovery-launcher.test.mjs` runs a positive pinned-Darwin assertion in its Python subprocess. The subprocess exits 1 against the wrapper's expected 0. The approved patch expects the specific runtime-mismatch result on Linux and preserves the positive Darwin check. | Diagnosed-and-owned by R11-3. Apply the approved test/CI patch and verify the full suites. |
| 5. Shallow hosted checkout lacks pinned objects | 3 | 0 | `myfive-release-migration.test.mjs` 2 and the retained-source audit case in `member-hosted-installation-preparation.test.mjs` 1. Hosted checkout logs `--depth=1`, the My Five test logs `fatal: invalid object name 'ecc5e6a'.`, and the installation audit reports `Offline operator installation preparation denied.` Its pinned source resolves with full history. Local full history resolves `ecc5e6a1882a8f461d5f44c4e9952ac540927468` and the installation pin, and all three cases pass. | Local history prerequisite verified fixed by full fetch and passing cases. Hosted cases remain diagnosed-and-owned by R11-3 until the approved full-history CI setting lands and the hosted unit suite passes. |

The three hosted-only TAP cases printed the following outcomes in the full-history local run.

```text
ok 1386 - actual retained source audit verifies40 exact files without live authority
ok 2320 - canonical SQL body is exact validated proposal, old 280 byte-identical
ok 2321 - 280 baseline test remains exact and fresh281 permits sixth
```

All 11 local skips emitted `Explicit installed official toolchain not supplied.` The comparisons below are fresh local minus each comparator, in the five group columns above. Total and skipped counts match every comparator.

| Comparator | Total / pass / fail / skip | Delta in pass / fail | Group failure deltas 1–5 |
| --- | --- | --- | --- |
| Round 10 local | 2851 / 2703 / 137 / 11 | 0 / 0 | 0, 0, 0, 0, 0 |
| Round 10 hosted, run 46339199348 | 2851 / 2700 / 140 / 11 | +3 / −3 | 0, 0, 0, 0, −3 |
| Round 9 hosted, same run | 2851 / 2700 / 140 / 11 | +3 / −3 | 0, 0, 0, 0, −3 |
| Round 8 hosted, same run | 2851 / 2700 / 140 / 11 | +3 / −3 | 0, 0, 0, 0, −3 |
| Round 7 hosted, same run | 2851 / 2700 / 140 / 11 | +3 / −3 | 0, 0, 0, 0, −3 |
| Round 7 local post-build | 2851 / 2703 / 137 / 11 | 0 / 0 | 0, 0, 0, 0, 0 |
| Original `1acc0f34` fix-state proof | 2851 / 2840 / 0 / 11 | −137 / +137 | +128, +6, +2, +1, 0 |
| Staged `ade2ba1b` proof | 2851 / 2840 / 0 / 11 | −137 / +137 | +128, +6, +2, +1, 0 |

Every fresh local failure matched the hosted evidence and the inherited cause groups. The original and staged proof cover their recorded candidate trees. R11-3 owns verified application of the approved repairs followed by a passing hosted Closeout run, local units and build, and individual audit, SQL and typecheck readback. [Round 10 groups](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#guarded-unit-groups) · [Round 9 reading](https://github.com/eaglevisiondigital/Lockliel/blob/e13aa8b1e091c2534d664aad8c86958797be0ca8/docs/wave281-advance/round9-pr6-closeout.md) · [Round 8 reading](https://github.com/eaglevisiondigital/Lockliel/blob/609276f3fe7358389464435fcfdc6f84f96b49b0/docs/wave281-advance/round8-pr6-closeout.md) · [Round 7 reading](https://github.com/eaglevisiondigital/Lockliel/blob/b75bd595aca836d344c323031ac1fab83f49c3b5/docs/wave281-advance/round7-pr6-closeout.md#guarded-units-comparison-and-closing-action) · [Original proof](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md#guarded-javascript-tests) · [Staged proof](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md#guarded-units-build-and-typecheck)

## Certification checklist and closing FAIL register

The issued checklist remains **6 PASS, 7 FAIL and 1 DAVID-DECISION**. Each FAIL remains carried with the same evidenced cause as Round 10 and the current owning handoff. Each required item below covers the unchanged standing source e937248 unless it expressly describes the final repaired head. [Round 10 register and order](https://github.com/eaglevisiondigital/Lockliel/blob/1d20864243dfd553774e9d0edd192842cfee4698/docs/wave281-advance/round10-pr6-closeout.md#checklist-and-fail-register)

| Issued item | State | Closing evidence or action |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | CLOSED WITH EVIDENCE. GitHub exact head and stable patch ID verify the audit repair. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | D1 remains open and is distinct from the separately authorized suppression push. David owns the mechanism decision. R11-4 owns its exact decision wording and package. |
| F1 · SQL replay repair and test/CI fix landed in order | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. Ancestry returns 1 for both applications. The ready preview despite the marker holds both updates before transmission. The engineer verifies permitted preview prevention. R11-3 owns ordered application and GitHub readback. |
| Hosted setup and dependencies | PASS | CLOSED WITH EVIDENCE. Run `46339199348` succeeded at checkout, Node setup, npm install, Netlify validation, tooling lint and PostgreSQL 17 installation. |
| Hosted production dependency audit | PASS | CLOSED WITH EVIDENCE. Current hosted and fresh local audit both output `found 0 vulnerabilities`. |
| F2 · Hosted SQL replay | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. Hosted `46339199348` and local reproduce the exact-280 guard after 281 replay and 17 passing files. R11-3 owns applying the approved repair after gate clearance and verifying both replays. |
| Hosted build | PASS | CLOSED WITH EVIDENCE. Run `46339199348` built `38/38` static pages. |
| F3 · Hosted guarded unit suite | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. The five evidenced causes account for all 140 cases. R11-3 owns the approved test/CI application after SQL and passing hosted units. |
| F4 · Hosted typecheck | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. GitHub skipped typecheck after units failed. R11-3 owns obtaining passing hosted typecheck once hosted units pass. |
| Local build on the landed source | PASS | CLOSED WITH EVIDENCE. Fresh exact-head build exited 0 and generated `38/38` pages. |
| F5 · Local guarded units on the landed source | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. Four fixture and platform prerequisite groups account for all 137 failures. R11-3 owns the test/CI application and passing exact-head local units. |
| Local typecheck on the landed source | PASS | CLOSED WITH EVIDENCE. Fresh exact-head command exited 0 with `✓ Types generated successfully`. |
| F6 · Green hosted closeout and local build and units on the final repaired source | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. The preview gate holds both repairs. Hosted SQL and units fail and hosted typecheck is skipped on the standing head. R11-3 owns the full repaired-head rerun. |
| F7 · Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. The standing head lacks passing output for all required stages. R11-5 owns the certification record after the required passing exact-head evidence. |

The ready-preview finding remains diagnosed-and-owned for action by the engineer once a permitted control is established. The missing verified alternative control and implementation owner are named record gaps. Main's carried unit and audit failures remain owned by David for scope and application words. The inventory gives their individual causes and owners, keeps PR #4's isolated advancement open and carries its shared-state decisions. The current SQL and unit failures are covered by the two approved patches. There is no additional fix package from the exact-head checks. [Working inventory](round11-working-inventory.md) · [R11-4 package](https://github.com/eaglevisiondigital/Lockliel/blob/3cf8ded7c564a90535689fc7a7be27b5b9595d35/docs/wave281-advance/round11-david-package.md)
