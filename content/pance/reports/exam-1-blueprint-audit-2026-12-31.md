# Exam 1 Blueprint Audit — 2026-12-31

## Scope

- Branch: `feat/pance-question-bank`
- Inventory: `PANCE-0001`–`PANCE-0300`
- Files: `batch-001.json`–`batch-014.json`
- Blueprint basis: NCCPA PANCE Content Blueprint effective January 2025.
- Audit performed against the actual question records, not the batch-level labels or prior hand-entered reports.

## Inventory and structural checks

- Questions: 300
- Unique IDs: 300
- Missing IDs: 0
- Batch sizes: 50 questions in Batch 001; 20 in Batches 002–012 and 014; 10 in Batch 013.
- All 15 NCCPA content domains are represented.
- All eight NCCPA clinical-task categories are represented.

## Medical-content distribution

| NCCPA content domain | Actual | 300-item proportional target |
|---|---:|---:|
| Cardiovascular | 33 | 33 |
| Dermatologic | 12 | 12 |
| Endocrine | 18 | 18 |
| Eyes, Ears, Nose, and Throat | 18 | 18 |
| Gastrointestinal/Nutrition | 24 | 24 |
| Genitourinary | 12 | 12 |
| Hematologic | 15 | 15 |
| Infectious Diseases | 21 | 21 |
| Musculoskeletal | 24 | 24 |
| Neurologic | 21 | 21 |
| Professional Practice | 18 | 18 |
| Psychiatry/Behavioral | 21 | 21 |
| Pulmonary | 27 | 27 |
| Renal | 15 | 15 |
| Reproductive | 21 | 21 |
| **Total** | **300** | **300** |

## Clinical-task distribution

| Clinical task | Actual | 300-item proportional target |
|---|---:|---:|
| History taking and physical examination | 48 | 48 |
| Diagnostic and laboratory studies | 30 | 30 |
| Most likely diagnosis | 54 | 54 |
| Health maintenance and prevention | 33 | 33 |
| Clinical intervention | 48 | 48 |
| Pharmaceutical therapeutics | 45 | 45 |
| Foundational scientific concepts | 24 | 24 |
| Professional practice | 18 | 18 |
| **Total** | **300** | **300** |

## Overlay checks

- Pediatric flag: 40/300 (13.33%).
- Surgical flag: 26/300 (8.67%).
- The pediatric overlay count is within the 12–15% planning range used for this bank.
- The surgical overlay count is within the 8–10% planning range used for this bank.

## Correction made during this audit

- `PANCE-0258` concerns asymptomatic bacteriuria screening in a pregnant adult. Its `pediatric` flag was incorrectly true. The flag was corrected to false; the population remains `Pregnant adult`.
- A detailed structural check identified 13 Exam 1 answer keys in Batch 011 that pointed to distractors while the option-level explanations identified a different correct option. The answer keys were corrected for `PANCE-0232`, `0233`, `0234`, `0236`, `0237`, `0238`, `0241`, `0242`, `0245`, `0246`, `0248`, `0249`, and `0250`. A subsequent structural recheck passed for all 300 questions: four options, valid answer key, three distractor explanations, at least one reference, substantive clinical pearl, and authoring/review status fields.
- The pediatric flag/population consistency check also found four adolescent records using the population value `Pediatric/adolescent`: `PANCE-0227`, `PANCE-0229`, `PANCE-0239`, and `PANCE-0248`. These remain pediatric-overlay items and were not changed.

## Duplicate-screen corrections — 2026-12-31

A lexical similarity triage across all 300 question stems and subcategories identified high-overlap pairs. This was used to prioritize manual review; lexical similarity alone was not treated as proof of duplication. Twenty initial repeated or substantially similar tested decisions were replaced while preserving each question ID, domain, clinical-task category, and overlay flags:

