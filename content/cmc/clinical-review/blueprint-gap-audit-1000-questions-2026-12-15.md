# CMC 1,000-Question Blueprint Gap Audit
**Baseline audit date:** 2026-12-15  
**Remediation verified:** 2026-12-16  
**Repository:** `RancorHunter/PrepEd`  
**Branch:** `feat/cmc-certification-foundation`  
**Scope:** Batches 001–020; CMC-0001 through CMC-1000  
**Reference blueprint:** AACN CMC Test Plan effective November 19, 2026  
**Audit type:** Content-to-blueprint coverage and clinical-judgment sufficiency review; not an independent clinical accuracy approval.

## 1. Executive determination

All 20 production batch files were fetched from the named branch and parsed. The bank contains exactly **1,000 questions**, 50 per batch, with sequential IDs CMC-0001–CMC-1000. All 1,000 records contain the required core fields (domain, subcategory, stem, options, keyed answer, rationale, distractor rationales, clinical pearl, references, and review status). All 1,000 remain `draft_needs_independent_clinical_review`.

The bank has broad coverage across the four AACN domains, but it is **not blueprint-balanced and is not yet blueprint-complete at the topic/action level**. This audit classifies specific topics as Covered, Underrepresented, or Missing using the definitions requested.

### Domain allocation: actual versus 1,000-item target

| AACN domain | Blueprint weight | Target items | Actual items | Difference | Actual share | Allocation finding |
|---|---:|---:|---:|---:|---:|---|
| I. Cardiovascular Conditions | 21% | 210 | 210 | 0 | 21.0% | On target |
| II. Non-Cardiovascular Conditions | 21% | 210 | 210 | 0 | 21.0% | On target |
| III. Therapeutic Interventions | 44% | 440 | 440 | 0 | 44.0% | On target |
| IV. Monitoring and Diagnostics | 14% | 140 | 140 | 0 | 14.0% | On target |
| **Total** | **100%** | **1,000** | **1,000** | **0** | **100%** | **Domain allocation balanced** |

The original 18-item Monitoring and Diagnostics deficit has been corrected by replacing confirmed duplicate objectives in the two condition domains with distinct Monitoring and Diagnostics decisions. The bank remains at 1,000 items and Therapeutic Interventions remains at its target count.

## 2. Audit method and classification rules

1. Retrieved and parsed all 20 JSON batch files directly from the target branch; checked item counts, ID continuity, domain labels, subcategories, and required content fields.
2. Compared question subcategories and clinical stems with the four-domain AACN test plan and its listed clinical content areas. A disease name or isolated fact was not accepted as adequate coverage by itself.
3. Evaluated the **decision tested**, not just the diagnosis named. Examples of distinct decisions include recognition, prioritization, selection of a diagnostic test, interpretation of a result, intervention selection, device troubleshooting, monitoring for complications, and reassessment of response.
4. Applied the user's classifications:
   - **Covered:** at least one question tests the topic at an appropriate clinical-judgment level.
   - **Underrepresented:** the topic appears, but the bank needs additional questions testing different clinical decisions within that topic.
   - **Missing:** no question adequately tests the topic.
5. Used question IDs below as representative evidence, not as a claim that every question listed is clinically correct. The bank remains subject to separate clinical validation and duplicate-objective remediation.

**Important limitation:** The AACN blueprint gives domain weights and content areas; it does not prescribe a 1,000-item practice-bank allocation or a minimum number of questions per subtopic. The target counts above are a proportional application of the 21/21/44/14 weights. Topic-level Covered/Underrepresented judgments are an educational sufficiency assessment, not official AACN item quotas.

## 3. Domain I — Cardiovascular Conditions (21%; target 210; actual 219)

