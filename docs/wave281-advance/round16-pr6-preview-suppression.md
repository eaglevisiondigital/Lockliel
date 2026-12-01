# Round 16 PR #6 preview suppression verification

## Governing record

The embedded R5-L5 checklist row is:

```text
Preview suppression for the two remaining approved pushes | DAVID-DECISION | David owns the authorization in [the standalone decision](#preview-suppression-for-the-two-remaining-approved-pushes). Netlify returned `ready`, `deploy-preview`, and exact audit SHA for preview `6b0cdb04476a591442c77e2f`, which was created despite `[skip netlify]`.
```

The authorized option is “Authorize a verified Netlify suppression mechanism for those two pushes while preserving the current PR title.” David’s 2026-11-30 08:58 CST word stands in the record’s exact form:

> Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title.

The consequence of that option is:

> Authorize suppression. The engineer verifies the permitted control before R5-L3 applies the staged SQL fix and then the staged test/CI fix, checking each GitHub head and patch. Certification still depends on passing hosted and local evidence from the exact repaired head. No specific permitted control or technical implementation owner has been established.

The consolidated R5-L5 finding is:

> The dependency commit retained its existing [skip netlify] message marker. Netlify automatically created a PR preview, deploy 6b0cdb04476a591442c77e2f. Netlify showed state=ready, context=deploy-preview, and the landed commit as commit_ref, and GitHub showed a successful Deploy Preview status. Netlify's documented preview skip uses a marker in the PR title. A marker in the commit message applies to branch and production deploys. Netlify's published production deploy was still 6b0c5bec866855cab20b7ed2 on c7883956.
>
> Round 5 verified both deployment records. The connector does not expose preview settings, and the dashboard read returned net::ERR_TUNNEL_CONNECTION_FAILED. Both approved source pushes remain held.

