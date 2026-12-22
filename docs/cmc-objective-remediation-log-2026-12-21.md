# CMC objective-remediation log — 2026-12-21

## Summary

- At the time of this 2026-12-21 remediation snapshot, the CMC bank contained 1,025 questions (`CMC-0001`–`CMC-1025`). The current integration branch has since expanded to 1,026 questions (`CMC-0001`–`CMC-1026`); see the dated 2026-11-19 blueprint-alignment entries below and the current `content/cmc/README.md`.
- **105 unique question IDs** received objective refinement during duplicate/near-duplicate remediation and content-quality updates.
- No CMC question records were deleted, and no question IDs were renumbered.
- Exact-stem duplicate detection is now clear: **0 exact duplicate pairs**.
- The 211 / 216 / 453 / 145 domain counts are the historical 1,025-question snapshot, not the current inventory.

The revisions replaced overlapping or overly broad tested objectives with more distinct clinical decisions, clarified diagnostic-versus-management objectives, and refreshed selected evidence references. Every revised item retains its original question ID and four-option format.

## Question IDs touched

CMC-0069, CMC-0090, CMC-0104, CMC-0108, CMC-0111, CMC-0129, CMC-0130, CMC-0134, CMC-0141, CMC-0143, CMC-0149, CMC-0174, CMC-0183, CMC-0189, CMC-0195, CMC-0203, CMC-0204, CMC-0208, CMC-0218, CMC-0225, CMC-0239, CMC-0245, CMC-0273, CMC-0281, CMC-0323, CMC-0342, CMC-0343, CMC-0344, CMC-0359, CMC-0371, CMC-0419, CMC-0423, CMC-0425, CMC-0432, CMC-0428, CMC-0431, CMC-0444, CMC-0446, CMC-0467, CMC-0476, CMC-0481, CMC-0487, CMC-0488, CMC-0497, CMC-0501, CMC-0502, CMC-0527, CMC-0568, CMC-0709, CMC-0714, CMC-0742, CMC-0766, CMC-0810, CMC-0812, CMC-0815, CMC-0823, CMC-0834, CMC-0839, CMC-0841, CMC-0850, CMC-0852, CMC-0855, CMC-0856, CMC-0859, CMC-0860, CMC-0866, CMC-0873, CMC-0874, CMC-0875, CMC-0882, CMC-0883, CMC-0888, CMC-0895, CMC-0899, CMC-0905, CMC-0906, CMC-0908, CMC-0916, CMC-0918, CMC-0921, CMC-0928, CMC-0938, CMC-0942, CMC-0947, CMC-0949, CMC-0954, CMC-0958, CMC-0960, CMC-0963, CMC-0973, CMC-0976, CMC-0977, CMC-0979, CMC-0982, CMC-0987, CMC-0988, CMC-0990, CMC-0995, CMC-0996, CMC-0997, CMC-0999, CMC-1000, CMC-1001, CMC-1024

## Current audit artifacts

- CMC objective-overlap screen: `data/cmc/duplicate-screen-latest.json` (also uploaded by the `PrepEd question-bank validation` workflow).
- CMC reference inventory: `data/cmc/reference-audit.json`, with detailed shards for questions 0001–0500 and 0501–1025.
- Structural and content checks: `npm run validate:cmc`.


## Additional objective differentiation — 2026-12-21

- `CMC-0227` now tests first-line vagal maneuvers for stable regular narrow-complex SVT, distinct from unstable tachycardia management.
- `CMC-0640` now tests apixaban-associated intracerebral hemorrhage reversal, distinct from warfarin reversal in `CMC-0082`.
- `CMC-0954` now tests anti-inflammatory treatment of transient inflammatory constriction, distinct from chronic constriction/pericardiectomy in `CMC-0204`.
- `CMC-0767` now tests pulmonary capillary wedge V-wave interpretation in acute severe MR, distinct from papillary-muscle-rupture recognition (`CMC-0101`) and treatment principles (`CMC-0230`). It is classified under Monitoring and Diagnostics.


## Additional CMC domain and objective reconciliation — 2026-12-21

- `CMC-0155` now tests first-line anti-inflammatory treatment for acute pericarditis (Therapeutic Interventions), distinct from diagnostic recognition in `CMC-0009`.
- `CMC-0337` now tests intubation for impending respiratory failure in status asthmaticus, distinct from IV magnesium adjunct therapy in `CMC-0190`.
- `CMC-0762` now tests interpretation of invasive coronary function testing for microvascular angina (Monitoring and Diagnostics).
- `CMC-0537` now tests initial assessment of an abruptly non-draining mediastinal chest tube (Monitoring and Diagnostics), distinct from tamponade recognition in `CMC-0111`.
- `CMC-0908` now tests TEE evaluation for suspected CIED lead infection (Monitoring and Diagnostics), distinct from extraction/management in `CMC-0410`.
- `CMC-0116` now tests immediate non-heparin anticoagulation for suspected HIT (Therapeutic Interventions), distinct from recognition in `CMC-0026`.
- `CMC-0412` now tests VV-ECMO evaluation for refractory ARDS (Therapeutic Interventions), distinct from prone positioning in `CMC-0177`.
- Actual domain inventory after these corrections: Cardiovascular 207; Non-Cardiovascular 214; Therapeutic Interventions 455; Monitoring and Diagnostics 149; total 1,025.

