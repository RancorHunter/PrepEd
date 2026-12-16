# CMC 1,000-Question Blueprint Gap Audit
**Audit date:** 2026-12-15  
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
| I. Cardiovascular Conditions | 21% | 210 | 219 | +9 | 21.9% | Over target |
| II. Non-Cardiovascular Conditions | 21% | 210 | 219 | +9 | 21.9% | Over target |
| III. Therapeutic Interventions | 44% | 440 | 440 | 0 | 44.0% | On target |
| IV. Monitoring and Diagnostics | 14% | 140 | 122 | -18 | 12.2% | Under target |
| **Total** | **100%** | **1,000** | **1,000** | **0** | **100%** | **18-item monitoring deficit** |

The 18-item Monitoring and Diagnostics deficit is a structural blueprint gap, not merely a topic-labeling issue. Future additions should not increase the total above 1,000 without an explicit decision. The preferred correction is to reallocate 18 existing items from the overrepresented condition domains, after duplicate/objective adjudication, into distinct Monitoring and Diagnostics decisions. Therapeutic Interventions is already at its target count.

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

**Domain I finding:** Broadly covered. The most important residual gaps are syncope risk stratification, venous-thrombosis decision-making, and depth of dyslipidemia management. The domain is nine items above its proportional target.

## 4. Domain II — Non-Cardiovascular Conditions (21%; target 210; actual 219)

| Blueprint topic / clinical decision family | Classification | Representative evidence and audit rationale |
|---|---|---|
| Acute pulmonary embolism, including risk stratification and obstructive shock | **Covered** | CMC-0011, 0135, 0160, 0187, 0729, 0890. |
| Acute respiratory failure, ARDS and ventilatory deterioration | **Covered** | CMC-0014, 0162, 0176–0177, 0212–0213, 0237, 0281, 0435, 0444, 0861, 0965. |
| Pleural-space abnormalities (pneumothorax, effusion, procedural evaluation) | **Covered** | CMC-0237, 0861, 0886. Recognition and thoracentesis decisions are present; a separate chest-tube troubleshooting/air-leak management decision would strengthen depth. |
| Pulmonary hypertension and right-heart consequences | **Covered** | CMC-0059, 0105, 0214, 0232, 0459, 0947. |
| Sleep apnea | **Missing** | No question adequately tests recognition, diagnostic evaluation, or management implications of obstructive/central sleep apnea in the cardiac patient. |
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

**Domain II finding:** Broadly covered, but sleep apnea is a true missing topic. CKD, anemia, psychosocial/substance-use care, noncardiac chest pain and metabolic syndrome need additional distinct decisions. The domain is nine items above its proportional target.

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
| Peripheral angiography and peripheral vascular interventions | **Missing** | No clearly identified item tests the decision to select, prepare for, monitor or troubleshoot peripheral angiography/revascularization as a distinct intervention. Acute limb ischemia recognition alone does not establish procedural-intervention coverage. |
| Carotid angiography and interventions | **Underrepresented** | CMC-0854. One carotid-stenting complication/monitoring question is present; add selection/indication, embolic/stroke complications and postprocedure hemodynamic decisions. |
| Endovascular grafts | **Underrepresented** | CMC-0974. One endoleak/graft-complication item is present; add surveillance/complication recognition and the clinical response to different graft complications. |
| Catheter-directed thrombolysis (peripheral/venous) | **Missing** | PE reperfusion and ischemic-stroke thrombolysis are present, but no item clearly tests catheter-directed thrombolysis for peripheral arterial or venous thrombosis. |
| Antidysrhythmics | **Covered** | CMC-0027, 0147, 0150, 0228, 0327, 0374, 0731. |
| Anticoagulants and reversal strategies | **Covered** | CMC-0026, 0057, 0082, 0128–0130, 0186, 0253, 0533, 0538, 0576, 0638, 0851, 0986–0987. |
| Diuretics | **Covered** | CMC-0028 and multiple HF/volume-management items. |
| Inotropes | **Covered** | CMC-0029, 0124, 0174, 0230–0231. |
| Platelet inhibitors / antiplatelet therapy | **Covered** | CMC-0031, 0301, 0539, 0566, 0756, 0913. |
| Thrombolytics and reperfusion therapy | **Covered** | CMC-0032, 0091, 0135, 0187, 0328–0329, 0729, 0890. |
| Vasoactive agents and vasopressor management | **Covered** | CMC-0030, 0173, 0191, 0223–0225, 0236, 0243, 0535, 0863. |
| ACE inhibitors / ARBs / ARNI and RAAS-pathway therapy | **Underrepresented** | CMC-0034, 0592, 0782. ACEi-to-ARNI transition and hydralazine-isosorbide appear, but the full medication-selection, titration, contraindication and monitoring decisions are not sufficiently distributed. |
| Mineralocorticoid receptor antagonists (MRA) | **Missing** | No question explicitly tests MRA initiation, eligibility, potassium/renal monitoring, contraindications or adverse-effect management. |
| SGLT2 inhibitors | **Covered** | CMC-0035, 0540, 0594, 0781, 0790, 0843. |
| Beta-blockers | **Underrepresented** | CMC-0033, 0229 and selected toxicity/transition items. Add separate decisions on initiation/continuation in acute versus stable HF, titration, bradycardia/hypotension and agent selection. |
| Calcium-channel blockers | **Covered** | CMC-0036, 0229, 0529. |
| Lipid-lowering pharmacotherapy | **Underrepresented** | CMC-0539, 0985. Add distinct nonstatin escalation, statin intolerance and monitoring/response decisions. |
| Pulmonary vasodilators | **Covered** | CMC-0232, 0375–0376, 0527, 0947. |
| Sedation and analgesia | **Covered** | CMC-0094, 0193, 0380–0381, 0731. |
| Cardiac rehabilitation | **Covered** | CMC-0582, 0764, 0789. |
| Palliative care and goals-of-care intervention | **Underrepresented** | CMC-0970. One goals-of-care question is present; add symptom-focused management, shared decisions about advanced therapies and care transitions. |

