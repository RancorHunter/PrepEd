# CMC Batches 6–10: Evidence-Based Clinical Audit

**Date:** 2026-12-15  
**Branch:** `feat/cmc-certification-foundation`  
**Scope:** CMC-0251–0500 (250 questions)  
**Files examined:** `content/cmc/batches/batch-006.json` through `batch-010.json`, plus each available batch QA report.  
**Disposition: HOLD — targeted clinical corrections, source repair, and objective-level deduplication are required.**

## Important scope and approval statement

This is an AI-assisted, evidence-informed content audit of the committed drafts. It is not an independent review by a qualified clinician, does not establish clinical validation, and does not authorize release. No question status was changed. All 250 questions must remain `draft_needs_independent_clinical_review`; none is release-approved.

The review assessed the keyed answer, rationale, clinical pearl, reference relevance/currency, potential unsafe ambiguity, and overlap flags. A complete duplicate determination is not possible while Batch 4 and Batch 5 source JSON remain unavailable.

## Repository and structural baseline

All five JSON files were present on the branch when fetched. Each contained 50 sequential questions and the required 11 / 11 / 22 / 6 domain allocation. All items remained drafts. The review did not modify question JSON.

| Batch | IDs | Structural baseline | Clinical disposition |
|---|---|---|---|
| 6 | CMC-0251–0300 | 50; 11/11/22/6 | HOLD |
| 7 | CMC-0301–0350 | 50; 11/11/22/6 | HOLD |
| 8 | CMC-0351–0400 | 50; 11/11/22/6 | HOLD |
| 9 | CMC-0401–0450 | 50; 11/11/22/6 | HOLD |
| 10 | CMC-0451–0500 | 50; 11/11/22/6 | HOLD |

Structural completeness is not clinical correctness. Several questions have distractor explanations that merely say the distractor is not the best answer, rather than explaining the specific clinical error. Those require rewriting before acceptance, even where the keyed answer is reasonable.

## Cross-batch mandatory corrections and safety checks

### 1. Sepsis guidance has changed

Replace 2021-only references and recheck sepsis items against the **2026 Surviving Sepsis Campaign adult guideline**. The 2026 guideline retains norepinephrine as first-line, suggests adding vasopressin when norepinephrine is escalating, and adds epinephrine if MAP remains inadequate despite norepinephrine plus vasopressin. Fluid administration requires repeated individualized reassessment. Hydrocortisone language should be tied to ongoing vasopressor-dependent septic shock and the current guideline wording.

Affected items include:
- Batch 6: CMC-0284–0286, CMC-0293 (reference/clinical-context check), and CMC-0300 (POCUS reference check).
- Batch 7: CMC-0338–0339, CMC-0350, plus other sepsis-linked items whose reference is currently the 2021 SSC.
- Batch 8: CMC-0360-series / shock and source-control items where the cited 2021 SSC is used; verify exact question text before editing.
- Batch 9: CMC-0401-series shock/ARDS and sepsis items; use the exact question-level source and objective when revising.
- Batch 10: CMC-0487 and CMC-0493 (lactate/perfusion interpretation).

Do not mechanically replace every 2021 citation without checking whether that guideline is actually the best source for the specific learning objective.

### 2. DKA potassium and bicarbonate

The 2024 international hyperglycemic-crisis consensus supports delaying insulin when potassium is below 3.5 mmol/L until potassium is corrected above 3.5 mmol/L. Routine bicarbonate is not recommended; consider it only for severe acidemia, generally pH <7.0. Add the 2024 consensus as the primary reference rather than citing the Surviving Sepsis Campaign.

- Batch 6: CMC-0287 and CMC-0288.
- Batch 7: CMC-0342 and CMC-0343.
- Batch 9/10: verify any DKA/insulin-transition items against the same consensus; Batch 9 CMC-0433 needs a direct DKA transition source, not SSC.

### 3. Acute ischemic stroke blood pressure and reperfusion

Use the 2026 AHA/ASA acute ischemic stroke guideline. The usual pre-IV thrombolysis threshold remains <185/110 mm Hg; after IV thrombolysis, maintain <180/105 mm Hg for at least 24 hours. Do not teach routine intensive SBP reduction to <140 after successful EVT; the 2026 guideline identifies this as harmful in successfully recanalized anterior-circulation LVO patients. Avoid confusing ischemic-stroke BP guidance with the spontaneous ICH guideline.