| Blueprint topic / clinical decision family | Classification | Representative evidence and audit rationale |
|---|---|---|
| Acute coronary syndromes: STEMI/NSTEMI, unstable ischemia, risk stratification, acute complications | **Covered** | CMC-0001–0002, 0051–0052, 0152, 0202, 0301. Items address recognition, escalation, risk, and RV infarction/antiplatelet decisions. |
| Coronary artery disease and ischemic syndromes beyond acute ACS (MINOCA, vasospasm, microvascular dysfunction, graft disease) | **Covered** | CMC-0158, 0351–0352, 0501–0502, 0552, 0601–0603, 0906. Distinct diagnostic and management pathways appear. |
| Cardiomyopathies (ischemic, nonischemic, hypertrophic, infiltrative, inflammatory, genetic) | **Covered** | CMC-0054, 0061, 0104, 0154, 0203, 0255, 0353, 0453, 0504, 0905. |
| Dysrhythmias and conduction disorders, including high-risk inherited syndromes | **Covered** | CMC-0005, 0060, 0210–0211, 0226–0229, 0323–0324, 0403–0405, 0454–0455. |
| Heart failure phenotypes, acute decompensation, chronic disease progression and advanced HF | **Covered** | CMC-0004, 0053, 0206, 0230–0231, 0539, 0592, 0781–0782, 0970. |
| Hypertensive urgency/emergency and cardiovascular end-organ injury | **Covered** | CMC-0168, 0235, 0303, 0543, 0778. |
| Cardiac inflammatory/infectious disease (endocarditis, myocarditis, cardiac infection) | **Covered** | CMC-0055, 0061, 0203, 0208, 0259, 0311, 0361, 0407. |
| Pericardial disease, effusion and tamponade | **Covered** | CMC-0003, 0009, 0257, 0406, 0616, 0740. Recognition, physiology and procedural care are represented. |
| Pulmonary edema as a cardiovascular manifestation | **Covered** | CMC-0014, 0189, 0206, 0234, 0208. |
| Syncope and sudden-death risk stratification | **Underrepresented** | CMC-0054, 0405, 0453, 0951. The bank has several disease-specific syncope vignettes, but needs more cross-cutting risk decisions: cardiac versus noncardiac features, monitoring/admission, inherited-risk evaluation, and device/EP referral. |
| Valvular disorders and structural valve disease | **Covered** | CMC-0006, 0058, 0201, 0205, 0253–0254, 0305, 0458, 0510–0511, 0526, 0542, 0587, 0604–0606. |
| Acute arterial occlusion / acute limb ischemia | **Covered** | CMC-0110, 0304 and related vascular presentations. |
| Acute venous thrombosis and its cardiovascular implications | **Underrepresented** | CMC-0638, 0665, 0730, 0851. Thrombosis and anticoagulant selection appear, but dedicated decisions about DVT severity, intervention candidacy, post-thrombotic complications and venous intervention selection are thin. |
| Aortic aneurysm, dissection and acute aortic syndromes | **Covered** | CMC-0007, 0106, 0137, 0188, 0233, 0303, 0543, 0653, 0957, 0974. |
| Hyperlipidemia / dyslipidemia | **Underrepresented** | CMC-0539 and 0985. These address intensive lipid lowering and residual risk, but need additional decisions involving statin intolerance, nonstatin escalation, familial risk, and treatment response. |
| Post-intervention vascular complications | **Covered** | CMC-0010, 0021, 0076, 0100, 021, 0854, 0974. Access-site bleeding/ischemia and carotid/aortic intervention complications are represented. |

**Domain I finding:** Broadly covered. Syncope risk stratification, venous-thrombosis decision-making, and depth of dyslipidemia management remain underrepresented. The domain is now at its proportional target.

## 4. Domain II — Non-Cardiovascular Conditions (21%; target 210; actual 219)

