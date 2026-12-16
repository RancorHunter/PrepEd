> **Historical snapshot — superseded.** This audit records the repository as of 2026-12-10 (800-question stage). Its counts, reference totals, mappings, and review statuses are not current. For the live inventory and release gate, see [the current project status](project-status.md). The historical findings below are retained for provenance; do not use them as current-state claims.

# FNP Question Coverage and Reference Audit

Audit date: 2026-12-10  
Branch: `feat/fnp-question-bank-foundation`  
Audit scope: live question JSON files, metadata, schema, blueprint mappings, reference metadata, and repository overlap-screening script.

## Verified bank inventory

- Authored questions: **800** (696 baseline + 104 new drafts).
- Target: **1,000**.
- Remaining: **200**.
- All questions remain `draft`; no question has been clinically approved.
- Machine-readable question inventory: `data/fnp/coverage-inventory.json`.
- Legacy reference inventory: `data/fnp/reference-audit.json`.

## Reference-count reconciliation

The baseline of 696 questions contained 737 reference instances. Since then, 104 original questions have been added across all 13 categories. Current sources include the 2025 IDSA complicated UTI guideline; 2023 SAEM GRACE-3 and SANJO guidelines; the GOLD 2027 COPD report; 2025 and 2026 ACG guidelines for eosinophilic esophagitis, cirrhosis preventive care, hepatic encephalopathy, and diverticulitis; the 2026 ACC/AHA dyslipidemia and multisociety CKM guidelines; the 2026 ADA Standards of Care; the 2026 AAN/AHS migraine prevention guideline; the 2026 AUA BPH guideline and 2024 AUA/SUFU OAB guideline; the 2026 American Cancer Society colorectal screening update; 2025/2026 VA/DoD guidelines for asthma, COPD, CKD, hypertension, osteoarthritis, menopause, tobacco treatment, and pressure injury prevention; and the AAD 2025 focused update for adult atopic dermatitis. Some questions legitimately share a guideline URL when it supports distinct learning objectives. The current count is:

- **847** reference instances.
- **549** unique normalized URLs.
- **298** repeated URL instances (reference instances beyond the first use of each URL).
- **208** reference instances published before 2022, across **169** unique normalized URLs.
- **639** reference instances dated 2022 or later.

Therefore, the previously disputed pre-2022 count of **208** was correct for the baseline and remains 208 after the new question. A repeated URL is not inherently a defect; one guideline can legitimately support several questions.

The file `data/fnp/reference-audit.json` enumerates all 169 older unique URLs, with publication year, organization, title, associated question IDs/subtopics, number of instances, and a currency-review status. All 169 are conservatively inventoried; 11 older source records now have targeted official-page spot-check notes, while the remaining 158 are still marked `pending_individual_review` until their claims and supersession status are checked individually. Publication age alone is not proof that a recommendation is obsolete.

## Source spot-check findings

These are source-status checks, not a completed line-by-line validation of all 169 older URLs:

1. **KDIGO AKI:** KDIGO identifies its 2026 AKI/AKD document as a public-review draft and lists the 2012 AKI guideline as the existing guideline. Do not treat the draft as finalized practice guidance. The affected 2012-reference question(s) remain subject to clinician review.
2. **Complicated UTI:** IDSA published its 2025 complicated UTI guideline, including empiric selection, culture-directed definitive therapy, and IV-to-oral transition. This is a new authoritative source for applicable cUTI content. It does not automatically invalidate the narrower 2010 guideline scope for acute uncomplicated cystitis in nonpregnant women.
3. **Skin and soft tissue infection:** IDSA continues to publish the 2014 SSTI guideline as its guideline page. It remains a candidate current source for relevant recommendations, subject to checking the exact recommendation and any corrections.
4. **Acromegaly:** The Endocrine Society's current clinical-practice-guideline page still lists its 2014 acromegaly guideline.
5. **Linezolid interactions:** FDA labeling from 2025 continues to include serotonin-syndrome warnings and advice regarding serotonergic medicines. The 2011 FDA safety communication should not be used alone when current labeling is available.
6. **Cushing syndrome:** The Endocrine Society still hosts the 2008 diagnostic guideline resource page; its currentness was not conclusively established, so the related question remains flagged.
7. **Acute otitis media:** AAP's guideline collection still lists the 2013 AOM guideline. No replacement AOM guideline was identified in this spot check; verify the specific diagnostic/treatment claims before clinical approval.
8. **Hypothyroidism and acromegaly:** ATA still lists its 2014 adult hypothyroidism guideline, and the Endocrine Society still lists its 2014 acromegaly guideline. These remain source-page spot checks, not a guarantee that every recommendation is current.
9. **Acute otitis externa and adult SVT:** AAO-HNS continues to list its 2014 acute otitis externa update, and ACC's current SVT guideline hub still lists the 2015 adult SVT guideline.
10. **First unprovoked seizure:** The AAN/AES 2015 guideline source remains accessible; no replacement was established in this targeted check.

