# Round 6 David decision package

The decision wording and list below are from the published Round 5 close. The [R6-L1 establishment](https://github.com/eaglevisiondigital/Lockliel/blob/888e37b24a9d605a14c7279eff0b10a50635f2bb/docs/wave281-advance/round6-round5-establishment.md) records factual readbacks and gaps. [Round 5 close](https://github.com/eaglevisiondigital/Lockliel/blob/ababa9c866f8ad133c038dac0fb27309bc042c93/docs/wave281-advance/round5-consolidation.md#david-package) · [Round 5 checklist](https://github.com/eaglevisiondigital/Lockliel/blob/9d95ecf9b8be8f68c5fbb3d7cc997ad25ec1e62e/docs/wave281-advance/round5-pr6-certification-and-decisions.md#preview-suppression-for-the-two-remaining-approved-pushes)

## Preview suppression for the two remaining approved pushes

The single checklist DAVID-DECISION and the published suppression decision are the same item, D1.

### The decision

Decide whether to authorize a verified way to suppress Netlify Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title, or keep both updates on hold.

### The options

- Authorize a verified Netlify suppression mechanism for those two pushes while preserving the current PR title.
- Continue holding both approved PR #6 source updates.

### The consequence of each option

- Authorize suppression. The engineer verifies the permitted control before R5-L3 applies the staged SQL fix and then the staged test/CI fix, checking each GitHub head and patch. Certification still depends on passing hosted and local evidence from the exact repaired head. No specific permitted control or technical implementation owner has been established.
- Continue the hold. Both fixes stay staged, avoiding another automatic preview from a source push. PR #6 remains an open draft at the audit-only head, with the repaired-head run and certification still pending.

### The recommendation

Authorize suppression when a permitted control can be verified. Keep both source pushes on hold until verification. The prior push created a ready preview despite `[skip netlify]`, and the staged candidate passed the required local replay, build, unit and typecheck checks.

### The exact word

- Authorize · “Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title.”
- Hold · “Keep both approved PR #6 source updates on hold.” (Proposed response wording for continuing the recorded hold.)

The Round 3 record recognizes revised scope as a category. It supplies no exact revised authorization, supported control or implementation owner. The title ruling remains settled. [Established decision and gaps](https://github.com/eaglevisiondigital/Lockliel/blob/a69dacc8ccdcbb50a57d697fa64ec6bf1419c34a/docs/wave281-advance/round5-round4-establishment.md#single-decision-in-its-round-4-form) · [Recorded Deploy Preview](https://app.netlify.com/projects/lockliel/deploys/6b0cdb04476a591442c77e2f)

#### Recorded pushes and missing commit identity

The two pushes in the published package are the approved fast-forward to the staged SQL repair `584942341a49e109dd98ecbb6ff720da4d61ee63` and the subsequent approved fast-forward to the staged test and CI repair `ade2ba1bcb876c0d11294e78b94bdf81c4b64b13`, both targeting `dev/wave281-integrated-20261125`. Both remain prepared and held by the preview gate. The compressed finish describes a separately verified suppression commit. Its ref, SHA, change, verification and a matching alternative two-push decision are absent from the available Round 5 and fallback records. The issued wording above expressly records that a specific permitted control had yet to be established. DT owns obtaining the missing source. [Prepared applications](https://github.com/eaglevisiondigital/Lockliel/blob/ae219a9fd96910d1baaa6dcd9b7bb1b9a04e03fb/docs/coordination/round5-l3-wave281-verification.md#prepared-applications-and-certification-remainders)

### C. Four main scope decisions

All four cases are in `tests/my-lockliel-platform.test.mjs`. The Round 2 sources give one scope direction for each case and leave the implementation choices undefined. Consequences below describe the decision’s effect on engineering scope, based on the recorded failing behavior. Each implementation remains gated until its scope is defined.

| Failure | Scope to define | Consequence of defining scope |
| --- | --- | --- |
| Line 79, lesson player sends samples instead of trusting browser percentages. Existing player fails the `/positionSeconds/` match. | “David must define the main-targeted sample tracking and reviewed integrated prerequisites.” | Establishes the target player/backend behavior and the reviewed pieces needed to replace main's browser-derived percentage and interval contract. |
| Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks. Main still contains the cap assertion's disallowed active-count behavior. | “David must define the main-targeted policy and promotion scope.” | Establishes which cap policy main should implement and what migration and application changes can be promoted while preserving ownership and revision checks. |
| Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL. Main fails the `/Array\.isArray\(body.answers\)/` match. | “David must define the target database and migration scope.” | Establishes the database and handler scope to review, including the course-engine migration expected by this test and absent from main. |
| Line 2353, media progress interval evidence is bounded to the player contract. Main still sends `coveredIntervals`. | “David must define main's planned player/backend contract.” | Establishes whether and how main should move beyond the legacy journey handler contract while retaining database bounds. |

Each row’s source says “Finish not defined in the record.” The historical five-failure set included a separate Auth test already repaired on `codex/lockliel-round2-l4` at `65866d4405b5d58574ca364f84ee37b4a42f5c0d`. Its application to main requires a separate decision for that candidate.

### D. Five proposed branch deletions

The GitHub ref tips below were checked during this handoff. `git merge-base --is-ancestor` returned 0 for each row against its retained ref, using main at `c7883956d7d8` and the intermediate PR #6 source at `e93724814767`. Round 2’s equality test for `codex/wave281-regression` was valid at `2e328aea`. After the audit lands, the earlier ref is retained by ancestry. The candidate has zero commits outside its retained ref.

| Branch and verified tip | What it holds | What deletion loses | Separate owner step after verifying the tip and containment |
| --- | --- | --- | --- |
| `codex/wave281-regression` at `2e328aea384cf14e11e4b865f0d1111a5ccd88c9` | Integrated Wave 281 and the My Five test correction. | This name for the pre-repair snapshot. The PR #6 source retains all commits. | `git push origin --delete codex/wave281-regression` |
| `codex/wave281-regression-failures` at `ebc34a036266422aa3fd1a09ed9dd319f0c959ff` | My Five cap regression test correction and its failure notes. | This named record branch. The PR #6 source retains all commits. | `git push origin --delete codex/wave281-regression-failures` |
| `feat/faith-boost-resource-20260913` at `a6facdc53c8046a07db7b7ec60f69e31ba533c71` | Faith Boost feature history through the same-origin preview-registration correction and test. | This historical feature ref. Main retains all commits. | `git push origin --delete feat/faith-boost-resource-20260913` |
| `feat/heart-for-lost-20260923` at `e31be2846578d97eaf32b8a9f49a99303116e5b5` | A Heart for the Lost coming-soon page, signup and cover assets. | This historical feature ref. Main retains all commits. | `git push origin --delete feat/heart-for-lost-20260923` |
| `wave281-test-only-closeout-repair` at `1b5b8746d737270d2e3af18538b79bc984600c57` | PR #7’s test-only correction and failure notes. | The merged PR’s source ref. Main retains all commits through `c7883956`. | `git push origin --delete wave281-test-only-closeout-repair` |

The deletions await separate approval. The currently absent `dev/wave281-continuation` ref has no deletion step. The published `wave281-closeout` ref sits outside main and has a separate preservation decision.

[Round 3 L1 verbatim source](https://github.com/eaglevisiondigital/Lockliel/blob/251f020333ade1b57eb23059da53810861ed900a/docs/wave281-advance/round3-decision-package.md#c-four-main-scope-decisions)

R3-L6's elaboration states, “The owner can define each listed scope for implementation or defer it. Deferral leaves the respective failure open on the verified main suite.” Concrete implementation alternatives and option-specific consequences beyond the recorded scope definition remain undefined. [R3-L6 package C and D](https://github.com/eaglevisiondigital/Lockliel/blob/a01aee61b1a4033da90c93e2c6f33c0d9e07b644/docs/wave281-advance/round3-consolidation.md#c-four-main-scope-decisions)

R3-L6 restated the reasons and owner actions in its David list.

| Inventory row | Reason | Exact owner word or decision |
| --- | --- | --- |
| 37 | Ref deletion changes shared state. The retained PR #6 source contains the pre-repair snapshot. | Authorize `git push origin --delete codex/wave281-regression` after a fresh tip and containment check. |
| 38 | Ref deletion changes shared state. The retained PR #6 source contains the cap regression correction and failure notes. | Authorize `git push origin --delete codex/wave281-regression-failures` after a fresh tip and containment check. |
| 39 | Ref deletion changes shared state. Main contains the Faith Boost feature ref. | Authorize `git push origin --delete feat/faith-boost-resource-20260913` after a fresh tip and containment check. |
| 40 | Ref deletion changes shared state. Main contains the Heart for the Lost feature ref. | Authorize `git push origin --delete feat/heart-for-lost-20260923` after a fresh tip and containment check. |
| 41 | Ref deletion changes shared state. Main contains the merged PR #7 source ref. | Authorize `git push origin --delete wave281-test-only-closeout-repair` after a fresh tip and containment check. |

Round 4 queried all five tips on GitHub, then repeated `git merge-base --is-ancestor` and counted commits outside each retained ref. All five tips match the listed SHAs. The first two are retained by the current PR #6 source, and the other three by current main. Each returned exit 0 and zero commits outside its retained ref. The separate Auth correction `65866d44` returned ancestry exit 1 and one commit outside main. [Auth correction](https://github.com/eaglevisiondigital/Lockliel/commit/65866d4405b5d58574ca364f84ee37b4a42f5c0d)

Round 5 refreshed the five GitHub tips and containment checks. Each returned ancestry exit 0 and zero commits outside its retained ref. The Auth candidate returned ancestry exit 1 and one commit outside main. [R5-L1 establishment](https://github.com/eaglevisiondigital/Lockliel/blob/a69dacc8ccdcbb50a57d697fa64ec6bf1419c34a/docs/wave281-advance/round5-round4-establishment.md)

#### Round 6 containment readback

| Ref | Retained at | Ancestry exit | Commits outside retained ref |
| --- | --- | ---: | ---: |
| `codex/wave281-regression` | PR #6 source | 0 | 0 |
| `codex/wave281-regression-failures` | PR #6 source | 0 | 0 |
| `feat/faith-boost-resource-20260913` | main | 0 | 0 |
| `feat/heart-for-lost-20260923` | main | 0 | 0 |
| `wave281-test-only-closeout-repair` | main | 0 | 0 |

`git ls-remote` returned all five exact tips quoted above. The Auth correction `65866d44` is still one commit outside main and returned ancestry exit 1. [Main](https://github.com/eaglevisiondigital/Lockliel/tree/main) · [PR #6](https://github.com/eaglevisiondigital/Lockliel/pull/6)

## David list

| ID | Item | Reason | Exact owner word or decision |
| --- | --- | --- | --- |
| 1 | Main suite | Four main test scopes are undefined and the fifth failure has an unmerged Auth correction. | Decide rows 26–30 independently. |
| 2 | Main production audit | The carried main audit failed and remediation scope is undefined. | Define the main-targeted upgrade and verification scope in row 31. |
| 3 | PR #6 draft disposition | PR #6 is partially contained and uncertified. Merge and closure affect shared state. | “Keep PR #6 open as a draft pending the approved applications and certification.” The alternative dispositions are rows 50–51. |
| 7 | PR #4 draft disposition | PR #4 contains work outside main and protected acceptance is outstanding. | “Keep PR #4 open as a draft pending isolated hosted acceptance.” The alternative dispositions are rows 52–53. |
| 8 | PR #4 hosted acceptance | Protected acceptance requires a pinned candidate, verified binding and connectivity, and an authorized test scope. | “Authorize the scoped isolated hosted acceptance for the pinned PR #4 candidate once direct connectivity and binding are verified.” |
| 9 | My Five uncapped | The uncapped My Five finish is undefined. | Define candidate completion and promotion scope, including migration 281. |
| 10 | Share Hope provisional 180-entry inventory | Authoritative Share Hope entries and acceptance are undefined. | Identify the authoritative 180 entries and define acceptance. |
| 11 | Faith Boost priority 1 checkpoint | The Faith Boost checkpoint source and acceptance are undefined. | Identify an authorized retrievable source for `08cd16a8` and define acceptance. |
| 12 | `main` | Any merge changes main. | Authorize each exact main merge candidate independently. |
| 15 | `dev/wave281-integrated-20261125` | This branch is PR #6’s active source. | Decide whether to retain it pending the disposition in rows 50–51. |
| 18 | `lockliel-backend-v1` | This branch is PR #4’s active source. | Decide whether to retain it pending the disposition in rows 52–53. |
| 19 | `wave281-closeout` | The Wave 281 closeout branch has unique history outside main. | Decide whether to preserve or archive `wave281-closeout` before considering deletion. |
| 22 | Historical acceptance-gate branch | The historical acceptance-gate branch’s finish and exact ref are undefined. | Identify an authorized, retrievable source if the historical material is needed. |
| 23 | `codex/myfive-release-sql` | The historical My Five release SQL finish and published source are undefined. | Decide whether to provide an authorized, retrievable source for the historical `codex/myfive-release-sql` commit. |
| 24 | `codex/myfive-disposable-sql` | The historical My Five disposable SQL finish and published source are undefined. | Decide whether to provide an authorized, retrievable source for the historical `codex/myfive-disposable-sql` material. |
| 25 | `dev/faith-boost-schedule-preserved` | The Faith Boost preserved schedule finish and published source are undefined. | Identify an authorized, retrievable source for the `dev/faith-boost-schedule-preserved` checkpoint. |
| 26 | Line 79, lesson player sends samples instead of trusting browser percentages | Line 79 fails the `/positionSeconds/` match and implementation finish is undefined. | “David must define the main-targeted sample tracking and reviewed integrated prerequisites.” |
| 27 | Line 580, current My Five API removes the encouragement cap while preserving owner and revision checks | Line 580 fails the cap assertion and implementation finish is undefined. | “David must define the main-targeted policy and promotion scope.” |
| 28 | Line 1714, member-generated text and JSON payloads are bounded in PostgreSQL | Line 1714 fails the `/Array\.isArray\(body.answers\)/` match and implementation finish is undefined. | “David must define the target database and migration scope.” |
| 29 | Line 2031, public Auth handoffs bind access and refresh tokens to the same user and pin trusted redirects | The separate Auth correction passed its focused case and remains one commit outside main. Carried guarded suite on the candidate was 502 total, 498 passed, four failed and zero skipped. | “Authorize applying the single Auth test correction `65866d4405b5d58574ca364f84ee37b4a42f5c0d` from `codex/lockliel-round2-l4` to main after exact-candidate review.” |
| 30 | Line 2353, media progress interval evidence is bounded to the player contract | Line 2353 still sends `coveredIntervals` and implementation finish is undefined. | “David must define main's planned player/backend contract.” |
| 31 | Main production audit remediation | The main audit upgrade and verification finish remains undefined. | Define and approve the main dependency-upgrade and verification scope, including Next beyond the current pin and the Zod major upgrade. |
| 37 | Delete `codex/wave281-regression` | Ref deletion changes shared state. The retained PR #6 source contains the pre-repair snapshot. | Authorize `git push origin --delete codex/wave281-regression` after a fresh tip and containment check. |
| 38 | Delete `codex/wave281-regression-failures` | Ref deletion changes shared state. The retained PR #6 source contains the cap regression correction and failure notes. | Authorize `git push origin --delete codex/wave281-regression-failures` after a fresh tip and containment check. |
| 39 | Delete `feat/faith-boost-resource-20260913` | Ref deletion changes shared state. Main contains the Faith Boost feature ref. | Authorize `git push origin --delete feat/faith-boost-resource-20260913` after a fresh tip and containment check. |
| 40 | Delete `feat/heart-for-lost-20260923` | Ref deletion changes shared state. Main contains the Heart for the Lost feature ref. | Authorize `git push origin --delete feat/heart-for-lost-20260923` after a fresh tip and containment check. |
| 41 | Delete `wave281-test-only-closeout-repair` | Ref deletion changes shared state. Main contains the merged PR #7 source ref. | Authorize `git push origin --delete wave281-test-only-closeout-repair` after a fresh tip and containment check. |
| 44 | Automatic PR Deploy Preview gate | The prior source push started a Deploy Preview despite the marker. The title is settled and a verified alternative is missing. | “Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title.” |
| 50 | PR #6 merge | A merge changes main and PR #6 is uncertified. | “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.” |
| 51 | PR #6 closure | Closing the draft changes shared state and leaves 1,494 differing paths outside main through PR #6. | “Close PR #6 unmerged.” |
| 52 | PR #4 merge | A merge changes main and protected acceptance remains blocked for PR #4. | “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.” |
| 53 | PR #4 closure | Closing the draft changes shared state and leaves 404 proposed paths outside main through PR #4. | “Close PR #4 unmerged.” |
| 55 | Exact-head Deploy Preview finding | A hosting setting or configuration change requires separate scope under the no-deploy gate. The exact alternative control and technical implementation owner are record gaps. | “Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title.” |
| D1 | Preview suppression for the two remaining approved pushes | The two already-approved applications risk another automatic preview. The five-part package stands in [the standalone decision](#preview-suppression-for-the-two-remaining-approved-pushes). | “Authorize a verified Netlify mechanism that suppresses Deploy Previews for the two already-approved PR #6 source pushes while preserving the PR title.” Hold option with proposed response wording: “Keep both approved PR #6 source updates on hold.” |

### Beyond-scope fix applications

R5-L2 and R5-L3 identified zero beyond-scope fixes requiring David’s application decision. R5-L4 had zero eligible repair or merge items. [R5-L2 audit](https://github.com/eaglevisiondigital/Lockliel/blob/e9b682c5a412c16f8d0f4075b27c84a21d578856/docs/wave281-advance/round5-pr6-audit.md) · [R5-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/ae219a9fd96910d1baaa6dcd9b7bb1b9a04e03fb/docs/coordination/round5-l3-wave281-verification.md) · [R5-L4 disposition](https://github.com/eaglevisiondigital/Lockliel/blob/fb615dfa3a59094b47d9bdb2ac3b9fcb7744af68/docs/wave281-advance/round5-l4-build-now.md)

Round 6 added zero beyond-scope fix applications. R6-L2 verified the landed audit repair and R6-L3 verified the two already-approved staged applications. R6-L4 independently verified zero eligible repairs. [R6-L2 audit](https://github.com/eaglevisiondigital/Lockliel/blob/2e1b0df0c91c1f93ab1205125bc71cfe598a08c0/docs/wave281-advance/round6-pr6-audit.md) · [R6-L3 verification](https://github.com/eaglevisiondigital/Lockliel/blob/67da1b67ec24ad2bd6da395ec8e20a60a64f5aa3/docs/coordination/round6-l3-wave281-verification.md) · [R6-L4 disposition](https://github.com/eaglevisiondigital/Lockliel/blob/78bed8807e56017d053c90652a0e8906833ad624/docs/wave281-advance/round6-l4-build-now.md)

### Exact PR merge and closure words

- PR #6 merge · “After the updated PR #6 head is certified and reviewed, merge PR #6 into main.”
- PR #6 close · “Close PR #6 unmerged.”
- PR #4 merge · “After isolated hosted acceptance passes and review is complete, merge PR #4 into main.”
- PR #4 close · “Close PR #4 unmerged.”