David’s 2026-12-01 reconciliation word is “Rule NO: e937248 is not the suppression repair.” The standing head is the Wave 281 dependency audit repair. The binding 16:13 scope ceiling and supply note date “Approve the cherry-pick and the test/CI fix” to 2026-11-29 CST. The bundle’s opening prose instead dates the same approval to 2026-11-30. This record uses the date in the binding scope ceiling and the three applications named there. [R5-L5’s checklist and decision](https://github.com/eaglevisiondigital/Lockliel/blob/9d95ecf9b8be8f68c5fbb3d7cc997ad25ec1e62e/docs/wave281-advance/round5-pr6-certification-and-decisions.md#preview-suppression-for-the-two-remaining-approved-pushes)

## Standing GitHub and Netlify state

On December 1, 2026 at about 02:32 CST, GitHub’s PR page rendered `Draft`, base `main`, source `dev/wave281-integrated-20261125`, and the title “[DRAFT] Wave 281 integrated development candidate — validation only”. PR #6 is OPEN DRAFT. The GitHub `git ls-remote` readback for the explicit refs was:

```text
c7883956d7d8fcf474f42d56c9fdce40e24749ae  refs/heads/main
e93724814767dc8b59bcc6fa85f71cc9c251ef86  refs/heads/dev/wave281-integrated-20261125
e93724814767dc8b59bcc6fa85f71cc9c251ef86  refs/pull/6/head
```

The GitHub connector PR detail read returned `Transport closed` and the direct CLI API read returned `Forbidden`. The public PR page and remote ref read supplied the evidence above. [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6)

Netlify’s five-most-recent site list displayed these two `deploy-preview` records for `dev/wave281-integrated-20261125`. The detail reads returned `review_id=6` for each. The project lookup and deploy detail matched on the published production ID. The list is limited to five site deployments.

| Deploy ID | State | Context | Review | Commit ref |
| --- | --- | --- | --- | --- |
| `6b0cdb04476a591442c77e2f` | `ready` | `deploy-preview` | `6` | `e93724814767dc8b59bcc6fa85f71cc9c251ef86` |
| `6b0772a883581cf03e69123a` | `ready` | `deploy-preview` | `6` | `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` |
| `6b0c5bec866855cab20b7ed2` | `ready` | `production` | `null` | `c7883956d7d8fcf474f42d56c9fdce40e24749ae` |

The standing preview’s deploy detail still carries the `[skip netlify]` commit-message marker. The published production deploy matches the R5-L5 record. [Standing preview](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f) · [Earlier PR #6 preview](https://app.netlify.com/projects/lockliel/deploys/6b0772a883581cf03e69123a) · [Published production deploy](https://app.netlify.com/projects/lockliel/deploys/6b0c5bec866855cab20b7ed2)

## Scope match for the two staged pushes

R5-L3 records the published candidate on `codex/lockliel-round3-l3-20261130`. GitHub returned that branch at `a2f8cefe139098cef2626c96e762e52744c34399`, and the staged test/CI tip is an ancestor of that evidence head. The parent checks on the exact staged commits confirm this linear sequence:

```text
e93724814767dc8b59bcc6fa85f71cc9c251ef86
  → 584942341a49e109dd98ecbb6ff720da4d61ee63 (staged SQL fix)
  → ade2ba1bcb876c0d11294e78b94bdf81c4b64b13 (staged test/CI fix)
```

R5-L3’s recorded route is to fast-forward `dev/wave281-integrated-20261125` to the SQL commit, verify the GitHub branch and PR head and patch, then fast-forward to the test/CI commit and repeat the checks. The recorded route passes the scope match in that order. The move to either commit remains conditional on preview suppression. [R5-L3 verification and ordered application route](https://github.com/eaglevisiondigital/Lockliel/blob/ae219a9fd96910d1baaa6dcd9b7bb1b9a04e03fb/docs/coordination/round5-l3-wave281-verification.md#prepared-applications-and-certification-remainders) · [Published staged branch](https://github.com/eaglevisiondigital/Lockliel/tree/codex/lockliel-round3-l3-20261130)

### First staged push

The full three-file delta of `584942341a49e109dd98ecbb6ff720da4d61ee63` matches the 16:13 application `b31300b48f30bfc4f6feec487bd81de964faaea7`. `git patch-id --stable` returned `a417eff65de912a459131286f1354eae4723a486` for each. The patch runs readiness and paused-read fixtures at migration 280, then applies migration 281 and runs the 17 SQL files. Its README and continuity entries document the same repair.

| File | Added | Removed | Match to approved application |
| --- | ---: | ---: | --- |
| `scripts/test-sql.mjs` | 51 | 44 | Checkpoint order and isolated fixture replay |
| `README.md` | 5 | 4 | Replay order and fixture documentation |
| `CURRENT_BUILD_STATE.md` | 13 | 0 | SQL replay repair and disposal verification record |

The README and runner blobs match the approved commit. The continuity document also contains the preceding, already-landed audit entry. The staged commit changes no migration, fixture SQL, or Netlify configuration. **Scope match confirmed.** [Approved SQL commit](https://github.com/eaglevisiondigital/Lockliel/commit/b31300b48f30bfc4f6feec487bd81de964faaea7) · [Staged SQL diff](https://github.com/eaglevisiondigital/Lockliel/commit/584942341a49e109dd98ecbb6ff720da4d61ee63)

### Second staged push

The full four-file delta of `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13` matches the 16:13 application `1acc0f342b02184f388a7c5231a29004d91661a3`. `git patch-id --stable` returned `d73b5306751f101475c9f5c1de7a52c8ac0847b0` for each, and the staged tree and approved tree are both `5e4415f1fccbeb9efec90941c1bd5f2cbe496e37`.

| File | Added | Removed | Match to approved application |
| --- | ---: | ---: | --- |
| `.github/workflows/lockliel-preview-check.yml` | 9 | 0 | Full checkout history, Linux fixture directory, and UTF-8 locale |
| `tests/fixture-provision-protected-input.test.mjs` | 3 | 2 | Platform Python and running Node in guarded PTY tests |
| `tests/member-hosted-wave10im-security.test.mjs` | 8 | 0 | Running Node binary in synthetic bootstrap fixture |
| `tests/member_hosted_recovery_launcher_test.py` | 16 | 2 | Linux runtime mismatch and preserved Darwin assertion |

The staged commit changes no Netlify configuration. Its parent is the first staged push’s after-head. **Scope match confirmed.** [Approved test and CI commit](https://github.com/eaglevisiondigital/Lockliel/commit/1acc0f342b02184f388a7c5231a29004d91661a3) · [Staged test and CI diff](https://github.com/eaglevisiondigital/Lockliel/commit/ade2ba1bcb876c0d11294e78b94bdf81c4b64b13)

## Mechanism verification

| Control | Documented or observed effect | Authority check and verdict |
| --- | --- | --- |
| Commit-message `[skip netlify]` | Netlify documents branch and production skips. The standing PR #6 preview is direct evidence of the marker’s effect on this PR. | Preview-suppression effect failed. [Netlify skip documentation](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#skip-a-deploy) |
| PR-title `[skip ci]` or `[skip netlify]` | Netlify documents the marker in the PR title to avoid generating a Deploy Preview. The operative quote is in the closing record below. | A title edit fails “while preserving the PR title” and “The title ruling remains settled.” **Outside authority.** [Netlify skip documentation](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#skip-a-deploy) |
| Deploy Previews switch | Netlify locates it at Project configuration > Developer settings > Continuous deployment > Branches and deploy contexts > Configure. The documented scope is quoted below. | The documentation does not establish its effect on future updates to an already open PR. Enabling suppression there would require a forbidden site setting change. **Unverified for this PR and outside authority.** [Netlify preview configuration](https://docs.netlify.com/deploy/deploy-types/deploy-previews/#configure-deploy-previews) |
| Site-wide `Stopped builds` | Netlify says, “Netlify will not build production deploys, Deploy Previews, or branch deploys.” The switch is at Project configuration > Developer settings > Continuous deployment > Build settings > Configure > Build status > Stopped builds. | The documented scope covers the entire site, and the setting change is outside the round’s gates. **Outside authority.** [Netlify stop-builds documentation](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/#stop-builds) |
| Repository `ignore` command | Netlify says “An exit code of `0` indicates that there are no changes and the build should stop.” That documents what happens to a build after Netlify evaluates the command. | The documentation does not establish that no deploy record would be created. `netlify.toml` at the source head has no `ignore` key, and adding one would be outside the two approved patches. **Effect and authority tests failed.** [Netlify ignore-builds documentation](https://docs.netlify.com/build/configure-builds/ignore-builds/#custom-ignore-command) · [Source configuration](https://github.com/eaglevisiondigital/Lockliel/blob/e93724814767dc8b59bcc6fa85f71cc9c251ef86/netlify.toml) |

The Netlify connector returned project and published-deploy metadata, with no build settings. The five-deploy read contained IDs, branch, context and state. A read-only request to the project deploy configuration returned `curl: (56) CONNECT tunnel failed, response 403` and `HTTP 000`. The current settings values could not be read. [Netlify project deploy configuration](https://app.netlify.com/projects/lockliel/configuration/deploys)

## Closing record for R16-3, R16-4 and R16-5

**STOPPED AT MECHANISM VERIFICATION.** Netlify’s commit-message marker covers “a branch or production deploy”; PR #6 preview `6b0cdb04476a591442c77e2f` is `ready` / `deploy-preview` at `e93724814767dc8b59bcc6fa85f71cc9c251ef86` despite `[skip netlify]`. Netlify’s documented preview skip says to “add `[skip ci]` or `[skip netlify]` to the title of the pull/merge request”; that requires changing the title and fails the authorization’s “while preserving the PR title” term and the record’s settled title ruling. Netlify’s Deploy Previews switch is documented “for all new pull / merge requests,” with no verified effect on subsequent pushes to existing PR #6. Its site-wide `Stopped builds` control prevents Netlify builds across production, Deploy Previews, and branch deploys. Both are site settings outside this round’s authority, and the connector exposes no build settings. The dashboard GET returned `curl: (56) CONNECT tunnel failed, response 403`. Repository `ignore` can stop a build, but Netlify documentation does not establish prevention of a preview record; no `ignore` control is present on the source head or within either approved staged patch. **Owner: David. Single clearing action: his word revisiting the settled PR #6 title ruling to permit the documented `[skip netlify]` title marker for the two staged pushes.** Both pushes are staged and HELD at `e93724814767dc8b59bcc6fa85f71cc9c251ef86`; the repaired-head run and certification are pending.

Certification positions use `e93724814767dc8b59bcc6fa85f71cc9c251ef86`. The ruling remains standing and unexecuted. This handoff made no PR #6 source push, title edit, settings change, separate suppression identification attempt, or request for a new authorization. The only artifact is this verification record on the Round 16 evidence branch.
