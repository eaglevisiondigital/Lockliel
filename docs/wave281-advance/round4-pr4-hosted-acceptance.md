# PR #4 disposition and hosted acceptance

**NOT SUPERSEDED.** GitHub reports PR #4 as an open draft. The PR and source ref `lockliel-backend-v1` both resolve to `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`, matching the bundle. Main resolves to `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. Their merge base is `9a4129aeaafeaf43e15fc6df9f8d262b8a63ec3f`. `git rev-list --left-right --count` returned `4 49` and the three-dot diff returned `404 files changed, 143093 insertions(+), 502 deletions(-)`. All 404 proposed paths still differ from main. The direct tree comparison has 405 paths because it also sees the main-only `docs/wave281-regression/FAILURES.md`. [PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4) · [Pinned comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098)

## What a merge would bring to main

| Paths | Group | Content |
| ---: | --- | --- |
| 295 | Documentation | Course decisions, release-review evidence, validation records, and engineering documentation. |
| 50 | Supabase | SQL fixtures and six migrations for the course engine, release triggers, conflict status, media publication authorization, private notes privileges, and trusted duration progression. |
| 21 | Tests | Course persistence, progression, media readiness, authorizations, and static Auth form safety. |
| 13 | Netlify | Course functions, hosted authorization, backend binding and deployment guards, and privacy export behavior. |
| 9 | App | Learner workspace, player, dashboard, manager readiness, and the Auth hydration correction at the source head. |
| 8 | Scripts | Isolated artifact preparation and verification, rehearsal, course release tooling, and SQL checks. |
| 6 | Repository root | Configuration and engineering continuity records. |
| 2 | Library | Course autosave and member journey types. |

Closing PR #4 unmerged would leave all eight groups and all 404 proposed paths outside current main through this PR. Some of the course work overlaps with PR #6. The PR #4 source continues to retain those commits if the PR is closed.

## Hosted acceptance retry

Historical Actions run `37031925904` on the pinned head passed. The build job recorded `# tests 580`, `# pass 580`, `# fail 0`, `# skipped 0`, and GitHub showed typecheck `success`. The SQL job recorded `Replayed 280 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).` and `Passed 17 SQL test files.` GitHub independently showed `netlify/lockliel/deploy-preview` as `success`. That preview serves the static and denial surface described in the acceptance requirements. [Build job 110920618604](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904/job/110920618604) · [SQL job 110920618251](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904/job/110920618251) · [Acceptance requirements](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/course-engine-hosted-acceptance.md)

Netlify still reports the documented acceptance-site deployment `6abfd81ccee16b59b75711a0` as `ready`, with context `branch-deploy` and title `Isolated Auth hydration fix fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098; maintenance ON`. The structured `commit_ref` is `null`. That title is a historical operator label. The exact artifact provenance, exclusive site-to-database binding and current maintenance state still require independent verification. The earlier pre-exit record names application candidate `21ac4a5`. [Netlify deploy readback](https://app.netlify.com/sites/70b03a42-6329-476e-bf4b-2b1ce30e9567/deploys/6abfd81ccee16b59b75711a0) · [Earlier pre-exit stop](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/hosted-positive-280-preexit-stop-2026-10-01.md)

| Read-only preflight | Round 4 output |
| --- | --- |
| `getaddrinfo(AF_INET6, SOCK_STREAM)` for the documented direct isolated endpoint | `[Errno -3] Temporary failure in name resolution` |
| `ip -6 route get` for its documented AAAA address | Exit 2, `RTNETLINK answers: Network is unreachable` |
| Direct isolated IPv6 TCP connection on port 5432 | `[Errno 101] Network is unreachable` |
| Supabase project visibility | The documented isolated project was absent from the connector's current project list. |

**Hosted acceptance remains blocked before TLS or authentication.** A runner with working direct IPv6 DNS and routing, strict TLS and scoped isolated project access would clear the connectivity and access blocks. Before running the hosted Auth, PostgREST/RLS, cross-device persistence, privacy, playback and manager matrix, independently verify the artifact at `fa294f7d`, the isolated site-to-database binding, maintenance state and synthetic A/B and manager fixtures. Confirm the owner-authorized scope of the pinned candidate before any maintenance transition or synthetic writes, and record maintenance restoration if the matrix requires a transition. This retry reached none of those steps.

## Recommendation and owner words

Recommendation. Keep PR #4 open as a draft pending pinned isolated acceptance and review. All 404 proposed paths still differ from main.

- Keep open — “Keep PR #4 open as a draft pending isolated hosted acceptance.”
- Acceptance — “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.”
- Merge — “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.”
- Close — “Close PR #4 unmerged.”
