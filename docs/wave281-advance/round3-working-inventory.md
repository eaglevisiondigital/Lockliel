# Round 3 working inventory

The numbered rows 1–34 correspond to the Round 2 platform dispositions. Rows 35–41 document separately tracked actions. The accompanying [Round 2 establishment](round3-round2-establishment.md) preserves the historical classifications and the mapping to Round 1. The [decision package](round3-decision-package.md) includes the four test scope decisions and five deletion conditions.

R3-L4 has no BUILD-NOW items. The PR #6 audit, SQL, unit and application work is assigned to R3-L2 and R3-L3 in rows 4–6, 32–33 and 35–36. R3-L5 owns PR #4 advancement and the certification checklist in rows 6, 33 and 34. The repaired main Auth assertion is complete on its Round 2 branch and its application to main remains owner-gated in row 29.

LOCKLIEL remains NOT LAUNCHED and HELD. GitHub identifies the repository as PUBLIC.

| # | Item | Round 3 class | Scope and remaining step |
| ---: | --- | --- | --- |
| 1 | Main suite | DAVID-GATED | Verified main history. Define implementation scope on the four open failures in rows 26–28 and 30, then review any main-targeted candidate. |
| 2 | Main production audit | DAVID-GATED | Fresh audit exit 1, nine findings with 3 moderate, 5 high and 1 critical. A remediation finish requires the separate scope in row 31. |
| 3 | PR #6 draft disposition | DAVID-GATED | Open draft, PARTIALLY CONTAINED. The owner controls merge and closure. R3-L5 refreshes the disposition package. |
| 4 | PR #6 production audit | BUILD-NOW | R3-L2 verifies the approved audit repair and exact-head hosted audit. Historical scratch repair reported zero vulnerabilities. |
| 5 | PR #6 SQL replay | BUILD-NOW | R3-L3 verifies the approved replay repair and exact-head hosted SQL. Historical disposable replay passed 17 files. |
| 6 | PR #6 post-application certification | BUILD-NOW | R3-L2 and R3-L3 verify the exact updated head. R3-L5 issues the checklist. A fresh certification record requires verified landed patches, green hosted closeout and passing local build/units on the same head. |
| 7 | PR #4 draft disposition | DAVID-GATED | Open draft, NOT SUPERSEDED. The owner controls merge and closure. R3-L5 refreshes the disposition package. |
| 8 | PR #4 hosted acceptance | DAVID-GATED | The owner controls protected hosted acceptance after the dedicated binding and direct connectivity are verified. R3-L5 can retry preflight and record the exact remainder under row 34. |
| 9 | My Five uncapped | DAVID-GATED | Define candidate completion and promotion scope, including migration 281. Finish not defined in the record. |
| 10 | Share Hope provisional 180-entry inventory | DAVID-GATED | Identify the authoritative 180 entries and define acceptance. Finish not defined in the record. |
| 11 | Faith Boost priority 1 checkpoint | DAVID-GATED | Identify a retrievable source for `08cd16a8` and define acceptance. Finish not defined in the record. |
| 12 | `main` | DAVID-GATED | Remains at `c7883956`. Any merge requires a separate decision for its exact candidate. |
| 13 | `codex/wave281-regression` | STALE | Round 2 confirmed equality with the retained PR #6 source. Round 3 verified the candidate is retained by ancestry after the audit application. The deletion action is row 37. |
| 14 | `codex/wave281-regression-failures` | STALE | Git ancestry verified against the retained PR #6 source. The deletion action is row 38. |
| 15 | `dev/wave281-integrated-20261125` | DAVID-GATED | Preserve the active PR #6 source pending disposition. The specific three approved applications are tracked in rows 35–36. |
| 16 | `feat/faith-boost-resource-20260913` | STALE | Git ancestry verified against main. The deletion action is row 39. |
| 17 | `feat/heart-for-lost-20260923` | STALE | Git ancestry verified against main. The deletion action is row 40. |
| 18 | `lockliel-backend-v1` | DAVID-GATED | Preserve the source of PR #4 pending the owner’s disposition. |
| 19 | `wave281-closeout` | DAVID-GATED | Decide whether to preserve or archive the unique history before considering deletion. R3 verified the published tip `446781b3`. |
| 20 | `wave281-test-only-closeout-repair` | STALE | Git ancestry verified against main after PR #7. The deletion action is row 41. |
| 21 | `dev/wave281-continuation` | STALE | No advertised GitHub ref. No closing action applies. |
| 22 | Historical acceptance-gate branch | DAVID-GATED | Identify the exact retrievable source if its historical material is needed. Finish not defined in the record. |
| 23 | `codex/myfive-release-sql` | DAVID-GATED | Decide whether to provide an authorized retrievable source for the historical commit. Finish not defined in the record. |
| 24 | `codex/myfive-disposable-sql` | DAVID-GATED | Decide whether to provide an authorized retrievable source for the historical material. Finish not defined in the record. |
| 25 | `dev/faith-boost-schedule-preserved` | DAVID-GATED | Identify an authorized retrievable source as part of the Faith Boost checkpoint. Finish not defined in the record. |
| 26 | Line 79, lesson player sends samples instead of trusting browser percentages | DAVID-GATED | Define main-targeted sample tracking and reviewed integrated prerequisites. Finish not defined in the record. |
| 27 | Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks | DAVID-GATED | Define the main-targeted cap policy and promotion scope. Finish not defined in the record. |
| 28 | Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL | DAVID-GATED | Define the target database and migration scope. Finish not defined in the record. |
| 29 | Line 2031, public Auth handoffs bind access and refresh tokens to the same user and pin trusted redirects | DAVID-GATED | R2-L4 completed the branch correction at `65866d4405b5d58574ca364f84ee37b4a42f5c0d`, focused 1/1 and guarded 502 / 498 / 4 / 0. The only remaining step is a branch application to main, separately gated. |
| 30 | Line 2353, media progress interval evidence is bounded to the player contract | DAVID-GATED | Define main’s planned player/backend contract. Finish not defined in the record. |
| 31 | Main production audit remediation | DAVID-GATED | Define the dependency upgrade and verification scope for main, including Next outside its stated pin and the Zod major upgrade. Finish not defined in the record. |
| 32 | PR #6 failing unit suite | BUILD-NOW | R3-L3 verifies the published test/CI compatibility fix against the exact PR #6 source, including the 137 baseline failures and disposition of all skips. |
| 33 | PR #6 certification remainder | BUILD-NOW | R3-L2 and R3-L3 read back landed patches and stage-by-stage CI, and R3-L5 records certification state. Application approval is supplied for the exact commits in rows 35–36. |
| 34 | PR #4 advancement | BUILD-NOW | R3-L5 reconfirms PR #4 containment, retries authorized preflight and records hosted acceptance or the exact blocker, then publishes the decision and checklist package. |
| 35 | PR #6 dependency and SQL applications | BUILD-NOW | R3-L2 applies `e9372481`, then R3-L3 applies `b31300b4` to `dev/wave281-integrated-20261125` under the explicit approval. Verify each landed patch and read GitHub back. |
| 36 | PR #6 Linux test and CI application | BUILD-NOW | R3-L3 applies only `1acc0f34` after the ordered pair lands and is verified. Verify the landed patch and read GitHub back. |
| 37 | Delete `codex/wave281-regression` | DAVID-GATED | Owner must authorize deletion. Recheck its published tip and verified containment in the retained PR #6 source. |
| 38 | Delete `codex/wave281-regression-failures` | DAVID-GATED | Owner must authorize deletion. Recheck its published tip and ancestry in the retained PR #6 source. |
| 39 | Delete `feat/faith-boost-resource-20260913` | DAVID-GATED | Owner must authorize deletion. Recheck its published tip and ancestry in main. |
| 40 | Delete `feat/heart-for-lost-20260923` | DAVID-GATED | Owner must authorize deletion. Recheck its published tip and ancestry in main. |
| 41 | Delete `wave281-test-only-closeout-repair` | DAVID-GATED | Owner must authorize deletion. Recheck its published tip and ancestry in main. |

The Round 2 task transcript and the historical Mac per-test manifest remain record gaps. The pinned public records supply the 34 dispositions and the specific evidence cited for this handoff.
