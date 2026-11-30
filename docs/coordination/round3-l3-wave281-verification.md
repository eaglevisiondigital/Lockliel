# Round 3 Wave 281 SQL and unit verification

## PR #6 and SQL failure

Initial GitHub readback showed both the PR head ref and `dev/wave281-integrated-20261125` at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. Ancestry and patch checks found all three approved repairs absent. Subsequent readback showed both refs at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`, the original audit repair. GitHub `main` read back at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6)

On the initial head, the build job passed dependency installation, Netlify validation and tooling lint. The production dependency audit failed. Build, unit and typecheck were skipped. The SQL job replayed 281 migrations and passed the 17 fixture files, then failed the operational readiness fixture. [Run 45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) · [SQL job 139587561198](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587561198)

```text
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
    at file:///home/runner/work/Lockliel/Lockliel/scripts/test-sql.mjs:151:3
##[error]Process completed with exit code 1.
```

At line 147, the old runner builds the synthetic ledger from the full migration list. It then injects the exact readiness update into `tests/fixtures/course-280-readiness/checks.sql` and executes the fixture beginning at line 151. The `DO` guard in `supabase/verification/course-release-280/maintenance-readiness-update.sql` requires a ledger count of 280. The old runner supplies 281 entries and executes against the schema after `20261104142104_lockliel_expand_my_five_relationship_capacity.sql`. Local replay of the original head returned the same error and exit 1 after the 17 fixtures. [Original runner](https://github.com/eaglevisiondigital/Lockliel/blob/2e328aea384cf14e11e4b865f0d1111a5ccd88c9/scripts/test-sql.mjs#L147)

The SQL repair locates `20261001211009_lockliel_current_trusted_duration_progression.sql` at ordinal 280 and runs the two rolled-back operational scenarios immediately at that checkpoint, with only its 280 ledger entries. The runner then applies migration 281 and separately runs the 17 SQL test files. Migration and SQL fixture file bytes match the initial PR head. The repaired local invocation exited 0 in disposable PostgreSQL 17.12 with Node 22.23.5. The repaired runner also passed the existing catalog, email recovery and course ACL checks. The completed replay exposed no additional SQL failure. [SQL repair b31300b4](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7)

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

On the audit-only PR head `e9372481`, hosted dependency installation, Netlify validation, tooling lint and production audit passed. The audit printed `found 0 vulnerabilities`. The build passed and generated `38/38` static pages. Unit tests failed at 2,851 total, 2,700 passed, 140 failed and 11 skipped. Typecheck was skipped. The SQL job repeated the same post-fixture error and exit 1 after reporting `Passed 17 SQL test files.` [Run 46339199348](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job 141586564992](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job 141586565361](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

## Unit failure groups

| Round 2 failures | Recorded cause and repair |
| --- | --- |
| 128 across `fixture-provenance-store.test.mjs` (27), `fixture-provision-independent-security.test.mjs` (10), `fixture-provision-operator.test.mjs` (19), `fixture-provision-wave10ir-security.test.mjs` (27), and `fixture-provision-workflow.test.mjs` (45) | Offline fixtures and the durable ledger require a real `/private/tmp`. The workflow creates it with the sticky bit. The fixtures retain private child ownership and mode validation. |
| 6 across `member-hosted-installation-preparation.test.mjs` (1), `member-hosted-wave10im-security.test.mjs` (2), `provider-collector-independent-security.test.mjs` (2) and a nested runner in `provider-evidence-collector.test.mjs` (1) | These fixtures also require the temporary directory. The copied synthetic bootstrap additionally seals the Node binary in use on Linux. The reviewed launcher keeps its original runtime pin. |
| 2 in `fixture-provision-protected-input.test.mjs` | The PTY fixture uses platform Python and the current Node executable. It preserves its hidden input, success or interruption, and terminal restoration assertions. |
| 1 in `member-hosted-recovery-launcher.test.mjs` | The Python runtime fingerprint test requires exact `RUNTIME_MISMATCH` on Linux and retains the exact positive check on Darwin. This intentionally changes the Linux assertion. A fresh positive run still requires the pinned Darwin environment. |

Round 2 recorded a separate `en_US.UTF-8` requirement for the Python manual-handoff test. The hosted audit-only suite adds three failures to the guarded Round 2 count. The two My Five migration byte-comparison tests report `fatal: invalid object name 'ecc5e6a'.` The retained-source preparation audit fails in the shallow checkout and reads immutable Git blobs at `d51b90db66d5fc650e7b5139a8a5787ba6a994ac`. Full checkout (`fetch-depth: 0`) resolves both objects and retains all byte checks. The workflow also generates `en_US.UTF-8`. [Round 2 record](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md) · [Test and CI fix 1acc0f34](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3)

## Local verification on the approved sequence

The staged SQL commit is `584942341a49e109dd98ecbb6ff720da4d61ee63`, based directly on the landed audit commit. The staged test and CI commit is `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`, based directly on the staged SQL commit. Stable patch IDs equal the respective originals (`a417eff65de912a459131286f1354eae4723a486` and `d73b5306751f101475c9f5c1de7a52c8ac0847b0`). The SQL runner, README and four test and workflow files match their respective original repair blobs. The SQL runner and all migration and SQL fixture files are identical between the two staged commits.

On the combined state, a network-disabled Linux container ran the supported commands under an unprivileged account with Node 22.23.5, npm 10.9.9, a full Git checkout, `/private/tmp` with mode 1777 and `en_US.UTF-8`. Build, typecheck and guarded unit tests each exited 0. The 137 recorded failures and three hosted shallow-checkout deltas were absent. All 11 skips reported `Explicit installed official toolchain not supplied.`

```text
npm run build
Compiled successfully in 19.9s
Generating static pages using 4 workers (38/38)
Form detection isolation: 5 exported HTML files updated.

npm run typecheck
Types generated successfully

npm run test:unit
# tests 2851
# pass 2840
# fail 0
# skipped 11
```

## Application and hosted verification

Apply the approved `b31300b4` patch to PR #6 from landed `e9372481`, then verify the source and PR head and the SQL patch. Apply the separately approved `1acc0f34` patch to the resulting PR #6 head, then verify the source and PR head and the test and workflow patch. Each application is a normal fast-forward. Neither action requires the evidence commit. Both original commits and both staged commits include `[skip netlify]`.

At this checkpoint, GitHub readback still shows the PR #6 source and head at `e9372481`. Netlify created a Deploy Preview for that head despite the commit marker. Netlify documents the marker in the PR title for suppressing Deploy Previews. The existing title lacked the marker at the safety check. The remaining source pushes are held pending authorization and verification of the preview guard. [Netlify build skip documentation](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/#skip-a-deploy)

The hosted run on the eventual PR #6 head needs a passing production dependency audit, build, guarded unit tests, typecheck and SQL replay, including 17 passing SQL files and both operational scenarios. The local proof above leaves hosted closeout and a fresh certification record pending. Wave 281 on this line stands NOT CERTIFIED.
