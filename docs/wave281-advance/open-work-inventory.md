# Lockliel open work, November 29, 2026

LOCKLIEL remains unlaunched. This inventory covers the GitHub refs at the start of the round and evidence on the exact inspected commits. The only work with a defined in-scope finish is the pair of PR #6 CI repairs.

## Main and the test-only closeout

GitHub main is `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. PR #7 is merged and its source ref remains present. Its two changes are `docs/wave281-regression/FAILURES.md` and `tests/my-lockliel-platform.test.mjs`.

Canonical local command `npm ci && npm test`, using Node 24.22.3 and npm 11.19.1. The build compiled and generated all 37 static pages. The guarded unit run exited 1 and printed:

```
ℹ tests 502
ℹ pass 497
ℹ fail 5
ℹ skipped 0
```

| Count | Main | Recorded Wave 281 closeout | Main minus closeout |
| --- | ---: | ---: | ---: |
| Tests | 502 | 2,776 | -2,274 |
| Passed | 497 | 2,765 | -2,268 |
| Failed | 5 | 0 | +5 |
| Skipped | 0 | 11 | -11 |

The named comparison is in [test-deltas.md](test-deltas.md). The recorded Mac test-name manifest was unavailable. To verify names on the exact closeout commit, a separate clean checkout of `446781b3c4d8c39daefde8ae60667b423bd34a55` ran `npm ci && npm test` in this environment. Its build passed and it printed `ℹ tests 2776`, `ℹ pass 2628`, `ℹ fail 137` and `ℹ skipped 11`. Some failures reference the Mac-specific `/private/tmp` path. The appendix compares main and this local closeout by test name and outcome with multiplicities, preserving the 11 skip names as observed locally. The comparison does not establish exact historical Mac per-test outcomes. Main failures all came from `tests/my-lockliel-platform.test.mjs`.

| Line | Failing test |
| ---: | --- |
| 79 | lesson player sends samples instead of trusting browser percentages |
| 580 | current My Five API removes the encouragement cap while preserving owner and revision checks |
| 1714 | member-generated text and JSON payloads are bounded in PostgreSQL |
| 2031 | public Auth handoffs bind access and refresh tokens to the same user and pin trusted redirects |
| 2353 | media progress interval evidence is bounded to the player contract |

[PR #7](https://github.com/eaglevisiondigital/Lockliel/pull/7)'s non-passing check was Actions `build`, specifically `Production dependency audit` in [job 141368566255](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46270008137/job/141368566255). The audit printed `5 vulnerabilities (1 moderate, 3 high, 1 critical)` and exited 1. Build, unit tests and typecheck were skipped. SQL passed in job 141368566527, and the GitHub combined status recorded success for the Netlify deploy preview.

Main and the PR #7 and PR #6 source heads have identical `package-lock.json` blob `cc51a8d369220facdd365c7fb855409568a02486`. The same CI audit command, `npm audit --omit=dev --audit-level=high`, failed locally on main at exit 1 with `9 vulnerabilities (3 moderate, 5 high, 1 critical)`. This current result includes registry advisories beyond the original hosted five. The GitHub combined status and PR-triggered Actions queries returned no entries for the main commit. The failing main audit is local evidence. The current inventory does not assume hosted main results.

## Open pull requests

The GitHub open PR search returned #4 and #6. Both target main. Direct GitHub pull refs 4 and 6 matched their source branches. The common merge base with current main is `9a4129aeaafeaf43e15fc6df9f8d262b8a63ec3f` for both. Main has four commits outside each PR's ancestry. Counts below use the three-dot diff from merge base to source and verify final blob equality against current main.

| Group | PR #6 source paths | PR #6 unique paths | PR #4 source paths |
| --- | ---: | ---: | ---: |
| App member/admin, auth, journey and connections | 11 | 11 | 9 |
| UI components | 25 | 25 | 0 |
| Evidence and engineering docs | 1,092 | 1,091 | 295 |
| Shared domains and runtime helpers | 34 | 34 | 2 |
| Netlify route handlers and backend helpers | 26 | 26 | 13 |
| Review artifacts | 51 | 51 | 0 |
| Validation, staging and acceptance scripts | 86 | 86 | 8 |
| SQL migrations, fixtures and verification tooling | 52 | 52 | 50 |
| JavaScript tests | 111 | 110 | 21 |
| Top-level documentation and configuration | 6 | 6 | 6 |
| **Total** | **1,494** | **1,492** | **404** |

**PR #6 — PARTIALLY CONTAINED.** The GitHub branch and advertised PR head are both `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. GitHub advertises `446781b3c4d8c39daefde8ae60667b423bd34a55` on `wave281-closeout`. PR #6's source has 172 unique commits and its three-dot diff is +254,246 / -613. The two PR #7 paths listed above are the only paths changed from the merge base on both sides, and both final blobs are identical. The other 1,492 paths in the unique column differ from main. Those paths include owner-scoped My Five expansion and candidate migration 281, offline acceptance adapters and regression tooling, course workspace and progress controls, migrations 275–280, and extensive acceptance and review records. The branch is open and draft for validation.

