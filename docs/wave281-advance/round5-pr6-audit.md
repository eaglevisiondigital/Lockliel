# Round 5 · R5-L2 · Wave 281 production dependency audit

## Landed application

GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for both `refs/heads/dev/wave281-integrated-20261125` and `refs/pull/6/head`. The audit repair is the first and only approved application present in the fetched ancestry. Its parent is `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. The landed SHA is also the repair branch `codex/lockliel-advance-l2-audit-20261129` head. Its tree and stable patch ID are `cfe6286762faebc0c51a29f9d299e21150d10397` and `7b3af012f82d179438b98bd52fc2d609dbb27fb9`, respectively. The Round 2 audit candidate `c37360c92c0452ce2f7c29c202b0950edefe6f59` has the same parent, tree and patch ID. `git diff --check HEAD^ HEAD` exited 0.

`b31300b48f30bfc4f6feec487bd81de964faaea7` and `1acc0f342b02184f388a7c5231a29004d91661a3` are absent from the fetched source ancestry. R5-L3 owns those applications. The audit application was already present and needed no new source push.

[Pull request #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [Audit repair](https://github.com/eaglevisiondigital/Lockliel/commit/e93724814767dc8b59bcc6fa85f71cc9c251ef86) · [Round 2 candidate](https://github.com/eaglevisiondigital/Lockliel/commit/c37360c92c0452ce2f7c29c202b0950edefe6f59)

## Hosted production dependency audit

GitHub returned `success` for the completed production dependency audit, step 7 of build job `141586564992` in PR-triggered run `46339199348`. The job log contains these lines.

```text
2026-11-30T02:11:30.8615813Z ##[group]Run npm audit --omit=dev --audit-level=high
2026-11-30T02:11:31.3271834Z found 0 vulnerabilities
```

The log identifies checkout `15aa05746e0c954053f9b6ad554e655707522e73`, the fetched `refs/pull/6/merge` ref. Its parents are `c7883956d7d8fcf474f42d56c9fdce40e24749ae` and `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The merge and landed source have the same complete tree `cfe6286762faebc0c51a29f9d299e21150d10397`. The overall run conclusion was `failure`. The build succeeded, the unit and SQL steps failed, and hosted typecheck was skipped.

[Current run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992)

Historical run `45723545735`, job `139587560892`, reported `5 vulnerabilities (1 moderate, 3 high, 1 critical)` and `Process completed with exit code 1.` The landed package files cover each of the five historical production dependency groups.

| Dependency path | Historical severity | Historical version | Landed version |
| --- | --- | --- | --- |
| `@hookform/resolvers` → `ajv` → `fast-uri` | Moderate | `3.1.8` | `3.1.9` |
| `next` | Critical | `16.3.6` | `16.4.5` |
| `next` → `sharp` | High | `0.35.4` | `0.35.6` |
| `next` → `postcss` → `source-map-js` | High | `1.2.1` | `1.2.4` |
| `zod` and the resolver peer | High | `3.25.76` | `4.6.7` |

[Historical audit job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587560892) · [Landed dependency paths](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/SECURITY_MODEL.md#integrated-wave-281-production-dependency-audit-2026-11-29)

## Local rerun on the landed head

In an isolated checkout at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`, `npm ci` ran on the hosted versions Node `v22.23.5` and npm `10.9.9` and reported `added 733 packages in 39s`. The exact CI command `npm audit --omit=dev --audit-level=high` exited 0. Its output was:

```text
found 0 vulnerabilities
```

## Checklist disposition

- **Dependency repair identity and landing** — PASS, re-verified on GitHub and by comparison against the repair branch and Round 2 candidate.
- **Hosted production dependency audit** — PASS on the current landed head, re-verified directly from the GitHub Actions step and logs. The current and historical evidence exposes no additional production audit finding for an R5-L2 remediation package.
- **Green hosted closeout and local build and units on the final repaired source** — CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The final repaired source is absent from PR #6 and has no hosted CI run. R5-L3 owns the pending source applications subject to the established preview gate. R5-L2 owns reading back the production dependency audit on the final head after a permitted source push triggers the PR workflow. The current audit success applies to `e9372481`.

The Round 4 checklist assigns no audit-only FAIL item. Main's dependency audit remediation remains decision-gated, per the R5-L1 inventory. This handoff produces a repository evidence record.

[Round 4 certification checklist](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#certification-checklist)
