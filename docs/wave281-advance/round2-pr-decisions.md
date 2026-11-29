# Round 2 pull request decisions

November 29, 2026. The comparison base is GitHub `main` at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. Both drafts share merge base `9a4129aeaafeaf43e15fc6df9f8d262b8a63ec3f`. Counts use `git rev-list --left-right --count` for branch ancestry and `git diff main...<head>` for proposal paths. Containment compares final Git tree entries against current main. The PR metadata advertises an older base SHA, so the comparisons use the current main ref. The Round 2 baseline is the [R2-L1 working inventory](https://github.com/eaglevisiondigital/Lockliel/blob/287f53091b13639d0c8e0cd5d06da47fea1344da/docs/wave281-advance/round2-working-inventory.md). Round 1 disposition source is [Wave 281 draft PR decisions](https://github.com/eaglevisiondigital/Lockliel/blob/bc47ac73a1ba9d4f2f0edc764c6c3a35cca6a26c/docs/wave281-pr-disposition-2026-11-29.md).

## PR #4 — NOT SUPERSEDED

GitHub reports an open draft at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`, matching `lockliel-backend-v1`. The branch still has 49 unique commits and main has 4. The three-dot diff reports `404 files changed, 143093 insertions(+), 502 deletions(-)`. All 404 changed paths differ from current main, and `git cherry` reports 49 unique patches. [PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4) · [Pinned commit and file comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098)

| Paths | Group | What a merge would bring |
| ---: | --- | --- |
| 295 | Documentation | Course decisions, validation records, and engineering evidence |
| 50 | Supabase | SQL fixtures and six migrations for course engine, release trigger handling, conflict status, media publication authorization, private notes privileges, and trusted duration |
| 21 | Tests | Course persistence, progression, media readiness, and access tests |
| 13 | Netlify | Course functions, authorization, and backend support |
| 9 | App | Course progress, learner workspace, and manager readiness |
| 8 | Scripts | Artifact preparation and verification, rehearsal, and SQL checks |
| 6 | Root files | Repository configuration and engineering records |
| 2 | Library | Course domain and supporting logic |

Closing PR #4 unmerged would leave these groups out of current main through this PR. Some course work overlaps with PR #6. If main changes first, repeat the content comparison before deciding.

### Hosted acceptance

The exact-head historical Actions preview passed build job `110920618604` and SQL job `110920618251`. GitHub separately reports `netlify/lockliel/deploy-preview` success. The PR requires isolated hosted Auth, PostgREST, RLS and cross-device acceptance using the approved dedicated binding. The later migration 280 positive acceptance record stopped at its direct database prerequisite before maintenance exit. Its documented binding used application commit `21ac4a5`, so that record also does not establish exact-head hosted acceptance for the current draft. [Actions run 37031925904](https://github.com/eaglevisiondigital/Lockliel/actions/runs/37031925904) · [Acceptance requirements](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/course-engine-hosted-acceptance.md) · [Pre-exit record](https://github.com/eaglevisiondigital/Lockliel/blob/fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098/docs/hosted-positive-280-preexit-stop-2026-10-01.md)

Round 2 attempted IPv6 DNS resolution for the exact previously recorded isolated direct endpoint. Python `getaddrinfo(AF_INET6, SOCK_STREAM)` returned `[Errno -3] Temporary failure in name resolution`. An IPv6 route lookup for the historical AAAA address returned `RTNETLINK answers: Network is unreachable`. The direct TCP/TLS and database identity checks could not start. The hosted Auth, persistence, RLS, cross-device, media progression, and synthetic manager matrix remains outstanding. To proceed, restore direct IPv6 DNS and TLS access, verify the existing approved isolated site/database binding and exact application provenance, then complete the documented pre-exit checks with scoped synthetic A/B and manager fixtures. Maintenance exit and restoration are separate operational actions governed by the isolated work authorization. The round made no isolated maintenance change.

Recommendation: keep PR #4 open as a draft pending the isolated acceptance and review because all 404 paths differ from main.

David's words for PR #4

- Keep open — “Keep PR #4 open as a draft pending isolated hosted acceptance.”
- Acceptance — “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.”
- Merge — “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.”
- Close — “Close PR #4 unmerged.”

## PR #6 — PARTIALLY CONTAINED

GitHub reports an open draft at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, matching `dev/wave281-integrated-20261125`. The branch has 172 unique commits and main has 4. The three-dot diff reports `1494 files changed, 254246 insertions(+), 613 deletions(-)`. R2-L2 and R2-L3 independently confirmed neither repair landed. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [Pinned commit and file comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...2e328aea384cf14e11e4b865f0d1111a5ccd88c9)

### A. What a merge would bring

| Differing paths | Group | Content |
| ---: | --- | --- |
| 1,091 | Documentation | Wave, engineering, course, and member evidence |
| 110 | Tests | Course, member, My Five, provider, and fixture coverage |
| 86 | Scripts | Hosted member, provisioning, provider evidence, environment, and acceptance tooling |
| 52 | Supabase | SQL fixtures and seven migrations spanning course engine, authorization, trusted duration and My Five capacity |
| 51 | Review | Review assets and prototypes |
| 34 | Library | Readiness, member read models, course, and faith journey |
| 26 | Netlify | Course and member functions, guards, and hosted adapters |
| 25 | Components | Member, faith journey, share review, and owner privacy UI |
| 11 | App | My Lockliel routes and layouts |
| 6 | Root files | Repository configuration and engineering records |

Current main's canonical suite built and printed `ℹ tests 502`, `ℹ pass 497`, `ℹ fail 5`, and `ℹ skipped 0`. R2-L3’s combined scratch state with both repairs printed `ℹ tests 2851`, `ℹ pass 2703`, `ℹ fail 137`, and `ℹ skipped 11` before any additional R2-L3 changes. Full history provided the pinned Git object and cleared two failures present in Round 1. A merge would bring the integrated test surface. Its precise merged suite result would require verification on the merge result. Merging the current draft would make main the uncertified line.

### B. What closing unmerged would do

Closure would leave the 1,492 differing paths in the groups above out of current main through PR #6. The PR #7 test change and failure record already agree byte-for-byte on both heads at `tests/my-lockliel-platform.test.mjs` and `docs/wave281-regression/FAILURES.md`. [PR #7](https://github.com/eaglevisiondigital/Lockliel/pull/7)

- [`codex/lockliel-advance-l2-audit-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/e93724814767dc8b59bcc6fa85f71cc9c251ef86) holds the dependency repair at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. Preserve the ref and its verified evidence for an independent disposition.
- [`codex/wave281-sql-replay-repair-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/b31300b48f30bfc4f6feec487bd81de964faaea7) holds the SQL replay repair at `b31300b48f30bfc4f6feec487bd81de964faaea7`. Preserve the ref and its verified evidence for an independent disposition.
- [`codex/lockliel-round2-l2-audit-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/848f34c008d8efa8237b0151daa3686631e7f330) holds the audit closeout pack. Preserve the ref as the record of the prepared sequence.
- [`codex/lockliel-round2-l3-20261129`](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round2-l3-20261129) holds the test and CI compatibility fix at [`1acc0f342b02184f388a7c5231a29004d91661a3`](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3). Preserve that ref if PR #6 closes. If the approved repair pair lands first, apply only this fix commit in the next authorized PR-source update. The evidence commit stays on the handoff branch.

