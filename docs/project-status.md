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

## FNP Content Plan and section navigation

All 13 FNP category files were counted against their actual question records and taxonomy assignments. The Content Plan displays one authored total per category, not a target/actual ratio.

| FNP category | Authored questions |
|---|---:|
| Cardiovascular | 128 |
| Respiratory and Infectious Disease | 84 |
| Endocrine, Metabolic, and Hematology | 96 |
| Gastrointestinal and Hepatobiliary | 102 |
| Women's Health, Pregnancy, and Pediatrics | 133 |
| Neurology and Psychiatry | 84 |
| Musculoskeletal and Rheumatology | 75 |
| Renal and Genitourinary | 84 |
| Dermatology and HEENT | 74 |
| Geriatrics, Prevention, Professional Practice, and Mixed Cases | 41 |
| Advanced Pharmacology and Medication Safety | 58 |
| Integrated Multisystem Cases | 59 |
| Population Health, Screening, and Prevention | 66 |
| **Total** | **1,084** |

Review/availability status is separate from authored totals: **1,065 clinically reviewed**, **18 pending clinical review**, **1 draft**, and **0 release-approved**. The 19 pending/draft questions are excluded from standard FNP sessions, while the Content Plan continues to show actual authored totals.

Each FNP section has an independent saved session and question position. Switching sections preserves other section positions; reload restores the last active section. CMC domains and Barkley subjects also have clickable section navigation. Progress is stored in browser local storage, scoped by certification and section.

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

The application is a static HTML/CSS/JavaScript application. The selected certification supplies its own content, blueprint mappings, eligibility, exam settings, and progress namespace.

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

- Current persistence is local browser storage. It supports anonymous, single-browser/single-device continuity, including separate certification and section sessions.
- It does not synchronize across browsers or devices and can be lost if browser storage is cleared.
- No Supabase project is available through the connected account. The repository has no Supabase project configuration, migrations, Auth client, or server-side user/session layer.
- Secure cross-device accounts require an authorized backend project and configuration. No cosmetic login form or incomplete authentication flow has been added; no service-role key or other secret belongs in browser code.

## QA and integration state

At source-content commit `734a9da4a7297c00f75f95b4de63104b66e69822`, the push and pull-request validation workflows completed successfully:
- Question-bank, reference, clinical-review-inventory, blueprint, and structural checks passed.
- **116 Node tests passed; 0 failed.**
- The full Chromium/Playwright learner-workflow regression suite passed.
- The hosted integration-preview smoke workflow passed its certification-selector, bank-count, question-loading, and mobile-layout checks.

The PR description and this status file are being reconciled to the manifest values and current head. Any documentation-only follow-up commit is subject to the same CI checks. PR #5 remains draft and unmerged; production remains unchanged.

## Outstanding integration prerequisites

1. **CMC source-to-source reconciliation:** GitHub returns HTTP 404 for `RancorHunter/CMC-Question-Transfer` through the connected installation. The internal 1,026-question CMC bank is validated, but comparison with that separate source repository requires repository read access or an authoritative source export.
2. **Cross-device accounts:** an authorized Supabase project (or other approved backend) and configuration are required before secure login and shared progress can be implemented.
3. **FNP clinical review:** 18 questions remain pending clinical review and 1 remains a draft. Automated checks do not change those statuses.
4. **Reference currency:** 145 FNP source groups / 172 instances and 57 CMC source groups / 84 instances remain in the individual currency-review queues.

The PR currently has no submitted GitHub reviews or review comments. Automated CI passing is not a substitute for an independent code review. No valid question IDs or certification mappings have been removed to force counts to match targets.
