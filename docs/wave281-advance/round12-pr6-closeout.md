# Round 12 PR #6 CI closeout

PR #6 remains open and draft against main. All current PR #6 hosted and local results below apply to `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The separate suppression authorization remains unexecuted after R12-2's answer check. The preview gate held both ordered repair pushes before transmission. Main reads `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6)

## Round 11 inputs and working inventory

GitHub returned `2941b713ca7689c758e77af3d9a47bb7e087bfd7` for `codex/lockliel-round11-l3`. Its two committed records supply the original inputs in full. [R11-3 closeout](https://github.com/eaglevisiondigital/Lockliel/blob/2941b713ca7689c758e77af3d9a47bb7e087bfd7/docs/wave281-advance/round11-pr6-closeout.md) · [R11-3 inventory](https://github.com/eaglevisiondigital/Lockliel/blob/2941b713ca7689c758e77af3d9a47bb7e087bfd7/docs/wave281-advance/round11-working-inventory.md)

| Input | Published Round 11 position |
| --- | --- |
| a. Seven FAILs | F1–F7 all read CARRIED WITH A NAMED CAUSE AND A NAMED OWNER in the source register. F1 preview gate, F2 SQL fixture timing, F3 unit fixtures/platform/history, F4 units prevented hosted typecheck, F5 local fixture/platform failures, F6 both repairs held, F7 passing-stage record absent. R11-3 owned F1–F6 and R11-5 owned F7. The checklist below preserves the terms and positions. |
| b. Checklist | 6 PASS / 7 FAIL / 1 DAVID-DECISION. R11-3 reconciled all rounds to the Round 4 frame. D1 covers “Preview suppression for the two remaining approved pushes” and remains distinct. The checklist and register agree. |
| c. Applications | R11-3 called the audit “Landed as the exact GitHub head.” It reported the other two as “Unlanded” and “The gate held both updates before transmission.” Current GitHub refs and patches below agree. |
| d. Gate | A ready exact-head Deploy Preview followed the commit marker. The engineer verifies permitted preview prevention before either approved source update. The G6 record gap remains the verified alternative control and its technical implementation owner. Sources examined include R11-3's ordered-application section, R11-4 D1 and the exact preview readback. David owns the alternative-mechanism decision. |
| e. Counts, groups, staged source | R11-3 reused hosted run 46339199348, also cited in R7–10. It reported hosted (2851, 2700, 140, 11), local (2851, 2703, 137, 11), build 38/38, audit zero, local typecheck passed, hosted typecheck skipped. Its five groups were 128/128, 6/6, 2/2, 1/1 and 3/0 (hosted/local). Its completed SQL root and staged candidate are verified below. |
| f. Main and inventory | Main's carried audit exited 1. Moderate: ajv, ajv-formats, fast-uri. High: @hookform/resolvers, postcss, sharp, source-map-js, zod. Critical: next. David owns scope for a main-targeted upgrade and verification. The historical five-versus-nine discrepancy remains a named record gap in the R11 and inherited main audit records. The main unit suite carried 502/497/5/0. The separate prepared Auth correction carried 502/498/4/0. The 63 issued IDs, all end states, named remainders and additional round responsibilities are in the [current inventory](round12-working-inventory.md). |

R12-1 established the standing suppression form from R11-2. R12-2 recorded no qualifying supply. David owns that item. R12-4 owns its package, the separate GAP-CLOSED second push, the four scope decisions, the five prepared deletions, the 34-item list, and the PR #4/#6 disposition words. DT owns any unrecovered historic task-only wording, with the published handoff branches supplying the engineering evidence here.

## Ordered applications and source-update gate

The remote source, PR ref and equivalent merge tree were verified with Git. A zero `git merge-base --is-ancestor` exit establishes presence. Stable patch IDs compare originals against their prepared forms.

| Order | Source result | Content verification |
| --- | --- | --- |
| 1 | `e93724814767dc8b59bcc6fa85f71cc9c251ef86` landed. Ancestry 0. | Audit patch ID `7b3af012f82d179438b98bd52fc2d609dbb27fb9`. |
| 2 | `b31300b48f30bfc4f6feec487bd81de964faaea7` and prepared `584942341a49e109dd98ecbb6ff720da4d61ee63` each return 1. Prepared parent is e9372481. | Both patch IDs `a417eff65de912a459131286f1354eae4723a486`. README and SQL runner blobs match. The prepared continuity file retains the landed audit entry. |
| 3 | `1acc0f342b02184f388a7c5231a29004d91661a3` and prepared `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` each return 1. Prepared parent is 58494234. | Both patch IDs `d73b5306751f101475c9f5c1de7a52c8ac0847b0`, both complete trees `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. |

The staged candidate is `codex/lockliel-round3-l3-20261130` at ade2ba1b. It adds the approved SQL patch then the approved test/CI patch to the landed audit. Its migration paths have zero diff against the PR source. The earlier candidate proof records 38/38 pages, 2851/2840/0/11 units and passing typecheck. [Staged proof](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md)

Fresh read-only Netlify evidence shows deploy `6b0cdb04476a591442c77e2f`, state `ready`, context `deploy-preview`, review 6 and exact commit e9372481. The source commit message contains `[skip netlify]`. R12-3 verified both ordered patch routes and held them at the source-update decision before transmission. The engineer owns verifying permitted prevention, then applying and reading back SQL followed by test/CI. D1 requires David's word for a different mechanism. No verified alternative preventive control or technical implementation owner appears in the checked register, decision package or current preview evidence. [Exact preview](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f) · [R11 D1](https://github.com/eaglevisiondigital/Lockliel/blob/3cf8ded7c564a90535689fc7a7be27b5b9595d35/docs/wave281-advance/round11-david-package.md)

## Hosted checks on e93724814767dc8b59bcc6fa85f71cc9c251ef86

The GitHub source-SHA workflow query returned one run, `46339199348`, completed in failure. Both raw job logs check out `15aa05746e0c954053f9b6ad554e655707522e73`. Its parents are c7883956 and e9372481. Its tree and the PR source tree are both `cfe6286762faebc0c51a29f9d299e21150d10397`. Job `141586564992` passed checkout, Node setup, install, Netlify validation, tooling lint, production audit and build. The unit step failed and typecheck was skipped. SQL job `141586565361` passed PostgreSQL 17 installation and failed the guarded replay. R8, R10 and R11 audit readings all refer to this run at this tree. The earlier run `45723545735` was on source `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, before the audit repair. [Current run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Hosted build and units](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [Hosted SQL](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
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

## SQL replay on e93724814767dc8b59bcc6fa85f71cc9c251ef86

Both the hosted job above and fresh `npm run test:sql` exited 1 with these lines. Local replay used Node 22.23.5, npm 10.9.9 and Debian PostgreSQL 17.12 with the repository's private socket-only disposable-cluster runner.

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
```

R11-3's completed diagnosis reads: “For the independent rolled-back operational readiness check, `scripts/test-sql.mjs:147` maps the same full migration list to a synthetic ledger and line 151 executes `tests/fixtures/course-280-readiness/checks.sql` against it.” The loop has already applied migration 281. The fixture inserts `supabase/verification/course-release-280/maintenance-readiness-update.sql`, whose guard requires a ledger count of exactly 280 and the historical paused state. The extra ledger entry causes the failure before the subsequent paused-read fixture. The approved b31300b4 moves both rolled-back fixtures to the 280 boundary, builds the 280-version ledger, then resumes through 281 and runs all ordinary files. The existing guard and migrations are preserved. [Runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15)

Fresh staged `npm run test:sql` on ade2ba1b exited 0. This separately verifies R11's staged SQL result. The landed source remains diagnosed-and-owned by R12-3 for the approved application and local/hosted verification.

```text
PASS isolated280 operational readiness: exact update, lower/wrong ledger, missing objects, catalog/ACL drift, role denials, hook unchanged and maintenance ON (rolled back).
PASS isolated paused reads, publication/enrollment/translation/private data boundaries, direct and indirect write denial (rolled back).
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
```

## Local checks on e93724814767dc8b59bcc6fa85f71cc9c251ef86

The clean source checkout had full Git history, including the pinned wave281-closeout objects. The repository network guard remained enabled. Build preceded units. Local setup used the hosted Node 22.23.5 and npm 10.9.9. The private npm cache and disposable PostgreSQL installation were outside the checkout. Git status remained clean after validation.

| Command | Exit | Output |
| --- | ---: | --- |
| `npm ci` | 0 | `added 733 packages in 31s` |
| `npm run validate:netlify` | 0 | `Validated 84 Netlify modules; imported 63 handlers.` |
| `npm run lint:tooling` | 0 | ESLint completed without diagnostics. |
| `npm audit --omit=dev --audit-level=high` | 0 | `found 0 vulnerabilities` |
| `npm run build` | 0 | `✓ Compiled successfully in 17.6s`, `✓ Generating static pages using 4 workers (38/38) in 1396ms`, `Form detection isolation: 5 exported HTML files updated.` Zero errors. |
| `npm run test:unit` | 1 | `# tests 2851`, `# pass 2703`, `# fail 137`, `# skipped 11` |
| `npm run typecheck` | 0 | `✓ Types generated successfully`. Zero errors. |

## Cause of every failed unit on e93724814767dc8b59bcc6fa85f71cc9c251ef86

The complete hosted and local TAP failure-name sets were compared. All 137 local failures appear in the 140 hosted cases. The three remaining hosted cases passed locally. File names below are under `tests/`. Each group is **diagnosed-and-owned** by R12-3 for the approved 1acc0f34 application following SQL and gate clearance, then a full guarded local and hosted run. [Approved patch](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) · [Hosted TAP](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992)

| Group | Hosted | Local | Failing files, observed output and cause |
| --- | ---: | ---: | --- |
| 1. Missing fixture temp parent | 128 | 128 | `fixture-provenance-store.test.mjs` 27, `fixture-provision-independent-security.test.mjs` 10, `fixture-provision-operator.test.mjs` 19, `fixture-provision-wave10ir-security.test.mjs` 27, `fixture-provision-workflow.test.mjs` 45. Fixtures run mkdtemp under a missing /private/tmp parent. Output included `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-provenance-offline-XXXXXX'`. The approved CI setup provides the directory with sticky-bit permissions. |
| 2. Related fixture and synthetic bootstrap prerequisites | 6 | 6 | `member-hosted-installation-preparation.test.mjs` 1, `member-hosted-wave10im-security.test.mjs` 2, `provider-collector-independent-security.test.mjs` 2, `provider-evidence-collector.test.mjs` 1. The missing parent fails directly or inside a subprocess. Local output included `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-im-bootstrap-security-1hZu2Y'`. The approved patch also provisions the UTF-8 locale and seals the running Node binary for the copied bootstrap. |
| 3. PTY executable selection | 2 | 2 | `fixture-provision-protected-input.test.mjs` 2. Hard-coded macOS interpreter paths do not resolve on Linux. The subprocess status assertion reports `null !== 0`. The approved patch selects the platform Python and running Node. |
| 4. Darwin runtime assertion on Linux | 1 | 1 | `member-hosted-recovery-launcher.test.mjs` 1. The Python subprocess expects success for the pinned Darwin runtime. Linux returns a mismatch and its wrapper reports `1 !== 0`. The approved patch checks that rejection on Linux and retains the positive Darwin assertion. |
| 5. Hosted shallow checkout | 3 | 0 | `myfive-release-migration.test.mjs` 2 and the retained-source case in `member-hosted-installation-preparation.test.mjs` 1. The checkout log includes `--depth=1`; tests require commit objects outside that depth. Git reports `fatal: invalid object name 'ecc5e6a'.` and retained-source preparation reports `Offline operator installation preparation denied.`. The three exact cases below pass with full local history. The approved workflow changes checkout depth. |

```text
ok 1386 - actual retained source audit verifies40 exact files without live authority
ok 2320 - canonical SQL body is exact validated proposal, old 280 byte-identical
ok 2321 - 280 baseline test remains exact and fresh281 permits sixth
```

The deltas are current full-history local failures minus each reference's failures in groups 1–5. Each reference and the current run held 2,851 total and 11 skipped. There are zero new failure names against the hosted log.

| Reference | Pass / fail | Pass / fail delta | Failure delta by group |
| --- | --- | --- | --- |
| R11 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R11 hosted, 46339199348 | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R10 local | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| R10 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R9 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R8 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R7 hosted, same run | 2700 / 140 | +3 / −3 | 0, 0, 0, 0, −3 |
| R7 local post-build | 2703 / 137 | 0 / 0 | 0, 0, 0, 0, 0 |
| Original 1acc0f34 proof | 2840 / 0 | −137 / +137 | +128, +6, +2, +1, 0 |
| Staged ade2ba1b proof | 2840 / 0 | −137 / +137 | +128, +6, +2, +1, 0 |

## Certification checklist and FAIL register

Round 12 reconciles to Round 11 and the Round 4 frame: **6 PASS, 7 FAIL, 1 DAVID-DECISION**. Each listed FAIL remains **CARRIED WITH A NAMED CAUSE AND A NAMED OWNER**, with the closing form **diagnosed-and-owned**. The published R11 checklist gives each prior outcome and owner in this order. The current head for every landed-source check is `e93724814767dc8b59bcc6fa85f71cc9c251ef86`.

| Issued item | State | Evidence, owner and closing action |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | Exact source head and patch ID verified above. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | D1 remains open. David owns the mechanism decision and R12-4 carries the exact wording. |
| F1 · SQL replay repair and test/CI fix landed in order | FAIL | Both original and prepared ancestries return 1. Ready preview despite marker holds transmission. Engineer verifies permitted prevention. R12-3 then applies SQL followed by test/CI and reads back both. |
| Hosted setup and dependencies | PASS | Both jobs of 46339199348 passed checkout and setup. Build job passed npm ci, tooling lint and Netlify validation. SQL job installed PostgreSQL 17. |
| Hosted production dependency audit | PASS | Run 46339199348 and local audit output `found 0 vulnerabilities`. |
| F2 · Hosted SQL replay | FAIL | The late exact-280 fixture sees 281 ledger entries, after 17 passing SQL files. R12-3 owns the approved SQL application and green hosted/local readback. |
| Hosted build | PASS | 46339199348 produced 38/38 static pages. |
| F3 · Hosted guarded unit suite | FAIL | The five classified groups account for 140 failures. R12-3 owns the approved test/CI application after SQL and the passing hosted run. |
| F4 · Hosted typecheck | FAIL | GitHub returned `skipped` after the failed unit step. R12-3 owns passing hosted typecheck following the approved repairs. |
| Local build on the landed source | PASS | Fresh local build exited 0 with 38/38. |
| F5 · Local guarded units on the landed source | FAIL | Four classified groups account for the 137 local failures. R12-3 owns the test/CI application and full post-build local unit rerun. |
| Local typecheck on the landed source | PASS | Fresh `npm run typecheck` exited 0, zero errors. |
| F6 · Green hosted closeout and local build and units on the final repaired source | FAIL | The gate holds the ordered source updates. R12-3 owns verification of all hosted stages, local build and units on the repaired head after permitted application. A source synchronization triggers the hosted PR workflow. |
| F7 · Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | The standing source lacks the required passing stages. R12-5 owns the resulting verdict and subsequent formal certification record once the repaired-head evidence passes. |

The two approved patches cover all reproduced PR #6 failure groups. The engineer owns verification of permitted preview prevention. The named G6 gap and David's D1 word govern a different prevention mechanism. Separate main remediation and PR dispositions remain with the owners listed in the inventory. No further fix package arose from these runs. [Working inventory](round12-working-inventory.md)
