# Round 5 PR #6 certification checklist and decisions

**Wave 281 on this line stands NOT CERTIFIED.** GitHub reports PR #6 as an open draft and both the PR head and `dev/wave281-integrated-20261125` as `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The audit repair is landed. The prepared SQL and test/CI applications remain held by the automatic Deploy Preview gate. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [R5-L1 establishment](https://github.com/eaglevisiondigital/Lockliel/blob/a69dacc8ccdcbb50a57d697fa64ec6bf1419c34a/docs/wave281-advance/round5-round4-establishment.md)

## Certification checklist

The checklist retains all 14 labels and their order from the recovered Round 4 record. Its states reconcile to six PASS, seven FAIL and one DAVID-DECISION. Each hosted quote refers to run `46339199348` on the audit-only PR head. The workflow checked out synthetic merge `15aa05746e0c954053f9b6ad554e655707522e73`, whose complete tree equals the landed source. GitHub run and job states were read back in Round 5. [Round 4 checklist as established](https://github.com/eaglevisiondigital/Lockliel/blob/a69dacc8ccdcbb50a57d697fa64ec6bf1419c34a/docs/wave281-advance/round5-round4-establishment.md#certification-checklist) · [Hosted run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Hosted build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [Hosted SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

| Item | State | Evidence, cause or decision reference |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | Round 5 verified both GitHub refs at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`, the original landed repair, whose complete tree `cfe6286762faebc0c51a29f9d299e21150d10397` matches the hosted checkout and the repair branch. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | David owns the authorization in [the standalone decision](#preview-suppression-for-the-two-remaining-approved-pushes). Netlify returned `ready`, `deploy-preview`, and exact audit SHA for preview `6b0cdb04476a591442c77e2f`, which was created despite `[skip netlify]`. |
| SQL replay repair and test/CI fix landed in order | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Both prepared patches remain absent from the landed head. The previous source push started a ready preview despite its marker, and a permitted suppression control is still unverified. R5-L3 owns applying and reading back the SQL and test/CI fast-forwards in that order once suppression is authorized and verified. |
| Hosted setup and dependencies | PASS | Round 5 readback of run `46339199348` returned `success` for `Run npm ci`, `Run npm run validate:netlify`, and `Run npm run lint:tooling` in build job `141586564992` and `Install PostgreSQL 17 from the official PostgreSQL repository` in SQL job `141586565361`. These jobs belong to the historical landed-head run. |
| Hosted production dependency audit | PASS | Round 5 re-read `Production dependency audit=success` and quoted `found 0 vulnerabilities` in run `46339199348`, job `141586564992`. R5-L2's fresh local `npm audit --omit=dev --audit-level=high` under Node 22.23.5 and npm 10.9.9 exited 0 with `found 0 vulnerabilities`. |
| Hosted SQL replay | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. In run `46339199348`, job `141586565361`, `Passed 17 SQL test files.` preceded `Error: psql failed: ERROR:  Expected280 closed maintenance required` at `scripts/test-sql.mjs:151:3`, exit 1. The runner gives the exact-280 fixture the 281-entry ledger. R5-L3 reproduced the failure locally, passed both operational checks and all 17 SQL files on the staged candidate, and owns hosted verification on the updated head. |
| Hosted build | PASS | Round 5 readback confirmed `Build=success` in run `46339199348`, job `141586564992`. Its historical log reported `Compiled successfully in 13.5s`, `Generating static pages using 3 workers (38/38)` and `Form detection isolation: 5 exported HTML files updated.` |
| Hosted guarded unit suite | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348`, job `141586564992`, exited 1 at `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`. Groups were 128 missing fixture parent, six related fixture/runtime cases, two hard-coded PTY executable paths, one Darwin runtime assertion on Linux, and three missing Git objects in shallow checkout. R5-L3 owns the green hosted rerun after application. |
| Hosted typecheck | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348`, job `141586564992`, returned `Run npm run typecheck=skipped` following the failing guarded-unit step. R5-L3 owns the hosted typecheck readback on the updated head. |
| Local build on the landed source | PASS | Round 5 `npm run build` exited 0 with `Compiled successfully in 29.2s`, `38/38` static pages and `Form detection isolation: 5 exported HTML files updated.` Node 22.23.5 and npm 10.9.9. |
| Local guarded units on the landed source | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Round 5 `npm run test:unit` exited 1 at `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11`. Full Git history resolves the three checkout-dependent failures. The four environment, fixture and platform groups account for the remaining 137. R5-L3 owns a green local run on the updated source. |
| Local typecheck on the landed source | PASS | Round 5 `npm run typecheck` exited 0 and printed `Types generated successfully`. |
| Green hosted closeout and local build and units on the final repaired source | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348` concluded `failure`, and the preview gate holds the exact repaired source off the PR branch. R5-L3 owns the final-head SQL, build, units and typecheck evidence. R5-L2 owns the final-head hosted audit evidence. |
| Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Hosted SQL and units failed, hosted typecheck was skipped and the exact final repaired head remains unlanded. R5-L5 owns publishing the certification record once all required local and hosted evidence passes. |

The fresh staged run pinned `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`, with the SQL application before the test/CI application on the landed audit repair. It returned unit totals `2851 / 2840 / 0 / 11` in total/pass/fail/skip order, matching the Round 2 fix proof and the Round 4 staged reading. It passed both exact-280 operational checks and 17 SQL test files after replaying 281 migrations, generated `38/38` static pages and printed `Types generated successfully`. Each of the 11 skips was `Explicit installed official toolchain not supplied.` This evidence applies to the staged candidate. [R5-L2 audit evidence](https://github.com/eaglevisiondigital/Lockliel/blob/e9b682c5a412c16f8d0f4075b27c84a21d578856/docs/wave281-advance/round5-pr6-audit.md) · [R5-L3 verification and carried register](https://github.com/eaglevisiondigital/Lockliel/blob/ae219a9fd96910d1baaa6dcd9b7bb1b9a04e03fb/docs/coordination/round5-l3-wave281-verification.md)

## Preview suppression for the two remaining approved pushes

### The decision

Decide whether to authorize a verified way to suppress Netlify Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title, or keep both updates on hold.

### The options

- Authorize a verified Netlify suppression mechanism for those two pushes while preserving the current PR title.
- Continue holding both approved PR #6 source updates.

### The consequence of each option

- Authorize suppression. The engineer verifies the permitted control before R5-L3 applies the staged SQL fix and then the staged test/CI fix, checking each GitHub head and patch. Certification still depends on passing hosted and local evidence from the exact repaired head. No specific permitted control or technical implementation owner has been established.
- Continue the hold. Both fixes stay staged, avoiding another automatic preview from a source push. PR #6 remains an open draft at the audit-only head, with the repaired-head run and certification still pending.

### The recommendation

Authorize suppression when a permitted control can be verified. Keep both source pushes on hold until verification. The prior push created a ready preview despite `[skip netlify]`, and the staged candidate passed the required local replay, build, unit and typecheck checks.

### The exact word

- Authorize · “Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title.”
- Hold · “Keep both approved PR #6 source updates on hold.” (Proposed response wording for continuing the recorded hold.)

The Round 3 record recognizes revised scope as a category. It supplies no exact revised authorization, supported control or implementation owner. The title ruling remains settled. [Established decision and gaps](https://github.com/eaglevisiondigital/Lockliel/blob/a69dacc8ccdcbb50a57d697fa64ec6bf1419c34a/docs/wave281-advance/round5-round4-establishment.md#single-decision-in-its-round-4-form) · [Recorded Deploy Preview](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f)

## A. What merging PR #6 into main would do

**PARTIALLY CONTAINED.** The pre-audit comparison recorded four main-only commits, 172 source-only commits and 1,494 proposal paths. The Round 5 comparison of `c7883956d7d8fcf474f42d56c9fdce40e24749ae` and `e93724814767dc8b59bcc6fa85f71cc9c251ef86` returned `4 173` commits and `1496 files changed, 254445 insertions(+), 792 deletions(-)`. Exactly 1,494 proposal paths differ from main. Main already has byte-identical versions of `tests/my-lockliel-platform.test.mjs` and `docs/wave281-regression/FAILURES.md` through PR #7. [Pinned comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...e93724814767dc8b59bcc6fa85f71cc9c251ef86)

| Differing paths | Group | What a merge would bring to main |
| ---: | --- | --- |
| 1,091 | Documentation | Wave, engineering, course and member evidence. |
| 110 | Tests | Course, member, My Five, provider and fixture coverage. |
| 86 | Scripts | Hosted member, provisioning, provider evidence, environment and acceptance tooling. |
| 52 | Supabase | SQL fixtures and seven migrations for the course engine, authorization, trusted duration and My Five capacity. |
| 51 | Review | Review assets and prototypes. |
| 34 | Library | Readiness, member read models, course and faith journey logic. |
| 26 | Netlify | Course and member functions, guards and hosted adapters. |
| 25 | Components | Member, faith journey, share review and owner privacy UI. |
| 11 | App | My Lockliel routes and layouts. |
| 8 | Repository root | Configuration and engineering records plus the landed production dependencies and lockfile. |

Main's carried guarded run was `502 / 497 / 5 / 0` in total/pass/fail/skip order. The separate Auth correction at `65866d44` produced `502 / 498 / 4 / 0`. PR #6's larger integrated suite logged `2851 / 2700 / 140 / 11` on hosted CI, and the fresh full-history local run at the same landed tree returned `2851 / 2703 / 137 / 11`. Merging the uncertified line makes main the uncertified line. [Main baseline and Auth correction](https://github.com/eaglevisiondigital/Lockliel/blob/a69dacc8ccdcbb50a57d697fa64ec6bf1419c34a/docs/wave281-advance/round5-round4-establishment.md#h-main-audit-and-round-4-inventory-end-states) · [R5-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/ae219a9fd96910d1baaa6dcd9b7bb1b9a04e03fb/docs/coordination/round5-l3-wave281-verification.md)

## B. What closing PR #6 unmerged would do

Closure would leave the 1,494 paths across the ten groups above outside main through PR #6. Main would retain the two matching PR #7 test and documentation paths. The active source and retained repair branches preserve the integrated and prepared work. [Round 4 retention analysis](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#b-what-closing-pr-6-unmerged-would-do)

| Branch | Retained evidence or content |
| --- | --- |
| `dev/wave281-integrated-20261125` | Integrated work and landed audit repair `e9372481`. |
| `codex/lockliel-advance-l2-audit-20261129` | Original audit repair `e9372481`, also present on the PR source. |
| `codex/wave281-sql-replay-repair-20261129` | Original SQL repair `b31300b4`, still absent from the PR source. |
| `codex/lockliel-round2-l2-audit-20261129` | Round 2 audit evidence and prepared sequence. |
| `codex/lockliel-round2-l3-20261129` | Original test/CI fix `1acc0f34`, still absent from the PR source, and Round 2 evidence. |
| `codex/lockliel-round3-l2-audit` | Round 3 audit evidence and automatic preview finding. |
| `codex/lockliel-round3-l3-20261130` | Prepared ordered applications `58494234` and `ade2ba1b`, with verification. |
| `codex/lockliel-round4-l2` and `codex/lockliel-round4-l3` | Round 4 audit, SQL, units, build and typecheck evidence. |
| `codex/lockliel-round5-l2` and `codex/lockliel-round5-l3` | Fresh landed and candidate evidence. The handoffs identified no further fix requiring an application. |

## C. Recommendation and owner words

Keep PR #6 open as a draft pending verified preview suppression, the two approved applications and exact-head certification. Its landed hosted SQL and unit stages failed and hosted typecheck was skipped. Closure leaves 1,494 differing paths outside main through PR #6.

R5-L3 owns the still-approved source updates after the engineer verifies a permitted suppression mechanism authorized by David. Fast-forward to `584942341a49e109dd98ecbb6ff720da4d61ee63`, verify the GitHub source ref, PR head and patch, then fast-forward to `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` and repeat those checks. The PR synchronize event is expected to run the existing workflow on the updated state. R5-L2 owns the hosted audit readback and R5-L3 owns the other hosted stages and exact-head local validation. [R5-L3 application evidence](https://github.com/eaglevisiondigital/Lockliel/blob/ae219a9fd96910d1baaa6dcd9b7bb1b9a04e03fb/docs/coordination/round5-l3-wave281-verification.md#prepared-applications-and-certification-remainders)

- Keep open · “Keep PR #6 open as a draft pending the approved applications and certification.”
- Merge · “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.”
- Close · “Close PR #6 unmerged.”

## D. Verbatim scope and deletion package

The following text preserves the four established scope decisions and the five branch deletions from R5-L1. [R5-L1 package and fresh retention checks](https://github.com/eaglevisiondigital/Lockliel/blob/a69dacc8ccdcbb50a57d697fa64ec6bf1419c34a/docs/wave281-advance/round5-round4-establishment.md#f-round-4-decision-package)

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

The Round 5 evidence confirms that the first two refs are retained by the PR #6 source and the other three by main. Each check returned ancestry exit 0 and zero outside commits. The already completed Auth correction remains separately gated at `65866d4405b5d58574ca364f84ee37b4a42f5c0d`, one commit outside main.
