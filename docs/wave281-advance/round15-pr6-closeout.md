# Round 15 PR #6 CI closeout

PR #6 remained open and draft against `main`. GitHub advertised `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for both `refs/pull/6/head` and `refs/heads/dev/wave281-integrated-20261125`. Main read `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. R15-1 established FORM A, ASK STANDING. R15-2 closed FORM C as still unanswered, so the separate suppression push did not run. The preview gate held both approved source applications before transmission. All Round 15 landed-head checks apply to `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [Source ref](https://github.com/eaglevisiondigital/Lockliel/tree/dev/wave281-integrated-20261125) · [Main](https://github.com/eaglevisiondigital/Lockliel/tree/c7883956d7d8fcf474f42d56c9fdce40e24749ae)

## Round 14 record consumed

The Round 14 CI and inventory documents at the GitHub-read branch head `1ee7cd2b65698626fe2262b2672e693399fdc086` supply the issued FAIL register and checklist wording, all seven closing forms, stage evidence, application ordering, provider evidence and 63 working inventory rows. Round 14's task-only reply stream for `client-new-thread:091659a5-7284-48a3-aa93-31bb9bf67b71` remains a named record gap owned by DT. The published Round 14 documents, R15-1 and the published Round 13 and earlier evidence cited below supplied the technical record. [R14-3 closeout](https://github.com/eaglevisiondigital/Lockliel/blob/1ee7cd2b65698626fe2262b2672e693399fdc086/docs/wave281-advance/round14-pr6-closeout.md) · [R14-3 inventory](https://github.com/eaglevisiondigital/Lockliel/blob/1ee7cd2b65698626fe2262b2672e693399fdc086/docs/wave281-advance/round14-working-inventory.md)

| Required input | Round 14 published closing state |
| --- | --- |
| FAIL register and certification checklist | Six PASS, seven FAIL and one DAVID-DECISION, unchanged from Round 13 and the carried Round 4 frame. All seven F rows were CARRIED WITH A NAMED CAUSE AND A NAMED OWNER, with R14-3 owning ordered application and passing checks (F1–F6) and R14-5 owning certification (F7). D1 was `Preview suppression for the two remaining approved pushes`. See the complete checklist below. |
| Applications | Audit commit was the exact landed head. Round 14 compared the other originals and prepared equivalents (ancestry status 1 for each) and reported `Both updates stopped before a push command was attempted because the established preview gate remains active.` |
| No-deploy gate | Netlify returned a ready preview for the exact skip-marked PR #6 head. David owned D1 for a permitted alternative mechanism and the engineer owned prevention verification. G6 lacked a verified control and its technical implementation owner. |
| Hosted and local | Round 14 explicitly carried run `46339199348`, reporting 2,851 / 2,700 / 140 / 11; local reproduced 2,851 / 2,703 / 137 / 11. Both production audits and both builds passed (38/38 pages). Hosted typecheck was skipped and local typecheck passed. The four common failure groups and the hosted-only history group are reproduced below. |
| Staged and SQL | Staged `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` was the ordered SQL and test/CI equivalent chain on the landed head. The prepared ref's `a2f8cefe139098cef2626c96e762e52744c34399` tip added documentation. Round 14 fresh staged SQL passed the exact-280 readiness and paused-read fixtures plus all 17 files. On the landed head, hosted and fresh local passed all 17 files then failed readiness at the synthetic 281 ledger. R14-3 carried that root cause diagnosed-and-owned, including the approved ordering correction. |
| Main and inventory | The published unchanged main settlement and complete 63-row ledger carry forward in the [working inventory](round15-working-inventory.md). The historical audit variance remains G7. |

