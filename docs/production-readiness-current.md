# PrepEd — Current Production and Acceptance Baseline

**Updated:** 2026-12-25  
**Repository:** [RancorHunter/PrepEd](https://github.com/RancorHunter/PrepEd)  
**Production branch:** `Unified-PrepEd-release`  
**Production commit:** `849b27aba8a8b02d851b24ba316ae6ccc70518c0`  
**Production URL:** https://preped.onrender.com/fnp.html  
**Render service:** `srv-dcils7vavr4c73ceo200`  
**Render deployment:** `dep-dcn9ct3bc2fs73f0j68g` — live

This document supersedes older production snapshots where their branch, commit, inventory, authentication, or deployment details differ.

## Production and repository governance

- Render is configured to deploy from `Unified-PrepEd-release` with the `checksPass` gate.
- GitHub reports `Unified-PrepEd-release` as protected.
- Active repository ruleset: **Protect Unified-PrepEd-release** (ruleset ID `30508840`).
- The ruleset targets only `refs/heads/Unified-PrepEd-release`.
- Required status check: `validate`, expected source GitHub Actions.
- Strict required-status-check policy is enabled: pull requests must be tested against the latest target-branch code.
- Pull requests and conversation resolution are required; required approval count is zero.
- Branch deletion and force pushes are blocked.
- The GitHub default branch remains `main`. The ruleset does not change it.
- Do not modify `main`, `feat/fnp-question-bank-foundation`, or the separate `RancorHunter/xtool` repository.

## Active study products and inventories

| Product | Current bank | Configuration |
|---|---:|---|
| AANPCB FNP-C | 1,093 | Shared FNP master; AANPCB-specific mapping, blueprint, and progress namespace |
| ANCC FNP-BC | 1,093 | Same FNP master; separate ANCC mapping, blueprint, and progress namespace |
| AACN CMC | 1,030 | Separate CMC bank, AACN blueprint, and progress namespace |
| Barkley Prep | 553 | Separate Barkley bank, subject organization, and progress namespace |

The canonical FNP master is `data/fnp/questions.json`; its 13 category shards are generated from that master. A direct structural pass on the current master found 1,093 records, 1,093 unique IDs, no duplicate IDs, no exact duplicate stems, four options per question, no missing rationale/distractor explanation sets, no missing clinical pearls or references, and no missing AANPCB/ANCC mappings.

The CMC primary batch files reconcile to 1,030 records. The Barkley batch files reconcile to 553 records. Their validation and overlap/audit scripts are part of the release workflow. Do not infer independent clinical sign-off from editorial review-status fields.

## Study modes and roadmap

The current application has nine shared study modes:

1. Question of the Day
2. Quick 10
3. Timed Quiz
4. Missed Questions
5. Weakest Subject
6. Build Your Own
7. Level Up
8. Mock Exam
9. Concept Quiz

Subject-level completion counters are implemented in the current production code. They display completed distinct question IDs over the eligible question total, including incorrect attempts as completed questions. Progress is certification-scoped. Browser regression checks validate the FNP subject counters and denominator totals.

The historical product target is a catalog of **36 distinct nursing certification/exam products**, not 36 study modes. The current application has four product views: AANPCB FNP-C, ANCC FNP-BC, AACN CMC, and Barkley Prep. Of the historical 36 candidate exams, FNP-C and FNP-BC are active; 34 candidates remain unimplemented. CMC is an additional active exam product outside that historical list, and Barkley is a separate preparation bank. The inherited 36-card catalog was removed because it did not contain validated banks and blueprints; its displayed question counts were placeholders, not actual inventories. Add future exams only when each has an official blueprint, original question bank, eligibility mapping, exam settings, separate progress namespace, and regression tests. The nine study modes are shared across current products. See [the 36-exam product roadmap](36-exam-product-roadmap.md) for the candidate list and acceptance criteria.

## Authentication, database, and storage

- Supabase project: `ljawmtymhkdqgbkudzmi`, status `ACTIVE_HEALTHY`.
- The active account flow is username/password authentication, not email magic-link authentication.
- The `username-register` Edge Function is active (version 2). It creates confirmed Auth users with an internal `users.preped.invalid` alias; learners do not provide an email address.
- Registration includes origin allow-listing, input validation, and a database-backed limit of five attempts per IP-hash window of 15 minutes.
- The browser client uses the publishable key. The service-role credential is used only by the Edge Function.
- Cloud progress is stored in `public.user_progress`; RLS SELECT, INSERT, and UPDATE policies scope access to `auth.uid() = user_id`. UPDATE also has a matching `WITH CHECK`.
- Local browser progress remains available.
- Because the username-only account flow does not collect an email address, self-service email recovery is not available; password reset is administrator-assisted.
- The Supabase security advisor currently reports leaked-password protection disabled. Supabase documentation states this feature is available on Pro and above; no paid upgrade or plan change is authorized. This is a documented plan limitation, not a reason to change the current free-tier configuration.
- The two RLS-enabled tables in the non-exposed `private` schema are internal registration-rate-limit storage and intentionally have no client policies.

## Verified CI and production deployment

Latest release validation:
- Workflow run: [#3696 / 51812470696](https://github.com/RancorHunter/PrepEd/actions/runs/51812470696)
- Workflow commit: `ac9fd8f7370107129a7e6074e88d4e762b121fa2`
- 176 unit tests passed; 0 failed; 0 skipped.
- Browser regression, cross-certification checks, production-hosted acceptance, accessibility, mobile layout, storage-failure/recovery, and live Supabase authentication smoke steps passed.
- The final deployed commit `849b27a` changes only the workflow file to run the live Supabase authentication smoke on release pushes. It does not change application source or question-bank content.
- Render confirms deployment `dep-dcn9ct3bc2fs73f0j68g` of `849b27a` is live.
- The production-hosted browser acceptance executed against the immediately preceding application commit `ac9fd8f`; because `849b27a` is workflow-only, the application assets exercised by that test are unchanged in the current deployment.

Do not describe a commit as deployed until Render confirms it is live, and do not describe a deployment as browser-verified unless a browser test actually exercised the hosted application.

## External CMC exam-status advisory

AACN's December 10, 2026 certification-administration FAQ states that CMC exam administration remains suspended following an exam-content exposure investigation. AACN's stated anticipated resumption was toward the end of Q2 2027, subject to change. PrepEd's CMC study content remains a study resource; do not imply that AACN is currently scheduling CMC exams. Check the [AACN certification exam administration FAQ](https://www.aacn.org/newsroom/certification-exam-administration-faq-2026) for current status.

## Remaining acceptance work

- All three current item-level audit registers now reconcile to the active banks: FNP 1,093 records (1,080 approved and 13 corrected; 0 further-review items), CMC 1,030 approved (0 further-review items), and Barkley 553 records (550 corrected/verified and 3 verified without changes; 0 further-review items). Keep these registers synchronized whenever questions change; do not restart completed whole-bank audits.
- Current reference audits also report zero pending currency-review items: FNP 1,285 reference instances / 783 normalized URLs / 316 pre-2022 instances; CMC 1,169 reference instances / 364 normalized URLs / 284 pre-2022 instances.
- Finish defining the 36-option roadmap so every planned option has a precise product/mode meaning, unique purpose, configuration, and acceptance test. The current supported catalog remains four products and nine study modes.
- Continue the comprehensive auth, progress, storage, security, and cross-certification regression checks as code changes are made.
- Reconcile any remaining stale documentation and generated audit inventories with the current release.
- Do not begin local PC backups or cleanup until GitHub/release integrity is confirmed and the user explicitly authorizes that phase.

## Local validation commands

- `npm run check`
- `npm run test:browser`
- `npm run test:preview-smoke`
- `npm run test:accessibility`
- `npm run test:auth-live` (uses the live registration smoke-test harness; do not create or alter real learner records)
- `npm run audit:cmc-overlap`
- `npm run audit:clinical-review`

