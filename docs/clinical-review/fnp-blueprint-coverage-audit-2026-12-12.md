# PrepEd FNP blueprint coverage audit — 2026-12-12

## Scope and status

The active feature branch now contains **1,000 FNP question records** across the 13 PrepEd subject categories. This is the original 800 plus all source questions numbered 801–1000. The 200 imported records are not release-approved: All 200 imported records are now `pending_clinical_review`; none is release-approved. The original 200-question JSON source archive is preserved under `data/fnp/source-archive/`.

All 200 imported records have:
- A subject category and unique subtopic mapping.
- One AANPCB life-span age tag (neutral ages were added to 19 originally age-unspecified stems; Q807 was also rewritten with an explicit age).
- Separate preliminary AANPCB and ANCC primary-domain mappings.
- A source-provenance reference. **This is not a clinical reference.** 36 rewritten/replacement items currently have item-specific clinical citations; the remaining 164 require authoritative, item-specific clinical references.
- Four options, one keyed answer, and three distractor explanations.

The question records are marked eligible for their exam-domain classifications, but their review statuses prevent release. The development preview can load all 1,000; normal release mode remains closed until clinical approval.

The exam-domain and age proportions below are planning targets derived from the published scored-item blueprints. They are not a requirement that a question bank mirror the exact order or quotas of a live exam. Domain mappings must reflect the actual tested objective, not be selected merely to fill numerical gaps.

## Current official exam blueprints

### NPCB/AANPCB FNP-C

Official source: https://www.aanpcert.org/certify/fnp-exam/

- 150 total items; 135 scored; 15 pretest.
- Assess: 43 (32%).
- Diagnose: 36 (26.5%).
- Plan: 36 (26.5%).
- Evaluate: 20 (15%).
- Patient-age classifications total 135: newborn 3, infant 4, toddler 5, child 6, adolescent 12, young adult 30, middle adult 35, older adult 40. Prenatal content is included in adolescent, young-adult, and middle-adult groups.

### ANCC FNP-BC

Official current Test Content Outline, effective October 30, 2026: https://www.nursingworld.org/globalassets/family-nurse-practitioner-tco_08292025-for-webposting.pdf

- 175 total items; 150 scored; 25 pretest.
- Assessment: 29 (19%).
- Diagnosis: 26 (17%).
- Planning: 29 (19%).
- Implementation: 43 (29%).
- Evaluation: 23 (15%).
- Secondary classifications include 13 body systems, 12 drug-agent classes, and 8 age groups. The outline does not publish quotas for those secondary classifications.

## Integrated bank — subject categories

| Subject category | Current | Original 1,000-item target | Difference |
|---|---:|---:|---:|
| Cardiovascular | 108 | 130 | -22 |
| Respiratory/Infectious | 82 | 90 | -8 |
| Endocrine/Metabolic/Hematology | 88 | 100 | -12 |
| Gastrointestinal/Hepatobiliary | 103 | 80 | +23 |
| Women's Health/Pregnancy/Pediatrics | 99 | 110 | -11 |
| Neurology/Psychiatry | 82 | 80 | +2 |
| Musculoskeletal/Rheumatology | 75 | 65 | +10 |
| Renal/Genitourinary | 83 | 65 | +18 |
| Dermatology/HEENT | 73 | 60 | +13 |
| Geriatrics/Prevention/Professional/Mixed | 56 | 60 | -4 |
| Advanced Pharmacology/Medication Safety | 58 | 60 | -2 |
| Integrated Multisystem | 42 | 60 | -18 |
| Population Health/Screening/Prevention | 51 | 40 | +11 |
| **Total** | **1,000** | **1,000** | **0** |

These category goals are PrepEd's authoring baseline, not official exam percentages. The user has clarified that 1,000 is a milestone, not a ceiling. Categories may expand beyond these values where blueprint coverage and clinical value justify it.

## Preliminary primary-domain distribution — integrated 1,000

### AANPCB

| Domain | Current | Approximate 1,000-item proportional target | Difference |
|---|---:|---:|---:|
| Assess | 246 | 320 | -74 |
| Diagnose | 183 | 265 | -82 |
| Plan | 474 | 265 | +209 |
| Evaluate | 97 | 150 | -53 |
| **Total** | **1,000** | **1,000** | **0** |

