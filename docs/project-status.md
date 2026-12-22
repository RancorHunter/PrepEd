# PrepEd — Current Project Status

**Status date:** 2026-12-22  
**Integration branch:** `chore/fnp-content-plan-integration`  
**Integration PR:** [#5](https://github.com/RancorHunter/PrepEd/pull/5) — open, draft, unmerged  
**Production:** unchanged; no deployment performed.

## Supported certification products

PrepEd currently supports four real products. The inherited 36-card focused-test catalog was placeholder UI from the reverse-engineered shell, not 36 supported certification exams.

| Product | Authored question bank | Current learner availability |
|---|---:|---|
| AANPCB FNP-C | 1,084 shared FNP questions | 1,065 clinically reviewed questions |
| ANCC FNP-BC | 1,084 shared FNP questions | 1,065 clinically reviewed questions, with independent ANCC mapping |
| AACN CMC | 1,026 | 1,026 evidence-based-verified records |
| Barkley Prep | 550 | Separate question bank; records retain draft status |

AANPCB and ANCC share the FNP source bank but use independent blueprint/domain mappings, eligibility rules, exam configurations, and progress namespaces. CMC and Barkley use their own banks and mappings.

## Subject navigation and section sessions

The old certification content-plan panel, including its target/actual count rows, has been removed from all four certification views. Each certification now has a subject browser without question-count ratios.

Selecting a subject opens a separate subject detail screen. The learner can review the subject name and available-question count, then explicitly choose **Start subject questions**. A back action returns to the subject list. During a section session, the learner can return to the subject screen without discarding the saved session. Each subject maintains its own session and exact question position across subject switching and browser reloads.

- AANPCB FNP-C and ANCC FNP-BC: the shared FNP bank's 13 mapped subjects, using independent certification eligibility.
- AACN CMC: its four blueprint domains.
- Barkley Prep: its 15 subject sections.

The subject browser is separate from the Build Your Own quiz subject selector, which remains available in the study-mode tools.
## CMC inventory

CMC contains 1,026 unique sequential IDs (CMC-0001 through CMC-1026) across 21 batches.

| AACN CMC domain | Questions | Blueprint weight |
|---|---:|---:|
| I. Cardiovascular Conditions | 207 | 21% |
| II. Non-Cardiovascular Conditions | 209 | 21% |
| III. Therapeutic Interventions | 459 | 44% |
| IV. Monitoring and Diagnostics | 151 | 14% |
| **Total** | **1,026** | **100%** |

All 1,026 records are marked `evidence_based_verified` in the current inventory. This is distinct from release approval.

## Reference inventory and currency queue

The authoritative totals below come from the current audit manifests, not older narrative notes. CMC pending source groups are deduplicated across the two question-range shards.

| Bank | Reference instances | Normalized URL groups | Pre-2022 instances | Pending source groups | Pending reference instances |
|---|---:|---:|---:|---:|---:|
| FNP | 1,240 | 750 | 311 | 145 | 172 |
| CMC | 1,128 | 350 | 285 | 57 | 84 |

Both current manifests report zero missing publication years and zero missing URLs. Publication age alone does not establish that a source is obsolete; remaining source groups require question-objective-specific currency checks.

Recent CMC corrections and checks are recorded in `docs/cmc-reference-currency-review-2026-12-22.md` and the CMC audit manifests. They include updated guidance for methemoglobinemia, resistant hypertension, coronary CTA, TTP, heat illness, and anaphylaxis; CMC-0038's implantation consensus was also checked against the ESC CIED reference library. Question IDs and answer keys were preserved.

The FNP audit records the replacement of superseded citations, including FNP-WHP-0054's ACOG-endorsed SMFM Consult Series #74 source. Detailed source history is in `docs/fnp-reference-audit-2026-12-21.md` and `data/fnp/reference-audit-current.json`.

## Application architecture and study modes

The application is a static HTML/CSS/JavaScript application. The selected certification supplies its own content, blueprint mappings, eligibility, exam settings, and progress namespace. The learner interface uses a separate subject-detail screen before a subject-specific question session begins.

The nine shared study modes are:
1. Question of the Day
2. Quick 10
3. Timed Quiz
4. Missed Questions
5. Weakest Subject
6. Build Your Own
7. Level Up
8. Mock Exam
9. Concept Quiz

The integration branch includes certification-specific section navigation and saved progress, question loading, answer selection and rationales, scoring, missed-question handling, bookmarks, mock exams, timers, and certification switching.

## Persistence and account decision

- Anonymous progress continues to use local browser storage until a learner signs in.
- Passwordless email authentication and cloud-progress sync are implemented in the client integration using Supabase Auth magic links and the hosted static-client implicit flow; no password is requested or stored. Background sync merges remote and local progress before saving and also reacts to cross-tab storage changes.
- The repository now includes a per-user `user_progress` table schema with row-level security, progress merge/sync logic, and a public-only Supabase configuration placeholder. No service-role or secret key is exposed in browser code.
- **Account activation is pending:** the connected Supabase account currently has no projects. The project must be provisioned, the schema applied, email redirect URLs/SMTP configured, and its URL/publishable key added before sign-in can be used. Until then, the UI clearly reports that email sign-in is not connected and local progress remains functional.

## QA and integration state

At latest integration head `eaec2612179c1475596ffaefbb7a5672d1217b25`, both push and pull-request validation workflows and the hosted integration-preview smoke workflow completed successfully:
- Question-bank, reference, clinical-review-inventory, blueprint, structural, and unit checks passed.
- **117 Node tests passed; 0 failed, 0 cancelled, 0 skipped.**
- The full Chromium/Playwright learner-workflow regression suite passed in both push and pull-request workflows, including subject-detail navigation, explicit Start actions, section-specific session recovery, certification switching, and study workflows. The randomized missed-question regression was made deterministic so repeat runs cannot accidentally clear the seeded missed item. Passwordless account progress merging is covered for attempt history, bookmarks, exam history, active subject sessions, and cloud-only state.
- Hosted preview smoke tests passed for all four certifications, question loading, answer feedback, and responsive layout.

PR #5 remains draft and unmerged; production remains unchanged.
## Outstanding integration prerequisites

1. **CMC source-to-source reconciliation:** GitHub returns HTTP 404 for `RancorHunter/CMC-Question-Transfer` through the connected installation. The internal 1,026-question CMC bank is validated, but comparison with that separate source repository requires repository read access or an authoritative source export.
2. **Passwordless email accounts and cross-device sync:** the Supabase client, magic-link UI, sync logic, and RLS schema are in the integration branch. An authorized Supabase project, email delivery/redirect configuration, and public project settings are still required to activate the account flow.
3. **FNP clinical review:** 18 questions remain pending clinical review and 1 remains a draft. Automated checks do not change those statuses.
4. **Reference currency:** 145 FNP source groups / 172 instances and 57 CMC source groups / 84 instances remain in the individual currency-review queues.

The PR currently has no submitted GitHub reviews or review comments. Automated CI passing is not a substitute for an independent code review. No valid question IDs or certification mappings have been removed to force counts to match targets.