| Blueprint topic / clinical decision family | Classification | Representative evidence and audit rationale |
|---|---|---|
| Acute pulmonary embolism, including risk stratification and obstructive shock | **Covered** | CMC-0011, 0135, 0160, 0187, 0729, 0890. |
| Acute respiratory failure, ARDS and ventilatory deterioration | **Covered** | CMC-0014, 0162, 0176–0177, 0212–0213, 0237, 0281, 0435, 0444, 0861, 0965. |
| Pleural-space abnormalities (pneumothorax, effusion, procedural evaluation) | **Covered** | CMC-0237, 0861, 0886. Recognition and thoracentesis decisions are present; a separate chest-tube troubleshooting/air-leak management decision would strengthen depth. |
| Pulmonary hypertension and right-heart consequences | **Covered** | CMC-0059, 0105, 0214, 0232, 0459, 0947. |
| Sleep apnea | **Covered** | CMC-0772 tests OSA diagnostic evaluation; CMC-0881 tests PAP treatment selection and follow-up in symptomatic moderate-to-severe OSA. |
| Diabetes mellitus and acute diabetic complications | **Covered** | CMC-0066, 0115, 0239–0240, 0287–0288, 0342–0343, 0433, 0743, 0843. |
| Metabolic syndrome | **Underrepresented** | CMC-0878. One question introduces cardiovascular-risk assessment; add distinct decisions around diagnostic criteria, risk-factor prioritization, and prevention strategy. |
| Thyroid disorders affecting cardiovascular status | **Covered** | CMC-0019, 0166–0167, 0313, 0362, 0385, 0463, 0616, 0721, 0771. |
| Coagulopathies and clinically significant bleeding/clotting disorders | **Covered** | CMC-0071, 0116, 0121, 0185, 0194, 0218, 0262, 0267, 0330, 0431. |
| Anemia and impaired oxygen delivery | **Underrepresented** | CMC-0015, 0341, 0533, 0775. The bank includes transfusion-threshold and oxygen-delivery concepts, but needs additional decisions about anemia workup, iron deficiency in HF, transfusion in ischemia, and balancing bleeding/thrombosis. |
| Cerebrovascular accident / acute stroke in the cardiac patient | **Covered** | CMC-0016, 0091, 0168, 0311, 0328–0329, 0490, 0639, 0935. |
| Acute kidney injury | **Covered** | CMC-0012, 0072, 0093, 0141, 0192, 0470, 0613, 0918. |
| Chronic kidney disease and cardiovascular interactions | **Underrepresented** | CMC-0098, 0668, 0775, 0778. CKD appears as a modifier in biomarker, medication/toxin and contrast decisions, but needs additional dedicated decisions on CKD staging implications, volume/electrolyte management, medication dosing, and cardiovascular risk. |
| Electrolyte and acid-base disorders | **Covered** | CMC-0013, 0018, 0200, 0238, 0241, 0289, 0340, 0577, 0891. |
| Multisystem organ dysfunction and shock states | **Covered** | CMC-0017, 0062, 0088, 0173, 0191, 0236, 0338, 0818, 0863. |
| Noncardiac chest pain | **Underrepresented** | CMC-0909. One item tests evaluation after cardiac causes are considered; add distinct decisions around pulmonary, gastrointestinal, musculoskeletal and other high-risk mimics without diluting the cardiac focus. |
| Behavioral/psychosocial care, substance use and withdrawal | **Underrepresented** | CMC-0020, 0283, 0365, 0394, 0718, 0942, 0962, 0970. Delirium and alcohol withdrawal are present; psychosocial assessment and palliative/goals-of-care are each represented by a single recent item. Substance-use assessment beyond alcohol withdrawal is absent. |

**Domain II finding:** Broadly covered. Sleep apnea is now covered by distinct diagnostic and treatment questions. CKD, anemia, psychosocial/substance-use care, noncardiac chest pain and metabolic syndrome still need additional distinct decisions. The domain is now at its proportional target.

## 5. Domain III — Therapeutic Interventions (44%; target 440; actual 440)