[Run 45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) is the only PR-triggered run returned for the exact head and failed. Build job 139587560892 stopped at production audit, printing `5 vulnerabilities (1 moderate, 3 high, 1 critical)`. Build, unit tests and typecheck were skipped. SQL job 139587561198 printed `Error: psql failed: ERROR:  Expected280 closed maintenance required` and exited 1. The integrated line is uncertified.

**PR #4 — NOT SUPERSEDED.** The GitHub branch and advertised PR head are both `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`. The draft source has 49 unique commits, no patch-equivalent commits reported by `git cherry`, and a three-dot diff of +143,093 / -502. All 404 source-changed paths have a different final blob on main. The single overlapping path changed on both sides from the merge base, `tests/my-lockliel-platform.test.mjs`, differs. The source includes the reusable course workspace, atomic private worksheet saves, trusted media progression and publication gates, pre-hydration Auth submission protection, migrations 275–280, and isolated acceptance scripts and records. [Run 37031925904](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904) has successful build and SQL jobs, and the GitHub combined status reports a successful preview. The [PR body](https://github.com/eaglevisiondigital/Lockliel/pull/4) leaves hosted Auth, PostgREST, RLS and cross-device acceptance outstanding.

## Classified inventory

### Verification, decisions and feature state

| Item | Classification | Evidence and exact remainder |
| --- | --- | --- |
| Main suite | DAVID-GATED | Five main failures above. Decide whether to authorize and define a main-targeted remediation using separately reviewed integrated prerequisites. Finish not defined in the record. |
| Main production audit | DAVID-GATED | The current audit failed against main's lock. Decide whether to authorize application and validation of a dependency change against main separately from the PR #6 repair. Finish not defined in the record. |
| PR #6 draft disposition | DAVID-GATED | Partially contained. Decide whether to keep draft, close unmerged, or pursue a merge after repairs and certification. |
| PR #6 production audit | BUILD-NOW | L2 owns reproducing and remediating the audit on a dedicated branch. Applying it to PR #6 is David-gated. |
| PR #6 SQL replay | BUILD-NOW | L3 owns diagnosing and repairing the SQL replay on a dedicated branch. Applying it to PR #6 is David-gated. |
| PR #6 post-application certification | DAVID-GATED | Integration onto PR #6's protected source is a prerequisite. Decide whether to authorize ordered repair application and subsequent build/unit, full CI and source-pinned certification evidence. |
| PR #4 draft disposition | DAVID-GATED | Not superseded. Decide whether to keep draft, close unmerged, or pursue a merge after isolated hosted acceptance. |
| PR #4 hosted acceptance | DAVID-GATED | Requires separate isolated environment and binding and is outside this repository-only round. Decide whether to authorize a bounded hosted acceptance run on the exact candidate. |
| My Five uncapped | DAVID-GATED | **Partial.** Main has owner-scoped note/version behavior in `netlify/functions/lockliel-my-five.mjs`, but additions and reactivation remain capped in `netlify/functions/lockliel-connections.mjs` at lines 82 and 161 and the historical database count guard remains. The uncapped main test fails. The integrated line carries candidate migration `20261104142104_lockliel_expand_my_five_relationship_capacity.sql`. Decide exact finish and reviewed promotion scope. |
| Share Hope provisional 180-entry inventory | DAVID-GATED | **Absent from inspected main.** `app/page.tsx` contains Share Hope wording and the repository has Share Library assets and routes, but the tree, content and available branch history do not establish the provisional 180-entry inventory. Identify the authoritative inventory and define acceptance. Finish not defined in the record. |
| Faith Boost priority 1 checkpoint | DAVID-GATED | **Partial evidence.** Main contains `components/faith-boost-section.tsx` with the seven-day schedule and eight images under `public/faith-boost/`: daily-lineup.webp, monday-love.webp, tuesday-righteous.webp, wednesday-blessed.webp, thursday-anointed.webp, friday-healed.webp, saturday-joy.webp, sunday-bold.webp. Checkpoint `08cd16a8` does not resolve in the clone and its named ref is absent on GitHub. Identify a retrievable checkpoint and define acceptance. Finish not defined in the record. |

