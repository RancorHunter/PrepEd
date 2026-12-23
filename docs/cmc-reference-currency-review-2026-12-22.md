# CMC Reference Currency Review — 2026-12-22

## Scope and method

Reviewed the existing CMC reference audit shards, question-bank validator, blueprint-coverage audit, overlap audit, duplicate disposition report, objective-remediation log, and CMC project README before changing anything. The existing tools already cover structural validation, current blueprint domain counts, exact-stem duplicate detection, near-duplicate candidate screening, and reference-manifest-to-question mapping. No parallel duplicate or blueprint audit was added.

The current bank remains 1,026 questions across 21 batches. The reference review was source-specific: a publication date alone was not treated as proof of supersession. Changes were limited to references where newer authoritative guidance directly addressed the tested objective.

## Source decisions and question changes

| Question(s) | Prior source | Decision | Current source |
|---|---|---|---|
| CMC-0268, CMC-0516 | 2018 methemoglobinemia recommendations | Replaced; 2025 AHA special-circumstances resuscitation guideline includes explicit life-threatening methemoglobinemia recommendations. | 2025 AHA CPR/ECC special circumstances, DOI 10.1161/CIR.0000000000001380 |
| CMC-0780 | 2018 AHA resistant-hypertension scientific statement | Replaced by the 2025 multisociety adult hypertension guideline, which includes updated resistant-hypertension recommendations. | 2025 AHA/ACC adult hypertension guideline, DOI 10.1016/j.jacc.2025.05.007 |
| CMC-0761 | 2021 SCCT coronary CTA consensus | Replaced by the 2026 SCCT interpretation/reporting update. The question remains about stable post-CABG graft-patency assessment using CCTA. | 2026 SCCT CCTA update, DOI 10.1016/j.jcct.2026.08.014 |
| CMC-0964 | 2020 ISTH TTP guideline | Retained as foundational for acute immune-TTP treatment; added the 2025 focused update. The update reports no change to 2020 recommendations for immune TTP while revising congenital TTP recommendations. | 2025 ISTH focused update, DOI 10.1016/j.jtha.2025.06.002 |
| CMC-0319 | 2019 WMS heat-illness guideline | Replaced with the 2024 WMS update, explicitly published as an update to the 2019 guideline. | 2024 WMS heat-illness update, DOI 10.1177/10806032241227924 |
| CMC-0224, CMC-0565, CMC-0944 | 2020 WAO anaphylaxis guidance | Retained as current international guidance; added the 2023 AAAAI/ACAAI practice parameter (published in 2024) as a companion because its authors explicitly state that it complements rather than replaces the 2020 GRADE guideline. | 2023 practice parameter, published 2024, DOI 10.1016/j.anai.2023.09.015 |

All four changes preserve question IDs and correct-answer keys. The 2025/2026 citations were added to the relevant question-level records and both audit shards were updated to reflect the active reference set.

## Existing audit artifacts inspected

- `scripts/validate-cmc-question-bank.mjs`: checks 21 batch boundaries, 1,026 sequential unique IDs, four-option structure, answer/rationale fields, adapter normalization, reference metadata, blueprint mappings, and exact normalized-stem duplicates.
- `scripts/audit-cmc-blueprint-coverage.mjs`: checks keyword-level coverage for 11 explicit 2026 AACN topics. This is a focused coverage screen, not a full semantic blueprint audit.
- `scripts/audit-cmc-question-overlap.mjs`: screens stem and correct-answer token similarity; candidate similarity is a review signal, not proof of duplication.
- `tests/cmc-question-bank.test.mjs`: verifies bank totals, domain counts, adapter normalization, duplicate-free stems, learner availability, and reference inventory/question mappings.
- `docs/cmc-duplicate-audit-2026-12-21.md`: records 0 exact duplicates and 17 reviewed near-duplicate candidates, all retained as distinct objectives.
- `docs/cmc-objective-remediation-log-2026-12-21.md`: historical remediation log, updated to distinguish the earlier 1,025-question snapshot from the current 1,026-question bank.

## Current reference inventory

