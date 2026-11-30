NOT CERTIFIED: PR #6's line stands not certified on head e93724814767dc8b59bcc6fa85f71cc9c251ef86. Remaining items: verified Netlify Deploy Preview suppression (David), ordered landing of the SQL replay repair and test/CI fix (R4-L3), green hosted SQL replay (R4-L3), green hosted guarded units (R4-L3), green hosted typecheck (R4-L3), green guarded units on the landed source (R4-L3), green hosted closeout and local build and units on the final repaired source (R4-L2 and R4-L3), and the fresh certification record (R4-L5).

Round 4 verified the landed audit repair, isolated the hosted SQL and unit failures, and reproduced a green staged candidate locally. Both outstanding source applications are prepared and held pending David’s preview scope decision. PR #4’s protected acceptance retry stopped at preflight. Main remains at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`, both PRs remain open drafts, production deploy `6b0c5bec866855cab20b7ed2` remains current, and LOCKLIEL remains NOT LAUNCHED and HELD. [Hosted run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [R4-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) · [R4-L5 acceptance evidence](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr4-hosted-acceptance.md)

## Handoff evidence

| Handoff | GitHub branch and verified head | Result |
| --- | --- | --- |
| R4-L1 | `codex/lockliel-round4-l1` at `247bb686772c7f0b661d03d5178247b2f2fdb80d` | Read back six Round 3 branches, both draft heads, hosted checks and decision evidence. Validated all 55 inventory rows. [Establishment](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-round3-establishment.md) · [Inventory](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-working-inventory.md) |
| R4-L2 | `codex/lockliel-round4-l2` at `ff6a79f9cb4f3df003f3f00aa3e5230e6c8b9cee` | Verified original audit repair and identical hosted check tree. Hosted and local audit printed `found 0 vulnerabilities`. [Audit evidence](https://github.com/eaglevisiondigital/Lockliel/blob/ff6a79f9cb4f3df003f3f00aa3e5230e6c8b9cee/docs/coordination/ROUND_4_WAVE_281_AUDIT_CLOSEOUT.md) |
| R4-L3 | `codex/lockliel-round4-l3` at `4eb863ec5772839725afb323c124b5f578baf68d` | Verified held patch equivalence, reproduced landed SQL and unit failures, and proved staged SQL, build, unit and typecheck pass. [R4-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) |
| R4-L4 | `codex/lockliel-round4-l4` at `c14dafe2704e07ab17501403abe1c496e96f27c3` | 55 inventory items and 16 BUILD-NOW items checked. Zero items in the R4-L4 pool. [Pool evidence](https://github.com/eaglevisiondigital/Lockliel/blob/c14dafe2704e07ab17501403abe1c496e96f27c3/docs/wave281-advance/round4-l4-build-now.md) |
| R4-L5 | `codex/lockliel-round4-l5` at `d04e663168ed816e9d9bfd4f1803e38e996eeb32` | Retried PR #4 preflight, refreshed both draft decisions and issued PR #6 checklist. [R4-L5 acceptance evidence](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr4-hosted-acceptance.md) · [R4-L5 checklist](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#certification-checklist) |
| R4-L6 | `codex/lockliel-round4-l6` | This consolidated evidence and decision record. [GitHub branch](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round4-l6) |

## Platform state

All 55 inventory IDs retain their R4-L1 classification. Additional rows record the established gaps and launch status. [Source inventory](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-working-inventory.md)

| ID | Item | Class or state | End-of-round evidence, owner and remainder |
| --- | --- | --- | --- |
| 1 | Main suite | DAVID-GATED | Main read back at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. Carried guarded `npm test` exited 1, 502 total, 497 passed, five failed, zero skipped. Build generated 37/37 pages. David owns rows 26–30. [R4-L1 main audit settlement](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-round3-establishment.md#g-main-audit-and-round-3-inventory-end-states) |
| 2 | Main production audit | DAVID-GATED | Carried audit exited 1 with `9 vulnerabilities (3 moderate, 5 high, 1 critical)`. Moderate findings were `ajv`, `ajv-formats` and `fast-uri`, high findings were `@hookform/resolvers`, `postcss`, `sharp`, `source-map-js` and `zod`, and critical was `next`. Remediation requires the main-specific scope in row 31. [R4-L1 main audit settlement](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-round3-establishment.md#g-main-audit-and-round-3-inventory-end-states) |
| 3 | PR #6 draft disposition | DAVID-GATED | R4-L5 verified open draft, **PARTIALLY CONTAINED**, four main-only and 173 source-only commits, 1,496 proposal paths and 1,494 differing paths. The two byte-identical paths are `tests/my-lockliel-platform.test.mjs` and `docs/wave281-regression/FAILURES.md` from PR #7. David owns disposition. [R4-L5 checklist](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#certification-checklist) |
| 4 | PR #6 production audit | BUILD-NOW | R4-L2 verified original audit repair landed and local `npm audit --omit=dev --audit-level=high` exited 0 with `found 0 vulnerabilities`, matching hosted run `46339199348`. R4-L2 owns the final-head rerun. [Hosted build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) |
| 5 | PR #6 SQL replay | BUILD-NOW | R4-L3 reproduced exit 1 locally and remotely after 17 SQL files passed. The exact-280 maintenance fixture ran with ledger 281. Candidate SQL passed both exact-280 scenarios, replayed 281 and passed 17/17 in disposable PostgreSQL 17. R4-L3 owns landing after row 44 and hosted rerun. [SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361) |
| 6 | PR #6 post-application certification | BUILD-NOW | R4-L5 issued the current checklist with six PASS, seven FAIL and one DAVID-DECISION. Fresh certification awaits the items listed above. [R4-L5 checklist](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#certification-checklist) |
| 7 | PR #4 draft disposition | DAVID-GATED | R4-L5 verified open draft at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`, **NOT SUPERSEDED**, four main-only and 49 source-only commits and 404 differing proposed paths. The 405-path direct diff includes one main-only file. David owns disposition. [R4-L5 acceptance evidence](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr4-hosted-acceptance.md) |
| 8 | PR #4 hosted acceptance | DAVID-GATED | Historical hosted run `37031925904` passed 580/580 guarded units, typecheck, 280 migrations and 17/17 SQL. Isolated acceptance remains blocked before TLS or authentication. David owns scoped acceptance after artifact identity and binding, maintenance, project and fixture access and connectivity are verified. [R4-L5 acceptance evidence](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr4-hosted-acceptance.md) |
| 9 | My Five uncapped | DAVID-GATED | The uncapped My Five finish is undefined. David owns the decision. Define candidate completion and promotion scope, including migration 281. |
| 10 | Share Hope provisional 180-entry inventory | DAVID-GATED | Authoritative Share Hope entries and acceptance are undefined. David owns the decision. Identify the authoritative 180 entries and define acceptance. |
| 11 | Faith Boost priority 1 checkpoint | DAVID-GATED | The Faith Boost checkpoint source and acceptance are undefined. David owns the decision. Identify an authorized retrievable source for `08cd16a8` and define acceptance. |
| 12 | `main` | DAVID-GATED | GitHub main read back at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. David owns any exact-candidate merge decision. |
| 13 | `codex/wave281-regression` | STALE | Tip `2e328aea` is retained by the PR #6 source. R4-L1 verified ancestry exit 0 and zero commits outside the retained ref. Row 37 owns the proposed deletion. |
| 14 | `codex/wave281-regression-failures` | STALE | Tip `ebc34a03` is retained by the PR #6 source. R4-L1 verified ancestry exit 0 and zero commits outside the retained ref. Row 38 owns the proposed deletion. |
| 15 | `dev/wave281-integrated-20261125` | DAVID-GATED | PR #6 displayed head and active source both resolve to `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. David owns draft disposition. R4-L3 owns the approved applications after the preview prerequisite. |
| 16 | `feat/faith-boost-resource-20260913` | STALE | Tip `a6facdc5` is retained by main. R4-L1 verified ancestry exit 0 and zero commits outside the retained ref. See row 39. |
| 17 | `feat/heart-for-lost-20260923` | STALE | Tip `e31be284` is retained by main. R4-L1 verified ancestry exit 0 and zero commits outside the retained ref. See row 40. |
| 18 | `lockliel-backend-v1` | DAVID-GATED | PR #4 displayed head and active source both resolve to `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`. David owns disposition. |
| 19 | `wave281-closeout` | DAVID-GATED | Tip `446781b3c4d8c39daefde8ae60667b423bd34a55` has unique history outside main. David owns its preservation or archive decision. |
| 20 | `wave281-test-only-closeout-repair` | STALE | Tip `1b5b8746` is retained by main after PR #7 closed as merged. R4-L1 verified ancestry exit 0 and zero outside commits. Run `46270008137` failed at Production dependency audit and its SQL job passed. See row 41. [PR #7 hosted run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46270008137) |
| 21 | `dev/wave281-continuation` | STALE | GitHub advertises no ref. There is no closing action. |
| 22 | Historical acceptance-gate branch | DAVID-GATED | Historical acceptance-gate branch finish and exact ref are undefined. David owns the decision. Identify an authorized, retrievable source if the historical material is needed. |
| 23 | `codex/myfive-release-sql` | DAVID-GATED | Historical My Five release SQL finish and published source are undefined. David owns the decision. Decide whether to provide an authorized, retrievable source for the historical `codex/myfive-release-sql` commit. |
| 24 | `codex/myfive-disposable-sql` | DAVID-GATED | Historical My Five disposable SQL finish and published source are undefined. David owns the decision. Decide whether to provide an authorized, retrievable source for the historical `codex/myfive-disposable-sql` material. |
| 25 | `dev/faith-boost-schedule-preserved` | DAVID-GATED | The Faith Boost preserved schedule finish and published source are undefined. David owns the decision. Identify an authorized, retrievable source for the `dev/faith-boost-schedule-preserved` checkpoint. |
| 26 | Line 79, lesson player sends samples instead of trusting browser percentages | DAVID-GATED | Line 79 fails the `/positionSeconds/` match. The implementation finish is undefined. David owns the decision. “David must define the main-targeted sample tracking and reviewed integrated prerequisites.” |
| 27 | Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks | DAVID-GATED | Line 580 fails the cap assertion. The implementation finish is undefined. David owns the decision. “David must define the main-targeted policy and promotion scope.” |
| 28 | Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL | DAVID-GATED | Line 1714 fails the `/Array\.isArray\(body.answers\)/` match. The implementation finish is undefined. David owns the decision. “David must define the target database and migration scope.” |
| 29 | Line 2031, public Auth handoffs bind access and refresh tokens to the same user and pin trusted redirects | DAVID-GATED | David owns application of `65866d4405b5d58574ca364f84ee37b4a42f5c0d`, one source-only commit. The focused test passed 1/1. The prior guarded run returned 502 total, 498 passed, four failed and zero skipped. |
| 30 | Line 2353, media progress interval evidence is bounded to the player contract | DAVID-GATED | Line 2353 still sends `coveredIntervals`. The implementation finish is undefined. David owns the decision. “David must define main's planned player/backend contract.” |
| 31 | Main production audit remediation | DAVID-GATED | Main audit remediation finish is undefined. David owns the decision. Define and approve the main dependency-upgrade and verification scope, including Next beyond the current pin and the Zod major upgrade. |
| 32 | PR #6 failing unit suite | BUILD-NOW | R4-L3 reproduced 2,851 total, 2,703 passed, 137 failed, 11 skipped locally on the full-history landed source. Hosted adds three shallow-history failures. The staged candidate passed at 2,851 total, 2,840 passed, zero failed and 11 skipped. R4-L3 owns application and hosted verification on the resulting head. [R4-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) |
| 33 | PR #6 certification remainder | BUILD-NOW | R4-L2 owns the audit rerun. R4-L3 owns ordered landing, full hosted verification, local build and units on the repaired head. R4-L5 owns the fresh certification record. Row 44 remains the deployment prerequisite. [R4-L5 checklist](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#certification-checklist) |
| 34 | PR #4 advancement | BUILD-NOW | R4-L5 retried preflight. DNS returned `[Errno -3] Temporary failure in name resolution`. Route exited 2, `RTNETLINK answers: Network is unreachable`. TCP 5432 returned `[Errno 101] Network is unreachable`. The isolated project was absent from connector visibility. R4-L5 owns acceptance evidence when the connectivity, access and scope in row 8 are available. [R4-L5 acceptance evidence](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr4-hosted-acceptance.md) |
| 35 | PR #6 dependency and SQL applications | BUILD-NOW | Audit original `e93724814767dc8b59bcc6fa85f71cc9c251ef86` is landed. SQL original `b31300b4` is absent. Its matching prepared patch `58494234` is held until row 44. R4-L3 owns the SQL application. [R4-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) |
| 36 | PR #6 Linux test and CI application | BUILD-NOW | R4-L3 verified `ade2ba1b` matches original `1acc0f34`. Application is held until row 44 and verified SQL landing. |
| 37 | Delete `codex/wave281-regression` | DAVID-GATED | R4-L1 verified the exact historical tip, retained ancestry and zero outside commits. David owns the prepared deletion in the decision package. |
| 38 | Delete `codex/wave281-regression-failures` | DAVID-GATED | R4-L1 verified the exact historical tip, retained ancestry and zero outside commits. David owns the prepared deletion in the decision package. |
| 39 | Delete `feat/faith-boost-resource-20260913` | DAVID-GATED | R4-L1 verified the exact historical tip, retained ancestry and zero outside commits. David owns the prepared deletion in the decision package. |
| 40 | Delete `feat/heart-for-lost-20260923` | DAVID-GATED | R4-L1 verified the exact historical tip, retained ancestry and zero outside commits. David owns the prepared deletion in the decision package. |
| 41 | Delete `wave281-test-only-closeout-repair` | DAVID-GATED | R4-L1 verified the exact historical tip, retained ancestry and zero outside commits. David owns the prepared deletion in the decision package. |
| 42 | Original SQL application | BUILD-NOW | R4-L3 owns the held fast-forward to `584942341a49e109dd98ecbb6ff720da4d61ee63` after the audit head and verified preview suppression. Verify source and PR head and patch content after the update. |
| 43 | Original Linux test/CI application | BUILD-NOW | R4-L3 owns the held fast-forward to `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` after verified SQL landing. Repeat the source, PR head and patch checks. |
| 44 | Automatic PR Deploy Preview gate | DAVID-GATED | The held SQL and test/CI pushes risk another automatic preview. Netlify reported preview `6b0cdb04476a591442c77e2f` ready on the current source after the prior commit marker. No permitted suppression control was verified. David owns the scope. [Netlify deploy readback](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f) |
| 45 | Hosted production audit green for certification | BUILD-NOW | Hosted audit PASS on current source tree, job `141586564992`, `found 0 vulnerabilities`. R4-L2 owns the exact final-head audit rerun. [Hosted job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) |
| 46 | Hosted SQL replay green for certification | BUILD-NOW | Hosted SQL FAIL after `Passed 17 SQL test files.` and `Expected280 closed maintenance required`. R4-L3 owns the completed hosted replay on the fully repaired head. [Hosted job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361) |
| 47 | Build green on the landed head | BUILD-NOW | R4-L3 proved build PASS on the landed head locally and hosted, 38/38 pages and 5 exported HTML updates for form isolation. R4-L3 owns both build rechecks on the fully repaired head. [Hosted job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) |
| 48 | Unit suite position dispositioned on landed head | BUILD-NOW | Hosted guarded units FAIL at 2,851/2,700/140/11 and local landed units FAIL at 2,851/2,703/137/11, in total/pass/fail/skip order. R4-L3 owns verification after landing. [R4-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) |
| 49 | Typecheck green | BUILD-NOW | Local typecheck passed with `Types generated successfully.` Hosted typecheck was skipped after the unit failure. R4-L3 owns green hosted typecheck on the repaired head. [Hosted job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) |
| 50 | PR #6 merge | DAVID-GATED | A merge changes main and PR #6 is uncertified. David owns the decision. “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.” |
| 51 | PR #6 closure | DAVID-GATED | Closing the draft changes shared state and leaves 1,494 differing paths outside main through PR #6. David owns the decision. “Close PR #6 unmerged.” |
| 52 | PR #4 merge | DAVID-GATED | A merge changes main and PR #4’s isolated hosted acceptance remains blocked. David owns the decision. “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.” |
| 53 | PR #4 closure | DAVID-GATED | Closing the draft changes shared state and leaves 404 proposed paths outside main through PR #4. David owns the decision. “Close PR #4 unmerged.” |
| 54 | Fresh certification record | BUILD-NOW | R4-L5 published the checklist. Fresh certification record remains open until hosted closeout and the required local results pass on the final repaired head. [R4-L5 checklist](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#certification-checklist) |
| 55 | Exact-head Deploy Preview finding | DAVID-GATED | Automatic PR preview remains an established finding. The published production deployment read back as `6b0c5bec866855cab20b7ed2`. The connector lacks preview settings, and the dashboard read returned `net::ERR_TUNNEL_CONNECTION_FAILED`. David owns the scope in row 44. The finding is reproduced verbatim below. [Netlify deploy readback](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f) |
| G1 | Archived Round 3 Codex task transcript | RECORD GAP | DT. Full transcript and direct in-task reply about the PR title were unavailable. The published R3-L6 record supplies the disposition. |
| G2 | Archived Round 2 Codex task transcript | RECORD GAP | DT. Pinned public sources are the available technical evidence. |
| G3 | Historical Mac-local per-test manifest | RECORD GAP | DT. Aggregate test counts and the named failures were recoverable. The per-test outcome manifest was unavailable. |
| G4 | Concrete alternatives and consequences for the four main scopes | RECORD GAP | David. The records carry each scope decision and effect of defining or deferring it. Specific implementation alternatives and their consequences are undefined. |
| G5 | Alternative preview control and implementation owner | RECORD GAP | David. Round 3 specifies no single permitted control or technical implementation owner after the title decision. See rows 44 and 55. |
| G6 | Historical main audit variance | RECORD GAP | R4-L1. The cause of Round 2’s five findings versus Round 3’s nine was unverified in the recovered record. |
| Launch | LOCKLIEL | HELD | NOT LAUNCHED. Repository PUBLIC. |

### Netlify Deploy Preview finding

R4-L1 preserves this exact R3-L2 finding for inventory row 55. [Verbatim source](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-round3-establishment.md#f-verbatim-netlify-deploy-preview-finding)

> The dependency commit retained its existing `[skip netlify]` message marker.
> Netlify automatically created a PR preview, deploy `6b0cdb04476a591442c77e2f`.
> Netlify showed `state=ready`, `context=deploy-preview`, and the landed commit
> as `commit_ref`, and GitHub showed a successful Deploy Preview status.
> Netlify's documented preview skip uses a marker in the PR title. A marker in
> the commit message applies to branch and production deploys. Netlify's
> published production deploy was still `6b0c5bec866855cab20b7ed2` on `c7883956`.

### PR #6 approved repair evidence and exact application sequence

GitHub currently shows `netlify/lockliel/deploy-preview`, Header rules and Redirect rules as success, Pages changed as neutral, and Actions build and SQL as failure. Build job `141586564992` passed audit and build before the unit step failed and typecheck skipped. Actions checked out merge `15aa05746e0c954053f9b6ad554e655707522e73`, whose full tree matches the landed source. [PR checks](https://github.com/eaglevisiondigital/Lockliel/pull/6/checks) · [Hosted workflow](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348)

| Scope | Original | Current GitHub state |
| --- | --- | --- |
| Dependency audit | `e93724814767dc8b59bcc6fa85f71cc9c251ef86` | Original commit on source and PR head. Also retained by `codex/lockliel-advance-l2-audit-20261129`. |
| SQL replay | `b31300b48f30bfc4f6feec487bd81de964faaea7` | Absent from PR #6. Original is retained by `codex/wave281-sql-replay-repair-20261129`. Equivalent `584942341a49e109dd98ecbb6ff720da4d61ee63` is prepared on `codex/lockliel-round3-l3-20261130`. |
| Guarded units and CI | `1acc0f342b02184f388a7c5231a29004d91661a3` | Absent from PR #6. Original is retained by `codex/lockliel-round2-l3-20261129`. Equivalent `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` is prepared on `codex/lockliel-round3-l3-20261130`. |

After permitted preview suppression is verified, R4-L3 fast-forwards the PR #6 source to `584942341a49e109dd98ecbb6ff720da4d61ee63`, verifies both GitHub refs and patch identity, then fast-forwards to `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` and repeats those checks. R4-L2 and R4-L3 then verify the complete suite on the resulting source. R4-L5 owns the fresh record once all checklist items pass. [R4-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md)

### PR #6 certification checklist

Actions run `46339199348` is associated with the audit-only PR head. It checked out the synthetic merge `15aa05746e0c954053f9b6ad554e655707522e73`, whose full tree matches the source head. [Hosted run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job 141586564992](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job 141586565361](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

| Item | State | Evidence, cause or decision reference |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | GitHub's PR and source refs resolve to the original audit commit `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | Owner decision, [§ C, preview gate](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#c-recommendation-and-owner-words). Netlify reported PR preview `6b0cdb04476a591442c77e2f` ready despite the commit marker. The existing title stays unchanged. |
| SQL replay repair and test/CI fix landed in order | FAIL | Both named patches are absent. R4-L3 can apply them in the approved order when the preview gate clears. |
| Hosted setup and dependencies | PASS | Run `46339199348`, build job `141586564992` shows `Run npm ci`, `Run npm run validate:netlify`, and `Run npm run lint:tooling` succeeded. SQL job `141586565361` installed PostgreSQL 17 successfully. |
| Hosted production dependency audit | PASS | Run `46339199348`, job `141586564992` printed `found 0 vulnerabilities`. R4-L2's fresh local command also exited 0 with `found 0 vulnerabilities`. [R4-L2 audit evidence](https://github.com/eaglevisiondigital/Lockliel/blob/ff6a79f9cb4f3df003f3f00aa3e5230e6c8b9cee/docs/coordination/ROUND_4_WAVE_281_AUDIT_CLOSEOUT.md) |
| Hosted SQL replay | FAIL | Run `46339199348`, job `141586565361`: `Passed 17 SQL test files.` followed by `Error: psql failed: ERROR:  Expected280 closed maintenance required` in `scripts/test-sql.mjs:151:3`, exit 1. The runner invokes the exact-280 operational scenario after applying migration 281. Exact-runtime local replay on the landed head reproduced the failure. The prepared candidate passed both scenarios at 280, then replayed 281 and passed all 17 SQL files, exit 0. R4-L3 owns the hosted rerun. |
| Hosted build | PASS | Run `46339199348`, job `141586564992`: `Compiled successfully in 13.5s`, `Generating static pages using 3 workers (38/38)` and `Form detection isolation: 5 exported HTML files updated.` |
| Hosted guarded unit suite | FAIL | Run `46339199348`, job `141586564992`: `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`, exit 1. The 140 grouped failures and staged repair are detailed below. R4-L3 owns the hosted rerun. |
| Hosted typecheck | FAIL | Run `46339199348`, job `141586564992`: `Run npm run typecheck` was `skipped` after unit failure. R4-L3 owns hosted verification after the unit stage. |
| Local build on the landed source | PASS | Node `22.23.5`, npm `10.9.9`, `npm run build` exit 0. R4-L3 recorded `Compiled successfully in 45s`, `38/38` static pages and `Form detection isolation: 5 exported HTML files updated.` |
| Local guarded units on the landed source | FAIL | `npm run test:unit` exit 1 with `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11`. The 137 historical platform/fixture cases persist on the landed head. R4-L3 owns verification after the approved patch lands. |
| Local typecheck on the landed source | PASS | `npm run typecheck` exit 0 with `Types generated successfully.` |
| Green hosted closeout and local build and units on the final repaired source | FAIL | Run `46339199348` concluded `failure`. The verified repaired source must land in order, then run the complete hosted workflow and local build and units on that source. R4-L2 owns the audit rerun and R4-L3 owns SQL, build, units and typecheck. |
| Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | R4-L5 can publish the committed certification record after the checklist passes. The current checklist records a failed certification. |

## David decision package

### Four scope decisions and five proposed branch deletions

[R4-L1 verbatim package and refreshed verification](https://github.com/eaglevisiondigital/Lockliel/blob/247bb686772c7f0b661d03d5178247b2f2fdb80d/docs/wave281-advance/round4-round3-establishment.md#e-verbatim-round-3-decision-package)

Sections C and D below come from R3-L1's published package. Links and Round 4 checks follow those sections.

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

### Beyond-scope fix applications

R4-L2 and R4-L3 identified no additional fix requiring David’s application decision. R4-L4 had no eligible build or merge item. [R4-L2 evidence](https://github.com/eaglevisiondigital/Lockliel/blob/ff6a79f9cb4f3df003f3f00aa3e5230e6c8b9cee/docs/coordination/ROUND_4_WAVE_281_AUDIT_CLOSEOUT.md) · [R4-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) · [R4-L4 evidence](https://github.com/eaglevisiondigital/Lockliel/blob/c14dafe2704e07ab17501403abe1c496e96f27c3/docs/wave281-advance/round4-l4-build-now.md)

### Exact PR merge and closure words

- PR #6 merge · “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.”
- PR #6 close · “Close PR #6 unmerged.”
- PR #4 merge · “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.”
- PR #4 close · “Close PR #4 unmerged.”

## David list

Each DAVID-GATED inventory entry is collected below. Row numbers match the platform state.

| ID | Decision | Reason | Exact owner word or decision |
| --- | --- | --- | --- |
| 1 | Main suite | Four main test scopes remain undefined, and the Auth correction is unmerged. | Decide each item in rows 26–30 independently. |
| 2 | Main production audit | The production dependency audit on main failed and remediation scope is undefined. | Define the main-targeted dependency-upgrade and verification scope in row 31. |
| 3 | PR #6 draft disposition | PR #6 is partially contained and uncertified. Merge and closure affect shared state. | “Keep PR #6 open as a draft pending the approved applications and certification.” Alternative disposition words are in rows 50–51. |
| 7 | PR #4 draft disposition | PR #4 remains separate from main and protected hosted acceptance is outstanding. | “Keep PR #4 open as a draft pending isolated hosted acceptance.” Alternative disposition words are in rows 52–53. |
| 8 | PR #4 hosted acceptance | Protected isolated acceptance needs a pinned, verified and authorized test scope. | “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.” |
| 9 | My Five uncapped | The uncapped My Five finish is undefined. | Define candidate completion and promotion scope, including migration 281. |
| 10 | Share Hope provisional 180-entry inventory | Authoritative Share Hope entries and acceptance are undefined. | Identify the authoritative 180 entries and define acceptance. |
| 11 | Faith Boost priority 1 checkpoint | The Faith Boost checkpoint source and acceptance are undefined. | Identify an authorized retrievable source for `08cd16a8` and define acceptance. |
| 12 | `main` | A merge changes main. | Authorize each exact main merge candidate independently. |
| 15 | `dev/wave281-integrated-20261125` | The branch is PR #6’s active source. | Decide whether to retain the active draft source pending the PR disposition in rows 50–51. The specifically approved source applications carry their own scope. |
| 18 | `lockliel-backend-v1` | The branch is PR #4’s active source. | Decide whether to retain the active draft source pending the PR disposition in rows 52–53. |
| 19 | `wave281-closeout` | The Wave 281 closeout branch has unique history outside main. | Decide whether to preserve or archive `wave281-closeout` before considering deletion. |
| 22 | Historical acceptance-gate branch | Historical acceptance-gate branch finish and exact ref are undefined. | Identify an authorized, retrievable source if the historical material is needed. |
| 23 | `codex/myfive-release-sql` | Historical My Five release SQL finish and published source are undefined. | Decide whether to provide an authorized, retrievable source for the historical `codex/myfive-release-sql` commit. |
| 24 | `codex/myfive-disposable-sql` | Historical My Five disposable SQL finish and published source are undefined. | Decide whether to provide an authorized, retrievable source for the historical `codex/myfive-disposable-sql` material. |
| 25 | `dev/faith-boost-schedule-preserved` | The Faith Boost preserved schedule finish and published source are undefined. | Identify an authorized, retrievable source for the `dev/faith-boost-schedule-preserved` checkpoint. |
| 26 | Line 79, lesson player sends samples instead of trusting browser percentages | Line 79 fails the `/positionSeconds/` match. The implementation finish is undefined. | “David must define the main-targeted sample tracking and reviewed integrated prerequisites.” |
| 27 | Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks | Line 580 fails the cap assertion. The implementation finish is undefined. | “David must define the main-targeted policy and promotion scope.” |
| 28 | Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL | Line 1714 fails the `/Array\.isArray\(body.answers\)/` match. The implementation finish is undefined. | “David must define the target database and migration scope.” |
| 29 | Line 2031, public Auth handoffs bind access and refresh tokens to the same user and pin trusted redirects | The focused Auth test passed 1/1 on the separate Round 2 branch, which remains one commit outside main. The guarded suite there was 502 total, 498 passed, four failed and zero skipped. | “Authorize applying the single Auth test correction `65866d4405b5d58574ca364f84ee37b4a42f5c0d` from `codex/lockliel-round2-l4` to main after exact-candidate review.” |
| 30 | Line 2353, media progress interval evidence is bounded to the player contract | Line 2353 still sends `coveredIntervals`. The implementation finish is undefined. | “David must define main's planned player/backend contract.” |
| 31 | Main production audit remediation | Main audit remediation finish is undefined. | Define and approve the main dependency-upgrade and verification scope, including Next beyond the current pin and the Zod major upgrade. |
| 37 | Delete `codex/wave281-regression` | Ref deletion changes shared state. The retained PR #6 source contains the pre-repair snapshot. | Authorize `git push origin --delete codex/wave281-regression` after a fresh tip and containment check. |
| 38 | Delete `codex/wave281-regression-failures` | Ref deletion changes shared state. The retained PR #6 source contains the cap regression correction and failure notes. | Authorize `git push origin --delete codex/wave281-regression-failures` after a fresh tip and containment check. |
| 39 | Delete `feat/faith-boost-resource-20260913` | Ref deletion changes shared state. Main contains the Faith Boost feature ref. | Authorize `git push origin --delete feat/faith-boost-resource-20260913` after a fresh tip and containment check. |
| 40 | Delete `feat/heart-for-lost-20260923` | Ref deletion changes shared state. Main contains the Heart for the Lost feature ref. | Authorize `git push origin --delete feat/heart-for-lost-20260923` after a fresh tip and containment check. |
| 41 | Delete `wave281-test-only-closeout-repair` | Ref deletion changes shared state. Main contains the merged PR #7 source ref. | Authorize `git push origin --delete wave281-test-only-closeout-repair` after a fresh tip and containment check. |
| 44 | Automatic PR Deploy Preview gate | The prior source push started a Deploy Preview despite the commit marker. The settled PR title remains in place and the verified alternative is missing. | Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title. |
| 50 | PR #6 merge | A merge changes main and PR #6 is uncertified. | “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.” |
| 51 | PR #6 closure | Closing the draft changes shared state and leaves 1,494 differing paths outside main through PR #6. | “Close PR #6 unmerged.” |
| 52 | PR #4 merge | A merge changes main and PR #4’s isolated hosted acceptance remains blocked. | “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.” |
| 53 | PR #4 closure | Closing the draft changes shared state and leaves 404 proposed paths outside main through PR #4. | “Close PR #4 unmerged.” |
| 55 | Exact-head Deploy Preview finding | A hosting setting or configuration change requires separate scope under the no-deploy gate. | Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title. The record specifies no single supported control or technical implementation owner. |

The four scope alternatives and a specific permitted preview-suppression mechanism remain record gaps in rows G4–G5. Launch remains held and outside this Round 4 decision package.
