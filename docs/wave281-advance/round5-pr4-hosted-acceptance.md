# Round 5 PR #4 disposition and hosted acceptance

**NOT SUPERSEDED.** GitHub returned an open draft for `lockliel-backend-v1`, with both the PR head and branch at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`. Current main is `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. The merge base is `9a4129aeaafeaf43e15fc6df9f8d262b8a63ec3f`. `git rev-list --left-right --count` returned `4 49`. The proposal diff returned `404 files changed, 143093 insertions(+), 502 deletions(-)`. All 404 proposed paths differ from current main. The direct tree comparison reports 405 paths because it includes main's `docs/wave281-regression/FAILURES.md`. [GitHub PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4) · [Pinned comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098)

## What merging or closing would do

| Paths | Group | What a merge would bring to main |
| ---: | --- | --- |
| 295 | Documentation | Course design and decisions, acceptance and release reviews, and engineering evidence. |
| 50 | Supabase | SQL fixtures and six migrations for the course engine, release triggers, conflict status, media publication authorization, private-notes privileges and trusted-duration progression. |
| 21 | Tests | Persistence, progression, media readiness, authorization and static Auth form coverage. |
| 13 | Netlify | Course and member functions, hosted binding and deployment guards, and private content export handling. |
| 9 | App | Learner workspace, media player, dashboard, manager readiness and the source head's Auth hydration fix. |
| 8 | Scripts | Dedicated artifact preparation and verification, hosted acceptance and rehearsal tooling, and SQL checks. |
| 6 | Repository root | Configuration and engineering continuity records. |
| 2 | Library | Course autosave and member-journey types. |

Closing PR #4 unmerged would leave all eight groups and their 404 proposed paths outside main through this PR. The existing source branch would retain all 49 PR-only commits. Some course-engine work also appears in PR #6. [Prior disposition](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr4-hosted-acceptance.md)

## Hosted acceptance retry

GitHub returned `success` for historical run `37031925904` associated with the pinned head. The build job logged `# tests 580`, `# pass 580`, `# fail 0`, `# skipped 0` and a successful typecheck. The SQL job logged `Replayed 280 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).` and `Passed 17 SQL test files.` GitHub reported `netlify/lockliel/deploy-preview` as `success`. The acceptance requirements describe the ordinary preview as a static and production-denial surface. Protected isolated acceptance has its own criteria. [Build job 110920618604](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904/job/110920618604) · [SQL job 110920618251](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904/job/110920618251) · [Acceptance requirements](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/course-engine-hosted-acceptance.md)

Netlify readback for the recorded isolated-site deployment `6abfd81ccee16b59b75711a0` returned `ready`, context `branch-deploy`, and `commit_ref=null`. The historical label names the Auth hydration fix at `fa294f7d` and says maintenance was on. The earlier pre-exit record names `21ac4a5` as the application candidate. The deployed artifact's exact provenance, exclusive binding to the isolated project, and current maintenance state still require independent verification. [Netlify deploy record](https://app.netlify.com/sites/70b03a42-6329-476e-bf4b-2b1ce30e9567/deploys/6abfd81ccee16b59b75711a0) · [Earlier pre-exit stop](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/hosted-positive-280-preexit-stop-2026-10-01.md)

| Fresh read-only preflight | Round 5 output |
| --- | --- |
| `getaddrinfo(AF_INET6, SOCK_STREAM)` for the recorded direct isolated endpoint | `[Errno -3] Temporary failure in name resolution` |
| `ip -6 route get` for the recorded AAAA address | Exit 2, `RTNETLINK answers: Network is unreachable` |
| Direct IPv6 TCP to the same isolated address on port 5432 | `[Errno 101] Network is unreachable` |
| Supabase connector project lookup | Documented isolated project absent from 12 visible projects. Direct lookup returned `NotFoundException: Project not found`. |

**Hosted acceptance remains blocked before TLS or authentication.** Its next attempt requires a runner with direct IPv6 DNS and routing, strict TLS, and access scoped to the isolated project. Verify the `fa294f7d` artifact, site-to-project binding, current maintenance state and synthetic A/B and manager provenance before continuing the Auth, PostgREST/RLS, cross-device persistence, privacy, playback and management matrix. David owns confirming the scope for that exact candidate before any maintenance transition or synthetic writes. No hosted acceptance matrix or shared-state change was reached by this preflight. [Round 4 retry](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr4-hosted-acceptance.md#hosted-acceptance-retry)

## Recommendation and owner words

Keep PR #4 open as a draft pending pinned isolated hosted acceptance and review. All 404 proposed paths still differ from main.

- Keep open · “Keep PR #4 open as a draft pending isolated hosted acceptance.”
- Acceptance · “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.”
- Merge · “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.”
- Close · “Close PR #4 unmerged.”
