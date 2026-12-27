# CCRN Adult Clinical Quality Review — Progress Ledger

**As of:** 2026-12-26  
**Branch:** `feat/aacn-ccrn-adult-foundation`  
**Question bank:** `data/ccrn/questions.json`  
**Bank size:** 600 (unchanged)  
**Blueprint domains:** 6

## Current phase

All six blueprint domains have completed item-by-item clinical/editorial review and question-level reference claim-fit/currency review. The prior tracker had 564 Evidence-reviewed items and 36 Pending items despite a stale 600/600 header; the final 36 are now reviewed, leaving 600/600 Evidence-reviewed and zero pending. The bank remains draft and is not marked release-approved.

## Progress

| Domain / phase | Questions | Clinical editorial review | Reference claim review |
|---|---:|---|---|
| Cardiovascular | 78 | Complete | Complete |
| Respiratory | 72 | Complete | Complete |
| Multisystem | 96 | Complete | Complete |
| Endocrine / hematology / immunology / GI / renal-GU / integumentary | 126 | Complete | Complete |
| Musculoskeletal / neurological / behavioral-psychosocial | 108 | Complete | Complete |
| Professional caring / ethical practice | 120 | Complete | Complete |
| **Total** | **600** | **600 / 600 reviewed** | **Complete** |

## Cardiovascular editorial findings

### Rewritten or materially differentiated items

- `CCRN-ADULT-0040`: replaced a near-duplicate unstable-AF cardioversion vignette with elective cardioversion anticoagulation planning for AF of uncertain duration.
- `CCRN-ADULT-0049`: replaced a near-duplicate right-ventricular infarction vignette with recognition of posterior MI and the need for posterior leads.
- `CCRN-ADULT-0059`: replaced a duplicate pacemaker failure-to-capture vignette with failure to pace/output.
- `CCRN-ADULT-0064`: replaced a near-duplicate acute MR vignette with acute coronary ostial obstruction after TAVR.
- `CCRN-ADULT-0065`: replaced a duplicate VF vignette with confirmed asystole and nonshockable-arrest management.
- `CCRN-ADULT-0074`: replaced a duplicate endocarditis conduction-delay vignette with blood-culture collection before antibiotics when clinically safe.
- `CCRN-ADULT-0078`: replaced a near-duplicate graft-rejection vignette with cardiac allograft vasculopathy and silent/atypical ischemia.

### Reference refresh

- `CCRN-ADULT-0004`, `0005`, and `0006`: removed the superseded 2023 AHA focused-update citation and retained the current 2025 AHA Adult Advanced Life Support guideline.

### Full-bank duplicate and near-duplicate review

The 600-item editorial review is complete across all six domains. The CCRN validator checks exact duplicate titles and stems and flags near-duplicate stems at token-Jaccard similarity ≥0.78; the completed review found no unresolved exact-title/stem duplicates or high-similarity duplicate stems. Related concepts remain intentionally represented when the decision, context, or learning objective differs. The two fat-embolism items were explicitly differentiated: `0379` tests recognition of the delayed clinical syndrome, while `0422` tests supportive management of progressive respiratory failure. The duplicate title and near-duplicate decision were removed. The cardiovascular overlap clusters listed in the initial pass were resolved through the documented revisions below.

## Reference-source identity audit

The cardiovascular phase currently contains **114 reference instances across 45 unique source records**. Source identity, publication metadata, and accessible source pages have now been independently checked for all 45 unique records. Four source-mapping improvements were made during this check: the IABP StatPearls entry is dated 2023 (last updated April 24, 2023), not 2024; and the KDIGO acute-hyperkalemia review's correct DOI is `10.1097/MEJ.0000000000000691`, not the unrelated DOI previously recorded. The corrected KDIGO citation now identifies the actual European Journal of Emergency Medicine review arising from a KDIGO conference. The IABP citation now has its correct 2023 last-update year and exact title. Question 34 now cites the 2023 AHA postoperative-ischemia scientific statement and 2024 ESC chronic coronary syndromes guideline instead of relying on a 2021 revascularization guideline that explicitly notes limited evidence for acute graft failure. Question 54 now includes the 2025 WSES-AAST thoracic trauma guideline for the trauma/tamponade context.