No open issues were returned by the GitHub open issue search. A case-insensitive whole-word Git search on tracked main found zero TODO or FIXME markers.

### Remote branches at start of round

The direct GitHub head list returned nine branches. The ahead/behind column counts commits unique to the branch and to main respectively. The two same-head Wave 281 refs are listed independently because they are independently addressable.

| Branch | Head and last commit | Ahead / behind | Classification and exact next action |
| --- | --- | ---: | --- |
| `main` | `c7883956d7d8fcf474f42d56c9fdce40e24749ae` Merge pull request #7 from eaglevisiondigital/wave281-test-only-closeout-repair | 0 / 0 | DAVID-GATED. Decide whether to authorize any future merge after verification. |
| `codex/wave281-regression` | `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` Merge My Five regression correction into Wave 281 closeout | 172 / 4 | STALE. Same ref target as the retained PR #6 source. The repository owner can delete this duplicate after confirming it still points to that head. |
| `codex/wave281-regression-failures` | `ebc34a036266422aa3fd1a09ed9dd319f0c959ff` Reconcile historical My Five cap regression with current owner-scoped API | 170 / 4 | STALE. Tip is an ancestor of the retained PR #6 source. The repository owner can delete it after confirming the ancestry still holds. |
| `dev/wave281-integrated-20261125` | `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` Merge My Five regression correction into Wave 281 closeout | 172 / 4 | DAVID-GATED. Decide whether to apply the reviewed repair commits and preserve the PR #6 source pending disposition. |
| `feat/faith-boost-resource-20260913` | `a6facdc53c8046a07db7b7ec60f69e31ba533c71` Allow same-origin registration on Lockliel deploy previews | 0 / 789 | STALE. Fully contained by ancestry in main. The repository owner can delete the branch after rechecking its tip. |
| `feat/heart-for-lost-20260923` | `e31be2846578d97eaf32b8a9f49a99303116e5b5` Add A Heart for the Lost coming-soon page and release signup | 0 / 787 | STALE. Fully contained by ancestry in main. The repository owner can delete the branch after rechecking its tip. |
| `lockliel-backend-v1` | `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098` Prevent authentication form submission before hydration | 49 / 4 | DAVID-GATED. Preserve the PR #4 source pending the repository owner's disposition. |
| `wave281-closeout` | `446781b3c4d8c39daefde8ae60667b423bd34a55` Reconcile historical My Five cap regression with current owner-scoped API | 154 / 4 | DAVID-GATED. The two closeout files are byte-identical to main, but 1,382 other changes differ from main and the exact tip is outside main. Decide whether to preserve or archive its remaining history before any deletion. |
| `wave281-test-only-closeout-repair` | `1b5b8746d737270d2e3af18538b79bc984600c57` Add Wave 281 regression failure notes | 0 / 1 | STALE. Fully contained by ancestry in main. The repository owner can delete the merged PR #7 source after rechecking its tip. |

### Recorded refs absent from GitHub

| Item | Classification | Evidence and exact remainder |
| --- | --- | --- |
| `dev/wave281-continuation` | STALE | No advertised ref. The record's stated head resolves as the two integrated refs above. No GitHub closure action applies. |
| Historical acceptance-gate branch | DAVID-GATED | No matching advertised branch and the record did not supply an exact ref name. Identify the exact source if needed. |
| `codex/myfive-release-sql` | DAVID-GATED | No advertised ref. Decide whether a retrievable source is needed for the historical commit. |
| `codex/myfive-disposable-sql` | DAVID-GATED | No advertised ref. Decide whether a retrievable source is needed for its historical-only material. |
| `dev/faith-boost-schedule-preserved` | DAVID-GATED | No advertised ref. Identify an authorized checkpoint source as part of the Faith Boost decision. |

The historical local checkout was outside scope.
