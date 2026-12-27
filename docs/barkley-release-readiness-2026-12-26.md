# Barkley Prep — Internal Release Readiness

**Assessment date:** 2026-12-27  
**Repository:** RancorHunter/PrepEd  
**Development branch:** audit/barkley-subject-classification  
**Pull request:** [#22](https://github.com/RancorHunter/PrepEd/pull/22)  
**Starting branch head for this continuation:** ac4f7d9944aa96ac2e788013b761c5e5d7778a9b  
**Validated code/test head:** 7c20826f0d4bf422832ec0482a176af5aea26908  
**Question bank:** data/barkley/batches/batch-01.json through batch-13.json  
**Audit register:** data/barkley/clinical-review/audit-register.json

## Decision

**Internal audit status: complete. Release status: HOLD pending formal independent product-owner authorization.**

The current 553-question bank has complete question-level audit coverage, completed source-currency dispositions, and no unresolved audit findings. The 42 undated reference instances have individual publisher-date and claim-fit decisions. Structural, content, browser, accessibility, cross-certification, storage-failure, authentication, and CI checks pass on the validated code/test head.

PR #22 remains draft and unmerged. No merge, deployment, production-data change, or protected-branch modification was performed.

## Question-bank integrity and clinical audit

- **553 questions** across 13 batches.
- **553 unique sequential IDs**, BARKLEY-0001 through BARKLEY-0553.
- **15 populated taxonomy subjects**; current subject counts are recorded in docs/barkley-subject-classification-audit.md.
- Structural audit: **0 errors**, 0 duplicate IDs, 0 duplicate normalized stems, 0 duplicate options, 0 missing references.
- Audit register: **553/553 question records**; 550 corrected and verified, 3 verified without changes; **0 unresolved findings**.
- The 65 documented question-level content/classification corrections and cross-record repairs remain preserved.
- The audit covers each question's clinical objective, answer key, distractor explanations, rationale, clinical pearl, references, subject assignment, and Barkley exam mapping.
- No valid question, ID, answer key, or subject assignment was removed or changed during this final source-disposition and test-hardening continuation.

## Reference inventory and dispositions

Current inventory recomputed from all 13 batches:

| Measure | Final count |
|---|---:|
| Questions | 553 |
| Reference instances | 774 |
| Pre-2022 reference instances | 220 |
| Pre-2020 reference instances | 116 |
| Undated reference instances | 42 |
| Unique undated source locators | 39 |
| Pre-2022 citation strings | 201 |
| Questions containing pre-2022 citations | 197 |
| Pre-2022 source locators | 181 |

### Undated references — closed

- **42/42 publisher-date checks complete.**
- **42/42 claim-fit dispositions complete.**
- **0 unresolved; 0 access-limited.**
- The 42 records map one-to-one to the current bank: zero missing register rows and zero stale rows.
- Forty-one publisher pages display no publication/update date. One CMS Incident To child page has no date; its parent hub's May 13, 2026 last-modified date is recorded separately and is not assigned to the child page.
- No publication date was inferred from access date, a related page, or a parent page.

The source-by-source record is docs/barkley-undated-reference-instance-register-2026-12-26.json. The full locator inventory and evidence dispositions are in docs/barkley-reference-currency-review-2026-12-26.md. Regression tests enforce the exact bank/register mapping and require date, claim-fit, source-disposition, and verification-status fields on every record.

### Older-source dispositions — closed

- **AAP 2011 simple-febrile-seizure guideline:** historical/legacy context only, paired with the 2024 systematic review; not represented as a current AAP guideline.
- **AAN 2011 essential-tremor guideline:** historical context only where useful; paired with the 2026 International Parkinson and Movement Disorder Society evidence review. The question/rationale/pearl do not portray propranolol or primidone as universally proven first-line therapy.
- **Older ACOG obstetric bulletins:** retained only where issuer status and scope support the precise claim; relevant items are paired with current reaffirmations, 2025/2026 focused updates, or newer specialty guidance.
- **2004 ADA/APA antipsychotic metabolic-monitoring consensus:** removed as primary authority for BARKLEY-0213 and replaced with ADA Standards of Care in Diabetes—2026 recommendation 2.16b, the 2025 UW Psychiatry Consultation Line monitoring schedule, and current FDA labeling.
- Other older references have source-locator dispositions recorded in the currency-review report. Age alone is not treated as invalidity.

### Other material source corrections preserved

- CAP: 2026 ATS focused update used only for claims within its scope; 2019 ATS/IDSA recommendations retained where still applicable.
- Preeclampsia: 2025 ACOG interim update added; protein-to-creatinine threshold of 0.30 retained.
- Infective endocarditis: 2015 AHA statement replaced by the 2026 AHA scientific statement.
- TTP: 2020 ISTH diagnostic source retained; treatment source updated with the 2025 focused management update.
- Febrile neutropenia: incorrect IDSA DOI corrected; archived 2010 guidance identified as foundational and the 2018 ASCO/IDSA outpatient guideline retained for triage timing.
- Hypertriglyceridemia: 2021 ACC consensus replaced by the 2026 ACC/AHA multisociety dyslipidemia guideline.
- Polycythemia vera: 2016 WHO classification replaced by 2022 WHO fifth edition and 2022 ICC.
- Bupropion, mirtazapine, and terbinafine: older FDA label PDFs replaced with current DailyMed labeling.
- Hemophilia A: duplicate/misattributed National Hemophilia Foundation citation removed; WFH source retained.
- BARKLEY-0513: AMA Advance Directives publisher note corrected; it no longer inherits the NIA source's verification note.
- BARKLEY-0531: Oxford Centre for Evidence-Based Medicine Levels of Evidence source added for the hierarchy claim; Cochrane remains explanatory support, with a caution that evidence hierarchy does not replace quality/applicability appraisal.

## Application release guard and product boundaries

The shared application now host-gates **CCRN-only** draft preview because CCRN's release statuses intentionally exclude draft questions. The helper allows CCRN draft preview only on localhost, 127.0.0.1, and the designated integration-preview host; production and arbitrary hosts are denied.

The guard is explicitly scoped to CCRN. FNP, CMC, and Barkley preview behavior is preserved and covered by unit assertions. No FNP or CMC bank data, FNP question content, or protected FNP branch was modified. This code change is on the authorized development branches only and has not been deployed.

## Integrated validation

**Validated code/test head:** 7c20826f0d4bf422832ec0482a176af5aea26908  
**GitHub Actions:** [run 52095979547](https://github.com/RancorHunter/PrepEd/actions/runs/52095979547) — exact head match, pull-request event, conclusion **success**.

- Automated tests: **226 passed, 0 failed, 0 skipped**.
- Workflow: **22 successful steps, 0 failed, 2 event-gated steps skipped**.
- The skipped steps were the live-production availability wait and production-hosted browser smoke; they are not counted as passes. The separate production-hosted acceptance smoke passed.
- Accessibility: **10 local views and 10 production-targeted views**, zero WCAG 2.1 AA axe violations. Barkley coverage includes subject browser, subject detail, active question, and mobile question in both environments.
- Real-browser regression passed.
- Cross-certification browser and storage-failure smoke passed.
- Live Supabase username-registration/password-auth checks passed without creating accounts.
- Production-hosted acceptance smoke passed.
- The 42-record source-register reconciliation and disposition assertions passed.
- The draft-preview host-policy tests passed and verify that the CCRN guard does not change FNP/CMC/Barkley preview behavior.

A non-fatal initial local readiness-probe connection retry appeared in the accessibility log; the server started, all 20 accessibility views completed, and every view reported zero violations.

## Remaining release gate

All actionable internal Barkley question-bank, source-currency, undated-reference, claim-alignment, structural, browser, accessibility, isolation, and test work is complete on the validated code/test head.

The remaining gate is **formal independent product-owner/release authorization**. Keep PR #22 draft and unmerged until that authorization is recorded. No merge or deployment is authorized.

## Report amendment

This consolidated report replaces earlier duplicate progress snapshots in this file. The report-only commit is being validated separately by CI; the exact newest-head run will be recorded in the completion message.



## CI runtime-remediation checkpoint — December 27, 2026

The validation, preview, and Pages workflows now use Node 24-compatible action releases: checkout v7, setup-node v7, upload-artifact v7, configure-pages v6, upload-pages-artifact v5, and deploy-pages v5. The exact warning-source analysis and commit list are recorded in `docs/ci-action-runtime-remediation-2026-12-27.md`.

The workflow-configuration head `939d3860720dac45bdd3f459ccf5c4c24ad2ed50` passed pull-request run [52100891463](https://github.com/RancorHunter/PrepEd/actions/runs/52100891463):
- **226 tests passed, 0 failed**.
- **22 workflow steps succeeded; 2 event-gated production wait/browser steps skipped**. The separate production-hosted acceptance smoke passed.
- Both local and production-targeted accessibility audits covered **10 views each**, with **0 WCAG 2.1 AA axe violations**.
- The completed log contained **zero** Node.js 20, `punycode`, or `url.parse()` deprecation warnings.

The report-only remediation record is committed after that exact workflow-configuration checkpoint; CI was automatically triggered again for the updated report head. No question-bank or application code changed in this report amendment. Release remains **HOLD** pending attributable independent product-owner/release authorization. No merge or deployment.
