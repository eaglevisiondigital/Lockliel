# Round 6 PR #6 certification checklist and decisions

**Wave 281 on this line stands NOT CERTIFIED.** GitHub returned OPEN DRAFT for PR #6, with both its head and `dev/wave281-integrated-20261125` at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The dependency repair has landed. The two remaining approved applications are staged and held at the Netlify Deploy Preview gate. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [R6-L1 establishment](https://github.com/eaglevisiondigital/Lockliel/blob/888e37b24a9d605a14c7279eff0b10a50635f2bb/docs/wave281-advance/round6-round5-establishment.md)

## Certification checklist

All 14 Round 5 labels remain in their issued order. The close is **6 PASS / 7 FAIL / 1 DAVID-DECISION**. The hosted PASS rows refer to the historical run on the same source tree, read back again in Round 6. GitHub run `46339199348` checked out synthetic merge `15aa05746e0c954053f9b6ad554e655707522e73` with the same complete tree `cfe6286762faebc0c51a29f9d299e21150d10397` as the landed source. [Round 5 checklist](https://github.com/eaglevisiondigital/Lockliel/blob/9d95ecf9b8be8f68c5fbb3d7cc997ad25ec1e62e/docs/wave281-advance/round5-pr6-certification-and-decisions.md#certification-checklist) · [Hosted build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [Hosted SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

| Item | State | Evidence, cause and owner or decision reference |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | R6-L1 and R6-L2 verified the original dependency repair and both GitHub refs at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The hosted checkout, PR source and original repair share tree `cfe6286762faebc0c51a29f9d299e21150d10397`. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | D1 in the [standalone decision](round6-david-package.md#preview-suppression-for-the-two-remaining-approved-pushes). R6-L1 read back preview `6b0cdb04476a591442c77e2f` as `ready`, context `deploy-preview`, at the exact audit SHA despite its `[skip netlify]` marker. David owns the authorization. |
| SQL replay repair and test/CI fix landed in order | FAIL | F1. CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The SQL and test/CI ancestry checks each exited 1. Both prepared applications are held because the prior source push created a ready Deploy Preview and a permitted suppression control remains unverified. R6-L3 owns performing and verifying both ordered fast-forwards after the control is authorized and verified. |
| Hosted setup and dependencies | PASS | R6-L1 and R6-L3 read back historical run `46339199348` as `Run npm ci=success`, `Run npm run validate:netlify=success` and `Run npm run lint:tooling=success` in job `141586564992`, plus `Install PostgreSQL 17 from the official PostgreSQL repository=success` in job `141586565361`. |
| Hosted production dependency audit | PASS | R6-L2 read back `Production dependency audit=success` and `found 0 vulnerabilities` from step 7, run `46339199348`, job `141586564992`. A fresh local Node 22.23.5/npm 10.9.9 clean install reported `added 733 packages in 53s`. The exact CI audit command exited 0 with `found 0 vulnerabilities`. The original five findings all map to the landed repair. |
| Hosted SQL replay | FAIL | F2. CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348`, job `141586565361`, exited 1. `Passed 17 SQL test files.` preceded `Error: psql failed: ERROR:  Expected280 closed maintenance required` at `scripts/test-sql.mjs:151:3`. The runner gives the exact-280 fixture a 281-entry ledger. R6-L3 reproduced this on the landed tree and passed both 280 operational checks on the staged tree. R6-L3 owns the repaired-head hosted SQL readback after application. |
| Hosted build | PASS | R6-L3 read back `Build=success` in run `46339199348`, job `141586564992`. The historical log reports `Compiled successfully in 13.5s`, `Generating static pages using 3 workers (38/38)` and `Form detection isolation: 5 exported HTML files updated.` |
| Hosted guarded unit suite | FAIL | F3. CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348`, job `141586564992`, exited 1 with `# tests 2851`, `# pass 2700`, `# fail 140` and `# skipped 11`. R6-L3 reconciled 128 cases in the missing fixture parent group, six related fixture/runtime cases, two hard-coded PTY paths, one Darwin assertion on Linux and three missing Git objects in shallow checkout. R6-L3 owns the green hosted rerun on the repaired head. |
| Hosted typecheck | FAIL | F4. CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348`, job `141586564992`, returned `Run npm run typecheck=skipped` because the preceding unit step failed. R6-L3 owns the hosted typecheck readback after the unit gate passes. |
| Local build on the landed source | PASS | R6-L3 fresh landed `npm run build` exited 0 with `Compiled successfully in 22.3s`, `38/38` static pages and `Form detection isolation: 5 exported HTML files updated.` Node 22.23.5 and npm 10.9.9. |
| Local guarded units on the landed source | FAIL | F5. CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. R6-L3 fresh landed `npm run test:unit` exited 1 with `# tests 2851`, `# pass 2703`, `# fail 137` and `# skipped 11`. Full history resolved the three shallow-checkout cases. The four remaining fixture, runtime and platform groups totaled `128 + 6 + 2 + 1 = 137`. The staged run resolved all 137. R6-L3 owns the green local run on the updated source. |
| Local typecheck on the landed source | PASS | R6-L3 fresh landed `npm run typecheck` exited 0 with `Types generated successfully` and zero errors. |
| Green hosted closeout and local build and units on the final repaired source | FAIL | F6. CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348` concluded `failure` because SQL and units failed. Typecheck was skipped. The preview gate holds the verified repaired tree off the PR source. R6-L3 owns exact-head hosted SQL, build, units and typecheck plus the exact-head local checks. R6-L2 owns the hosted audit readback on that head. |
| Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | F7. CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The landed hosted SQL and units failed, hosted typecheck was skipped and the repaired head remains staged. R6-L5 owns publishing the fresh certification record after all required final-head evidence passes. |

Fresh Round 6 staged proof at `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` reproduced the fixed unit-state counters `2851 / 2840 / 0 / 11` in total/pass/fail/skip order. It passed both exact-280 operational checks and all 17 SQL files after replaying 281 migrations. Its build compiled in 30.2s, generated `38/38` static pages, and isolated form detection in five files. Typecheck printed `Types generated successfully`. All four checks exited 0. Eleven unit skips reported `Explicit installed official toolchain not supplied.` These results are for the staged candidate. [R6-L2 audit](https://github.com/eaglevisiondigital/Lockliel/blob/2e1b0df0c91c1f93ab1205125bc71cfe598a08c0/docs/wave281-advance/round6-pr6-audit.md) · [R6-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md)

## A. What merging PR #6 into main would do

**PARTIALLY CONTAINED.** The pre-audit comparison recorded four main-only commits, 172 source-only commits and 1,494 proposal paths. Round 6 independently read back `c7883956d7d8fcf474f42d56c9fdce40e24749ae` and `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The comparison returned `4 173` and `1496 files changed, 254445 insertions(+), 792 deletions(-)`. Exactly 1,494 proposal paths differ from main. Main already holds byte-identical versions of `tests/my-lockliel-platform.test.mjs` and `docs/wave281-regression/FAILURES.md` through PR #7. [Pinned comparison](https://github.com/eaglevisiondigital/Lockliel/compare/c7883956d7d8fcf474f42d56c9fdce40e24749ae...e93724814767dc8b59bcc6fa85f71cc9c251ef86)

| Differing paths | Group | What a merge would bring to main |
| ---: | --- | --- |
| 1,091 | Documentation | Wave, engineering, course and member evidence. |
| 110 | Tests | Course, member, My Five, provider and fixture coverage. |
| 86 | Scripts | Hosted member, provisioning, provider evidence, environment and acceptance tooling. |
| 52 | Supabase | SQL fixtures and seven migrations for the course engine, authorization, trusted duration and My Five capacity. |
| 51 | Review | Review assets and prototypes. |
| 34 | Library | Readiness, member read models, course and faith journey logic. |
| 26 | Netlify | Course and member functions, guards and hosted adapters. |
| 25 | Components | Member, faith journey, share review and owner privacy UI. |
| 11 | App | My Lockliel routes and layouts. |
| 8 | Repository root | Configuration and engineering records plus the landed production dependencies and lockfile. |

Main's carried guarded suite was `502 / 497 / 5 / 0`. The separate Round 2 L4 Auth correction at `65866d44` recorded `502 / 498 / 4 / 0`. PR #6 would bring the larger landed suite measured at `2851 / 2700 / 140 / 11` on hosted CI and `2851 / 2703 / 137 / 11` in fresh full-history local verification. Merging the uncertified line makes main the uncertified line. [Main baseline and Auth correction](https://github.com/eaglevisiondigital/Lockliel/blob/888e37b24a9d605a14c7279eff0b10a50635f2bb/docs/wave281-advance/round6-round5-establishment.md#i-mains-audit-settlement-and-inventory) · [R6-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md)

## B. What closing PR #6 unmerged would do

Closing it would leave 1,494 paths across all ten named groups outside main through this PR. Main would retain the matching PR #7 My Five test and failure-note evidence. The source branch and repair branches retain the integrated and prepared work. Closing the PR would end this draft's route to main. [Prior containment and retention](https://github.com/eaglevisiondigital/Lockliel/blob/9d95ecf9b8be8f68c5fbb3d7cc997ad25ec1e62e/docs/wave281-advance/round5-pr6-certification-and-decisions.md#b-what-closing-pr-6-unmerged-would-do)

| Branch | Retained evidence or content |
| --- | --- |
| `dev/wave281-integrated-20261125` | Integrated work and landed audit repair `e9372481`. |
| `codex/lockliel-advance-l2-audit-20261129` | Original audit repair `e9372481`, also present on the PR source. |
| `codex/wave281-sql-replay-repair-20261129` | Original SQL repair `b31300b4`, absent from the PR source. |
| `codex/lockliel-round2-l2-audit-20261129` | Round 2 audit evidence and prepared sequence. |
| `codex/lockliel-round2-l3-20261129` | Original test/CI fix `1acc0f34`, absent from the PR source, and Round 2 evidence. |
| `codex/lockliel-round3-l2-audit` | Round 3 audit evidence and automatic preview finding. |
| `codex/lockliel-round3-l3-20261130` | Prepared ordered applications `58494234` and `ade2ba1b`, with verification. |
| `codex/lockliel-round4-l2` and `codex/lockliel-round4-l3` | Round 4 audit, SQL, units, build and typecheck evidence. |
| `codex/lockliel-round5-l2` and `codex/lockliel-round5-l3` | Round 5 landed and staged evidence. |
| `codex/lockliel-round6-l2` and `codex/lockliel-round6-l3` | Round 6 audit, SQL, units, build and typecheck evidence. Both handoffs found zero additional fixes requiring application. |

The separate suppression commit described in the compressed finish remains a record gap. DT owns obtaining its branch, SHA, change, verification and matching decision wording. [R6-L1 record gaps](https://github.com/eaglevisiondigital/Lockliel/blob/888e37b24a9d605a14c7279eff0b10a50635f2bb/docs/wave281-advance/round6-round5-establishment.md#record-gaps)

## C. Recommendation and owner words

The recommendation is to keep PR #6 open as a draft pending verified preview suppression, the two approved applications and exact-head certification. Hosted SQL and units failed, and hosted typecheck was skipped. Closing the draft leaves 1,494 differing paths outside main through PR #6.

David owns authorizing the control preserving the PR title or continuing the hold. The engineer verifies the authorized control. R6-L3 then fast-forwards the source to `584942341a49e109dd98ecbb6ff720da4d61ee63`, checks GitHub's source ref, PR head and patch, then fast-forwards to `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` and repeats those checks. R6-L2 owns the hosted audit readback. R6-L3 owns the other hosted stages and exact-head local validation. R6-L5 owns certification record publication after the required evidence passes. [Prepared applications](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md) · [David package](round6-david-package.md)

- Keep open · “Keep PR #6 open as a draft pending the approved applications and certification.”
- Merge · “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.”
- Close · “Close PR #6 unmerged.”
