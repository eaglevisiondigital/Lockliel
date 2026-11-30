# Round 3 owner decision package

The [Round 2 establishment](round3-round2-establishment.md) contains the source record and exact assertions. The [working inventory](round3-working-inventory.md) identifies the open work and owner decisions.

## A. Approved audit and SQL application

The approval statement carried from the earlier decision is “approve cherry-pick of e9372481 then b31300b4 onto PR #6 source (then verification + green hosted CI + fresh certification record).” The target is `dev/wave281-integrated-20261125`, the source of PR #6. The order is:

1. `e93724814767dc8b59bcc6fa85f71cc9c251ef86` brings the production dependency audit repair.
2. `b31300b48f30bfc4f6feec487bd81de964faaea7` moves the two migration-280 fixture checks to their exact checkpoint before migration 281.

Compare each landed patch with its original and read the resulting PR head directly from GitHub. Follow the exact-head hosted closeout, verify local build and units, then publish the fresh certification record once the required evidence passes. The application authority covers only the designated patches on the named source branch. A PR merge, launch, closure, deletion or any other shared-state action is outside that authority.

## B. Approved test and CI application

After the approved audit and replay pair is landed and verified in order, apply only [1acc0f342b02184f388a7c5231a29004d91661a3](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) to that resulting PR #6 source. Round 2 L3’s following documentation commit stays on its handoff branch.

| File | Consequence |
| --- | --- |
| `.github/workflows/lockliel-preview-check.yml` | Full Git history resolves the immutable fixture baseline. The build job provisions the Linux temporary fixture parent and UTF-8 locale before units. |
| `tests/fixture-provision-protected-input.test.mjs` | Tests use platform Python and the current Node executable. Synthetic hidden-input and terminal-restoration checks run on Linux as well as Darwin. |
| `tests/member-hosted-wave10im-security.test.mjs` | The copied synthetic launcher seals the current Linux runner. The reviewed launcher retains its original runtime pin. |
| `tests/member_hosted_recovery_launcher_test.py` | Linux must return the precise `RUNTIME_MISMATCH` from the pinned Darwin launcher and Darwin must still validate the exact reviewed fingerprint. |

Round 2’s post-fix guarded suite exited 0 with 2,851 tests, 2,840 passed, zero failed and 11 optional-toolchain skips. After the three applications, the expected exact-head hosted result is a passing dependency audit, build, guarded units and typecheck, plus the SQL job completing checkpoint 280, applying migration 281 and passing its 17 SQL files. Certification requires those results on GitHub and the source-pinned local evidence.

## C. Four main scope decisions

All four cases are in `tests/my-lockliel-platform.test.mjs`. The Round 2 sources give one scope direction for each case and leave the implementation choices undefined. Consequences below describe the decision’s effect on engineering scope, based on the recorded failing behavior. Each implementation remains gated until its scope is defined.

| Failure | Scope to define | Consequence of defining scope |
| --- | --- | --- |
| Line 79, lesson player sends samples instead of trusting browser percentages. Existing player fails the `/positionSeconds/` match. | “David must define the main-targeted sample tracking and reviewed integrated prerequisites.” | Establishes the target player/backend behavior and the reviewed pieces needed to replace main's browser-derived percentage and interval contract. |
| Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks. Main still contains the cap assertion's disallowed active-count behavior. | “David must define the main-targeted policy and promotion scope.” | Establishes which cap policy main should implement and what migration and application changes can be promoted while preserving ownership and revision checks. |
| Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL. Main fails the `/Array\.isArray\(body.answers\)/` match. | “David must define the target database and migration scope.” | Establishes the database and handler scope to review, including the course-engine migration expected by this test and absent from main. |
| Line 2353, media progress interval evidence is bounded to the player contract. Main still sends `coveredIntervals`. | “David must define main's planned player/backend contract.” | Establishes whether and how main should move beyond the legacy journey handler contract while retaining database bounds. |

Each row’s source says “Finish not defined in the record.” The historical five-failure set included a separate Auth test already repaired on `codex/lockliel-round2-l4` at `65866d4405b5d58574ca364f84ee37b4a42f5c0d`. Its application to main requires a separate decision for that candidate.

## D. Five proposed branch deletions

The GitHub ref tips below were checked during this handoff. `git merge-base --is-ancestor` returned 0 for each row against its retained ref, using main at `c7883956d7d8` and the intermediate PR #6 source at `e93724814767`. Round 2’s equality test for `codex/wave281-regression` was valid at `2e328aea`. After the audit lands, the earlier ref is retained by ancestry. The candidate has zero commits outside its retained ref.

| Branch and verified tip | What it holds | What deletion loses | Separate owner step after verifying the tip and containment |
| --- | --- | --- | --- |
| `codex/wave281-regression` at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` | Integrated Wave 281 and the My Five test correction. | This name for the pre-repair snapshot. The PR #6 source retains all commits. | `git push origin --delete codex/wave281-regression` |
| `codex/wave281-regression-failures` at `ebc34a036266422aa3fd1a09ed9dd319f0c959ff` | My Five cap regression test correction and its failure notes. | This named record branch. The PR #6 source retains all commits. | `git push origin --delete codex/wave281-regression-failures` |
| `feat/faith-boost-resource-20260913` at `a6facdc53c8046a07db7b7ec60f69e31ba533c71` | Faith Boost feature history through the same-origin preview-registration correction and test. | This historical feature ref. Main retains all commits. | `git push origin --delete feat/faith-boost-resource-20260913` |
| `feat/heart-for-lost-20260923` at `e31be2846578d97eaf32b8a9f49a99303116e5b5` | A Heart for the Lost coming-soon page, signup and cover assets. | This historical feature ref. Main retains all commits. | `git push origin --delete feat/heart-for-lost-20260923` |
| `wave281-test-only-closeout-repair` at `1b5b8746d737270d2e3af18538b79bc984600c57` | PR #7’s test-only correction and failure notes. | The merged PR’s source ref. Main retains all commits through `c7883956`. | `git push origin --delete wave281-test-only-closeout-repair` |

The deletions await separate approval. The currently absent `dev/wave281-continuation` ref has no deletion step. The published `wave281-closeout` ref sits outside main and has a separate preservation decision.
