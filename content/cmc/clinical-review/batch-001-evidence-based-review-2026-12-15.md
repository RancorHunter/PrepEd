# CMC Batch 1 — Evidence-Based Clinical Review

**Batch:** 001 (CMC-0001–CMC-0050)  
**Branch:** `feat/cmc-certification-foundation`  
**Review date:** 2026-12-15  
**Review status:** First-pass clinical content review completed; source-level verification and reference remediation remain open.

## Scope and method
All 50 question records were reviewed in sequence for clinical premise, keyed answer, distractor defensibility, rationale, clinical pearl, and reference relevance. Current authoritative guidance was checked where applicable, including the 2025 ACC/AHA acute coronary syndrome guideline, 2023 ACC/AHA atrial fibrillation guideline, 2025 AHA post-cardiac-arrest guideline, and current ACC guideline index. This was a content review, not independent clinician sign-off.

## Corrections committed
- **CMC-0018 — COPD/ABG:** Clarified that pH 7.28 with PaCO2 62 and HCO3 28 is primary respiratory acidosis with only limited bicarbonate elevation; these values alone cannot distinguish acute from acute-on-chronic hypercapnia. Added need to compare prior ABGs and assess acute ventilatory decompensation.
- **CMC-0024 — Continuous-flow LVAD:** Reframed the stem to specify an awake, conversant patient. Clarified that absent palpable pulse can be expected with continuous-flow support; assess perfusion/device function and obtain Doppler-derived BP/MAP per protocol. Added emergency protocol caveat for an unresponsive patient without signs of circulation.
- **CMC-0039 — AF cardioversion:** Added the guideline-specific strategy for AF ≥48 hours or uncertain duration: at least 3 weeks therapeutic anticoagulation or imaging to exclude intracardiac thrombus before elective cardioversion, with anticoagulation established before and continued for at least 4 weeks afterward.
- **CMC-0042 — Post-ROSC temperature control:** Updated to 2025 AHA guidance: deliberate protocolized temperature control, target range 32°C–37.5°C, and at least 36 hours is reasonable for adults remaining unresponsive to verbal commands.

## Evidence sources consulted
- 2025 ACC/AHA/ACEP/NAEMSP/SCAI Acute Coronary Syndromes Guideline: https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309
- 2023 ACC/AHA/ACCP/HRS Atrial Fibrillation Guideline, cardioversion anticoagulation: https://www.jacc.org/doi/full/10.1016/j.jacc.2023.08.017
- 2025 AHA Post-Cardiac Arrest Care Guideline: https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/post-cardiac-arrest-care
- ACC current guideline library: https://www.acc.org/Guidelines

## Open evidence/reference issues
The following questions still use broad index/landing-page references rather than a specific supporting guideline or primary standard; replace these with the most directly relevant source and verify the precise claim before marking the item evidence-based verified:
CMC-0001, 0003, 0006–0010, 0013–0015, 0017–0021, 0022–0026, 0029–0030, 0035, 0038, 0040, 0043–0044, 0046, 0048, 0050.

Older source issue:
- CMC-0012, 0013, and 0041 cite the 2012 KDIGO AKI guideline. Confirm whether a newer final guideline or focused update supersedes the relevant recommendation; do not automatically discard an older guideline when it remains the current published standard.

## Disposition
- 50/50 records inspected in order.
- 4 questions substantively corrected and fetched back from GitHub.
- No other answer-key changes made in this pass.
- No question in this batch is marked `evidence_based_verified` solely on the basis of this first-pass review. Remaining source-specific verification and reference repairs are required before final batch sign-off.
- Batch count, IDs, domain allocation, and schema structure were preserved.
