# Round 5 L4 build inventory

The R5-L4 BUILD-NOW pool is empty. Each of the 23 BUILD-NOW items has an owner in the audit, replay and test, certification, or PR #4 acceptance handoffs. [Pinned Round 5 inventory](https://github.com/eaglevisiondigital/Lockliel/blob/a69dacc8ccdcbb50a57d697fa64ec6bf1419c34a/docs/wave281-advance/round5-working-inventory.md#r5-l4-build-now-pool)

| Inventory rows | Work | Owner |
| --- | --- | --- |
| 4, audit portions of 35 and F6, 45 | PR #6 dependency audit and verification on the final repaired head | R5-L2 |
| 5, 32, replay portion of 35, 36, 42–43, 46–49, F1–F5, replay and test portion of F6 | PR #6 SQL replay, guarded units, build, typecheck and ordered approved applications | R5-L3 |
| 33 | PR #6 verification and certification remainder | R5-L2, R5-L3 and R5-L5 |
| 6, 54, F7 | PR #6 checklist and fresh certification record | R5-L5 |
| 34 | PR #4 advancement and hosted acceptance preflight | R5-L5 |

The GitHub-pinned inventory check returned the following output with exit 0. It compared the 55 inherited rows against Round 4 and checked every BUILD-NOW row against the bundle's named handoff ownership. [Round 4 platform inventory](https://github.com/eaglevisiondigital/Lockliel/blob/614e963bcc8d5670903c59b69bcb53a60b9c9528/docs/wave281-advance/round4-consolidation.md#platform-state) · [Round 4 certification checklist](https://github.com/eaglevisiondigital/Lockliel/blob/d04e663168ed816e9d9bfd4f1803e38e996eeb32/docs/wave281-advance/round4-pr6-certification-and-decisions.md#certification-checklist)

```text
Inventory: 63 unique items, 55 inherited rows match Round 4, 7 FAIL names and 1 decision match the checklist.
Classification: 23 BUILD-NOW, 34 DAVID-GATED, 6 STALE.
Allocation: 23 owned BUILD-NOW items, 0 R5-L4 items, 0 unassigned.
```

Rows 26–28 and 30 are the four owner-gated main test scopes. Rows 2 and 31 carry the owner-gated main audit and remediation scope. Row 29 carries the existing fixed-origin Auth test correction, which remains a David decision. GitHub returned `c7883956d7d8fcf474f42d56c9fdce40e24749ae` for main and `65866d4405b5d58574ca364f84ee37b4a42f5c0d` for `codex/lockliel-round2-l4`. `git rev-list --left-right --count c7883956...65866d44` returned `0 1`, with the Auth correction as the source-only commit. Round 2 recorded a focused result of 1/1 and the guarded suite exit 1 with “502 tests, 498 passes, four failures and zero skips.” The Round 5 handoff verified inventory and Git ancestry. [Auth correction](https://github.com/eaglevisiondigital/Lockliel/commit/65866d4405b5d58574ca364f84ee37b4a42f5c0d) · [Round 4 L4 verification](https://github.com/eaglevisiondigital/Lockliel/blob/c14dafe2704e07ab17501403abe1c496e96f27c3/docs/wave281-advance/round4-l4-build-now.md)
