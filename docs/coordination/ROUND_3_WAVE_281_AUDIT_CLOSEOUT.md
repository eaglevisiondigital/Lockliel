# Wave 281 production dependency audit and CI closeout

**Audit passed on the landed dependency repair. Wave 281 remains uncertified.**

## PR #6 head and patch evidence

At the start of this handoff, GitHub reported both
`refs/heads/dev/wave281-integrated-20261125` and `refs/pull/6/head` at
`2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. Ancestry checks on that exact
head excluded all three repair originals: `e9372481`, `b31300b4`, and `1acc0f34`.

The original dependency repair was already the direct child of that baseline.
`git cherry-pick --ff` selected the original commit, and a normal Git push
advanced the source branch. Both GitHub refs then returned
`e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The landed SHA, parent, and tree
`cfe6286762faebc0c51a29f9d299e21150d10397` match the original repair. Its four
paths are `package.json`, `package-lock.json`, `SECURITY_MODEL.md`, and
`CURRENT_BUILD_STATE.md`. `git diff --check` passed. Neither the SQL repair nor
the test/CI fix is in the history of this audited head. GitHub also returned
`c7883956d7d8fcf474f42d56c9fdce40e24749ae` for `main` at this checkpoint.
[PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) ·
[Original and landed dependency repair](https://github.com/eaglevisiondigital/Lockliel/commit/e93724814767dc8b59bcc6fa85f71cc9c251ef86)

## Hosted failure at the baseline and coverage

The **Production dependency audit** step of run `45723545735`, build job
`139587560892`, ran `npm audit --omit=dev --audit-level=high` and reported:

```text
5 vulnerabilities (1 moderate, 3 high, 1 critical)
Process completed with exit code 1.
```

The hosted log grouped the advisories under five affected packages. The audit
job's `npm ci`, Netlify module validation, and tooling lint steps passed. Build,
unit tests, and typecheck were skipped behind the audit failure. In SQL job
`139587561198`, PostgreSQL 17 installation passed and the replay exited 1 with
`Error: psql failed: ERROR:  Expected280 closed maintenance required`.
[Baseline run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) ·
[Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587560892) ·
[SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587561198)

| Hosted package and severity | Production dependency path | Baseline | First fixed | Landed |
| --- | --- | --- | --- | --- |
| `fast-uri`, moderate | `@hookform/resolvers → ajv → fast-uri` | `3.1.8` | `3.1.9` | `3.1.9` |
| `next`, critical | Direct dependency | `16.3.6` | `16.4.5` | `16.4.5` |
| `sharp`, high | `next → sharp` | `0.35.4` | `0.35.5` | `0.35.6` |
| `source-map-js`, high | `next → postcss → source-map-js` | `1.2.1` | `1.2.2` | `1.2.4` |
| `zod`, high | Direct dependency and resolver peer | `3.25.76` | `4.6.6` | `4.6.7` |

`fast-uri` covered `GHSA-w74x-v6f9-j3xg`, `GHSA-xhq7-xmqj-769h`,
`GHSA-wjr9-j795-jxcr`, and `GHSA-333x-w4r6-6crp`. `next` covered
`GHSA-3w37-wq28-93x7`, `GHSA-4jqv-mc3x-m676`, `GHSA-39w2-rjm5-chcv`,
`GHSA-f87g-xv8r-7p7x`, `GHSA-mcj8-r9mp-w47p`, `GHSA-cjq9-62q9-8jv4`,
`GHSA-2464-fhr4-w9xw`, `GHSA-p3m5-59mp-jv5r`, `GHSA-h694-7cp9-m8p3`,
`GHSA-673q-mjm6-r5xr`, `GHSA-mfr8-8qww-v76h`, `GHSA-vc7v-qv4w-wrv8`,
`GHSA-7qx7-33qx-rqx2`, `GHSA-f3mh-rxg3-f5g2`, `GHSA-pc58-hwjq-p385`,
and `GHSA-rhh4-g77r-r9qj`. The remaining advisories were
`GHSA-wq5f-xc86-pv6w` (`sharp`), `GHSA-68fv-2mgg-jv7q` (`source-map-js`),
and `GHSA-mrhx-c7xc-m3w5` (`zod`). The baseline log suggested `next@16.4.6`
as its automatic fix and listed the affected range through `16.4.4`. The
landed pin `16.4.5` passed both local and hosted audits. The hosted `sharp`
finding applied to `node_modules/next/node_modules/sharp`. The independent
root `sharp` entry is a dev dependency omitted by this gate.

All five hosted package groups were covered by the original dependency patch.
The audit command, severity threshold, and workflow stayed on the existing
configuration. No extra dependency change was needed for this PR's gate.

## Audit rerun and landed Actions evidence

A clean `npm ci` with a writable workspace cache on Node `v24.22.3` and
npm `11.19.1` exited 0 and reported `added 729 packages in 43s`. The first
attempt had failed because npm could not create its default cache. The exact
audit command returned the following on the clean install; a second run of
the exact audit command using the hosted runtime versions, Node `v22.23.5`
and npm `10.9.9`, returned the same line and exit 0.

```text
found 0 vulnerabilities
```

GitHub Actions run `46339199348`, run number `907`, completed with failure
on `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. Its stage-level results are:

| Stage | Hosted result on the landed dependency repair |
| --- | --- |
| Install | `npm ci` passed. |
| Validation and lint | `npm run validate:netlify` and `npm run lint:tooling` passed. |
| Production dependency audit | Passed. `found 0 vulnerabilities`. |
| Build | Passed. `Compiled successfully in 13.5s`, `Generating static pages using 3 workers (38/38)`, and `Form detection isolation: 5 exported HTML files updated.` |
| Unit | Failed. `# tests 2851`, `# pass 2700`, `# fail 140`, `# skipped 11`. Exit 1. |
| Typecheck | Skipped after the unit failure. |
| SQL replay | PostgreSQL 17 installation passed. `npm run test:sql` failed with `Error: psql failed: ERROR:  Expected280 closed maintenance required`. Exit 1. |

[Landed run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) ·
[Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) ·
[SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

## Automatic Deploy Preview

The dependency commit retained its existing `[skip netlify]` message marker.
Netlify automatically created a PR preview, deploy `6b0cdb04476a591442c77e2f`.
Netlify showed `state=ready`, `context=deploy-preview`, and the landed commit
as `commit_ref`, and GitHub showed a successful Deploy Preview status.
Netlify's documented preview skip uses a marker in the PR title. A marker in
the commit message applies to branch and production deploys. Netlify's
published production deploy was still `6b0c5bec866855cab20b7ed2` on `c7883956`.
[Netlify deploy behavior](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/)

## Remaining verification and certification

Once the SQL repair and test/CI fix land, read both PR #6 refs again. Compare
each landed patch and its position against the original dependency repair,
the SQL repair `b31300b48f30bfc4f6feec487bd81de964faaea7`, then the test/CI
fix `1acc0f342b02184f388a7c5231a29004d91661a3`.

Record the new Actions run and all its stages on that exact head. Acceptance
requires install, Netlify module validation, tooling lint, production audit,
build, guarded units, typecheck, and all 17 SQL files passing in disposable
PostgreSQL 17. Record the actual unit totals and explain any skips. Establish
local build and guarded unit results on the same head. Once every required
check passes, publish and read back the fresh certification record on GitHub.
[Round 2 verification and closeout checklist](https://github.com/eaglevisiondigital/Lockliel/blob/848f34c008d8efa8237b0151daa3686631e7f330/docs/coordination/ROUND_2_WAVE_281_AUDIT_CLOSEOUT.md)
