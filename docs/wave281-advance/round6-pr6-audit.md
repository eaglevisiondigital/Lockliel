# Round 6 R6-L2 dependency audit

## Landed audit repair

GitHub returned `e93724814767dc8b59bcc6fa85f71cc9c251ef86` for the PR #6 source branch, `refs/pull/6/head`, and the original audit repair branch. The landed commit directly follows `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. The Round 2 audit candidate `c37360c92c0452ce2f7c29c202b0950edefe6f59` has the same parent, tree `cfe6286762faebc0c51a29f9d299e21150d10397`, and stable patch ID `7b3af012f82d179438b98bd52fc2d609dbb27fb9`. The repair diff passed `git diff --check` with exit 0. `e9372481` is the first and only approved application in the PR #6 source history. Independent object, ancestry, and patch-equivalence checks place `b31300b48f30bfc4f6feec487bd81de964faaea7` and `1acc0f342b02184f388a7c5231a29004d91661a3` outside the landed source. The audit application was already complete. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6) · [Landed repair](https://github.com/eaglevisiondigital/Lockliel/commit/e93724814767dc8b59bcc6fa85f71cc9c251ef86) · [Round 2 audit candidate](https://github.com/eaglevisiondigital/Lockliel/commit/c37360c92c0452ce2f7c29c202b0950edefe6f59)

## Hosted audit on the landed tree

Run `46339199348`, build job `141586564992`, returned `success` for production dependency audit step 7. The checkout was GitHub's PR merge ref `15aa05746e0c954053f9b6ad554e655707522e73`, with `main` and the landed source as parents and tree `cfe6286762faebc0c51a29f9d299e21150d10397`, identical to the landed source tree. The overall run returned `failure`. The build passed, the unit suite and SQL replay failed, and hosted typecheck was skipped. [Current run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348) · [Build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348/job/141586564992)

```text
2026-11-30T02:11:30.8615813Z ##[group]Run npm audit --omit=dev --audit-level=high
2026-11-30T02:11:31.3271834Z found 0 vulnerabilities
```

Run `45723545735`, build job `139587560892`, tested PR merge ref `5b7261e962b497906d583ca5aaf6eec8379ea6e3` with source `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` before the repair. The hosted production audit lines below are accounted for by the five paths independently checked against the manifests and lockfiles before and after `e9372481`. [Historical build job](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735/job/139587560892) · [Repair dependency paths](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/SECURITY_MODEL.md#integrated-wave-281-production-dependency-audit-2026-11-29)

```text
2026-11-25T23:45:17.5469079Z 5 vulnerabilities (1 moderate, 3 high, 1 critical)
2026-11-25T23:45:17.5662434Z ##[error]Process completed with exit code 1.
```

| Dependency path | Hosted severity | Before | Landed |
| --- | --- | --- | --- |
| `@hookform/resolvers` → `ajv` → `fast-uri` | Moderate | `3.1.8` | `3.1.9` |
| `next` | Critical | `16.3.6` | `16.4.5` |
| `next` → `sharp` | High | `0.35.4` | `0.35.6` |
| `next` → `postcss` → `source-map-js` | High | `1.2.1` | `1.2.4` |
| `zod` and the resolver peer | High | `3.25.76` | `4.6.7` |

## Local audit on the landed source

In an isolated checkout of `e93724814767dc8b59bcc6fa85f71cc9c251ef86`, the audit used the same Node `v22.23.5` and npm `10.9.9` as the hosted build job. `npm ci` and `npm audit --omit=dev --audit-level=high` completed with exit 0.

```text
added 733 packages in 53s
found 0 vulnerabilities
```

## Register and closing action

- **Dependency repair identity and landing** is PASS on the current source and matches the original repair.
- **Hosted production dependency audit** is PASS on the current landed tree. All five historical groups are accounted for and the current hosted and local production audits return zero findings.
- **F6 Green hosted closeout and local build and units on the final repaired source** is CARRIED WITH A NAMED CAUSE AND A NAMED OWNER. The two remaining approved repairs are outside the landed source and the established preview gate holds the source pushes pending a verified permitted control. The current run failed with the units and SQL steps above. R6-L3 owns applying the two repairs after the preview gate clears and verifying final-head SQL, build, units and typecheck. R6-L2 owns reading back the final-head hosted production audit from the PR workflow triggered by the permitted source change. [Round 5 F6 register](https://github.com/eaglevisiondigital/Lockliel/blob/ababa9c866f8ad133c038dac0fb27309bc042c93/docs/wave281-advance/round5-consolidation.md) · [Current run](https://github.com/eaglevisiondigital/Lockliel/actions/runs/46339199348)
- **Main production audit remediation** is DAVID-GATED. The Round 5 settlement carried `9 vulnerabilities (3 moderate, 5 high, 1 critical)` on `main`. David owns defining and approving the main-specific dependency upgrades and verification scope, including Next beyond the current pin and the Zod major upgrade. [Round 5 settlement](https://github.com/eaglevisiondigital/Lockliel/blob/ababa9c866f8ad133c038dac0fb27309bc042c93/docs/wave281-advance/round5-consolidation.md)