- Batch 6: CMC-0292 has a wrong reference (2022 spontaneous ICH guideline) for a post-EVT ischemic-stroke question. Recheck the wording against the exact 2026 recommendation and population.
- Batch 7: CMC-0328 and CMC-0329 have wrong references (2022 ICH guideline); replace with the 2026 acute ischemic stroke guideline. CMC-0329 should state the 24-hour post-IVT threshold precisely.
- Batch 10: CMC-0490 should be checked against the 2026 workflow and transfer guidance; do not imply that every patient should bypass local capabilities or that thrombolysis is a reason to withhold EVT evaluation.

### 4. Post-cardiac-arrest care

The 2025 AHA post-arrest guideline supports deliberate protocolized temperature control for unresponsive adults, target range 32–37.5°C, for at least 36 hours as reasonable; MAP at least 65 mm Hg; titrate oxygen after reliable measurement to avoid both hypoxemia and hyperoxemia (SpO2 90–98%); and coronary angiography before discharge in survivors with suspected cardiac etiology, particularly shockable rhythm, unexplained LV dysfunction, or severe ischemia.

- Batch 6: CMC-0275–0277 and CMC-0295–0296.
- Batch 7: CMC-0344 and CMC-0348–0349.
- Batch 9: CMC-0442–0443 and CMC-0446.
Review CMC-0277 carefully: angiography before discharge is not the same as emergent angiography for every arrest survivor; instability, ongoing ischemia, and STEMI affect urgency.

## Batch-specific findings

### Batch 6 — CMC-0251–0300

**Disposition: HOLD.** Core concepts are often directionally correct, but multiple references are unrelated, outdated, or not the best source; several clinical statements need added qualifiers.

