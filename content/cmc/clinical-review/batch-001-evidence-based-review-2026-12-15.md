# CMC Batch 1 — Evidence-Based Clinical Review

**Batch:** 001 (CMC-0001–CMC-0050)  
**Branch:** `feat/cmc-certification-foundation`  
**Review date:** 2026-12-15; reference remediation updated 2026-12-16  
**Review status:** Clinical corrections and generic-reference remediation committed. Batch remains pending final question-by-question evidence verification; Batch 2 has not been started.

## Scope and method

All 50 records remain in their original order with IDs and allocation unchanged. The review considers clinical premise, keyed answer, distractor defensibility, rationale, clinical pearl, and direct source support. This is evidence-based content review, not independent clinician sign-off.

## Corrections committed

- **CMC-0018 — COPD/ABG:** Clarified that pH 7.28 with PaCO2 62 and HCO3 28 is primary respiratory acidosis with only limited bicarbonate elevation; these values alone cannot distinguish acute from acute-on-chronic hypercapnia. Added need to compare prior ABGs and assess acute ventilatory decompensation.
- **CMC-0024 — Continuous-flow LVAD:** Reframed the stem to specify an awake, conversant patient. Clarified that absent palpable pulse can be expected with continuous-flow support; assess perfusion/device function and obtain Doppler-derived BP/MAP per protocol. Added emergency protocol caveat for an unresponsive patient without signs of circulation.
- **CMC-0039 — AF cardioversion:** Added the guideline-specific strategy for AF ≥48 hours or uncertain duration: at least 3 weeks therapeutic anticoagulation or imaging to exclude intracardiac thrombus before elective cardioversion, with anticoagulation established before and continued for at least 4 weeks afterward.
- **CMC-0042 — Post-ROSC temperature control:** Updated to 2025 AHA guidance: deliberate protocolized temperature control, target range 32°C–37.5°C, and at least 36 hours is reasonable for adults remaining unresponsive to verbal commands.

## Reference remediation committed

The original broad landing-page references have been removed from every question in which they appeared. Thirty-two question records received question-specific evidence references, and the remaining references were retained where they already named a directly relevant guideline or standard. A fetched-back repository check confirmed:

- 50 question records remain, CMC-0001 through CMC-0050.
- No question IDs or domain allocations changed.
- Every question retains at least one reference.
- No generic “ACC Clinical Practice Guidelines,” “SCAI Clinical Documents,” or “ASE Guidelines and Standards” placeholder references remain.

Examples of the specific sources now cited include:

- **ACS / PCI / shock / vascular access:** 2025 ACC/AHA/ACEP/NAEMSP/SCAI ACS guideline.
- **Tamponade / pericarditis / pericardiocentesis:** 2025 ESC myocarditis and pericarditis guideline.
- **Aortic stenosis:** 2020 ACC/AHA valvular heart disease guideline.
- **Aortic dissection:** 2022 ACC/AHA aortic disease guideline.
- **NIV for cardiogenic pulmonary edema:** ERS/ATS NIV guideline.
- **Sepsis / vasopressors:** Surviving Sepsis Campaign 2021 guideline.
- **ICU delirium:** 2025 SCCM PADIS focused update.
- **HIT:** ASH 2018 HIT guideline.
- **ARDS ventilation:** 2024 ATS ARDS guideline update.
- **Procedural sedation capnography:** ASA moderate sedation guideline.
- **Norepinephrine extravasation:** FDA/DailyMed prescribing information.

### KDIGO currency decision — CMC-0012, CMC-0013, CMC-0041

The KDIGO AKI page confirms that the 2026 AKI/AKD guideline is currently a draft undergoing public review and is the first major update since 2012. It is not yet a final published guideline. Therefore, the 2012 KDIGO AKI guideline remains the current final KDIGO AKI guideline for these items. The unrelated 2024 CKD guideline was removed from CMC-0012. CMC-0013 now also cites the KDIGO acute-hyperkalemia conference report. CMC-0041 retains the 2012 AKI guideline for the CRRT recommendation in hemodynamically unstable patients.

## Evidence-source verification versus question verification

Reference cleanup is complete: no generic placeholder citations remain. However, a specific citation alone does not prove that every clinical statement in a question is correct. The batch's 50 records therefore remain `draft_needs_evidence_based_verification`; no question was upgraded merely because its references were replaced.

The final verification pass must still confirm each question's exact clinical premise, single best answer, rationale, every distractor explanation, clinical pearl, and whether each cited source directly supports the claims. Particular attention is required where an item relies on a practice standard, older guideline, textbook chapter, or case report rather than a contemporary society guideline. Any resulting clinical corrections must be committed and fetched back before the batch is closed.

## Disposition

- 50/50 records retained in sequence.
- Four substantive clinical corrections committed.
- 32 records received question-specific reference remediation.
- All generic placeholder references removed.
- KDIGO 2012 currency issue resolved: 2026 update is still draft/public-review, not a final guideline.
- **Batch 1 is not yet signed off as evidence-based verified.**
- **Do not begin Batch 2 until the final claim-by-claim verification pass is complete and this report is updated with verified and pending question IDs.**