- `CMC-0116` now tests reversal of premature warfarin initiation during acute HIT, distinct from immediate non-heparin anticoagulation in `CMC-0130`.
- `CMC-0412` now tests selected use of short-course neuromuscular blockade in early severe ARDS, distinct from VV-ECMO referral in `CMC-0281`.
- `CMC-0908` now tests FDG-PET/CT as adjunct imaging for suspected CIED infection after nondiagnostic echocardiography, distinct from TEE for prosthetic-valve endocarditis in `CMC-0907`.


## Latest full-bank duplicate screen — 2026-12-21

- Latest CMC overlap screen: 1,025 questions, 0 exact normalized-stem pairs, 19 similarity candidates.
- All 19 candidates were adjudicated and retained as distinct clinical objectives. No questions were deleted.
- Full dispositions: `docs/cmc-duplicate-audit-2026-12-21.md`.


## Reference source corrections — 2026-12-21

- CMC-0195, CMC-0568, CMC-0767, CMC-0873, and CMC-0899 had an invasive-hemodynamic reference incorrectly mapped to the DOI for the 2018 Fourth Universal Definition of MI. Their source was corrected to the 2026 AHA scientific statement on standardized invasive hemodynamic protocols. The 2018 MI definition remains mapped to CMC-0250 and CMC-0775.
- CMC-0969 was updated to the 2024 ADQI/International Club of Ascites HRS-AKI criteria; a fixed 48-hour albumin challenge is no longer presented as mandatory.
- 2025 ISTH focused TTP update and 2026 KDIGO AKI public-review draft are tracked in the source-currency audit metadata.


## Alignment with the AACN CMC Test Plan effective 2026-11-19

- Reclassified CMC-0069 and CMC-0369 under Monitoring and Diagnostics (laboratory testing); CMC-0171 and CMC-0312 under Therapeutic Interventions (adrenal-crisis pharmacology); and mapped CMC-0114 and CMC-0243 to the official Shock States topic. CMC-0385 remains under Thyroid Disorders.
- Revised CMC-0489 to test Venturi-mask selection for controlled oxygen delivery in COPD.
- Added CMC-1026 for pleural chest-tube air-leak troubleshooting, addressing a specific 2026 blueprint topic that previously lacked a dedicated question.
- CMC bank now contains 1,026 sequential questions. Actual domain counts: Cardiovascular 207; Non-Cardiovascular 210; Therapeutic Interventions 458; Monitoring and Diagnostics 151.

- CMC-0965 was differentiated from CMC-0489: it now tests HFNC for acute hypoxemic respiratory failure and cites the 2022 ERS HFNC guideline; CMC-0489 remains the Venturi-mask controlled-oxygen question for COPD. CMC-0965 moved to Therapeutic Interventions.


## Current integration-head status — 2026-12-22

- Current bank: 1,026 questions, `CMC-0001` through `CMC-1026`; actual domain counts: 207 / 209 / 459 / 151.
- Duplicate audit: 0 exact normalized-stem pairs; 15 near-duplicate candidates reviewed and retained as distinct objectives; no questions deleted.
- Reference currency work: replaced the 2018 methemoglobinemia reference in CMC-0268 and CMC-0516 with the 2025 AHA special-circumstances resuscitation guideline; replaced the 2018 resistant-hypertension statement in CMC-0780 with the 2025 multisociety adult hypertension guideline; replaced the 2021 SCCT coronary CTA consensus in CMC-0761 with the 2026 SCCT update; added the 2025 ISTH focused TTP update to CMC-0964 while retaining the 2020 guideline for its unchanged immune-TTP recommendations; replaced the 2019 WMS heat-illness guideline in CMC-0319 with the 2024 WMS update; and added the 2023 AAAAI/ACAAI anaphylaxis practice parameter as a companion source to the WAO 2020 guidance in CMC-0224, CMC-0565, and CMC-0944.
- Current reference inventory: 1,128 instances / 350 normalized URLs / 285 pre-2022 instances; 0 missing years or URLs; 57 pending source groups / 84 pending reference instances.
- Question IDs and answer keys were preserved in the reference updates.


## Additional CMC objective differentiation — 2026-12-22

- `CMC-0416` was rewritten to test Revised Atlanta classification when a patient has a local peripancreatic fluid collection without organ failure (moderately severe disease). This distinguishes it from `CMC-0164`, which tests severe disease with persistent organ failure. The 2024 ACG acute pancreatitis guideline and Revised Atlanta classification references remain attached; ID and answer key are preserved.
- `CMC-0475` was rewritten to test temporary pacemaker failure to pace (no pacing spikes despite absent intrinsic ventricular activity), distinct from `CMC-0037` failure to capture (visible spikes without subsequent QRS complexes). The current 2025 AHA bradycardia guidance is retained as the supporting reference; ID and answer key are preserved.
- The 2026-12-22 full-bank overlap screen reports 1,026 questions, 0 exact-stem pairs, and 15 similarity candidates; all 15 were reviewed and retained as distinct objectives. No questions were deleted.