| Blueprint topic / clinical decision family | Classification | Representative evidence and audit rationale |
|---|---|---|
| Right-heart catheterization and hemodynamic catheter procedures | **Covered** | CMC-0059, 0246, 0750, 0795, 0947. |
| Left-heart catheterization / coronary angiography procedural care | **Underrepresented** | CMC-0021, 0351, 0565, 0630, 0829–0830. PCI and complications appear, but a direct left-heart catheterization preparation, interpretation/aftercare or complication decision is not clearly established as a distinct topic. |
| Percutaneous coronary intervention and complications | **Covered** | CMC-0021, 0301, 0566, 0756, 0829–0830, 0913. |
| Pericardiocentesis | **Covered** | CMC-0025 and related procedural/pericardial items. |
| Intra-aortic balloon pump | **Covered** | CMC-0022–0023, 0179, 0427, 0724. |
| LVAD and temporary/durable mechanical circulatory support | **Covered** | CMC-0024, 0073–0076, 0178–0179, 0273–0274, 0624, 0757, 0824, 0832. |
| Percutaneous structural heart interventions (TAVR, mitral/tricuspid interventions) | **Covered** | CMC-0254, 0542, 0587–0588, 0604–0606, 0738, 0920. |
| Peripheral angiography and peripheral vascular interventions | **Covered** | CMC-0857 tests angiographic assessment with intent to perform endovascular revascularization for chronic limb-threatening ischemia. |
| Carotid angiography and interventions | **Underrepresented** | CMC-0854. One carotid-stenting complication/monitoring question is present; add selection/indication, embolic/stroke complications and postprocedure hemodynamic decisions. |
| Endovascular grafts | **Underrepresented** | CMC-0974. One endoleak/graft-complication item is present; add surveillance/complication recognition and the clinical response to different graft complications. |
| Catheter-directed thrombolysis (peripheral/venous) | **Covered** | CMC-0858 tests catheter-directed thrombolysis as an option for selected salvageable acute limb ischemia. |
| Antidysrhythmics | **Covered** | CMC-0027, 0147, 0150, 0228, 0327, 0374, 0731. |
| Anticoagulants and reversal strategies | **Covered** | CMC-0026, 0057, 0082, 0128–0130, 0186, 0253, 0533, 0538, 0576, 0638, 0851, 0986–0987. |
| Diuretics | **Covered** | CMC-0028 and multiple HF/volume-management items. |
| Inotropes | **Covered** | CMC-0029, 0124, 0174, 0230–0231. |
| Platelet inhibitors / antiplatelet therapy | **Covered** | CMC-0031, 0301, 0539, 0566, 0756, 0913. |
| Thrombolytics and reperfusion therapy | **Covered** | CMC-0032, 0091, 0135, 0187, 0328–0329, 0729, 0890. |
| Vasoactive agents and vasopressor management | **Covered** | CMC-0030, 0173, 0191, 0223–0225, 0236, 0243, 0535, 0863. |
| ACE inhibitors / ARBs / ARNI and RAAS-pathway therapy | **Underrepresented** | CMC-0034, 0592, 0782. ACEi-to-ARNI transition and hydralazine-isosorbide appear, but the full medication-selection, titration, contraindication and monitoring decisions are not sufficiently distributed. |
| Mineralocorticoid receptor antagonists (MRA) | **Covered** | CMC-0863 tests MRA eligibility in symptomatic HFrEF, initiation, and potassium/renal monitoring. |
| SGLT2 inhibitors | **Covered** | CMC-0035, 0540, 0594, 0781, 0790, 0843. |
| Beta-blockers | **Underrepresented** | CMC-0033, 0229 and selected toxicity/transition items. Add separate decisions on initiation/continuation in acute versus stable HF, titration, bradycardia/hypotension and agent selection. |
| Calcium-channel blockers | **Covered** | CMC-0036, 0229, 0529. |
| Lipid-lowering pharmacotherapy | **Underrepresented** | CMC-0539, 0985. Add distinct nonstatin escalation, statin intolerance and monitoring/response decisions. |
| Pulmonary vasodilators | **Covered** | CMC-0232, 0375–0376, 0527, 0947. |
| Sedation and analgesia | **Covered** | CMC-0094, 0193, 0380–0381, 0731. |
| Cardiac rehabilitation | **Covered** | CMC-0582, 0764, 0789. |
| Palliative care and goals-of-care intervention | **Underrepresented** | CMC-0970. One goals-of-care question is present; add symptom-focused management, shared decisions about advanced therapies and care transitions. |

**Domain III finding:** The domain remains at its 440-item target. The three previously identified gaps—peripheral angiography/revascularization, catheter-directed thrombolysis for selected acute limb ischemia, and MRA initiation/monitoring—are now covered. Carotid intervention, endovascular grafts, LHC/procedural care and several medication classes remain underrepresented.