The largest AANPCB imbalance remains over-assignment to Plan and underrepresentation of Assess, Diagnose, and Evaluate. This is partly an inherited mapping issue in the first 800 and requires a question-by-question remapping audit. The 200 new domain tags are preliminary editorial mappings, not independent clinician validation.

### ANCC

| Domain | Current | Approximate 1,000-item proportional target | Difference |
|---|---:|---:|---:|
| Assessment | 238 | 190 | +48 |
| Diagnosis | 181 | 170 | +11 |
| Planning | 197 | 190 | +7 |
| Implementation | 309 | 290 | +19 |
| Evaluation | 75 | 150 | -75 |
| **Total** | **1,000** | **1,000** | **0** |

ANCC Evaluation is the largest remaining domain gap. Additional questions should emphasize response-to-treatment measurement, adverse-effect monitoring, longitudinal clinical data, patient-reported outcomes, and treatment adjustment. The current ANCC outline also explicitly includes responsible technology use, including AI, voice recognition, and EHR documentation.

## AANPCB patient-age distribution — integrated 1,000

| Age group | Current | Approximate 1,000-item proportional target | Difference |
|---|---:|---:|---:|
| Newborn | 5 | 22 | -17 |
| Infant | 8 | 30 | -22 |
| Toddler | 12 | 37 | -25 |
| Child | 18 | 44 | -26 |
| Adolescent | 23 | 89 | -66 |
| Young adult | 222 | 222 | 0 |
| Middle adult | 429 | 259 | +170 |
| Older adult | 283 | 296 | -13 |
| **Total** | **1,000** | **999*** | **+1** |

*Rounded proportional targets do not sum exactly to 1,000.

The pediatric life-span groups remain substantially underrepresented, especially adolescents, newborns, infants, toddlers, and children. Middle-adult items remain overrepresented. The source 200 contributes 0 newborn, 4 infant, 2 toddler, 5 child, 3 adolescent, 46 young-adult, 92 middle-adult, and 48 older-adult items. The next expansion should prioritize newborn through adolescent care rather than add more middle-adult vignettes.

## Cross-cutting gaps still requiring question development

1. Professional practice, legal and ethical duties: HIPAA, consent/capacity, minors, guardianship, mandatory reporting, reportable diseases, APRN scope and standards, justice/bioethics.
2. Responsible clinical technology: AI decision support, voice recognition, EHR documentation, confidentiality, automation bias, and clinician accountability.
3. SDoH, cultural responsiveness, health literacy, disparities, accessibility, and resource barriers.
4. Care coordination, referrals, transitions, medication reconciliation, and cost-effective resource management.
5. Procedures and practical clinical skills: suturing, I&D, biopsy, splinting, joint procedures, foreign-body removal, and imaging choice.
6. Therapeutic communication, motivational interviewing, shared decision-making, behavior change, pain management, and end-of-life conversations.
7. Pharmacogenetics, medication reconciliation, deprescribing, polypharmacy, renal/hepatic dose adjustment, and adverse-effect monitoring.
8. AANPCB Assess/Diagnose/Evaluate and ANCC Evaluation, especially diagnostic test interpretation and response-to-treatment measurement.
9. Pediatric and adolescent preventive care, development, acute illness, mental health, and family-centered counseling.

## Remaining release gates

1. The 19 duplicate/near-duplicate items identified during review have now been rewritten to distinct objectives and returned to `pending_clinical_review`; the broader 1,000-item bank still requires a final semantic duplicate review.
2. Replace the source-provenance-only citation on the other 164 imported items with current, item-specific clinical references. Verify every key, rationale, distractor, dose, threshold, and escalation instruction against authoritative sources.
3. Independently audit the preliminary AANPCB and ANCC domain mappings for all 200 imported items and remap the inherited 800 where the current domain distribution indicates misclassification.
4. Complete independent clinical review of all 1,000 questions. No item is release-approved at this checkpoint.
5. Expand beyond 1,000 to close newborn, infant, toddler, child, adolescent, and evaluation-domain gaps, and to cover the cross-cutting competencies above. Do not add low-value questions merely to raise the count.
6. Run schema validation, duplicate detection, answer/rationale integrity checks, source URL checks, full automated tests, and real-browser smoke tests after each import batch.
7. Keep all questions out of release mode until clinician review and final approval are recorded.