Priority revisions:
- **CMC-0252 (SCAD):** 2018 AHA statement is foundational but old. Confirm contemporary conservative strategy, inpatient observation, antiplatelet/anticoagulant decisions, screening for extracoronary arteriopathy, and when revascularization is justified. Do not imply all stable SCAD is automatically managed identically.
- **CMC-0253 (obstructive mechanical valve thrombosis):** Add current guideline source and clarify urgent imaging/Heart Team decision. Surgery versus low-dose slow-infusion fibrinolysis depends on clinical status, thrombus burden, contraindications, and local expertise; avoid a universal single pathway.
- **CMC-0254 (post-TAVR complete AV block):** Specify immediate monitored care and temporary pacing when indicated; permanent pacing decision should reflect persistent/recurrent high-grade block and conduction trajectory, not an unqualified automatic rule.
- **CMC-0256 (amyloidosis with AF):** The 2022 HF guideline is not an adequate direct source for anticoagulation irrespective of CHA2DS2-VASc. Cite amyloidosis-specific evidence/consensus and clarify individualized bleeding assessment; avoid categorical wording if the question asks a general rule.
- **CMC-0257 (myopericarditis):** Distinguish isolated pericarditis from myocardial involvement. Exercise restriction duration and return-to-exercise criteria need contemporary myocarditis guidance; avoid suggesting all troponin-positive cases receive identical anti-inflammatory therapy.
- **CMC-0258 (CTEPH):** The cited 2022 HF guideline is mismatched. Use the 2022 ESC/ERS PH guideline or current CTEPH-specific source. V/Q is the preferred screening test; a normal perfusion scan makes CTEPH unlikely, but persistent clinical suspicion warrants expert evaluation.
- **CMC-0259 (CIED infection):** HF guideline is mismatched. Cite current AHA/HRS/IDSA CIED infection guidance. Specify complete system removal for definite device/lead infection, with exceptions only when extraction risk is prohibitive and a specialist-directed alternative is necessary.
- **CMC-0263 (acute liver failure):** 2011 AASLD guidance is outdated. Replace with the 2024 AASLD practice guidance. Definition and immediate ICU/transplant-center referral are appropriate; specify early NAC when indicated and avoid delays for transfer.
- **CMC-0264 (salicylate toxicity):** Cite current toxicology guidance. Add serial salicylate levels, blood gas/electrolyte/renal monitoring, urine alkalinization and dialysis triggers. Do not intubate casually or suppress compensatory hyperventilation; intubation can precipitate rapid deterioration.
- **CMC-0265 (malignant hyperthermia):** Confirm dosing and repeat dosing of IV dantrolene, trigger cessation, high-flow oxygen, active cooling when indicated, hyperkalemia/acidosis management, and avoidance of calcium-channel blockers with dantrolene. Use MHAUS/EMHG source.
- **CMC-0266 (acute mesenteric ischemia):** 2021 SSC citation is unrelated. Replace with current WSES/vascular-surgery acute mesenteric ischemia guidance. CTA should not be delayed for a normal or mildly elevated lactate; urgent surgical/vascular consultation is appropriate.
- **CMC-0267 (TTP):** AABB RBC transfusion guideline is mismatched. Cite ISTH TTP guidance. Draw ADAMTS13 before plasma therapy when feasible, but do not delay plasma exchange and specialist-directed immunosuppression when clinical probability is high.
- **CMC-0268 (methemoglobinemia):** The salicylate guidance is unrelated. Cite a current toxicology source. Methylene blue dose, repeat dosing, G6PD deficiency, serotonergic drugs, and threshold/symptom-based treatment need explicit review.
- **CMC-0269 (serotonin syndrome):** The salicylate source is unrelated. Cite toxicology guidance. Emphasize discontinuing serotonergic agents, supportive care, benzodiazepines, active cooling for severe hyperthermia, and avoiding physical restraints that worsen muscle activity.
- **CMC-0270 (acute chest syndrome):** Define transfusion decisions by severity/progression, oxygenation, hemoglobin change, and specialist assessment; avoid implying every case requires transfusion.
- **CMC-0272 (HRS-AKI):** KDIGO 2012 is not the current direct source. Use the 2024 ADQI–ICA consensus. Clarify diagnostic criteria and that terlipressin plus albumin requires careful respiratory-risk/volume assessment; norepinephrine is an ICU alternative in selected patients.
- **CMC-0273–0274 (Impella/LVAD):** Cite device-specific manufacturer/consensus resources. Do not change pump speed or give fluid reflexively without evaluating position, suction, RV failure, tamponade, arrhythmia, obstruction, and team support.
- **CMC-0275–0277:** Align with 2025 AHA post-arrest guideline as above.
- **CMC-0280 (asthma ventilation):** Cite 2026 GINA. Include low minute ventilation, prolonged expiratory time, monitoring for auto-PEEP/barotrauma/hemodynamic compromise; permissive hypercapnia is conditional, not a target independent of contraindications.
- **CMC-0281 (ARDS prone):** Cite 2024 ATS guideline and specify severe ARDS/appropriate selection and prolonged sessions (typically ≥12–16 hours), not indiscriminate proning.
- **CMC-0282–0283 (sedation/delirium):** Confirm against current SCCM PADIS guidance; specify analgesia-first, light sedation when feasible, and a multicomponent prevention bundle. Paralysis never replaces analgesia/sedation.
- **CMC-0284–0286:** Update to 2026 SSC as above.
- **CMC-0287–0288:** Update to 2024 hyperglycemic-crisis consensus as above.
- **CMC-0289 (hyperkalemia):** State that IV calcium stabilizes myocardium but does not lower serum potassium; follow with intracellular shift and definitive removal. Specify ECG/clinical context rather than implying peaked T waves are required for calcium when severe hyperkalemia is otherwise evident.
- **CMC-0292:** Wrong guideline source; correct to 2026 AHA/ASA acute ischemic stroke guideline.
- **CMC-0294:** The cited 2023 NCS neuroprognostication guideline is not a status-epilepticus treatment guideline. Cite the current status epilepticus guideline and specify second-line agent choice is individualized.
- **CMC-0298–0299:** The 2009 AHA ECG standardization statement is not an appropriate direct source for QTc torsades risk or arterial-line dynamic response. Use ECG repolarization guidance and hemodynamic-monitoring references, respectively.
- **CMC-0300:** A HF guideline is not a POCUS-in-shock protocol. Cite an appropriate POCUS consensus and state that POCUS is operator-dependent and must be integrated with clinical assessment.

**Authoring quality:** Most Batch 6 distractorRationales are generic template text (e.g., each option “is not the best response”). Rewrite each distractor explanation to identify the specific error, risk, or reason it is inferior.

### Batch 7 — CMC-0301–0350

**Disposition: HOLD.** Strong clinical coverage, but high-impact source mismatch and duplication concerns remain.

