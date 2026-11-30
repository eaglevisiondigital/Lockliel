# PR #6 certification checklist and disposition

Wave 281 on this line stands NOT CERTIFIED.

GitHub showed PR #6 open and draft at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`, matching `dev/wave281-integrated-20261125`. Main was `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. The landed audit repair is the original commit. The staged SQL and test/CI commits are `584942341a49e109dd98ecbb6ff720da4d61ee63` and `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`. They are retrievable on R3-L3's evidence branch and were absent from the PR source at readback. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [Round 3 audit evidence](https://github.com/eaglevisiondigital/Lockliel/blob/514d4a2caef216ba614038e31617585d91afe759/docs/coordination/ROUND_3_WAVE_281_AUDIT_CLOSEOUT.md) · [Round 3 SQL and unit evidence](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md)

## Certification checklist

The hosted results below are from [Actions run 46339199348](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) on the landed audit-only head. Every hosted gate must be read again on the eventual head containing all three repairs.

| Item | State | Evidence or cause |
| --- | --- | --- |
| Audit repair landing and patch verification | PASS | GitHub's PR and source refs both resolved to the original `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. |
| Remaining approved applications | FAIL | The two exact staged patches are verified locally. They remain off the PR source because the audit push created Netlify Deploy Preview `6b0cdb04476a591442c77e2f` despite the commit marker. Authorization to edit the PR title and verification of Netlify's title-based preview guard are the outstanding prerequisites for the source pushes. The patch approvals already stand in the owner package §§A–B. |
| Hosted setup, install, Netlify validation, tooling lint | PASS | Run `46339199348`, build job `141586564992`: `Run npm ci`, `Run npm run validate:netlify`, and `Run npm run lint:tooling` each `success`. The SQL job also installed PostgreSQL 17 successfully. |
| Hosted production dependency audit | PASS | Run `46339199348`, build job `141586564992`: `found 0 vulnerabilities`. The preceding head's run `45723545735` had `5 vulnerabilities (1 moderate, 3 high, 1 critical)`. |
| Hosted SQL replay | FAIL | Run `46339199348`, SQL job `141586565361`: `Passed 17 SQL test files.` followed by `Error: psql failed: ERROR:  Expected280 closed maintenance required` and exit 1. The old runner executes the ledger-280 operational scenario after applying migration 281. The staged repair ran both operational scenarios at checkpoint 280, then replayed all 281 authoritative migrations and printed `Passed 17 SQL test files.` with exit 0 in disposable PostgreSQL 17. |
| Hosted build | PASS | Run `46339199348`, build job `141586564992`: `Compiled successfully in 13.5s`, `Generating static pages using 3 workers (38/38)`, and `Form detection isolation: 5 exported HTML files updated.` |
| Hosted guarded unit suite and disposition | FAIL | Run `46339199348`, build job `141586564992`: `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`, exit 1. The disposition of the 137 historical failures and three additional hosted failures is below. The tested compatibility fix is staged. |
| Hosted typecheck | FAIL | Run `46339199348`, build job `141586564992`: `Run npm run typecheck` was `skipped` after unit failure. The combined local candidate exited 0. |
| Local build and guarded unit results on the final PR source | FAIL | The eventual final source has not landed. On the combined candidate, R3-L3 recorded exit 0 for build, typecheck and guarded units, with `38/38` static pages, five form-isolation updates and `# tests 2851`, `# pass 2840`, `# fail 0`, `# skipped 11`. Each skip reported `Explicit installed official toolchain not supplied.` |
| Full exact-head hosted closeout | FAIL | Run `46339199348` concluded `failure`. A completed passing run on the verified fully repaired PR source is outstanding. |
| Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | The required final source, exact-head local results and green hosted closeout are outstanding. This checklist records current evidence. |

