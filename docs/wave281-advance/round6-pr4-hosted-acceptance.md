# Round 6 PR #4 disposition and hosted acceptance

**NOT SUPERSEDED.** GitHub returned OPEN DRAFT with both PR #4 and `lockliel-backend-v1` at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`. The head matches the Round 5 finish. Main read back at `c7883956d7d8fcf474f42d56c9fdce40e24749ae` with merge base `9a4129aeaafeaf43e15fc6df9f8d262b8a63ec3f`. The left and right commit counts returned `4 49`. The proposal stat returned `404 files changed, 143093 insertions(+), 502 deletions(-)`. Each of the 404 proposal paths differs from main. The direct tree comparison also includes main's `docs/wave281-regression/FAILURES.md`, for 405 paths. [PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4) · [Pinned comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098)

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

Closing PR #4 unmerged would leave 404 proposed paths in all eight listed groups outside main through this PR. The existing source branch retains all 49 source-only commits. Some course-engine content is also present in PR #6. [Round 5 disposition](https://github.com/eaglevisiondigital/Lockliel/blob/9d95ecf9b8be8f68c5fbb3d7cc997ad25ec1e62e/docs/wave281-advance/round5-pr4-hosted-acceptance.md)

## Hosted acceptance retry

GitHub again returned `success` for historical run `37031925904` associated with the pinned head. Build job `110920618604` logged `found 0 vulnerabilities`, `# tests 580`, `# pass 580`, `# fail 0`, `# skipped 0` and `Types generated successfully`. SQL job `110920618251` logged `Replayed 280 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).` and `Passed 17 SQL test files.` The exact-head `netlify/lockliel/deploy-preview` status was `success`. The ordinary preview is a static and production-denial surface. The protected hosted acceptance matrix requires the isolated deployment and binding described in the acceptance record. [Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904/job/110920618604) · [SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904/job/110920618251) · [Acceptance requirements](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/course-engine-hosted-acceptance.md)

The Round 6 Netlify inspection returned `state=ready`, `context=branch-deploy` and `commit_ref=null` for the recorded isolated deployment `6abfd81ccee16b59b75711a0`. Its historical label names Auth hydration fix `fa294f7d` and maintenance ON. The earlier pre-exit record names `21ac4a5` as the application candidate. The exact artifact, exclusive binding and current maintenance state are still unverified. [Recorded Netlify deployment](https://app.netlify.com/sites/70b03a42-6329-476e-bf4b-2b1ce30e9567/deploys/6abfd81ccee16b59b75711a0) · [Earlier pre-exit stop](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/hosted-positive-280-preexit-stop-2026-10-01.md)

| Fresh read-only preflight | Round 6 output |
| --- | --- |
| `getaddrinfo(AF_INET6, SOCK_STREAM)` for the documented isolated direct endpoint | `[Errno -3] Temporary failure in name resolution` |
| `ip -6 route get` for the recorded AAAA address | Exit 2, `RTNETLINK answers: Network is unreachable` |
| Direct IPv6 TCP to the recorded address on port 5432 | `[Errno 101] Network is unreachable` |
| Supabase connector list and direct lookup | Recorded isolated project absent from 12 visible projects. Direct lookup returned `NotFoundException: Project not found`. |

**Hosted acceptance remains blocked before TLS or authentication.** The engineer owns retrying from an isolated runner with direct IPv6 DNS and routing, strict TLS and scoped access to the recorded isolated project. Verify the exact `fa294f7d` artifact, isolated site-to-project binding, current maintenance state and synthetic A/B and manager provenance there. The protected Auth, PostgREST/RLS, cross-device persistence, privacy, playback and management matrix is pending. David owns confirming scope for that exact candidate before any maintenance transition or synthetic writes. This retry was read-only and stopped at preflight. [Round 5 retry](https://github.com/eaglevisiondigital/Lockliel/blob/9d95ecf9b8be8f68c5fbb3d7cc997ad25ec1e62e/docs/wave281-advance/round5-pr4-hosted-acceptance.md#hosted-acceptance-retry)

## Recommendation and owner words

The recommendation is to keep PR #4 open as a draft pending pinned isolated hosted acceptance and review. All 404 proposed paths still differ from main.

- Keep open · “Keep PR #4 open as a draft pending isolated hosted acceptance.”
- Acceptance · “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.”
- Merge · “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.”
- Close · “Close PR #4 unmerged.”
