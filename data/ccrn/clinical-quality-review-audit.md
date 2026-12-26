# CCRN Adult Clinical Quality Review — Progress Ledger

**As of:** 2026-12-26  
**Branch:** `feat/aacn-ccrn-adult-foundation`  
**Question bank:** `data/ccrn/questions.json`  
**Bank size:** 600 (unchanged)  
**Blueprint domains:** 6

## Current phase

The first 78 cardiovascular questions (`CCRN-ADULT-0001`–`CCRN-ADULT-0078`) have completed editorial clinical-content review covering the stem, options, keyed answer, rationale, distractor explanations, clinical pearl, and learning objective. Each linked source was checked for identity and currency, and each question-reference pairing was reviewed for relevance to the assigned clinical objective. The question-level ledger records these outcomes.

## Progress

| Domain / phase | Questions | Clinical editorial review | Reference claim review |
|---|---:|---|---|
| Cardiovascular | 78 | Complete | Complete |
| Respiratory | 72 | Complete | Complete |
| Multisystem | 96 | Not started | Not started |
| Endocrine / hematology / immunology / GI / renal-GU / integumentary | 126 | Not started | Not started |
| Musculoskeletal / neurological / behavioral-psychosocial | 108 | Not started | Not started |
| Professional caring / ethical practice | 120 | Not started | Not started |
| **Total** | **600** | **150 / 600 reviewed** | **In progress** |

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

### Remaining overlap flags for the full-bank duplicate audit

These pairs or clusters were reviewed as related concepts but need to be compared against the other 522 questions before the full-bank duplicate audit can be closed:

- RV infarction / preload dependence: `0002`, `0049` (the latter was rewritten to posterior MI).
- Acute pulmonary edema / respiratory support: `0007`, `0013`, `0052`.
- Tamponade / pericardial constraint across postoperative, inflammatory, traumatic, and post-MI contexts: `0008`, `0019`, `0031`, `0037`, `0054`, `0070`.
- Cardiogenic shock and perfusion response: `0003`, `0043`, `0067`, `0076`.
- Aortic dissection and branch-vessel complications: `0009`, `0038`, `0058`, `0069`.
- Acute post-MI mechanical complications: `0024`, `0025`, `0037`, `0068`.
- AF and postoperative AF: `0010`, `0022`, `0040` (rewritten), `0072`.
- Pacing malfunction: `0016`, `0059` (rewritten), `0077`.
- Limb ischemia after arterial or large-bore access: `0020`, `0051`.

The overlap flags are not all confirmed duplicates; they are retained for the complete cross-bank semantic review.

## Reference-source identity audit

The cardiovascular phase currently contains **114 reference instances across 45 unique source records**. Source identity, publication metadata, and accessible source pages have now been independently checked for all 45 unique records. Four source-mapping improvements were made during this check: the IABP StatPearls entry is dated 2023 (last updated April 24, 2023), not 2024; and the KDIGO acute-hyperkalemia review's correct DOI is `10.1097/MEJ.0000000000000691`, not the unrelated DOI previously recorded. The corrected KDIGO citation now identifies the actual European Journal of Emergency Medicine review arising from a KDIGO conference. The IABP citation now has its correct 2023 last-update year and exact title. Question 34 now cites the 2023 AHA postoperative-ischemia scientific statement and 2024 ESC chronic coronary syndromes guideline instead of relying on a 2021 revascularization guideline that explicitly notes limited evidence for acute graft failure. Question 54 now includes the 2025 WSES-AAST thoracic trauma guideline for the trauma/tamponade context.

A source's existence or metadata check does not automatically establish that it supports every claim in every mapped question. The ledger therefore keeps claim-to-source support status separate and open until each question-reference pairing has been checked. Source identity is verified for all 45 unique sources; item-level claim matching remains in progress. Older sources are not automatically rejected; the 2012 EAST blunt cardiac injury guideline, for example, remains an identifiable professional-society guideline, with a 2024 review also cited for current context.

## Current structural constraints

The bank remains at 600 questions. The six domain counts remain:
- Cardiovascular: 78
- Respiratory: 72
- Endocrine / hematology / immunology / GI / renal-GU / integumentary: 126
- Musculoskeletal / neurological / behavioral-psychosocial: 108
- Multisystem: 96
- Professional caring / ethical practice: 120

The bank release status remains `draft_needs_evidence_based_verification`. No question has been marked as fully evidence-verified or release-approved by this progress document.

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

The respiratory domain is complete at the content and evidence-review level. Full-bank cross-domain duplicate analysis and final integrated validation remain open until the other four domains are reviewed.
