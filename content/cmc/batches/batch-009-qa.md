# CMC Batch 9 Authoring QA — CMC-0401–0450

**Branch:** `feat/cmc-certification-foundation`  
**Production file:** `content/cmc/batches/batch-009.json`  
**Disposition: HOLD — objective duplication requires revision before acceptance.**

## Structural validation

- 50 sequential IDs: CMC-0401–0450.
- Domain allocation: Cardiovascular 11; Non-Cardiovascular 11; Therapeutic Interventions 22; Monitoring & Diagnostics 6.
- Answer-key distribution: A 13; B 12; C 13; D 12.
- Four answer options, one key, rationale, three distractor explanations, clinical pearl, and reference are present for each item.
- All items remain `draft_needs_independent_clinical_review`.
- Structural checks passed after fetching the committed JSON.
- The batch has been flagged `needs_revision` because the objective-duplication gate did not pass.

## Duplicate-objective findings against existing bank files

A comparison of subcategories and tested objectives against batches 001–003 and 006–008 identified substantial overlap. These are not all verbatim duplicates; they repeat the same principal learning objective and therefore require replacement with genuinely distinct objectives.

| Batch 9 ID | Overlapping prior item(s) | Overlap |
|---|---|---|
| CMC-0401 | CMC-0252 | SCAD |
| CMC-0402 | CMC-0251 | Vasospastic angina |
| CMC-0404 | CMC-0358 | Dynamic LVOT obstruction in HCM |
| CMC-0405 | CMC-0302 | Accessory-pathway/pre-excitation risk |
| CMC-0407 | CMC-0361 | Acute aortic regurgitation |
| CMC-0410 | CMC-0259 | CIED infection/lead endocarditis |
| CMC-0412 | CMC-0281 | ARDS prone positioning |
| CMC-0413 | CMC-0335 | VAP prevention |
| CMC-0414 | CMC-0263 | Acute liver failure |
| CMC-0415 | CMC-0316 | Variceal hemorrhage |
| CMC-0416 | CMC-0315 | Acute pancreatitis |
| CMC-0419 | CMC-0320, CMC-0371 | Acute compartment syndrome |
| CMC-0421 | CMC-0269 | Serotonin syndrome |
| CMC-0422, CMC-0438 | CMC-0265 | Malignant hyperthermia (recognition and treatment) |
| CMC-0423 | CMC-0325 | Unstable tachyarrhythmia/cardioversion |
| CMC-0424 | CMC-0079 | Adenosine for SVT |
| CMC-0425 | CMC-0089, CMC-0373 | VF defibrillation |
| CMC-0427 | CMC-0022, CMC-0023 | IABP timing |
| CMC-0428 | CMC-0274 | LVAD low-flow alarm |
| CMC-0430 | CMC-0332 | Citrate anticoagulation during CRRT |
| CMC-0431 | CMC-0318 | Acute hemolytic transfusion reaction |
| CMC-0432 | CMC-0083 | Factor Xa inhibitor-associated bleeding/reversal |
| CMC-0433 | CMC-0085 | IV insulin therapy/transition |
| CMC-0434 | CMC-0294 | Refractory status epilepticus |
| CMC-0435 | CMC-0281, CMC-0336 | ARDS lung-protective/rescue ventilation |
| CMC-0436 | CMC-0316 | Variceal hemorrhage management |
| CMC-0437 | CMC-0315 | Acute pancreatitis fluid management |
| CMC-0439 | CMC-0420 | Autonomic dysreflexia (internal batch duplication) |
| CMC-0440 | CMC-0320, CMC-0371 | Compartment syndrome treatment |
| CMC-0441 | CMC-0263 | Acute liver failure |
| CMC-0442 | CMC-0135, CMC-0310 | PE reperfusion in shock/arrest |
| CMC-0444 | CMC-0336 | VV-ECMO for refractory ARDS |
| CMC-0445 | CMC-0099, CMC-0299 | Arterial-line damping/waveform |
| CMC-0446 | CMC-0296 | ETCO2 during CPR |
| CMC-0448 | CMC-0295 | Continuous EEG for nonconvulsive seizures |
| CMC-0449 | CMC-0395 | Lactate trend in shock |
| CMC-0450 | CMC-0297 | Mixed venous oxygen saturation |

## Items with potentially distinct objectives

CMC-0403 (congenital long-QT syndrome risk recognition), CMC-0406 (postpericardiotomy syndrome), CMC-0408 (left atrial myxoma), CMC-0409 (Ebstein anomaly), CMC-0411 (late Kawasaki coronary aneurysm), CMC-0417 (abdominal compartment syndrome), CMC-0418 (electrical injury/rhabdomyolysis), CMC-0426 (stable monomorphic VT), CMC-0429 (rebound after inhaled nitric oxide withdrawal), CMC-0443 (electrical-injury-associated VF), and CMC-0447 (CPP calculation) appear more distinct from the retrieved prior-batch subcategory list. They still require independent clinical review and full objective-level comparison.

## Missing source files

The expected JSON files for batches 004 and 005 were not available at the expected repository paths during this comparison. Therefore the cross-bank duplicate audit is incomplete for CMC-0151–0250. The Batch 9 items must not be represented as duplicate-free until those batches are recovered and checked.

## Required next action

Replace repeated objectives with genuinely distinct CMC-level learning objectives while preserving the 11/11/22/6 blueprint allocation and 50-question numbering. Re-run the objective-level comparison across all prior batches, then independently clinically review all items. No question in this batch is clinically reviewed or release-approved.
