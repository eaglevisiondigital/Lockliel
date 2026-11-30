# PR #4 disposition and hosted acceptance

**NOT SUPERSEDED.** GitHub showed PR #4 open and draft at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`, matching `lockliel-backend-v1` and the bundle. Current main was `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. The merge base was `9a4129aeaafeaf43e15fc6df9f8d262b8a63ec3f`. Git reported `4 49` main-only and source-only commits, 49 source-only patches, and `404 files changed, 143093 insertions(+), 502 deletions(-)` in the three-dot diff. All 404 proposal paths differ from main's current Git tree. [PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4) · [Pinned commits and changed files](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098)

## What merging would bring into main

| Paths | Group | Content |
| ---: | --- | --- |
| 295 | Documentation | Course decisions, release-review evidence, validation records, and engineering documentation. |
| 50 | Supabase | Fixtures and six migrations covering the course engine, release trigger handling, conflict status, media publication authorization, private notes privileges, and trusted duration progression. |
| 21 | Tests | Tests for course persistence, progression, media readiness, authorizations, and static Auth form safety. |
| 13 | Netlify | Course functions, hosted authorization, backend binding and deployment guards, and privacy export behavior. |
| 9 | App | Learner workspace, player and dashboard changes, manager readiness, and the Auth hydration correction at the head. |
| 8 | Scripts | Isolated artifact preparation and verification, rehearsal, course-release tooling, and SQL checks. |
| 6 | Repository root | Configuration and engineering continuity records. |
| 2 | Library | Course autosave and member journey types. |

Closing PR #4 unmerged would leave all eight content groups above outside current main through this PR. Some course work overlaps with PR #6. Repeat the containment comparison if main or either source moves before the disposition.

## Hosted acceptance remainder

GitHub Actions `37031925904` passed on the pinned PR head. The build job recorded `# tests 580`, `# pass 580`, and `# fail 0`, and its typecheck step passed. The SQL job recorded `Replayed 280 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).` and `Passed 17 SQL test files.` The GitHub commit status separately showed `netlify/lockliel/deploy-preview`: `success`. The preview is a static and denial environment under the hosted acceptance requirements. [Build job 110920618604](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904/job/110920618604) · [SQL job 110920618251](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904/job/110920618251) · [Acceptance requirements](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/course-engine-hosted-acceptance.md)

The Round 2 attempt referenced the migration-280 rehearsal binding and the earlier application candidate `21ac4a5`. Netlify now shows a ready immutable CLI branch deploy on that documented site with the title `Isolated Auth hydration fix fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098; maintenance ON`. Its structured `commit_ref` is null. The title identifies the intended source. Independent artifact and backend binding verification are outstanding. [Round 2 hosted acceptance record](https://github.com/eaglevisiondigital/Lockliel/blob/7f433b4e8cf45bb1514b6e721c1cb930ad345923/docs/wave281-advance/round2-pr-decisions.md#hosted-acceptance) · [Documented migration-280 pre-exit stop](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/hosted-positive-280-preexit-stop-2026-10-01.md) · [Netlify deploy 6abfd81ccee16b59b75711a0](https://app.netlify.com/sites/70b03a42-6329-476e-bf4b-2b1ce30e9567/deploys/6abfd81ccee16b59b75711a0)

Round 3 repeated the read-only preflight for the documented isolated direct endpoint:

| Attempt | Result |
| --- | --- |
| IPv6 DNS via `getaddrinfo(AF_INET6, SOCK_STREAM)` | `[Errno -3] Temporary failure in name resolution` |
| IPv6 route lookup for the recorded address | Exit 2, `RTNETLINK answers: Network is unreachable` |
| Direct IPv6 TCP connection on port 5432 | `[Errno 101] Network is unreachable` |
| Isolated Supabase project visibility | The documented isolated project was absent from this connector session's project listing. |

**Hosted acceptance remains blocked at preflight.** Resume from a runner with working direct IPv6 DNS, routing and strict TLS, scoped access to the documented isolated project, independently verified artifact provenance and site/database binding, and the synthetic A/B and manager identities. Confirm the current isolation and maintenance preconditions and confirm the owner-authorized scope for this pinned candidate before any maintenance transition or synthetic writes. Then run the documented hosted Auth, PostgREST/RLS, cross-device persistence and privacy, playback, and manager matrix and record the maintenance restoration. This retry ended before TLS, authentication or hosted test execution.

## Recommendation and owner words

Recommendation. Keep PR #4 open as a draft pending the pinned isolated acceptance and review. All 404 changed paths still differ from main.

- Keep open — “Keep PR #4 open as a draft pending isolated hosted acceptance.”
- Acceptance — “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.”
- Merge — “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.”
- Close — “Close PR #4 unmerged.”