A source's existence or metadata check does not automatically establish that it supports every claim in every mapped question. The ledger keeps source identity, claim support, and currency as separate fields. The final question-level review now records claim-support review complete for all 600 items; the 45 unique cardiovascular source records also had their identity and accessible publisher pages checked. The 15 KDIGO AKI citations remain flagged for final-guideline reconciliation rather than being silently replaced by draft guidance. Older sources are not automatically rejected; the 2012 EAST blunt cardiac injury guideline, for example, remains an identifiable professional-society guideline, with a 2024 review also cited for current context.

## Current structural constraints

The bank remains at 600 questions. The six domain counts remain:
- Cardiovascular: 78
- Respiratory: 72
- Endocrine / hematology / immunology / GI / renal-GU / integumentary: 126
- Musculoskeletal / neurological / behavioral-psychosocial: 108
- Multisystem: 96
- Professional caring / ethical practice: 120

The bank release status remains `draft_needs_evidence_based_verification`. All 600 questions have a documented clinical/evidence review outcome and all reference instances have a documented question-level or direct-source verification outcome. The item-level `reviewStatus` values and bank release status remain draft; this audit does not grant release approval.

## Durable item-level ledger

See `data/ccrn/clinical-quality-review-ledger.json` for the 600 question-level statuses and reference-source records. The ledger deliberately distinguishes editorial clinical review from source identity verification and claim-level evidence matching.


## Authoritative source synchronization and structural preservation

All cardiovascular revisions are now synchronized between their authoritative section JSON files and the runtime aggregate. The pre-existing runtime-only revision to `CCRN-ADULT-0459` was synchronized back into its multisystem section source so the bank validator compares identical content. The exact 600-question count, all six domain allocations, unique sequential IDs, and 150/150/150/150 answer-key distribution are preserved after repositioning options in the revised cardiovascular items. The runtime release status remains `draft_needs_evidence_based_verification` pending the full clinical and evidence audit.


## Cardiovascular duplicate-resolution completion

The intra-cardiovascular overlap review is complete. Near-duplicate scenarios were differentiated while retaining the question count and answer-key distribution: unstable AF vs elective cardioversion planning, RV infarction vs posterior MI, temporary capture failure vs permanent pacemaker output failure vs failure to sense, acute MR vs post-TAVR coronary obstruction, VF vs asystole, endocarditis abscess vs blood-culture collection, transplant rejection vs allograft vasculopathy, tamponade vs postpericardiotomy syndrome, and postoperative AF instability vs post-bypass vasoplegia. Related clinical concepts remain intentionally represented with distinct contexts and learning objectives; no unresolved redundant pair remains within this 78-item domain review.


## Older cardiovascular references retained after currency review

Four pre-2022 source records remain in this 78-question phase. They are not treated as automatically obsolete:

- 2021 ESC acute/chronic heart-failure guideline: retained as complementary guidance alongside the 2022 AHA/ACC/HFSA guideline.
- 2020 KDIGO acute-hyperkalemia conference review: citation metadata corrected and source retained; no superseding KDIGO emergency-hyperkalemia consensus was identified in this review.
- 2012 EAST blunt-cardiac-injury screening guideline: retained as foundational screening guidance, supplemented by the 2024 BCI review and 2025 WSES-AAST thoracic-trauma guideline.
- 2020 SCAI transradial access consensus: retained as the specific professional-society source for radial-access complications; no superseding specific consensus was identified in this review.

All four retained older sources have a question-level currency note in the ledger. Their presence is intentional and does not indicate an unresolved citation.


## Respiratory phase review — complete

