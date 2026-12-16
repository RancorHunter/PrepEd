# CMC Batch 1 — Evidence-Based Clinical Review

**Batch:** 001 (CMC-0001–CMC-0050)  
**Branch:** `feat/cmc-certification-foundation`  
**Review completed:** 2026-12-16  
**Status:** **Complete — 50/50 evidence-based verified.** Batch 2 may now begin.

## Scope and method

All 50 questions were reviewed in sequence. The review covered the clinical premise, single best answer, option defensibility, rationale, distractor explanations, clinical pearl, and relevance/currency of the cited evidence. Questions 1–500 remain protected from learning-objective rewrites; Batch 1 edits were limited to identified clinical clarification/correction and evidence-reference improvements. This is evidence-based content verification, not independent clinician sign-off.

## Clinical corrections committed

1. **CMC-0018 — COPD/ABG:** Clarified primary respiratory acidosis and modest bicarbonate elevation; the values alone do not establish acute versus acute-on-chronic hypercapnia. Added comparison with prior ABGs and prompt assessment of somnolence/ventilatory decompensation.
2. **CMC-0024 — Continuous-flow LVAD:** Clarified that an awake, conversant patient may lack a palpable pulse; assess perfusion/device function and obtain Doppler-derived BP/MAP under the LVAD protocol. Retained emergency-response caveat for an unresponsive patient without signs of circulation.
3. **CMC-0039 — AF cardioversion:** Added the guideline-based anticoagulation/imaging strategy for AF ≥48 hours or uncertain duration and at least 4 weeks of anticoagulation after cardioversion.
4. **CMC-0042 — Post-ROSC temperature control:** Updated to 2025 AHA guidance: protocolized temperature control 32°C–37.5°C, with at least 36 hours reasonable for adults unresponsive to verbal commands.
5. **CMC-0002 — Posterior MI ECG pattern:** Removed a potentially ambiguous deep T-wave inversion pattern that could suggest Wellens syndrome. Reframed the ECG as horizontal ST depression with tall R waves and upright T waves in V1–V3, a more characteristic reciprocal pattern of posterior infarction. Updated the rationale and pearl accordingly.

## Evidence/reference remediation committed

- Replaced all generic ACC, SCAI, and ASE landing-page placeholder citations with specific source documents. No generic placeholder references remain in Batch 1.
- Updated **CMC-0013** to the correct DOI for the KDIGO acute-hyperkalemia conference report: 10.1097/MEJ.0000000000000691.
- Updated **CMC-0017** and **CMC-0030** to the 2026 Surviving Sepsis Campaign guideline; CMC-0030 also cites current FDA/DailyMed norepinephrine extravasation instructions.
- Updated **CMC-0018** to the 2026 GOLD report.
- Updated **CMC-0029, CMC-0043, and CMC-0048** to the 2025 ACC cardiogenic shock consensus statement for perfusion reassessment and hemodynamic monitoring.
- Updated **CMC-0038** from a single case report to the EHRA expert consensus/practical guide, which documents lead dislodgement, perforation, and diaphragmatic/intercostal stimulation.
- Added current FDA/DailyMed empagliflozin labeling to **CMC-0035** for euglycemic ketoacidosis symptoms and perioperative withholding.
- Retained older references only where they remain the applicable published standard or directly support the foundational concept and no newer final replacement was identified (including KDIGO AKI 2012, ASH HIT 2018, ASA moderate sedation 2018, ERS/ATS NIV 2017, and the IABP expert consensus).

### KDIGO AKI currency — CMC-0012, CMC-0013, CMC-0041

KDIGO's current site identifies the 2026 AKI/AKD guideline as a public-review draft and lists the 2012 AKI guideline as the final guideline. The draft is not treated as a final clinical recommendation. The 2012 KDIGO guideline is therefore retained for the relevant AKI/CRRT principles. The unrelated 2024 CKD citation was removed from CMC-0012.

## Final question-level disposition

**Evidence-based verified (50):** CMC-0001 through CMC-0050.

**Corrected:** CMC-0002, CMC-0018, CMC-0024, CMC-0039, CMC-0042.

**Reference-specific updates/remediation:** CMC-0001, CMC-0003, CMC-0006–0010, CMC-0012–0015, CMC-0017–0021, CMC-0022–0026, CMC-0029–0030, CMC-0035, CMC-0038, CMC-0040–0041, CMC-0043–0044, CMC-0046, CMC-0048, CMC-0050, plus other previously specific citations reviewed and retained.

**Pending evidence verification:** None in Batch 1.

## Repository integrity verification

Fetched Batch 1 back from GitHub after the final update and confirmed:

- Exactly 50 questions.
- Sequential IDs CMC-0001 through CMC-0050.
- All 50 records have `clinicalReviewStatus: "evidence_based_verified"`.
- Batch status is `evidence_based_verified`.
- Domain allocation remains unchanged: Domain I = 10; Domain II = 10; Domain III = 22; Domain IV = 8.
- Question count, order, IDs, and blueprint allocation are preserved.

## Disposition

**Batch 1 is complete.** It has no outstanding evidence/reference remediation or question-level verification items. Proceed to Batch 2 and repeat the same sequential review process.
