# Round 4 Wave 281 production dependency audit

The production dependency audit passed locally and in hosted CI for PR #6 at
`e93724814767dc8b59bcc6fa85f71cc9c251ef86`. This closes the audit requirement
for that head. PR #6's overall certification remains open.

## Landed applications

GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for both
`refs/heads/dev/wave281-integrated-20261125` and `refs/pull/6/head`. Local
ancestry of the fetched ref established the following application order.

| Approved application | State on PR #6 |
| --- | --- |
| `e93724814767dc8b59bcc6fa85f71cc9c251ef86`, production audit repair | Landed first as the original commit and current head. Parent `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, tree `cfe6286762faebc0c51a29f9d299e21150d10397`. |
| `b31300b48f30bfc4f6feec487bd81de964faaea7`, SQL replay repair | Absent from source ancestry. The Round 3 candidate replay patch `584942341a49e109dd98ecbb6ff720da4d61ee63` is also absent. |
| `1acc0f342b02184f388a7c5231a29004d91661a3`, test and CI fix | Absent from source ancestry. The Round 3 candidate test and CI patch `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` is also absent. |

The Round 2 audit candidate `c37360c92c0452ce2f7c29c202b0950edefe6f59`
and `e9372481` share the same parent, tree and stable patch ID
`7b3af012f82d179438b98bd52fc2d609dbb27fb9`. `git diff --check` on the
landed patch exited 0. The audit repair is already present, so R4-L2 required
no PR-source application. R4-L3 owns the SQL replay repair and test/CI fix.

[PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) ·
[Landed audit repair](https://github.com/eaglevisiondigital/Lockliel/commit/e93724814767dc8b59bcc6fa85f71cc9c251ef86) ·
[Round 2 candidate](https://github.com/eaglevisiondigital/Lockliel/commit/c37360c92c0452ce2f7c29c202b0950edefe6f59) ·
[Round 3 SQL and unit candidate](https://github.com/eaglevisiondigital/Lockliel/commit/a2f8cefe139098cef2626c96e762e52744c34399)

## Hosted audit evidence

Current Actions run `46339199348`, build job `141586564992`, reports
`Production dependency audit` (step 7) as `success`. The job log records:

```text
2026-11-30T02:11:30.8615813Z ##[group]Run npm audit --omit=dev --audit-level=high
2026-11-30T02:11:31.3271834Z found 0 vulnerabilities
```

The PR-triggered workflow checked out synthetic merge
`15aa05746e0c954053f9b6ad554e655707522e73` with parents
`c7883956d7d8fcf474f42d56c9fdce40e24749ae` and
`e93724814767dc8b59bcc6fa85f71cc9c251ef86`. Fetching `refs/pull/6/merge`
confirmed its complete tree equals the landed source tree
`cfe6286762faebc0c51a29f9d299e21150d10397`. Install, Netlify validation,
tooling lint and build passed. Unit tests and SQL replay failed, and typecheck
was skipped. The workflow conclusion was `failure`.

[Run 46339199348](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) ·
[Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992) ·
[SQL job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586565361)

Historical Actions run `45723545735`, build job `139587560892`, reported
`Production dependency audit` as `failure`. That run used source
`2e328aea384cf14e11e4b865f0d1111a5ccd88c9`, merged with the then-current base by
Actions checkout. Its audit stage ended with:

```text
5 vulnerabilities (1 moderate, 3 high, 1 critical)
Process completed with exit code 1.
```

| Historical audit group | Production path | Historical version | Landed version |
| --- | --- | --- | --- |
| `fast-uri`, moderate | `@hookform/resolvers` → `ajv` → `fast-uri` | `3.1.8` | `3.1.9` |
| `next`, critical | Direct | `16.3.6` | `16.4.5` |
| `sharp`, high | `next` → `sharp` | `0.35.4` | `0.35.6` |
| `source-map-js`, high | `next` → `postcss` → `source-map-js` | `1.2.1` | `1.2.4` |
| `zod`, high | Direct and resolver peer | `3.25.76` | `4.6.7` |

The landed manifest and lockfile repair covers all five historical groups. The
hosted audit and local rerun found zero production vulnerabilities. R4-L2 found
no additional audit remediation to package. Main's audit remediation remains
David-gated in the R4-L1 inventory.

[Historical build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587560892) ·
[Round 3 advisory-level mapping](https://github.com/eaglevisiondigital/Lockliel/blob/514d4a2caef216ba614038e31617585d91afe759/docs/coordination/ROUND_3_WAVE_281_AUDIT_CLOSEOUT.md)

## Local audit rerun on the landed source

In an isolated checkout at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`,
`npm ci` on Node `v24.22.3` and npm `11.19.1` exited `0` and reported
`added 729 packages in 33s`. The exact CI audit command
`npm audit --omit=dev --audit-level=high` exited `0` and returned:

```text
found 0 vulnerabilities
```

A second run of the same audit command with the hosted runtime versions,
Node `v22.23.5` and npm `10.9.9`, also exited `0` and returned the same line.
Any future source head requires its own hosted audit result.
