# Round 14 PR #6 CI closeout

PR #6 remains open and draft against `main` at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. GitHub advertised that SHA for the PR head and `dev/wave281-integrated-20261125`. Main reads `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. R14-2 carried the separate suppression item on FORM A after the current-input answer check. The suppression push remained unexecuted, and the preview gate held both approved source applications before transmission. Every landed-head check here applies to `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [R14-2 disposition](https://github.com/eaglevisiondigital/Lockliel/blob/ad22fd8655e056afb0807d5169de27816973d263/docs/wave281-advance/round14-l2-suppression.md)

## Round 13 record consumed

GitHub advertised `21e72956681836428ba05f6568730b07730b3067` for `codex/lockliel-round13-l3`. The published closeout and inventory supply the CI, FAIL register and inventory source wording. R14-1 independently established the Round 13 handoff record. DT owns the gap for task-only material outside the accessible repository record. [R13-3 closeout](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md) · [R13-3 inventory](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-working-inventory.md)

| Required input | Round 13 closing position |
| --- | --- |
| FAIL register | In order, F1 through F7 each closed as `CARRIED WITH A NAMED CAUSE AND A NAMED OWNER`. R13-3 owned the ordered applications and exact-head proof in F1–F6. R13-5 owned the fresh certification record in F7. The table below carries the seven issued rows. [Register](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md#certification-checklist-and-fail-register) |
| Certification checklist | R13-3 established 6 PASS, 7 FAIL and 1 DAVID-DECISION, with no movements since Round 12 and agreement between the register and checklist. D1 was `Preview suppression for the two remaining approved pushes`. [Checklist](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md#certification-checklist-and-fail-register) |
| Approved applications | The audit commit was the exact landed head. Both remaining originals and prepared equivalents returned ancestry 1. R13-3 states `R13-3 checked both patch routes and held both updates at the gate before running a source push.` [Applications](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md#ordered-applications-and-no-deploy-gate) |
| No-deploy gate | The ready exact-head Netlify Deploy Preview showed that `[skip netlify]` failed to prevent the automatic PR preview. The engineer verifies a permitted preventive control before source transmission. David owns D1 for a different mechanism. G6 lacked the verified alternative control and its implementation owner. [Gate](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md#ordered-applications-and-no-deploy-gate) |
| Staged and landed readings | The tested stage was `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` and its branch tip `a2f8cefe139098cef2626c96e762e52744c34399` was a documentation-only child. Staged SQL passed readiness and paused reads at 280 before applying 281, then passed all 17 standard files. Landed SQL passed those 17 and failed readiness on the 281-entry ledger. R13-3 carried SQL diagnosed-and-owned. R13-3 identified `46339199348` as the one carried exact-head hosted run, not a separate Round 13 or Round 10 run. Its tested PR merge tree matched the source. Hosted units were 2,851 / 2,700 / 140 / 11 and local units 2,851 / 2,703 / 137 / 11. Hosted and local audits were clean and both builds generated 38/38 pages. Hosted typecheck was skipped and local typecheck passed. [Stages](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md#hosted-checks-on-e93724814767dc8b59bcc6fa85f71cc9c251ef86) |
| Main and inventory | Main carried nine audit findings: moderate `ajv`, `ajv-formats`, `fast-uri`, high `@hookform/resolvers`, `postcss`, `sharp`, `source-map-js`, `zod`, and critical `next`. Main suite 502 / 497 / 5 / 0 and Auth candidate 502 / 498 / 4 / 0 remained distinct. R13-3's 63 issued inventory rows closed at 21 BUILD-NOW, 34 DAVID-GATED and 8 STALE. G7, the historical audit five-versus-nine source discrepancy, remained with R5-L1. [Main and inventory](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-working-inventory.md) |

## Approved applications and preview gate

The Round 3 preparation ref still advertises `a2f8cefe139098cef2626c96e762e52744c34399`. `git merge-base --is-ancestor` against `e93724814767dc8b59bcc6fa85f71cc9c251ef86` and `git patch-id --stable` returned the following. `git diff --quiet b31300b4 58494234 -- scripts/test-sql.mjs README.md` exited 0. The test/CI trees match exactly at `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. `git diff --name-only e937248 ade2ba1 -- supabase/migrations` returned no paths. [Round 3 staged ref](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round3-l3-20261130)

| Order | Approved original and prepared equivalent | Ancestry status | Stable patch ID |
| --- | --- | --- | --- |
| 1. Audit | `e93724814767dc8b59bcc6fa85f71cc9c251ef86` | 0, exact landed head | `7b3af012f82d179438b98bd52fc2d609dbb27fb9` |
| 2. SQL | `b31300b48f30bfc4f6feec487bd81de964faaea7`, prepared `584942341a49e109dd98ecbb6ff720da4d61ee63` | 1 for both | `a417eff65de912a459131286f1354eae4723a486` for both |
| 3. Test/CI | `1acc0f342b02184f388a7c5231a29004d91661a3`, prepared `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` | 1 for both | `d73b5306751f101475c9f5c1de7a52c8ac0847b0` for both |

Round 14 read back `id=6b0cdb04476a591442c77e2f`, `state=ready`, `context=deploy-preview`, `branch=dev/wave281-integrated-20261125`, `commit_ref=e93724814767dc8b59bcc6fa85f71cc9c251ef86`, `review_id=6`. The commit contains `[skip netlify]`. Both updates stopped before a push command was attempted because the established preview gate remains active. The engineer owns verifying a permitted prevention control. David owns the D1 mechanism decision, and G6 still lacks verified control and its implementation owner. R14-3 owns applying approved SQL after gate clearance, reading back the landed patch, then applying and reading back approved test/CI. [Netlify deploy readback](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f) · [Round 13 gate](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md#ordered-applications-and-no-deploy-gate)

## Hosted CI on e93724814767dc8b59bcc6fa85f71cc9c251ef86

GitHub's exact source-SHA pull-request workflow query returned one completed run, `46339199348` (failure). The previous source `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` returned failed run `45723545735`. On the current run, checkout logged `15aa05746e0c954053f9b6ad554e655707522e73` for `refs/pull/6/merge`. Git read back parents `c7883956` and `e9372481` and tree `cfe6286762faebc0c51a29f9d299e21150d10397`, identical to the source tree. Build job `141586564992` passed Git checkout, Node setup, npm ci, Netlify validation, tooling lint, audit and build. Units failed and typecheck status was `skipped`. SQL job `141586565361` passed PostgreSQL 17 installation and failed replay. No hosted rerun was requested. A source synchronization after approved repairs and verified preview prevention would trigger the configured workflow. [Run 46339199348](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
Validated 84 Netlify modules; imported 63 handlers.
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

## SQL replay

The fresh local replay on `e93724814767dc8b59bcc6fa85f71cc9c251ef86` used Node 22.23.5, npm 10.9.9 and PostgreSQL 17.12. `npm run test:sql` exited 1, matching Round 13 and hosted run `46339199348`. The hosted SQL job and the fresh local replay both printed the following. [GitHub SQL log](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
```

The runner replays all 281 migrations before building its synthetic ledger at `scripts/test-sql.mjs:147`, then uses that ledger at lines 151–157 to run `tests/fixtures/course-280-readiness/checks.sql`. The fixture includes `maintenance-readiness-update.sql`, whose exact-280 guard at lines 15–18 rejects the 281-entry ledger. The 17 ordinary files precede this separate readiness fixture. Approved `b31300b4` places the same rolled-back readiness and paused-read fixtures at the exact 280 boundary, then replays 281 and runs the ordinary SQL files. Migration bytes and guard are preserved. Fresh local `npm run test:sql` on prepared `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` on the same runner exited 0 and printed the lines below. The landed SQL failure remains **diagnosed-and-owned** by R14-3, who owns verified application after gate clearance and exact-landed-head green replays. [Landed runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Readiness guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15) · [Approved repair](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7)

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

## Local build, unit, production audit and typecheck

Fresh local checks used the exact source `e93724814767dc8b59bcc6fa85f71cc9c251ef86`, Node 22.23.5 and npm 10.9.9. The clone had full source history and the historical Git objects pinned by the tests. GitHub supplied `ecc5e6a1882a8f461d5f44c4e9952ac540927468` separately, and `d51b90db66d5fc650e7b5139a8a5787ba6a994ac` was already available. The build preceded guarded units. Initial Node 24 local audit, build and SQL checks agreed with the Node 22 closeout. The Node 22 readings below match the workflow runtime major and the Round 13 local runtime. No tracked application changes resulted. [Historical fixture object](https://github.com/eaglevisiondigital/Lockliel/commit/ecc5e6a1882a8f461d5f44c4e9952ac540927468)

| Command | Exit | Fresh local output |
| --- | --- | --- |
| `npm ci` | 0 | `added 733 packages in 33s` |
| `npm run validate:netlify` | 0 | `Validated 84 Netlify modules; imported 63 handlers.` |
| `npm run lint:tooling` | 0 | ESLint exited without diagnostics. |
| `npm audit --omit=dev --audit-level=high` | 0 | `found 0 vulnerabilities`. Matches exact-head hosted audit. |
| `npm run build` | 0 | `✓ Compiled successfully in 6.3s`, `✓ Generating static pages using 4 workers (38/38) in 1229ms`, `Form detection isolation: 5 exported HTML files updated.` Zero errors. |
| `npm run test:unit` | 1 | `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11`. |
| `npm run typecheck` | 0 | `✓ Types generated successfully`. Zero errors. Agrees with Round 13 local. |

## Failed units by cause

Parsing fresh local TAP and hosted job `141586564992` by test file and exact test name matched all 137 local failures with hosted failures. Three failures appear only hosted. These groups cover all 140 hosted and 137 fresh local failures. All are **diagnosed-and-owned** by R14-3. After verified preview prevention and SQL landing, the approved `1acc0f34` application and fresh exact-head unit runs are the clearing action. [Hosted build and unit log](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [Approved test/CI change](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3)

| Group | Hosted | Fresh local | Files, output and evidenced root |
| --- | ---: | ---: | --- |
| G1. Missing fixture temp parent | 128 | 128 | `fixture-provenance-store.test.mjs` 27, `fixture-provision-independent-security.test.mjs` 10, `fixture-provision-operator.test.mjs` 19, `fixture-provision-wave10ir-security.test.mjs` 27 and `fixture-provision-workflow.test.mjs` 45. The fixtures use `mkdtemp` beneath `/private/tmp`, which is absent on these Linux runners. Both logs printed `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-provenance-offline-XXXXXX'`. Approved CI creates the parent with sticky-bit permissions. |
| G2. Related fixture and synthetic bootstrap prerequisites | 6 | 6 | `member-hosted-installation-preparation.test.mjs` 1, `member-hosted-wave10im-security.test.mjs` 2, `provider-collector-independent-security.test.mjs` 2, `provider-evidence-collector.test.mjs` 1. The same missing parent breaks either fixture setup or its subprocess. Local logged `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-im-bootstrap-security-tCBWT5'`. Approved CI provides the parent and UTF-8 locale, and the fixture extracts the running Node binary for the subprocess. |
| G3. PTY executable selection | 2 | 2 | `fixture-provision-protected-input.test.mjs` 2. Both printed `null !== 0`. The PTY fixture pins macOS Python and Homebrew Node paths unavailable on Linux. The approved code selects the platform Python and `process.execPath`. |
| G4. Darwin assertion on Linux | 1 | 1 | `member-hosted-recovery-launcher.test.mjs` 1. Both printed `1 !== 0`. The Python fixture requires success for a pinned Darwin launch on a Linux runtime that refuses the binding. The approved fixture expects rejection on Linux and keeps the positive Darwin assertion. |
| G5. Missing historical Git objects | 3 | 0 | `myfive-release-migration.test.mjs` 2 and `member-hosted-installation-preparation.test.mjs` 1. Hosted checkout logged `--depth=1`, `fatal: invalid object name 'ecc5e6a'.` and `Offline operator installation preparation denied.`. The local clone has the pinned objects, and all three tests below passed. Approved checkout requests full history. |

```text
ok 1386 - actual retained source audit verifies40 exact files without live authority
ok 2320 - canonical SQL body is exact validated proposal, old 280 byte-identical
ok 2321 - 280 baseline test remains exact and fresh281 permits sixth
```

Fresh local and each comparison below have 2,851 total and 11 skipped. Pass/fail and group deltas subtract the reference from the fresh local reading. The round attribution is from the carried Round 13 comparison and the exact-head GitHub query. The three-case delta appears only with the hosted history group. [Round 13 failure comparison](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md#every-failed-unit-on-e93724814767dc8b59bcc6fa85f71cc9c251ef86)

| Reference | Pass / fail | Pass / fail delta | Failure deltas G1–G5 |
| --- | --- | --- | --- |
| R13 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R13 hosted, 46339199348 | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R12 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R12 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R11 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R11 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R10 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R10 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R9 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R8 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R7 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R7 local post-build | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| Original `1acc0f34` fix-state proof | 2840 / 0 | −137 / +137 | +128, +6, +2, +1, 0 |
| Staged `ade2ba1b` proof | 2840 / 0 | −137 / +137 | +128, +6, +2, +1, 0 |

## Certification checklist and FAIL register

The unchanged landed source and current evidence reconcile to Round 13's 6 PASS, 7 FAIL and 1 DAVID-DECISION. Each FAIL below remains **CARRIED WITH A NAMED CAUSE AND A NAMED OWNER**, with diagnostic form **diagnosed-and-owned**. Local passing stages apply to the unchanged landed head. R14-5 owns the formal record after all required exact-head checks pass. [Round 13 register](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md#certification-checklist-and-fail-register)

| Issued item | State | Cause, evidence, owner and closing action |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | Verified source `e9372481` and matching stable audit patch ID above. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | D1 stays open. David owns the alternative mechanism decision and R14-4 carries the issued word. |
| F1 · SQL replay repair and test/CI fix landed in order | FAIL | Both patches are outside the exact source ancestry. The exact-head ready preview despite the marker holds transmission. Engineer verifies permitted prevention. R14-3 then applies SQL, verifies readback, applies test/CI and verifies readback. |
| Hosted setup and dependencies | PASS | Exact-head run `46339199348` passed checkout, runtime, dependencies, Netlify validation and tooling lint. SQL job passed PostgreSQL 17 setup. |
| Hosted production dependency audit | PASS | `46339199348` audit stage reported `found 0 vulnerabilities`. |
| F2 · Hosted SQL replay | FAIL | Exact-280 readiness encountered the synthetic 281-entry ledger after all 17 ordinary SQL files passed. R14-3 owns the approved SQL application after gate clearance and green local and hosted replays. |
| Hosted build | PASS | `46339199348` generated `38/38` pages. |
| F3 · Hosted guarded unit suite | FAIL | Five diagnosed groups account for all 140 hosted failures. R14-3 owns applying approved test/CI after SQL and checking green hosted units. |
| F4 · Hosted typecheck | FAIL | GitHub returned `skipped` after the failed hosted units. R14-3 owns an exact-head hosted typecheck readback after the approved updates. |
| Local build on the landed source | PASS | Exact-head local build evidence above. |
| F5 · Local guarded units on the landed source | FAIL | Four diagnosed groups account for all 137 fresh local failures. R14-3 owns applying approved test/CI after SQL and checking green local units. |
| Local typecheck on the landed source | PASS | Exact-head local typecheck evidence above. |
| F6 · Green hosted closeout and local build and units on the final repaired source | FAIL | The preview gate held the ordered source updates. R14-3 owns all hosted stages and local build and units on the repaired head. GitHub's pull-request source synchronization triggers the workflow. |
| F7 · Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | The current source has failed unit and SQL checks and a skipped hosted typecheck. R14-5 owns the verdict and formal certification record when repaired-head proof is green. |

G6 remains a **named record gap** for the verified alternative preview control and its technical implementation owner. Sources checked were the R13-3 gate record, the carried D1 package and the current deploy readback. David owns D1 and the engineer owns verification of authorized prevention. R5-L1 retains historical audit G7. DT retains task-only sources. R14-4 carries decisions and R14-5 carries the verdict. [Working inventory](round14-working-inventory.md)
