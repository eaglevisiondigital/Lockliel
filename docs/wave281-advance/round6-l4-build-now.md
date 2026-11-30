# Round 6 L4 build inventory

The R6-L4 BUILD-NOW pool is empty. The 23 BUILD-NOW items in the Round 6 working inventory have assigned owners. [Pinned R6-L1 inventory](https://github.com/eaglevisiondigital/Lockliel/blob/886b7e603be5ecddac553614c9da04eda6a69a45/docs/wave281-advance/round6-working-inventory.md#round-6-build-now-assignments)

| Inventory rows | Work | Owner |
| --- | --- | --- |
| 4, audit portions of 35 and F6, 45 | PR #6 production audit and final-head hosted readback | R6-L2 |
| 5, 32, SQL portion of 35, 36, 42–43, 46–49, F1–F5, replay and test portions of F6 | PR #6 ordered approved applications, SQL replay, guarded units, build and typecheck | R6-L3 |
| 33 | PR #6 verification and certification remainder | R6-L2, R6-L3 and R6-L5 |
| F7 | Carry the fresh certification record in the FAIL register and publish once the required evidence passes | R6-L3 for the register, R6-L5 for publication |
| 6, 54 | PR #6 checklist and fresh certification record | R6-L5 |
| 34 | PR #4 advancement and permitted hosted acceptance preflight | R6-L5 |

The inventory check compared the complete set of BUILD-NOW IDs against the union of those assignments, checked uniqueness and exited 0.

```text
Inventory: 63 unique IDs
Classification: 23 BUILD-NOW, 34 DAVID-GATED, 6 STALE
Allocation: 23 BUILD-NOW IDs owned by R6-L2, R6-L3 or R6-L5; 0 unassigned; 0 eligible for R6-L4
```

Rows 26–28 and 30 carry the four main test scope decisions, rows 2 and 31 carry the main audit and remediation scope, rows 37–41 carry the five proposed deletions, and row 44 carries the Deploy Preview authorization. All are DAVID-GATED. Row 29 carries the existing Auth test correction. GitHub returned `c7883956d7d8fcf474f42d56c9fdce40e24749ae` for main and `65866d4405b5d58574ca364f84ee37b4a42f5c0d` for `codex/lockliel-round2-l4`. `git merge-base --is-ancestor` returned exit 1 for the Auth correction against main, and `git rev-list --left-right --count` returned `0 1`. The Round 2 focused result was 1/1, and the carried guarded result was 502 total, 498 passed, four failed and zero skipped. Exact-candidate application remains DAVID-GATED. [Auth correction](https://github.com/eaglevisiondigital/Lockliel/commit/65866d4405b5d58574ca364f84ee37b4a42f5c0d) · [Round 5 L4 evidence](https://github.com/eaglevisiondigital/Lockliel/blob/fb615dfa3a59094b47d9bdb2ac3b9fcb7744af68/docs/wave281-advance/round5-l4-build-now.md)