- `PANCE-0070`: replaced a second informed-refusal/capacity item with professional boundaries and patient gifts.
- `PANCE-0152`: replaced a repeated PAD claudication history with focused heart-failure symptom history.
- `PANCE-0154`: replaced a second scabies diagnosis with erythema multiforme.
- `PANCE-0159`: replaced a second epididymitis decision with acute pyelonephritis diagnosis.
- `PANCE-0165`: replaced a repeated myasthenia gravis diagnosis with Guillain-Barré syndrome; a subsequent duplicate pass replaced an interim subarachnoid-hemorrhage version with this final item.
- `PANCE-0168`: replaced repeated SGLT2 renal-hemodynamics physiology with proximal tubular glucose transport.
- `PANCE-0182`: replaced a second COPD-exacerbation medication question with acute severe asthma treatment.
- `PANCE-0213`: replaced a second primary-hyperparathyroidism laboratory diagnosis with pheochromocytoma biochemical testing.
- `PANCE-0215`: replaced a second acute angle-closure glaucoma diagnosis with bacterial keratitis.
- `PANCE-0219`: replaced a second Ottawa Ankle Rules item with ACL-injury history.
- `PANCE-0227`: replaced a second adolescent ovarian-torsion management question with placenta-previa hemorrhage intervention; pediatric and surgical flags were preserved.
- `PANCE-0228`: replaced a second pediatric poststreptococcal glomerulonephritis diagnosis with hemolytic uremic syndrome; pediatric flag preserved.
- `PANCE-0233`: replaced a second melanoma biopsy question with necrotizing soft-tissue infection red-flag history; surgical flag preserved.
- `PANCE-0238`: replaced a second colorectal screening question with the recommendation against pancreatic cancer screening in average-risk asymptomatic adults.
- `PANCE-0242`: replaced a second rotator-cuff examination item with rheumatoid arthritis history.
- `PANCE-0243`: replaced a second BPPV diagnosis with normal-pressure hydrocephalus.
- `PANCE-0245`: replaced a second lung-cancer screening eligibility question with pneumococcal vaccination in COPD.
- `PANCE-0255`: replaced a second sudden sensorineural hearing-loss item with epistaxis history.
- `PANCE-0256`: replaced a second acute pancreatitis diagnosis with acute diverticulitis.
- `PANCE-0270`: replaced a second medication-error disclosure question with HIPAA confidentiality and family-record requests.

The replacements retain the original 300-item inventory and all domain/task totals. Across the initial pass and the additional correction pass, 25 replacement operations affected 24 unique IDs; the final versions have completed author-level answer/rationale/distractor, topic-matched source, and source-currency review and are marked `evidence_based_verified`. All remain `not_independently_reviewed`. The source-currency review for all 300 Exam 1 records has now been completed. Superseded sources were replaced, current final recommendations with updates in development were explicitly distinguished from drafts, and the status of older guideline pages was checked against issuing-body sources. The identified cross-exam high-overlap clusters were also manually adjudicated in `cross-exam-duplicate-audit-2026-12-31.md`.

### Additional duplicate corrections — 2026-12-31
- `PANCE-0165`: replaced a repeated subarachnoid hemorrhage diagnosis with Guillain-Barré syndrome.
- `PANCE-0166`: replaced a repeated PTSD diagnosis with schizophrenia and duration-based diagnostic criteria.
- `PANCE-0223`: replaced a repeated delirium diagnosis with brief psychotic disorder.
- `PANCE-0244`: replaced a repeated PTSD history/diagnosis item with alcohol-withdrawal risk history.
- `PANCE-0249`: replaced a near-duplicate decision-capacity assessment with professional boundaries when asked to treat a close family member.
- These five additional correction operations preserve the original domain and task classifications and retain the 300-question inventory. Four are new unique IDs; PANCE-0165 was corrected a second time after the duplicate screen flagged the interim replacement. Their content and topic-matched sources received author-level verification; none is independently clinician-reviewed.

### Source corrections for replacement questions
- `PANCE-0070`: corrected to AMA Opinion 1.2.8, *Gifts from Patients*.
- `PANCE-0215`: updated to the AAO Bacterial Keratitis Preferred Practice Pattern (2023; published February 2024).
- `PANCE-0227`: updated to the Merck Manual Professional placenta previa topic, last updated November 2026.
- `PANCE-0243`: updated to the 2021 third-edition idiopathic normal-pressure hydrocephalus guideline.
- `PANCE-0245`: updated to CDC adult pneumococcal vaccine recommendations updated February 2026.
- `PANCE-0270`: updated to HHS OCR guidance on family disclosures; the stem now explicitly states the patient has refused disclosure.
- These corrections improve source specificity and support the tested claims. The affected replacement items are marked `evidence_based_verified` after author-level claim, answer-key, rationale, distractor, source matching, and source-currency review; they remain `not_independently_reviewed`.

### Additional reference-quality corrections
- Completed organization, date/access-date, title, and URL metadata for references on `PANCE-0023`, `0046`, `0047`, `0093`, `0113`, `0120`, `0122`, `0133`, `0142`, and `0149`.
- `PANCE-0090`: added HHS HIPAA guidance permitting limited disclosure to persons able to prevent a serious and imminent threat, alongside professional confidentiality ethics.
- `PANCE-0110`: corrected the medical-error disclosure citation to AMA Code of Medical Ethics Opinion 8.6, *Promoting Patient Safety*.
- `PANCE-0150`: replaced a generic elder-abuse page with AAFP 2022 clinician guidance and HHS 2024 reporting guidance; state-specific mandatory-reporting requirements remain explicit.