The respiratory domain (`CCRN-ADULT-0079`–`CCRN-ADULT-0150`) has completed item-by-item editorial review of stems, options, keyed answers, rationales, distractor explanations, clinical pearls, and learning objectives. All 72 questions were reviewed. Materially revised items include 117, 119, 123, 125, 128, 129, 130, 131, 132, 133, 135, 136, 139, 143, 144, 145, 148, 149, and 150.

The respiratory phase contains **102 reference instances across 36 unique source records**. Source identity, publication metadata, and question-objective relevance were checked for all 36. No respiratory reference remains unresolved. Eight older unique source records account for 13 reference instances; each is retained with a documented currency rationale in the ledger rather than automatically discarded.

### Respiratory content and overlap corrections

- Replaced duplicated secretion-readiness material with a selective cuff-leak test and pre-extubation corticosteroid decision (`0123`).
- Differentiated chest-tube obstruction (`0119`), expected cessation of air leak after re-expansion (`0129`), persistent postoperative air leak (`0109`), and complete tube dislodgement (`0120`).
- Replaced a duplicate post-thoracentesis pneumothorax item with re-expansion pulmonary edema (`0125`).
- Differentiated elevated peak pressure from increased resistance (`0087`) and elevated peak plus plateau pressure from reduced compliance (`0128`).
- Replaced duplicate COPD oxygen-target recall with the mechanisms of oxygen-induced hypercapnia (`0130`).
- Replaced a duplicate severe-asthma deterioration item with IV magnesium escalation (`0131`).
- Differentiated initial aspiration airway protection (`0090`) from later secondary bacterial aspiration pneumonia (`0132`).
- Replaced duplicate ventilator disconnection material with endotracheal cuff-leak troubleshooting (`0135`).
- Replaced a duplicate air-leak complication with early VV-ECMO center assessment for refractory severe ARDS (`0136`).
- Replaced duplicate conservative-fluid content with higher PEEP without prolonged recruitment maneuvers (`0139`).
- Differentiated COPD NIV initiation (`0083`) from prophylactic postextubation NIV in high-risk patients (`0143`).
- Differentiated NIV for cardiogenic pulmonary edema (`0100`) from IV nitrate treatment of hypertensive pulmonary edema (`0144`).
- Differentiated high-risk PE recognition (`0084`), intermediate-high-risk PE without shock (`0117`), and post-thrombolysis monitoring (`0145`).
- Replaced duplicate ARDS shunt physiology with physiologic dead-space ventilation (`0150`).
- Added a separate severe-CAP corticosteroid question aligned to the 2026 ATS update (`0149`).

### Respiratory reference currency notes

- The 2016 ATS/IDSA HAP/VAP treatment guideline remains the official adult treatment guideline as of December 2026; IDSA lists its next update in development for 2027 Q4. The 2022 SHEA/IDSA/APIC document is the separate prevention update.
- The 2006 FACTT trial is retained as foundational evidence for conservative fluid management after initial ARDS stabilization, alongside the 2026 Surviving Sepsis Campaign guideline.
- The 2019 ATS/IDSA CAP guideline remains the baseline for recommendations not superseded by the 2026 ATS focused update; both are cited.
- The 2017 ERS/ATS NIV guideline remains the specific source for NIV in acute cardiogenic pulmonary edema; the 2026 ATS noninvasive respiratory support guideline supplements broader acute respiratory failure recommendations.
- The 2019 TRALI consensus definition remains the current referenced consensus; the 2023 AABB TACO bulletin was updated to the March 2026 version.
- The 2021 NSW Health tracheostomy guide is supplemented by a 2026 emergency-management reference. The 2021 EHA methemoglobinemia recommendations remain current and the EHA page was updated in 2025.
- The 2017 ATS/CHEST liberation guideline is retained for selective cuff-leak testing; the 2024 AARC guideline provides newer SBT and patient-ventilator assessment recommendations.

The respiratory domain is complete at the content and evidence-review level. The remaining domains and final 36 pending questions are now also complete. The final integrated validation is pending the GitHub Actions run triggered by this commit.


## Multisystem phase review — complete

