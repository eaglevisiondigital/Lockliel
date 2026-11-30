# PR #6 certification checklist and disposition

Wave 281 on this line stands NOT CERTIFIED.

GitHub shows PR #6 open and draft, with its original title and with PR and source ref `dev/wave281-integrated-20261125` both at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. Main is `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. The dependency repair is the original commit. SQL replay repair `b31300b48f30bfc4f6feec487bd81de964faaea7` and test/CI fix `1acc0f342b02184f388a7c5231a29004d91661a3` remain off the PR source. R4-L3 checked their prepared copies `584942341a49e109dd98ecbb6ff720da4d61ee63` and `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` for parent order and patch equivalence. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [Prepared commit chain](https://github.com/eaglevisiondigital/Lockliel/compare/e93724814767dc8b59bcc6fa85f71cc9c251ef86...ade2ba1bcb876c0d11294e78b94bdf81c4b64b13)

## Certification checklist

Actions run `46339199348` is associated with the audit-only PR head. It checked out the synthetic merge `15aa05746e0c954053f9b6ad554e655707522e73`, whose full tree matches the source head. [Hosted run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job 141586564992](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job 141586565361](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

| Item | State | Evidence, cause or decision reference |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | GitHub's PR and source refs resolve to the original audit commit `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | Owner decision, [§ C, preview gate](#c-recommendation-and-owner-words). Netlify reported PR preview `6b0cdb04476a591442c77e2f` ready despite the commit marker. The existing title stays unchanged. |
| SQL replay repair and test/CI fix landed in order | FAIL | Both named patches are absent. R4-L3 can apply them in the approved order when the preview gate clears. |
| Hosted setup and dependencies | PASS | Run `46339199348`, build job `141586564992` shows `Run npm ci`, `Run npm run validate:netlify`, and `Run npm run lint:tooling` succeeded. SQL job `141586565361` installed PostgreSQL 17 successfully. |
| Hosted production dependency audit | PASS | Run `46339199348`, job `141586564992` printed `found 0 vulnerabilities`. R4-L2's fresh local command also exited 0 with `found 0 vulnerabilities`. [R4-L2 audit evidence](https://github.com/eaglevisiondigital/Lockliel/blob/ff6a79f9cb4f3df003f3f00aa3e5230e6c8b9cee/docs/coordination/ROUND_4_WAVE_281_AUDIT_CLOSEOUT.md) |
| Hosted SQL replay | FAIL | Run `46339199348`, job `141586565361`: `Passed 17 SQL test files.` followed by `Error: psql failed: ERROR:  Expected280 closed maintenance required` in `scripts/test-sql.mjs:151:3`, exit 1. The runner invokes the exact-280 operational scenario after applying migration 281. Exact-runtime local replay on the landed head reproduced the failure. The prepared candidate passed both scenarios at 280, then replayed 281 and passed all 17 SQL files, exit 0. R4-L3 owns the hosted rerun. |
| Hosted build | PASS | Run `46339199348`, job `141586564992`: `Compiled successfully in 13.5s`, `Generating static pages using 3 workers (38/38)` and `Form detection isolation: 5 exported HTML files updated.` |
| Hosted guarded unit suite | FAIL | Run `46339199348`, job `141586564992`: `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`, exit 1. The 140 grouped failures and staged repair are detailed below. R4-L3 owns the hosted rerun. |
| Hosted typecheck | FAIL | Run `46339199348`, job `141586564992`: `Run npm run typecheck` was `skipped` after unit failure. R4-L3 owns hosted verification after the unit stage. |
| Local build on the landed source | PASS | Node `22.23.5`, npm `10.9.9`, `npm run build` exit 0. R4-L3 recorded `Compiled successfully in 45s`, `38/38` static pages and `Form detection isolation: 5 exported HTML files updated.` |
| Local guarded units on the landed source | FAIL | `npm run test:unit` exit 1 with `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11`. The 137 historical platform/fixture cases persist on the landed head. R4-L3 owns verification after the approved patch lands. |
| Local typecheck on the landed source | PASS | `npm run typecheck` exit 0 with `Types generated successfully.` |
| Green hosted closeout and local build and units on the final repaired source | FAIL | Run `46339199348` concluded `failure`. The verified repaired source must land in order, then run the complete hosted workflow and local build and units on that source. R4-L2 owns the audit rerun and R4-L3 owns SQL, build, units and typecheck. |
| Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | R4-L5 can publish the committed certification record after the checklist passes. The current checklist records a failed certification. |

### Unit suite disposition

| Hosted count | Failure cause addressed by the prepared test/CI patch |
| ---: | --- |
| 128 | Fixture provenance, independent security, operator, Wave 10IR security and provision workflow cases require a real Linux `/private/tmp` parent. The prepared workflow provisions the parent while the existing fixture assertions continue to check private children. |
| 6 | Hosted member and provider cases, including a nested test, require the same parent. One copied synthetic launcher also needs the running Linux Node pin. The reviewed launcher keeps its original runtime pin. |
| 2 | Protected-input PTY cases selected Darwin-specific Python and Node paths. The patch selects platform Python and the running Node while retaining the terminal assertions. |
| 1 | The Linux runner cannot satisfy the pinned Darwin recovery launcher's exact fingerprint. The patch requires the precise fail-closed `RUNTIME_MISMATCH` on Linux and preserves the existing positive validation on Darwin. |
| 3 | The hosted shallow Git checkout omitted immutable history used by two My Five fixture checks and one retained-source audit. The prepared workflow uses full history. |

The original `1acc0f34` fix-state proof recorded 2,851 total, 2,840 passed, zero failed and 11 skipped. On the landed source, hosted run `46339199348` had 140 fewer passes and 140 more failures. R4-L3's fresh full-history local run at the same head had 137 fewer passes and 137 more failures. Both runs held total and skips steady. Full local history resolves the three checkout-specific failures. R4-L3 owns the other 137 cases pending application and hosted verification of `1acc0f34`. [Round 3 unit verification and grouping](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md)

R4-L3 ran the full guarded suite in a network-disabled Linux container on prepared candidate `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`, whose tree `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37` matches the original `1acc0f34` fix tree. With Node `22.23.5`, npm `10.9.9`, `en_US.UTF-8`, `/private/tmp` mode `1777` and full Git history, the run printed `# tests 2851`, `# pass 2840`, `# fail 0`, `# skipped 11`, matching the fix-state proof in all four counts. Build compiled in 49 seconds and generated 38/38 pages. Typecheck printed `Types generated successfully.` Build, guarded units and typecheck exited 0 on the prepared candidate. [R4-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md)

## A. What merging PR #6 would bring to main

**PARTIALLY CONTAINED.** The pre-audit comparison recorded four main-only commits, 172 source-only commits and 1,494 proposal paths. The current comparison returns `4 173` main-only and source-only commits and `1496 files changed, 254445 insertions(+), 792 deletions(-)`. Of those paths, 1,494 differ from main. The two matching files are `tests/my-lockliel-platform.test.mjs` and `docs/wave281-regression/FAILURES.md`, already carried by merged PR #7. [Pinned comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...e93724814767dc8b59bcc6fa85f71cc9c251ef86) · [PR #7](https://github.com/eaglevisiondigital/Lockliel/pull/7)

| Differing paths | Group | Content |
| ---: | --- | --- |
| 1,091 | Documentation | Wave, engineering, course and member evidence. |
| 110 | Tests | Course, member, My Five, provider and fixture coverage. |
| 86 | Scripts | Hosted member, provisioning, provider evidence, environment and acceptance tooling. |
| 52 | Supabase | SQL fixtures and seven migrations spanning course engine, authorization, trusted duration and My Five capacity. |
| 51 | Review | Review assets and prototypes. |
| 34 | Library | Readiness, member read models, course and faith journey logic. |
| 26 | Netlify | Course and member functions, guards and hosted adapters. |
| 25 | Components | Member, faith journey, share review and owner privacy UI. |
| 11 | App | My Lockliel routes and layouts. |
| 8 | Repository root | Configuration and engineering records plus the landed production dependency and lockfile changes. |

Main's separate guarded suite recorded 502 total, 497 passed, five failed and zero skipped. Applying the Round 2 Auth correction on its branch recorded 502 total, 498 passed, four failed and zero skipped. The current PR would bring the larger integrated suite. Its audit-only source ran 2,851 total, 2,700 passed, 140 failed and 11 skipped hosted and 2,851 total, 2,703 passed, 137 failed and 11 skipped locally. Merging the uncertified line makes main the uncertified line. Verify the resulting merged tree if David later authorizes a merge. [Main and Round 2 correction proof](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-round2-establishment.md#f-main-audit-and-guarded-suite) · [Round 2 Auth candidate](https://github.com/eaglevisiondigital/Lockliel/commit/65866d4405b5d58574ca364f84ee37b4a42f5c0d)

## B. What closing PR #6 unmerged would do

Closure would leave all 1,494 differing paths in the ten groups above outside main through this PR. Main would retain the byte-identical test and failure notes brought by PR #7. Closure would leave the integrated course, member and My Five work and the audit fix on the PR source branch. The two prepared applications would remain on their repair and evidence branches.

| Preserved branch | Evidence retained after closure |
| --- | --- |
| `dev/wave281-integrated-20261125` | The integrated line and landed audit fix `e9372481`. |
| [`codex/lockliel-advance-l2-audit-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/e93724814767dc8b59bcc6fa85f71cc9c251ef86) | Original audit repair `e9372481`, also on the PR source. |
| [`codex/wave281-sql-replay-repair-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/b31300b48f30bfc4f6feec487bd81de964faaea7) | Original SQL replay repair `b31300b4`. |
| [`codex/lockliel-round2-l2-audit-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/848f34c008d8efa8237b0151daa3686631e7f330) | Round 2 audit closeout evidence and prepared sequence. |
| [`codex/lockliel-round2-l3-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/d51ab42c019f1403c997ee5ea0ae4f704c76c658) | Original test/CI repair `1acc0f34` and Round 2 evidence. |
| [`codex/lockliel-round3-l2-audit`](https://github.com/eaglevisiondigital/Lockliel/tree/514d4a2caef216ba614038e31617585d91afe759) | Round 3 audit evidence and the automatic preview finding. |
| [`codex/lockliel-round3-l3-20261130`](https://github.com/eaglevisiondigital/Lockliel/tree/a2f8cefe139098cef2626c96e762e52744c34399) | Staged SQL and test/CI patches `58494234` and `ade2ba1b` plus Round 3 evidence. |
| `codex/lockliel-round4-l2` and `codex/lockliel-round4-l3` | Round 4 audit, SQL, unit, build and typecheck evidence. No beyond-scope application is proposed. |

## C. Recommendation and owner words

Recommendation. Keep PR #6 open as a draft pending the preview gate, the two approved applications and certification. The current hosted SQL and unit stages failed, its typecheck skipped, and closure would leave 1,494 differing paths outside main through this PR.

- Preview gate — Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title. David owns that decision. The Round 3 checklist considered a title marker, and the Round 3 closing decision kept the title unchanged. [Preview finding and final Round 3 decision](https://github.com/eaglevisiondigital/Lockliel/blob/a01aee61b1a4033da90c93e2c6f33c0d9e07b644/docs/wave281-advance/round3-consolidation.md#named-finding-for-david-automatic-deploy-preview-blocks-the-two-remaining-pr-6-pushes)
- Approved applications — R4-L3 verifies suppression, applies `b31300b4`, verifies the landed content and PR/source head, then applies `1acc0f34` and repeats the verification. The source pushes would trigger GitHub's PR workflow against the updated head. Their approvals already stand.
- Keep open — “Keep PR #6 open as a draft pending the approved applications and certification.”
- Merge — “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.”
- Close — “Close PR #6 unmerged.”

## D. Previously issued scope and deletion decisions

The following section reproduces R4-L1's issued text. [R4-L1 owner package](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-round3-establishment.md#e-verbatim-round-3-decision-package)

## E. Verbatim Round 3 decision package

Sections C and D below come from R3-L1's published package. Links and Round 4 checks follow those sections.

### C. Four main scope decisions

All four cases are in `tests/my-lockliel-platform.test.mjs`. The Round 2 sources give one scope direction for each case and leave the implementation choices undefined. Consequences below describe the decision’s effect on engineering scope, based on the recorded failing behavior. Each implementation remains gated until its scope is defined.

| Failure | Scope to define | Consequence of defining scope |
| --- | --- | --- |
| Line 79, lesson player sends samples instead of trusting browser percentages. Existing player fails the `/positionSeconds/` match. | “David must define the main-targeted sample tracking and reviewed integrated prerequisites.” | Establishes the target player/backend behavior and the reviewed pieces needed to replace main's browser-derived percentage and interval contract. |
| Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks. Main still contains the cap assertion's disallowed active-count behavior. | “David must define the main-targeted policy and promotion scope.” | Establishes which cap policy main should implement and what migration and application changes can be promoted while preserving ownership and revision checks. |
| Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL. Main fails the `/Array\.isArray\(body.answers\)/` match. | “David must define the target database and migration scope.” | Establishes the database and handler scope to review, including the course-engine migration expected by this test and absent from main. |
| Line 2353, media progress interval evidence is bounded to the player contract. Main still sends `coveredIntervals`. | “David must define main's planned player/backend contract.” | Establishes whether and how main should move beyond the legacy journey handler contract while retaining database bounds. |

Each row’s source says “Finish not defined in the record.” The historical five-failure set included a separate Auth test already repaired on `codex/lockliel-round2-l4` at `65866d4405b5d58574ca364f84ee37b4a42f5c0d`. Its application to main requires a separate decision for that candidate.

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

[Round 3 L1 verbatim source](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-decision-package.md#c-four-main-scope-decisions)

R3-L6's elaboration states, “The owner can define each listed scope for implementation or defer it. Deferral leaves the respective failure open on the verified main suite.” Concrete implementation alternatives and option-specific consequences beyond the recorded scope definition remain undefined. [R3-L6 package C and D](https://github.com/eaglevisiondigital/Lockliel/blob/a01aee61b1a4033da90c93e2c6f33c0d9e07b644/docs/wave281-advance/round3-consolidation.md#c-four-main-scope-decisions)

R3-L6 restated the reasons and owner actions in its David list.

| Inventory row | Reason | Exact owner word or decision |
| --- | --- | --- |
| 37 | Ref deletion changes shared state. The retained PR #6 source contains the pre-repair snapshot. | Authorize `git push origin --delete codex/wave281-regression` after a fresh tip and containment check. |
| 38 | Ref deletion changes shared state. The retained PR #6 source contains the cap regression correction and failure notes. | Authorize `git push origin --delete codex/wave281-regression-failures` after a fresh tip and containment check. |
| 39 | Ref deletion changes shared state. Main contains the Faith Boost feature ref. | Authorize `git push origin --delete feat/faith-boost-resource-20260913` after a fresh tip and containment check. |
| 40 | Ref deletion changes shared state. Main contains the Heart for the Lost feature ref. | Authorize `git push origin --delete feat/heart-for-lost-20260923` after a fresh tip and containment check. |
| 41 | Ref deletion changes shared state. Main contains the merged PR #7 source ref. | Authorize `git push origin --delete wave281-test-only-closeout-repair` after a fresh tip and containment check. |

Round 4 queried all five tips on GitHub, then repeated `git merge-base --is-ancestor` and counted commits outside each retained ref. All five tips match the listed SHAs. The first two are retained by the current PR #6 source, and the other three by current main. Each returned exit 0 and zero commits outside its retained ref. The separate Auth correction `65866d44` returned ancestry exit 1 and one commit outside main. [Auth correction](https://github.com/eaglevisiondigital/Lockliel/commit/65866d4405b5d58574ca364f84ee37b4a42f5c0d)