## 6. Domain IV — Monitoring and Diagnostics (14%; target 140; actual 122)

| Blueprint topic / clinical decision family | Classification | Representative evidence and audit rationale |
|---|---|---|
| 12-lead ECG, rhythm interpretation and ischemia localization | **Covered** | CMC-0045, 0147, 0200, 0249–0250, 0399, 0403–0405. |
| Hemodynamic monitoring (arterial line, CVP, PA catheter, SVR, cardiac output/index, SvO2/ScvO2) | **Covered** | CMC-0043–0044, 0048, 0099, 0145, 0195–0197, 0245–0248, 0297, 0445, 0750, 0795. |
| Echocardiography and bedside ultrasound | **Covered** | CMC-0046, 0097, 0148, 0199, 0247, 0459, 0947, 0999. |
| Cardiac stress testing / exercise testing | **Underrepresented** | CMC-0867 tests modality selection with baseline LBBB; CMC-0884 tests termination for ischemic and hemodynamic warning signs; CMC-0999 tests exercise stress echocardiography for dynamic LVOT obstruction. Further depth in interpretation and test selection may still be useful. |
| Cardiac CT and coronary CT angiography | **Covered** | CMC-0599, 0601, 0602, 0955 and related CT-derived physiology items. |
| Cardiac MRI / tissue characterization | **Covered** | CMC-0584, 0905, 0910 and myocarditis/amyloid imaging items. |
| Cardiac biomarkers and laboratory trends | **Covered** | CMC-0047, 0098, 0198, 0775. |
| Capnography, pulse oximetry and respiratory monitoring | **Covered** | CMC-0049–0050, 0142, 0298, 0448 and related monitoring questions. |
| Implanted pulmonary artery pressure sensor monitoring | **Underrepresented** | CMC-0997. One device-monitoring question is present; add interpretation of trends, signal/measurement reliability, alert thresholds and actions based on changing filling pressures. |
| Diagnostic interpretation of prosthetic-valve and structural-device dysfunction | **Covered** | CMC-0107, 0253–0254, 0587–0588 and structural-valve imaging items. |

**Domain IV finding:** The domain now has 140 items, meeting its 14% target. The 18 replacement items add distinct decisions in stress testing, ambulatory rhythm monitoring, arterial/PA catheter waveform validation, echocardiography, CMR, CCTA, capnography, viscoelastic testing, EEG, pulse oximetry and other monitoring/diagnostic methods. Implanted pulmonary artery pressure sensor trend interpretation remains underrepresented.

## 7. Consolidated Missing topics

No topic from the four-item Missing list in the baseline audit remains Missing after remediation. Sleep apnea was not truly absent in the original bank: CMC-0772 already tested OSA diagnosis. CMC-0881 now adds a distinct PAP-treatment decision. The other three topics are now covered by CMC-0857 (peripheral angiography/endovascular revascularization), CMC-0858 (catheter-directed thrombolysis for selected salvageable acute limb ischemia), and CMC-0863 (MRA initiation and monitoring).

## 8. Consolidated Underrepresented topics

These topics appear but need additional questions that test different decisions:

- **Cardiovascular:** syncope risk stratification; acute venous thrombosis; dyslipidemia; LHC/coronary catheterization procedural decision-making.
- **Non-cardiovascular:** metabolic syndrome; anemia; CKD; noncardiac chest pain; psychosocial assessment/palliative care; substance-use assessment beyond alcohol withdrawal; pleural/chest-tube management depth.
- **Therapeutic interventions:** carotid interventions; endovascular grafts; ACEi/ARB/ARNI and beta-blocker decisions; lipid-lowering escalation; palliative-care interventions.
- **Monitoring/diagnostics:** stress/exercise testing; implanted pulmonary artery pressure sensor trend interpretation.

## 9. Priority remediation plan