### Additional source-currentness corrections — Batches 008–014
- `PANCE-0177`: updated sickle-cell diagnosis to current NCBI GeneReviews hemoglobin-assay guidance.
- `PANCE-0194`: replaced the 2017 pregnancy-thyroid citation with the 2026 ATA guideline.
- `PANCE-0206`: replaced the 2016 alpha-1 antitrypsin source with the 2025 Canadian Thoracic Society guideline.
- `PANCE-0224`: clarified that NICE delirium recommendations were amended in 2023.
- `PANCE-0257`: updated portal-hypertension physiology to the 2025 AASLD noninvasive liver disease assessment guideline.
- `PANCE-0294`: added the current AAP SBIRT resource alongside the 2016 clinical report.
- `PANCE-0300`: updated the PA ethics reference to the AAPA 2024–2025 Guidelines for Ethical Conduct.
- Completed date/access-date, organization, title, and URL metadata for `PANCE-0183`, `0184`, `0193`, `0209`, `0218`, `0220`, `0230`, `0248`, `0250`, `0269`, `0280`, `0289`, `0290`, `0291`, and `0297`.

### Source-currency review — all 300 records
- `PANCE-0005` and `PANCE-0213`: the 2014 Endocrine Society pheochromocytoma/paraganglioma guideline was formally retired on December 2, 2022. The retired reference was removed and replaced with current biochemical-assessment/testing sources, including the 2023 Endocrine Reviews article, the 2025 College of American Pathologists testing module, and the 2025 Japan Endocrine Society guideline (final version published in 2026).
- `PANCE-0018`: the 2019 ACR/Arthritis Foundation osteoarthritis guideline was superseded by the ACR 2026 osteoarthritis guideline; the item reference was updated.
- `PANCE-0079`: retained the NHLBI 2014 hydroxyurea recommendations and added the CDC 2026 sickle-cell provider page, which continues to list the NHLBI guidance alongside current ASH guideline resources.
- `PANCE-0036`: KDIGO 2012 remains the latest final AKI guideline. KDIGO's 2026 update was a public-review draft, not a final replacement, at the time of this audit.
- `PANCE-0176`: the IDSA uncomplicated-cystitis guideline remains the latest final guidance for its defined population; IDSA lists an update as in development. The newer complicated-UTI update does not replace this population-specific guidance.
- `PANCE-0043` and `PANCE-0268`: the 2018 USPSTF cervical-screening recommendation remains the final USPSTF statement while an update is in progress. Draft language was not treated as final. Separate HRSA women's preventive-services changes take effect for plan years beginning in 2027.
- `PANCE-0286`: the 2017 USPSTF preschool-vision recommendation remains the final statement while an update is in progress.
- `PANCE-0205`: NICE NG69 remains current after the 2024 exceptional surveillance decision not to update it; subsequent changes were minor link updates.
- Other older sources were checked against issuing-body pages and retained where still current, including AAP febrile-seizure, acute otitis media, pediatric sinusitis, and bronchiolitis guidance; IDSA skin/soft-tissue infection guidance; ATA hypothyroidism and adult thyroid-nodule guidance; AUA cryptorchidism guidance; AASM adult OSA testing guidance; and AAO-HNS BPPV/OME guidance. The 2025 ATA differentiated-thyroid-cancer update does not replace the adult thyroid-nodule recommendations.

This completes the source-currency review of Exam 1 citations. It does not mean every clinical claim has undergone a separate full evidence synthesis or independent clinician review.

## Conclusion and limitations

Exam 1 exactly matches the 300-question proportional allocations for all 15 content domains and all eight clinical-task categories. No numerical blueprint rebalancing is indicated. The 25 replacement operations (affecting 24 unique question IDs) preserved the exact domain and clinical-task allocations.

The 13 answer-key corrections were checked against the question stems, options, and supplied clinical rationale; they have not undergone independent clinician review. This is a distribution, structural, source-currency, and targeted duplicate-correction audit, not a claim of independent clinical review. The 25 replacement operations (24 unique IDs) have completed author-level answer, rationale, distractor, topic-matched reference, and source-currency review and are marked `evidence_based_verified`; all remain `not_independently_reviewed`. Source-currency review of all 300 Exam 1 citations and adjudication of the previously identified cross-exam duplicate clusters are now complete. A separate full clinical-claim audit and independent clinician review have not been performed. No item has received independent clinician review.