## Overlap screen

The latest completed deterministic overlap screen ran against all **800 questions** and flagged one pair at the configured threshold:

- `FNP-APM-0040`: avoidance of strong CYP3A4 inhibitors with finerenone.
- `FNP-APM-0041`: avoidance of clarithromycin with colchicine in renal impairment.

The stems have 0.59 token-Jaccard similarity but different normalized subtopics and different drug-interaction mechanisms. They are related medication-safety items, not exact duplicates. Keep the pair flagged for editorial review. The automated screen found no exact repeated normalized subtopic and no additional stem pair at the configured threshold. This is a screening result, not proof that no semantic overlap exists; a clinician/editor still needs to judge learning objectives and rationales.

## Current mapping distribution

Each question has separate AANPCB and ANCC mapping. Current eligible item counts by mapped domain are:

| AANPCB practice domain | Questions |
|---|---:|
| Assess | 197 |
| Diagnose | 91 |
| Plan | 422 |
| Evaluate | 90 |

| ANCC content domain | Questions |
|---|---:|
| Assessment | 189 |
| Diagnosis | 89 |
| Planning | 179 |
| Implementation | 275 |
| Evaluation | 68 |

These are bank mapping counts, not exam blueprint quotas. They show a relatively plan/implementation-heavy current bank, especially for AANPCB Plan; new content should deliberately strengthen assessment, diagnosis, and evaluation/follow-up coverage where clinically appropriate. The 13 PrepEd category allocations remain the separate content-production plan and must not be mistaken for official exam-domain weights.

## New questions added

The 104 questions added since the 696-question baseline are indexed in the machine-readable coverage inventory. Their ID ranges and principal coverage areas are:

- `FNP-RGU-0049`–`FNP-RGU-0065`: complicated UTI, CKD screening and treatment, and updated BPH/LUTS evaluation and management.
- `FNP-CV-0086`–`FNP-CV-0092`: PREVENT-ASCVD risk, updated hypertension management, Lp(a), and apoB assessment.
- `FNP-NP-0062`–`FNP-NP-0067`: central HINTS findings and updated migraine prevention, monitoring, and dose optimization.
- `FNP-RI-0060`–`FNP-RI-0067`: COPD inhaled therapy, asthma controller/reliever treatment, pulmonary rehabilitation, oxygen decisions, and spirometry.
- `FNP-EMH-0059`–`FNP-EMH-0063`: updated diabetic retinal, neuropathy, autonomic neuropathy, and foot screening.
- `FNP-GI-0063`–`FNP-GI-0084`: minimal and overt hepatic encephalopathy, EoE, colorectal screening, and diverticulitis.
- `FNP-MSK-0055`–`FNP-MSK-0061`: septic arthritis diagnostic safety and updated hip/knee osteoarthritis care.
- `FNP-IMS-0037`–`FNP-IMS-0038`: CKM prevention and risk-based staging.
- `FNP-APM-0042`–`FNP-APM-0049`: obesity pharmacotherapy with ASCVD and tobacco-cessation medication safety.
- `FNP-WHP-0074`–`FNP-WHP-0079`: menopause diagnosis, hormone therapy, and genitourinary symptoms.
- `FNP-DH-0042`–`FNP-DH-0050`: pressure-injury prevention and adult atopic dermatitis diagnosis and treatment.
- `FNP-GPP-0042`–`FNP-GPP-0048`: pressure-injury nutrition and preventive care for cirrhosis.

All 104 additions remain `draft`; none has received clinical approval. The full stems, rationales, references, taxonomies, and exam mappings are in the category JSON files and `data/fnp/coverage-inventory.json`.

## First new question added

Added `FNP-RGU-0049` (IV-to-oral transition in improving bacteremic complicated UTI) and `FNP-RGU-0050` (empiric antibiotic selection using prior culture resistance and recent fluoroquinolone exposure), both based on the published 2025 IDSA guideline. These test distinct learning objectives from existing acute pyelonephritis, uncomplicated cystitis, pregnancy UTI, and other renal topics.

- Category: Renal / Genitourinary.
- AANPCB mapping: Plan.
- ANCC mapping: Implementation.
- Status: `draft`.
- These questions have not received clinical approval.

## Remaining audit work

The full inventory and the overlap screen are now in the repository. The 169 older unique URLs still require individual currentness/claim validation; this report does not claim that all 169 have been cleared. The broader semantic/editorial review of all 800 learning objectives and their rationales also remains a human review task. Keep all affected questions in draft status until that work is completed.