The published R13-3 record traced the same 6 PASS / 7 FAIL / 1 DAVID-DECISION close to Round 12. There is no item movement between those frames and Round 14 or between Round 14 and Round 15. The current register and checklist agree for each F item. Historical attributions and the Round 2 fix-state proof are preserved below. [R13-3 closeout](https://github.com/eaglevisiondigital/Lockliel/blob/21e72956681836428ba05f6568730b07730b3067/docs/wave281-advance/round13-pr6-closeout.md) · [R12-3 source](https://github.com/eaglevisiondigital/Lockliel/tree/03e00b3109a8fd45a66b74759ec557969fcdf6d5) · [R4 register source](https://github.com/eaglevisiondigital/Lockliel/tree/247bb686772c7f0b661d03d5178247b2f2fdb80d) · [R2-L3 proof](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md)

## Approved applications and preview gate

Fresh `git merge-base --is-ancestor` and `git patch-id --stable` readback against `e93724814767dc8b59bcc6fa85f71cc9c251ef86` verifies the following. The original and prepared test/CI trees both read `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. The migration diff `git diff --name-only e937248 ade2ba1 -- supabase/migrations` printed zero paths. GitHub advertised `a2f8cefe139098cef2626c96e762e52744c34399` for the Round 3 preparation ref. [Round 3 prepared ref](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round3-l3-20261130)

| Order | Approved original and prepared equivalent | Ancestry status | Stable patch ID |
| --- | --- | --- | --- |
| 1. Audit | `e93724814767dc8b59bcc6fa85f71cc9c251ef86` | 0, exact landed head | `7b3af012f82d179438b98bd52fc2d609dbb27fb9` |
| 2. SQL | `b31300b48f30bfc4f6feec487bd81de964faaea7`, prepared `584942341a49e109dd98ecbb6ff720da4d61ee63` | 1 for both | `a417eff65de912a459131286f1354eae4723a486` for both |
| 3. Test and CI | `1acc0f342b02184f388a7c5231a29004d91661a3`, prepared `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` | 1 for both | `d73b5306751f101475c9f5c1de7a52c8ac0847b0` for both |

The current Netlify provider readback was `id=6b0cdb04476a591442c77e2f`, `state=ready`, `context=deploy-preview`, `branch=dev/wave281-integrated-20261125`, `commit_ref=e93724814767dc8b59bcc6fa85f71cc9c251ef86`, `review_id=6`. Git showed the source message contains `[skip netlify]`. GitHub combined status returned `netlify/lockliel/deploy-preview: success`. The skip-marked PR source update created a preview, so the established gate still holds transmission of both the SQL and test/CI updates. The exact remainder is for David to decide D1, then for the engineer to verify the permitted preventive control on this PR source, and for R15-3 to transmit and read back the approved SQL and test/CI applications in that order. G6 remains a named record gap for the verified alternative control and its technical implementation owner. Sources checked were the R14-3 and R13-3 gate records, the D1 package and fresh Netlify/GitHub status readback. No source push command was issued. [Netlify deploy](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f) · [R14-4 D1](https://github.com/eaglevisiondigital/Lockliel/blob/23d17955d93e3ee3196148f2cfd8318300e3b791/docs/wave281-advance/round14-david-package.md)

## Hosted CI readback

GitHub listed exactly one PR-triggered run on source `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. [Actions run 46339199348](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348), Lockliel Preview Check #907, started at `2026-11-30T02:10:14Z` (November 29 at 20:10:14 CST) and completed in failure. It is the same carried run cited in Round 14. The jobs checked out the PR merge commit `15aa05746e0c954053f9b6ad554e655707522e73`. The log reads `HEAD is now at 15aa057 Merge e93724814767dc8b59bcc6fa85f71cc9c251ef86 into c7883956d7d8fcf474f42d56c9fdce40e24749ae`. Git verified the source and merge trees are both `cfe6286762faebc0c51a29f9d299e21150d10397`. No rerun or new workflow was requested.

| Stage | GitHub conclusion | Quoted output |
| --- | --- | --- |
| Build job setup, dependency installation, Netlify validation, tooling lint | success | `Validated 84 Netlify modules; imported 63 handlers.` |
| Production dependency audit | success | `npm audit --omit=dev --audit-level=high` and `found 0 vulnerabilities` |
| Build | success | `✓ Compiled successfully in 13.5s`, `✓ Generating static pages using 3 workers (38/38) in 950ms`, `Form detection isolation: 5 exported HTML files updated.` |
| Guarded units | failure | `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`, `##[error]Process completed with exit code 1.` |
| Typecheck | skipped | Job step `Run npm run typecheck`, conclusion `skipped`, followed the failing unit step. |
| PostgreSQL 17 setup | success | Job step `Install PostgreSQL 17 from the official PostgreSQL repository`, conclusion `success`. |
| SQL replay | failure | `Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).`, `Passed 17 SQL test files.`, `Error: psql failed: ERROR:  Expected280 closed maintenance required`, `CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE`, `##[error]Process completed with exit code 1.` |

GitHub returned those conclusions and logs for [build job 141586564992](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) and [SQL job 141586565361](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361). Package installation's all-dependency count was `28 vulnerabilities (1 low, 14 moderate, 12 high, 1 critical)` and the separately defined production audit passed.

### Every hosted unit failure by cause

All 140 top-level `not ok` rows were extracted by TAP file and test name from the build job. The cause groups agree with the Round 14 classification.

| Group | Count | Files and evidenced mechanism |
| --- | ---: | --- |
| G1, missing Linux fixture temp parent | 128 | `fixture-provenance-store.test.mjs` 27, `fixture-provision-independent-security.test.mjs` 10, `fixture-provision-operator.test.mjs` 19, `fixture-provision-wave10ir-security.test.mjs` 27, `fixture-provision-workflow.test.mjs` 45. All show direct `mkdtemp` ENOENT for fixture roots beneath `/private/tmp`. Representative output `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-provenance-offline-XXXXXX'`. |
| G2, setup or subprocess affected by the same missing parent | 6 | `member-hosted-installation-preparation.test.mjs` 1 (staging), `member-hosted-wave10im-security.test.mjs` 2, `provider-collector-independent-security.test.mjs` 2, `provider-evidence-collector.test.mjs` 1. The installation staging reaches `lstat('/private/tmp')` before creating its fixture. The provider wrapper propagates the failed Node subprocess, whose ledger fixture calls `fs.mkdtempSync('/private/tmp/lockliel-provider-offline-')`. The IM and independent collector suites directly show `ENOENT` in `/private/tmp`. |
| G3, macOS-only executable paths in PTY fixture | 2 | `fixture-provision-protected-input.test.mjs` pins `/Library/Developer/CommandLineTools/usr/bin/python3` and Homebrew Node. Both scenarios exit the Node test with `Disposable PTY test failed without output disclosure` and `null !== 0`. |
| G4, positive Darwin assertion on Linux | 1 | `member-hosted-recovery-launcher.test.mjs` wraps the Python fixture. Python expects the Darwin-pinned runtime check to return success on the Linux runner. Hosted output reports `Offline launcher security regressions failed.` and `1 !== 0`. |
| G5, historical objects absent from shallow checkout | 3 | `myfive-release-migration.test.mjs` 2 (`fatal: invalid object name 'ecc5e6a'.`), `member-hosted-installation-preparation.test.mjs` 1 (`Offline operator installation preparation denied.`). Installation source audit calls `git cat-file` on its pinned historical commit. Hosted checkout used `fetch --depth=1 origin +15aa05746e0c954053f9b6ad554e655707522e73:refs/remotes/pull/6/merge`. Round 14's local full-history check established all three pass with the pinned objects available. |

Owned under R15-3 pending verified preview prevention, approved SQL application, approved `1acc0f34` test and CI application, and new exact-head evidence. The SQL fixture failure is owned by R15-3 pending verified preview prevention, approved `b31300b4` application and fresh SQL evidence. The recorded bridge to hosted typecheck is a passing unit stage on the approved repaired head.

### Baseline comparison

[Actions run 45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) was the sole PR-triggered run returned for earlier source `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. It completed in failure. The build and SQL logs checked out `5b7261e`, merging that source into `1599ab271e0120a5cdc4e38e225ba749dd214721`. [Build job 139587560892](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587560892) reported `5 vulnerabilities (1 moderate, 3 high, 1 critical)` in the production audit. Build, unit and typecheck were skipped. [SQL job 139587561198](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587561198) failed the same readiness block and logged `Error: psql failed: ERROR:  Expected280 closed maintenance required`.

All five production audit package rows map to landed `e9372481` package-lock changes. The direct GitHub log on the resulting head shows no unmatched production audit finding.

| Package path | Baseline severity | Baseline version | Landed version |
| --- | --- | --- | --- |
| `node_modules/fast-uri` | moderate | 3.1.8 | 3.1.9 |
| `node_modules/next` | critical | 16.3.6 | 16.4.5 |
| `node_modules/next/node_modules/sharp` | high | 0.35.4 | 0.35.6 |
| `node_modules/source-map-js` | high | 1.2.1 | 1.2.4 |
| `node_modules/zod` | high | 3.25.76 | 4.6.7 |

## Fresh local checks on e93724814767dc8b59bcc6fa85f71cc9c251ef86

The separate suppression push remained unexecuted and the two approved source applications remained unlanded. The detached source worktree used Node 22.23.5, npm 10.9.9 and PostgreSQL 17.12. Git fetched the historical object `ecc5e6a1882a8f461d5f44c4e9952ac540927468` and confirmed the retained `d51b90db66d5fc650e7b5139a8a5787ba6a994ac` was available. The build preceded the exact guarded unit command. The checks used the repository's network guard and the disposable socket-only SQL runner. No live credentials were supplied to the checks. [Workflow](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/.github/workflows/lockliel-preview-check.yml)

| Command | Exit | Output |
| --- | ---: | --- |
| `npm ci` | 0 | `added 733 packages in 18s` |
| `npm run validate:netlify` | 0 | `Validated 84 Netlify modules; imported 63 handlers.` |
| `npm run lint:tooling` | 0 | ESLint exited without diagnostics. |
| `npm audit --omit=dev --audit-level=high` | 0 | `found 0 vulnerabilities` |
| `npm run build` | 0 | `✓ Compiled successfully in 12.6s`, `✓ Generating static pages using 4 workers (38/38) in 804ms`, `Form detection isolation: 5 exported HTML files updated.` Zero errors. |
| `npm run test:unit` | 1 | `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11`. |
| `npm run typecheck` | 0 | `✓ Types generated successfully`. TypeScript exited without diagnostics. |
| `npm run test:sql` | 1 | `Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).`, `Passed 17 SQL test files.`, `Error: psql failed: ERROR:  Expected280 closed maintenance required`, `CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE`. |

The 137 local failures were classified from the TAP source file and mechanism: 128 in G1, six in G2, two in G3, one in G4, zero in G5. All source files and causes map to the hosted table. For G1, fresh TAP reports the missing fixture parent through `ENOENT: no such file or directory, mkdtemp`. For G2, fresh TAP includes `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-im-bootstrap-security-kVF69m'` and failing fixture subprocess exit 1. For G3, both tests printed `Disposable PTY test failed without output disclosure` and `null !== 0`. For G4, the wrapper printed `Offline launcher security regressions failed.` and `1 !== 0`. The three hosted-only G5 tests reproduced passing locally with the retained Git objects:

