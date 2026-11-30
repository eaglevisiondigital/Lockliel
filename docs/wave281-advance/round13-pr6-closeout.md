# Round 13 PR #6 CI closeout

PR #6 is open draft against `main`. Every landed-head result below applies to `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. R13-2's answer check left the authorized suppression push unexecuted. The no-deploy gate held the two approved source updates before transmission. GitHub main reads `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6)

## Round 12 evidence consumed

GitHub returned `03e00b3109a8fd45a66b74759ec557969fcdf6d5` for `codex/lockliel-round12-l3`. The published closeout and inventory are the primary record. They supply the exact checklist, register, owner actions, and Round 12 outcomes. [Round 12 closeout](https://github.com/eaglevisiondigital/Lockliel/blob/03e00b3109a8fd45a66b74759ec557969fcdf6d5/docs/wave281-advance/round12-pr6-closeout.md) · [Round 12 inventory](https://github.com/eaglevisiondigital/Lockliel/blob/03e00b3109a8fd45a66b74759ec557969fcdf6d5/docs/wave281-advance/round12-working-inventory.md)

| Input | Round 12 closing position |
| --- | --- |
| a. Seven FAIL items | F1 held ordered applications, F2 late exact-280 fixture, F3 five hosted unit groups, F4 typecheck skipped after units, F5 four local unit groups, F6 no repaired-source closeout, F7 fresh certification absent. R12-3 carried F1–F6 and R12-5 carried F7. Each was CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The checklist below carries the issued wording. |
| b. Checklist | 6 PASS, 7 FAIL and 1 DAVID-DECISION, reconciled to the Round 4 frame and Round 11. D1 is “Preview suppression for the two remaining approved pushes”. The FAIL register and checklist agree. [Published register](https://github.com/eaglevisiondigital/Lockliel/blob/03e00b3109a8fd45a66b74759ec557969fcdf6d5/docs/wave281-advance/round12-pr6-closeout.md#certification-checklist-and-fail-register) |
| c. Applications | The audit “landed.” The repair originals and prepared equivalents each returned ancestry 1. Round 12 reports “R12-3 verified both ordered patch routes and held them at the source-update decision before transmission.” The verify-and-apply route is recorded below. |
| d. Gate | The GitHub-connected Netlify Deploy Preview reached ready on the exact PR source despite the commit marker. Before either push, the engineer verifies a permitted prevention control. David owns the D1 choice for an alternative mechanism. G6 identifies the missing verified control and its technical implementation owner. [R12 D1](https://github.com/eaglevisiondigital/Lockliel/blob/5fc7050a03e251facb78b1d90ea95271666ffc5e/docs/wave281-advance/round12-david-package.md) |
| e. Staged and landed positions | Round 12 tested staged commit `ade2ba1b` and read the one carried hosted run `46339199348` for the landed position. The staged SQL replay and readiness passed. Hosted and local landed SQL failed at readiness after all 17 standard files passed. Hosted units were 2851/2700/140/11 and fresh local units 2851/2703/137/11. Audit and build passed, each build produced 38/38, and typecheck passed locally and was skipped hosted. Prior-run attribution and the exact staged and landed trees are below. |
| f. Main settlement and inventory | On main `c7883956`, the inherited production audit exited 1 with three moderate findings (`ajv`, `ajv-formats`, `fast-uri`), five high (`@hookform/resolvers`, `postcss`, `sharp`, `source-map-js`, `zod`) and one critical (`next`). David owns main-targeted upgrade scope. The inherited historical five-versus-nine discrepancy remains a named gap in the R11 and R12 audit records. Main's suite carries 502/497/5/0, and the prepared Auth correction carries 502/498/4/0. The only current exact-head failing PR #6 units are treated separately below. [Working inventory](round13-working-inventory.md) |

DT owns historical task-only transcript recovery. The Round 12 committed records supply the CI and inventory inputs here. R13-1 carries the Round 12 task-record gap. GitHub advertises the Round 3 preparation branch at `a2f8cefe139098cef2626c96e762e52744c34399`, a documentation-only child of the tested staged commit `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`. The tested commit and current branch tip are distinct. [Stage ref](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round3-l3-20261130) · [Earlier stage proof](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md)

## Ordered applications and no-deploy gate

GitHub re-advertised the source ref and PR pull ref at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. Against that head, `git merge-base --is-ancestor` returned the statuses below. `git show --pretty=format: <commit> | git patch-id --stable` compared the approved originals and prepared applications.

| Order | Ancestry on the landed head | Content evidence |
| --- | --- | --- |
| 1. Audit `e93724814767dc8b59bcc6fa85f71cc9c251ef86` | 0, exact landed head | `7b3af012f82d179438b98bd52fc2d609dbb27fb9` |
| 2. SQL `b31300b48f30bfc4f6feec487bd81de964faaea7` and prepared `584942341a49e109dd98ecbb6ff720da4d61ee63` | 1 for both, unlanded | Both `a417eff65de912a459131286f1354eae4723a486`. SQL runner and README blobs match. Prepared parent is the landed audit. |
| 3. Test/CI `1acc0f342b02184f388a7c5231a29004d91661a3` and prepared `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` | 1 for both, unlanded | Both `d73b5306751f101475c9f5c1de7a52c8ac0847b0`. Both trees `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. Prepared parent is the prepared SQL commit. |

The staged test tree adds exactly the two prepared patches in approved order. `git diff --name-only e9372481 ade2ba1b -- supabase/migrations` returned no paths. The audit repair matches the historically failing baseline's dependency scope and is current on the source. [Approved SQL](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7) · [Approved test/CI](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3)

Fresh read-only Netlify evidence returned `id=6b0cdb04476a591442c77e2f`, `state=ready`, `context=deploy-preview`, `branch=dev/wave281-integrated-20261125`, `commit_ref=e93724814767dc8b59bcc6fa85f71cc9c251ef86`, `review_id=6`. The source commit contains `[skip netlify]`. The ready preview demonstrates that the marker did not prevent this automatic PR preview. R13-3 checked both patch routes and held both updates at the gate before running a source push. The engineer owns verifying permitted preview prevention, then applying SQL and reading it back before applying test/CI and reading it back. David owns the alternative-mechanism decision D1. G6 still lacks the verified alternative prevention control and its technical implementation owner. Sources checked are the R12 ordered-application close, the R12 decision entry and the current preview readback. [Netlify readback](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f) · [R12 gate](https://github.com/eaglevisiondigital/Lockliel/blob/03e00b3109a8fd45a66b74759ec557969fcdf6d5/docs/wave281-advance/round12-pr6-closeout.md#ordered-applications-and-source-update-gate)

## Hosted checks on e93724814767dc8b59bcc6fa85f71cc9c251ef86

GitHub's source-SHA workflow query returned one pull-request run, `46339199348`, completed in failure. It is the run carried in the Round 8, 10, 11 and 12 audit evidence. Earlier run `45723545735` was on source `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` before the audit repair. The job logs check out `15aa05746e0c954053f9b6ad554e655707522e73`. Git readback gave merge parents `c7883956` and `e9372481`, and source and merge tree `cfe6286762faebc0c51a29f9d299e21150d10397`. Job `141586564992` passed checkout, Node setup, npm install, Netlify validation, tooling lint, audit and build. Units failed. GitHub read back hosted typecheck as `skipped`. Job `141586565361` passed PostgreSQL 17 installation and failed SQL replay. [Run 46339199348](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job and raw log](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job and raw log](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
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

## SQL replay on e93724814767dc8b59bcc6fa85f71cc9c251ef86

The hosted raw job log and fresh `npm run test:sql` each exited 1 with these lines. Local used Node 22.23.5, npm 10.9.9 and PostgreSQL 17.12. The runner starts a disposable PostgreSQL instance with `listen_addresses = ''` and verifies private socket and directory identity before migrations or fixture execution.

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
```

The runner has already applied migration 281 when `scripts/test-sql.mjs:147` builds the synthetic ledger from the full list and line 151 runs `tests/fixtures/course-280-readiness/checks.sql`. The fixture inserts the maintained `maintenance-readiness-update.sql`, whose guard requires the exact 280-entry ledger and historical paused state. The 281st entry enters that check before the subsequent paused-read fixture. The approved b31300b4 runs both rolled-back fixture sets at the 280 boundary, then continues through 281 and all ordinary files. The checked migration directory and guard are preserved. This reproduces the Round 12 closing failure and the same root described by Round 11. [Landed runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Exact guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15)

Fresh isolated `npm run test:sql` on staged `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` exited 0 with the readiness and paused-read pass lines, replay of all 281 migrations and passes in all 17 ordinary files. The approved SQL repair is **diagnosed-and-owned** on the landed source. R13-3 owns the authorized application after gate clearance, and the exact-head local and hosted replay. [Staged tree](https://github.com/eaglevisiondigital/Lockliel/tree/ade2ba1bcb876c0d11294e78b94bdf81c4b64b13)

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

## Local checks on e93724814767dc8b59bcc6fa85f71cc9c251ef86

The exact source checkout used Node 22.23.5, npm 10.9.9, and full Git history. The build preceded the guarded unit command. The checks did not change tracked application files.

| Command | Exit | Output |
| --- | ---: | --- |
| `npm ci` | 0 | `added 733 packages, and audited 734 packages in 2m`. The install's informational all-dependency audit printed 28 vulnerabilities, 1 low, 14 moderate, 12 high and 1 critical. |
| `npm run validate:netlify` | 0 | `Validated 84 Netlify modules; imported 63 handlers.` |
| `npm run lint:tooling` | 0 | ESLint completed without diagnostics. |
| `npm audit --omit=dev --audit-level=high` | 0 | `found 0 vulnerabilities`. This is the workflow's production dependency audit. |
| `npm run build` | 0 | `✓ Compiled successfully in 22.6s`, `✓ Generating static pages using 4 workers (38/38) in 1244ms`, `Form detection isolation: 5 exported HTML files updated.` Zero errors. |
| `npm run test:unit` | 1 | `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11`. |
| `npm run typecheck` | 0 | `✓ Types generated successfully`. Zero errors. |

The environment's first npm attempts without its HTTP proxy returned `EAI_AGAIN` for `registry.npmjs.org`. With the configured proxy and TLS trust, the CI production audit and install above completed. The audit and install diagnostic is **diagnosed-and-fixed** for this environment.

## Every failed unit on e93724814767dc8b59bcc6fa85f71cc9c251ef86

The fresh local and hosted TAP lists were parsed by failure name and file. All 137 local names and files match hosted failures. Hosted adds exactly three cases that pass locally. All quantities below count failed tests. Every group is **diagnosed-and-owned** by R13-3, with the exact next step of applying the approved 1acc0f34 patch in sequence after prevention and the SQL readback, then verifying full guarded suites on the resulting head. [Raw hosted results](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [Approved test/CI changes](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3)

| Group | Hosted | Local | Files, reproduced output and root |
| --- | ---: | ---: | --- |
| 1. Missing fixture temp parent | 128 | 128 | `fixture-provenance-store.test.mjs` 27, `fixture-provision-independent-security.test.mjs` 10, `fixture-provision-operator.test.mjs` 19, `fixture-provision-wave10ir-security.test.mjs` 27 and `fixture-provision-workflow.test.mjs` 45. The fixtures call mkdtemp beneath `/private/tmp`, which is absent on these Linux runners. Both logs include `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-provenance-offline-XXXXXX'`. Approved CI provisions the parent with sticky-bit permissions. |
| 2. Related fixture and synthetic bootstrap prerequisites | 6 | 6 | `member-hosted-installation-preparation.test.mjs` 1, `member-hosted-wave10im-security.test.mjs` 2, `provider-collector-independent-security.test.mjs` 2 and `provider-evidence-collector.test.mjs` 1. The missing parent fails directly or inside the synthetic subprocess. Hosted includes `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-im-bootstrap-security-tVDZJV'`. Approved CI provides the temp parent and UTF-8 locale, and the approved fixture uses the running Node binary in the copied bootstrap. |
| 3. PTY executable selection | 2 | 2 | `fixture-provision-protected-input.test.mjs` 2, with `null !== 0`. Its subprocess pins macOS Python and Homebrew Node executable paths that Linux cannot resolve. The approved test selects platform Python and the running Node binary. |
| 4. Darwin runtime assertion on Linux | 1 | 1 | `member-hosted-recovery-launcher.test.mjs` 1, with `1 !== 0`. The pinned Darwin launch is expected to exit successfully by the Python fixture, but the Linux runtime rejects that binding. The approved test expects rejection on Linux and preserves the positive Darwin assertion. |
| 5. Hosted shallow checkout | 3 | 0 | `myfive-release-migration.test.mjs` 2 and `member-hosted-installation-preparation.test.mjs` 1. Hosted Git fetched with `--depth=1`. It reports `fatal: invalid object name 'ecc5e6a'.` and the retained-source fixture reports `Offline operator installation preparation denied.`. The required commit objects exist locally and the three cases below pass. The approved checkout uses full history. |

```text
ok 1386 - actual retained source audit verifies40 exact files without live authority
ok 2320 - canonical SQL body is exact validated proposal, old 280 byte-identical
ok 2321 - 280 baseline test remains exact and fresh281 permits sixth
```

Each comparison has 2,851 total and 11 skipped. Deltas are the Round 13 full-history local counts minus the reference. Columns G1–G5 show failure deltas by group. The historical sources quoted by Round 12 map to the same hosted run where indicated.

| Reference | Pass / fail | Pass / fail delta | G1, G2, G3, G4, G5 |
| --- | --- | --- | --- |
| R12 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R12 hosted, 46339199348 | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R11 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R11 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R10 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R10 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R9 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R8 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R7 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R7 local post-build | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| Original 1acc0f34 fix-state proof | 2840 / 0 | −137 / +137 | +128, +6, +2, +1, 0 |
| Staged ade2ba1b proof | 2840 / 0 | −137 / +137 | +128, +6, +2, +1, 0 |


## Certification checklist and FAIL register

The inherited Round 4 frame still reconciles to **6 PASS, 7 FAIL, 1 DAVID-DECISION**. The register and checklist have no movements since Round 12. Every FAIL below remains **CARRIED WITH A NAMED CAUSE AND A NAMED OWNER**, with diagnostic form **diagnosed-and-owned** on `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The two approved repairs cover the reproduced groups. There is no beyond-scope fix package from these checks. [Round 12 register](https://github.com/eaglevisiondigital/Lockliel/blob/03e00b3109a8fd45a66b74759ec557969fcdf6d5/docs/wave281-advance/round12-pr6-closeout.md#certification-checklist-and-fail-register)

| Issued item | State | Evidence, owner and closing action |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | `e9372481` is the exact current GitHub source and its stable audit patch ID matches. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | D1 remains open. David owns the alternative mechanism decision. R13-4 carries the issued word. |
| F1 · SQL replay repair and test/CI fix landed in order | FAIL | Both originals and prepared equivalents are outside the source ancestry. Ready exact-head preview despite marker holds source transmission. The engineer verifies permitted prevention. R13-3 then applies SQL, verifies readback, applies test/CI and verifies readback. |
| Hosted setup and dependencies | PASS | Both jobs of `46339199348` passed checkout and setup. Build job passed npm ci, tooling lint and Netlify validation. SQL job installed PostgreSQL 17. |
| Hosted production dependency audit | PASS | `46339199348` reported `found 0 vulnerabilities`. Fresh local production audit agrees. |
| F2 · Hosted SQL replay | FAIL | The exact-280 fixture sees 281 ledger entries after all 17 ordinary SQL files pass. R13-3 owns applying approved SQL after gate clearance and verifying green hosted and local replay. |
| Hosted build | PASS | `46339199348` generated 38/38 pages. |
| F3 · Hosted guarded unit suite | FAIL | Five evidenced groups account for all 140 failures. R13-3 owns applying approved test/CI following SQL and verifying green hosted units. |
| F4 · Hosted typecheck | FAIL | GitHub returned `skipped` following the failed units. R13-3 owns the hosted typecheck readback after the approved changes. |
| Local build on the landed source | PASS | Fresh local build generated 38/38 pages on the exact landed head. |
| F5 · Local guarded units on the landed source | FAIL | Four evidenced groups account for all 137 local failures. R13-3 owns the approved test/CI application after SQL and the full local guarded rerun. |
| Local typecheck on the landed source | PASS | Fresh local typecheck exited 0 with zero errors. |
| F6 · Green hosted closeout and local build and units on the final repaired source | FAIL | The preview gate holds the ordered updates. R13-3 owns all hosted stages and local build and units on the repaired head after clearance. GitHub's pull-request source synchronization triggers the existing hosted workflow. |
| F7 · Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | The current PR head lacks passing unit and SQL evidence and has a skipped hosted typecheck. R13-5 owns the current verdict and formal certification record when the required exact repaired-head proof exists. |

G6 remains a **named record gap** for the verified alternative preview control and its technical implementation owner. The Round 12 closeout, D1 and fresh Netlify readback identify the gate and decision scope. David owns D1. The engineer owns verification of permitted prevention. R5-L1 owns G7, the inherited historical main audit count discrepancy. DT owns contemporary task-only wording. R13-1 records primary task-record access limits. R13-4 owns every David decision in its package. [Working inventory](round13-working-inventory.md)
