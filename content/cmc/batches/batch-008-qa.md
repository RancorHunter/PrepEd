# CMC Batch 8 Authoring QA — CMC-0351–0400

**Branch:** `feat/cmc-certification-foundation`  
**Blueprint:** AACN CMC Test Plan effective November 19, 2026  
**Production file:** `content/cmc/batches/batch-008.json`  
**Status:** Complete authoring draft; independent clinical review required.

## Structural checks

- 50 questions present; IDs are sequential from CMC-0351 through CMC-0400.
- Four options (A–D) are present for every question.
- One answer key is present for every question.
- Rationale, individualized distractor explanations, clinical pearl, and at least one reference are present for every question.
- Every question remains `draft_needs_independent_clinical_review`.
- Every question is marked `complete_draft`; this describes authoring completeness only and is not clinical approval.
- JSON was parsed after commit and fetched again from GitHub for verification.

## Blueprint allocation

| Domain | Questions | Target | Result |
|---|---:|---:|---|
| I. Cardiovascular Conditions | 11 | 11 | Pass |
| II. Non-Cardiovascular Conditions | 11 | 11 | Pass |
| III. Therapeutic Interventions | 22 | 22 | Pass |
| IV. Monitoring and Diagnostics | 6 | 6 | Pass |
| **Total** | **50** | **50** | **Pass** |

## Answer-key distribution

| Correct option | Count |
|---|---:|
| A | 13 |
| B | 12 |
| C | 13 |
| D | 12 |

## Clinical-review priorities

The following items merit particular attention by an independent CMC-qualified clinician:

1. **CMC-0351–0352 (MINOCA and coronary microvascular dysfunction):** confirm the diagnostic sequence and avoid implying that one imaging test identifies every MINOCA mechanism. Treatment must follow the established mechanism.
2. **CMC-0355–0356 (allograft vasculopathy and antibody-mediated rejection):** confirm contemporary transplant surveillance and rejection terminology; ensure donor-specific antibodies are presented as one component of a multidisciplinary diagnostic assessment.
3. **CMC-0357 (amyloidosis):** verify current nonbiopsy ATTR diagnostic criteria, monoclonal protein exclusion, and appropriate use of bone-avid tracer imaging.
4. **CMC-0360 (low-flow, low-gradient aortic stenosis):** confirm dobutamine stress echocardiography indications, flow-reserve interpretation, and when CT calcium scoring is useful.
5. **CMC-0362 (myxedema coma):** verify the 2026 consensus recommendations for thyroid hormone route/dose, empiric glucocorticoids, passive rewarming, and management of precipitating illness.
6. **CMC-0363, 0366, 0369, 0372, 0386–0391 (toxicology and airway emergencies):** confirm antidote selection, dosing/titration endpoints, airway escalation, and when specialist or hyperbaric consultation is indicated.
7. **CMC-0367 and 0384/0393 (refeeding and phosphate):** verify replacement thresholds, route, renal adjustment, thiamine timing, and monitoring for calcium/phosphate complications.
8. **CMC-0375–0379 (acute RV failure):** confirm patient selection and limitations for inhaled pulmonary vasodilators and milrinone; avoid suggesting a universal fluid or ventilator prescription.
9. **CMC-0380–0382 (sedation/analgesia):** reconcile agent selection and monitoring with the latest SCCM PADIS update and local practice.
10. **CMC-0383 (status epilepticus):** verify second-line drug selection, dose, and contraindication-specific adjustments against current seizure protocols.
11. **CMC-0395–0400 (hemodynamic/perfusion monitoring):** ensure each monitor is described as an adjunct rather than a stand-alone endpoint; verify limitations of lactate, LVOT VTI, PPV, capillary refill, QT correction, and cerebral oximetry.

## Duplicate/objective screening

The new batch was authored with distinct learning objectives relative to the reviewed batch summaries and available batch files 1–3 and 6–7. Batch 4 and batch 5 JSON files were not present at the expected paths during this audit, so a complete automated cross-bank duplicate check against CMC-0151–0250 could not be performed. This is an explicit unresolved QA limitation, not a claim that the full bank is duplicate-free.

## Reference currency and review status

References include current or relevant specialty guidance and consensus sources, including the 2025 ACS guideline, 2025 heart-transplant AMR position statement, 2026 myxedema coma consensus, 2025 AHA CPR/ECC guidance, 2024 perioperative cardiovascular guideline, 2024 ATS ARDS guideline, and current specialty toxicology resources. Some foundational sources predate 2026 where no newer definitive guideline was identified; the reviewer must confirm they remain current and applicable.

**No independent clinical review has been completed. No question in this batch is clinically reviewed or release-approved.**