Priority revisions:
- **CMC-0302 (pre-excited AF):** Correct stable treatment options and explicit contraindications: avoid AV-nodal blockers, including adenosine, beta blockers, nondihydropyridine calcium-channel blockers, digoxin, and IV amiodarone. Unstable patients require synchronized cardioversion when feasible. Cite current AF/ACLS guidance.
- **CMC-0303:** Acute aortic syndrome anti-impulse sequence is duplicated in Batch 10 CMC-0473 and earlier CMC-0137. Keep only one objective or substantially redesign one to a distinct decision.
- **CMC-0304:** Acute limb ischemia overlaps Batch 10 CMC-0460 and other prior content. Distinguish immediate heparin/source control from Rutherford classification/revascularization urgency or replace.
- **CMC-0310:** High-risk PE should use the 2026 AHA/ACC A–E clinical categories and current reperfusion language. Avoid old “massive/submassive” as the only classification; persistent hypotension/cardiopulmonary failure supports Category E, while modality depends on bleeding risk, anatomy, expertise, and availability.
- **CMC-0311:** Endocarditis-associated stroke has a mismatched ACS citation. Use IE and stroke guidance; thrombolysis is generally problematic/contraindicated in infective endocarditis-associated ischemic stroke because of intracranial hemorrhage risk. The item should test urgent imaging and multidisciplinary assessment, not imply routine reperfusion.
- **CMC-0312–0313:** Adrenal crisis and thyroid storm citations to SSC are unrelated. Use endocrine emergency guidance. For thyroid storm, thionamide precedes iodine by at least one hour; beta-blockade requires caution in decompensated HF/shock.
- **CMC-0314:** Specify active rewarming and when extracorporeal rewarming is indicated; cite current hypothermia guidance.
- **CMC-0315:** Acute pancreatitis fluids require moderately aggressive, goal-directed, reassessed isotonic crystalloid; avoid fixed-volume over-resuscitation, particularly with cardiac/renal comorbidity. Use 2024 ACG guideline.
- **CMC-0316:** AABB RBC guideline is not the primary source for variceal bleeding. Use Baveno/AASLD guidance; early vasoactive therapy and antibiotics, restrictive transfusion in most patients, and endoscopy after stabilization.
- **CMC-0317:** KDIGO AKI is not a tumor-lysis guideline. Cite current TLS guidance; rasburicase is contraindicated in G6PD deficiency and uric acid samples after dosing require correct handling.
- **CMC-0318:** Verify transfusion reaction investigation and DAT/source with current AABB transfusion guidance.
- **CMC-0319–0320:** SSC citations are mismatched for heat stroke and compartment syndrome. Cite emergency medicine/trauma guidance; heat stroke requires immediate rapid cooling, and palpable pulses do not exclude compartment syndrome.
- **CMC-0321:** Muddy brown casts support acute tubular injury but are not fully sensitive/specific; use KDIGO/urine microscopy evidence and do not overstate.
- **CMC-0322:** RBC-only AABB reference does not cover DIC component management. Use ISTH/British hematology or current DIC guidance; component replacement is guided by bleeding/procedure and measured deficits, not labs alone.
- **CMC-0323–0324:** These device troubleshooting objectives are duplicated in Batch 10 CMC-0475–0476 and earlier bank items. Replace or shift to distinct device physiology.
- **CMC-0328–0329:** Both use the wrong 2022 ICH reference for ischemic stroke thrombolysis. Replace with 2026 AHA/ASA acute ischemic stroke guideline.
- **CMC-0330:** Massive transfusion calcium overlaps Batch 10 CMC-0486 and Batch 8 transfusion content. Replace or redesign to a different transfusion decision.
- **CMC-0331–0332:** KDIGO is not a direct source for hypercalcemia treatment or citrate CRRT anticoagulation. Use Endocrine Society/appropriate nephrology and CRRT sources. Citrate requires systemic and post-filter ionized calcium, total-to-ionized calcium ratio, and acid-base monitoring.
- **CMC-0334:** ATS ARDS guideline is not the primary COPD NIV source. Cite GOLD 2026 or ATS/ERS NIV guidance; NIV is appropriate for acute hypercapnic respiratory acidosis in selected patients who can protect airway and tolerate mask.
- **CMC-0335:** PADIS is not the primary VAP prevention source. Cite current SHEA/IDSA/APIC prevention guidance; distinguish core bundle elements from conditional elements.
- **CMC-0337:** Duplicates Batch 10 CMC-0488 and Batch 8 severe asthma adjunct material. Replace or change the objective.
- **CMC-0338:** Fluid responsiveness via PLR is repeated in earlier bank material. Confirm exact distinctness; PLR must be coupled to real-time SV/CO measurement, not BP alone.
- **CMC-0340:** Severe symptomatic hyponatremia is duplicated in Batch 10 CMC-0481 and prior bank questions. Replace; cite hyponatremia guidance and specify bolus strategy, initial 4–6 mmol/L rise, and safeguards against overcorrection.
- **CMC-0342–0343:** Update DKA guidance and references as above.
- **CMC-0345:** ECG standardization reference is mismatched for PA catheter wedge validation. Use PAC/hemodynamic-monitoring source; include waveform/occlusion, zeroing, respiratory phase, and clinical context.
- **CMC-0347:** ECG standardization reference is mismatched for ABG interpretation; use an appropriate acid-base source.
- **CMC-0348:** Important pulse-oximetry bias concept; cite direct FDA/AHRQ/peer-reviewed evidence rather than post-arrest guideline alone. Do not imply race-based correction; confirm when ABG/co-oximetry is indicated.
- **CMC-0350:** CVP alone is not a fluid-responsiveness measure. 2021 SSC reference should be refreshed to 2026 SSC where used for sepsis resuscitation.

