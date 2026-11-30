# Round 6 Wave 281 replay, units, build and typecheck

## GitHub source and prepared application order

At start GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for both `refs/heads/dev/wave281-integrated-20261125` and `refs/pull/6/head`. On its fetched, full history, `git merge-base --is-ancestor` returned `e9372481=0`, `b31300b4=1`, `1acc0f34=1`. The audit repair is landed. The SQL and test/CI applications remain staged in the approved order. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6)

The previous source push created ready Deploy Preview `6b0cdb04476a591442c77e2f` despite `[skip netlify]`. The standing no-deploy gate held both approved source updates before transmission. David owns authorizing a verified permitted suppression control or continuing the hold. Once authorized, the engineer verifies the control. The exact technical control and its implementation owner are record gaps. After verification, R6-L3 owns both applications and their GitHub readbacks. [Round 6 gate record](https://github.com/eaglevisiondigital/Lockliel/blob/888e37b24a9d605a14c7279eff0b10a50635f2bb/docs/wave281-advance/round6-round5-establishment.md) · [Previously observed Netlify preview](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f)

The prepared sequence is `e93724814767dc8b59bcc6fa85f71cc9c251ef86` → `584942341a49e109dd98ecbb6ff720da4d61ee63` → `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`. Original `b31300b48f30bfc4f6feec487bd81de964faaea7` and its prepared application have stable patch ID `a417eff65de912a459131286f1354eae4723a486` and identical `scripts/test-sql.mjs` and `README.md` blobs. The prepared continuity document retains the landed audit entry. Original `1acc0f342b02184f388a7c5231a29004d91661a3` and its prepared application have stable patch ID `d73b5306751f101475c9f5c1de7a52c8ac0847b0` and identical full tree `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. Migration, SQL-test and operational SQL inputs are byte-identical across source and candidate. [Published staged history](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round3-l3-20261130) · [Round 2 approval-order evidence](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md)

The recorded source action after gate clearance and fresh readback at `e9372481` is the fast-forward to `584942341a49e109dd98ecbb6ff720da4d61ee63`, followed by readback of the branch and PR refs and verification of the prepared patch. Then fast-forward to `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` and repeat those checks. If the clearing action moves the PR source, the owner must establish the resulting head and reverify ordered patch applicability before any source update. PR synchronization is expected to start hosted CI on the resulting head. [Round 5 ordered applications](https://github.com/eaglevisiondigital/Lockliel/blob/9d95ecf9b8be8f68c5fbb3d7cc997ad25ec1e62e/docs/wave281-advance/round5-pr6-certification-and-decisions.md)

## Hosted SQL and the isolated local replay

The current finished PR run is `46339199348` (`failure`). Its SQL job `141586565361` and build job `141586564992` checked out merge commit `15aa05746e0c954053f9b6ad554e655707522e73`. Its full tree `cfe6286762faebc0c51a29f9d299e21150d10397` matches the source tree. GitHub returned the following SQL job output. [Current hosted SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
    at file:///home/runner/work/Lockliel/Lockliel/scripts/test-sql.mjs:151:3
##[error]Process completed with exit code 1.
```

Historical run `45723545735`, SQL job `139587561198`, logged the same `Expected280 closed maintenance required` and exit 1. On the current head `scripts/test-sql.mjs:147–151` builds the operational fixture's synthetic ledger from all 281 migrations and injects `maintenance-readiness-update.sql` after migration 281. That SQL has a guard requiring 280 ledger rows plus the prior maintenance state. The candidate instead executes both rolled-back operational fixtures at `20261001211009` with 280 entries, then applies migration 281 and runs the 17 SQL files. The current hosted tree matches the landed source and the repair is absent from that history, which accounts for the hosted failure. [Historical SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587561198) · [Landed SQL runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Readiness guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15)

Fresh `npm run test:sql` on Node `22.23.5` and PostgreSQL `17.12` used the repository's disposable, verified socket-only cluster. On landed `e9372481` it exited `1` after `Passed 17 SQL test files.` and `Error: psql failed: ERROR:  Expected280 closed maintenance required` at `scripts/test-sql.mjs:151:3`. On staged `ade2ba1b` it exited `0` and reported:

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

Hosted replay on the repaired head remains R6-L3's remainder after the source applications clear the gate.

## Guarded units, build and typecheck

GitHub job `141586564992` logged `✓ Compiled successfully in 13.5s` and `✓ Generating static pages using 3 workers (38/38) in 950ms`. Its guarded-unit step exited `1` with `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`. GitHub readback returned `Run npm run typecheck=skipped` after the failed unit step. The build evidence applies to the landed tree. [Current hosted build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992)

Fresh local `npm run build`, `npm run test:unit` and `npm run typecheck` used Node `22.23.5`, npm `10.9.9`, full Git history, and separate non-root Debian containers with networking disabled. Both used a clean install from the identical pinned lockfile. The landed container reflected the source workflow's missing fixture parent. The staged container provided the approved sticky `/private/tmp` and `en_US.UTF-8`.

| Local state | Build | Guarded units | Typecheck |
| --- | --- | --- | --- |
| Landed `e9372481` | Exit `0`, `Compiled successfully in 22.3s`, `38/38` static pages | Exit `1`, `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11` | Exit `0`, `Types generated successfully` |
| Staged `ade2ba1b` | Exit `0`, `Compiled successfully in 30.2s`, `38/38` static pages | Exit `0`, `# tests 2851`, `# pass 2840`, `# fail 0`, `# skipped 11` | Exit `0`, `Types generated successfully` |

Both builds logged `Form detection isolation: 5 exported HTML files updated.` Both builds and typechecks had zero errors. Both unit logs contained 11 instances of `Explicit installed official toolchain not supplied.` The fresh landed counts match the Round 5 closing local counts. The Round 4 hosted reading and the re-read hosted result are both `2851 / 2700 / 140 / 11`. The fresh landed full-history run resolves the three checkout-dependent cases in that hosted result and reproduces the other four groups, `128 + 6 + 2 + 1 = 137`. The fresh staged counts match Round 2's fix-state proof and Round 5's staged reading. The candidate resolves all reproduced landed groups. [Round 4 comparison](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) · [Round 5 verification](https://github.com/eaglevisiondigital/Lockliel/blob/ae219a9fd96910d1baaa6dcd9b7bb1b9a04e03fb/docs/coordination/round5-l3-wave281-verification.md)

The diagnosed groups in the hosted source job and the approved repair are as follows. [Round 5 failure grouping](https://github.com/eaglevisiondigital/Lockliel/blob/ae219a9fd96910d1baaa6dcd9b7bb1b9a04e03fb/docs/coordination/round5-l3-wave281-verification.md#guarded-units-build-and-typecheck) · [Approved test and CI patch](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3)

| Failures | Files and cause | Closing action |
| --- | --- | --- |
| 128 | `fixture-provenance-store.test.mjs` (27), `fixture-provision-independent-security.test.mjs` (10), `fixture-provision-operator.test.mjs` (19), `fixture-provision-wave10ir-security.test.mjs` (27) and `fixture-provision-workflow.test.mjs` (45) expect `/private/tmp`, which the landed Linux workflow leaves absent. | Apply the approved workflow that supplies the sticky parent and retains private fixture permissions. R6-L3 verifies the final result. |
| 6 | `member-hosted-installation-preparation.test.mjs` (1), `member-hosted-wave10im-security.test.mjs` (2), `provider-collector-independent-security.test.mjs` (2) and `provider-evidence-collector.test.mjs` (1 nested run) share that prerequisite. The synthetic Linux bootstrap also needs to seal the running Node binary. | Apply the approved workflow and synthetic bootstrap patch. R6-L3 verifies the final result. |
| 2 | `fixture-provision-protected-input.test.mjs` hard-codes macOS Python and Node paths for its PTY scenarios. | Apply the approved test patch that selects platform Python and the running Node binary while preserving hidden-input and terminal-restoration checks. R6-L3 verifies the final result. |
| 1 | `member-hosted-recovery-launcher.test.mjs` invokes a positive Darwin runtime-pin assertion under Linux. | Apply the approved Linux assertion for exact `RUNTIME_MISMATCH`; Darwin retains its positive assertion. R6-L3 verifies the final result. |
| 3 | `myfive-release-migration.test.mjs` (2) and `member-hosted-installation-preparation.test.mjs` (1) read immutable Git objects that the shallow Actions checkout lacks. | Apply the approved full-history checkout setting with original fixture assertions. R6-L3 verifies the final result. |

## Fail register

| Item | Round 6 closing form |
| --- | --- |
| F1 · SQL replay repair and test/CI fix landed in order | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Both patches are absent by ancestry. The previous source push triggered a ready Deploy Preview despite the marker, and the gate holds until a permitted mechanism is authorized and verified. R6-L3 owns both ordered applications and GitHub readbacks after gate clearance. |
| F2 · Hosted SQL replay | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348`, job `141586565361`, exits 1 because the exact-280 fixture gets a 281-entry ledger. Round 6 repeated the failure on the source and passed the candidate replay. R6-L3 owns the repaired-head hosted readback after application. |
| F3 · Hosted guarded unit suite | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Run `46339199348`, job `141586564992`, failed 140 cases in the five groups above. R6-L3 owns the green hosted rerun after the test/CI application. |
| F4 · Hosted typecheck | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The failing unit step in job `141586564992` skipped the subsequent typecheck. R6-L3 owns hosted readback after the unit gate passes. |
| F5 · Local guarded units on the landed source | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Fresh landed `npm run test:unit` exited `1` (`2851 / 2703 / 137 / 11`). The four reproduced fixture and platform groups total 137, and the fresh staged run resolved them (`2851 / 2840 / 0 / 11`, exit `0`). R6-L3 owns the green local run on the updated source after gate clearance. |
| F6 · Green hosted closeout and local build and units on the final repaired source | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The preview gate keeps the repaired tree staged. The current run `46339199348` failed SQL and units and skipped typecheck. R6-L3 owns final-head replay, build, units and typecheck evidence. R6-L2 owns the hosted audit readback. |
| F7 · Fresh certification record required by the Wave 281 integrated CI closeout work order | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Current hosted SQL and units failed, hosted typecheck skipped and repaired-head evidence is pending. R6-L5 owns publication after all required final-head checks pass. |

The established SQL and unit failure groups are covered by the two already-approved patches. The fresh candidate replay, build, units, and typecheck passed. There is no additional fault established for a beyond-scope fix package.