All 96 multisystem questions (CCRN-ADULT-0385–0480) have question-level clinical review outcomes recorded in the tracker. The review covers acute shock, sepsis, trauma, transfusion complications, toxicology, and complex multisystem deterioration. No pending multisystem items remain.

## Endocrine, hematology, GI, renal/GU, and integumentary phase review — complete

All 126 questions (CCRN-ADULT-0151–0276) are now Evidence-reviewed. The final 36 pending questions were completed in this pass. The final references were checked; additional sources were added where necessary and mismatched references removed or corrected.

Material corrections in the final batch:
- `0189`: replaced a misattributed DOI with the AASLD acute-liver-failure update and a 2022 liver-ICU review.
- `0192`: corrected the HIT taxonomy mismatch and incorrect 2019 ITP citation title; clarified hemodynamic instability as critical bleeding and added the 2026 emergency ITP critical-bleeding guideline.
- `0194`: replaced an inapplicable primary-adrenal-insufficiency source with the 2024 glucocorticoid-induced adrenal-insufficiency guideline.
- `0206`: removed a procalcitonin paper that did not directly support anastomotic-leak diagnosis and added the 2024 SIS guideline.
- `0207`: added an adult escharotomy clinical practice guideline.
- `0208`: added the 2026 CRRT citrate-anticoagulation Delphi consensus.
- `0209`: corrected the IDSA catheter-related bloodstream infection DOI; the official 2009 guideline remains current while an update is in progress.
- `0210`: removed an AHRQ telemedicine cellulitis guide that addressed outpatient/mild cellulitis rather than severe inpatient infection.
- `0214`: added the 2026 ESGE peptic-ulcer bleeding guideline for selective airway protection.
- `0222`: replaced a secondary StatPearls reference with the 2022 AAST rhabdomyolysis consensus.
- `0234`: corrected the response to immediate transfusion cessation rather than slowing the transfusion.
- `0235`: corrected a distractor explanation that had described the wrong option.
- `0239`: corrected an ITP DOI incorrectly cited as an ISTH TTP guideline; added the correct 2020 ISTH TTP diagnosis and treatment guidelines.

Older references were not automatically discarded. KDIGO 2012 remains the published AKI guideline while the public-review draft is titled the KDIGO 2027 AKI/AKD guideline (March 2026 draft); the 2009 IDSA catheter-infection guideline remains the official guideline while its update is in progress; older endocrine and infectious-disease guidance is retained where no superseding finalized guideline was identified.

## Musculoskeletal, neurological, and behavioral/psychosocial phase review — complete

All 108 questions (CCRN-ADULT-0277–0384) have question-level clinical and evidence review outcomes recorded. The review covers neurologic emergencies, neuromuscular failure, seizures, spinal injury, stroke, delirium/agitation, and musculoskeletal complications. Item-specific learning objectives and 2025–2026 guidance updates are recorded in the tracker. No pending items remain.

## Professional Caring and Ethical Practice phase review — complete

All 120 questions (CCRN-ADULT-0481–0600) have question-level clinical and evidence review outcomes recorded. Review covers ethical/legal responsibilities, communication, patient/family-centered care, end-of-life care, quality/safety, delegation, and professional practice. No pending items remain.

## Final evidence and ledger reconciliation

- Question-level clinical/evidence review: **600 / 600 complete; 0 pending**.
- Final pending-batch review: **36 questions** directly rechecked; all current references are represented in the ledger.
- The question-level tracker and structured ledger are reconciled to the current bank content and exact reference URLs.
- Reference records are regenerated from the runtime bank so removed/orphaned ledger references are dropped and all current references are represented.
- The structured ledger records each reference's source identity, claim-support, currency outcome, and whether the basis was the existing item-level tracker/prior source review or a direct source lookup in the final batch.
- Current reference inventory: **733 instances across 338 unique URLs**; 138 instances predate 2022 and 82 predate 2020.
- Full integrated CI remains pending the latest commit; no merge or deployment was performed.
