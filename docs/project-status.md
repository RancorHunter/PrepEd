# PrepEd — Current Project Status

**Status date:** 2026-12-22  
**Integration branch:** `chore/fnp-content-plan-integration`  
**Integration PR:** [#5](https://github.com/RancorHunter/PrepEd/pull/5) — open, draft, unmerged  
**Production:** unchanged; no deployment performed.

## Supported certification products

PrepEd currently supports four real products. The inherited 36-card focused-test catalog was placeholder UI from the reverse-engineered shell, not 36 supported certification exams.

| Product | Authored question bank | Current learner availability |
|---|---:|---|
| AANPCB FNP-C | 1,086 shared FNP questions | 1,086 clinically reviewed questions |
| ANCC FNP-BC | 1,086 shared FNP questions | 1,086 clinically reviewed questions, with independent ANCC mapping |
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
| FNP | 1,255 | 758 | 313 | 82 | 90 |
| CMC | 1,161 | 358 | 287 | 0 | 0 |

Both current manifests report zero missing publication years and zero missing URLs. Publication age alone does not establish that a source is obsolete; remaining source groups require question-objective-specific currency checks.

Recent CMC corrections and checks are recorded in `docs/cmc-reference-currency-review-2026-12-22.md` and the CMC audit manifests. The latest full-bank objective-overlap screen found 0 exact-stem duplicates and 15 similarity candidates; all 15 were reviewed as distinct objectives after differentiating two near-duplicate pairs. They include updated guidance for methemoglobinemia, resistant hypertension, coronary CTA, TTP, heat illness, and anaphylaxis; CMC-0038's implantation consensus was also checked against the ESC CIED reference library. Question IDs and answer keys were preserved.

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
- Supabase project `PrepEd` is provisioned under THE BUCKY on the free tier at **$0/month**, project reference `ljawmtymhkdqgbkudzmi`, region `us-east-1`. The `public.user_progress` table, ownership-scoped RLS policies, grants, and update trigger are applied and verified. Anonymous access is revoked; authenticated users can only SELECT/INSERT/UPDATE their own row.
- `js/supabase-config.js` contains only the project URL and publishable key. No service-role/secret key is exposed.
- Passwordless email magic-link sign-in is implemented for the static client. The client uses the browser-only implicit session flow and default confirmation URL; no password is requested or stored.
- Cloud progress merging is conflict-aware: attempts and exam history merge, active sessions prefer the newest save, bookmarks use per-question change records, and per-key tombstones propagate deletions. A per-browser account marker prevents one learner's local progress from being uploaded to another learner's account; switching accounts restores only the new account's cloud snapshot.
- **Remaining activation:** set the Supabase Site URL to `https://preped.onrender.com`, allow `https://preped.onrender.com/fnp.html` as a redirect, and configure production SMTP. Until those dashboard settings are completed, production email delivery and real sign-in remain unverified. Local progress continues to work. No production deployment has been performed.

## QA and integration state

At integration revision `66a655667acf066a63d7e4ff7487068336fd3d18`, both push and pull-request question-bank validation workflows and the hosted integration-preview smoke workflow completed successfully:
- Question-bank, reference, clinical-review-inventory, blueprint, structural, unit, and browser checks passed.
- **133 Node tests passed; 0 failed, 0 cancelled, 0 skipped.**
- The full Chromium/Playwright learner-workflow regression suite passed, including subject-button interaction, separate subject-detail screens, explicit Start actions, section-specific session recovery, certification switching, and study workflows.
- The hosted integration preview at `https://preped-integration-preview.onrender.com/fnp.html` passed smoke checks for AANPCB FNP-C, ANCC FNP-BC, AACN CMC, and Barkley Prep: certification switching, bank counts, question loading, answer feedback, subject navigation, and responsive/mobile layout.
- The obsolete FNP Content Plan panel and its target/actual ratios are absent from the shared certification UI. The subject browser uses real buttons; each opens its own detail screen and requires the learner to press **Start subject questions** before questions begin.
- Production remains unchanged. PR #5 remains draft and unmerged.
## Outstanding integration prerequisites

1. **CMC source-to-source reconciliation:** GitHub returns HTTP 404 for `RancorHunter/CMC-Question-Transfer` through the connected installation. The internal 1,026-question CMC bank is validated, but comparison with that separate source repository requires repository read access or an authoritative source export.
2. **Passwordless email activation:** the Supabase project, client config, schema, RLS, magic-link UI, and cloud sync are provisioned/implemented. Only the Supabase dashboard Site URL/redirect allow-list and production SMTP settings remain before real email sign-in can be verified.
3. **FNP clinical review:** all 1,086 questions are now marked `clinically_reviewed`; 0 remain pending and 0 remain draft.
4. **Reference currency:** 70 FNP source groups / 72 instances and 0 CMC source groups / 0 instances remain in the individual currency-review queues.

The PR currently has no submitted GitHub reviews or review comments. Automated CI passing is not a substitute for an independent code review. No valid question IDs or certification mappings have been removed to force counts to match targets.


FNP WHP review completion: FNP-WHP-0139–0156 and the final tamoxifen/CYP2D6 item FNP-WHP-0138 are clinically reviewed. The historical identifier collision is resolved; all 1,086 FNP questions are now available in standard FNP-C and FNP-BC study modes.


## FNP review-count reconciliation — 2026-12-23

The WHP review batch FNP-WHP-0139–0156 is reflected consistently in the category bank, clinical-review inventory, and metadata: **1,086 clinically_reviewed / 0 pending clinical review / 0 draft**. The 18-item batch's correct-answer positions were redistributed across A–D to remove an all-A answer-position pattern without changing the correct clinical content. FNP-WHP-0138 was assigned its distinct ID after the historical collision was reconciled, then reviewed and included in standard study sessions. FNP reference-currency queue: **101 source groups / 120 instances**.


## WHP source-ID reconciliation — 2026-12-22

Overall question 1005 is WHP-0055 (CBT); question 1025 is WHP-0075 (low-risk febrile infant); and question 1045 is WHP-0095 (fezolinetant). The prior WHP-0075 tamoxifen/gabapentin item is retained as WHP-0138; the fezolinetant hepatic-monitoring item is retained as WHP-0919; pregnancy pyelonephritis is WHP-0137. The missing pediatric RSV-prevention item from FNP-RI-1019 was restored as WHP-0135; WHP-0136 remains the transferred FNP-PH-0031 aspirin-prevention item. WHP contains 135 questions; all 1,086 FNP questions are clinically reviewed.


## Deployed-site versus integration-preview status — 2026-12-22

The deployed Render service `PrepEd` still tracks `feat/barkley-prep-foundation` at commit `7c8a875f655673b8bb2ccc230155f1ed65be5032`. That deployed revision still contains the legacy content-plan panel and inherited 36-focused-test catalog, and its subject rows are not interactive buttons. The integration branch removes both legacy sections and replaces the subject rows with accessible buttons that open a separate subject-detail screen; the learner must press **Start subject questions** to begin. The integration preview at `https://preped-integration-preview.onrender.com/fnp.html` is live and its four-certification Playwright smoke test passed on `ec03aacf79d977a17324fe2b2088d6ebef1084df`. Production was not changed or deployed; PR #5 remains open and unmerged.


The 2025 WSES Jerusalem appendicitis guideline is now cited by both FNP-GI-0051 and FNP-GI-0866; the 2020 WSES guideline is retained as historical context and marked superseded. Ten additional FNP current-source groups were checked and cleared, and the final source-ID collision item FNP-WHP-0138 was clinically reviewed. FNP source queue: **101 groups / 120 instances**.


FNP source currency update (2026-12-22): eleven additional source groups / thirteen reference instances were checked. Current companions were added for KDIGO potassium management, NMS, status epilepticus, older-adult hyponatremia, ACE-inhibitor angioedema, and actinic keratosis. FNP audit now contains **1,253 reference instances / 757 normalized URL groups / 313 pre-2022 instances** with **90 pending source groups / 107 pending instances**.


CMC source currency completion (2026-12-22): all 19 remaining CMC source groups / 19 instances were checked and cleared. Nine current companion references were added across hyperleukocytosis, acute colonic pseudo-obstruction, post-obstructive diuresis, fat embolism, ANCA-associated vasculitis, cancer-associated thrombocytopenia, ARDS neuromuscular blockade, Takotsubo syndrome, and acute eosinophilic pneumonia. The 2017 SCCM NMBA guideline and 2020 ACC ACS-PCI pathway were marked superseded. CMC audit now contains **1,161 reference instances / 358 normalized URL groups / 287 pre-2022 instances** with **0 pending source groups / 0 pending instances**.


FNP currency review on 2026-12-22: eight source groups / seventeen reference instances were checked. The AUA 2023 testicular-cancer amendment was added to both mapped questions. FNP inventory: 1,255 references / 758 normalized URLs / 313 pre-2022 instances; pending queue: 82 groups / 90 instances.


FNP currency review continued on 2026-12-22: six source groups / twelve reference instances were checked, leaving **76 groups / 78 instances** pending individual review.


FNP-WHP-0028 now cites current ACOG-endorsed SMFM Consult Series #74; superseded PB226 is retained as historical context. The AASLD 2021 ascites/SBP/HRS guidance was checked and retained. FNP reference queue: **74 groups / 76 instances**.


FNP currency review continued: the 2018 ACC/AHA/HRS bradycardia guideline and 2021 AHA CRAO statement were confirmed current for their mapped objectives. FNP queue: **72 groups / 74 instances**.


FNP currency review continued: the AAOS 2021 non-arthroplasty knee OA guideline and APA 2019 depression guideline were checked; APA's update remains in progress. FNP queue: **70 groups / 72 instances**.