- Questions: 1,026
- Active reference instances: 1,128
- Unique normalized URLs: 350
- Pre-2022 reference instances: 287
- Missing publication years: 0
- Missing URLs: 0
- Pending individual currency review: 46 deduplicated source groups / 57 reference instances

The two detail shards contain 565 and 580 reference instances, with 137 and 150 pre-2022 instances respectively. The summary, detail shards, README, and CMC regression-test assertions have been reconciled to these current totals.

## Remaining queue and limitations

The remaining 52 deduplicated source groups / 78 reference instances still require objective-specific checks. They include older foundational textbooks, landmark trials, classification frameworks, and older society guidance. They should not be mass-replaced solely due to publication age. Priority should go to treatment recommendations, device/procedure guidance, and sources where a current society guideline may have superseded a prior statement. After each batch of decisions, rerun `npm run validate:cmc` and `npm test` so question records and source manifests remain synchronized.

## Web-verified source checks

- 2025 AHA methemoglobinemia recommendations: AHA 2025 special-circumstances guideline and CPR/ECC page.
- 2025 resistant-hypertension guidance: 2025 AHA/ACC multisociety adult hypertension guideline.
- 2026 coronary CTA guidance: 2026 SCCT expert consensus update.
- 2025 TTP guidance: ISTH's official update page and the 2025 focused-update publication.


## Completed currency checks and reference correction — 2026-12-22

- **CMC-0220 reference correction:** DOI `10.1161/CIRCULATIONAHA.119.040631` resolves to a Type 2 myocardial-infarction paper, not a TRALI paper. CMC-0220 now cites the correct 2019 TRALI consensus redefinition, DOI `10.1111/trf.15311`, shared with CMC-0431. The Canadian Blood Services Professional Education resource continues to apply the 2019 TRALI Type I/II framework; the source group is marked current.
- The **2021 ACG upper-GI/ulcer bleeding guideline** remains the current ACG guideline for CMC-0065 and CMC-0163; the current guideline summary was updated September 2026.
- The **2018 ASA moderate procedural sedation guideline** remains listed in the official ASA practice-parameter index.
- The **2016 ATA hyperthyroidism/thyrotoxicosis guideline** remains listed in the official ATA professional-guidelines index; newer ATA thyroid guidelines address other domains.
- After these checks and the DOI correction, the CMC inventory remains **1,146 reference instances**, with **350 normalized URLs**, **285 pre-2022 instances**, and **52 pending source groups / 78 pending reference instances**.


## Current guideline companions added — 2026-12-22

- **Hemodynamic monitoring:** added the 2025 ESICM circulatory-shock/hemodynamic-monitoring guideline to CMC-0196, CMC-0345, and CMC-0495. The 2017 pulmonary-artery-catheter measurement chapter is retained for detailed technique.
- **Cardiac sarcoidosis:** added the 2024 AHA scientific statement to CMC-0359. The 2017 SNMMI-ASNC consensus remains the specific FDG-PET preparation/interpretation reference.
- **Durable mechanical circulatory support:** added the 2023 ISHLT 10-year guideline update to CMC-0274, complementing the 2021 AHA device-management statement.
- **SCAD:** added the 2021 ACC/AHA/SCAI Revascularization Guideline to CMC-0252, complementing the foundational 2018 AHA SCAD statement.
- These additions retain all prior question IDs and answer keys. The CMC inventory is now **1,134 reference instances**, **349 normalized URLs**, **285 pre-2022 instances**, and **47 pending source groups / 69 pending reference instances**.


## Cross-shard guideline mapping completed — 2026-12-22

The current companions were applied to every question that uses the retained foundational source, not just the first question-range shard:

- **2025 ESICM hemodynamic monitoring:** CMC-0196, CMC-0345, CMC-0495, CMC-0548, CMC-0549, CMC-0697, CMC-0797, CMC-0845, CMC-0846, and CMC-0948.
- **2024 AHA cardiac sarcoidosis:** CMC-0359 and CMC-0746.
- **2023 ISHLT mechanical circulatory support:** CMC-0274, CMC-0684, and CMC-0744.
- **2021 ACC/AHA/SCAI revascularization:** CMC-0252 and CMC-0707.

