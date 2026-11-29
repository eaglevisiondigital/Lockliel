# Round 2 Wave 281 SQL and test verification

GitHub showed draft PR #6 and `dev/wave281-integrated-20261125` at
`2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. Both Git ancestry checks exited 1.
The audit repair `e9372481` and the SQL replay repair `b31300b4` are still on
their repair branches, with no landed order to verify. The hosted readback
showed the production dependency audit and SQL replay failed. Build, guarded unit
tests, and typecheck were skipped.
[Actions run 45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735)

## SQL replay

The SQL-only scratch application of `b31300b4` to `2e328aea` applied cleanly.
On Node 22.23.5 and PostgreSQL 17.12, the CI command `npm run test:sql` ran in a
network-disabled container. It exited 0 and reported:

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

The fixture ran at schema 280 before migration 281 was applied. The test-only
follow-up preserves all migration and SQL runner bytes from that scratch state.
The hosted PR #6 replay is due on the resulting head after the approved patches land.

## Guarded JavaScript tests

The two Round 1 patches applied cleanly in order, audit then SQL, on a separate
local checkout of the PR #6 head. With Node 22.23.5 and a completed build,
`npm run test:unit` exited 1 and printed `# tests 2851`, `# pass 2703`,
`# fail 137`, and `# skipped 11`. That was two fewer failures than the
Round 1 count of 139. The full clone resolved the original immutable
`ecc5e6a1882a8f461d5f44c4e9952ac540927468` baseline commit used by the two
My Five migration tests. It is reachable from `wave281-closeout`. Those two
tests passed with the original byte-equality assertions. The workflow fix
fetches full history and preserves those assertions.

| Original baseline failures | Cause and disposition |
| --- | --- |
| 27 `fixture-provenance-store.test.mjs`, 10 `fixture-provision-independent-security.test.mjs`, 19 `fixture-provision-operator.test.mjs`, 27 `fixture-provision-wave10ir-security.test.mjs`, and 45 `fixture-provision-workflow.test.mjs` | Offline fixtures and the durable ledger require a real `/private/tmp` parent, which was absent on Linux. CI now provisions that parent with a sticky bit. Private subdirectory ownership and mode checks remain in the fixtures. |
| 1 `member-hosted-installation-preparation.test.mjs`, 2 `member-hosted-wave10im-security.test.mjs`, 2 `provider-collector-independent-security.test.mjs`, and 1 nested runner in `provider-evidence-collector.test.mjs` | The preparation helper, the two bootstrap fixtures, and the protected collector fixtures also require that temporary parent. One bootstrap success case additionally needed its copied synthetic launcher to seal the running Node binary on Linux. The source launcher's reviewed runtime pin remains intact. Both synthetic bootstrap evaluations passed in a focused rerun. |
| 2 `fixture-provision-protected-input.test.mjs` | The two PTY scenarios invoked macOS-specific Python and Node executable paths. The fixtures now use the platform's Python path and the current Node executable. Both focused cases passed, including hidden input handling and terminal restoration on success and interruption. |
| 1 `member-hosted-recovery-launcher.test.mjs` | The Python subprocess tried to validate the exact reviewed macOS runtime under Linux. The Linux test now requires precise `RUNTIME_MISMATCH`; Darwin retains the exact positive fingerprint assertion. This changes the platform-specific assertion. The production launcher, its runtime pin, and the remaining synthetic recovery checks are unchanged. The focused wrapper passed. |

A separate environment finding surfaced in the initial container rerun. The
manual-handoff Python wrapper requires the actual `en_US.UTF-8` locale. Without
it the wrapper fails with `locale.Error: unsupported locale setting`. With the
locale available, the Python run reported `Ran 50 tests` and `OK`. The CI
setup provisions that locale. This test's assertions and code are unchanged.

On the published test and CI fix `1acc0f342b02184f388a7c5231a29004d91661a3`,
the guarded suite ran with no network, a full Git clone, a private fixture
parent, and the UTF-8 locale. The complete rerun exited 0 and reported:

```text
# tests 2851
# pass 2840
# fail 0
# skipped 11
```

All 11 skip lines gave the same reason, `Explicit installed official toolchain
not supplied.` The standard CI workflow does not provide that optional toolchain.
The Darwin-specific runtime assertion needs the pinned Darwin environment for a
fresh positive run.

## Build and typecheck

On the published test and CI fix, `npm run build` exited 0, reported
`Compiled successfully in 5.5s`, generated `38/38` static pages, and reported
`Form detection isolation: 5 exported HTML files updated.` The subsequent
`npm run typecheck` exited 0 with `Types generated successfully`. Both
commands reported zero errors. `npm run lint:tooling` also exited 0 on the
test and CI fix.

## Application and hosted remainder

After the landing of `e9372481` then `b31300b4` has been authorized and verified
on PR #6, the single application step for this handoff is an authorized
cherry-pick of `1acc0f342b02184f388a7c5231a29004d91661a3` onto that resulting
PR #6 source head. The evidence-record commit is separate. The expected hosted
build job has a passing audit, build, unit tests with zero failures, and
typecheck. The expected SQL job replays all 281 migrations and passes 17 SQL
files. Record those checks against the resulting PR #6 head, then publish the
fresh certification record once the closeout requirements are met. Wave 281
remains uncertified on PR #6.