**Authoring quality:** Review distractor explanations and references question-by-question. Several items use a guideline title that is unrelated to the tested objective.

### Batch 8 — CMC-0351–0400

**Disposition: HOLD.** The batch has better-developed stems and rationales in many places, but requires targeted source, clinical-precision, and duplicate review.

Priority review topics:
- **CMC-0351 (MINOCA):** Correctly present MINOCA as a working diagnosis, not final mechanism. CMR is useful, but timing and further intracoronary/vasomotor testing should be individualized; cite 2025 ACS guideline and current MINOCA consensus.
- **CMC-0352 (microvascular dysfunction):** Clarify that coronary function testing is for selected patients with persistent symptoms/ischemia; avoid implying a single physiologic test is diagnostic in all cases.
- **CMC-0353 onward:** Confirm every stem's keyed answer and references directly. The existing Batch 8 QA report identifies transplant rejection/CAV, ATTR nonbiopsy diagnosis, low-flow/low-gradient AS, myxedema coma, toxicology antidotes/doses, refeeding syndrome/phosphate, RV failure therapies, sedation, and monitoring limitations as priority clinician-review topics.
- **Cardiac transplant/rejection/CAV items:** Use current ISHLT and 2025 AMR statements; distinguish antibody-mediated rejection diagnosis from isolated donor-specific antibodies and avoid treating DSA alone as definitive rejection.
- **ATTR amyloidosis:** Nonbiopsy diagnosis requires compatible imaging and grade 2–3 bone-avid tracer uptake with exclusion of a monoclonal protein; do not omit the monoclonal-protein screen or imply CMR alone confirms ATTR.
- **Low-flow/low-gradient AS:** Distinguish reduced-EF from preserved-EF phenotype; use dobutamine stress echo and/or CT aortic-valve calcium scoring when appropriate. Do not equate a low gradient with absence of severe AS.
- **Myxedema coma:** Verify against the 2026 consensus cited in the Batch 8 QA. Include ICU supportive care, IV thyroid hormone, empiric stress-dose glucocorticoid before or with thyroid hormone when adrenal insufficiency is not excluded, and cautious management of precipitating illness. Avoid rigid dosing without patient context.
- **Toxicology:** Verify antidote indications/doses and contraindications for lithium, CO, organophosphates, cyanide, methemoglobinemia, malignant hyperthermia, digoxin, calcium-channel blocker, and propofol infusion syndrome. Do not use one broad toxicology reference for unrelated poisonings.
- **Refeeding/hypophosphatemia:** State risk stratification, thiamine before/with feeding, cautious caloric initiation, and serial phosphate/potassium/magnesium monitoring. Avoid an unsupported universal feeding rate.
- **RV failure/pulmonary hypertension:** Treatment should be phenotype-guided; avoid excessive preload, systemic hypotension, hypoxemia, hypercapnia, and acidosis. Inhaled pulmonary vasodilators may be rescue/bridge therapy; do not present as routine mortality-improving therapy.
- **Neuromuscular blockade/sedation:** Maintain analgesia and adequate sedation; follow current SCCM guidance and reassess duration.
- **Monitoring items:** Clarify operator dependence and limitations for LVOT VTI, PPV, cerebral oximetry, QTc correction, and lactate. A single measurement must not be treated as a stand-alone diagnosis.