The source records in both reference-audit shards now map to the exact question IDs and instance counts. The reconciled CMC inventory is **1,145 references**, **349 normalized URLs**, **285 pre-2022 instances**, and **47 pending groups / 58 pending instances**.


## Final publication-year reconciliation — 2026-12-22

The two newly mapped 2021 revascularization references (CMC-0252 and CMC-0707) increase the pre-2022 instance count by two. The reconciled total is **287 pre-2022 instances**: **137** in the 001–010 shard and **150** in the 011–021 shard. Total active references remain **1,145**, with **349 normalized URLs**, **47 pending source groups**, and **58 pending reference instances**.


## Acute interstitial nephritis reference update — 2026-12-22

CMC-0469 now includes the 2025 review **Management of Acute Tubulointerstitial Nephritis** (DOI `10.1053/j.akdh.2025.03.002`) alongside the retained 2019 NEJM review. The 2019 source remains foundational; the newer review provides a current companion. The CMC inventory is now **1,146 references**, **350 normalized URLs**, **287 pre-2022 instances**, and **46 pending source groups / 57 pending reference instances**.


## Four current-source companion checks — 2026-12-22

- CMC-0119: added 2025 AHA special-circumstances resuscitation guideline for life-threatening beta-blocker/calcium-channel-blocker toxicity.
- CMC-0294: added NICE NG217 status-epilepticus recommendations (updated January 30, 2025).
- CMC-0396: added the 2026 cardiovascular point-of-care ultrasound position statement.
- CMC-0466: added the June 2025 MSD Manual Professional review of acute eosinophilic pneumonia.

Historical references remain attached. Four pending source groups were cleared; pending queue is now 42 source groups / 53 reference instances.


## Current-source reconciliation — 2026-12-22

- **CMC-0599:** replaced the superseded 2019 ACC/AHA primary-prevention guideline with the 2026 multisociety primary-prevention guideline. The 2026 guideline explicitly retires the 2019 document and retains CAC scanning as a Class 1 recommendation for selected borderline/intermediate-risk adults when treatment uncertainty remains.
- **CMC-0520 and CMC-0819:** added the 2026 AGA Clinical Practice Update on adult *C. difficile* infection, which directly addresses fulminant disease, high-dose vancomycin, IV metronidazole, rectal vancomycin with ileus, and multidisciplinary/surgical management. The 2021 IDSA/SHEA focused update remains attached for its scoped recommendations.
- **CMC-0555, CMC-0560, CMC-0641, CMC-0854 and CMC-1001:** canonicalized the two publisher/DOI variants of the 2021 AHA/ASA secondary-stroke-prevention guideline. The 2026 acute ischemic stroke guideline does not replace secondary-prevention guidance.
- **CMC-0772 and CMC-0881:** canonicalized AASM diagnostic-testing source URL variants and checked both the 2017 diagnostic-testing and 2019 PAP guidelines against current AASM guideline listings.
- Current CMC inventory: **1,152 reference instances / 352 normalized URLs / 286 pre-2022 instances / 38 pending source groups / 43 pending reference instances**. All CMC references retain publication years and URLs.


## Additional CMC current-source checks — 2026-12-22

- **CMC-0812:** Tokyo Guidelines 2018 remains the official acute-cholangitis diagnostic/severity guidance listed by the Japanese Society of Hepato-Biliary-Pancreatic Surgery.
- **CMC-0580, CMC-0717 and CMC-0720:** the 2021 STS/SCA/AmSECT/SABM patient blood-management guideline remains current. Two journal publication URLs were consolidated into one canonical source record.
- **CMC-0755:** the 2019 HRS multisociety ventricular-arrhythmia ablation consensus remains the current HRS consensus identified.
- **CMC-0565:** WAO 2020 remains the latest formal WAO anaphylaxis practice guidance; the 2026 WAO White Book is educational review material rather than a replacement guideline.
- **CMC-0799:** HRS continues to host the 2017 ISHNE-HRS ambulatory ECG consensus; no replacement consensus was identified.

The CMC currency queue is now **31 source groups / 36 reference instances**. The reconciled inventory remains **1,152 reference instances / 351 normalized URLs / 286 pre-2022 instances**.
