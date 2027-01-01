# PANCE Batch 044 — final source-currentness and claim-level evidence audit

**Audit date:** 2027-01-01  
**Scope:** PANCE-0881–PANCE-0900  
**Branch:** `feat/pance-question-bank`

All 20 questions were rechecked for current source-to-claim fit, answer key, rationale, clinical pearl, and all distractor explanations. The existing QA contained a conflict: it marked the batch source audit complete but its sourceCurrency field said the whole-batch audit remained incomplete. That inconsistency is corrected here. The prior saved maps also contained blank keyed-answer placeholders; these have been removed from all 20 questions.

## Question-level evidence findings

| ID | Source/currentness and claim result |
|---|---|
| 0881 | **Endocrine Society 2016 primary adrenal insufficiency guideline:** standard-dose 250-µg cosyntropin stimulation is the preferred confirmatory test when circumstances allow; obtain ACTH to distinguish primary disease. In adrenal crisis, give IV hydrocortisone without waiting for test results. No newer final replacement guideline identified in this pass. |
| 0882 | **Fifth International Workshop 2022:** hypercalcemia with elevated or inappropriately normal PTH supports primary hyperparathyroidism; definitive biochemical diagnosis should be based on repeat measurements. Nephrolithiasis is a target-organ manifestation. |
| 0883 | **ATA official guideline index checked 2027-01-01:** the published adult thyroid-nodule guideline remains the 2015 ATA guideline. The 2025 differentiated thyroid cancer guideline is a separate document. TSH is the initial laboratory test; ultrasound guides FNA decisions. |
| 0884 | **2024 multisociety hyperglycemic-crises consensus:** when adult DKA potassium is below 3.5 mmol/L, replace potassium and delay insulin until potassium rises above 3.5. The vignette's K 2.9 supports potassium-first management. |
| 0885 | **ACR Right Lower Quadrant Pain criteria (2022):** CT abdomen/pelvis with IV contrast is usually appropriate initial imaging for a nonpregnant adult with suspected appendicitis. |
| 0886 | **ASCRS 2026 and ACG 2026 diverticulitis guidelines:** diverticular abscesses require antibiotics; the updated ASCRS guideline typically considers image-guided drainage for abscesses >4 cm or clinical deterioration. A 5-cm abscess supports admission, antibiotics, and drainage when feasible. This supersedes the older >3-cm threshold from the 2020 guideline. |
| 0887 | **KDIGO 2025 childhood nephrotic syndrome guideline:** a 5-year-old with typical nephrotic syndrome and no atypical features most commonly has steroid-sensitive nephrotic syndrome, usually minimal change disease; biopsy is not routine at initial typical presentation. |
| 0888 | **NCBI Bookshelf/StatPearls drug-induced AIN review:** medication exposure with AKI, sterile pyuria and WBC casts supports AIN; classic fever-rash-eosinophilia may be absent. Online review date was not verified and is disclosed rather than inferred. |
| 0889 | **AAO-HNSF Bell palsy guideline (2013):** prescribe oral corticosteroids within 72 hours for adults and provide eye protection when closure is impaired. Older guideline date disclosed; no replacement final AAO-HNSF guideline identified in this pass. |
| 0890 | **ILAE updated seizure classification (2025):** replaces “awareness” with “consciousness,” operationalized using both awareness and responsiveness. The correct updated term is focal seizure with impaired consciousness (FIC). The vignette now explicitly documents unresponsiveness and amnesia; epigastric aura and oral automatisms support temporal-lobe localization. |
| 0891 | **CANMAT/ISBD 2023 update:** mood stabilizers and/or evidence-based antipsychotics are appropriate first-line acute mania therapies; antidepressant monotherapy is inappropriate in bipolar I mania. |
| 0892 | **ASAM alcohol withdrawal guideline (2020):** benzodiazepines are first-line for clinically significant withdrawal and prevent withdrawal seizures; beta-blockers or antipsychotics alone do not. |
| 0893 | **ESMO cutaneous melanoma guideline (2024, published 2025)** added to the AAD guideline page: complete full-thickness excision with a narrow margin is preferred when feasible to establish diagnosis and Breslow depth; appropriate incisional biopsy is acceptable for large or anatomically difficult lesions. |
| 0894 | **AAFP erythema multiforme review (2019):** raised, symmetric, three-zone target lesions often follow HSV; limited mucosal involvement can occur in EM major without widespread epidermal detachment. Older secondary review date disclosed. |
| 0895 | **CDC current outpatient ABRS guidance:** symptoms persisting >10 days without improvement support ABRS. For uncomplicated adults with reliable follow-up, watchful waiting is reasonable; amoxicillin or amoxicillin-clavulanate is appropriate if antibiotics are prescribed or symptoms worsen/fail to improve. |
| 0896 | **WHO meningitis guideline (2025):** ceftriaxone/cefotaxime empirically; add ampicillin for Listeria risk (age >60) and vancomycin when local resistant pneumococcus prevalence warrants it. The vignette supplies the local resistance condition. |
| 0897 | **CDC TB diagnostic guidance (2025) and current LTBI treatment guidance:** a positive IGRA requires assessment to exclude active disease; offer LTBI treatment when active TB is excluded. |
| 0898 | **AAP AOM guideline (2013) and AAP 2021 antibiotic decision flowchart:** bilateral AOM in a child 6–23 months supports antibiotic treatment; high-dose amoxicillin is first-line without modifying factors. The 2013 guideline is older; no newer final AAP AOM guideline identified in this pass. |
| 0899 | **IDSA infectious diarrhea guideline (2017):** reduced-osmolarity ORS is first-line for mild-to-moderate dehydration in children who can drink and have no shock; isotonic IV fluids are for shock, severe dehydration, altered mental status or ORS failure. |
| 0900 | **CDC MIS-C clinical overview (updated 2025-12-16) and CDC/CSTE 2026 case definition:** the delayed post-SARS-CoV-2 inflammatory syndrome can involve fever, GI symptoms, rash/conjunctivitis, shock and myocardial dysfunction. |

## Corrections

- **0886:** replaced the 2020 ASCRS threshold with 2026 ASCRS guidance: consider drainage at >4 cm or clinical deterioration, not a blanket >3-cm trigger.
- **0890:** updated the seizure terminology and classification to the 2025 ILAE position paper. The question now tests focal seizure with impaired consciousness, not the superseded focal impaired-awareness label.
- **0893:** added the 2024 ESMO melanoma guideline published in 2025 to support complete full-thickness narrow-margin biopsy.
- **0883:** verified the current ATA index and distinguished the 2015 nodule guideline from the separate 2025 differentiated thyroid cancer guideline.
- Removed keyed-answer placeholders from all 20 distractor maps; each item now has exactly three nonempty explanations mapped only to incorrect options.

## Validation

- 20 unique sequential questions, PANCE-0881–PANCE-0900.
- Four options and one valid answer key per question.
- Exactly three nonempty distractor rationales mapped only to non-keyed options (60 total).
- All 20 rationales, clinical pearls and HTTPS references present.
- Answer distribution A5/B5/C5/D5.
- Targeted source-currentness, exact-claim, and distractor checks completed for 20/20.
- Older and undated sources are explicitly disclosed.
- Independent clinician review has not been performed. Full-bank semantic duplicate adjudication remains outstanding.
