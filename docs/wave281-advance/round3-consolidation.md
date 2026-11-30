# Lockliel Round 3 consolidation

LOCKLIEL remains **NOT LAUNCHED** and **HELD**. GitHub identifies the repository as **PUBLIC**. Main stayed at `c7883956d7d8fcf474f42d56c9fdce40e24749ae` and the published Netlify production deployment remained `6b0c5bec866855cab20b7ed2` at the R3-L2 readback. The approved PR #6 audit push automatically produced one Netlify Deploy Preview despite its commit marker. The round made no production release or launch change. [Repository](https://github.com/eaglevisiondigital/Lockliel) · [Audit and Deploy Preview evidence](https://github.com/eaglevisiondigital/Lockliel/blob/514d4a2caef216ba614038e31617585d91afe759/docs/coordination/ROUND_3_WAVE_281_AUDIT_CLOSEOUT.md#automatic-deploy-preview)

## Handoff evidence read back from GitHub

| Handoff | Branch | Commit and record |
| --- | --- | --- |
| R3-L1 | `codex/lockliel-round3-l1` | [251f020333ade1b57eb23059da53810861ed900a](https://github.com/eaglevisiondigital/Lockliel/tree/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance). Round 2 establishment, owner package and 41-row working inventory. |
| R3-L2 | `codex/lockliel-round3-l2-audit` | [514d4a2caef216ba614038e31617585d91afe759](https://github.com/eaglevisiondigital/Lockliel/blob/514d4a2caef216ba614038e31617585d91afe759/docs/coordination/ROUND_3_WAVE_281_AUDIT_CLOSEOUT.md). Original audit fix landed and passed the hosted audit. |
| R3-L3 | `codex/lockliel-round3-l3-20261130` | [a2f8cefe139098cef2626c96e762e52744c34399](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md). SQL and test/CI patch equivalence and passing isolated replay, build, units and typecheck. |
| R3-L4 | `codex/lockliel-round3-l4` | [ddba0df6badf5d4fd9c824cb23b297c30005e52e](https://github.com/eaglevisiondigital/Lockliel/blob/ddba0df6badf5d4fd9c824cb23b297c30005e52e/docs/wave281-advance/round3-l4-build-now.md). No BUILD-NOW items in R3-L4's partition. |
| R3-L5 | `codex/lockliel-round3-l5` | [06f3d7b83542d82b877cb26a1e3a7bea2576fd11](https://github.com/eaglevisiondigital/Lockliel/tree/06f3d7b83542d82b877cb26a1e3a7bea2576fd11/docs/wave281-advance). Both PR decisions, PR #4 hosted preflight and PR #6 certification checklist. |

PRs [#4](https://github.com/eaglevisiondigital/Lockliel/pull/4) and [#6](https://github.com/eaglevisiondigital/Lockliel/pull/6) remain open drafts. Their displayed heads match their GitHub source refs. Use the direct `refs/heads/main` readback for comparisons. The PR listing's recorded base SHA and PR #6 description refer to earlier snapshots.

## Platform state

The inventory IDs and classes match the [R3-L1 working inventory](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-working-inventory.md). Each row records its end-of-round disposition once. BUILD-NOW denotes the incoming classification.

| # | Item | Class | End-of-round disposition |
| ---: | --- | --- | --- |
| 1 | Main suite | DAVID-GATED | R3-L1 ran guarded `npm test` at main. Build generated 37/37 pages and isolated form detection in five HTML files. Suite exited 1 at 502 total, 497 passed, five failed, zero skipped. Rows 26–30 contain the five dispositions. |
| 2 | Main production audit | DAVID-GATED | R3-L1's clean install audit exited 1 with `9 vulnerabilities (3 moderate, 5 high, 1 critical)`: `@hookform/resolvers`, `ajv`, `ajv-formats`, `fast-uri`, `next`, `postcss`, `sharp`, `source-map-js` and `zod`. Round 2's earlier clean audit gave five. The cause of the difference remains unverified. Owner remediation decision in row 31. |
| 3 | PR #6 draft disposition | DAVID-GATED | R3-L5 confirmed open draft and **PARTIALLY CONTAINED**. Four commits only in main, 173 only on the source, 1,496 proposal paths and 1,494 final paths differing from main. Main has PR #7's two byte-identical test and failure-notes paths. Keep pending owner review, certification and disposition. |
| 4 | PR #6 production audit | BUILD-NOW | R3-L2 verified the audit landed as original commit `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. Hosted run `46339199348` printed `found 0 vulnerabilities`. Rerun on the final repaired head for certification. |
| 5 | PR #6 SQL replay | BUILD-NOW | R3-L3 isolated the hosted exit 1 after `Passed 17 SQL test files.` to the separate exact-280 readiness fixture running with ledger 281. Staged `584942341a49e109dd98ecbb6ff720da4d61ee63` passed both operational scenarios at 280, replayed 281 authoritative migrations and passed 17 SQL files in disposable PostgreSQL 17. Land and verify hosted SQL under row 35. |
| 6 | PR #6 post-application certification | BUILD-NOW | R3-L5 published the checklist. Wave 281 on this line stands **NOT CERTIFIED**. R3-L2 and R3-L3 still need the applied head, exact-head local build and units and fully passing hosted closeout. Publish the fresh certification record after those steps. |
| 7 | PR #4 draft disposition | DAVID-GATED | R3-L5 confirmed open draft at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`, **NOT SUPERSEDED**. Four commits only in main, 49 source-only commits and 404 differing paths across course, database, application, tooling and evidence groups. Pending owner disposition. |
| 8 | PR #4 hosted acceptance | DAVID-GATED | Historical Actions `37031925904` passed with 580/580 guarded units, typecheck, 280 migrations and 17/17 SQL files. Live isolated acceptance remains blocked before TLS or authentication. R3-L5 needs direct IPv6, strict TLS, scoped project and fixtures, independent artifact provenance and binding, and owner scope for the pinned candidate. |
| 9 | My Five uncapped | DAVID-GATED | Finish not defined in the record. David must define candidate completion and promotion scope, including migration 281. |
| 10 | Share Hope provisional 180-entry inventory | DAVID-GATED | Finish not defined in the record. David must identify the authoritative 180 entries and define acceptance. |
| 11 | Faith Boost priority 1 checkpoint | DAVID-GATED | Finish not defined in the record. David must identify a retrievable source for `08cd16a8` and define acceptance. |
| 12 | `main` | DAVID-GATED | GitHub readback `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. Every main merge requires a separate owner decision for its exact candidate. |
| 13 | `codex/wave281-regression` | STALE | GitHub tip `2e328aea`. It is retained by ancestry in the PR #6 source. Closing action is row 37. |
| 14 | `codex/wave281-regression-failures` | STALE | GitHub tip `ebc34a03`. It is retained by ancestry in the PR #6 source. Closing action is row 38. |
| 15 | `dev/wave281-integrated-20261125` | DAVID-GATED | Active PR #6 source and displayed head both `e9372481`. Retain pending owner disposition. Approved updates are rows 35–36. |
| 16 | `feat/faith-boost-resource-20260913` | STALE | GitHub tip `a6facdc5`. Main retains it by ancestry. Closing action is row 39. |
| 17 | `feat/heart-for-lost-20260923` | STALE | GitHub tip `e31be284`. Main retains it by ancestry. Closing action is row 40. |
| 18 | `lockliel-backend-v1` | DAVID-GATED | Active PR #4 source equals its displayed head `fa294f7d`. Retain pending owner disposition. |
| 19 | `wave281-closeout` | DAVID-GATED | GitHub tip `446781b3c4d8c39daefde8ae60667b423bd34a55`. David must decide how to preserve or archive its unique history before considering deletion. |
| 20 | `wave281-test-only-closeout-repair` | STALE | GitHub tip `1b5b8746`. Main retains it by ancestry after PR #7. Closing action is row 41. |
| 21 | `dev/wave281-continuation` | STALE | GitHub advertises no ref. No closing action applies. |
| 22 | Historical acceptance-gate branch | DAVID-GATED | Finish not defined in the record. David must identify the exact retrievable source if the historical material is needed. |
| 23 | `codex/myfive-release-sql` | DAVID-GATED | Finish not defined in the record. GitHub advertises no ref. David must decide whether to provide an authorized retrievable source for the historical commit. |
| 24 | `codex/myfive-disposable-sql` | DAVID-GATED | Finish not defined in the record. GitHub advertises no ref. David must decide whether to provide an authorized retrievable source for the historical material. |
| 25 | `dev/faith-boost-schedule-preserved` | DAVID-GATED | Finish not defined in the record. GitHub advertises no ref. David must identify an authorized retrievable source for the checkpoint. |
| 26 | Line 79, lesson player sends samples instead of trusting browser percentages | DAVID-GATED | Fails the `/positionSeconds/` match. David must define main-targeted sample tracking and reviewed integrated prerequisites. |
| 27 | Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks | DAVID-GATED | Main has the cap assertion's disallowed active-count behavior. David must define main's policy and promotion scope. |
| 28 | Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL | DAVID-GATED | Main fails the `Array.isArray(body.answers)` assertion. David must define the target database and migration scope. |
| 29 | Line 2031, public Auth handoffs bind access and refresh tokens to the same user and pin trusted redirects | DAVID-GATED | R3-L4 confirmed the Round 2 correction at `65866d4405b5d58574ca364f84ee37b4a42f5c0d`, focused 1/1 and 502 total, 498 passed, four failed, zero skipped. David controls explicit application from `codex/lockliel-round2-l4` to main. R3-L4 produced a record branch only. |
| 30 | Line 2353, media progress interval evidence is bounded to the player contract | DAVID-GATED | Main still sends `coveredIntervals`. David must define main's planned player/backend contract. |
| 31 | Main production audit remediation | DAVID-GATED | Finish not defined in the record. David must define the main dependency-upgrade and verification scope, including Next outside the current pin and the Zod major upgrade. |
| 32 | PR #6 failing unit suite | BUILD-NOW | R3-L3 dispositioned all 137 historical failures and three hosted shallow-checkout failures. Combined local candidate had 2,851 tests, 2,840 passed, zero failed and 11 skips, all reporting `Explicit installed official toolchain not supplied.` R3-L3 must apply the fix and verify the exact-head hosted unit run. |
| 33 | PR #6 certification remainder | BUILD-NOW | R3-L2 and R3-L3 verified the landed audit-only head, and R3-L5 recorded the failed closeout. R3-L2 and R3-L3 must verify the two outstanding applications, exact-head local build/units and all hosted stages, then publish the fresh certification record. |
| 34 | PR #4 advancement | BUILD-NOW | R3-L5 completed re-verification, retried preflight and published the PR decision and evidence. IPv6 DNS returned `Temporary failure in name resolution`, route and port 5432 returned `Network is unreachable`, and the isolated project was absent from connector visibility. Row 8 carries the protected hosted remainder. |
| 35 | PR #6 dependency and SQL applications | BUILD-NOW | R3-L2 landed and verified `e9372481`. R3-L3 must apply original `b31300b4` as verified staged `58494234` after an authorized, verified way to suppress PR previews is available. See the named preview finding. |
| 36 | PR #6 Linux test and CI application | BUILD-NOW | R3-L3 verified original `1acc0f34` as staged `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`. R3-L3 must apply it only after SQL lands and is verified and an authorized, verified PR preview guard is active. |
| 37 | Delete `codex/wave281-regression` | DAVID-GATED | Prepared. David must authorize this specific source-snapshot ref deletion after a fresh tip and ancestry check. |
| 38 | Delete `codex/wave281-regression-failures` | DAVID-GATED | Prepared. David must authorize this specific My Five failure-record ref deletion after a fresh tip and ancestry check. |
| 39 | Delete `feat/faith-boost-resource-20260913` | DAVID-GATED | Prepared. David must authorize this specific historical Faith Boost ref deletion after a fresh tip and ancestry check. |
| 40 | Delete `feat/heart-for-lost-20260923` | DAVID-GATED | Prepared. David must authorize this specific historical Heart for the Lost ref deletion after a fresh tip and ancestry check. |
| 41 | Delete `wave281-test-only-closeout-repair` | DAVID-GATED | Prepared. David must authorize this specific merged PR #7 source ref deletion after a fresh tip and ancestry check. |
| Gap 1 | Round 2 task transcript | RECORD GAP | R3-L1 verified all six public Round 2 heads. The workspace and connected tools did not supply the complete archived task transcript. The pinned records and hosted logs support the stated results. |
| Gap 2 | Historical Mac per-test outcome manifest | RECORD GAP | R3-L1 established the historical totals and five named main failures from the pinned records. The individual Mac-local outcome manifest remains unavailable. Recover only from an authorized archival source if needed. |
| Gap 3 | Four main scope decisions | RECORD GAP | Round 2's recovered records give David a scope direction per test. The specific implementation alternatives and the consequence of each alternative remain undefined. Section C describes each immediate scope choice and names the missing detail. |
| Launch | LOCKLIEL | HELD | NOT LAUNCHED. GitHub repo PUBLIC. The audit push triggered a nonproduction preview. No production release or launch occurred. |

### Hosted certification evidence for rows 4–6 and 32–33

| Stage | Result on the audit-only GitHub head `e9372481` |
| --- | --- |
| Setup and dependencies | PASS. Checkout, Node setup, `npm ci`, `npm run validate:netlify` and `npm run lint:tooling` succeeded. SQL job installed PostgreSQL 17. |
| Production audit | PASS. `found 0 vulnerabilities`. Starting run `45723545735` had `5 vulnerabilities (1 moderate, 3 high, 1 critical)`. |
| Build | PASS. `Compiled successfully in 13.5s`, `Generating static pages using 3 workers (38/38)` and five exported form-isolation updates. |
| Guarded units | FAIL. `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`, exit 1. |
| Typecheck | FAIL. Stage was skipped after unit failure. |
| SQL | FAIL. `Passed 17 SQL test files.` preceded `Error: psql failed: ERROR:  Expected280 closed maintenance required` and exit 1. |
| Remaining applications and exact-head local evidence | FAIL. The staged SQL and test/CI patches passed local verification. PR #6 remains on the audit-only source. |
| Full hosted closeout and fresh certification | FAIL. The workflow concluded `failure`. The final verified source, exact-head local results and green hosted closeout are needed before fresh certification. |

[Hosted run 46339199348](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job 141586564992](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job 141586565361](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361) · [Starting run 45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) · [R3-L5 certification evidence](https://github.com/eaglevisiondigital/Lockliel/blob/06f3d7b83542d82b877cb26a1e3a7bea2576fd11/docs/wave281-advance/round3-pr6-certification-and-decisions.md)

The Round 2 full-clone baseline failed 137 cases. A missing real Linux `/private/tmp` parent accounts for 128 fixture tests and six hosted member or provider tests. One synthetic launcher in the latter group also needed the running Node pin. Two PTY cases used platform-specific executable paths and one launcher test expected Darwin's exact fingerprint on Linux. The audit-only hosted shallow checkout adds two My Five immutable Git object failures and one retained-source audit failure. Round 3's Linux combined candidate had 2,851 tests, 2,840 passed, zero failed, 11 optional-toolchain skips and exit 0, with build and typecheck also exiting 0. The separate disposable SQL replay passed both scenarios at 280, completed all 281 migrations and passed all 17 files. [R3-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md)

R3-L5 recommends keeping each PR open as a draft. Closing #4 would leave 404 differing course-engine, Supabase, tests, Netlify, app, scripts, library and documentation/configuration paths outside main through that PR. Closing #6 would leave 1,494 differing integration paths outside main through #6, including the production audit repair. Its original and staged work remain retrievable from their repair and evidence branches. Merging PR #6 at its audit-only head would make main the uncertified line. The eventual merged tree needs its own verification. [PR #4 package](https://github.com/eaglevisiondigital/Lockliel/blob/06f3d7b83542d82b877cb26a1e3a7bea2576fd11/docs/wave281-advance/round3-pr4-hosted-acceptance.md) · [PR #6 package and repair-branch retention](https://github.com/eaglevisiondigital/Lockliel/blob/06f3d7b83542d82b877cb26a1e3a7bea2576fd11/docs/wave281-advance/round3-pr6-certification-and-decisions.md)

### Named finding for David. Automatic Deploy Preview blocks the two remaining PR #6 pushes

Netlify reported Deploy Preview `6b0cdb04476a591442c77e2f` ready for `e9372481` after the approved audit push. The audit commit already contained `[skip netlify]`. Netlify applies commit markers to branch and production deploys and documents a PR-title marker for Deploy Previews. The title edit was declined. R3-L6 confirmed the title remains unchanged and that the SQL and test/CI commits are still absent from the source. Further source pushes risk another automatic deploy under the standing no-deploy gate. A permitted and verified preview-suppression mechanism or revised scope would clear this blocker. The approvals for the exact patches stand. [R3-L2 preview evidence](https://github.com/eaglevisiondigital/Lockliel/blob/514d4a2caef216ba614038e31617585d91afe759/docs/coordination/ROUND_3_WAVE_281_AUDIT_CLOSEOUT.md#automatic-deploy-preview) · [Netlify skip behavior](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/#skip-a-deploy)

## Full owner decision package

### A. Approved audit and SQL application
The approval statement carried from the earlier decision is “approve cherry-pick of e9372481 then b31300b4 onto PR #6 source (then verification + green hosted CI + fresh certification record).” The target is `dev/wave281-integrated-20261125`, the source of PR #6. The order is:

1. `e93724814767dc8b59bcc6fa85f71cc9c251ef86` brings the production dependency audit repair.
2. `b31300b48f30bfc4f6feec487bd81de964faaea7` moves the two migration-280 fixture checks to their exact checkpoint before migration 281.

Compare each landed patch with its original and read the resulting PR head directly from GitHub. Follow the exact-head hosted closeout, verify local build and units, then publish the fresh certification record once the required evidence passes. The application authority covers only the designated patches on the named source branch. A PR merge, launch, closure, deletion or any other shared-state action is outside that authority.

**Round 3 application state.** GitHub read back the original audit commit as the PR head and source tip. R3-L3 matched the original SQL patch and staged `584942341a49e109dd98ecbb6ff720da4d61ee63`, which remains off PR #6. The original SQL runner used a populated ledger of 281 before executing the two exact-280 operational scenarios. The repair runs those scenarios at migration 280, applies migration 281 afterward, then runs all 17 SQL files. R3-L3 verified this sequence in disposable PostgreSQL 17. [R3-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md)

### B. Approved test and CI application
After the approved audit and replay pair is landed and verified in order, apply only [1acc0f342b02184f388a7c5231a29004d91661a3](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) to that resulting PR #6 source. Round 2 L3’s following documentation commit stays on its handoff branch.

| File | Consequence |
| --- | --- |
| `.github/workflows/lockliel-preview-check.yml` | Full Git history resolves the immutable fixture baseline. The build job provisions the Linux temporary fixture parent and UTF-8 locale before units. |
| `tests/fixture-provision-protected-input.test.mjs` | Tests use platform Python and the current Node executable. Synthetic hidden-input and terminal-restoration checks run on Linux as well as Darwin. |
| `tests/member-hosted-wave10im-security.test.mjs` | The copied synthetic launcher seals the current Linux runner. The reviewed launcher retains its original runtime pin. |
| `tests/member_hosted_recovery_launcher_test.py` | Linux must return the precise `RUNTIME_MISMATCH` from the pinned Darwin launcher and Darwin must still validate the exact reviewed fingerprint. |

Round 2’s post-fix guarded suite exited 0 with 2,851 tests, 2,840 passed, zero failed and 11 optional-toolchain skips. After the three applications, the expected exact-head hosted result is a passing dependency audit, build, guarded units and typecheck, plus the SQL job completing checkpoint 280, applying migration 281 and passing its 17 SQL files. Certification requires those results on GitHub and the source-pinned local evidence.

**Round 3 application state.** GitHub carries the patch-equivalent staged `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` immediately after the staged SQL repair on R3-L3's branch. Applying it to PR #6 remains blocked by the same preview finding. The staged candidate reproduced the local 2,851 / 2,840 / 0 / 11 result, with build and typecheck also passing. [R3-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md)

### C. Four main scope decisions
All four cases are in `tests/my-lockliel-platform.test.mjs`. The Round 2 sources give one scope direction for each case and leave the implementation choices undefined. Consequences below describe the decision’s effect on engineering scope, based on the recorded failing behavior. Each implementation remains gated until its scope is defined.

| Failure | Scope to define | Consequence of defining scope |
| --- | --- | --- |
| Line 79, lesson player sends samples instead of trusting browser percentages. Existing player fails the `/positionSeconds/` match. | “David must define the main-targeted sample tracking and reviewed integrated prerequisites.” | Establishes the target player/backend behavior and the reviewed pieces needed to replace main's browser-derived percentage and interval contract. |
| Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks. Main still contains the cap assertion's disallowed active-count behavior. | “David must define the main-targeted policy and promotion scope.” | Establishes which cap policy main should implement and what migration and application changes can be promoted while preserving ownership and revision checks. |
| Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL. Main fails the `/Array\.isArray\(body.answers\)/` match. | “David must define the target database and migration scope.” | Establishes the database and handler scope to review, including the course-engine migration expected by this test and absent from main. |
| Line 2353, media progress interval evidence is bounded to the player contract. Main still sends `coveredIntervals`. | “David must define main's planned player/backend contract.” | Establishes whether and how main should move beyond the legacy journey handler contract while retaining database bounds. |

Each row’s source says “Finish not defined in the record.” The historical five-failure set included a separate Auth test already repaired on `codex/lockliel-round2-l4` at `65866d4405b5d58574ca364f84ee37b4a42f5c0d`. Its application to main requires a separate decision for that candidate.

The owner can define each listed scope for implementation or defer it. Deferral leaves the respective failure open on the verified main suite. **Record gap.** The pinned sources supply no concrete implementation alternatives or option-specific consequences beyond those described above. For line 79 the missing alternatives are the sample-tracking contract and prerequisites. For line 580 they are the specific cap policy and promotion candidates. For line 1714 they are the target database and migration/handler package. For line 2353 they are the target player/backend contract and its integration scope. [Round 2 scope establishment](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-round2-establishment.md#a-the-four-main-scope-decisions)

### D. Five proposed branch deletions
The GitHub ref tips below were checked during this handoff. `git merge-base --is-ancestor` returned 0 for each row against its retained ref, using main at `c7883956d7d8` and the intermediate PR #6 source at `e93724814767`. Round 2’s equality test for `codex/wave281-regression` was valid at `2e328aea`. After the audit lands, the earlier ref is retained by ancestry. The candidate has zero commits outside its retained ref.

| Branch and verified tip | What it holds | What deletion loses | Separate owner step after verifying the tip and containment |
| --- | --- | --- | --- |
| `codex/wave281-regression` at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` | Integrated Wave 281 and the My Five test correction. | This name for the pre-repair snapshot. The PR #6 source retains all commits. | `git push origin --delete codex/wave281-regression` |
| `codex/wave281-regression-failures` at `ebc34a036266422aa3fd1a09ed9dd319f0c959ff` | My Five cap regression test correction and its failure notes. | This named record branch. The PR #6 source retains all commits. | `git push origin --delete codex/wave281-regression-failures` |
| `feat/faith-boost-resource-20260913` at `a6facdc53c8046a07db7b7ec60f69e31ba533c71` | Faith Boost feature history through the same-origin preview-registration correction and test. | This historical feature ref. Main retains all commits. | `git push origin --delete feat/faith-boost-resource-20260913` |
| `feat/heart-for-lost-20260923` at `e31be2846578d97eaf32b8a9f49a99303116e5b5` | A Heart for the Lost coming-soon page, signup and cover assets. | This historical feature ref. Main retains all commits. | `git push origin --delete feat/heart-for-lost-20260923` |
| `wave281-test-only-closeout-repair` at `1b5b8746d737270d2e3af18538b79bc984600c57` | PR #7’s test-only correction and failure notes. | The merged PR’s source ref. Main retains all commits through `c7883956`. | `git push origin --delete wave281-test-only-closeout-repair` |

The deletions await separate approval. The currently absent `dev/wave281-continuation` ref has no deletion step. The published `wave281-closeout` ref sits outside main and has a separate preservation decision.

R3-L6 read back all five tips as listed, repeated each ancestry check successfully, and measured zero commits outside each retained ref. The deletion authorizations remain open.

## David list

The patch approvals in A and B are established in the supplied Round 3 decision record. The SQL and test/CI applications remain blocked by the same preview finding. The PR-title edit was declined and the title stays unchanged.

| Inventory row | Reason | Exact owner word or decision |
| --- | --- | --- |
| 35 | Audit and SQL applications were separately authorized. Audit is landed, SQL is staged. | Approval already recorded as “approve cherry-pick of e9372481 then b31300b4 onto PR #6 source (then verification + green hosted CI + fresh certification record).” |
| 36 | The test and CI fix was separately authorized and is staged. It follows the verified SQL application. | Approval already recorded for applying only `1acc0f34` to the resulting PR #6 source. |
| 35–36 | The automatic preview bypassed the audit commit marker. The title edit was declined. | Carry the named finding. An authorized, verified way to suppress PR previews or revised scope would allow the two approved pushes. |
| 3, 15 | PR #6 is PARTIALLY CONTAINED and uncertified. Its active source preserves the integrated work and landed audit repair. | “Keep PR #6 open as a draft pending the approved applications and certification.” |
| 3, 12, 15 | PR #6 merge changes main. | “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.” |
| 3, 15 | PR #6 closure changes shared state and leaves 1,494 differing paths outside main through #6. | “Close PR #6 unmerged.” |
| 7, 18 | PR #4 is NOT SUPERSEDED. Its source holds 404 differing paths and isolated hosted acceptance remains pending. | “Keep PR #4 open as a draft pending isolated hosted acceptance.” |
| 8 | Protected isolated acceptance requires verified connectivity and binding, scoped project access and synthetic identities. | “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.” |
| 7, 12, 18 | PR #4 merge changes main. | “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.” |
| 7, 18 | PR #4 closure changes shared state and leaves 404 differing paths outside main through #4. | “Close PR #4 unmerged.” |
| 1, 26 | Main lesson player sample tracking, undefined finish. | “David must define the main-targeted sample tracking and reviewed integrated prerequisites.” |
| 1, 27 | Main My Five cap policy, undefined finish. | “David must define the main-targeted policy and promotion scope.” |
| 1, 28 | Main PostgreSQL text/JSON payload bounds, undefined finish. | “David must define the target database and migration scope.” |
| 1, 30 | Main media progress, undefined finish. | “David must define main's planned player/backend contract.” |
| 1, 12, 29 | The main Auth correction passes in the Round 2 repair branch and any main application is separately gated. R3-L4 has no code repair branch. | “Authorize applying the single Auth test correction `65866d4405b5d58574ca364f84ee37b4a42f5c0d` from `codex/lockliel-round2-l4` to main after exact-candidate review.” |
| 2, 31 | Main audit remediation finish is undefined. | Define and approve the main dependency-upgrade and verification scope, including Next beyond the current pin and the Zod major upgrade. |
| 9 | My Five uncapped candidate completion is undefined. | Define the completion and promotion scope for uncapped My Five, including migration 281. |
| 10 | Share Hope's authoritative 180 entries and acceptance are undefined. | Identify the authoritative list of 180 entries and define acceptance. |
| 11 | Faith Boost priority 1 checkpoint source and acceptance are undefined. | Identify a retrievable source for `08cd16a8` and define acceptance. |
| 19 | `wave281-closeout` retains unique history outside main. | Decide whether to preserve or archive `wave281-closeout` before considering any deletion. |
| 22 | Historical acceptance-gate branch finish and exact ref are undefined. | Identify an authorized, retrievable source if the historical material is needed. |
| 23 | Historical My Five release SQL finish and published source are undefined. | Decide whether to provide an authorized, retrievable source for the historical `codex/myfive-release-sql` commit. |
| 24 | Historical My Five disposable SQL finish and published source are undefined. | Decide whether to provide an authorized, retrievable source for the historical `codex/myfive-disposable-sql` material. |
| 25 | Faith Boost preserved schedule finish and published source are undefined. | Identify an authorized, retrievable source for the `dev/faith-boost-schedule-preserved` checkpoint. |
| 37 | Ref deletion changes shared state. The retained PR #6 source contains the pre-repair snapshot. | Authorize `git push origin --delete codex/wave281-regression` after a fresh tip and containment check. |
| 38 | Ref deletion changes shared state. The retained PR #6 source contains the cap regression correction and failure notes. | Authorize `git push origin --delete codex/wave281-regression-failures` after a fresh tip and containment check. |
| 39 | Ref deletion changes shared state. Main contains the Faith Boost feature ref. | Authorize `git push origin --delete feat/faith-boost-resource-20260913` after a fresh tip and containment check. |
| 40 | Ref deletion changes shared state. Main contains the Heart for the Lost feature ref. | Authorize `git push origin --delete feat/heart-for-lost-20260923` after a fresh tip and containment check. |
| 41 | Ref deletion changes shared state. Main contains the merged PR #7 source ref. | Authorize `git push origin --delete wave281-test-only-closeout-repair` after a fresh tip and containment check. |

The archival transcript and Mac per-test manifest remain gaps. A retrievable authorized archive would supply the missing records if the owner needs them. The concrete implementation alternatives for the four main tests await definition as stated in C. Launch remains held.

## Round statement

The approved audit repair reached PR #6 and GitHub Actions found zero vulnerabilities there. The staged SQL and Linux test/CI repairs passed disposable PostgreSQL and local Linux verification. Hosted SQL and units still fail on the current PR head, and exact-head certification awaits the two approved applications, green verification and a fresh record. PR #4 remains open pending isolated acceptance. The PR-title edit was declined, leaving the two PR #6 pushes blocked under the no-deploy gate. David's outstanding decisions cover both PR dispositions, the main Auth correction and four implementation scopes, main audit scope, five prepared ref deletions, and the other undefined finishes above. LOCKLIEL remains held and unlaunched.
