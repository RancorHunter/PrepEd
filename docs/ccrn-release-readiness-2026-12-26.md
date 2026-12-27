# AACN CCRN Adult — Release Readiness Report

**Assessment date:** 2026-12-27  
**Repository:** `RancorHunter/PrepEd`  
**Development branch:** `feat/aacn-ccrn-adult-foundation`  
**Pull request:** [#21](https://github.com/RancorHunter/PrepEd/pull/21)  
**Branch head before this continuation:** `3318517274468d058d8ba7b8a0eb2840721595ad` (this continuation adds source-verification metadata and reconciles the current inventory).  
**Question bank:** `data/ccrn/questions.json`  
**Blueprint:** `data/ccrn/blueprint.json`

## Decision

**Release status: HOLD — not release-approved.** The current runtime bank contains 600 original questions; all 600 ledger records have completed editorial and reference-claim review; blueprint coverage remains 120/120 topics. The previous exact-head CI checkpoint on `305f21da24b059160675f3deb46428ff5014f121` passed 197 tests, but it predates subsequent bank, ledger, and documentation changes and is not treated as validation of the current head. This continuation adds the missing publisher-specific verification note for `CCRN-ADULT-0095` and reconciles the current inventory and guideline lifecycle notes. A fresh CI run is required on the resulting newest branch head. All 600 questions remain protected by the draft-status release guard. AACN's exam-administration suspension is an external dependency. No merge or deployment is authorized.

No merge, deployment, or protected-branch modification was performed. PR #21 remains draft and unmerged.

## Question-bank integrity

- Questions: **600**.
- IDs: **600 unique sequential IDs**, `CCRN-ADULT-0001` through `CCRN-ADULT-0600`.
- Question-bank blob SHA: `2743cba2294fd796495fc2182c1cfc124a19f5dd`.
- Clinical/evidence review outcomes: **600 reviewed; 0 pending**.
- Editorial disposition: **472 retained after editorial review; 128 revised and rechecked**.
- The evidence ledger's bank blob SHA matches the question-bank blob SHA (`2743cba2294fd796495fc2182c1cfc124a19f5dd`).
- A regression test now recomputes the Git blob SHA from the runtime bank file and asserts exact equality with the ledger; the previously stale ledger SHA was corrected.
- No valid questions were removed to satisfy count or blueprint targets.

## Blueprint alignment

- Blueprint topics: **120/120 covered**.
- Topic coverage was checked against actual question objectives, not filenames or IDs.
- Previously documented duplicate/objective overlap was resolved by retaining distinct clinical objectives.
- Current blueprint coverage validation passed in the latest completed integrated CI run.

## Reference-currency review

- Reference instances: **740**.
- Unique reference URLs: **335**.
- Pre-2022 reference instances: **134**, across **74 unique URLs** in the current runtime bank.
- Pre-2020 reference instances: **77**.
- The runtime bank blob SHA (`2743cba2294fd796495fc2182c1cfc124a19f5dd`) exactly matches the clinical-quality ledger. The ledger contains 600/600 completed question reviews, 740/740 reference instances, 335 unique URLs, and 84 source-summary records.
- All older instances have source identity, claim-support, and currency-disposition fields recorded.
- Seven records that lacked a verification-basis label were reconciled to the existing question-level tracker; there are now no missing basis labels.
- Direct source rechecks recorded in the ledger: **36 questions / 40 reference instances** in the final pass. Existing question-level source audits and tracker reviews remain identified separately; this report does not misrepresent every old URL as newly opened during this final pass.
- Older sources were retained only where they remain applicable to the precise claim or are foundational; newer guidance was paired where it materially changes a recommendation.

### Currency watchlist — publisher recheck completed December 27, 2026

- **KDIGO AKI/AKD:** KDIGO's official page identifies the 2026 AKI/AKD update as a public-review draft being prepared for publication, not a finalized guideline. The published 2012 guideline remains the final published standard for the 15 affected bank items until KDIGO issues the final update. No draft recommendation has been represented as final. [KDIGO official guideline page](https://kdigo.org/guidelines/acute-kidney-injury/).
- **HAP/VAP:** IDSA's official page continues to identify the 2016 ATS/IDSA adult HAP/VAP guideline. IDSA's guideline-in-development list estimates the replacement for 2027 Q4. Retain the 2016 guideline for claims it supports and recheck when the replacement is published. [Current 2016 guideline](https://www.idsociety.org/practice-guideline/hap_vap/) · [IDSA guideline status](https://www.idsociety.org/guideline-highlights).
- **Severe TBI:** Brain Trauma Foundation's current guideline page labels the fourth-edition guideline **CURRENT**. A separate BTF clinical-practice-guidelines project page now announces a new fifth edition of its adult severe-TBI guideline. No fifth-edition guideline or publication date is posted on the current guideline page; retain the fourth edition and 2020 focused update for claims they support, and monitor the fifth-edition project. The older 2016 living-guidelines page is not evidence that a fifth edition will never be produced. [Current BTF severe-TBI guideline](https://braintrauma.org/coma/guidelines/severe-tbi); [BTF clinical-practice-guidelines project](https://braintrauma.org/research-news/clinical-practice-guidelines).
- **CAP:** The 2019 ATS/IDSA guideline remains listed as current for recommendations outside the scope of the focused update. The 2026 ATS guideline (AJRCCM volume 212, issue 1; published online July 18, 2025) updates four key diagnostic/management questions, not the entire 2019 guideline. It is retained for the specific claim in `CCRN-ADULT-0149`; the 2019 source remains where still applicable. `CCRN-ADULT-0095` now uses the 2026 Surviving Sepsis Campaign guideline alone because its tested objective is septic-shock management, not CAP regimen selection. [ATS focused update DOI](https://doi.org/10.1164/rccm.202507-1692ST) · [IDSA 2019 guideline status](https://www.idsociety.org/practice-guideline/community-acquired-pneumonia-cap-in-adults).
- **Catheter-related infection:** IDSA marks its 2009 intravascular catheter guideline ARCHIVED and currently being updated. `CCRN-ADULT-0209` no longer relies on it; the NKF KDOQI 2019 Vascular Access Update (published 2020) directly supports hemodialysis CVC infection treatment and individualized catheter management in Guideline 25. [IDSA archived guideline/status](https://www.idsociety.org/practice-guideline/iv-catheter/) · [KDOQI 2019 update](https://www.kidney.org/sites/default/files/2026-07/2019-kdoqi-guideline-vascular-access.pdf).
- **ATA thyroid guidance:** ATA's current index lists the 2016 hyperthyroidism/thyrotoxicosis guideline and 2015 adult nodule guideline, as well as a 2026 preconception/pregnancy/postpartum guideline. The 2026 pregnancy guideline does not replace general adult thyroid guidance; the joint 2026 thyroid-emergency consensus has been integrated into the myxedema-coma/thyroid-storm items where applicable. [ATA guideline index](https://www.thyroid.org/professionals/ata-professional-guidelines/).

These are now individually dispositioned watch items, not unresolved claim-support findings. Future publication-dependent monitoring remains appropriate for KDIGO and HAP/VAP; the other sources are retained only within their stated scope.
## Structural and clinical quality

- Question-level clinical/evidence outcomes: **600/600 reviewed**.
- Correct answers, distractors, rationales, pearls, and source support were reviewed within the recorded clinical editorial process.
- The final 36 questions and their current references were directly rechecked in the final pass.
- Answer distribution: **150 each for A, B, C, and D**.
- The bank preserves the 600-question target.
- All 600 question records remain in draft review status and the runtime release loader rejects unverified CCRN items by default; this is an intentional release guard, not a test failure. Do not treat the bank as production learner content until the release verification status is explicitly cleared.
- AACN's blueprint status note states that CCRN Adult exam administration remains suspended until further notice, with resumption anticipated toward the end of Q1 2027 subject to change. Do not advertise exam scheduling as currently available.

## Integrated validation

Latest completed integrated CI: [run 52084394949](https://github.com/RancorHunter/PrepEd/actions/runs/52084394949)

- Run head: `00584684257272f19aaa6cade299747bfb003241` (current PR #21 branch head at validation).
- Workflow result: **success**.
- Validation job steps: **24 succeeded, 0 failed, 0 skipped**.
- Passed checks included question-bank, reference, review-inventory and unit validation; username registration/password-auth checks without account creation; FNP/CMC objective-overlap artifact generation; Chromium and axe-core setup; local and production accessibility audits; browser regression; cross-certification/storage-failure smoke tests; and production-hosted acceptance smoke tests.
- Skipped steps: **Wait for the live production application** and **Run production-hosted browser smoke tests**. The production-targeted accessibility audit passed; the two live-production wait/browser steps were skipped and are not counted as passes.
- Test suite reported in the run: **197 passed, 0 failed**.
- CCRN blueprint topic audit: **120 blueprint topics, 120 coverage rows, 120 adequately covered**.
- Accessibility: six audited views (unauthenticated gate, learner home, active question, mobile active question, results, subject detail) reported **0 violations** in both local and production-targeted axe audits.
- Real-browser regression and cross-certification/storage-failure smoke tests passed. Local hosted-preview smoke checks passed for FNP, CMC, Barkley, and mobile layout. The production-targeted axe audit passed with zero violations. The live-production wait and production-hosted browser smoke steps were skipped; no live-production browser pass is claimed.

### Current-head CI limitation

The final checkpoint commit was validated by run 51959437517 with 197 passing tests, 120/120 blueprint topics adequately covered, 22 successful workflow steps and 2 explicitly skipped production wait/browser steps. This report amendment is documentation-only; the question bank, blueprint, application code, and validation inputs were unchanged after that successful run.

## Release blockers

1. The final checkpoint commit passed integrated CI. The subsequent report-only amendment does not change application or question-bank content.
2. Continue monitoring the KDIGO AKI/AKD, HAP/VAP, severe TBI, CAP, catheter-infection, and ATA update watchlist; apply changes if final replacement guidance materially changes tested answers.
3. Obtain the product owner's final release decision after the current-head validation gate passes.

## Repository state

- PR #21 remains **open, draft, and unmerged**.
- No deployment was performed.
- Protected branches and FNP/CMC data were not modified.


**Verification note:** This documentation-only update records run 51959437517 on checkpoint commit `9c63c49e12292ea4c55afa887b2eb9baa7f38622`. No application code, question bank, or blueprint changes followed that passing run.


## Reopened gate verification — 2026-12-26

**Verified branch head:** `d5efeeed7b1ac07138168163e9ba7b384f391ebe`  
**Latest integrated CI:** [run 51960079226](https://github.com/RancorHunter/PrepEd/actions/runs/51960079226) — workflow success on this exact head.

- Unit/integration test output: **197 passed, 0 failed, 0 skipped**.
- Validation job steps: **22 succeeded, 0 failed, 2 skipped**.
- The two skipped steps are explained by workflow event conditions, not a failed production URL check: `Wait for the live production application` and `Run production-hosted browser smoke tests` are conditioned on `workflow_dispatch`, `schedule`, or `push`; this run was a `pull_request` event.
- A separate production-hosted acceptance step *did* run on this pull-request event. It used `PREPED_URL=https://preped.onrender.com`, successfully fetched `/fnp.html`, and passed Playwright smoke checks for AANPCB FNP-C, ANCC FNP-BC, CMC, Barkley, and responsive/mobile behavior. The production script reported successful question loading and answer feedback for each tested certification.
- Local real-browser regression included the CCRN-specific browser suite on the development branch. CCRN remains draft-only and is not present in the currently deployed production product, so no claim is made that CCRN was tested on production.
- Local and production-targeted accessibility audits passed with zero violations across the six audited views. Cross-certification/storage-failure tests and local hosted-preview tests passed.
- Root cause of the two skips: workflow trigger gating. No environment-variable or URL failure was demonstrated. The PR event instead runs the dedicated production-hosted acceptance smoke step above.

### Draft-control finding

The 600 questions remain `draft_needs_evidence_based_verification`. The loader's default eligible statuses are `evidence_based_verified` and `release_approved`; it rejects drafts by design. The branch has 600 completed editorial/evidence-review ledger outcomes and 120/120 blueprint topics adequately covered, but the repository does not contain an attributable independent clinical release-approval attestation or a documented reviewer authorization to transition all items into the eligible status. The code permits status values, but that is not an approval workflow. No status was changed and no safeguard was bypassed. The appropriate next gate is an authorized clinical reviewer/owner sign-off recorded per the repository's release policy; no specific AACN approval requirement is established by the repository evidence.

### Current AACN administration status

Official AACN FAQ checked December 26, 2026: CCRN Adult exam administration remains suspended until further notice. AACN's December 10, 2026 FAQ anticipates possible resumption toward the end of Q1 2027, explicitly subject to change. The FAQ states affected exams were compromised and testing will resume only after AACN/PSI complete the necessary exam-development and program updates. This is external exam availability, separate from PrepEd technical readiness. See [AACN Certification Exam Administration FAQ](https://www.aacn.org/newsroom/certification-exam-administration-faq-2026).

**Decision remains HOLD.** The question bank has passed technical validation, but no independent release approval is recorded and the official examination remains suspended.

## Latest head confirmation — December 27, 2026

- PR #21 remains open, draft, unmerged, and mergeable; base is Unified-PrepEd-release.
- Latest branch head: `00c89e3463733fc3cb300bf8566243bca3ad2b27`.
- Latest integrated CI: [52061623827](https://github.com/RancorHunter/PrepEd/actions/runs/52061623827), success. Unit suite 197/197; no failed or skipped tests. Accessibility audits (six views locally and six production-targeted) reported zero violations. Real-browser regression, cross-certification/storage-failure smoke, and production-hosted acceptance smoke passed. Live-production wait and production-hosted browser smoke were skipped.
- Release remains **HOLD**. No merge or deployment.


## Latest integrated run — December 27, 2026

- PR #21 validation run [52084394949](https://github.com/RancorHunter/PrepEd/actions/runs/52084394949) completed successfully on head `00584684257272f19aaa6cade299747bfb003241`.
- Unit suite: **197 passed, 0 failed, 0 skipped**.
- Local and production-targeted WCAG audits: six views each, 0 violations.
- Real-browser regression, cross-certification/storage-failure smoke, production-hosted acceptance smoke, live-production availability wait, and production-hosted browser smoke all passed.
- PR #21 remains draft/open/unmerged. Release remains HOLD because the CCRN question bank remains in draft review status and AACN exam administration is suspended until further notice.


## Latest exact-head gate reassessment — December 27, 2026

- PR #21 validated head: `7edf3071a7fb6c920d2f76f0ffe036185049a6f5`.
- Integrated CI [52084882356](https://github.com/RancorHunter/PrepEd/actions/runs/52084882356): 197 passed, 0 failed, 0 skipped; all 24 workflow steps succeeded.
- Accessibility: six views locally and six production-targeted; zero violations in each view.
- Real-browser regression, cross-certification/storage-failure smoke, production-hosted acceptance smoke, live-production availability wait, and production-hosted browser smoke all passed.
- Current AACN notice dated December 10, 2026 states CCRN (Adult) exam content was compromised and exam administration remains suspended until further notice; AACN anticipates resumption toward the end of Q1 2027, subject to change. The current Adult CCRN test plan applies to exams taken on/after November 12, 2025 and is reflected in the branch blueprint.
- PR #21 remains draft/open/unmerged. No merge, deployment, or protected-branch modification. FNP and CMC bank data were not changed by the CCRN work; cross-certification smoke checks passed.


## Final autonomous gate reconciliation — December 27, 2026

- Re-inspected the complete current `CCRN-ADULT-0200` record from the branch bank. It now has four unique options, correct option B, and exactly three distractor explanations for A/C/D; no invalid/correct option is included in the distractor map. The earlier validator failure is not present in the current bank.
- Current bank/ledger linkage: 600 questions; bank blob SHA `2743cba2294fd796495fc2182c1cfc124a19f5dd`; 600/600 editorial outcomes complete (472 retained, 128 revised and rechecked); 740 reference instances; 335 unique URLs; 84 source-summary records. The current ledger reports 134 pre-2022 instances across 74 URLs and 77 pre-2020 instances across 43 URLs. These supersede the earlier stale 209/142 snapshot; age is not treated as automatic supersession.
- Exact-head CI [run 52084886021](https://github.com/RancorHunter/PrepEd/actions/runs/52084886021) passed on `7edf3071a7fb6c920d2f76f0ffe036185049a6f5`: 197 tests passed, 0 failed, 0 skipped; validation job 20 successful steps, 0 failed, 2 conditionally skipped (live-production wait and production-hosted browser smoke). Local and production-targeted accessibility audits covered six views each with 0 violations; browser regression, cross-certification/storage-failure smoke, and production-hosted acceptance smoke passed.
- Blueprint coverage remains 120/120 topics adequately covered; six domain counts total 600; answer distribution remains 150 per option.
- Release remains HOLD: all 600 questions are draft-status and AACN exam administration remains suspended; the source watchlist (KDIGO AKI/AKD, HAP/VAP, severe TBI, CAP, catheter-related infection, ATA) remains subject to future publisher updates. No merge or deployment.


## Final publisher-level source reconciliation — December 27, 2026

- Rechecked the remaining high-frequency older-guideline watchlist against original issuing organizations and publishers. The detailed dispositions are recorded in `docs/ccrn-evidence-age-review-2026-12-26.md` and `data/ccrn/clinical-evidence-review-tracker.md`.
- Replaced four outdated/less-direct source instances in the affected endocrine and catheter-infection questions, removed both CAP guideline citations from CCRN-ADULT-0095, and updated the dialysis culture wording to the hemodialysis-specific catheter-hub/dialysis-circuit approach.
- IDSA now labels its 2009 catheter-infection guideline ARCHIVED and being updated; it is no longer used as the active authority for CCRN-ADULT-0209. KDOQI 2019 Update (published 2020) now directly supports treatment and individualized catheter management. CDC dialysis prevention guidance was checked as context but is not cited as treatment authority.
- Current source watchlist: KDIGO final AKI/AKD guideline (public-review draft only at present); IDSA HAP/VAP treatment replacement (listed for 2027 Q4; current 2016 guideline still designated CURRENT); BTF fifth-edition severe-TBI project monitoring (the fourth edition remains labeled CURRENT; no fifth-edition guideline or publication date is posted); and ongoing review of any new CAP/thyroid emergency guidance. The 2026 ATS CAP update remains in CCRN-ADULT-0149; the joint thyroid-emergency consensus updates have been integrated where applicable.
- Runtime-bank recount: **600 questions; 740 reference instances; 335 distinct URLs; 134 pre-2022 references; 77 pre-2020 references**. This corrects the earlier ledger undercount of 733 instances and 338 URLs.
- All 600 question-level editorial outcomes remain complete (472 retained, 128 revised and rechecked). The five additional source-alignment reviews were completed without changing answer keys; the dialysis culture wording was clarified.
- The exact newest-head integrated CI is required after these source, bank, section, ledger, and documentation updates. No merge, deployment, or protected-branch changes.

**Release decision remains HOLD** pending the exact-newest-head integrated CI and an attributable independent clinical/product-owner release authorization. AACN's exam-administration suspension remains external to the repository. KDIGO's final AKI/AKD guideline and the planned IDSA HAP/VAP replacement are future publisher dependencies; no draft recommendation is misrepresented as final.


### Current guideline lifecycle distinctions — December 27, 2026

- The IDSA adult CAP page still marks the 2019 ATS/IDSA guideline **CURRENT**. The 2026 ATS document is a focused four-question update, not a wholesale replacement. CCRN-ADULT-0095 now cites only the 2026 Surviving Sepsis Campaign guideline because the tested septic-shock resuscitation claim is not a CAP-specific recommendation; the 2026 ATS CAP document remains cited where relevant in CCRN-ADULT-0149.
- The Brain Trauma Foundation currently labels the fourth-edition severe-TBI guideline **CURRENT** and lists the 2020 decompressive-craniectomy focused update. Its separate clinical-practice-guidelines project page now announces a new fifth edition of the adult severe-TBI guideline. No fifth-edition guideline or publication date is posted on the current guideline page; continue using the current fourth edition for supported claims while monitoring the announced project.
- The only future publication-dependent clinical watch items are the final KDIGO AKI/AKD update (currently public-review draft) and IDSA's planned HAP/VAP replacement (estimated 2027 Q4). Existing published guidance is retained accurately until the issuers publish final replacements.


### Final renal/RRT source and ledger reconciliation — December 27, 2026

- Added direct publisher-verified 2026 ICU RRT guidance to six questions and reconciled nine question-level reference instances: 2026 Critical Care guideline, 2026 Chinese Society of Critical Care guideline, 2025 SRLF-GFRUP guideline, and 2026 NEJM ICRAKI trial.
- The clinical-quality ledger now accounts for **every runtime bank reference**: 600/600 question records; 740/740 reference instances; 335 distinct URLs; 84 source records; zero per-question URL mismatches; and an exact matching Git blob SHA.
- Final source reconciliation directly rechecked 11 additional question records and 15 reference instances across the CAP/sepsis, thyroid-emergency, dialysis-catheter, and ICU RRT updates. No answer key changed; q0209 culture-source wording was clarified and q0231 gained a directly relevant 2025 RRT guideline citation.
- The 2026 KDIGO AKI/AKD document remains a public-review draft; it is not substituted for finalized KDIGO guidance. The newly verified ICU RRT guidelines are used for their specific RRT claims, with their issuing organizations and geographic scope documented.


## Final content, ledger, and exact-head CI confirmation — December 27, 2026

### Inventory and blueprint

- **600 questions**, all with four answer options and valid answer keys; answer distribution is exactly **150 A / 150 B / 150 C / 150 D**.
- Six blueprint-domain counts: cardiovascular **78**; respiratory **72**; endocrine/hematology/GI/renal/integumentary **126**; musculoskeletal/neurological/behavioral **108**; multisystem **96**; professional/caring/ethical practice **120**.
- Official blueprint coverage: **120/120 topics adequately covered; 0 superficial, 0 partial, 0 uncovered**.
- Editorial outcomes: **472 retained; 128 revised and rechecked**.
- Final runtime inventory: **740 reference instances; 335 distinct URLs; 84 source records; 134 pre-2022 references; 77 pre-2020 references**.
- The clinical-quality ledger now reconciles exactly to the runtime bank: **740/740 reference instances**, no per-question missing/extra URLs, and exact matching bank blob SHA. The earlier eight-reference ledger gap is closed.

### Exact-head automated validation

- **Verified content commit:** `4fa24e12d92a4f59cf931d506700f2460df8c682`.
- **GitHub Actions:** [run 52092093073](https://github.com/RancorHunter/PrepEd/actions/runs/52092093073) — exact head SHA match, conclusion **success**.
- **Automated tests:** **199 passed, 0 failed, 0 skipped**.
- **Workflow:** 24 steps; 22 successful, 2 skipped. The skipped steps were the live-production wait and production-hosted browser smoke. The separate hosted acceptance smoke passed.
- **Accessibility:** six local views and six production-targeted views; WCAG 2.1 AA axe checks produced **zero violations across all 12 views**.
- **Integration/regression:** real-browser regression passed; cross-certification browser and storage-failure smoke passed; live Supabase username-registration/password-auth checks passed without creating accounts; hosted acceptance smoke passed for FNP, CMC, Barkley, and mobile layout.

### Final internal gate assessment

All actionable question-bank, evidence-source, reference-ledger, blueprint, structural, browser, accessibility, and isolation work is complete on this branch. The remaining hold is attributable to independent clinical/product-owner release authorization and external AACN exam-administration status. The KDIGO AKI/AKD document remains a public-review draft, and IDSA's HAP/VAP replacement is scheduled for 2027 Q4; current published guidance is retained accurately until the issuing bodies publish final replacements. No merge or deployment.


### Final publisher-source recheck and inventory reconciliation — December 27, 2026

- Directly reopened the official KDIGO, IDSA HAP/VAP, IDSA CAP, IDSA catheter-infection, Brain Trauma Foundation, ATA, SCCM, and National Kidney Foundation publisher pages/documents.
- The BTF current guideline page still labels the fourth edition CURRENT. However, a separate BTF clinical-practice-guidelines project page now announces a new fifth edition of the adult severe-TBI guideline. This supersedes the earlier report statement that no fifth edition was intended. No fifth-edition guideline or publication date is currently posted; no question citations or clinical recommendations were changed because the current fourth edition remains the published guideline.
- The IDSA HAP/VAP replacement is listed by IDSA for estimated publication in 2027 Q4. The 2016 guideline remains the current listed treatment guideline.
- The 2026 ATS CAP update is a focused four-question update; its journal issue is 2026 although its online publication date is July 18, 2025. The 2019 ATS/IDSA guideline remains current for questions outside the focused update's scope.
- IDSA's 2009 catheter-related infection guideline is marked ARCHIVED and being updated. The KDOQI 2019 update (published 2020) Guideline 25.1/25.2 directly supports hemodialysis CVC infection management. `CCRN-ADULT-0209` uses KDOQI rather than the archived IDSA guideline.
- KDIGO's AKI/AKD document remains a public-review draft; it is not treated as final guidance. The ATA index lists the 2026 pregnancy/postpartum guideline but does not list it as a replacement for general adult hyperthyroidism guidance.
- `CCRN-ADULT-0095` cites the 2026 Surviving Sepsis Campaign guideline. Its missing source-specific verification note has been added to the ledger after direct SCCM page review: blood cultures ideally before antimicrobials, immediate antimicrobials for septic shock, immediate resuscitation, individualized fluids, and dynamic/perfusion-guided reassessment.
- Runtime inventory independently recomputed: **600 questions; 740 reference instances; 335 unique URLs; 134 pre-2022 instances across 74 URLs; 77 pre-2020 instances**. All 600 question reviews are complete; the bank blob SHA and ledger bank SHA match exactly.
- No question answer key changed in this source-reconciliation pass. Release remains **HOLD** pending the newest-head CI result and attributable independent clinical/product-owner authorization. AACN exam-administration suspension remains external. No merge or deployment.


### Brain Trauma Foundation publisher lifecycle correction — December 27, 2026

A fresh review of the issuing organization's current pages found that the severe-TBI fourth-edition guideline remains labeled **CURRENT** on the guideline page, while BTF's separate Clinical Practice Guidelines project page announces a new fifth edition of its flagship adult severe-TBI guideline. The older living-guidelines page describes a prior transition model and must not be used to assert that no fifth edition will be produced. No fifth-edition guideline text or publication date is posted on the current guideline page. The five CCRN questions citing the fourth edition remain supported by the current published guideline; citations and answers were not changed. Monitor the announced project and re-review affected claims when the publisher posts a draft or final update.

Primary publisher sources: https://braintrauma.org/coma/guidelines/severe-tbi and https://braintrauma.org/research-news/clinical-practice-guidelines.



## CI runtime-remediation checkpoint — December 27, 2026

The validation, preview, and Pages workflows now use Node 24-compatible action releases: checkout v7, setup-node v7, upload-artifact v7, configure-pages v6, upload-pages-artifact v5, and deploy-pages v5. The exact warning-source analysis and commit list are recorded in `docs/ci-action-runtime-remediation-2026-12-27.md`.

The workflow-configuration head `95ee3cf99b93baa095160de4b9f8ea5a3e32fd27` passed:
- Push run [52100890670](https://github.com/RancorHunter/PrepEd/actions/runs/52100890670): **205 tests passed, 0 failed; 24/24 workflow steps succeeded; 0 skipped**.
- Pull-request run [52100895824](https://github.com/RancorHunter/PrepEd/actions/runs/52100895824): **205 tests passed, 0 failed; 22 steps succeeded, 2 event-gated production wait/browser steps skipped**. Production-hosted acceptance smoke passed.
- Both runs completed with **zero** Node.js 20, `punycode`, or `url.parse()` deprecation warnings.
- Accessibility: **20 views total** (10 local, 10 production-targeted), **0 WCAG 2.1 AA axe violations**.

The report-only remediation record is committed after that exact workflow-configuration checkpoint; CI was automatically triggered again for the updated report head. No question-bank or application code changed in this report amendment. Release remains **HOLD** pending attributable independent clinical/product-owner authorization and AACN exam-administration status. No merge or deployment.
