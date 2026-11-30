# Round 4 Wave 281 SQL and CI verification

GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for both `refs/pull/6/head` and `refs/heads/dev/wave281-integrated-20261125`. `git merge-base --is-ancestor` against that head exited 0 for `e9372481` and 1 for both `b31300b4` and `1acc0f34`. The head is the original audit repair. The SQL repair and test/CI repair remain prepared. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6)

## Hosted and local SQL at the PR head

Both jobs in Actions run `46339199348` checked out GitHub's generated PR merge commit `15aa05746e0c954053f9b6ad554e655707522e73`. Its parents are main `c7883956d7d8fcf474f42d56c9fdce40e24749ae` and source `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. Git shows the complete tree is identical to the landed source, `cfe6286762faebc0c51a29f9d299e21150d10397`. The SQL job failed at `npm run test:sql`, at the same statement as the earlier run `45723545735`. The current job reported:

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
    at file:///home/runner/work/Lockliel/Lockliel/scripts/test-sql.mjs:151:3
##[error]Process completed with exit code 1.
```

The landed runner builds the fixture ledger from all 281 applied migrations at line 147 and executes the operational readiness block at line 151. The injected readiness update requires exactly 280 ledger entries. The runner tried it after migration `20261104142104_lockliel_expand_my_five_relationship_capacity.sql`, so the exact-280 guard raised the error. The fresh local CI command `npm run test:sql`, on Node 22.23.5, npm 10.9.9 and the disposable socket-only PostgreSQL 17.12 runner, also replayed 281 migrations, passed 17 files and exited 1 with the same error at line 151. [Current hosted SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361) · [Earlier hosted SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587561198) · [Landed runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Readiness guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15)

The prepared candidate runs the two rolled-back operational scenarios immediately after the exact migration-280 checkpoint `20261001211009`, with only the first 280 versions in the synthetic ledger. It then applies migration 281 and runs the 17 files. The fresh local candidate replay exited 0. The migration, SQL fixture and verification inputs are unchanged. [SQL patch](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7)

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

## Guarded unit suite, build and typecheck

In run `46339199348`, build job `141586564992` passed the dependency audit and build, then failed the unit step and skipped the separate typecheck step. The build generated `38/38` static pages. The unit output was `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`, exit 1. The fix-state reference was 2,851 total, 2,840 passed, zero failed and 11 skipped. Hosted totals and skips match, with 140 fewer passes and 140 additional failures. [Hosted build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [Round 2 fix-state record](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md)

Fresh local commands on the landed head ran with Node 22.23.5 and npm 10.9.9 in a full Git worktree. `npm run build` exited 0 with zero errors, `Compiled successfully in 45s`, `38/38` pages and `Form detection isolation: 5 exported HTML files updated.` `npm run test:unit` exited 1 with the following counts. `npm run typecheck` exited 0 with zero errors and `Types generated successfully`.

```text
# tests 2851
# pass 2703
# fail 137
# skipped 11
```

Against the green fix-state proof, the local landed total and skip counts match, with 137 fewer passes and 137 additional failures. Full history resolved all three shallow-checkout failures from the hosted result. Each of the other groups reproduced locally with the listed counts.

| Hosted failures | Cause and prepared resolution |
| --- | --- |
| 128 in `fixture-provenance-store.test.mjs` (27), `fixture-provision-independent-security.test.mjs` (10), `fixture-provision-operator.test.mjs` (19), `fixture-provision-wave10ir-security.test.mjs` (27) and `fixture-provision-workflow.test.mjs` (45) | The tests create restricted fixture children beneath `/private/tmp`, which the landed Linux workflow does not provision. The staged workflow creates the sticky parent and retains the child ownership and permission checks. |
| 6 in `member-hosted-installation-preparation.test.mjs` (1), `member-hosted-wave10im-security.test.mjs` (2), `provider-collector-independent-security.test.mjs` (2) and `provider-evidence-collector.test.mjs` (1 nested run) | Installation, copied bootstrap and collector fixtures depend on the same parent. The copied synthetic bootstrap also seals the local Node binary on Linux. The reviewed runtime pin is unchanged. |
| 2 in `fixture-provision-protected-input.test.mjs` | The PTY harness hard-codes macOS executable paths on Linux. The staged test selects the platform Python and the running Node binary while preserving the hidden input and terminal restoration assertions. |
| 1 in `member-hosted-recovery-launcher.test.mjs` | A positive Darwin runtime-pin assertion runs under Linux. The staged test deliberately asserts exact `RUNTIME_MISMATCH` on Linux and keeps the positive assertion on Darwin. A fresh Darwin positive run requires the pinned environment. |
| 3 in `myfive-release-migration.test.mjs` (2) and `member-hosted-installation-preparation.test.mjs` (1) | The default shallow checkout is missing the reviewed immutable Git objects `ecc5e6a` and `d51b90db66d5fc650e7b5139a8a5787ba6a994ac`. The staged workflow fetches full history and keeps the comparison assertions. |

The staged workflow also provisions `en_US.UTF-8` for the manual-handoff Python wrapper. The hosted wrapper passed this run. [Test and workflow patch](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) · [Round 3 failure grouping](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md)

The fresh candidate run used the exact staged tree in a network-disabled Debian container as a non-root user, with Node 22.23.5, npm 10.9.9, a full Git worktree, sticky `/private/tmp` and `en_US.UTF-8`. Build, guarded unit and typecheck each exited 0. Build printed `Compiled successfully in 49s`, generated `38/38` pages and isolated form detection in five exported HTML files. Typecheck printed `Types generated successfully`. The unit output matched the prior green proof and resolved every observed failure group. All 11 skips reported `Explicit installed official toolchain not supplied.` [Round 3 candidate output](https://github.com/eaglevisiondigital/Lockliel/blob/a2f8cefe139098cef2626c96e762e52744c34399/docs/coordination/round3-l3-wave281-verification.md#local-verification-on-the-approved-sequence)

```text
# tests 2851
# pass 2840
# fail 0
# skipped 11
```

## Verified application sequence and remaining evidence

The public Round 3 L3 branch preserves the exact linear sequence `e9372481` → `584942341a49e109dd98ecbb6ff720da4d61ee63` → `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`. Comparing each prepared commit with its original gives identical stable patch IDs `a417eff65de912a459131286f1354eae4723a486` and `d73b5306751f101475c9f5c1de7a52c8ac0847b0`, respectively. The SQL runner and README match their original repaired blobs. The first staged commit's `CURRENT_BUILD_STATE.md` also carries the previously landed audit entry, which is absent from the original SQL branch snapshot. The second staged commit has the same complete Git tree as `1acc0f34`. [Round 3 L3 branch](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round3-l3-20261130)

After permitted preview suppression is verified or the deploy scope changes, R4-L3 can fast-forward the PR #6 source from `e9372481` to `584942341a49e109dd98ecbb6ff720da4d61ee63`, read back the source and PR head and check the SQL patch, then fast-forward to `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` and repeat the readback and patch check. No evidence commit participates in either source update. No source push was attempted this round because the prior push created a PR Deploy Preview despite its commit marker and a permitted, verified suppression mechanism was unavailable. The round's exact authorizations cover the patches. The preview safeguard is the remaining prerequisite. [Prior no-deploy finding](https://github.com/eaglevisiondigital/Lockliel/blob/a01aee61b1a4033da90c93e2c6f33c0d9e07b644/docs/wave281-advance/round3-consolidation.md) · [Netlify skip documentation](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/#skip-a-deploy)

The resulting PR synchronize event is expected to run the existing GitHub workflow. Certification requires a passing hosted audit, build, guarded unit suite, typecheck and SQL job on that exact resulting head, followed by the fresh certification record. The current SQL and unit jobs fail and the hosted typecheck was skipped. Wave 281 on this line stands NOT CERTIFIED.
