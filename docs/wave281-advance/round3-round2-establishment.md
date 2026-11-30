# Round 3 establishment of the Round 2 record

The six Round 2 heads named below were read back from GitHub. The associated task transcript is unavailable in this workspace and the connected tools do not expose archival task transcripts. The pinned repository records and GitHub Actions logs supply the items below. The historical Mac-local per-test outcome manifest also remains unavailable.

| Round 2 | Pinned GitHub source |
| --- | --- |
| L1 | [Working inventory and main verification at 287f5309](https://github.com/eaglevisiondigital/Lockliel/blob/287f53091b13639d0c8e0cd5d06da47fea1344da/docs/wave281-advance/round2-working-inventory.md) |
| L2 | [Audit closeout at 848f34c0](https://github.com/eaglevisiondigital/Lockliel/blob/848f34c008d8efa8237b0151daa3686631e7f330/docs/coordination/ROUND_2_WAVE_281_AUDIT_CLOSEOUT.md) |
| L3 | [Replay and test verification at d51ab42c](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md) |
| L4 | [Auth assertion repair at 65866d44](https://github.com/eaglevisiondigital/Lockliel/commit/65866d4405b5d58574ca364f84ee37b4a42f5c0d) |
| L5 | [PR decisions at 7f433b4e](https://github.com/eaglevisiondigital/Lockliel/blob/7f433b4e8cf45bb1514b6e721c1cb930ad345923/docs/wave281-advance/round2-pr-decisions.md) |
| L6 | [Platform state and decisions at a881d495](https://github.com/eaglevisiondigital/Lockliel/blob/a881d49588ad0e5e1bef0770b96d795561bbb1f5/docs/wave281-advance/round2-platform-state.md) |

At Round 3 start, GitHub advertised main at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`, PR #6 and its source at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, PR #4 and its source at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`, and `wave281-closeout` at `446781b3c4d8c39daefde8ae60667b423bd34a55`. PR #4 and PR #6 were open drafts. None of the three repair originals was in PR #6's starting history. GitHub repository metadata returned `visibility: public`.

## A. The four main scope decisions

Each test is in `tests/my-lockliel-platform.test.mjs`. The assertion excerpts and quoted scope directions below come from R2-L1’s “Round 2 additions and routing” and R2-L6’s platform rows. Each record gives a direction for an owner decision and leaves its concrete implementation options undefined.

| Test and line | First failed assertion | R2 scope wording |
| --- | --- | --- |
| 79, lesson player sends samples instead of trusting browser percentages | `AssertionError [ERR_ASSERTION]: The input did not match the regular expression /positionSeconds/. Input:` | “David must define the main-targeted sample tracking and reviewed integrated prerequisites. Finish not defined in the record.” |
| 580, current My Five API removes the encouragement cap while preserving owner and revision checks | `AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /Pause or complete one before reactivating another\|activeCount\s*>=\s*5/. Input:` | “David must define the main-targeted policy and promotion scope. Finish not defined in the record.” |
| 1714, member-generated text and JSON payloads are bounded in PostgreSQL | `AssertionError [ERR_ASSERTION]: The input did not match the regular expression /Array\.isArray\(body.answers\)/. Input:` | “David must define the target database and migration scope. Finish not defined in the record.” |
| 2353, media progress interval evidence is bounded to the player contract | `AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /coveredIntervals/. Input:` | “David must define main's planned player/backend contract. Finish not defined in the record.” |

The separate fifth failure was the public Auth handoff test on line 2031. R2-L4 changed the test to assert main's fixed Auth redirect origin while retaining its token-pair and redirect assertions in `65866d44`. The R2-L6 record quotes a passing focused 1/1 and the guarded branch counts of 502 total, 498 passed, four failed and zero skipped. The fix stays on its branch pending the decision to integrate it.

## B. The five deletion candidates

Round 2 L1’s branch-hygiene checks and Round 2 L6’s owner decision list identify these same candidates. GitHub returned every exact tip during Round 3. Titles or content below come from the public commit history. The deletion package carries refreshed containment and the consequence per branch.

| Branch | Published head | Contents | Round 2 reason |
| --- | --- | --- | --- |
| `codex/wave281-regression` | `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` | Integrated Wave 281 with the My Five regression correction. | Head equaled the retained PR #6 source at Round 2 close. |
| `codex/wave281-regression-failures` | `ebc34a036266422aa3fd1a09ed9dd319f0c959ff` | My Five cap regression test reconciliation and failure notes. | Head was an ancestor of the retained PR #6 source. |
| `feat/faith-boost-resource-20260913` | `a6facdc53c8046a07db7b7ec60f69e31ba533c71` | Faith Boost work ending with the same-origin preview registration fix and its test. | Head was an ancestor of main. |
| `feat/heart-for-lost-20260923` | `e31be2846578d97eaf32b8a9f49a99303116e5b5` | A Heart for the Lost coming-soon page and signup with both cover files. | Head was an ancestor of main. |
| `wave281-test-only-closeout-repair` | `1b5b8746d737270d2e3af18538b79bc984600c57` | Test-only My Five correction and failure notes from PR #7. | Merged PR #7 source, contained in main by ancestry. |

## C. Hosted PR #6 failure on its starting head

GitHub returned one pull-request-triggered run for `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, the completed failed **Lockliel Preview Check** [run 45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735). This is the same run cited by Round 2 L2, L3, L5 and L6.

| Job | Hosted stages |
| --- | --- |
| [build 139587560892](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587560892) | Setup, checkout, Node setup, `npm ci`, Netlify validation and tooling lint succeeded. Production dependency audit failed. Build, `npm run test:unit` and `npm run typecheck` were skipped. Checkout cleanup and job completion succeeded. Setup-node cleanup was skipped. |
| [sql 139587561198](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587561198) | Setup, checkout, Node setup and PostgreSQL 17 install succeeded. `npm run test:sql` failed. Checkout cleanup and job completion succeeded. Setup-node cleanup was skipped. |

The hosted production audit command was `npm audit --omit=dev --audit-level=high`. The output identified `fast-uri` (moderate), `next` (critical), `sharp`, `source-map-js` and `zod` (high). The reported affected ranges were `3.0.0 - 3.1.8`, `16.0.0 - 16.4.4`, `<0.35.5`, `1.0.0 - 1.2.1`, and `<4.6.6`, respectively. It printed these lines.

```text
Will install next@16.4.6, which is outside the stated dependency range
Will install zod@4.6.7, which is a breaking change
5 vulnerabilities (1 moderate, 3 high, 1 critical)
##[error]Process completed with exit code 1.
```

The hosted SQL stage printed its 17-file result before subsequently failing the migration-280 checkpoint fixture. It did not pass the whole stage.

```text
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
##[error]Process completed with exit code 1.
```

## D. Platform dispositions and Round 1 mapping

The following 34 dispositions reproduce Round 2 L6’s rows and state wording. The first 25 rows have the same item names and order in Round 2 L1’s pinned reproduction of the Round 1 inventory. Rows 26–34 are new Round 2 entries. The last two lines reproduce the additional record-gap and launch status rows, outside the count of 34.

| # | Round 1 mapping | Item | Classification | End-of-round state |
| ---: | --- | --- | --- | --- |
| 1 | R1 #1, same item | Main suite | DAVID-GATED | R2-L1 ran `npm ci && npm test` at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. Build generated 37 pages. Suite exited 1 with `ℹ tests 502`, `ℹ pass 497`, `ℹ fail 5`, `ℹ skipped 0`. Individual dispositions appear below. |
| 2 | R1 #2, same item | Main production audit | DAVID-GATED | R2-L1 clean-install audit exited 1 with `5 vulnerabilities (1 moderate, 3 high, 1 critical)`. Round 1 recorded nine. PR #7 had the same lockfile and failed the production audit step in run 46270008137. David owns main remediation scope. |
| 3 | R1 #3, same item | PR #6 draft disposition | DAVID-GATED | R2-L5 reconfirmed PARTIALLY CONTAINED at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, open draft. PR #7 supplied two matching paths. Of 1,494 changed paths, 1,492 still differ from main. Source has 172 unique commits. David owns disposition. |
| 4 | R1 #4, same item | PR #6 production audit | BUILD-NOW | R2-L2 confirmed `e9372481` applies cleanly on scratch and the exact audit command exited 0 with `found 0 vulnerabilities`. The original fix remains on `codex/lockliel-advance-l2-audit-20261129`. Await David-approved landing first and exact-head hosted readback. |
| 5 | R1 #5, same item | PR #6 SQL replay | BUILD-NOW | R2-L3 confirmed scratch `b31300b4` on its own applied cleanly. Fixtures passed at 280 before migration 281. Disposable PostgreSQL 17.12 replay exited 0, `Passed 17 SQL test files.` The original fix remains on `codex/wave281-sql-replay-repair-20261129`. Await David-approved landing after the audit repair and exact-head hosted readback. |
| 6 | R1 #6, same item | PR #6 post-application certification | DAVID-GATED | NOT CERTIFIED. Hosted run 45723545735 failed audit and SQL and skipped build, unit and typecheck. R2-L2 and R2-L3 prepared the source-pinned local and hosted checklist. David owns the source application approvals. |
| 7 | R1 #7, same item | PR #4 draft disposition | DAVID-GATED | R2-L5 verified NOT SUPERSEDED, open draft `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`. It has 49 unique commits and 404 differing paths. David owns disposition. |
| 8 | R1 #8, same item | PR #4 hosted acceptance | DAVID-GATED | R2-L5 direct preflight got IPv6 DNS temporary failure and route network unreachable. Restore isolated direct IPv6/TLS connectivity and verify pinned binding and scoped synthetic A/B/manager access before isolated Auth, PostgREST, RLS and cross-device acceptance. David owns acceptance authorization. Historical run 37031925904 passed build and SQL. |
| 9 | R1 #9, same item | My Five uncapped | DAVID-GATED | Partial on main. Owner-scoped notes and revisions are present and additions/reactivations retain the cap. The uncapped main test fails. The owner must define the finish and promotion scope for the integrated candidate, including migration 281. |
| 10 | R1 #10, same item | Share Hope provisional 180-entry inventory | DAVID-GATED | Absent from inspected main. Wording and Share Library assets/routes exist. The owner must identify the authoritative 180 entries and define acceptance. |
| 11 | R1 #11, same item | Faith Boost priority 1 checkpoint | DAVID-GATED | Partial evidence. Main contains the seven-day schedule and eight images. The owner must identify a retrievable source for `08cd16a8` and define acceptance. |
| 12 | R1 #12, same item | `main` | DAVID-GATED | Remote head `c7883956d7d8` confirmed. The owner controls future merges after verification. |
| 13 | R1 #13, same item | `codex/wave281-regression` | STALE | R2-L1 reverified the deletion condition. Remote head `2e328aea384c` matches the retained PR #6 source. Owner can delete after rechecking equality. |
| 14 | R1 #14, same item | `codex/wave281-regression-failures` | STALE | R2-L1 reverified the deletion condition. Remote head `ebc34a036266` is an ancestor of the retained PR #6 source. Owner can delete after rechecking ancestry. |
| 15 | R1 #15, same item | `dev/wave281-integrated-20261125` | DAVID-GATED | R2-L2 and R2-L3 independently read the branch at the PR #6 head `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. Neither original repair is present and there is no landed order. David owns the ordered update. |
| 16 | R1 #16, same item | `feat/faith-boost-resource-20260913` | STALE | R2-L1 reverified the deletion condition. Remote head `a6facdc53c80` contained in main by ancestry. Owner can delete after rechecking its tip. |
| 17 | R1 #17, same item | `feat/heart-for-lost-20260923` | STALE | R2-L1 reverified the deletion condition. Remote head `e31be2846578` contained in main by ancestry. Owner can delete after rechecking its tip. |
| 18 | R1 #18, same item | `lockliel-backend-v1` | DAVID-GATED | Remote head `fa294f7d4cd7` matches PR #4. Preserve pending owner disposition. |
| 19 | R1 #19, same item | `wave281-closeout` | DAVID-GATED | Remote head `446781b3c4d8` lies outside main despite the two identical closeout paths. Main differs across 1,382 paths. The owner must decide preservation or archive before any deletion. |
| 20 | R1 #20, same item | `wave281-test-only-closeout-repair` | STALE | R2-L1 reverified the deletion condition. Remote head `1b5b8746d737` contained in main by ancestry. Owner can delete the merged PR #7 source after rechecking its tip. |
| 21 | R1 #21, same item | `dev/wave281-continuation` | STALE | No advertised GitHub ref. Recorded head resolves on the two integrated refs listed above. No GitHub closing step applies. |
| 22 | R1 #22, same item | Historical acceptance-gate branch | DAVID-GATED | The inventory has no exact ref name and found no matching remote branch. The owner must identify the source if it is needed. |
| 23 | R1 #23, same item | `codex/myfive-release-sql` | DAVID-GATED | No advertised GitHub ref. The owner must decide whether to provide a retrievable source for the historical commit. |
| 24 | R1 #24, same item | `codex/myfive-disposable-sql` | DAVID-GATED | No advertised GitHub ref. The owner must decide whether to provide a retrievable source for the historical material. |
| 25 | R1 #25, same item | `dev/faith-boost-schedule-preserved` | DAVID-GATED | No advertised GitHub ref. The owner must identify an authorized source as part of the checkpoint decision. |
| 26 | Round 2 addition | Line 79, lesson player sends samples instead of trusting browser percentages | DAVID-GATED | `AssertionError [ERR_ASSERTION]: The input did not match the regular expression /positionSeconds/. Input:`. Main's player currently sends browser-derived percentages and intervals under the legacy journey handler contract. David must define the main-targeted sample tracking and reviewed integrated prerequisites. Finish not defined in the record. |
| 27 | Round 2 addition | Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks | DAVID-GATED | `AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /Pause or complete one before reactivating another\|activeCount\s*>=\s*5/. Input:`. Main has application and database cap behavior and does not carry the integrated capacity migration. David must define the main-targeted policy and promotion scope. Finish not defined in the record. |
| 28 | Round 2 addition | Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL | DAVID-GATED | `AssertionError [ERR_ASSERTION]: The input did not match the regular expression /Array\.isArray\(body.answers\)/. Input:`. Main validates worksheet shape and size through a different handler, and the test also requires the course-engine migration absent from main. David must define the target database and migration scope. Finish not defined in the record. |
| 29 | Round 2 addition | Line 2031, public Auth handoffs bind access and refresh tokens to the same user and pin trusted redirects | BUILD-NOW | R2-L4 verified the Auth assertion repair on `codex/lockliel-round2-l4`. The guarded focused test passed 1/1. Canonical suite built 37 pages and exited 1 with 502 tests, 498 passes, four failures and zero skips. David owns application to main. |
| 30 | Round 2 addition | Line 2353, media progress interval evidence is bounded to the player contract | DAVID-GATED | `AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /coveredIntervals/. Input:`. The database bounds exist and the player still sends intervals under the legacy journey handler contract. David must define main's planned player/backend contract. Finish not defined in the record. |
| 31 | Round 2 addition | Main production audit remediation | DAVID-GATED | The exact audit exits 1 after a clean install, with five findings. The registry recommends a Zod major upgrade and a Next version outside the stated pin. David must define and authorize a main-targeted dependency upgrade and validation scope. Finish not defined in the record. |
| 32 | Round 2 addition | PR #6 failing unit suite | BUILD-NOW | R2-L3 reproduced 2,851 tests / 2,703 passed / 137 failed / 11 skipped. Two Round 1 failures cleared when the full clone supplied the pinned object. All 137 remaining failures cleared with the test and CI compatibility repair and documented Linux prerequisites. Local exit 0, 2,851 / 2,840 / 0 / 11. Build generated 38 pages and typecheck exited 0. A fresh positive Darwin fingerprint run requires the pinned Darwin environment. |
| 33 | Round 2 addition | PR #6 certification remainder | DAVID-GATED | After the authorized audit and SQL repairs land in order, separately authorize applying `1acc0f342b02184f388a7c5231a29004d91661a3` alone from `codex/lockliel-round2-l3-20261129`. R2-L2 and R2-L3 then verify the exact source state and green hosted closeout and supply a fresh certification record. The evidence-document commit is outside the application step. |
| 34 | Round 2 addition | PR #4 advancement | BUILD-NOW | R2-L5 completed re-verification and published the decision package. The hosted acceptance blocker and owner decisions are carried in their respective rows. |
| — | Additional status line | Historical Mac per-test outcome manifest | Record gap | R2-L1 could not recover the manifest. Historical individual outcomes remain unavailable. The 25 classifications, both PR packages, the five main test names and the main skip count were recovered. |
| — | Additional status line | Launch | NOT LAUNCHED | LOCKLIEL remains held and unlaunched. Round 2 made no launch or deployment change. |

## E. Guarded unit grouping and exact fix

R2-L3 ran the guarded unit suite after the audit and replay repair patches on the combined PR #6 line using Node 22.23.5. It exited 1 with 2,851 tests, 2,703 passed, 137 failed and 11 skipped. The pinned immutable Git object for two My Five migration tests was already reachable in the full clone via `wave281-closeout`, so those two tests passed with their original byte-equality assertions. That accounts for the Round 1 to Round 2 delta from 139 to 137.

| Count | Files and named cause in R2-L3 |
| ---: | --- |
| 128 | Missing real `/private/tmp` parent on Linux. `fixture-provenance-store.test.mjs` 27, `fixture-provision-independent-security.test.mjs` 10, `fixture-provision-operator.test.mjs` 19, `fixture-provision-wave10ir-security.test.mjs` 27 and `fixture-provision-workflow.test.mjs` 45. CI provisions the sticky parent and private child checks continue. |
| 6 | Same missing parent. `member-hosted-installation-preparation.test.mjs` 1, `member-hosted-wave10im-security.test.mjs` 2, `provider-collector-independent-security.test.mjs` 2 and one nested `provider-evidence-collector.test.mjs` runner. One bootstrap success case also needed the copied launcher to seal the running Node binary on Linux. |
| 2 | `fixture-provision-protected-input.test.mjs` used macOS-specific Python and Node executable paths for the two PTY cases. |
| 1 | `member-hosted-recovery-launcher.test.mjs` invoked a Python test that expected an exact Darwin runtime fingerprint on Linux. |
| 137 | Total. |

R2-L3 separately hit `locale.Error: unsupported locale setting` in its interim manual-handoff Python wrapper run. With the actual `en_US.UTF-8` locale the wrapper printed `Ran 50 tests` and `OK`. This is an environment finding separate from the 137. It required CI setup and no test change.

The GitHub commit [1acc0f342b02184f388a7c5231a29004d91661a3](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) contains four file changes spanning tests and CI.

| File | Exact scope of change |
| --- | --- |
| `.github/workflows/lockliel-preview-check.yml` | Sets full Git checkout depth for build/unit so the pinned fixture Git object resolves. Adds Linux `/private` with mode 0755, `/private/tmp` with mode 1777, and `en_US.UTF-8` setup after the build and before the unit command. |
| `tests/fixture-provision-protected-input.test.mjs` | Uses Darwin CommandLineTools Python on Darwin and `/usr/bin/python3` on Linux. Invokes the actual runner with `process.execPath` in the synthetic PTY. Keeps success, interruption, echo, restoration and disposal assertions. |
| `tests/member-hosted-wave10im-security.test.mjs` | In non-Darwin runs, uses the actual executable path and its SHA-256 in the temporary synthetic launcher. The reviewed launcher source retains its original runtime pin. |
| `tests/member_hosted_recovery_launcher_test.py` | On Linux verifies the specific fail-closed `RUNTIME_MISMATCH` result instead of Darwin's positive fingerprint match. Retains the exact positive fingerprint expectation on Darwin. |

R2-L3 gives the order explicitly. “After the landing of `e9372481` then `b31300b4` has been authorized and verified on PR #6, the single application step for this handoff is an authorized cherry-pick of `1acc0f342b02184f388a7c5231a29004d91661a3` onto that resulting PR #6 source head. The evidence-record commit is separate.” Commit ancestry on the Round 2 L3 branch confirms the order by the matching audit and SQL trees, followed by the compatibility fix and evidence commit. Its local compatibility rerun exited 0 with `# tests 2851`, `# pass 2840`, `# fail 0` and `# skipped 11`. All 11 skips were `Explicit installed official toolchain not supplied.` The build and typecheck exited 0. The approved exact-head GitHub Actions check is Round 3 evidence owned by the application handoffs.

## F. Main audit and guarded suite

R2-L1 at `287f5309` distinguishes two audit states. On the incomplete install the command printed `9 vulnerabilities (3 moderate, 5 high, 1 critical)` with no fixes resolved by npm. After clean install it exited 1 and printed `5 vulnerabilities (1 moderate, 3 high, 1 critical)`. The four extra reported nodes were `@hookform/resolvers`, `ajv`, `ajv-formats` and `postcss`. The clean Round 2 run matched PR #7’s historical hosted severity counts and the main and PR #7 lockfiles matched. The cause of the older Round 1 nine-count versus the Round 2 clean five-count was unverified.

Round 3 reran at GitHub main `c7883956d7d8fcf474f42d56c9fdce40e24749ae` with Node 24.22.3 and npm 11.19.1. A clean `npm ci --cache /workspace/.lockliel-npm-cache --no-audit --fund=false --prefer-offline` exited 0, printing `added 729 packages in 19s`. The separate exact `npm audit --omit=dev --audit-level=high` and JSON rerun each exited 1. The fresh clean install therefore gives nine npm findings in this environment, matching the old nine-node set rather than Round 2’s clean five-node set. The reason for the difference between clean-run outputs remains unverified.

```text
9 vulnerabilities (3 moderate, 5 high, 1 critical)

Some issues need review, and may require choosing
a different dependency.
```

The JSON report set `fixAvailable: false` for all nine. The following table distinguishes that resolver result from directly affected advisory ranges and from dependency-only findings. Installed paths and versions were read using `npm ls --all --omit=dev`.

| npm finding | Severity | Installed version and dependency path | First version outside the named direct advisory ranges |
| --- | --- | --- | --- |
| `@hookform/resolvers` | high | 5.7.1, direct. Inherits `ajv`, `ajv-formats` and `zod` findings. | Dependency-only. This audit reports no fixed resolver version. |
| `ajv` | moderate | 8.20.0 through `@hookform/resolvers → ajv` and `@hookform/resolvers → ajv-formats → ajv`. Inherits the `fast-uri` finding. | Dependency-only. This audit reports no fixed Ajv version. |
| `ajv-formats` | moderate | 2.1.1 through `@hookform/resolvers → ajv-formats`. Inherits the `ajv` finding. | Dependency-only. This audit reports no fixed Ajv Formats version. |
| `fast-uri` | moderate | 3.1.8 through `@hookform/resolvers → ajv → fast-uri`. | 3.1.9 |
| `next` | critical | 16.3.6, direct. Audited for direct advisories and dependent `postcss` and `sharp` issues. | 16.4.5 for the direct ranges. Round 2 recommended 16.4.6 outside the stated pin. |
| `postcss` | high | 8.5.23 through `next → postcss`. Inherits the `source-map-js` finding. | Dependency-only. This audit reports no fixed PostCSS version. |
| `sharp` | high | 0.35.4 through `next → sharp`. | 0.35.5 |
| `source-map-js` | high | 1.2.1 through `next → postcss → source-map-js`. | 1.2.2 |
| `zod` | high | 3.25.76 direct and through `@hookform/resolvers → zod`. | 4.6.6. Round 2 recommended 4.6.7 as a breaking upgrade. |

Main audit remediation is DAVID-GATED because a main-targeted dependency change and validation finish are undefined. The approved PR #6 repair covers its own source only.

The main guarded `npm test` rerun compiled successfully in 17.4 seconds, generated 37/37 pages, reported `Form detection isolation: 5 exported HTML files updated.` and exited 1.

```text
ℹ tests 502
ℹ pass 497
ℹ fail 5
ℹ skipped 0
```

The five names matched the four scope decisions and separate Auth test above. PR #7’s [hosted run 46270008137](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46270008137) names the failed step exactly `Production dependency audit` in build job 141368566255 and reports Build, unit and typecheck skipped. SQL job 141368566527 passed. The local main test output and the hosted PR #7 verification are separate evidence.

## Containment at Round 3 start

The PR #6 starting comparison reproduced 172 source-only commits, four main-only commits and `1494 files changed, 254246 insertions(+), 613 deletions(-)`. The pinned Round 2 L5 package accounts for 1,492 differing paths by group. Main already had the two byte-identical PR #7 paths `tests/my-lockliel-platform.test.mjs` and `docs/wave281-regression/FAILURES.md`. This supports PARTIALLY CONTAINED on the starting head. The PR #4 source remained at its Round 2 comparison head with the NOT SUPERSEDED disposition. R3-L5 owns the refreshed PR dispositions against the final observed heads. [Round 2 group-level comparisons](https://github.com/eaglevisiondigital/Lockliel/blob/7f433b4e8cf45bb1514b6e721c1cb930ad345923/docs/wave281-advance/round2-pr-decisions.md)
