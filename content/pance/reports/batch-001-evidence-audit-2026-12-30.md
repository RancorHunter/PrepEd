# PANCE Batch 001 — Evidence and Clinical QA Audit

**Audit date:** 2026-12-30  
**Branch:** `feat/pance-question-bank`  
**Source:** `content/pance/batches/batch-001.json`  
**Disposition:** **NOT ACCEPTED — retain as drafts; do not count toward the 1,200-question release inventory.**

## Executive result

- 50 questions present; IDs PANCE-0001–PANCE-0050.
- Structural checks previously passed: valid JSON, exact count, unique IDs, required top-level fields, A–D options, valid answer keys.
- **0/50 evidence-verified; 0/50 release-approved.**
- All 50 fail the individualized-distractor-rationale criterion: the three explanations are generic templates and do not explain the specific clinical reason each option is wrong.
- No independent PA/physician review has occurred. AI review is not a substitute.
- The existing QA overlay calculation is 4/50 pediatric (8%) and 10/50 surgical (20%). This is not the target exam-level balance (12–15% pediatric; 8–10% surgical).
- Ten content domains are represented; EENT, endocrine, hematologic, genitourinary, and professional practice are absent from this batch. This is a coverage gap, not a reason to misclassify existing questions.

## Item-level audit disposition

Every item below remains **draft / evidence check incomplete**. “Reference mismatch” means the cited source does not substantively support the question's tested claim; it is not evidence that the answer key is necessarily wrong.

| IDs | Finding |
|---|---|
| PANCE-0001–0002 | ACS reference is relevant. ECG within 10 minutes is supported by the 2025 ACC/AHA ACS guideline. Aspirin question still needs exact recommendation/dose/context and individualized distractor explanations. |
| PANCE-0003–0005 | Cited ACS guideline does not support HFrEF decompensation, unstable AF cardioversion, or pheochromocytoma evaluation. Replace with condition-specific sources and verify details. |
| PANCE-0006 | GINA 2026 is relevant to ICS-containing asthma treatment; specify an actionable age/severity-appropriate regimen and verify the current preferred strategy. |
| PANCE-0007–0010 | GINA asthma report is not an appropriate primary reference for COPD exacerbation, PE imaging, severe CAP disposition, or tension pneumothorax. PANCE-0007 needs GOLD 2026; remaining items need disease-specific authoritative sources. |
| PANCE-0011–0012 | ACG acute pancreatitis guideline is relevant. Verify fluid strategy, feeding, and the precise evidence-based recommendation wording. |
| PANCE-0013–0015 | Pancreatitis guideline does not support upper-GI-bleed resuscitation, appendicitis workup, or celiac serology. Replace references with topic-specific sources. |
| PANCE-0016 | ACR gout guideline is relevant; verify patient-specific contraindication language and preferred first-line options. |
| PANCE-0017–0020 | Gout guideline is irrelevant to septic arthritis, knee OA, compartment syndrome, and cauda equina. Obtain topic-specific sources; urgent septic joint and cauda equina management require particular safety review. |
| PANCE-0021 | CDC GAS pharyngitis guidance is relevant; verify the pediatric negative rapid-antigen test follow-up and age-specific recommendation. |
| PANCE-0022–0023, 0025 | CDC GAS pharyngitis source is irrelevant to influenza antiviral treatment, cellulitis antibiotic selection, and meningococcal disease. Replace with CDC/IDSA disease-specific sources. |
| PANCE-0024 | USPSTF source is relevant to preventive screening, but the exact age/risk recommendation and current status must be cited directly. |
| PANCE-0026 | 2026 AHA/ASA acute ischemic stroke guideline is relevant to initial imaging; verify the specific imaging recommendation and avoid conflating it with treatment eligibility. |
| PANCE-0027–0030 | Acute ischemic stroke guideline is not a suitable source for SAH evaluation, migraine therapy, Parkinson diagnosis, or simple febrile seizure management. Replace with topic-specific references. |
| PANCE-0031 | VA/DoD MDD guideline is relevant to depression management, but the item tests diagnosis; use a diagnostic standard as well. |
| PANCE-0032–0035 | MDD guideline does not adequately support acute suicide-risk disposition, mania diagnosis, panic attack diagnosis, or alcohol withdrawal treatment. Add condition-specific sources and safety review. |
| PANCE-0036–0038 | KDIGO CKD guidance may support CKD definition, but it is not a sufficient primary source for prerenal AKI or emergency hyperkalemia stabilization. Use AKI and emergency-care references; verify CKD chronicity wording. |
| PANCE-0039–0040 | CKD guideline is not a suitable primary source for ureteral-stone imaging or nephrotic syndrome diagnosis. Replace references. |
| PANCE-0041 | Preeclampsia bulletin does not support ruptured ectopic pregnancy stabilization and surgical evaluation. Replace with ectopic-pregnancy/emergency obstetric guidance. |
| PANCE-0042 | ACOG preeclampsia bulletin is relevant, but its current reaffirmation/status and severe-feature management recommendations must be checked. |
| PANCE-0043 | USPSTF landing page is too broad to establish the exact cervical-screening schedule; the question needs a current, explicit recommendation and must reconcile differing professional guidance. |
| PANCE-0044 | Preeclampsia bulletin is irrelevant to postpartum hemorrhage. Replace with current postpartum-hemorrhage guidance. |
| PANCE-0045 | AAP acute otitis media guideline is unrelated to testicular torsion and is outdated for this claim. Replace with current pediatric/urologic torsion guidance. |
| PANCE-0046–0049 | USPSTF A/B recommendations landing page does not substantiate melanoma biopsy, zoster diagnosis/antiviral timing, atopic dermatitis therapy, or urticaria treatment. Replace with AAD/CDC/AAAAI or other topic-specific sources. |
| PANCE-0050 | CDC GAS pharyngitis guidance is unrelated to necrotizing soft-tissue infection. Replace with current IDSA/surgical infection guidance; ensure immediate source control and empiric antimicrobial wording is precise. |

