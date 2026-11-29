# Wave 281 production dependency audit and CI closeout

## Round 2 evidence

GitHub reported both pull request #6 and its source branch `dev/wave281-integrated-20261125` at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9`. The source history contains neither Round 1 repair original. The tip is unchanged from the Round 1 verification, so neither repair has landed.

The dependency repair `e93724814767dc8b59bcc6fa85f71cc9c251ef86` applied cleanly to that tip in an isolated checkout. The resulting tree matches the original repair tree. Running the CI command `npm audit --omit=dev --audit-level=high` locally on the repaired tree returned exit 0 and printed:

```text
found 0 vulnerabilities
```

GitHub Actions run [45723545735](https://github.com/eaglevisiondigital/Lockliel/actions/runs/45723545735) recorded a failed **Production dependency audit** step in job 139587560892, followed by skipped Build, unit, and typecheck steps. Job 139587561198 recorded a failed SQL replay. The local audit above does not establish the status of a hosted run after landing.

## Closeout after landing

1. Read the source branch tip and PR head directly from GitHub and confirm they agree. Verify that the landed dependency patch matches `e93724814767dc8b59bcc6fa85f71cc9c251ef86` and that the landed SQL replay patch matches `b31300b48f30bfc4f6feec487bd81de964faaea7`. Use the actual landed commits and compare each change against its original, including the diff in any findings. Confirm the dependency patch precedes the SQL replay patch in history. Record both landed SHAs and the resulting PR head.
2. Follow **Lockliel Preview Check** for pull request #6 on the resulting head, including both the build and SQL jobs. Record the run ID, attempt, and head SHA from GitHub. If there is no matching run, leave hosted CI open and establish why before using any result. Older runs do not establish the current head's status.
3. Check all stages below and retain their output and exit states. Record actual pass, failure and skip totals. The previous branch run's unit failures remain an open prerequisite until their dispositions and revised verification are available.

| Stage | Acceptance evidence on the resulting head |
| --- | --- |
| Install and prechecks | `npm ci`, `npm run validate:netlify` and `npm run lint:tooling` each succeed. |
| Production dependency audit | `npm audit --omit=dev --audit-level=high` exits 0 and reports `found 0 vulnerabilities`. |
| Build | `npm run build` succeeds, including preview form isolation. |
| Unit | `npm run test:unit` succeeds, reports zero failures and accounts for every skip. |
| Typecheck | `npm run typecheck` succeeds with zero errors. |
| SQL replay | `npm run test:sql` succeeds on PostgreSQL 17. It runs the migration-280 checkpoint fixtures, applies 281, and reports 17 of 17 SQL files passing. |

4. Establish local build and guarded unit results on that same head. After every stage passes, publish a fresh Wave 281 certification record with the resulting head, matched patches and order, hosted run and job IDs, quoted output for all required stages, local build and unit results, and the disposition of the previously failing tests. Read the record and its GitHub publication back before reporting certification. Until then the Wave 281 integration remains uncertified.

Remaining step. David's cherry-pick approval, then the landing in the order above, then this closeout.