**Domain III finding:** The domain meets its 440-item count but contains important content gaps despite the count being correct. Peripheral angiography/interventions, catheter-directed peripheral/venous thrombolysis and MRA pharmacology are missing. Carotid intervention, endovascular grafts, LHC/procedural care and several medication classes need additional distinct decisions.

## 6. Domain IV — Monitoring and Diagnostics (14%; target 140; actual 122)

| Blueprint topic / clinical decision family | Classification | Representative evidence and audit rationale |
|---|---|---|
| 12-lead ECG, rhythm interpretation and ischemia localization | **Covered** | CMC-0045, 0147, 0200, 0249–0250, 0399, 0403–0405. |
| Hemodynamic monitoring (arterial line, CVP, PA catheter, SVR, cardiac output/index, SvO2/ScvO2) | **Covered** | CMC-0043–0044, 0048, 0099, 0145, 0195–0197, 0245–0248, 0297, 0445, 0750, 0795. |
| Echocardiography and bedside ultrasound | **Covered** | CMC-0046, 0097, 0148, 0199, 0247, 0459, 0947, 0999. |
| Cardiac stress testing / exercise testing | **Underrepresented** | CMC-0999. Other exercise-hemodynamic items are present, but the specific stress-echo decision is represented by this item. There is some exercise testing content, but not enough distinct decisions covering test selection, contraindications, termination criteria, interpretation and exercise-induced hemodynamic abnormalities. |
| Cardiac CT and coronary CT angiography | **Covered** | CMC-0599, 0601, 0602, 0955 and related CT-derived physiology items. |
| Cardiac MRI / tissue characterization | **Covered** | CMC-0584, 0905, 0910 and myocarditis/amyloid imaging items. |
| Cardiac biomarkers and laboratory trends | **Covered** | CMC-0047, 0098, 0198, 0775. |
| Capnography, pulse oximetry and respiratory monitoring | **Covered** | CMC-0049–0050, 0142, 0298, 0448 and related monitoring questions. |
| Implanted pulmonary artery pressure sensor monitoring | **Underrepresented** | CMC-0997. One device-monitoring question is present; add interpretation of trends, signal/measurement reliability, alert thresholds and actions based on changing filling pressures. |
| Diagnostic interpretation of prosthetic-valve and structural-device dysfunction | **Covered** | CMC-0107, 0253–0254, 0587–0588 and structural-valve imaging items. |

**Domain IV finding:** This is the largest allocation gap: 122 items versus a target of 140. Stress/exercise testing and implanted hemodynamic sensor interpretation need additional distinct decisions. The audit recommends using the 18-item domain reallocation to build depth here rather than adding more questions to already dense condition domains.

## 7. Consolidated Missing topics

The following were not adequately represented by a question testing the actual clinical decision:

1. **Obstructive/central sleep apnea** — recognition, diagnostic testing, and cardiovascular implications.
2. **Peripheral angiography and peripheral vascular intervention** — selection, pre/postprocedure care, complication recognition and response.
3. **Catheter-directed thrombolysis for peripheral arterial or venous thrombosis** — candidacy, contraindications, monitoring and complications.
4. **Mineralocorticoid receptor antagonist therapy** — initiation, eligibility, potassium/renal monitoring and adverse effects.

A topic was not marked Missing merely because it had a single question if that question genuinely tested the topic's defining clinical decision. Conversely, related content (for example, systemic thrombolysis for PE or stroke) was not counted as catheter-directed peripheral thrombolysis.

## 8. Consolidated Underrepresented topics

These topics appear but need additional questions that test different decisions:

- **Cardiovascular:** syncope risk stratification; acute venous thrombosis; dyslipidemia; LHC/coronary catheterization procedural decision-making.
- **Non-cardiovascular:** metabolic syndrome; anemia; CKD; noncardiac chest pain; psychosocial assessment/palliative care; substance-use assessment beyond alcohol withdrawal; pleural/chest-tube management depth.
- **Therapeutic interventions:** carotid interventions; endovascular grafts; ACEi/ARB/ARNI and beta-blocker decisions; lipid-lowering escalation; palliative-care interventions.
- **Monitoring/diagnostics:** stress/exercise testing; implanted pulmonary artery pressure sensor trend interpretation.

## 9. Priority remediation plan

### Priority 1 — Correct the domain imbalance without exceeding 1,000 items
- Reconcile the 18-item Monitoring and Diagnostics deficit.
- The two condition domains are each nine items over target; review confirmed duplicates and overlapping objectives in Domains I and II as the source pool for reallocation.
- Do not remove questions solely because their disease labels match. Retain distinct clinical decisions. Preserve IDs and batch locations when rewriting any question under the standing remediation rules.
- Do not take items from Therapeutic Interventions unless a separate audit demonstrates a genuine duplicate or out-of-scope item; its 440-item allocation is exactly on target.

### Priority 2 — Fill the four Missing topics
Create distinct, scenario-based items for:
1. Sleep apnea in the adult cardiac patient.
2. Peripheral angiography/revascularization.
3. Catheter-directed thrombolysis for peripheral/venous thrombosis.
4. MRA initiation and monitoring in HF.

### Priority 3 — Add depth to Underrepresented topics
Prioritize syncope risk stratification, CKD/anemia, dyslipidemia and medication titration, carotid/endovascular procedural care, stress testing, and implanted pulmonary artery pressure sensor interpretation.

### Priority 4 — Re-run the audit after remediation
- Re-fetch all 20 files from the branch.
- Recalculate domain counts and verify the 210/210/440/140 target.
- Confirm each new/revised item tests a different clinical decision from existing questions.
- Re-run the cross-batch duplicate-objective audit and validate all question IDs and required fields.
- Keep all modified/new questions in `draft_needs_independent_clinical_review` until a qualified human reviewer independently verifies clinical accuracy, answer key, distractors, and reference currency.

## 10. Overall conclusion

The CMC bank has broad disease and intervention coverage and meets the 1,000-item count, but it is **not yet fully aligned to the revised AACN blueprint**. The clearest objective gaps are sleep apnea, peripheral angiography/intervention, catheter-directed peripheral/venous thrombolysis and MRA therapy. The most consequential structural issue is the 18-question shortfall in Monitoring and Diagnostics, with corresponding nine-question excesses in each of the two condition domains.

This report is a formal content-coverage audit of the current repository state. It does **not** certify clinical accuracy, eliminate duplicate objectives, or authorize release. All 1,000 questions remain drafts pending independent clinical review.

## Sources
- AACN, [Revised CMC and CSC Exams Launch Nov. 19, 2026](https://www.aacn.org/newsroom/revised-cmc-csc-exams-launch-nov-19-2026) — confirms the effective date and updated study-of-practice basis for the revised test plan.
- AACN, [CMC Test Plan (effective Nov. 19, 2026)](https://www.aacn.org/~/media/aacn-website/certification/get-certified/cmc-test-plan.pdf) — governing four-domain weights and content outline.
- AACN, [CMC Exam Handbook](https://www.aacn.org/-/media/aacn-website/certification/get-certified/handbooks/cmcexamhandbook.pdf) — exam population, clinical-judgment focus and test-plan context.