The Batch 8 QA report already flags objective overlap and notes the incomplete comparison against missing Batches 4 and 5. Resolve those flags before acceptance.

### Batch 9 — CMC-0401–0450

**Disposition: HOLD — objective-level deduplication failure is already documented.** Structural checks pass, but the QA report lists substantial overlap. These items must be redesigned or replaced before the batch can pass.

Known overlap flags to resolve:
- CMC-0401 SCAD — overlaps CMC-0252.
- CMC-0402 vasospastic angina — overlaps CMC-0251.
- CMC-0404 dynamic LVOT obstruction — overlaps CMC-0358.
- CMC-0412 ARDS prone positioning — overlaps CMC-0281.
- CMC-0414 acute liver failure — overlaps CMC-0263.
- CMC-0422 / CMC-0438 malignant hyperthermia — duplicate within Batch 9 and overlaps CMC-0265.
- CMC-0434 refractory status epilepticus — overlaps CMC-0294.
- CMC-0449 lactate trend in shock — overlaps earlier lactate monitoring content.
- Additional duplicate/near-duplicate items identified in the Batch 9 QA report must be resolved, not merely reworded.

Clinical/source priorities:
- Correct all references that do not support the tested objective; the QA/source audit should distinguish a relevant current primary guideline from an unrelated generic guideline.
- Check PE material against 2026 AHA/ACC PE categories.
- Check acute ischemic stroke BP/reperfusion material against 2026 AHA/ASA guidance.
- Check DKA potassium/bicarbonate and insulin-transition content against the 2024 hyperglycemic-crisis consensus.
- Check transfusion, anticoagulant reversal, ventilator, status epilepticus, AKI/contrast, and toxicology content against current specialty sources.
- Batch 9 cannot be declared duplicate-free until all flagged objectives are replaced and compared against all prior batches, including Batches 4 and 5.

### Batch 10 — CMC-0451–0500

**Disposition: HOLD — significant repeated objectives are documented in the committed QA report.**

Resolve all existing overlap flags:
- CMC-0454 Brugada ECG/syndrome — distinguish syndrome diagnosis/risk context from prior ECG recognition CMC-0147, or replace.
- CMC-0461 CTEPH pathway — overlaps CMC-0258 and CMC-0497; do not retain multiple versions of the same screening/diagnostic pathway.
- CMC-0463 and CMC-0498 TTP/ADAMTS13 — same core objective; one must be replaced. CMC-0465 also tests ADAMTS13 deficiency in the same batch.
- CMC-0466 acute aortic syndrome anti-impulse — overlaps CMC-0137 and CMC-0303; replace or redesign to a genuinely distinct decision.
- CMC-0467 RV infarction — overlaps CMC-0103.
- CMC-0468–0469 temporary pacing capture/undersensing — overlaps CMC-0323–0324 and CMC-0475–0476; the latter pair is within this batch.
- CMC-0472 severe asthma ventilation — overlaps CMC-0131/0337 and CMC-0478.
- CMC-0477 hyperkalemia/dialysis — overlaps CMC-0134/0338 and other potassium emergency questions.
- CMC-0478 severe symptomatic hyponatremia — overlaps CMC-0132/0339 and CMC-0481.
- CMC-0481 hypothermia — overlaps CMC-0304.
- CMC-0483 massive transfusion calcium — overlaps CMC-0330 and CMC-0486.
- CMC-0488 COPD controlled oxygen — overlaps CMC-0334 respiratory support; distinguish oxygen titration from NIV decision if retained.
- CMC-0489 LVO stroke workflow — compare with prior stroke intervention objectives and 2026 guideline.
- CMC-0490 NIV cardiogenic pulmonary edema — overlaps CMC-0139.
- CMC-0493 status epilepticus benzodiazepine — overlaps CMC-0294 and CMC-0494.
- CMC-0496 V/Q screening CTEPH — duplicate objective with CMC-0461 and CMC-0258.
- CMC-0497 ADAMTS13/TTP — duplicate objective with CMC-0463/0465/0498 and prior TTP items.
- CMC-0498 P/F ratio — compare with prior ABG/ARDS monitoring content.