[Build job 141586564992](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job 141586565361](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361) · [Prior run 45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) · [Round 3 owner package §§A–B](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-decision-package.md) · [Netlify preview skip rules](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/#skip-a-deploy)

### Unit evidence

| Count | Cause and closure in the staged fix |
| ---: | --- |
| 128 | Fixture provenance, independent security, operator, Wave 10IR security and provision workflow tests require a real Linux `/private/tmp` parent. CI creates the sticky parent and the fixtures retain checks on private children. |
| 6 | Member hosted installation and security, provider collector isolation and a nested provider evidence test use the same directory. A copied synthetic launcher also pins the currently running Linux Node binary. The reviewed launcher retains its runtime pin. |
| 2 | The protected-input PTY tests used Darwin-specific Python and Node paths. The fix uses platform Python and the running Node and retains the terminal assertions. |
| 1 | On Linux, the recovery launcher test now requires the exact fail-closed `RUNTIME_MISMATCH`. The pinned Darwin positive assertion is retained. A fresh positive run still requires the pinned Darwin environment. |

The full-clone Round 2 baseline was 2,851 total, 2,703 passed, 137 failed and 11 skipped. The audit-only hosted shallow checkout adds two My Five immutable-object lookup failures (`fatal: invalid object name 'ecc5e6a'.`) and one retained-source preparation audit failure. Full Git history restores the exact comparisons. The fix also generates `en_US.UTF-8` for the separate manual-handoff locale prerequisite. The original `1acc0f34` had a local 2,851 / 2,840 / 0 / 11 result and R3-L3 reproduced that result after applying the exact patch on top of the SQL repair candidate. [Round 3 establishment §E](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-round2-establishment.md#e-guarded-unit-grouping-and-exact-fix) · [Exact test/CI fix](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) · [R3-L3 unit and build evidence](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md#unit-failure-groups)

## A. What merging would bring into main

**PARTIALLY CONTAINED.** The starting comparison had four main-only commits, 172 source-only commits, 1,494 proposal paths and 1,492 paths whose final tree entries differ from main. The landed audit changed four paths and adds `package.json` and `package-lock.json` to the proposal. The refreshed comparison has four main-only commits, 173 source-only commits, `1496 files changed, 254445 insertions(+), 792 deletions(-)` and 1,494 differing paths. [Pinned current comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...e93724814767dc8b59bcc6fa85f71cc9c251ef86) · [R3-L1 containment record](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-round2-establishment.md)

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

Main's verified guarded run was 502 tests, 497 passed, five failed and zero skipped. Round 2 L4's separate main-based repair candidate was 502 tests, 498 passed, four failed and zero skipped. A merge of the current PR would bring the integrated suite surface with the hosted audit-only source result of 2,851 tests, 2,700 passed, 140 failed and 11 skipped. The staged full-repair candidate's local 2,851 / 2,840 / 0 / 11 result awaits exact-head hosted verification. The actual merged tree would require its own verification. Merging an uncertified line makes main the uncertified line. [Main baseline and L4 evidence](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-round2-establishment.md#f-main-audit-and-guarded-suite) · [Round 2 L4 candidate](https://github.com/eaglevisiondigital/Lockliel/commit/65866d4405b5d58574ca364f84ee37b4a42f5c0d)

## B. What closing unmerged would do

Closure would leave the 1,494 differing paths in the ten groups above outside main through PR #6, including the integrated course, member and My Five work and its audit repair. Main already contains PR #7's two byte-identical paths, `tests/my-lockliel-platform.test.mjs` and `docs/wave281-regression/FAILURES.md`. [PR #7](https://github.com/eaglevisiondigital/Lockliel/pull/7)

| Preserved ref | What it retains on closure |
| --- | --- |
| `dev/wave281-integrated-20261125` at `e9372481` | The complete unmerged integrated line and landed dependency repair. Closure is a separate action from source-ref deletion. |
| [`codex/lockliel-advance-l2-audit-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/e93724814767dc8b59bcc6fa85f71cc9c251ef86) | Original audit repair `e9372481`, also reachable from PR #6's source. |
| [`codex/wave281-sql-replay-repair-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/b31300b48f30bfc4f6feec487bd81de964faaea7) | Original `b31300b4` repair for the migration-280 SQL fixture checkpoint. |
| [`codex/lockliel-round2-l2-audit-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/848f34c008d8efa8237b0151daa3686631e7f330) | The Round 2 audit closeout evidence and prepared sequence. |
| [`codex/lockliel-round2-l3-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/d51ab42c019f1403c997ee5ea0ae4f704c76c658) | Original `1acc0f34` and the Round 2 evidence. |
| [`codex/lockliel-round3-l2-audit`](https://github.com/eaglevisiondigital/Lockliel/tree/514d4a2caef216ba614038e31617585d91afe759) | Round 3 provenance, hosted audit evidence and exact-head preview finding. |
| [`codex/lockliel-round3-l3-20261130`](https://github.com/eaglevisiondigital/Lockliel/tree/a2f8cefe139098cef2626c96e762e52744c34399) | Verified staged SQL and test/CI patches and their Round 3 evidence. |

## C. Recommendation and owner words

Recommendation. Keep PR #6 open as a draft while the ordered, approved source updates and exact-head certification are completed. The landed head fails hosted SQL and units, and closure would leave 1,494 differing paths outside main through this PR.

- Cherry-picks — David's approval is established in R3-L1 §A. Audit landed, and the SQL application awaits the preview guard.
- Test and CI fix — David's approval is established in R3-L1 §B. Apply the single fix commit after the SQL repair is verified.
- Preview guard — “Authorize adding `[skip netlify]` to PR #6's title so the approved SQL and test/CI updates can land without another Netlify Deploy Preview.”
- Keep open — “Keep PR #6 open as a draft pending the approved applications and certification.”
- Merge — “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.”
- Close — “Close PR #6 unmerged.”

The four remaining main-scope decisions and five proposed branch deletions are carried in the owner package §§C–D. [R3-L1 owner package](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-decision-package.md)
