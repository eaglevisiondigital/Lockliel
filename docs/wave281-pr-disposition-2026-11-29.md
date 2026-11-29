# Wave 281 draft PR decisions

GitHub advertised `main` at `c7883956d7d8fcf474f42d56c9fdce40e24749ae` and advertised both the pull-request and source-branch heads below. GitHub PR metadata carries an older base SHA, so current-main comparisons use the advertised branch tip. The merge base is `9a4129aeaafeaf43e15fc6df9f8d262b8a63ec3f` for both drafts. Commit counts come from `git rev-list --left-right --count main...<head>`, and path counts come from the merge-base diff `git diff main...<head>`. Changed-file containment compares final blobs at the advertised tips. The counts describe the proposals at those tips, before the application of the repair branches.

## PR #6 — PARTIALLY CONTAINED

The open draft tracks `dev/wave281-integrated-20261125` at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. There are 4 commits unique to main and 172 unique to the source. The proposal changes 1,494 paths, with 254,246 additions and 613 deletions. PR #7 and PR #6 changed exactly two of the same paths from the merge base, and their final blobs agree with main at `docs/wave281-regression/FAILURES.md` and `tests/my-lockliel-platform.test.mjs`. The remaining 1,492 paths differ from main. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [PR #7](https://github.com/eaglevisiondigital/Lockliel/pull/7)

| Remaining path group | Paths | Content |
| --- | ---: | --- |
| Documentation | 1,091 | Wave and engineering records, course and member evidence |
| Tests | 110 | Course, member, My Five, provider and fixture tests |
| Scripts | 86 | Member-hosted, fixture-provisioning, provider evidence, environment and acceptance tooling |
| Supabase | 52 | SQL fixtures and seven migrations spanning course engine, authorization, trusted-duration progression and My Five capacity |
| Review | 51 | Review assets and prototypes |
| Library | 34 | Readiness, member read models, course and faith journey |
| Netlify | 26 | Course and member functions, shared guards and hosted adapters |
| Components | 25 | Member experience, faith journey, share review and owner-privacy UI |
| App | 11 | My Lockliel routes and layouts |
| Root files | 6 | Repository-level configuration and engineering records |

Hosted Actions run `45723545735` failed in both the build and SQL jobs. The production audit reported `5 vulnerabilities (1 moderate, 3 high, 1 critical)`. Build, unit, and typecheck steps were skipped downstream of the audit. SQL failed with `Expected280 closed maintenance required`. Netlify separately reports success for the preview status on the PR head. [Actions run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735)

### Projected CI and certification

- L2's published dependency repair is `e93724814767dc8b59bcc6fa85f71cc9c251ef86` on `codex/lockliel-advance-l2-audit-20261129`. The exact production audit reported `found 0 vulnerabilities`, and local build, lint, typecheck, and Netlify validation passed. The guarded suite reported `2851 tests / 2701 passed / 139 failed / 11 skipped` on both the repaired and original PR #6 heads, with identical failing and skipped cases. The local baseline also has path and historical commit assumptions that need to be assessed on the hosted runner. The hosted audit is projected to pass and permit the remaining build steps to run, with no green unit result projected from these local results. [Dependency repair commit](https://github.com/eaglevisiondigital/Lockliel/commit/e93724814767dc8b59bcc6fa85f71cc9c251ef86)
- L3's published SQL repair is `b31300b48f30bfc4f6feec487bd81de964faaea7` on `codex/wave281-sql-replay-repair-20261129`. It runs the unchanged exact-280 readiness and paused-read fixtures at migration 280, then applies migration 281. The local replay exited 0 after 281 migrations and 17 SQL test files. The hosted SQL job is projected to pass. [SQL repair commit](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7)

Apply both on a current checkout of the PR #6 source with `git cherry-pick e93724814767dc8b59bcc6fa85f71cc9c251ef86 b31300b48f30bfc4f6feec487bd81de964faaea7`, in that order, then publish the resulting source update with repository-owner approval. The two fixes have no functional ordering dependency. Both cherry-picks applied cleanly in a detached local checkout and `git diff --check` passed. The audit repair is projected to unblock the build and unit steps. The integrated workflow still requires verification on the resulting head.

Wave 281 on this integrated line remains **not certified**. The recorded closeout requires the dependency audit and SQL fixture failures resolved on the integrated head, a fresh local build and unit run on that head, a successful hosted CI rerun, and a fresh certification artifact and PR #6 certification tied to the resulting head. The already-merged test repair and a successful preview status provide separate evidence.

**Repository owner's decision.** After the repairs and certification, merge the integrated proposal, keep the draft open, or close it unmerged. Closing it would leave the unique course, My Five, member UI/backend, fixture and acceptance tooling, test and documentation groups out of main.

## PR #4 — NOT SUPERSEDED

The open draft tracks `lockliel-backend-v1` at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`. There are 4 commits unique to main and 49 unique to the source. The proposal changes 404 paths, with 143,093 additions and 502 deletions. All 404 changed paths differ from current main. The My Five test path is the sole intersection with the paths main changed from the merge base and its patch differs. Git patch-ID comparison found zero equivalent source commits among the 49. [PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4)

| Path group | Paths | Content |
| --- | ---: | --- |
| Documentation | 295 | Course decisions and engineering evidence |
| Supabase | 50 | SQL fixtures and six course migrations, including worksheet persistence, publication authorization, notes privileges and trusted duration |
| Tests | 21 | Course persistence, progression, readiness and access checks |
| Netlify | 13 | Course APIs and supporting authorization/runtime code |
| App | 9 | Learner and manager course workspace and readiness views |
| Scripts | 8 | Course acceptance and guarded rehearsal tooling |
| Root files | 6 | Repository-level configuration and engineering records |
| Library | 2 | Course domain and supporting code |

Hosted Actions run `37031925904` completed successfully for build and SQL. Netlify reports success for the deploy preview. The PR body still requires separate isolated Auth/PostgREST/RLS and cross-device acceptance. Later branch evidence records paused read checks and records that positive acceptance stopped at direct-connectivity preflight before maintenance exit. L2 and L3 target PR #6, so those applications project no change to PR #4 checks or acceptance. [Actions run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904) · [Isolated acceptance record](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/hosted-positive-280-preexit-stop-2026-10-01.md)

**Repository owner's decision.** Merge after the outstanding isolated course acceptance and review, keep the draft open, or close it unmerged. Closing it would leave the course-engine, worksheet, trusted-duration, privacy, authorization and related test and evidence changes out of main through this PR. PR #6 carries overlapping course work, so this decision is against current main and should be revisited if main integrates that work first.