## Cross-cutting defects

1. **Distractor rationales:** All 150 distractor explanations (three per item) are formulaic placeholders. Rewrite each to explain why that exact option is wrong in this patient's context, including when it could be appropriate.
2. **Reference integrity:** Multiple five-question blocks reuse one source across unrelated diseases. Several citations are plainly mismatched; broad landing pages and “current online guidance” are insufficient. Every question needs direct claim-level support, identifiable title/organization/date, and verified current URL.
3. **Clinical specificity:** Several stems omit decision-critical context (for example, treatment contraindications, severity/risk stratification, pregnancy status, or diagnostic pathway). Clarify before release.
4. **Answer-position pattern:** All 50 correct answers are option A. This is an assessment-quality defect and creates answer-position cueing. Rebalance answer positions without changing clinical correctness.
5. **Blueprint coverage:** This is an exploratory sample, not a blueprint-proportional exam. Five NCCPA content categories are absent.
6. **Overlays:** Pediatric and surgical proportions are outside the desired exam-level ranges in opposite directions. Rebalance across the 300-question exam allocation, not by forcing arbitrary labels.
7. **Duplicates:** IDs are unique within the file, but semantic duplicate screening against the entire PANCE inventory is not documented.
8. **Independent review:** Not performed; all items remain ineligible for release approval.

## Evidence checked during this audit

- 2025 ACC/AHA/ACEP/NAEMSP/SCAI ACS guideline: https://www.jacc.org/doi/10.1016/j.jacc.2024.11.009 — confirms ECG acquisition and interpretation within 10 minutes for suspected ACS.
- GOLD 2026 report, COPD exacerbations: https://goldcopd.org/wp-content/uploads/2026/01/GOLD-REPORT-2026-v1.3-8Dec2025_WMV2.pdf — supports short-acting bronchodilators, systemic corticosteroids for moderate/severe exacerbations, and selective antibiotics including purulent sputum.
- GINA 2026 strategy report: https://ginasthma.org/2026-gina-strategy-report/ — supports ICS-containing asthma treatment; does not support the unrelated pulmonary questions grouped with PANCE-0006.
- 2026 AHA/ASA acute ischemic stroke guideline: https://www.ahajournals.org/doi/10.1161/STR.0000000000000513 — relevant to acute ischemic stroke, not the other neurologic topics grouped with PANCE-0026.

## Required disposition before advancing

Do not create Batch 002 yet. First revise Batch 001 item-by-item:
- replace mismatched or inadequate references with current, direct sources;
- verify every clinical claim, answer, threshold, treatment, contraindication, and disposition;
- rewrite every distractor rationale specifically;
- rebalance answer positions and clarify ambiguous/incomplete stems;
- run semantic duplicate and blueprint/overlay audits;
- retain `not_independently_reviewed` until a qualified external clinician has actually reviewed the questions.

**Final audit status: 50 drafts retained; 0 verified; 0 release-approved.**
