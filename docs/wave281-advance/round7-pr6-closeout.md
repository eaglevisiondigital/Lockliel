# Round 7 PR #6 closeout evidence

GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for both the source branch `dev/wave281-integrated-20261125` and `refs/pull/6/head`. PR #6 is OPEN DRAFT into `main`, and PR #4 is OPEN DRAFT at `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098`. The advertised main ref is `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. The PR metadata payload separately reports a `base_sha` of `1599ab271e0120a5cdc4e38e225ba749dd214721`. The fetched synthetic merge ref `15aa05746e0c954053f9b6ad554e655707522e73` parents are the advertised main and source commits, and its tree `cfe6286762faebc0c51a29f9d299e21150d10397` equals the source tree. The Actions checkout logs independently name the same main and source parents. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4) · [Hosted jobs](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348)

[Round 6 establishment](round7-round6-establishment.md) · [Working inventory](round7-working-inventory.md)

## Approved application disposition

| Approved original, in order | Round 7 readback | Verified prepared content or remaining action |
| --- | --- | --- |
| `e93724814767dc8b59bcc6fa85f71cc9c251ef86` | Ancestry exit 0. Exact landed ref and original audit fix. | Stable patch ID `7b3af012f82d179438b98bd52fc2d609dbb27fb9`. [Landed audit commit](https://github.com/eaglevisiondigital/Lockliel/commit/e93724814767dc8b59bcc6fa85f71cc9c251ef86) |
| `b31300b48f30bfc4f6feec487bd81de964faaea7` | Ancestry exit 1 for the original and prepared application. The standing preview gate held this update before transmission. | Original and staged `584942341a49e109dd98ecbb6ff720da4d61ee63` share stable patch ID `a417eff65de912a459131286f1354eae4723a486` and identical `README.md` and `scripts/test-sql.mjs` blobs. The staged state preserves the landed audit entry in `CURRENT_BUILD_STATE.md`. At unchanged `e9372481`, R7-3 owns the recorded fast-forward to `58494234`, then source and PR ref and patch verification when the gate clears. [Original SQL fix](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7) · [Prepared SQL fix](https://github.com/eaglevisiondigital/Lockliel/commit/584942341a49e109dd98ecbb6ff720da4d61ee63) |
| `1acc0f342b02184f388a7c5231a29004d91661a3` | Ancestry exit 1 for the original and prepared application. The standing preview gate and the preceding SQL application held this update before transmission. | Original and staged `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` share stable patch ID `d73b5306751f101475c9f5c1de7a52c8ac0847b0` and tree `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. R7-3 owns the recorded fast-forward to `ade2ba1b` after SQL and its readback, then the same verification. [Original test/CI fix](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) · [Prepared test/CI fix](https://github.com/eaglevisiondigital/Lockliel/commit/ade2ba1bcb876c0d11294e78b94bdf81c4b64b13) |

The prior source update started Netlify Deploy Preview `6b0cdb04476a591442c77e2f` at this same source head even with its commit marker. GitHub still returns `netlify/lockliel/deploy-preview=success`. The published gate record places the PR marker in the title and preserves the settled title. R7-1 found a named identity gap for the separately authorized suppression commit, so the two approved ordered applications remain held before transmission. This is an operational gate, with no GitHub rejection to quote. DT owns obtaining the exact suppression SHA, source branch, change and verification. The engineer owns verification of the identified and authorized prevention mechanism. David owns authorization if a different mechanism is required. If gate clearance moves the source, R7-3 must re-establish the head and verify exact ordered patch applicability again before updating it. [R6-L3 gate and ordered route](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md#github-source-and-prepared-application-order) · [R7-1 evidence](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round7-l1)

## Hosted checks on landed `e93724814767dc8b59bcc6fa85f71cc9c251ef86`

GitHub's completed PR run `46339199348` concluded `failure` and is the run returned for the exact source SHA. Build job `141586564992` returned success for checkout, Node setup, `npm ci`, Netlify validation, tooling lint, the production audit, and build. Unit testing failed and typecheck was skipped. SQL job `141586565361` installed PostgreSQL 17 successfully and failed the replay step. [Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
HEAD is now at 15aa057 Merge e93724814767dc8b59bcc6fa85f71cc9c251ef86 into c7883956d7d8fcf474f42d56c9fdce40e24749ae
found 0 vulnerabilities
✓ Compiled successfully in 13.5s
✓ Generating static pages using 3 workers (38/38) in 950ms
Form detection isolation: 5 exported HTML files updated.
# tests 2851
# pass 2700
# fail 140
# skipped 11
##[error]Process completed with exit code 1.
```

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
    at file:///home/runner/work/Lockliel/Lockliel/scripts/test-sql.mjs:151:3
##[error]Process completed with exit code 1.
```

The historical closeout run `45723545735` tested source `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` before the audit repair. Build job `139587560892` logged `5 vulnerabilities (1 moderate, 3 high, 1 critical)` and exit 1. Build, units and typecheck were skipped. SQL job `139587561198` logged the exact same `Expected280 closed maintenance required` and exit 1. [Historical build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587560892) · [Historical SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587561198)

The five historic production findings map to the exact landed repair. The versions below are the before and landed versions as corroborated in the committed audit record. [R6-L2 audit mapping](https://github.com/eaglevisiondigital/Lockliel/blob/2e1b0df0c91c1f93ab1205125bc71cfe598a08c0/docs/wave281-advance/round6-pr6-audit.md#hosted-audit-on-the-landed-tree)

| Dependency path | Severity | Before | Landed |
| --- | --- | --- | --- |
| `@hookform/resolvers` → `ajv` → `fast-uri` | Moderate | `3.1.8` | `3.1.9` |
| `next` | Critical | `16.3.6` | `16.4.5` |
| `next` → `sharp` | High | `0.35.4` | `0.35.6` |
| `next` → `postcss` → `source-map-js` | High | `1.2.1` | `1.2.4` |
| `zod` and resolver peer | High | `3.25.76` | `4.6.7` |

## Local checks on landed `e93724814767dc8b59bcc6fa85f71cc9c251ef86`

Commands ran with Node `22.23.5` and npm `10.9.9` in a clean full-history worktree. The CI-equivalent SQL command ran PostgreSQL `17.12` with the repository's disposable, socket-only runner. `npm ci` exited 0 and printed `added 733 packages, and audited 734 packages in 1m`. Its full dependency summary also printed `28 vulnerabilities (1 low, 14 moderate, 12 high, 1 critical)`. The explicit production-only CI gate ran after the install and printed `found 0 vulnerabilities` at exit 0. The full report includes development dependencies. The production gate uses `--omit=dev`.

| Local command | Exit | Selected output |
| --- | --- | --- |
| `npm audit --omit=dev --audit-level=high` | 0 | `found 0 vulnerabilities` |
| `npm run test:sql` | 1 | `Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).` Then `Passed 17 SQL test files.` and `Error: psql failed: ERROR:  Expected280 closed maintenance required` at `scripts/test-sql.mjs:151:3`. The operational fixture failed after all 17 files passed. |
| `npm run build` | 0 | `✓ Compiled successfully in 24.0s`, `✓ Generating static pages using 4 workers (38/38) in 1278ms`, `Form detection isolation: 5 exported HTML files updated.` Zero errors. |
| `npm run test:unit` after build completed | 1 | `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11`, `# cancelled 0`. All 11 skips report `Explicit installed official toolchain not supplied.` |
| `npm run typecheck` | 0 | `✓ Types generated successfully`. `tsc --noEmit` had zero errors. |

An initial local unit run started before the build completed and produced `ENOENT` on exported HTML. That run counted `2843 / 2683 / 149 / 11` and is excluded from source comparisons. After the expected build exports existed, the same guarded command cleared all missing-export errors and yielded the cited `2851 / 2703 / 137 / 11`. The fixture, PTY and Darwin failures in the completed run reconcile to the previous full-history evidence.

### SQL diagnosis and closing action

At `scripts/test-sql.mjs:147`, landed code maps all 281 migrations into the synthetic ledger, and the operational fixture is invoked at line 151 after replay. The fixture guard requires exactly 280 ledger rows and prior maintenance state. The original `b31300b4` and prepared `58494234` put both rolled-back operational checks at the 280 checkpoint, then apply 281 and run the 17 files. Local and hosted logs show this same single diagnosed fault. The migration files, SQL tests and verification SQL trees are byte-identical between the landed and staged sources. R7-3 owns the ordered application and exact-head replay after the preview gate clears. [Landed runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Fixture guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15) · [Prepared SQL fix](https://github.com/eaglevisiondigital/Lockliel/commit/584942341a49e109dd98ecbb6ff720da4d61ee63)

### Guarded units comparison and closing action

| Evidence | Total | Pass | Fail | Skip | Delta of Round 7 local landed result, total/pass/fail/skip |
| --- | ---: | ---: | ---: | ---: | --- |
| R7 landed local | 2,851 | 2,703 | 137 | 11 | Matched baseline for this comparison. |
| R2 original fix proof | 2,851 | 2,840 | 0 | 11 | `0 / −137 / +137 / 0`. The four local failure groups in the next table account for all 137. |
| R4 landed hosted | 2,851 | 2,700 | 140 | 11 | `0 / +3 / −3 / 0`. Full Git history clears the three pinned-object cases. |
| R6 landed local | 2,851 | 2,703 | 137 | 11 | `0 / 0 / 0 / 0`. Every failure group matches. |
| R6 staged local | 2,851 | 2,840 | 0 | 11 | `0 / −137 / +137 / 0`. The prepared applications and fixture setup resolved all four local groups on that staged state. |
| R7 landed hosted | 2,851 | 2,700 | 140 | 11 | `0 / +3 / −3 / 0`. Same three cases as the R4 hosted comparison. |

[R2 fix-state proof](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md) · [R4 verification](https://github.com/eaglevisiondigital/Lockliel/blob/4eb863ec5772839725afb323c124b5f578baf68d/docs/coordination/round4-l3-wave281-verification.md) · [R6 verification](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md)

| Group | Local | Hosted | Diagnosis and closing action |
| --- | ---: | ---: | --- |
| Missing fixture parent | 128 | 128 | `fixture-provenance-store` 27, `fixture-provision-independent-security` 10, `fixture-provision-operator` 19, `fixture-provision-wave10ir-security` 27, `fixture-provision-workflow` 45. Their fixture helpers call `mkdtemp` under `/private/tmp`, which the landed Linux workflow leaves absent. One exact diagnostic is `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-provenance-offline-XXXXXX'`. The approved workflow creates the sticky temp parent. |
| Related fixture and runtime cases | 6 | 6 | `member-hosted-installation-preparation` 1, `member-hosted-wave10im-security` 2, `provider-collector-independent-security` 2, `provider-evidence-collector` 1 nested runner. These fixtures and nested runs share the prerequisite. The approved synthetic Linux bootstrap also seals the running Node interpreter. |
| PTY executable selection | 2 | 2 | `fixture-provision-protected-input` spawns macOS Python and Node paths, yielding the failed disposable PTY test `null !== 0`. The approved test patch chooses platform Python and the running Node binary. |
| Darwin runtime assertion | 1 | 1 | `member-hosted-recovery-launcher` runs the positive Darwin assertion on Linux. The approved Python patch expects exact runtime mismatch on Linux and keeps the Darwin positive case. |
| Shallow checkout objects | 0 | 3 | `myfive-release-migration` 2 and `member-hosted-installation-preparation` 1 require pinned Git objects. The local full history contains them, while the hosted default shallow checkout lacks them. The approved workflow requests full history. |

Every reproduced group is diagnosed and owned by R7-3. The closing action is the approved test/CI application after SQL and preview clearance, then fresh local and hosted units and hosted typecheck from the updated source. The tests, workflow and published approved patch supply the causes and repairs. The historical staged run remains evidence for the staged candidate. The exact production audit, SQL and unit scope established zero additional beyond-scope fixes. [Approved test/CI patch](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) · [Historical file-level grouped proof](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md#guarded-units-build-and-typecheck)

## Round 7 FAIL register

All positions below apply to `e93724814767dc8b59bcc6fa85f71cc9c251ef86` with the exact-head or staged evidence scoped above. PR synchronization from a permitted source update triggers fresh hosted CI. The preview gate means the required repaired-head run is still pending. [Current hosted run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348)

| Item | Closing form |
| --- | --- |
| F1 · SQL replay repair and test/CI fix landed in order | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Both applications have ancestry exit 1. The automatic preview risk and unverified suppression identity held them before transmission. R7-3 owns the two ordered applications and readbacks when a permitted preview control is verified. DT owns obtaining the suppression identity. |
| F2 · Hosted SQL replay | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. SQL job `141586565361` and fresh local replay failed at the exact-280 fixture after both loaded the 281-entry ledger. R7-3 owns local and hosted replay after SQL lands. |
| F3 · Hosted guarded unit suite | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Job `141586564992` failed 140 cases across the fixture, platform, and shallow history groups. R7-3 owns a passing rerun after the approved test/CI application. |
| F4 · Hosted typecheck | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The job's preceding guarded unit failure skipped the hosted typecheck step. R7-3 owns the successful hosted readback after the unit gate passes. |
| F5 · Local guarded units on the landed source | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The four reproduced fixture and platform groups account for 137 failures in the valid late local run. R7-3 owns the green local run on the updated landed source. |
| F6 · Green hosted closeout and local build and units on the final repaired source | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The preview gate holds the verified repairs staged. Run `46339199348` failed SQL and units and skipped typecheck. The build and production audit pass locally and hosted at the current source and are closed on that scope. R7-3 owns every required final-head local and hosted check after the applications. |
| F7 · Fresh certification record required by the Wave 281 integrated CI closeout work order | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Current hosted SQL and units failed, hosted typecheck was skipped, and repaired-head evidence is pending. R7-5 owns publication after all required evidence passes. |