```text
ok 1386 - actual retained source audit verifies40 exact files without live authority
ok 2320 - canonical SQL body is exact validated proposal, old 280 byte-identical
ok 2321 - 280 baseline test remains exact and fresh281 permits sixth
```

The current local counts and cause groups have zero delta against R14 and the established historical local counts below. Each hosted comparison shares the same carried run; its only extra failures were G5. All reference rows have 2,851 tests and 11 skips as established in the detailed R14 record and its cited R13 comparison. The brief Round 13 local reading had omitted the skip count. [Round 14 comparison](https://github.com/eaglevisiondigital/Lockliel/blob/1ee7cd2b65698626fe2262b2672e693399fdc086/docs/wave281-advance/round14-pr6-closeout.md#failed-units-by-cause)

| Reference | Pass / fail | Fresh local pass / fail delta | G1–G5 failure deltas |
| --- | --- | --- | --- |
| R14 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R14 hosted | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R13 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R13 hosted | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R12 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R12 hosted | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R11 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R11 hosted | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R10 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R10 hosted | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R9 hosted | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R8 hosted | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R7 hosted | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R7 local post-build | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| Original `1acc0f34` proof | 2840 / 0 | −137 / +137 | +128, +6, +2, +1, 0 |
| Staged `ade2ba1b` proof | 2840 / 0 | −137 / +137 | +128, +6, +2, +1, 0 |

## SQL root diagnosis and staged proof

The current source runner replays all 281 migrations and then the 17 ordinary fixture files. At `scripts/test-sql.mjs:147` the runner constructs a ledger from all migration filenames. At lines 150–157 it interpolates that 281-entry ledger into the separate `tests/fixtures/course-280-readiness/checks.sql` transaction and loads `maintenance-readiness-update.sql`. Its exact-280 guard at lines 15–18 rejects that ledger. Both hosted and fresh local output above match the exact Round 14 readiness failure. This establishes the content and mechanism of the failure that Round 13 had compressed as a 17-file pass before exit 1. The paused-read fixture follows the failed readiness and did not run on the landed source. [Runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15)

The approved `b31300b4` patch moves the readiness and paused-read fixtures to the exact 280 boundary, before migration 281 and the ordinary SQL fixture files. The patch preserves migration bytes and the assertion. A fresh separate local replay on the Round 3 staged chain `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` exited 0. This verifies the prepared repair. The landed failure is diagnosed-and-owned by R15-3 until approved application and fresh passing replays on the source. [Approved SQL repair](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7) · [Staged history](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round3-l3-20261130)

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

## Certification checklist and FAIL register

Round 15 retains 6 PASS, 7 FAIL and 1 DAVID-DECISION against the unchanged PR #6 source. All F rows have closing form **CARRIED WITH A NAMED CAUSE AND A NAMED OWNER** and diagnosis form **diagnosed-and-owned**. Each row supplies the next action. Round 14 established the same states in the same order. [Issued R14 register](https://github.com/eaglevisiondigital/Lockliel/blob/1ee7cd2b65698626fe2262b2672e693399fdc086/docs/wave281-advance/round14-pr6-closeout.md#certification-checklist-and-fail-register)

| Issued item | State | Round 15 evidence, owner and action |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | Exact source `e9372481` and verified audit patch ID. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | David owns D1, the mechanism decision. The engineer verifies the authorized prevention, and R15-4 owns the decision package. |
| F1 · SQL replay repair and test/CI fix landed in order | FAIL | Both originals and equivalents are outside source ancestry. The ready Netlify Deploy Preview on the marked head blocks transmission. R15-3 owns applying SQL and then test/CI, with separate GitHub readbacks, after verified prevention. |
| Hosted setup and dependencies | PASS | Exact-head workflow checkout, runtime, `npm ci`, Netlify validation and tooling lint passed. The SQL job installed PostgreSQL 17. |
| Hosted production dependency audit | PASS | Exact-head build job `141586564992` logged `found 0 vulnerabilities`. |
| F2 · Hosted SQL replay | FAIL | Exact-head SQL job `141586565361` passed 17 files then failed exact-280 readiness on a 281-entry ledger. R15-3 owns applying approved SQL after gate clearance and obtaining green exact-head local and hosted replays. |
| Hosted build | PASS | Exact-head build job generated 38/38 pages. |
| F3 · Hosted guarded unit suite | FAIL | All 140 failures are in the five evidenced groups. R15-3 owns the approved test/CI application after SQL and a passing hosted unit check. |
| F4 · Hosted typecheck | FAIL | The run marked typecheck `skipped` following the unit failure. R15-3 owns exact-head passing typecheck readback after the approved updates. |
| Local build on the landed source | PASS | Fresh local build exit 0, 38/38 pages. |
| F5 · Local guarded units on the landed source | FAIL | Fresh exit 1, 137 failures across four evidenced groups. R15-3 owns applying approved test/CI after SQL and verifying the repaired head. |
| Local typecheck on the landed source | PASS | Fresh typecheck exit 0 with zero diagnostics. |
| F6 · Green hosted closeout and local build and units on the final repaired source | FAIL | The preview gate holds the ordered repairs. R15-3 owns fresh exact-head hosted and local proof after authorized prevention and the source updates. Pull-request source synchronization triggers the configured workflow. |
| F7 · Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | The unchanged head fails units and SQL, and hosted typecheck was skipped. R15-5 owns the verdict and the formal record when all exact-head evidence passes. |

The audit repair is **diagnosed-and-fixed** with exact-head hosted and local production-pass evidence above. The SQL readiness failure, all five unit failure groups and skipped typecheck are **diagnosed-and-owned** by R15-3 with closing actions in F2–F5. The locally passing staged SQL repair supplies ordered-application proof. G6 and the task-only reply stream remain the named record gaps stated above. The [working inventory](round15-working-inventory.md) carries all other issued failures and decision owners. No additional fix beyond the two approved unlanded patches was identified for the reproduced CI failures. LOCKLIEL remains HELD / NOT LAUNCHED.
