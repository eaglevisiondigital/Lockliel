# Round 2 platform state and David’s decisions

## Platform state

[R2-L1 inventory](https://github.com/eaglevisiondigital/Lockliel/blob/287f53091b13639d0c8e0cd5d06da47fea1344da/docs/wave281-advance/round2-working-inventory.md) · [R2-L2 closeout pack](https://github.com/eaglevisiondigital/Lockliel/blob/848f34c008d8efa8237b0151daa3686631e7f330/docs/coordination/ROUND_2_WAVE_281_AUDIT_CLOSEOUT.md) · [R2-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md) · [R2-L4 Auth test repair](https://github.com/eaglevisiondigital/Lockliel/commit/65866d4405b5d58574ca364f84ee37b4a42f5c0d) · [R2-L5 decision package](https://github.com/eaglevisiondigital/Lockliel/blob/7f433b4e8cf45bb1514b6e721c1cb930ad345923/docs/wave281-advance/round2-pr-decisions.md)

| Item | Classification | End-of-round state |
| --- | --- | --- |
| Main suite | DAVID-GATED | R2-L1 ran `npm ci && npm test` at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. Build generated 37 pages. Suite exited 1 with `ℹ tests 502`, `ℹ pass 497`, `ℹ fail 5`, `ℹ skipped 0`. Individual dispositions appear below. |
| Main production audit | DAVID-GATED | R2-L1 clean-install audit exited 1 with `5 vulnerabilities (1 moderate, 3 high, 1 critical)`. Round 1 recorded nine. PR #7 had the same lockfile and failed the production audit step in run 46270008137. David owns main remediation scope. |
| PR #6 draft disposition | DAVID-GATED | R2-L5 reconfirmed PARTIALLY CONTAINED at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, open draft. PR #7 supplied two matching paths. Of 1,494 changed paths, 1,492 still differ from main. Source has 172 unique commits. David owns disposition. |
| PR #6 production audit | BUILD-NOW | R2-L2 confirmed `e9372481` applies cleanly on scratch and the exact audit command exited 0 with `found 0 vulnerabilities`. The original fix remains on `codex/lockliel-advance-l2-audit-20261129`. Await David-approved landing first and exact-head hosted readback. |
| PR #6 SQL replay | BUILD-NOW | R2-L3 confirmed scratch `b31300b4` on its own applied cleanly. Fixtures passed at 280 before migration 281. Disposable PostgreSQL 17.12 replay exited 0, `Passed 17 SQL test files.` The original fix remains on `codex/wave281-sql-replay-repair-20261129`. Await David-approved landing after the audit repair and exact-head hosted readback. |
| PR #6 post-application certification | DAVID-GATED | NOT CERTIFIED. Hosted run 45723545735 failed audit and SQL and skipped build, unit and typecheck. R2-L2 and R2-L3 prepared the source-pinned local and hosted checklist. David owns the source application approvals. |
| PR #4 draft disposition | DAVID-GATED | R2-L5 verified NOT SUPERSEDED, open draft `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`. It has 49 unique commits and 404 differing paths. David owns disposition. |
| PR #4 hosted acceptance | DAVID-GATED | R2-L5 direct preflight got IPv6 DNS temporary failure and route network unreachable. Restore isolated direct IPv6/TLS connectivity and verify pinned binding and scoped synthetic A/B/manager access before isolated Auth, PostgREST, RLS and cross-device acceptance. David owns acceptance authorization. Historical run 37031925904 passed build and SQL. |
| My Five uncapped | DAVID-GATED | Partial on main. Owner-scoped notes and revisions are present and additions/reactivations retain the cap. The uncapped main test fails. The owner must define the finish and promotion scope for the integrated candidate, including migration 281. |
| Share Hope provisional 180-entry inventory | DAVID-GATED | Absent from inspected main. Wording and Share Library assets/routes exist. The owner must identify the authoritative 180 entries and define acceptance. |
| Faith Boost priority 1 checkpoint | DAVID-GATED | Partial evidence. Main contains the seven-day schedule and eight images. The owner must identify a retrievable source for `08cd16a8` and define acceptance. |
| `main` | DAVID-GATED | Remote head `c7883956d7d8` confirmed. The owner controls future merges after verification. |
| `codex/wave281-regression` | STALE | R2-L1 reverified the deletion condition. Remote head `2e328aea384c` matches the retained PR #6 source. Owner can delete after rechecking equality. |
| `codex/wave281-regression-failures` | STALE | R2-L1 reverified the deletion condition. Remote head `ebc34a036266` is an ancestor of the retained PR #6 source. Owner can delete after rechecking ancestry. |
| `dev/wave281-integrated-20261125` | DAVID-GATED | R2-L2 and R2-L3 independently read the branch at the PR #6 head `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. Neither original repair is present and there is no landed order. David owns the ordered update. |
| `feat/faith-boost-resource-20260913` | STALE | R2-L1 reverified the deletion condition. Remote head `a6facdc53c80` contained in main by ancestry. Owner can delete after rechecking its tip. |
| `feat/heart-for-lost-20260923` | STALE | R2-L1 reverified the deletion condition. Remote head `e31be2846578` contained in main by ancestry. Owner can delete after rechecking its tip. |
| `lockliel-backend-v1` | DAVID-GATED | Remote head `fa294f7d4cd7` matches PR #4. Preserve pending owner disposition. |
| `wave281-closeout` | DAVID-GATED | Remote head `446781b3c4d8` lies outside main despite the two identical closeout paths. Main differs across 1,382 paths. The owner must decide preservation or archive before any deletion. |
| `wave281-test-only-closeout-repair` | STALE | R2-L1 reverified the deletion condition. Remote head `1b5b8746d737` contained in main by ancestry. Owner can delete the merged PR #7 source after rechecking its tip. |
| `dev/wave281-continuation` | STALE | No advertised GitHub ref. Recorded head resolves on the two integrated refs listed above. No GitHub closing step applies. |
| Historical acceptance-gate branch | DAVID-GATED | The inventory has no exact ref name and found no matching remote branch. The owner must identify the source if it is needed. |
| `codex/myfive-release-sql` | DAVID-GATED | No advertised GitHub ref. The owner must decide whether to provide a retrievable source for the historical commit. |
| `codex/myfive-disposable-sql` | DAVID-GATED | No advertised GitHub ref. The owner must decide whether to provide a retrievable source for the historical material. |
| `dev/faith-boost-schedule-preserved` | DAVID-GATED | No advertised GitHub ref. The owner must identify an authorized source as part of the checkpoint decision. |
| Line 79, lesson player sends samples instead of trusting browser percentages | DAVID-GATED | `AssertionError [ERR_ASSERTION]: The input did not match the regular expression /positionSeconds/. Input:`. Main's player currently sends browser-derived percentages and intervals under the legacy journey handler contract. David must define the main-targeted sample tracking and reviewed integrated prerequisites. Finish not defined in the record. |
| Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks | DAVID-GATED | `AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /Pause or complete one before reactivating another\|activeCount\s*>=\s*5/. Input:`. Main has application and database cap behavior and does not carry the integrated capacity migration. David must define the main-targeted policy and promotion scope. Finish not defined in the record. |
| Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL | DAVID-GATED | `AssertionError [ERR_ASSERTION]: The input did not match the regular expression /Array\.isArray\(body.answers\)/. Input:`. Main validates worksheet shape and size through a different handler, and the test also requires the course-engine migration absent from main. David must define the target database and migration scope. Finish not defined in the record. |
| Line 2031, public Auth handoffs bind access and refresh tokens to the same user and pin trusted redirects | BUILD-NOW | R2-L4 verified the Auth assertion repair on `codex/lockliel-round2-l4`. The guarded focused test passed 1/1. Canonical suite built 37 pages and exited 1 with 502 tests, 498 passes, four failures and zero skips. David owns application to main. |
| Line 2353, media progress interval evidence is bounded to the player contract | DAVID-GATED | `AssertionError [ERR_ASSERTION]: The input was expected to not match the regular expression /coveredIntervals/. Input:`. The database bounds exist and the player still sends intervals under the legacy journey handler contract. David must define main's planned player/backend contract. Finish not defined in the record. |
| Main production audit remediation | DAVID-GATED | The exact audit exits 1 after a clean install, with five findings. The registry recommends a Zod major upgrade and a Next version outside the stated pin. David must define and authorize a main-targeted dependency upgrade and validation scope. Finish not defined in the record. |
| PR #6 failing unit suite | BUILD-NOW | R2-L3 reproduced 2,851 tests / 2,703 passed / 137 failed / 11 skipped. Two Round 1 failures cleared when the full clone supplied the pinned object. All 137 remaining failures cleared with the test and CI compatibility repair and documented Linux prerequisites. Local exit 0, 2,851 / 2,840 / 0 / 11. Build generated 38 pages and typecheck exited 0. A fresh positive Darwin fingerprint run requires the pinned Darwin environment. |
| PR #6 certification remainder | DAVID-GATED | After the authorized audit and SQL repairs land in order, separately authorize applying `1acc0f342b02184f388a7c5231a29004d91661a3` alone from `codex/lockliel-round2-l3-20261129`. R2-L2 and R2-L3 then verify the exact source state and green hosted closeout and supply a fresh certification record. The evidence-document commit is outside the application step. |
| PR #4 advancement | BUILD-NOW | R2-L5 completed re-verification and published the decision package. The hosted acceptance blocker and owner decisions are carried in their respective rows. |
| Historical Mac per-test outcome manifest | Record gap | R2-L1 could not recover the manifest. Historical individual outcomes remain unavailable. The 25 classifications, both PR packages, the five main test names and the main skip count were recovered. |
| Launch | NOT LAUNCHED | LOCKLIEL remains held and unlaunched. Round 2 made no launch or deployment change. |

## David’s decisions

Each PR path below is a separate decision. The two original PR #6 repairs remain absent at `2e328aea`.

- PR #6 source update, initial repair pair — “approve cherry-pick of e9372481 then b31300b4 onto PR #6 source, then verification, green hosted CI, and a fresh certification record.” The explicit approval wording is “approve cherry-pick of e9372481 then b31300b4 onto PR #6's source branch”.
- PR #6 source update, separate follow-up — “After the ordered original repairs land and are verified, approve cherry-picking `1acc0f342b02184f388a7c5231a29004d91661a3` onto PR #6’s source.” This applies the Linux CI and test compatibility fix.
- PR #6 draft — “Keep PR #6 open as a draft pending the cherry-picks and certification.”
- PR #6 merge — “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.”
- PR #6 closure — “Close PR #6 unmerged.”
- PR #4 draft and source preservation — “Keep PR #4 open as a draft pending isolated hosted acceptance.”
- PR #4 hosted acceptance — “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.”
- PR #4 merge — “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.”
- PR #4 closure — “Close PR #4 unmerged.”
- Main branch and R2-L4 repair — Approve applying `65866d4405b5d58574ca364f84ee37b4a42f5c0d` to main. Main merges require David’s approval for the specific candidate.
- Main suite and four implementation-dependent failures — Define the main-targeted finish and integration prerequisites for lesson player sample transmission, My Five cap removal with owner and revision checks, database bounds on member text and JSON payloads, and bounded media interval evidence. Scope remains undefined for each.
- Main production audit and remediation — Define and authorize a separate main-targeted dependency upgrade and verification scope, including the Zod major upgrade and Next version outside the pin. Its finish remains undefined.
- My Five uncapped — Define the completion and promotion scope for the candidate, including review of migration 281.
- Share Hope provisional 180-entry inventory — Identify the authoritative inventory and define its acceptance criteria.
- Faith Boost checkpoint and `dev/faith-boost-schedule-preserved` — Identify an authorized, retrievable source for `08cd16a8` and define acceptance.
- `wave281-closeout` — Decide whether to preserve or archive its unique history before considering deletion.
- Historical acceptance-gate branch — Identify the exact retrievable source if its material is needed.
- `codex/myfive-release-sql` — Decide whether to provide an authorized, retrievable source for the historical migration commit.
- `codex/myfive-disposable-sql` — Decide whether to provide an authorized, retrievable source for the historical material.
- Delete `codex/wave281-regression` after rechecking equality with the retained PR #6 source.
- Delete `codex/wave281-regression-failures` after rechecking ancestry on the retained PR #6 source.
- Delete `feat/faith-boost-resource-20260913` after rechecking ancestry on main.
- Delete `feat/heart-for-lost-20260923` after rechecking ancestry on main.
- Delete `wave281-test-only-closeout-repair` after rechecking ancestry on main.
- `dev/wave281-continuation` has no advertised remote ref and requires no deletion.

## Round statement

Round 2 published the refreshed inventory, audit closeout pack, Wave 281 verification and compatibility fix, main Auth test repair, and PR decision package. The isolated Wave 281 line proved a clean audit, 17 passing SQL files, a successful build and typecheck, and 2,840 passing unit tests with 11 skips. The separate Auth test repair improved the main-based suite to 498 passes with four remaining failures. David’s source-update and disposition decisions remain open. Hosted CI and a fresh certification record remain due on the resulting PR #6 head, and PR #4 still awaits isolated hosted acceptance. LOCKLIEL remains unlaunched.
