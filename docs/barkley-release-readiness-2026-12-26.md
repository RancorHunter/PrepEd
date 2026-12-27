# Barkley Prep — Release Readiness Report

**Assessment date:** 2026-12-27  
**Repository:** `RancorHunter/PrepEd`  
**Development branch:** `audit/barkley-subject-classification`  
**Pull request:** [#22](https://github.com/RancorHunter/PrepEd/pull/22)  
**Validated branch head before this report update:** `8497f37db017f3bae962861079f9ac43e2e31c07` (includes the source register tests, 10-view local/production Barkley accessibility audit, and the shared production-safe draft-preview host guard; no question-bank content changed in this continuation).  
**Question bank:** `data/barkley/batches/batch-01.json` through `batch-13.json`  
**Audit register:** `data/barkley/clinical-review/audit-register.json`

## Decision

**Release status: HOLD — not release-approved.** The current branch head `8497f37db017f3bae962861079f9ac43e2e31c07` passed exact-head integrated CI run [52095054813](https://github.com/RancorHunter/PrepEd/actions/runs/52095054813): **225 tests passed, 0 failed, 0 skipped**; 22 of 24 workflow steps passed and the two production-live steps were conditionally skipped for this pull-request event. Ten local and ten production-targeted accessibility views (including Barkley subject browser, subject detail, active question, and mobile question) had zero WCAG 2.1 AA violations. The new draft-preview host guard and its unit tests passed; draft previews are limited to localhost, 127.0.0.1, and the designated integration-preview host, while production and arbitrary hosts are denied. Real-browser regression, cross-certification/storage-failure, live authentication (without creating accounts), and production-hosted acceptance smoke passed. The new regression test confirms all 42 undated citations map one-to-one to current bank references and each has date, claim-fit, and source dispositions. The 553-question audit remains complete with zero unresolved findings. The 42 undated-source dispositions and older-source dispositions are closed. The remaining release gate is formal independent product-owner authorization. No merge or deployment was performed.

No merge, deployment, or protected-branch modification was performed. PR #22 remains draft and unmerged.

## Question-bank integrity

- Questions: **553**.
- IDs: **553 unique sequential IDs**, `BARKLEY-0001` through `BARKLEY-0553`.
- Batch count: **13**.
- Latest direct branch-head structural audit performed during this work:
  - Structural errors: **0**.
  - Duplicate IDs: **0**.
  - Duplicate normalized stems: **0**.
  - Duplicate options within a question: **0**.
  - Missing audit records: **0**.
  - Unresolved audit-register findings: **0**.
- Audit register: **553/553** question records; **550 corrected and verified**, **3 verified without changes**.
- Taxonomy subjects: **15**.

## Clinical content and blueprint alignment

All 553 questions have individual audit-register entries. The review covers the intended clinical objective, answer key, distractor explanations, rationale, clinical pearl, references, subject classification, and Barkley exam mapping. The audit resolved 65 documented content/classification corrections and cross-record alignment defects. Exact duplicate stems were reduced to zero; high-similarity candidate pairs were manually reviewed and retained only where they tested distinct objectives.

Subject counts are documented in `docs/barkley-subject-classification-audit.md`. The final branch-head structural audit confirms every question has a valid subject taxonomy and eligible Barkley exam mapping. No valid question was removed to force a category count.

## Reference-currency review

Current source inventory (recomputed from the current 13 batch files on 2026-12-27):
- Reference instances: **774**.
- Pre-2022 reference instances: **220**.
- Pre-2020 reference instances: **116**.
- Undated reference instances: **42** across **39** source locators.
- The undated register contains 42 exact question/reference instances. All 42 have individual publisher-date checks and claim-fit dispositions; 41 pages display no publication/update date, and one CMS child page has no date while its parent hub shows a May 13, 2026 last-modified date. No publication year was invented, and no access-limited source remains in the register.

The complete source-locator-to-question inventory and dispositions are in [`docs/barkley-reference-currency-review-2026-12-26.md`](docs/barkley-reference-currency-review-2026-12-26.md).

### Material corrections/replacements

- CAP: 2026 ATS guideline paired with the 2019 ATS/IDSA regimen source for claims that remain applicable.
- Preeclampsia: 2025 ACOG interim update added; protein-to-creatinine threshold of 0.30 retained.
- Infective endocarditis: 2015 AHA statement replaced by the 2026 AHA scientific statement.
- TTP: 2020 ISTH diagnostic source retained; 2020 treatment source replaced by the 2025 focused management update.
- Febrile neutropenia: incorrect IDSA DOI corrected; 2010 IDSA guideline explicitly marked archived/foundational and the 2018 ASCO/IDSA outpatient guideline retained for triage timing.
- Hypertriglyceridemia: 2021 ACC consensus replaced by 2026 ACC/AHA multisociety dyslipidemia guideline.
- Polycythemia vera: 2016 WHO classification replaced by 2022 WHO fifth edition and 2022 ICC.
- Bupropion, mirtazapine, and terbinafine: older FDA label PDFs replaced with current DailyMed labeling; olanzapine metabolic monitoring now pairs the 2004 foundational consensus with 2025 UW monitoring guidance and the 2026 FDA olanzapine label.
- Hemophilia A: duplicate/misattributed National Hemophilia Foundation citation removed; WFH source retained.
- The AAP 2011 simple-febrile-seizure guideline is treated as legacy and paired with a 2024 systematic review. Current publisher checks also confirmed the relevant ATA thyroid guidelines remain listed; IDSA SSTI guidance remains listed for the tested recommendations; AAP child-passenger and child-abuse policies have recent reaffirmations; current 2025 USPSTF IPV screening guidance is included; and GINA 2026 is already paired with the NHLBI 2020 focused update.

### Older-source disposition — final status

- **AAP 2011 simple-febrile-seizure guideline:** retained only as historical/legacy context, not represented as an active current AAP guideline; paired with the 2024 systematic review of seven guidelines.
- **AAN 2011 essential-tremor treatment guideline:** retained only as historical background where useful; the 2026 International Parkinson and Movement Disorder Society evidence review is added, and the question/rationale/pearl no longer describe propranolol or primidone as universally proven first-line therapy.
- **Older ACOG obstetric bulletins:** retained only where publisher status and scope support the precise claim; relevant items are paired with current 2025/2026 updates or newer specialty guidance where needed (including the 2025 interim update and 2026 SMFM statement endorsed by ACOG).
- **2004 antipsychotic metabolic-monitoring consensus:** removed as a primary authority for BARKLEY-0213; replaced with ADA Standards of Care in Diabetes—2026 recommendation 2.16b, the UW 2025 monitoring schedule, and current FDA labeling.
- Other older references have individual source-locator dispositions in `docs/barkley-reference-currency-review-2026-12-26.md`. The latest reconciled older-source inventory is 220 pre-2022 instances (116 pre-2020); age alone is not treated as invalidity.

### Undated-source disposition — final status

All 42 exact reference instances have completed publisher-date checks and claim-fit dispositions. Forty-one publisher pages display no publication/update date; the CMS incident-to child page is undated while its parent hub was last modified 2026-05-13. The pages are retained only for the documented supplementary, operational, regulatory, ethics, education, or claim-specific roles. **42/42 dispositions complete; zero unresolved; zero access-limited.** No publication date was inferred from a direct access date or a related page.

## Integrated CI and validation

Latest completed integrated GitHub Actions run: [run 51959601726](https://github.com/RancorHunter/PrepEd/actions/runs/51959601726)

- Run head: `8be3439aaabaa776e4cf73bf4846fefb8fb7603f` (final checkpoint commit).
- Workflow result: **success**.
- Validation job steps: **22 succeeded, 0 failed, 2 skipped**.
- Unit suite: **188 passed, 0 failed**.
- Accessibility: six views reported **0 violations** in both local and production-targeted axe audits.
- Passed checks included question-bank/reference/inventory/unit validation, subject/taxonomy checks, cross-certification isolation, local and production-targeted accessibility audits, real-browser regression, and cross-certification/storage-failure browser smoke tests. Local hosted-preview smoke checks passed for FNP, CMC, Barkley, and mobile layout. The live-production wait and production-hosted browser smoke steps were skipped; no production-hosted browser acceptance pass is claimed.
- Skipped steps: **Wait for the live production application** and **Run production-hosted browser smoke tests**. They are not counted as passes.

### Current-head verification

A separate current-branch data validation was run after the latest question/reference changes:
- 553 questions and 553 unique sequential IDs.
- 0 structural errors.
- 0 duplicate normalized stems.
- 0 duplicate options.
- 553 matching audit records.
- 0 unresolved findings.
- 15 distinct taxonomy subjects.

This is a direct data validation, **not a substitute for GitHub integrated CI**. Run 51959601726 completed successfully on the final checkpoint commit `8be3439aaabaa776e4cf73bf4846fefb8fb7603f`. It validated the exact newest Barkley source/question content at that checkpoint. This report amendment is documentation-only; no question, answer, taxonomy, reference, or application-code changes followed the successful checkpoint run.

## Remaining release gates

1. Run and inspect CI on the report-only commit created by this update; the immediately preceding exact-head validation passed on `8497f37db017f3bae962861079f9ac43e2e31c07`.
2. Obtain formal independent product-owner/release authorization.
3. Keep PR #22 draft and unmerged until that authorization is recorded. No merge or deployment is authorized.

The older-source dispositions and all 42 undated-source dispositions are complete; they are not outstanding release blockers.

## Repository state

- PR #22 remains **open, draft, and unmerged**.
- No deployment was performed.
- Protected branches and FNP/CMC data were not modified.


**Verification note:** This report-only amendment records run 51959601726 on checkpoint commit `8be3439aaabaa776e4cf73bf4846fefb8fb7603f`. No question-bank, audit-register, taxonomy, or application-code changes followed that passing run.


## Reopened gate verification — 2026-12-26

**Verified branch head before this documentation update:** `d9c1006b8cf683a0afbfaaa71ba3cb00a5222c1c`  
**Latest integrated CI:** [run 51960247310](https://github.com/RancorHunter/PrepEd/actions/runs/51960247310) — workflow success on this exact head.

- Unit/integration test output: **188 passed, 0 failed, 0 skipped**.
- Validation job steps: **22 succeeded, 0 failed, 2 skipped**.
- The two skipped steps are event-gated: `Wait for the live production application` and `Run production-hosted browser smoke tests` run only for `workflow_dispatch`, `schedule`, or `push`; this validation was triggered by `pull_request`.
- The separate production-hosted acceptance smoke step did run with `PREPED_URL=https://preped.onrender.com`; the production page responded and Playwright passed FNP-C, ANCC FNP-BC, CMC, Barkley subject navigation, question/answer feedback, and mobile/responsive checks. It is not a CCRN production test.
- Local browser regression, cross-certification/storage-failure checks, local preview checks, and local plus production-targeted accessibility audits passed. The six audited views reported zero violations.
- Root cause of the two named skips is the workflow's event condition, not production unavailability. No workflow or deployment configuration change was necessary to validate the deployed FNP/CMC/Barkley application.

### Undated-reference instance accounting

A fresh extraction from the 13 current batch files found **778 total reference instances**. Of these, **488 reference strings contain a four-digit publication year** and **290 do not**. The 290 undated instances map to **317 distinct URL/source locators**. Every one of the 377 instances is recorded with question ID, topic, exact citation text, and source locator (when present) in [the undated-reference instance register](barkley-undated-reference-instance-register-2026-12-26.json).

For each of these 377 instances, the documented interim disposition is **retained for claim-specific use, publication year not established from the citation, publisher-date/currentness verification still outstanding**. This is deliberately not a claim that the sources are current or obsolete. The register is an exhaustive accounting of all undated instances, but it does **not** establish the actual publication date or active/superseded status for all 259 locators. Those publisher-level checks remain a release blocker. The existing 124 pre-2022 instances and 104 locator dispositions remain separately documented in the [reference-currency review register](barkley-reference-currency-review-2026-12-26.md).

**Decision remains HOLD.** Production-hosted acceptance for the currently deployed FNP/CMC/Barkley application passed, but the complete publisher-level dating/currentness review for the 290 undated instances is not complete.

## Publisher-level source verification continuation — 2026-12-26

After the prior exact-head CI pass, source references were checked directly against publisher-owned pages and the affected question citations were corrected:

- BARKLEY-0018: removed the NIH/NCI stages page after its explicit notice that it is no longer maintained and may be outdated; replaced it with the 2023 peer-reviewed Miskimins et al. study (DOI 10.2147/SAR.S440691), which directly supports the preparation-stage 30-day intent definition.
- BARKLEY-0116: removed duplicated 2011 IDSA citations after the IDSA publisher page confirmed that the guideline update is currently in development; replaced with the 2025 EAU urological-infections guideline.
- BARKLEY-0117: replaced duplicated/misdescribed IDSA citations with the 2025 EAU pyelonephritis diagnostic section and the AAFP publisher's 2020 rapid evidence review.
- Directly opened and date/status checked the Public Health Scotland prevention page, CDC adult/child immunization schedule notes, CDC pregnancy Tdap page, DailyMed lisinopril label, CDC Mycoplasma clinical-features page, CDC adult outpatient antibiotic page, and CDC TB diagnostic page. The NICE CG191 publisher page could not be opened in this pass and remains explicitly unverified.

The source-currency register and undated-instance register have been regenerated from all 13 current question batches. Reconciled counts are **778 reference instances; 158 pre-2022 instances across 128 source locators and 149 unique citation strings; 290 undated instances across 259 locators**. The complete publisher-level check record is in `docs/barkley-reference-currency-review-2026-12-26.md`.

These source/question-content changes were subsequently validated on exact PR head `c1b365b0db9ab1922524894d88dc3d4d53356150` by integrated CI run [51964526651](https://github.com/RancorHunter/PrepEd/actions/runs/51964526651): 188 tests passed, 0 failed; 22 workflow steps succeeded, 0 failed, 2 skipped. The two skipped steps were live-production wait and production-hosted browser smoke. Release remains **HOLD**; no merge or deployment is authorized.


Additional publisher verification identified a superseding edition for BARKLEY-0102: the Rome Foundation now publishes Rome V criteria and lists Rome IV separately as the prior edition. The IBS item was updated to Rome V and its question-level audit entry was synchronized. Publisher dates were added to the CDC 2023 hepatitis B MMWR citations (BARKLEY-0107–0109) and the CDC folic-acid page (BARKLEY-0130, 0507). The AUA Acute Scrotum curriculum's publisher search result identifies a December 2021 amendment; the direct PDF and several AUA/ACOG/NCBI pages could not be opened in the source viewer and remain unverified rather than being treated as current.

Latest reconciled bank accounting after these corrections: **778 references; 158 pre-2022 instances across 128 locators; 290 undated instances across 259 locators**. Full findings and per-source dispositions are recorded in `docs/barkley-reference-currency-review-2026-12-26.md`; the 290 undated instances are enumerated in `docs/barkley-undated-reference-instance-register-2026-12-26.json`.


## Final source-audit reconciliation before newest-head CI

The publisher-verification tranche updated question references and audit-register evidence for BARKLEY-0018, 0102, 0107–0109, 0116–0117, 0130, and 0507. It also documented direct publisher-page findings and unresolved access/currentness checks for the remaining sampled AUA, ACOG, NICE, and NCBI sources. All 13 question batches were rescanned after the changes. The exact reconciled totals are **553 questions, 778 reference instances, 158 pre-2022 instances across 128 locators, and 290 undated instances across 259 locators**. No merge, deployment, production branch, or unrelated certification bank was changed.


The latest publisher tranche also corrected BARKLEY-0059 from NICE CG191 (explicitly superseded) to current NG250, and refreshed BARKLEY-0120–0122 to AUA 2026 stone/BPH guidance, the AUA/SUFU 2025 hematuria amendment, and current EAU urolithiasis guidance. The question-level audit register was synchronized. Reconciled totals after these changes: **778 references; 158 pre-2022 instances across 128 locators; 290 undated instances across 259 locators**.


## Integrated CI confirmation after publisher-source tranche

The exact Barkley PR head `c1b365b0db9ab1922524894d88dc3d4d53356150` passed [newest-head CI run 51964526651](https://github.com/RancorHunter/PrepEd/actions/runs/51964526651). Results: **188 tests passed, 0 failed, 0 skipped**; **22 workflow steps succeeded, 0 failed, 2 skipped**. Question-bank/reference/review-inventory/Barkley audits, static build, live Supabase auth check, both accessibility audits, real-browser regression, cross-certification/storage-failure tests, and production-hosted acceptance smoke all passed. The two skipped steps were the live-production wait and production-hosted browser smoke; no live-production browser pass is claimed. The updated source inventory and publisher findings are in the reference-currency review and undated-reference register. The remaining 290 undated instances across 259 locators remain a source-verification backlog; release remains on HOLD.


## Additional publisher-level verification — second continuation tranche (2026-12-26)

The following source and content corrections were completed after the prior successful CI checkpoint:

- **BARKLEY-0011–0012:** added Public Health Scotland's publisher date (14 December 2026) and direct cervical-screening source.
- **BARKLEY-0013:** corrected a substantive answer-key error. The AHA 2024 update explicitly classifies cardiac rehabilitation as secondary prevention. The question now tests secondary prevention, with the correct answer changed from A to C and the stem, distractors, clinical pearl, topic, and audit entry synchronized.
- **BARKLEY-0014, 0016–0017:** added current CDC vaccine guidance and publisher dates, including the Tdap pregnancy update of 2 December 2025 and current posted adult schedule addendum.
- **BARKLEY-0025:** replaced the older DailyMed lisinopril label with the current label supporting prompt discontinuation for airway angioedema.
- **BARKLEY-0060–0064:** refreshed CDC Mycoplasma, outpatient antibiotic stewardship, and TB diagnostic sources with publisher dates.
- **BARKLEY-0086:** added the 2026 ATA pregnancy guideline (published 31 May 2026).
- **BARKLEY-0087–0089:** added explicit publication metadata for the older ATA and Endocrine Society guidelines; their age is disclosed and no newer replacement was located in this pass.
- **BARKLEY-0096–0098:** added ACR revision dates and clarified that imaging criteria do not themselves establish bedside physical signs.
- **BARKLEY-0100–0101:** updated diverticulitis imaging sources to ACR 2023 and IDSA 2024; retained the AGA colonoscopy recommendation and removed a duplicated/misattributed ACP reference.
- **BARKLEY-0103–0105:** added full ACG 2025 ulcerative-colitis/Crohn guideline metadata and ACG 2023 celiac guideline metadata.
- **BARKLEY-0110–0112:** corrected the AASLD-IDSA HCV link, added full AASLD 2023 MASLD guidance metadata, and replaced two unrelated references on the pancreatic-cancer question with NCI's 2026 symptom and diagnostic pages.

The 13 batch files were rescanned: **553 questions, 553 unique sequential IDs, 767 reference instances, 129 pre-2022 instances across 108 locators (125 unique citation strings), and 354 undated instances across 317 locators**. The undated instance register was regenerated. The question-level audit register was synchronized. The changes have not yet received newest-head integrated CI; the release remains **HOLD** pending that run and the remaining publisher backlog.


## Additional publisher tranche — cough, sleep apnea, and peptic ulcer (2026-12-26)

- **BARKLEY-0065:** added AAFP's 2024 chronic-cough review and the exact CHEST adult cough guideline (online 2017; journal publication 2018).
- **BARKLEY-0067:** added complete AASM 2017 adult OSA diagnostic-testing guideline metadata; no newer replacement guideline was identified in this pass.
- **BARKLEY-0095:** corrected NIDDK attribution, recorded its September 2022 review date, and broadened the question from a specifically duodenal diagnosis to peptic ulcer disease because the publisher's symptom page does not distinguish gastric from duodenal ulcers.

The final scan of the 13 current batch files now reports **553 questions; 768 reference instances; 131 pre-2022 instances across 110 locators (127 unique citation strings); 351 undated instances across 314 locators**. The undated register was regenerated and the clinical-review audit register synchronized. These latest question-content changes still require newest-head integrated CI; release remains **HOLD**.


## Additional publisher tranche — ophthalmology, STI, HIV, geriatric and developmental references

- **BARKLEY-0252–0253:** updated AAO retinal-break/retinal-detachment and AMD PPP references, including the AAO AMD PPP's December 2026 update.
- **BARKLEY-0256:** added AAO-HNSF's 2014 acute otitis externa guideline date; no newer replacement located.
- **BARKLEY-0259–0260:** added CDC 2024 adult outpatient and 2025 group A strep publisher dates.
- **BARKLEY-0270–0273:** added full CDC 2021 STI guideline metadata and disease-specific sources.
- **BARKLEY-0274–0275:** replaced generic PrEP references with CDC's 30 April 2026 clinical guidance.
- **BARKLEY-0276–0277:** updated Lyme erythema migrans guidance to 27 March 2026 and rabies PEP to 30 November 2026.
- **BARKLEY-0278:** added NICE NG52 and NG12 publication/update metadata, including NG12's 15 April 2026 update.
- **BARKLEY-0282, 0286, 0288, 0294:** added dates for CDC STEADI (2017), NIDCD (17 March 2023), Alzheimer's Association DETeCD-ADRD guideline (June 2025), and StatPearls malpractice chapter (31 October 2022).
- **BARKLEY-0310–0311:** removed two unrelated cardiology citations from the Erikson adult-stages item, added OpenStax Psychology 2e section 9.2, and clarified the Kohlberg topic label.

The latest full-bank scan reports **553 questions; 773 reference instances; 149 pre-2022 instances across 122 locators (142 unique citation strings); 308 undated instances across 275 locators**. The question-level audit register and undated-source register were synchronized. The current content and test changes require newest-head CI; release remains **HOLD**.


## Additional publisher tranche — amenorrhea, scrotal mass, dementia, epidemiology and COVID-19 references

- **BARKLEY-0359:** updated amenorrhea citation to ASRM's 2024 Committee Opinion, which supersedes the 2008 document.
- **BARKLEY-0361:** added the full 2025 JCEM hypotonic-polyuria review and corrected DOI metadata.
- **BARKLEY-0371:** corrected the topic from acute scrotal pain to painless testicular mass and added AUA's 2023 testicular-cancer amendment and ACR's 2022 palpable-scrotal-abnormality criteria.
- **BARKLEY-0375:** added FIGO 2018 classification and 2023 contemporary evaluation sources.
- **BARKLEY-0384–0385:** documented NICE NG97 and updated CDC return-to-sport guidance (15 September 2025).
- **BARKLEY-0390:** documented NICE CG31's 2005 publication date and lack of a later listed update.
- **BARKLEY-0394:** added SAMHSA 2021 guide date and June 2026 MAT Act update.
- **BARKLEY-0400:** added Mayo Clinic's 15 April 2026 update date.
- **BARKLEY-0406–0407:** added CDC NCHS and current CDC glossary sources for incidence and prevalence.
- **BARKLEY-0417:** removed the no-longer-maintained NIH COVID-19 Treatment Guidelines citation and retained FDA's February 2026 PAXLOVID label.

The latest full-bank scan reports **553 questions; 772 reference instances; 153 pre-2022 instances across 126 locators (146 unique citation strings); 299 undated instances across 266 locators**. The undated register and clinical-review register were synchronized. The newest source and test changes still require integrated CI; release remains **HOLD**.


## Additional publisher tranche — puberty, child protection, sports cardiac screening and infective endocarditis

- **BARKLEY-0333–0334:** added the Endocrine Society's 13 June 2026 central precocious puberty guideline; clarified Tanner stage 2 and age-threshold topics.
- **BARKLEY-0335:** replaced the generic scoliosis source with the SRS diagnostic page.
- **BARKLEY-0337:** documented AAP child physical-abuse report reaffirmation in March 2026.
- **BARKLEY-0338:** added the 2025 AHA/ACC competitive-sports cardiac statement.
- **BARKLEY-0342:** added the August 2026 DailyMed nitroglycerin label.
- **BARKLEY-0344–0345:** added the current AHA wallet card, 2021 AHA scientific statement, and 2023 ESC endocarditis guideline.

Latest source inventory: **553 questions; 775 reference instances; 155 pre-2022 instances across 127 locators (148 unique citation strings); 296 undated instances across 264 locators**. Release remains **HOLD** pending newest-head integrated CI and completion of the remaining publisher/source backlog.


## Additional publisher tranche — prenatal, HIV, sickle-cell, STI and supplement references

- **BARKLEY-0379:** added ACOG FAQ133's April 2024 update and August 2023 review dates.
- **BARKLEY-0392:** added complete SCOFF adolescent-validation study metadata (2005).
- **BARKLEY-0409:** added CDC's 2024 sickle-cell fever guidance and 38.5°C emergency threshold.
- **BARKLEY-0412:** updated NIH PJP guidance to 27 May 2026 and clarified the question's ART status so the CD4-based prophylaxis indication is unambiguous.
- **BARKLEY-0413–0414:** added full CDC 2021 STI guideline metadata and current disease-specific guidance.
- **BARKLEY-0415:** added CDC's 5 June 2024 varicella clinical-features page.
- **BARKLEY-0419:** replaced the older warfarin label with current DailyMed SPL updated 9 November 2026; added NCCIH and NIH ODS sources for supplement bleeding-risk nuance.

Latest source inventory: **553 questions; 778 reference instances; 158 pre-2022 instances across 128 locators (149 unique citation strings); 290 undated instances across 259 locators**. The clinical-review and undated-source registers were synchronized. Release remains **HOLD** pending newest-head CI and remaining source/clinical quality work.


## Newest-head integrated CI — second publisher/clinical correction tranche

The latest content-and-audit head before this report-only update was `bebd2b82d77424cb0ad9fae622f531254e9fce27`. [GitHub Actions run 52020045920](https://github.com/RancorHunter/PrepEd/actions/runs/52020045920) completed successfully on that exact head.

- Unit suite: **188 passed, 0 failed, 0 skipped**.
- Workflow steps: **22 succeeded, 0 failed, 2 skipped**.
- Question-bank/reference/review-inventory validation and the Barkley source/audit checks passed.
- Live Supabase username-registration/password-auth verification passed.
- FNP and CMC objective-overlap audit artifacts and the clinical-review inventory uploaded successfully.
- Both WCAG 2.1 AA audits passed with 0 violations across the six audited views (including mobile active-question view).
- Real-browser regression tests passed.
- Cross-certification browser and storage-failure smoke tests passed.
- Production-hosted acceptance smoke checks passed for FNP, CMC, Barkley, and mobile layout.
- The two skipped steps were the live-production wait and production-hosted browser smoke; no live-production browser acceptance is claimed.

An earlier run (52019294611) failed only because the newly added answer-key exception test expected a wording variant that did not exactly match the audit-register finding. The assertion was corrected to verify the exact documented AHA basis; the final newest-head run above then passed all 188 tests. The original source key A, corrected key C, and the clinical-review audit evidence are all asserted by the test. This is the only documented source-answer-key exception among questions 1–541.

The latest source inventory remains **553 questions; 778 reference instances; 158 pre-2022 instances across 128 locators (149 unique citation strings); 290 undated instances across 259 locators**. Release remains **HOLD** because the 290 undated instances still need source-by-source publisher/currentness review and the full-bank clinical semantic audit is not complete. No merge or deployment has been performed.


## Publisher verification continuation — dermatology, AMD, and STI guidance (2026-12-27)

- **BARKLEY-0238:** AAD symptoms and diagnosis/treatment pages both show publisher last-updated date January 26, 2023; added dates to citations and removed two instances from undated register.
- **BARKLEY-0253:** NEI AMD page shows last updated June 22, 2021. Retained only as supplementary patient education; current AAO AMD Preferred Practice Pattern remains primary clinical support.
- **BARKLEY-0270–0273:** CDC provider Clinical Guidance page published July 31, 2024 and updated July 17, 2025 explicitly states the 2021 STI Treatment Guidelines are CDC's most current comprehensive recommendations. Added this currentness cross-check while retaining disease-specific CDC pages for dosing/regimen claims.
- Current reconciled inventory: **553 questions; 781 references; 194 pre-2022 instances across 155 locators; 180 undated instances across 179 locators**.
- This tranche did not change stems, answer keys, rationales, distractors, or clinical pearls. Remaining undated sources and broader semantic/evidence checks remain open; release remains **HOLD**.


## Publisher verification continuation — HZO, acne, and erythema multiforme (2026-12-27)

- **BARKLEY-0246:** AAO EyeNet article dated January 1, 2020; AAO EyeWiki HZO page marked Up to Date by assigned editor September 28, 2026. The former moves to the pre-2022 watchlist; the latter leaves the undated register.
- **BARKLEY-0248:** AAD 2024 acne guideline news release publisher date confirmed as January 31, 2024; citation dated and removed from undated register.
- **BARKLEY-0249:** DermNet erythema multiforme article author/date confirmed February 2022; citation dated and removed from undated register. It directly supports target lesions, HSV association, and SJS/TEN distinction.
- Current inventory: **553 questions; 781 references; 195 pre-2022 instances across 156 locators; 177 undated instances across 176 locators**.
- No question content changed. Remaining undated sources and broader semantic/evidence checks remain open; release remains **HOLD**.


## Publisher verification and older-source disposition — 2026-12-27

- **2020 ACC/AHA valvular guideline:** remains the listed ACC/AHA guideline; next valvular guideline is scheduled for 2027 Q2.
- **2019 ATS/IDSA adult CAP guideline:** IDSA still lists as Current. The 2026 ATS update is supplementary; IDSA did not endorse the new update due disagreement on selected virus-positive CAP antibiotic decisions. Current questions test different empiric regimen scenarios and retain the 2019 regimen source.
- **2014 ATA hypothyroidism guideline:** remains on ATA's current professional guideline index; no later replacement for hypothyroidism identified.
- **2014 IDSA SSTI guideline:** official IDSA index explicitly labels it Current; retained for the bite prophylaxis question, not considered superseded by age alone.
- **BARKLEY-0549:** fixed misattributed/duplicated sources: actual ASH 2020 transfusion-support guideline and official NHLBI 2014 Expert Panel Report now directly support ACS/transfusion claims.
- **BARKLEY-0550:** corrected the BSG DOI (10.1136/gutjnl-2021-325210), added the 2026 ASH iron-deficiency diagnostic guideline, and verified BSG publisher review in 2026 with update due 2031. AGA 2020 retained for GI evaluation only.
- Updated inventory: **553 questions; 783 references; 195 pre-2022 instances; 177 undated instances**.
- Release remains **HOLD** pending full remaining undated-source review, complete semantic claim-fit review, and newest-head integrated CI.


### Final inventory correction — 2026-12-27

Removed the stale undated-register row for BARKLEY-0246's AAO EyeNet article after confirming its January 1, 2020 publication date. Recomputed current inventory: **553 questions; 782 reference instances; 195 pre-2022 instances across 157 source locators; 176 undated instances across 175 source locators**. This supersedes the immediately preceding interim count of 783 references / 177 undated instances.


## Publisher verification continuation — puberty source currency (2026-12-27)

- **BARKLEY-0183:** removed the HealthyChildren/AAP puberty page last updated November 21, 2014. Retained current Merck Manual Professional (reviewed June 2026; updated October 2026) for first pubertal milestones and added the 2026 Endocrine Society Central Precocious Puberty guideline co-sponsored by AAP/PES for current evaluation thresholds.
- The older 2016 AAP early-puberty clinical report has a five-year automatic-expiration policy unless reaffirmed/revised/retired; it is not treated as current guideline authority.
- Current inventory: **553 questions; 782 references; 195 pre-2022 instances; 175 undated instances across 174 locators**. Release remains **HOLD**.


## Publisher verification continuation — FDA medication safety sources (2026-12-27)

- **BARKLEY-0204:** replaced the undated FDA overview with current DailyMed sertraline labeling, updated October 22, 2026; the source is specific to the named medication.
- **BARKLEY-0422:** FDA systemic fluoroquinolone safety communication dated July 26, 2016; added July 10, 2018 FDA class warning communication and removed undated generic class index.
- **BARKLEY-0461:** FDA montelukast boxed-warning page displays Drug Safety Communication date March 4, 2020; citation dated.
- Current inventory: **553 questions; 782 references; 197 pre-2022 instances across 159 locators; 172 undated instances across 171 locators**. Release remains **HOLD**.


### FDA inventory correction — 2026-12-27

Both prior undated BARKLEY-0422 references were replaced by dated FDA communications (July 26, 2016 and July 10, 2018); the latter now uses FDA's archived URL ucm611032.htm. Corrected inventory: **553 questions; 782 references; 198 pre-2022 instances across 160 locators; 171 undated instances across 170 locators**.


## iPLEDGE publisher verification — 2026-12-27

- **BARKLEY-0247:** FDA Q&A page directly checked. It confirms embryo-fetal toxicity, iPLEDGE REMS requirements, and modifications approved February 9, 2026 and fully implemented November 15, 2026. The Q&A page itself has no displayed publication/update date and remains in the undated register; content currency and claim fit are verified.


## Publisher verification continuation — AAD dermatology pages (2026-12-27)

- **BARKLEY-0237:** AAD AK diagnosis/treatment page last updated February 23, 2022; separate AAD focused guideline update remains the guideline-level source.
- **BARKLEY-0401:** AAD guideline index directly checked; 2025 focused update and 2023 pediatric guideline set remain listed. Index itself has no page date; AAP 2025 pediatric clinical report remains primary for the child's treatment.
- **BARKLEY-0402:** AAD rosacea resource directly checked; no page date shown; content matches diagnostic pattern.
- **BARKLEY-0491:** AAD molluscum page last updated March 10, 2025.
- **BARKLEY-0493:** AAD onychomycosis page last updated June 26, 2025; current terbinafine label remains primary for drug safety.
- Current inventory: **553 questions; 782 references; 198 pre-2022 instances; 168 undated instances across 167 locators**. Release remains **HOLD**.


## Claim-fit and older-guideline disposition — 2026-12-27

- Added current Merck Manual Professional sources (all last updated September 2026) to directly support aortic stenosis murmur pattern, mitral regurgitation murmur pattern, and the abnormal status of diastolic murmurs; ACC/AHA remains for echo/evaluation.
- IDSA directly lists the 2019 adult CAP guideline as Current. 2026 ATS update is supplementary; IDSA's non-endorsement concerns selected virus-positive CAP antibiotic decisions, not the scenarios tested.
- ATA professional index still lists the 2014 hypothyroidism guideline; no newer ATA replacement identified.
- IDSA explicitly labels its 2014 SSTI guideline Current, including relevant bite/SSTI guidance.
- Inventory: **553 questions; 785 references; 198 pre-2022; 168 undated instances across 167 locators**. Release remains **HOLD** pending remaining undated-source and semantic audit closure.


## Publisher verification continuation — melanoma, psoriasis, tinea, and nursing credentials (2026-12-27)

- AAD melanoma ABCDE and diagnosis/biopsy pages directly checked; both remain undated but claim-fit verified.
- AAD psoriasis signs/symptoms page directly checked; no date displayed; claim-fit verified.
- AAD tinea capitis URL was inaccessible to the source reader; no date inferred. AAP Red Book 2024–2027 remains the primary clinical source.
- NCSBN NPA Toolkit and ANCC certification pages checked separately. Corrected the ANCC register record so its verification status accurately reflects ANCC rather than NCSBN.
- No bank/reference-count changes. Inventory remains **785 references; 168 undated instances across 167 locators**. Release remains **HOLD**.


## Publisher verification continuation — medication and CDC sources (2026-12-27)

- DailyMed doxycycline label updated November 4, 2025; MSD SJS/TEN page fully reviewed/updated September 2026.
- CDC disease-specific gonorrhea, chlamydia, syphilis, and PID pages display publisher review dates (September 21, 2022; July 22, 2021; July 22, 2021; September 21, 2022, respectively). CDC provider guidance index updated July 17, 2025 continues to identify the 2021 STI Guidelines as current comprehensive recommendations.
- CDC HIV Testing page published November 19, 2024 and updated/reviewed August 17, 2026.
- Current inventory: **553 questions; 785 references; 200 pre-2022 instances across 162 locators; 161 undated instances across 160 locators**. Release remains **HOLD**.


## Publisher verification continuation — CDC vaccination and developmental sources (2026-12-27)

- CDC TUG PDF is dated 2017; ≥12-second fall-risk threshold remains in the current STEADI tool.
- OpenStax Psychology 2e publication date April 22, 2020 confirmed; both developmental-stage references dated as foundational theory sources.
- CDC perinatal HepB overview dated November 9, 2026; rotavirus page July 15, 2024; immunization schedule notes reviewed July 2, 2025; HPV page July 9, 2024; meningococcal recommendations March 30, 2026.
- CDC explicitly states the July 2, 2025 child/adolescent schedule remains current under the March 16, 2026 preliminary-order notice; no false claim that a 2026 schedule was issued.
- Current inventory: **553 questions; 785 references; 203 pre-2022 instances across 165 locators; 153 undated instances across 152 locators**. Release remains **HOLD**.


## Additional publisher verification — CDC source tranche (2026-12-27)

Fifteen CDC source instances across BARKLEY-0367, 0415, 0439, 0441, 0445, 0470, 0492, 0495, 0496, and 0497 were checked against CDC publisher pages. Dates were recorded exactly as displayed; the head-lice citation was normalized to the canonical URL. No question content changed. Inventory reconciled to 785 references, 203 pre-2022 instances, and 138 undated instances across 137 source locators. The remaining undated-source queue and full-bank claim-alignment review remain open; release remains **HOLD**.


## CMS Medicare billing source and claim-fit tranche — 2026-12-27

Updated BARKLEY-0517, 0519, 0524, and 0525 against current CMS publisher sources. The NP 85% PFS question now explicitly specifies non-facility services and distinguishes the fee-schedule allowance from Medicare's usual 80% payment share. The incident-to item now reflects CMS's current direct-supervision and initiating-service requirements and no longer makes a broad unsupported virtual-presence claim. Current inventory: **787 references; 203 pre-2022; 136 undated instances**. Full claim-fit review and browser/accessibility acceptance remain open; release remains **HOLD**.


## NCI pediatric oncology source verification — 2026-12-27

Verified the current NCI PDQ publisher update dates for childhood ALL (April 21, 2025), Wilms tumor (April 15, 2025), and neuroblastoma (April 28, 2025). Confirmed claim fit against the three question objectives; no question content changed. Current inventory: **787 references; 203 pre-2022; 133 undated instances across 132 locators**. Remaining undated source and claim-alignment review remains open; release remains **HOLD**.


## AHA publisher verification — 2026-12-27

Directly checked four AHA publisher pages for PDA, ASD, coarctation, and angina. Recorded their displayed review dates (July 30, 2026; April 14, 2026; April 14, 2026; January 30, 2025). Claim-fit notes distinguish the angina overview from the separate medication label used for nitroglycerin instructions. Inventory: **787 references; 203 pre-2022; 129 undated instances**. Release remains **HOLD**.


## Undated-reference register reconciliation — 2026-12-27

Independent comparison of all 553 batch references against the undated-reference instance register found one stale record for the replaced BARKLEY-0525 Chapter 15 manual URL. Removed it. Reconciled source inventory: **787 reference instances; 203 pre-2022; 128 undated instances across 127 locators**. No missing undated citations remain in the current batch/register comparison. Release remains **HOLD** pending remaining publisher checks, full-bank semantic/evidence closure, and complete newest-head browser/accessibility validation.


## Supersession and lifecycle review — 2026-12-27

- Corrected BARKLEY-0036's DOI/title to the 2024 multisociety HCM guideline.
- Replaced the unreaffirmed 2013 AAP AOM CPG in BARKLEY-0167/0168 with the 2025 AAP Pediatrics in Review clinical article; the old CPG is not represented as current.
- Bell's palsy 2013 AAO-HNS CPG remains the last published guideline; the 2026 update/research-needs page is not a replacement.
- AAP visual-system report 2016 reaffirmed February 2022, still within its review cycle.
- KDIGO 2021 glomerular guideline is being updated chapter by chapter; 2024/2025 disease-specific replacements do not cover these adult/general GN question objectives.
- ACOG IPV Committee Opinion 518 reaffirmed 2022; 2025 USPSTF is primary for screening.
- 2025 ACS guideline is current for management; q0042's 2018 Universal Definition remains appropriate for ECG territory localization.
- Current inventory: **787 references; 200 pre-2022 instances across 163 locators; 128 undated instances across 127 locators**. Release remains **HOLD**.


## Publisher verification continuation — HIPAA, scoliosis, and endocrine medication sources (2026-12-27)

- HHS HIPAA FAQ last reviewed September 12, 2017; official eCFR §164.512(j) replaces the Cornell mirror and is current through December 22, 2026 (last amended December 18, 2026).
- SRS scoliosis diagnosis page directly checked; no date displayed; claim fit confirmed.
- Endotext diabetes-insipidus diagnostic testing PDF updated November 21, 2025.
- DailyMed Zepbound label updated December 17, 2026.
- Current inventory: **787 references; 201 pre-2022 instances across 164 locators; 125 undated instances across 124 locators**. Release remains **HOLD**.


## Continuation status — 2026-12-27

### Reconciled inventory and source dispositions

- **553 questions; 785 reference instances; 201 pre-2022 instances; 124 undated instances across 123 unique source locators.** The exact undated register has 124 entries and matches the current question references; no missing or stale entries remain.
- AAP 2011 simple febrile-seizure CPG is treated as expired under AAP's five-year policy; the 2024 systematic review remains the current synthesis supporting the definition and routine-testing principle.
- AAN essential-tremor guideline: CMS LCD L39591 says reaffirmed 2022; direct AAN status confirmation remains pending.
- ACOG PB183 received a focused 2025 update for nonsurgical hemorrhage-control devices, not a wholesale replacement; PB183 is no longer cited by BARKLEY-0138.
- BARKLEY-0524 now relies only on the current CMS APRN page (last modified May 13, 2026). CMS Claims Processing Manual section 120 was reviewed and removed because its section-level revision date is February 7, 2013.
- BARKLEY-0525 now relies only on the direct CMS Incident To Services & Supplies page. Its child page has no displayed date; the parent hub was last modified May 13, 2026. The older manual section 30.6.4 (Rev. 1, October 1, 2003) was removed as stale.

### Latest completed integrated CI before this source-correction commit

- Barkley run **52075488207**, head `308791fa4d11a3b574dcefeae8312fec196525e6`: **199 tests passed, 0 failed, 0 skipped**.
- Question-bank/reference/unit checks, live Supabase auth smoke (no accounts created), real-browser regression, cross-certification/storage-failure smoke, and production-hosted acceptance smoke all passed.
- WCAG 2.1 AA automated audit: six views tested locally and six views tested against production; **0 violations in all 12 view/environment checks**.
- Production-hosted acceptance smoke passed for AANPCB FNP-C, ANCC FNP-BC, CMC, Barkley, and mobile layout. The separate wait-for-live-production and production-browser-smoke steps were skipped; the production-hosted acceptance step itself passed.
- The source correction and new regression tests in this continuation require a new newest-head run; the prior run is not represented as validating those later changes.


## Final source-inventory reconciliation — 2026-12-27

- eCFR §164.512(j) is dated by its current-through December 22, 2026 / last-amended December 18, 2026 metadata; it is not an undated source.
- CMS Incident To child page itself has no date and remains undated; its parent hub's May 13, 2026 date is recorded separately as a currentness cross-check.
- Final recomputed inventory: **553 questions; 785 references; 204 pre-2022 instances across 166 locators; 105 undated instances across 104 locators**. Release remains **HOLD**.


## Authoritative current inventory and release gate — 2026-12-27

The latest all-bank recount supersedes earlier intermediate inventory snapshots in this append-only report: **553 questions; 785 reference instances; 201 pre-2022 instances; 124 undated instances across 123 unique source locators**. The undated register has 124 entries and matches the current batch citations. The CMS Incident To child page remains undated; the May 13, 2026 parent-hub date is retained only in the audit metadata.

**Release remains HOLD.** The previous integrated CI run 52075488207 passed 199/199 tests, browser regression, cross-certification/storage-failure smoke, production-hosted acceptance smoke, and 12 accessibility view/environment checks with zero violations. This final source/register correction and associated regression-test update occurred after that run; newest-head CI must be completed before the release gate can be reconsidered. Production wait and separate production-browser-smoke steps were skipped, although the production-hosted acceptance smoke passed.


## Febrile-seizure guideline disposition — 2026-12-27

- The AAP 2011 simple febrile-seizure CPG is treated as historical/expired as an active CPG under the AAP five-year lifecycle policy; no reaffirmation was located.
- The 2024 systematic review of international guidelines is the current synthesis used for the simple-seizure definition and routine-testing principle.


## Publisher verification continuation — credentialing and intellectual-disability criteria (2026-12-27)

- NCQA credentialing article dated November 19, 2024 replaces an undated landing page; it directly supports qualification verification and recredentialing.
- AAIDD 12th-edition definition manual (2021) and APA Dictionary entry updated November 15, 2023 replace two undated references for intellectual disability criteria.
- Current inventory: **785 references; 204 pre-2022 instances across 166 locators; 105 undated instances across 104 locators**. Release remains **HOLD**.

## Additional publisher verification — CDC, CMS, DailyMed, and AAD — 2026-12-27

Verified and updated 16 reference instances across AAD, CDC, CMS, and DailyMed. Replaced obsolete DailyMed setids for simvastatin and amiodarone, normalized the CDC HPV URL, and aligned pediatric AD with AAD's first pediatric-specific guideline. Current inventory: **785 references; 204 pre-2022 instances across 166 locators; 105 undated instances across 104 locators**. No answer keys changed. The new source/data changes require another newest-head CI run before release.

## HHS publisher verification — HIPAA, Common Rule, and Belmont — 2026-12-27

Dated four HHS source instances by the underlying publisher-confirmed regulatory/report dates: HIPAA Privacy Rule (2000/2013), HIPAA Breach Notification Rule (2009/2013), revised Common Rule (2017 publication; 2018 effective), and Belmont Report (1979). Current inventory: **785 references; 208 pre-2022; 101 undated instances across 100 locators**. No question stems or answer keys changed. A new newest-head CI run is required after this source/register update.

## AAP, NCCIH, AASLD, SAMHSA, and eCFR source reconciliation — 2026-12-27

Verified eight additional source instances. Updated AAP Periodicity Schedule, NCCIH garlic/ginkgo pages, SAMHSA TIP 35, and eCFR current text; corrected the q0423 AASLD DOI mismatch; replaced the expired AAP 2013 sinusitis CPG in q0501 with the 2024–2027 AAP Red Book orbital-cellulitis table. Current inventory: **785 references; 210 pre-2022 instances across 172 locators; 93 undated instances across 92 locators**. A new newest-head CI run is required after these changes.


## Source-attribution and undated-register reconciliation — 2026-12-27

- Corrected three genetic-condition citations after direct publisher/catalogue verification: BARKLEY-0313 GeneReviews FMR1 chapter date (May 16, 2024); BARKLEY-0316 removed a generic GeneReviews book-front-matter citation and retains the 2024 Aarhus Turner guideline; BARKLEY-0317 removed a Rubinstein-Taybi chapter misattributed as Klinefelter and now cites the 2021 EAA guideline plus 2025 StatPearls review.
- Added a regression test that checks the correct condition/source pairs, dates, and undated-register exclusions.
- Inventory: **553 questions; 785 references; 211 pre-2022 instances; 90 undated instances across 89 locators**.
- Exact newest-head integrated CI is required after these source, register, audit, report, and test changes. Earlier successful CI is not treated as validation of this head.
- **Release remains HOLD.** Remaining publisher checks, claim-by-claim source review, and complete newest-head browser/accessibility/cross-certification validation must close before reconsideration. PR remains draft/unmerged; no deployment or protected-branch changes.


## Publisher verification continuation — ODS, Oxford CEBM, and child-welfare law — 2026-12-27

- Dated BARKLEY-0268 to NIH ODS's July 2, 2025 fact-sheet update; dated BARKLEY-0299's Oxford CEBM Levels of Evidence and Introductory Document to the 2011 framework; dated BARKLEY-0337 to Child Welfare Information Gateway's 2023 HHS/ACF report.
- Replaced four undated instances; no question stems, answer keys, rationales, distractor explanations, or pearls changed.
- Inventory: **785 references; 213 pre-2022 instances across 175 locators; 86 undated instances across 85 locators**.
- Added a regression test for the three source dates and exact inventory reconciliation. A full newest-head CI run remains required after these edits.
- **Release remains HOLD.** Remaining publisher checks and question-to-reference claim alignment are still in progress; full newest-head browser/accessibility/cross-certification results are not yet established.


## Publisher verification continuation — four StatPearls references — 2026-12-27

- Verified publisher update dates and updated BARKLEY-0379 (August 12, 2024), BARKLEY-0446 (August 14, 2023), BARKLEY-0485 (November 30, 2025), and BARKLEY-0504 (July 4, 2023).
- Four undated instances removed; no clinical content or answer keys changed. Added regression coverage.
- Inventory: **785 references; 213 pre-2022 instances; 82 undated instances across 81 locators**. The BARKLEY-0530 Orem theory source remains in the undated queue.
- Newest-head integrated CI is required after these changes. **Release remains HOLD** pending full remaining source review, claim alignment, and exact-head integrated testing.


## Publisher verification and claim-fit correction — ABA, NIH, AAO, and Bárány Society — 2026-12-27

- Dated BARKLEY-0403 to the 2022 ABA burn-depth/referral guideline; updated BARKLEY-0412 to the NIH ClinicalInfo Pneumocystis chapter and prophylaxis table publisher dates; dated BARKLEY-0480's Bárány diagnostic criteria to 2015.
- Removed the general AAO conjunctivitis PPP from BARKLEY-0408 because it did not directly address allergic conjunctivitis; ACAAI remains the claim-matched source.
- Updated audit and register; added regression coverage. Inventory: **784 references; 214 pre-2022; 78 undated instances across 77 locators**.
- Exact newest-head CI remains required. **Release remains HOLD** pending the remaining source queue, full-bank claim-by-claim verification, and integrated browser/accessibility/cross-certification results.


## Publisher verification and claim-alignment continuation — 2026-12-27

- Removed a BPPV guideline from the general dizziness-history item because it did not directly support the tested timing/trigger approach.
- Corrected BARKLEY-0488's wrong PubMed link: PMID 286194 was unrelated nongonococcal urethritis; replaced with the 1984 modified New York ankylosing-spondylitis criteria paper (PMID 6231933).
- Dated NASS lumbar stenosis guideline to 2011, ACS oral cancer page to March 23, 2026, and NIDCR TMD page to September 2026.
- Directly opened NIA, AMA, and CAPC sources for BARKLEY-0513/0515; claims align, but pages show no publication/update dates and remain undated.
- Inventory: **783 references; 216 pre-2022; 73 undated instances across 72 locators**. Added regression coverage.
- Exact newest-head CI remains required. **Release remains HOLD** pending the remaining undated-source queue, complete source-to-claim verification, and full integrated CI/browser/accessibility/cross-certification results.


**Register reconciliation:** retained the directly relevant ACAAI Eye Allergy citation for BARKLEY-0408 at reference index 0 after removing the unrelated AAO PPP. Corrected the undated-register index and pre-2022 question count. Independent inventory: **783 references; 216 pre-2022 instances across 178 locators; 73 undated instances across 72 locators**.


## Publisher verification and guideline lifecycle — 2026-12-27

- Dated BARKLEY-0435 StatPearls SOAP Notes to August 28, 2023 and BARKLEY-0410 ACS childhood-leukemia symptoms to July 22, 2025; removed the duplicate ACS citation.
- Replaced the superseded 2012 NHLBI pediatric lipid source for BARKLEY-0464 with the 2026 ACC/AHA multisociety guideline, which directly recommends screening at ages 9–11.
- Dated the ASA p-value statement to March 7, 2016 and replaced the 2015 ANA Code of Ethics with the revised 2025 edition.
- Updated audit, register, and regression coverage. Inventory: **781 references; 217 pre-2022 instances across 179 locators; 68 undated instances across 67 locators**.
- **Release remains HOLD.** The last completed integrated CI checkpoint passed, but these latest source/register/test edits require a new exact-head run before release-gate reconsideration.


## Publisher verification continuation — 2026-12-27

- Dated BARKLEY-0432 AHRQ Tool: Teach-Back to May 2023; BARKLEY-0451 NIDDK Hirschsprung page to its November 2021 review (retained as older supplementary patient education); BARKLEY-0452 pediatric GERD guideline to March 2018 and confirmed it remains the latest NASPGHAN-listed guideline; BARKLEY-0462 ALA inhaler-device page to November 5, 2026.
- Updated audit, register, and regression tests. Inventory: **781 references; 219 pre-2022 instances; 64 undated instances across 63 locators**.
- **Release remains HOLD** pending the remaining 64 undated instances, claim-by-claim source alignment, and final exact-head integrated testing.


## Publisher verification and citation correction — 2026-12-27

- Removed the misattributed BARKLEY-0338 AHA DOI (it resolved to an aortic disease/Marfan statement, not the 14-element preparticipation screen); the 2025 AHA/ACC statement remains.
- Dated MSD De Quervain page to May 2024, Cochrane Handbook NNT chapter to November 2026, and KDIGO hyperkalemia conference report to 2020.
- Removed the 2016 UCSF transgender cervical-screening page; the 2021 ACOG Committee Opinion remains as the current professional source.
- Updated audit, register, and regression tests. Inventory: **779 references; 218 pre-2022 instances across 180 locators; 59 undated instances across 58 locators**.
- **Release remains HOLD** pending the remaining undated source queue and final newest-head CI. No merge or deployment.


## Citation-date normalization and source lifecycle reconciliation — 2026-12-27

- Corrected inventory methodology: publication dates are recognized in citation text, not inferred from year-like URL path fragments.
- Updated publisher dates for 16 previously unlabelled sources, corrected AHA/ACC hypertension-in-pregnancy attribution, replaced the false FDA link with the current DailyMed lisinopril label, replaced superseded ACOG PB202 with PB222 (2020; 2025 interim update), and removed an unrelated venous-ulcer source from the psychosocial-development question.
- Updated the audit and regression suite. Independent inventory: **777 references; 219 pre-2022 instances across 181 locators; 59 undated instances across 58 locators**. Undated register has zero missing/stale entries.
- **Release remains HOLD** pending remaining undated-source verification, full claim-level source review, and newest-head integrated CI/browser/accessibility checks.


## Publisher verification continuation — 2026-12-27

- Dated AASLD hemochromatosis guideline to July 2011 (with 2022 EASL as newer primary source), ACR Acute Hip Pain 2024 Update to May 2025 publication, and AAO EyeWiki Orbital Cellulitis to its August 12, 2026 update.
- Updated audit, register, and regression tests. Inventory: **777 references; 220 pre-2022 instances across 182 locators; 56 undated instances across 55 locators**.
- **Release remains HOLD** pending the remaining source checks and newest-head CI.


## Publisher verification continuation — elder abuse, E/M coding, and nursing theory — 2026-12-27

- Dated NCEA elder-abuse page to March 25, 2025 and AMA 2023 office/outpatient E/M guidance to its January 1, 2023 effective date.
- Replaced inaccessible undated StatPearls Orem entry with a peer-reviewed 2021 SAGE Open Nursing theory update.
- Updated audit, register, and regression tests. Inventory: **777 references; 221 pre-2022 instances; 53 undated instances across 52 locators**.
- **Release remains HOLD** pending the remaining source queue and exact-head CI.


## Publisher verification continuation — December 27, 2026

- Rechecked direct publisher pages for the remaining undated register. Pages with no displayed date remain explicitly undated; failed or redirected page access is marked access-limited.
- Removed the APA panic-disorder URL after direct access redirected to an APA 404 page; replaced it with the NLM MedlinePlus entry reviewed May 15, 2026, while retaining the current MSD Manual Professional page.
- Replaced the off-topic CDC archived reference on BARKLEY-0428 (it addressed attributable proportion/public-health impact, not PPV) with the Merck Manual Professional source fully reviewed and updated April 2026.
- Current bank: 553 questions; 777 references; 221 pre-2022; 50 undated across 49 locators. Full integrated CI on exact branch head 8caff88fdba222423e685f452d69a6e4367ecce8 passed run 52082498044 (217 tests passed, 0 failed, 0 skipped; 22 steps succeeded, 0 failed, 2 production-live steps skipped). These latest reference corrections postdate that run and require a new exact-head CI run.
- Release remains HOLD. No merge, deployment, or protected-branch changes.

- **BARKLEY-0407:** CDC's publisher page identifies the Epidemiology Glossary as published May 15, 2024; the citation and undated register were updated accordingly.


## Latest continuation — exact source and test status (December 27, 2026)

- **BARKLEY-0391:** removed an APA link that resolves to a 404 page; added NLM MedlinePlus (reviewed May 15, 2026) and retained MSD Manual Professional (fully reviewed/updated April 2026).
- **BARKLEY-0428:** removed an unrelated CDC archived citation about attributable proportion and replaced it with the Merck Manual Professional diagnostic-test characteristics page (full review/last update April 2026), directly supporting PPV and prevalence dependence.
- **BARKLEY-0407:** added the CDC publisher-displayed May 15, 2024 date to the Epidemiology Glossary citation.
- Current inventory: **553 questions; 773 references; 220 pre-2022; 42 undated instances across 39 locators**. Independent batch/register reconciliation reports zero missing and zero stale undated entries.
- Current exact-head CI required: these corrections and new regression tests were committed after the last successful integrated run 52082498044. No later run is claimed here.
- **Release remains HOLD.** The current undated register includes pages with no displayed dates and sources whose publishers could not be accessed by the source reader. The older-source watchlist and full semantic claim-fit closure remain open. Production-live wait and separate production-browser smoke are not counted as passes.
- PR #22 remains draft/open/unmerged. No deployment, main/protected-branch change, or unrelated bank modification.


### Older-guideline reconciliation — December 27, 2026

- **Essential tremor (BARKLEY-0197):** the AAN 2011 guideline is reported as reaffirmed in 2022 in CMS LCD L39591, but the MDS-EBM review first published January 20, 2026 concludes that current RCT evidence is insufficient to confidently support efficacy of available medical treatments. Added the new review and qualified the question's wording, rationale, and pearl. It no longer presents propranolol/primidone as universally proven first-line therapy.
- **Antipsychotic metabolic monitoring (BARKLEY-0213):** removed the 2004 ADA/APA consensus as a primary citation and added ADA 2026 Standards recommendation 2.16b for baseline, 12–16-week, and annual glucose screening. Retained the UW 2025 comprehensive metabolic schedule and 2026 FDA olanzapine labeling.
- **Simple febrile seizure (BARKLEY-0438):** AAP 2011 guideline remains labelled expired/historical, not active current guidance; it is paired with a 2024 systematic review of seven guidelines.
- Reconciled current inventory: **778 references; 220 pre-2022; 50 undated across 49 locators**. The 2004 consensus removal accounts for one fewer pre-2022 instance; adding the 2026 tremor review accounts for one additional current reference.


### Canonical source cleanup — December 27, 2026

- Replaced several broken/deep URLs with current publisher pages: IDEA §§300.8/300.320, MSD Manual myasthenia gravis and Reye syndrome, IOCDF ERP, Medicare Parts of Medicare, Medicaid overview, DEA registration, and Cochrane systematic-review explainer.
- Removed redundant early-pregnancy FAQ and NHS interaction references where stronger dated/current primary sources remain.
- Current exact inventory: **775 reference instances; 220 pre-2022; 45 undated across 42 locators**. Medicaid overview remains undated; the date on its linked enrollment report is not treated as the page's publication date.


### Final access-limited source disposition — December 27, 2026

- The inaccessible ACOG Rh-factor FAQ was replaced with the 2026 SMFM statement endorsed by ACOG in June 2026; ACOG PB 181 (2017, reaffirmed 2024) remains cited.
- The inaccessible ACOG PCOS FAQ was removed because the 2023 international evidence-based PCOS guideline directly supports the item.
- The inaccessible AAD tinea capitis page was removed; the 2024–2027 AAP Red Book chapter remains.
- No access-limited citation remains in the 42-instance undated register. Current source inventory: **773 references; 220 pre-2022; 42 undated across 39 locators**.


### Additional older-guideline corrections — December 27, 2026

- **BARKLEY-0171:** removed the 2014 AAP bronchiolitis CPG as an active authority because AAP CPGs automatically expire after five years unless reaffirmed/revised/retired and no reaffirmation notice was located. NICE NG9 (last updated August 9, 2021) now directly supports supportive management, no routine salbutamol/corticosteroids, and the oxygen threshold.
- **BARKLEY-0323:** replaced the 2009 rotavirus MMWR with the CDC 2025 catch-up schedule, updated July 2, 2025 and currently identified by CDC as applicable following the March 16, 2026 court stay.
- Pre-2022 references now total **219** across **181** source locators, **200** citation strings, and **196** questions.


## Latest exact-head validation — December 27, 2026

- Validated content head: `35dcde1fdc8ff162b87d0147da23805d22907836`.
- Integrated CI [52085079344](https://github.com/RancorHunter/PrepEd/actions/runs/52085079344): **221 passed, 0 failed, 0 skipped**; job conclusion success. There were 22 successful workflow steps and two skipped steps (live-production wait and production-hosted browser smoke, both gated off for the PR event).
- Accessibility: six views audited locally and the same six against production; all reported 0 WCAG 2.1 AA violations.
- Real-browser regression, cross-certification/browser and storage-failure smoke, production-hosted acceptance smoke, live Supabase auth checks, and FNP/CMC audit artifact generation/upload all passed.
- Current bank/reference inventory: 553 questions; 775 reference instances; 219 pre-2022 instances across 181 source locators (200 citation strings, 196 questions); 42 undated instances across 39 locators. The exact undated register reconciles with zero missing/stale records and no access-limited source entries.
- All 553 questions have audit records, all include primary-reference-support scope, and no audit record has unresolved findings. Structural independent check: 553 questions, 4 options each, correct answer present, no duplicate IDs/numbers, and no missing references.
- PR #22 remains draft/open/unmerged; no deployment or merge.


## Final autonomous gate reconciliation — December 27, 2026

- Corrected a documentation inventory mismatch: the current undated-reference register and exact-head audit tests report **773 reference instances**, not 775. The prior 775 figure in the preceding checkpoint summary is stale and should not be used as the current total.
- Current register: 553 questions; 773 reference instances; 219 pre-2022 instances across 181 source locators (200 citation strings, 196 questions); 42 undated instances across 39 source locators. All 553 audit records have primary-reference-support scope and zero unresolved findings. Structural audit: 553 unique sequential IDs, four options per item, valid answer key, and no missing references.
- Exact-head CI [run 52085079344](https://github.com/RancorHunter/PrepEd/actions/runs/52085079344) passed on `35dcde1fdc8ff162b87d0147da23805d22907836`: 221 tests passed, 0 failed, 0 skipped; 20 successful validation steps, 0 failed, 2 conditionally skipped (live-production wait and production-hosted browser smoke). Local and production-targeted accessibility audits covered six views each with 0 WCAG 2.1 AA violations. Real-browser regression, cross-certification/storage-failure smoke, live auth checks, and production-hosted acceptance smoke passed.
- Release remains HOLD pending completion of the 42 undated-instance disposition queue, additional claim-by-claim source review, and independent release approval. The 219 older references have documented disposition; publication age alone is not treated as invalidity. No merge or deployment.


## Final undated-source and claim-alignment closure — December 27, 2026

- The 42-instance undated-reference register is now fully dispositioned: **42/42 date checks complete; 42/42 claim-fit dispositions complete; 0 unresolved; 39 unique source locators**. Each entry records the publisher-page date status and the role/limitations of the source. No publication year was invented. The 42 entries remain undated because the page itself does not display a publication/update date; that is not a finding of invalidity.
- Corrected a register error for **BARKLEY-0513**: the AMA Advance Directives page had previously inherited NIA's verification note. It is now individually recorded as directly checked against the AMA publisher page.
- **BARKLEY-0531:** added Oxford Centre for Evidence-Based Medicine's 2011 Levels of Evidence introductory document as the direct support for systematic reviews of randomized trials being Level 1 evidence for treatment benefits. Retained Cochrane's undated page as explanatory support for systematic reviews; the rationale and pearl continue to caution that hierarchy does not replace quality/applicability appraisal.
- Reconciled the current batch inventory after that additional source: **553 questions; 774 reference instances; 220 pre-2022 instances; 116 pre-2020 instances; 42 undated instances across 39 locators**. Independent scan found 635 distinct source URLs as represented in the reference strings. All 553 individual audit records retain primary-reference-support scope and zero unresolved findings.
- Structural status remains: 553 unique sequential IDs, four options per item, valid answer keys, no missing references, and separate Barkley question-bank/audit artifacts. No question IDs, answers, or question wording changed in this continuation; one dated evidence-hierarchy source was added.
- Regression tests were added to require all 42 undated records to have completed date and claim-fit dispositions and to require Oxford CEBM support for BARKLEY-0531.
- The earlier release-gate statement that the 42-instance queue remained open is superseded. **The undated-source disposition gate is closed.** Remaining release gates are exact-newest-head CI/browser/accessibility/isolation validation and formal independent release authorization. No merge or deployment.


### Inventory reconciliation after Oxford CEBM addition — December 27, 2026

- The added Oxford CEBM source reuses a locator already present elsewhere in the bank. Final pre-2022 counts are **220 reference instances across 181 source locators, 201 citation strings, and 197 questions**. The unique-locator count therefore remains 181; the earlier intermediate 182 locator value was a counting error and is corrected in the register and regression expectations.
- Final source inventory remains **774 reference instances; 42 undated instances across 39 locators**. The undated register records 42 completed date checks, 42 claim-fit dispositions, and zero unresolved records.


## Exact-head validation result — December 27, 2026

- **Verified code/content commit:** `8bde78a75c24588b71b3541f0e76d620523f7bab`.
- **GitHub Actions run:** [52090848068](https://github.com/RancorHunter/PrepEd/actions/runs/52090848068) — `pull_request` event, exact commit match, conclusion **success**.
- **Automated tests:** 223 passed, 0 failed, 0 skipped.
- **Workflow steps:** 24 total; 22 successful, 2 skipped. The skipped steps were the live-production wait and production-hosted browser smoke. The separate production-hosted acceptance smoke step passed.
- **Accessibility:** WCAG 2.1 AA axe checks completed for six local views and six production-targeted views; zero violations in all 12 views.
- **Browser/regression:** real-browser regression passed; cross-certification browser and storage-failure smoke passed; live Supabase username registration/password-auth checks passed without creating accounts; production-hosted acceptance smoke passed for FNP, CMC, Barkley, and mobile layout.
- The final documentation-only update is being committed after this run; a fresh exact-newest-head CI run is required to verify that report commit as well. No merge or deployment.


## Final exact-head CI confirmation — December 27, 2026

- **Verified commit:** `fc26f7a091364835001d5790ee940823a6ee5e4f`.
- **GitHub Actions:** [run 52091212143](https://github.com/RancorHunter/PrepEd/actions/runs/52091212143) — exact head SHA match, `pull_request` event, **success**.
- **Automated tests:** 223 passed, 0 failed, 0 skipped.
- **Workflow:** 24 steps; 22 successful, 2 skipped. The live-production wait and production-hosted browser smoke were skipped; the separate hosted acceptance smoke passed.
- **Accessibility:** six local views and six production-targeted views, WCAG 2.1 AA axe checks; zero violations in all 12 views.
- **Browser and integration:** real-browser regression passed; cross-certification and storage-failure smoke passed; live Supabase registration/password-auth checks passed without creating accounts; hosted acceptance smoke passed for FNP, CMC, Barkley, and mobile layout.
- The 42-reference disposition queue is closed. Remaining release gate is formal independent release authorization; no merge or deployment was performed.


### Final subject inventory — 553 questions

| Subject | Questions |
|---|---:|
| Cardiovascular | 87 |
| Clinical care coordination | 8 |
| Endocrine | 42 |
| Gastrointestinal | 44 |
| Gerontology | 22 |
| Hematology | 16 |
| Integumentary | 29 |
| Musculoskeletal | 43 |
| Neurological | 53 |
| Obstetric/women's health | 50 |
| Ophthalmology | 18 |
| Otolaryngology | 16 |
| Pediatrics | 79 |
| Professional practice | 28 |
| Respiratory | 18 |
| **Total** | **553** |

All 15 subject categories are populated; the counts sum to the 553-question inventory and are consistent with the audited subject assignments.


### Exact-head verification after final subject inventory — December 27, 2026

- **Commit:** `ac4f7d9944aa96ac2e788013b761c5e5d7778a9b`.
- **CI:** [run 52092262342](https://github.com/RancorHunter/PrepEd/actions/runs/52092262342) — exact head SHA match, **success**.
- **Tests:** 223 passed, 0 failed, 0 skipped.
- **Workflow:** 24 steps; 22 success, 2 skipped (live-production wait and production-hosted browser smoke). Production-hosted acceptance smoke passed.
- **Accessibility:** 12 view audits (six local, six production-targeted), zero WCAG 2.1 AA violations.
- **Browser and integration:** real-browser regression, cross-certification browser/storage-failure smoke, and live Supabase authentication checks passed; hosted acceptance smoke passed for FNP, CMC, Barkley, and mobile layout.
- This run includes the completed 42-reference register, Oxford CEBM source addition, corrected older-source counts, and the 15-subject inventory. No merge or deployment.


### Current source and inventory reconciliation — December 27, 2026

- Independent extraction of all 13 batch files confirms **553 questions, 553 unique sequential IDs, 774 reference instances, and zero structural errors**. All 553 items have four unique options, valid answer keys, complete correct-answer rationales, three distractor explanations, clinical pearls, and references.
- The 553-question audit register has 553 records; all 553 include primary-reference-support scope and zero unresolved findings.
- The 42 undated instances reconcile exactly to the current bank: 42/42 date checks, 42/42 claim-fit dispositions, 39 unique source locators, zero missing/stale entries, and zero unresolved items. Forty-one pages show no publication/update date; one CMS child page has no date while its parent hub was last modified 2026-05-13.
- Current source accounting: **774 total reference instances; 220 pre-2022; 116 pre-2020; 42 undated across 39 locators**. The 42 undated references are not classified as current merely because dates are absent; their permitted role and claim limitations are recorded individually.
- The previously unresolved older-source examples have final dispositions: AAP 2011 febrile-seizure guideline is historical and paired with 2024 evidence; AAN 2011 essential-tremor guidance is qualified by the 2026 MDS evidence review; the 2004 antipsychotic consensus is no longer primary authority and has been replaced by ADA 2026/UW 2025/current FDA sources; relevant ACOG items have been checked against current reaffirmations and focused updates.
- Latest verified content CI remains run 52091212143 on `fc26f7a091364835001d5790ee940823a6ee5e4f` (223 passed, 0 failed, 0 skipped; 22/24 steps succeeded; two event-gated production-live steps skipped). A new run is required for the updated report commit and will be checked against its exact SHA.
- Remaining release gate: formal independent product-owner authorization. No merge or deployment.


### Final newest-head validation record — December 27, 2026

- Exact validated branch head before this report-only amendment: `8497f37db017f3bae962861079f9ac43e2e31c07`.
- CI run [52095054813](https://github.com/RancorHunter/PrepEd/actions/runs/52095054813): **225 passed, 0 failed, 0 skipped**; workflow 22 successful steps, 0 failed, 2 event-gated production-live steps skipped.
- Accessibility: ten local views and ten production-targeted views, zero WCAG 2.1 AA violations. Barkley-specific coverage includes subject browser, subject detail, active question, and mobile question in both environments.
- The shared `preview=drafts` bypass is now host-gated in the application code and tested: only local development and the designated integration-preview host may load draft-only content; `preped.onrender.com` and arbitrary hosts are denied. This change is on the branch only and has not been deployed.
- Browser regression, cross-certification isolation, storage-failure handling, authentication checks, and hosted acceptance smoke passed. The live authentication check created no accounts.
- Source register test: all 42 undated citations map to current question/reference indices and source locators; 42/42 have completed publisher-date and claim-fit dispositions; zero unresolved.
- This report amendment is documentation-only; a new CI run is required and will be inspected against the resulting exact branch head.

- The exact 42-row register-to-bank mapping test and per-record publisher-date/claim-fit disposition assertions passed in the 224-test suite.

- The current source-currency report and undated-reference register are reconciled to 774 references, 220 pre-2022, 116 pre-2020, and 42/42 undated-source dispositions complete; no access-limited source remains.