Additional source/correctness issues:
- **CMC-0463 (amiodarone-induced thyrotoxicosis):** EXTRIP is unrelated. Use ATA/endocrine guidance. Type 1 is iodine-driven synthesis in nodular thyroid/Graves; type 2 is destructive thyroiditis; mixed forms occur.
- **CMC-0464–0465 / 0498 (HUS/TTP):** KDIGO AKI and Neurocritical Care Society sources are mismatched. Use ISTH TTP and appropriate HUS/infectious disease guidance. ADAMTS13 <10% supports TTP; treatment must not await result when probability is high.
- **CMC-0466 (acute eosinophilic pneumonia):** ATS ARDS guideline is not the direct source. Cite pulmonary-specific evidence; BAL eosinophilia threshold and exclusion of infection/other causes should be explicit.
- **CMC-0468 (normal lactate in mesenteric ischemia):** KDIGO is unrelated. Cite WSES/vascular guidance; normal lactate does not exclude early ischemia and CTA should not be delayed.
- **CMC-0469–0470 (AIN/phosphate nephropathy):** KDIGO AKI is broad and may not support the specific diagnostic claims. Add nephrology/toxicology references and avoid implying urine findings are definitive.
- **CMC-0473 (aortic dissection):** Cited 2025 adult congenital heart disease guideline is unrelated. Use 2022 ACC/AHA aortic disease guideline (or newer validated update if available).
- **CMC-0474 (RV infarction):** CPR/ECC guideline is not the primary source. Use ACS/revascularization and RV infarct literature. Fluid response is individualized; avoid excess RV distention.
- **CMC-0475–0476 (temporary pacing):** CPR guideline may support acute stabilization but use device/pacing guidance for troubleshooting and distinguish capture failure from undersensing.
- **CMC-0478 (severe asthma):** 2026 GINA is appropriate; ensure ventilator details are consistent with critical-care asthma guidance.
- **CMC-0479 (biliary pancreatitis/cholangitis):** Appropriate concept; cite 2024 ACG and cholangitis guidance. Early ERCP is indicated for cholangitis/persistent obstruction, not routine uncomplicated biliary pancreatitis.
- **CMC-0480 (hyperkalemia):** KDIGO AKI is not a specific hyperkalemia treatment source. Clarify immediate calcium/shift/removal sequence and urgent dialysis for refractory/life-threatening hyperkalemia in ESRD.
- **CMC-0481 (hyponatremia seizure):** KDIGO AKI is unrelated. Cite hyponatremia guideline/consensus and specify 3% saline bolus strategy, initial modest correction goal, and limits/monitoring to prevent overcorrection.
- **CMC-0482–0483 (ethylene glycol/acetaminophen):** EXTRIP is relevant to dialysis decisions in ethylene glycol but not a primary NAC source. Use EXTRIP for extracorporeal treatment criteria and toxicology/consensus for fomepizole/NAC indications.
- **CMC-0484 (hypothermia):** Confirm current AHA/ERC hypothermia and resuscitation guidance; core rewarming strategy depends on instability and available resources.
- **CMC-0485 (burn airway):** Specify clinical signs and risk of progressive edema; early intubation should be based on airway risk, not facial burns alone. Cite ABA/airway guidance.
- **CMC-0486 (massive transfusion):** AABB RBC guideline is not enough for massive transfusion calcium. Use trauma hemorrhage/massive transfusion guidance; monitor ionized calcium and replace per protocol, with temperature, fibrinogen, platelets, and coagulation monitoring.
- **CMC-0487 (hydrocortisone):** Update from 2021 SSC to 2026 SSC and define persistent vasopressor requirement.
- **CMC-0488 (IV magnesium asthma):** Confirm selection criteria and dosing against GINA 2026; it is an adjunct for selected severe exacerbations, not routine for all.
- **CMC-0489 (COPD oxygen):** GOLD 2026 is relevant; clarify target 88–92% initially for patients at risk of hypercapnic respiratory failure and obtain blood gas/reassess.
- **CMC-0490 (LVO transfer):** Cite 2026 AHA/ASA stroke guideline and make workflow context-specific; do not delay reperfusion for nonessential testing, but ensure essential imaging/eligibility assessment and avoid unsafe blanket transfer rules.
- **CMC-0491 (NIV cardiogenic edema):** ATS ARDS guideline is mismatched. Cite acute HF/ERS-ATS NIV guidance.
- **CMC-0492–0493 (AKI contrast/rhabdomyolysis):** KDIGO 2012 is old and not a sufficient direct source for both. The contrast question should distinguish emergent life-saving imaging from elective contrast exposure and discuss individualized risk mitigation. Rhabdomyolysis fluids should be goal-directed with monitoring for overload; avoid a fixed urine-output target for every patient.
- **CMC-0494 (status epilepticus):** Neurocritical Care Society guideline year/source must be checked; distinguish first-line benzodiazepine from second-line loading and refractory status escalation.
- **CMC-0495–0496 (PAC/diastolic echo):** HF guideline is not the best technical source. Cite echocardiography and invasive hemodynamic standards; severe TR may reduce thermodilution accuracy, but evidence is variable and measurements must be interpreted in context.
- **CMC-0497–0498:** Duplicate CTEPH/TTP objectives and mismatched references as above.
- **CMC-0499 (P/F ratio):** Calculation is correct; interpretation must include PEEP/measurement conditions and current ARDS definition.
- **CMC-0500 (B-lines):** Interpretation appropriately says nonspecific; cite lung-ultrasound consensus rather than HF guideline alone.

