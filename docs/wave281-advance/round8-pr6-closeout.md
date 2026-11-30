# Round 8 PR #6 CI closeout

GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for both `refs/heads/dev/wave281-integrated-20261125` and `refs/pull/6/head`, `c7883956d7d8fcf474f42d56c9fdce40e24749ae` for `refs/heads/main`, and `fa294f7d4cd717a37d9fe44b10cd3c32fe2cd098` for PR #4 and its source. PRs #6 and #4 are open drafts targeting `main`. The synthetic merge ref for PR #6 is `15aa05746e0c954053f9b6ad554e655707522e73` with parents main and the source above. The merge ref and the PR source have tree `cfe6286762faebc0c51a29f9d299e21150d10397`. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [PR #4](https://github.com/eaglevisiondigital/Lockliel/pull/4)

## Round 7 source record

Git ref readback matched R7-3 at `b75bd595aca836d344c323031ac1fab83f49c3b5`. Its published closeout gives the seven FAIL items in issued order, exact-head hosted and local checks, both unlanded applications and the deployment gate. Its Round 6 establishment gives the 14-row checklist, staged candidate and main audit settlement. Its inventory carries the end state of all 63 inherited IDs, additions and nine inherited gaps. R7-5 corroborates the FAIL register and exact-head closeout. The archived task transcript is a named gap, owned by DT. The committed records cover the substantive CI and inventory items in this handoff. [R7-3 application and FAIL record](https://github.com/eaglevisiondigital/Lockliel/blob/b75bd595aca836d344c323031ac1fab83f49c3b5/docs/wave281-advance/round7-pr6-closeout.md) · [R7-3 checklist, candidate and main audit](https://github.com/eaglevisiondigital/Lockliel/blob/b75bd595aca836d344c323031ac1fab83f49c3b5/docs/wave281-advance/round7-round6-establishment.md) · [R7-3 inventory](https://github.com/eaglevisiondigital/Lockliel/blob/b75bd595aca836d344c323031ac1fab83f49c3b5/docs/wave281-advance/round7-working-inventory.md) · [R7-5 closing record](https://github.com/eaglevisiondigital/Lockliel/blob/d3a72517b0a1d743d09cbae534bef635c3e1a8cf/docs/wave281-advance/round7-closing-record.md)

The staged candidate is `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` on `codex/lockliel-round3-l3-20261130`. It contains the audit fix, then the SQL runner repair and then the Linux unit and CI repair. The recorded staged run prepared the sticky fixture parent and `en_US.UTF-8`. Its units passed `2851 / 2840 / 0 / 11` (total/pass/fail/skip), and both rolled-back operational checks, the 281-migration replay, 17 SQL files, build (38/38) and typecheck passed. Round 2's test/CI original reported the same unit totals. [R6-L3 staged run](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md#guarded-units-build-and-typecheck) · [R2-L3 original proof](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md)

## Approved applications

| Order | Original | Round 8 ancestry on landed PR #6 and patch verification | Current disposition |
| --- | --- | --- | --- |
| 1 | `e93724814767dc8b59bcc6fa85f71cc9c251ef86` | Exit 0, exact source head. Stable patch ID `7b3af012f82d179438b98bd52fc2d609dbb27fb9`. | Landed before Round 7. |
| 2 | `b31300b48f30bfc4f6feec487bd81de964faaea7` | Original and prepared `584942341a49e109dd98ecbb6ff720da4d61ee63` both ancestry exit 1. Both stable patch IDs `a417eff65de912a459131286f1354eae4723a486`. Script and README blobs match. The staged build-state entry preserves the already-landed audit entry. | Fast-forward to `58494234` after verified preview prevention and fresh ref/applicability readback. Held before transmission. |
| 3 | `1acc0f342b02184f388a7c5231a29004d91661a3` | Original and prepared `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` both ancestry exit 1. Both stable patch IDs `d73b5306751f101475c9f5c1de7a52c8ac0847b0`; full tree matches `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`. | Fast-forward to `ade2ba1b` after the SQL application and readback. Held before transmission. |

The previous source update produced ready Netlify preview `6b0cdb04476a591442c77e2f` at `e9372481` despite the commit marker. The published PR preview marker is in the title, whose wording is settled. The gate applies before transmission of either PR source change. The separately authorized suppression push remains blocked by its missing verified commit identity. DT owns obtaining the original SHA, source, delta, route and verification. The engineer verifies an identified authorized preview-prevention control. David owns authorizing a different verified control if needed. R8-2 owns the prepared fast-forwards and fresh readbacks after gate clearance, with applicability checked again if the source moves. No GitHub rejection occurred because the operational gate held both pushes before transmission. [Recorded gate and ordered route](https://github.com/eaglevisiondigital/Lockliel/blob/b75bd595aca836d344c323031ac1fab83f49c3b5/docs/wave281-advance/round7-pr6-closeout.md#approved-application-disposition) · [D1 and the separate suppression ruling](https://github.com/eaglevisiondigital/Lockliel/blob/3dfefdd79dc731b54be1cb303d34e930d8e1bb58/docs/wave281-advance/round7-david-package.md)

## Hosted readback on `e93724814767dc8b59bcc6fa85f71cc9c251ef86`

GitHub returned completed PR run `46339199348`, conclusion `failure`. Job `141586564992` passed checkout, Node setup, `npm ci`, Netlify validation, tooling lint, the production audit and build. The unit step failed and the following typecheck step was skipped. Job `141586565361` installed PostgreSQL 17 and failed the replay step. [Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) · [SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

```text
HEAD is now at 15aa057 Merge e93724814767dc8b59bcc6fa85f71cc9c251ef86 into c7883956d7d8fcf474f42d56c9fdce40e24749ae
found 0 vulnerabilities
✓ Generating static pages using 3 workers (38/38) in 950ms
Form detection isolation: 5 exported HTML files updated.
# tests 2851
# pass 2700
# fail 140
# skipped 11
```

```text
Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).
Passed 17 SQL test files.
Error: psql failed: ERROR:  Expected280 closed maintenance required
CONTEXT:  PL/pgSQL function inline_code_block line 10 at RAISE
##[error]Process completed with exit code 1.
```

Historical PR run `45723545735` checked the pre-audit source `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. Its production audit found five issues (one moderate, three high, one critical). All mapped to the landed dependency change: `fast-uri` 3.1.8→3.1.9, `next` 16.3.6→16.4.5, `sharp` 0.35.4→0.35.6, `source-map-js` 1.2.1→1.2.4, and `zod` plus its resolver peer 3.25.76→4.6.7. The audit and build on the current source passed. The next permitted source synchronization is the trigger for repaired-head CI. [Historical run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) · [Finding-to-repair mapping](https://github.com/eaglevisiondigital/Lockliel/blob/2e1b0df0c91c1f93ab1205125bc71cfe598a08c0/docs/wave281-advance/round6-pr6-audit.md)

### SQL root cause

The landed runner replays all 281 migrations, then runs 17 rolled-back SQL files and constructs its synthetic ledger from those same 281 version names at `scripts/test-sql.mjs:147`. At line 151 the operational fixture consumes that ledger. The readiness update requires exactly 280 entries plus the paused prior state, so a deterministic 281-versus-280 mismatch fires the guard. The approved patch executes both rolled-back exact-280 operational checks before applying migration 281, then runs the 17 files on the full schema. Direct comparison showed identical migration, SQL fixture and verification trees between landed and staged commits. **Diagnosed-and-owned.** R8-2 owns the approved SQL application and renewed local and hosted proof after the deployment gate is cleared. [Landed runner](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/scripts/test-sql.mjs#L147) · [Readiness guard](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/supabase/verification/course-release-280/maintenance-readiness-update.sql#L15) · [Prepared SQL repair](https://github.com/eaglevisiondigital/Lockliel/commit/584942341a49e109dd98ecbb6ff720da4d61ee63)

## Fresh local checks on `e93724814767dc8b59bcc6fa85f71cc9c251ef86`

The isolated checkout used Node 22.23.5, npm 10.9.9 and PostgreSQL 17.12. The SQL run used the repository's disposable Unix-socket runner. The unit suite ran after build in a full-history checkout with all published branch refs.

| Command | Exit | Quoted output |
| --- | --- | --- |
| `npm ci` | 0 | `added 733 packages in 39s` |
| `npm audit --omit=dev --audit-level=high` | 0 | `found 0 vulnerabilities` |
| `npm run test:sql` | 1 | `Replayed 281 authoritative migrations without historical supplements in disposable PostgreSQL 17 (TCP disabled).` `Passed 17 SQL test files.` `Error: psql failed: ERROR:  Expected280 closed maintenance required` at `scripts/test-sql.mjs:151:3`. Exact same fixture and result as Round 7. |
| `npm run build` | 0 | `✓ Compiled successfully in 22.1s` · `✓ Generating static pages using 4 workers (38/38) in 1282ms` · `Form detection isolation: 5 exported HTML files updated.` Zero errors and the same page count as Round 7. |
| `npm run test:unit` | 1 | `# tests 2851`, `# pass 2703`, `# fail 137`, `# cancelled 0`, `# skipped 11`. Each skip was `Explicit installed official toolchain not supplied.` |
| `npm run typecheck` | 0 | `✓ Types generated successfully`. Zero errors from `tsc --noEmit`. |

The first local run with only selected refs showed `# pass 2701` and `# fail 139`. Two My Five cases returned `fatal: invalid object name 'ecc5e6a'.` Fetching all public branches restored exact baseline `ecc5e6a1882a8f461d5f44c4e9952ac540927468`, verified as an ancestor of `wave281-closeout`. The same source and test command resolved both cases, with no assertion changes. The hosted Linux checkout still omits this object and one other pinned-object case. [Round 2 pinned-object proof](https://github.com/eaglevisiondigital/Lockliel/blob/d51ab42c019f1403c997ee5ea0ae4f704c76c658/docs/coordination/round2-l3-wave281-verification.md#guarded-javascript-tests)

### Unit failures and comparisons

| Cause | R8 local | R7 post-build | Hosted exact-head | R2 fix and staged candidate, each | Files, evidence and closure |
| --- | ---: | ---: | ---: | ---: | --- |
| Missing fixture temp parent | 128 | 128 | 128 | 0 | `fixture-provenance-store.test.mjs` 27, `fixture-provision-independent-security.test.mjs` 10, `fixture-provision-operator.test.mjs` 19, `fixture-provision-wave10ir-security.test.mjs` 27 and `fixture-provision-workflow.test.mjs` 45. Fixture helpers call `mkdtemp` under absent `/private/tmp`. Representative output `ENOENT: no such file or directory, mkdtemp '/private/tmp/lockliel-provenance-offline-XXXXXX'`. The approved workflow provisions the sticky parent. |
| Related fixture prerequisites and runtime | 6 | 6 | 6 | 0 | `member-hosted-installation-preparation.test.mjs` 1, `member-hosted-wave10im-security.test.mjs` 2, `provider-collector-independent-security.test.mjs` 2 and `provider-evidence-collector.test.mjs` 1 nested runner depend on the same parent. The approved synthetic bootstrap also seals the running interpreter for its temporary launcher. |
| PTY executable selection | 2 | 2 | 2 | 0 | `fixture-provision-protected-input.test.mjs` hard-codes macOS Python and Node paths. Both isolated PTY assertions fail with `null !== 0` on Linux. The approved patch uses platform Python and the running Node executable. |
| Darwin runtime assertion | 1 | 1 | 1 | 0 | `member-hosted-recovery-launcher.test.mjs` runs a positive Darwin fingerprint assertion on Linux. The approved test asserts the exact platform mismatch on Linux and retains the Darwin case. |
| Pinned Git objects absent in limited checkout | 0 | 0 | 3 | 0 | `myfive-release-migration.test.mjs` 2 and `member-hosted-installation-preparation.test.mjs` 1 need pinned objects. Full branch history resolves all three locally. The approved workflow fetches full branch history. |
| **Total** | **137** | **137** | **140** | **0** | R8 local and R7 post-build match per group. R8 local is 3 passes higher and 3 failures lower than hosted, entirely from pinned objects. R8 local is 137 passes lower and 137 failures higher than either green fix state, exactly the four local groups above. Total and skips are unchanged. |

Each still-failing group is **diagnosed-and-owned** by R8-2. Apply the approved Linux test and CI patch after SQL and preview clearance, then recheck locally and on hosted CI. The two missing objects in the initial local checkout are **diagnosed-and-fixed** for the local environment by the full-ref fetch and passing assertions. The three hosted history cases remain owned by R8-2. There are zero newly unmatched failure groups and no beyond-scope fix packages. [Approved runtime and workflow patch](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) · [R7 comparison record](https://github.com/eaglevisiondigital/Lockliel/blob/b75bd595aca836d344c323031ac1fab83f49c3b5/docs/wave281-advance/round7-pr6-closeout.md#guarded-units-comparison-and-closing-action)

## FAIL register and certification checklist

The R7-3 establishment and closing register reconcile the inherited checklist to six PASS, seven FAIL and one DAVID-DECISION. Round 8 reads the same landed head and retains every position in issued order. The archived task transcript remains a named record gap. [Round 7 establishment](https://github.com/eaglevisiondigital/Lockliel/blob/b75bd595aca836d344c323031ac1fab83f49c3b5/docs/wave281-advance/round7-round6-establishment.md#round-6-certification-checklist)

| Item | State | Closing record |
| --- | --- | --- |
| Dependency repair identity and landing | PASS | CLOSED WITH EVIDENCE. Exact approved SHA equals both published source refs. Synthetic merge tree equals landed tree. |
| Preview suppression for the two remaining approved pushes | DAVID-DECISION | D1 is open for both staged repair applications. The separate authorized suppression commit is decided and blocked by missing identity. R8-4 carries the issued forms. |
| F1 · SQL replay repair and test/CI fix landed in order | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. Both original and staged commits remain outside PR #6. Ready preview despite the marker and an unverified prevention control block before transmission. DT owns recovery of the separate suppression identity. R8-2 owns both ordered applications and verification after clearance. |
| Hosted setup and dependencies | PASS | CLOSED WITH EVIDENCE. GitHub returned setup, npm ci, Netlify validation, tooling lint and PostgreSQL installation success in run `46339199348`. |
| Hosted production dependency audit | PASS | CLOSED WITH EVIDENCE on `e9372481`. Hosted `found 0 vulnerabilities`, matched by fresh local audit. Repaired-head confirmation belongs to F6. |
| F2 · Hosted SQL replay | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. Hosted and local hit the 281-entry ledger handed to the exact-280 fixture after 17 files. R8-2 owns the approved SQL application and passing replay on the resulting source. |
| Hosted build | PASS | CLOSED WITH EVIDENCE on `e9372481`. Hosted build succeeded with `38/38`. |
| F3 · Hosted guarded unit suite | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. Run `46339199348` logged 140 failures in the five diagnosed groups. R8-2 owns the approved test/CI application and passing result on the resulting source. |
| F4 · Hosted typecheck | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. Hosted typecheck was skipped by the preceding unit step failure. R8-2 owns the successful hosted readback after the repaired unit stage passes. |
| Local build on the landed source | PASS | CLOSED WITH EVIDENCE. Fresh exact-head build exit 0, `38/38`, zero errors. |
| F5 · Local guarded units on the landed source | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. The exact-head, post-build suite had 137 fixture, runtime and platform failures after full branch history resolved local object gaps. R8-2 owns the green local run after the approved test/CI application. |
| Local typecheck on the landed source | PASS | CLOSED WITH EVIDENCE. Fresh exact-head `✓ Types generated successfully` and typecheck exit 0. |
| F6 · Green hosted closeout and local build and units on the final repaired source | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. Preview gate holds the repaired state staged. Current hosted replay and units failed, hosted typecheck skipped, local units failed. R8-2 owns every required exact repaired-head check. |
| F7 · Fresh certification record required by the Wave 281 integrated CI closeout work order | FAIL | CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. Diagnosed-and-owned. The green repaired-head evidence required for the formal artifact is incomplete. R8-5 owns publication once every required position passes. |

## Main audit and inventory

Main remained at `c7883956d7d8fcf474f42d56c9fdce40e24749ae`. The recovered settlement records production audit exit 1 with nine vulnerabilities (three moderate, five high, one critical). Moderate entries were `ajv`, `ajv-formats`, and `fast-uri`. High entries were `@hookform/resolvers`, `postcss`, `sharp`, `source-map-js`, and `zod`. Critical was `next`. Main-specific upgrade and validation scope belongs to David. The historical count increase from five to nine is a named evidence gap in the settlement. Main's carried unit position is 502 total / 497 pass / 5 fail / 0 skip. The separate Auth candidate proof is 502 total / 498 pass / 4 fail / 0 skip. [Round 7 audit settlement](https://github.com/eaglevisiondigital/Lockliel/blob/b75bd595aca836d344c323031ac1fab83f49c3b5/docs/wave281-advance/round7-round6-establishment.md#round-6-main-audit-and-inventory) · [Round 8 working inventory](round8-working-inventory.md)