### C. Certification checklist

Wave 281 remains **NOT CERTIFIED** on this line. Historical [Actions run 45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) failed. Build job `139587560892` stopped at `Production dependency audit`, with `5 vulnerabilities (1 moderate, 3 high, 1 critical)` and exit code 1. Build, unit and typecheck were skipped. SQL job `139587561198` failed at `npm run test:sql` with `Error: psql failed: ERROR:  Expected280 closed maintenance required` and exit code 1. Both log lines were read back from GitHub. Preview combined status separately succeeded.

- [ ] Verify the landed order and patch content of `e9372481` then `b31300b4` on the PR source. Both remain absent there. R2-L2 test-applied the audit fix cleanly and R2-L3 test-applied both in sequence.
- [ ] Verify production audit on the resulting PR source and exact-head CI. R2-L2 scratch command `npm audit --omit=dev --audit-level=high` exited 0 with `found 0 vulnerabilities`. [Closeout pack](https://github.com/eaglevisiondigital/Lockliel/blob/848f34c008d8efa8237b0151daa3686631e7f330/docs/coordination/ROUND_2_WAVE_281_AUDIT_CLOSEOUT.md)
- [ ] Verify SQL replay on the resulting hosted head. R2-L3 scratch `npm run test:sql` exited 0 with `Passed 17 SQL test files.` Disposable PostgreSQL 17.12 tested the readiness and paused read fixtures at migration 280, then applied 281.
- [ ] Establish exact-head local build, unit, and typecheck and resolve outstanding failures, then read those hosted gates successfully on the same head. On the scratch state with both repairs, the Node 22 build passed, generated 38/38 pages, and isolated five export files. The local typecheck passed. With the R2-L3 CI and test compatibility fix and the documented Linux locale prerequisite, the guarded local suite printed `# tests 2851`, `# pass 2840`, `# fail 0`, and `# skipped 11`. Exact-head hosted results still depend on the ordered application and verification of both repairs followed by the compatibility fix.
- [ ] Read one green full `Lockliel Preview Check` run on the updated PR #6 source. No such run stands in the current evidence.
- [ ] Publish the fresh, source-pinned certification artifact and PR #6 certification from the completed local and hosted evidence required by the integrated CI closeout work order. This awaits all of the above.

### D. Recommendation and David's words

Recommendation: keep PR #6 open pending ordered repair application, successful local and hosted verification, and fresh certification. The local audit and replay passed with their respective repairs, the hosted run at the current source failed, and closure would leave 1,492 differing paths outside current main.

- Cherry-pick approval — “approve cherry-pick of e9372481 then b31300b4 onto PR #6's source branch”
- Keep open — “Keep PR #6 open as a draft pending the cherry-picks and certification.”
- Merge — “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.”
- Close — “Close PR #6 unmerged.”