## Reference defects requiring systematic repair

Across these batches, references are frequently mismatched to the objective (examples: SSC cited for salicylate toxicity, TTP, serotonin syndrome, adrenal crisis, pancreatitis, and compartment syndrome; AABB RBC transfusion guideline cited for TTP or unrelated disease; KDIGO AKI cited for endocrine/toxicology/monitoring questions; Neurocritical Care neuroprognostication cited for status epilepticus treatment; ICH guideline cited for ischemic stroke thrombolysis; adult congenital heart disease guideline cited for aortic dissection). These are not cosmetic citation problems: they make the answer difficult to independently verify and can mislead learners about source authority.

Each question should cite at least one direct, authoritative source for its specific learning objective. Prefer the newest applicable guideline/consensus; older foundational sources may remain when no newer guideline supersedes them, but the report must say so explicitly.

## Required next actions before any batch is accepted

1. Correct the clinical statements and reference defects listed above.
2. Rewrite generic distractor rationales so each wrong option has an individualized clinical explanation.
3. Complete objective-level deduplication across Batches 1–10, including recovery/verification of Batch 4 and Batch 5 JSON. Preserve IDs and 50-question counts; replace repeated objectives with genuinely distinct concepts rather than superficial paraphrases.
4. Re-run JSON schema, ID sequence, domain allocation, answer distribution, reference URL, rationale, and distractor checks after every revision.
5. Have a qualified CMC/critical-care clinician independently review the revised questions and document reviewer/date/credentials through the project's approved review workflow.
6. Keep all questions in draft status until that independent review is completed. Release approval is a separate gate.

## Evidence references checked for this audit

- 2026 AHA/ACC multisociety acute PE guideline hub: https://www.jacc.org/guidelines/acute-pulmonary-embolism
- 2026 AHA/ACC acute PE guideline summary: https://professional.heart.org/en/science-news/2026-guideline-for-the-evaluation-and-management-of-acute-pulmonary-embolism-in-adults/
- 2025 ACC/AHA acute coronary syndromes guideline: https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309
- 2026 Surviving Sepsis Campaign adult guideline: https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026
- 2026 AHA/ASA acute ischemic stroke guideline: https://www.ahajournals.org/doi/10.1161/STR.0000000000000513
- 2025 AHA post-cardiac-arrest care guideline: https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/post-cardiac-arrest-care
- 2024 hyperglycemic-crisis consensus report: https://diabetesjournals.org/care/article/47/8/1257/156808/Hyperglycemic-Crises-in-Adults-A-Consensus-Report
- 2024 ACG acute pancreatitis guideline: https://journals.lww.com/ajg/fulltext/2024/03000/american_college_of_gastroenterology_guidelines_.14.aspx
- 2026 GINA strategy report: https://ginasthma.org/2026-gina-strategy-report/
- 2026 GOLD report: https://goldcopd.org/2026-gold-report/
- 2024 ATS ARDS guideline: https://www.atsjournals.org/doi/10.1164/rccm.202311-2011ST

**Final audit result:** Batches 6–10 have now received an AI-assisted evidence-based screening audit and have documented actionable correction lists. They have NOT passed independent clinical review, duplicate-objective review, or release approval. The appropriate status for all five remains HOLD.