### Remediation completed — Rebalance domains and address the baseline Missing list
- Replaced 9 confirmed duplicate objectives in Domain I and 9 in Domain II with 18 distinct Monitoring and Diagnostics questions.
- Replaced 3 confirmed duplicate therapeutic-intervention objectives with questions on peripheral angiography/revascularization, catheter-directed thrombolysis for selected acute limb ischemia, and MRA initiation/monitoring.
- Rewrote CMC-0881 to test PAP treatment selection for OSA; CMC-0772 already tested OSA diagnosis.
- Preserved all question IDs, all 20 batch sizes, and the 1,000-question ceiling. Questions 1–500 were not modified.

### Remaining work
- Continue the separate duplicate-objective audit for any remaining clusters and verify that every retained item tests a distinct decision.
- Add depth to topics still classified Underrepresented, prioritizing syncope risk stratification, CKD/anemia, dyslipidemia and medication titration, carotid/endovascular procedural care, stress testing, and implanted pulmonary artery pressure sensor interpretation.

### Priority 3 — Add depth to Underrepresented topics
Prioritize syncope risk stratification, CKD/anemia, dyslipidemia and medication titration, carotid/endovascular procedural care, stress testing, and implanted pulmonary artery pressure sensor interpretation.

### Priority 4 — Re-run the audit after remediation
- Re-fetch all 20 files from the branch.
- Recalculate domain counts and verify the 210/210/440/140 target.
- Confirm each new/revised item tests a different clinical decision from existing questions.
- Re-run the cross-batch duplicate-objective audit and validate all question IDs and required fields.
- Keep all modified/new questions in `draft_needs_independent_clinical_review` until a qualified human reviewer independently verifies clinical accuracy, answer key, distractors, and reference currency.

## 10. Overall conclusion

The CMC bank now meets both the 1,000-item ceiling and the proportional 210/210/440/140 domain allocation. The four topics originally flagged as Missing are now covered: OSA diagnosis and PAP treatment, peripheral angiography/revascularization, catheter-directed thrombolysis for selected acute limb ischemia, and MRA therapy in eligible HFrEF. Several other topics remain Underrepresented, and this remediation does not constitute independent clinical approval.

This report is a formal content-coverage audit of the current repository state. It does **not** certify clinical accuracy, eliminate duplicate objectives, or authorize release. All 1,000 questions remain drafts pending independent clinical review.

## Sources
- AACN, [Revised CMC and CSC Exams Launch Nov. 19, 2026](https://www.aacn.org/newsroom/revised-cmc-csc-exams-launch-nov-19-2026) — confirms the effective date and updated study-of-practice basis for the revised test plan.
- AACN, [CMC Test Plan (effective Nov. 19, 2026)](https://www.aacn.org/~/media/aacn-website/certification/get-certified/cmc-test-plan.pdf) — governing four-domain weights and content outline.
- AACN, [CMC Exam Handbook](https://www.aacn.org/-/media/aacn-website/certification/get-certified/handbooks/cmcexamhandbook.pdf) — exam population, clinical-judgment focus and test-plan context.


## 11. Repository remediation verification (2026-12-16)

The branch was re-fetched after remediation. Verification confirms 1,000 total questions, 50 per batch, 1,000 unique sequential IDs, and domain counts of 210 / 210 / 440 / 140. All 22 rewritten questions have four answer choices, keyed answers, rationales, four distractor explanations, clinical pearls, references, and the required draft review status. Batch files 001–010 were byte-for-byte unchanged at the Git blob level; therefore questions CMC-0001–CMC-0500 were preserved. All 1,000 questions remain `draft_needs_independent_clinical_review`.

The 18 Monitoring and Diagnostics replacements are CMC-0568, 0663, 0720, 0774, 0867, 0869, 0872, 0873, 0876, 0877, 0879, 0884, 0907, 0912, 0914, 0953, 0956, and 0957. The OSA treatment addition is CMC-0881. The three Domain III replacements are CMC-0857, 0858, and 0863.

**Important:** The full duplicate-objective audit still needs to be rerun against the updated 1,000-question branch. This remediation addressed the selected confirmed duplicates used for reallocation and the three therapeutic gaps; it does not certify that every duplicate candidate in the prior report has been resolved. Independent clinician review remains mandatory.
