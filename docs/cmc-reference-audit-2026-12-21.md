# AACN CMC Reference Audit — 2026-12-21

## Current inventory

- Questions: **1,026**
- Reference instances: **1,126**
- Normalized URL groups: **349**
- References dated before 2022: **290**
- Missing publication years: **0**
- Missing URLs: **0**
- Remaining older-source currency queue (latest reconciled inventory): **67 normalized source groups / 98 reference instances**

The inventory is maintained in data/cmc/reference-audit.json and the two detailed audit shards. The CMC test suite verifies every reference URL against its source group, question-ID mapping, and reference-instance count.

## Question-level reference corrections

Five questions had an invasive-hemodynamic reference incorrectly mapped to the DOI for the 2018 Fourth Universal Definition of MI. They now cite the 2026 AHA scientific statement on standardized invasive hemodynamic protocols:

- CMC-0195 — ScvO2/SvO2 interpretation
- CMC-0568 — pulmonary capillary wedge waveform interpretation
- CMC-0767 — giant wedge V waves in acute severe mitral regurgitation
- CMC-0873 — thermodilution cardiac-output measurement
- CMC-0899 — arterial pressure monitoring and site-related pressure differences

The 2018 Fourth Universal Definition of MI remains correctly mapped to CMC-0250 and CMC-0775.

CMC-0969 was updated to the 2024 ADQI/International Club of Ascites consensus for HRS-AKI.

CMC-0145 was revised to test interpretation of a high ScvO₂ despite persistent hyperlactatemia in septic shock; its reference now points to the 2026 Surviving Sepsis Campaign guideline. This separates its tested objective from CMC-0048. The rationale now states that adequate volume resuscitation is performed when clinically indicated and that a fixed 48-hour albumin challenge is not mandatory.

## Currency checks recorded

- KDIGO AKI (2012): remains the latest final guideline identified; the 2026 update is a public-review draft, not a final replacement.
- ISTH TTP (2020): tracked with the 2025 focused update. The update adds congenital-TTP prophylaxis recommendations and does not change the acute immune-TTP recommendations used by the linked questions.
- AASLD ascites/SBP guidance (2021): remains relevant for ascites and SBP; the 2024 ADQI/ICA consensus updates HRS-AKI criteria and volume assessment.
- UK Kidney Association hyperkalemia guideline (2023): tracked as newer operational guidance alongside the 2020 KDIGO conference report.
- ACC/AHA valvular disease guideline (2020), AHA/ACC chest pain guideline (2021), ESC pacing guideline (2021), Endocrine Society primary adrenal insufficiency guideline (2016), ACC anticoagulant-bleeding pathway (2020), and the 2018 Fourth Universal Definition of MI were checked against current professional guideline pages.

## Remaining work

Historical audit checkpoint: 138 unique normalized pending source groups (233 reference instances) remained in the currency-review queue at that point. The two detailed shards can repeat a source URL when it is cited by questions in both ID ranges; the summary counts unique normalized URLs. Continue source-by-source review, prioritizing treatment-changing recommendations and high-risk topics. Do not replace a source solely because it is old; confirm that a newer guideline actually supersedes it and update affected question content when needed.


## Current guideline updates recorded

- CMC-0117 now relies on the 2024 IDSA/ASM microbiology-laboratory diagnostic guide for paired catheter/peripheral blood cultures and differential time-to-positivity. The archived 2009 IDSA catheter-related infection guideline, whose page says it is being updated, was removed from that question.
- CMC-0165, CMC-0813, and CMC-0822 now cite the 2024 AASLD acute-liver-failure practice guidance rather than the 2011 position paper. CMC-0966 retains the 2011 source for its specific hypoxic-hepatitis differential objective.


## PPGL source retirement reconciliation — 2026-12-21

- The Endocrine Society's 2014 pheochromocytoma/paraganglioma guideline was formally retired on December 2, 2022 (published correction notice, DOI 10.1210/clinem/dgad064). CMC-0544 and CMC-0713 no longer cite the retired guideline; both now cite the 2025 Japan Endocrine Society PPGL guideline (published online October 2025; 2026 journal issue). The newer guideline is recorded as a current supplementary source, not represented as a formal successor to the retired US guideline.
- The two retired-source reference groups were removed and replaced by one shared current source group. CMC reference instances remain 1,110; unique normalized URL groups are now 349; pre-2022 references are 306. The remaining currency queue is 134 source groups / 226 reference instances.


## Hyponatraemia guideline currency check — 2026-12-21

- The official European Society of Endocrinology guideline page continues to list the 2014 joint ESE/ESICM/ERA-EDTA hyponatraemia guideline. A revised ESE/ERA joint guideline draft was publicly circulated for professional review in 2026 but is not a final published replacement; the 2024 treatment-standard review offers interim context. The 2014 guideline references remain in affected CMC questions and are marked current-guideline-page checked rather than presumed obsolete.
- The remaining CMC currency queue is 134 normalized source groups / 226 reference instances; the bank remains at 1,109 reference instances, 347 normalized URL groups, and 305 pre-2022 instances.


## Febrile-neutropenia guideline checks — 2026-12-21

- IDSA's official professional page continues to list the 2011 neutropenic-patient antimicrobial guideline; no newer IDSA replacement was identified. The 2024 AGIHO guideline is a separate German society update, not a formal replacement for IDSA.
- The official IDSA page continues to list the 2018 joint ASCO/IDSA outpatient fever-and-neutropenia guideline; no newer joint replacement was identified. Both affected source records are marked current-guideline-page checked.
- CMC currency queue after these checks: 133 unique source groups / 224 reference instances.


- CMC-0117 no longer cites the archived 2009 IDSA catheter-related infection guideline, whose official IDSA page says it is being updated. The 2024 IDSA/ASM microbiology-laboratory guide directly supports paired catheter/peripheral blood cultures and differential time to positivity for catheter-associated bloodstream infection. The question retains that 2024 source. CMC now has 1,109 reference instances, 347 normalized URL groups, 305 pre-2022 instances, and 131 pending source groups / 223 pending reference instances.


## Adult congenital heart disease source update — 2026-12-22

- CMC-0409 now cites the 2025 ACC/AHA/HRS/ISACHD/SCAI adult congenital heart disease guideline. The 2025 multisociety guideline is a full revision of the 2018 AHA/ACC ACHD guideline and includes updated Ebstein anomaly recommendations; the 2020 ESC ACHD source was removed from this lesion-identification question.
- Updated CMC reference inventory: 1,109 instances, 347 normalized URL groups, 304 pre-2022 instances, and 129 pending source groups / 220 pending reference instances.


## Current reconciled inventory — December 22, 2026

CMC reference inventory: 1,109 reference instances / 347 normalized URLs / 304 pre-2022 instances. Remaining currency queue: 129 unique source groups / 220 reference instances.


## ASH HIT guideline currency check — 2026-12-22

- ASH's official HIT guideline page states that an expert work group reviewed the 2018 guideline in February 2022 and elected to continue monitoring the evidence rather than revise or retire it. The 2023 British Society for Haematology HIT guideline is separate and does not replace ASH's current guidance. Three CMC audit URL groups covering four references are marked current-guideline-page checked.


- ESC supraventricular tachycardia: the ESC's official guideline page continues to list the 2019 SVT guideline, and the current ESC publication schedule does not identify a newer SVT replacement. The CMC-0161 source is marked current-guideline-page checked. Updated CMC pending queue: 128 unique source groups / 219 reference instances.


- ATA hyperthyroidism: the ATA's current professional guideline index continues to list the 2016 adult hyperthyroidism/thyrotoxicosis guideline. The 2026 multi-society thyroid-storm consensus is supplementary for acute storm care, not a replacement. The CMC source group is marked current-guideline-page checked. Pending CMC queue: 128 unique source groups / 216 reference instances.


## Final current CMC inventory — December 22, 2026

1,109 reference instances / 347 normalized URL groups / 304 pre-2022 instances. Pending currency queue: 128 unique source groups / 216 reference instances.


## Additional source check — December 21–22, 2026

- ELSO's official guideline index lists the Adult and Pediatric Anticoagulation Guidelines as last updated January 2022; no newer ELSO replacement anticoagulation guideline is listed. The 2022 ISTH adult-ECMO anticoagulation guideline is complementary guidance from a separate society, not an ELSO replacement. The ELSO source is marked current-guideline-page checked in both question-range audit shards.
- Current CMC inventory remains 1,109 reference instances / 347 normalized URLs / 304 pre-2022 instances. Pending queue: **127 unique source groups / 203 reference instances**.


## 2026 ATS acute respiratory support guideline mapping

The 2026 ATS guideline (https://pubmed.ncbi.nlm.nih.gov/42371750/) was reviewed against the five questions citing the 2017 ERS/ATS NIV guideline. CMC-0213 and CMC-0334 address COPD-related acute hypercapnic respiratory acidosis: NIV remains the preferred answer, while HFNC is only a conditional alternative for mild acidemia (for example, pH >7.25) when close monitoring and prompt escalation to NIV are available. Both questions now cite the 2026 ATS guideline and clarify this limitation. CMC-0014 and CMC-0140 address acute cardiogenic pulmonary edema; the 2026 ATS guideline does not replace the specific 2017 recommendation for CPAP or bilevel NIV in that population, so the 2017 source remains retained for those questions.

Updated reconciled inventory after the two new 2026 references: **1,111 reference instances / 348 normalized URL groups / 304 pre-2022 references**. Pending queue: **125 unique source groups / 198 reference instances**.


## Focused currency review — 2026-12-22

Three pending source groups (five reference instances) were checked against ASH's official guideline pages:
- ASH 2018 HIT guideline, represented by two publisher URL records: official ASH page records February 2022 review and continued monitoring without revision or retirement. Both URL records retained.
- ASH 2020 DVT/PE treatment guideline: official ASH page records August 2022 review and continued monitoring without revision or retirement. Retained.

Queue reconciled after this review: 122 source groups / 193 reference instances. This is a focused source-page check, not a claim that all remaining groups have been reviewed.


## Audit reconciliation correction — 2026-12-22

A cross-shard normalized-URL reconciliation found two source groups split across question-range shards with conflicting statuses. The ATA 2016 hyperthyroidism guideline remains listed on ATA's current professional index and is retained. The ISTH COVID-19 antithrombotic guideline has a 2024 update that modifies most of the 2022 recommendations and adds two recommendations; the 2024 update is now recorded as a focused update, and any COVID-specific question relying on changed recommendations must use the update. CMC pre-2022 references reconcile to the question-level inventory and automated test assertion (304 instances). After merging duplicate URL records across shards, the pending currency queue is **120 unique URL groups / 190 reference instances**.


## Latest reconciled inventory — 2026-12-22

The machine-readable `data/cmc/reference-audit.json` is the canonical current inventory: 1,111 reference instances, 348 normalized URL groups, 304 pre-2022 instances, and 120 pending source groups / 190 pending reference instances. Earlier queue figures in this historical log are dated checkpoints, not current totals.


## Focused source-currency review — 2026-12-22 (additional)

Two pending source groups covering four reference instances were checked against the relevant society/foundation pages and mapped objectives:

- **ACR/Vasculitis Foundation 2021 Polyarteritis Nodosa guideline:** the ACR's official vasculitis guideline index continues to list the 2021 PAN guideline as the current PAN-specific ACR/VF guideline. No replacement PAN guideline was identified. CMC-0651 and CMC-0806 retain this source for their mapped PAN objectives.
- **Brain Trauma Foundation severe TBI Fourth Edition:** the official BTF page labels the Fourth Edition current and describes a living-guidelines model with ongoing evidence monitoring and revisions rather than a planned Fifth Edition. CMC-0216 and CMC-0447 retain this source; topic-specific updates should continue to be checked when applying recommendations.

The two checked source groups (four reference instances) were removed from the pending currency queue. Current CMC queue: **118 source groups / 186 reference instances**. Canonical inventory remains **1,111 reference instances / 348 normalized URLs / 304 pre-2022 instances**. These are source-page currency checks, not independent clinical sign-off.


## Additional focused source check — 2026-12-22

- **Adult obstructive sleep apnea diagnostic testing:** the AASM 2017 diagnostic-testing guideline remains listed in the current guideline summary, updated October 19, 2026. The recommendations continue to support PSG or technically adequate HSAT for uncomplicated adults at increased risk, and PSG for specified comorbidities or after a negative/inconclusive HSAT when clinical suspicion persists. No superseding AASM diagnostic-testing CPG was identified. CMC-0881 remains aligned with this diagnostic objective.

One checked source group (one reference instance) was removed from the pending currency queue. Current CMC queue: **117 source groups / 185 reference instances**.


## Additional focused source check — 2026-12-22

- **Refeeding syndrome:** ASPEN's current guidelines-and-standards resources and its 2025 Adult/Pediatric Core Curriculum continue to include the 2020 ASPEN Consensus Recommendations for Refeeding Syndrome. No newer ASPEN refeeding-specific consensus guideline was identified. The consensus remains applicable to the mapped CMC risk-identification, electrolyte-monitoring, and thiamine objectives; the 2025 curriculum is corroborating educational context, not a replacement CPG. The same normalized source URL appears in both question-range shards and was reconciled as one source group covering six reference instances.

One checked source group (six reference instances) was removed from the pending currency queue. Current CMC queue: **116 source groups / 179 reference instances**.


## Additional focused source check — 2026-12-22

- **CHEST VTE disease guideline:** CHEST's official pulmonary-vascular guideline index continues to list the August 2021 Antithrombotic Therapy for VTE Disease second update. The 2024 compendium consolidates 2012–2021 recommendations; CHEST's 2026 VTE update is listed as in development, not as a published replacement. CMC-0730's selected intervention for severe or limb-threatening iliofemoral DVT remains mapped to the 2021 source.

One checked source group (one reference instance) was removed from the pending currency queue. Current CMC queue: **115 source groups / 178 reference instances**.


## Additional focused source check — 2026-12-22

- **EHRA NOAC practical guide:** the ESC's official NOAC/AF resource page continues to host the 2021 EHRA Practical Guide and associated materials; no later EHRA practical guide superseding it was identified. The 2024 ESC AF guideline is a separate updated AF CPG and does not replace the EHRA guide's detailed NOAC-use material. CMC-0432's conservative management of minor, controlled dabigatran bleeding remains aligned with the 2021 guide.

One checked source group (one reference instance) was removed from the pending currency queue. Current CMC queue: **114 source groups / 177 reference instances**.


## Question-level source replacement — 2026-12-22

- **CMC-0878 metabolic syndrome:** replaced the 2005 AHA/NHLBI scientific statement with the 2009 multi-society *Harmonizing the Metabolic Syndrome* joint interim statement. The harmonized criteria state that three abnormal findings among five components qualify; waist measurement remains useful but is not an obligatory component. This more directly supports the question's multiple-component interpretation. The question ID and answer key were preserved.

CMC reference inventory remains **1,111 instances / 348 normalized URLs / 304 pre-2022 instances**. Pending currency review decreases to **113 source groups / 176 reference instances**.


## Additional focused source check — 2026-12-22

- **Hospital torsade de pointes prevention:** the AHA's 2020 Drug-Induced Arrhythmias scientific statement explicitly lists the 2010 hospital TdP-prevention statement among recommended reading; the 2017 AHA hospital ECG-monitoring practice-standards statement supplies more recent monitoring guidance. The 2010 statement remains the topic-specific hospital TdP reference. The two publisher/DOI URL variants across six questions were canonicalized to the DOI and reconciled as one current source group.

CMC reference inventory: **1,111 instances / 347 normalized URLs / 304 pre-2022 instances**. Pending currency review: **112 source groups / 170 reference instances**.


## Additional focused source check — 2026-12-22

- **Acute liver failure reference scope:** AASLD's official Management of Acute Liver Failure practice-guideline page continues to host the 2011 revised position paper and supplements; no newer AASLD ALF replacement paper was identified. The 2023 ACG ALF guideline and 2025 AASLD educational update provide newer complementary context. CMC-0966 tests hypoxic hepatitis after low-flow shock, not ALF treatment; the AASLD source is retained only as differential/context, not represented as a primary hypoxic-hepatitis guideline.

Current CMC pending currency queue: **111 source groups / 169 reference instances**.


## Clinical-source replacement — 2026-12-22

- **CMC-0260 and CMC-0991 cocaine-associated chest pain:** removed the 2008 AHA cocaine-associated chest-pain statement as the active management source and replaced it with the 2024 ASAM/AAAP stimulant-intoxication guideline plus the 2021 AHA/ACC chest-pain guideline. CMC-0260 retains its existing 2025 ACC/AHA ACS guideline reference; CMC-0991 now also cites that current ACS guideline. Updated rationales clarify benzodiazepines/vasodilators as initial management and the alpha-1 antagonism nuance if beta blockers are used. Question IDs and answer keys were preserved.

Updated CMC inventory: **1,114 reference instances / 347 normalized URLs / 302 pre-2022 instances**. Pending currency review: **110 source groups / 167 reference instances**.


## Additional focused source check — 2026-12-22

- **Serotonin toxicity criteria:** the 2024 *British Journal of Clinical Pharmacology* review confirms Hunter criteria remain the most commonly used diagnostic criteria but emphasizes that they were validated in serotonergic overdose and should not be indiscriminately extrapolated to stable-dose, low-risk patients. CMC-0269 and CMC-0421 involve a high-risk new SSRI–linezolid interaction with characteristic clonus/hyperreflexia, so the Hunter criteria remain appropriate as a clinical aid in these scenarios. Added the 2024 review and clarified the scope limitation in both rationales.

Updated CMC inventory: **1,116 reference instances / 348 normalized URLs / 302 pre-2022 instances**. Pending currency review: **109 source groups / 165 reference instances**.


## Additional focused source check — 2026-12-22

- **Status epilepticus:** the Neurocritical Care Society's official guideline summary continues to list its 2012 status epilepticus guideline and was updated September 1, 2026; no replacement NCS status-epilepticus CPG was identified. The 2025 UK adult acute-status guideline is complementary, not an NCS replacement. CMC-0294, CMC-0434, and CMC-0448 retain the NCS source for urgent treatment escalation, refractory-status level-of-care, and cEEG monitoring. Their two PDF URL variants were canonicalized to the DOI and merged as one source group.

CMC inventory remains **1,116 reference instances / 347 normalized URLs / 302 pre-2022 instances**. Pending currency review: **107 source groups / 162 reference instances**.


## Additional focused source check — 2026-12-22

- **Blunt cardiac injury screening:** EAST's official current PMG index continues to list the 2012 Blunt Cardiac Injury Screening guideline, and its guideline page remains active; the 1998 predecessor is archived. No replacement BCI screening PMG or update-in-process notice was identified. CMC-0558 and CMC-0559 remain aligned with the 2012 ECG/troponin screening recommendations.

Current CMC pending currency queue: **106 source groups / 160 reference instances**.


## Additional source update — 2026-12-22

- **CMC-0595 QT correction at tachycardia:** added the 2017 AHA hospital ECG-monitoring practice-standards statement because it directly addresses Bazett overcorrection at faster heart rates and discusses alternative correction formulas. The question now emphasizes documenting the correction method and interpreting QTc in context, without claiming one formula is universally preferred.

Updated CMC reference inventory: **1,117 instances / 348 normalized URLs / 302 pre-2022 instances**. Pending currency review remains **107 source groups / 162 reference instances**.


## Additional source update — 2026-12-22

- **CMC-0470 acute phosphate nephropathy:** added the 2025 clinicopathological analysis and literature review, which confirms calcium-phosphate tubular deposition after oral sodium-phosphate bowel preparations, associated risk factors, and potential persistent renal impairment. Retained the 2009 foundational review as supporting background.

Updated CMC reference inventory: **1,118 instances / 349 normalized URLs / 302 pre-2022 instances**. Pending currency review remains **106 source groups / 160 reference instances**.


## Current ISTH DIC guidance replacement — 2026-12-22

- Replaced the 2015 ISTH DIC guidance in **CMC-0121, CMC-0322, and CMC-0963** with the 2025 ISTH SSC communication updating the definition/overt-DIC scoring framework and the 2026 ISTH SSC communication on global practice and diagnosis/management challenges. The 2025 update emphasizes early-phase disease and tailoring criteria to the underlying etiology; the 2026 communication supplies current practice context. All question IDs were preserved.

Updated CMC reference inventory: **1,121 instances / 350 normalized URLs / 299 pre-2022 instances**. Pending currency review: **105 source groups / 157 reference instances**.


## Additional focused source check — 2026-12-22

- **HLH-2004 criteria:** retained as a recognized diagnostic/classification framework, but clarified its scope. The 2022 EULAR/ACR points to consider and 2023 HiHASC adult consensus emphasize that no single criteria set is sufficient across all populations and that HLH-2004 was developed for pediatric genetic-HLH treatment trials. CMC-0567 already cites both newer sources; its rationale appropriately emphasizes clinical context and the full inflammatory pattern.

Current CMC pending currency queue: **104 source groups / 156 reference instances**.


## Additional focused source check — 2026-12-22

- **Adult hypothyroidism treatment:** the American Thyroid Association's official guideline index continues to list the 2014 Guidelines for the Treatment of Hypothyroidism as its current comprehensive adult hypothyroidism treatment guideline. Newer ATA guidelines address pregnancy, thyroid cancer, and hyperthyroidism rather than replacing this adult hypothyroidism guideline. CMC-0167 remains aligned with levothyroxine as standard therapy and the 2014 recommendations.

Current CMC pending currency queue: **103 source groups / 155 reference instances**.


## Additional focused source check — 2026-12-22

- **Revised Atlanta Classification:** the 2012 classification remains the standard acute-pancreatitis diagnostic/severity terminology. The 2025 iLATAM-AP guideline explicitly reaffirms its diagnostic criteria and severity categories, and 2025 radiology literature continues to identify it as the most widely used clinical classification. It is a classification document, not a management guideline. CMC-0164, CMC-0416, and CMC-0967 remain aligned.

Current CMC pending currency queue: **102 source groups / 152 reference instances**.


## Additional focused source check — 2026-12-22

- **AHA exercise testing standards:** the AHA's official Professional Heart Daily page continues to list the 2013 Exercise Standards for Testing and Training statement (updated July 22, 2013), with no newer replacement AHA exercise-testing standards statement identified. Newer prevention/exercise-prescription statements do not replace its testing-safety and methodology guidance. CMC-0884 and CMC-0898 remain aligned for exercise-test contraindications and protocol context.

Current CMC pending currency queue: **101 source groups / 150 reference instances**.


## Additional focused source check — 2026-12-22

- **AARC blood gas analysis and hemoximetry:** AARC's current guideline resources continue to host the 2013 BGA/hemoximetry CPG; the 2026 updated guideline summary still presents its recommendations, and no replacement AARC BGA guideline was identified. CMC-0050 and CMC-0347 remain aligned with arterial versus venous gas interpretation and hemoximetry use.

Current CMC pending currency queue: **100 source groups / 148 reference instances**.


## Additional source update — 2026-12-22

- **CMC-0550 and CMC-0950 CPET:** added the 2021 ARTP Statement on Cardiopulmonary Exercise Testing as current practical guidance for indications, conduct, risk stratification, and interpretation. Retained the 2003 ATS/ACCP joint statement as the foundational joint methodology/interpretation source; no newer ATS/ACCP replacement was identified. CMC-0950's rationale now explicitly describes CPET patterns as mechanism clues rather than disease-specific diagnoses.

Updated CMC reference inventory: **1,123 instances / 351 normalized URLs / 301 pre-2022 instances**. Pending currency review: **99 source groups / 146 reference instances**.


## Additional source update — 2026-12-22

- **CMC-0183 and CMC-0481 hyponatremia:** added the 2024 *Hyponatraemia—Treatment Standard* for current correction-limit, monitoring, and desmopressin/free-water rescue context. Reviewed the 2025 and July 2026 correction notices; they affect a urea dose unit/heading and a fluid-restriction decision panel, not the correction-limit or overcorrection-rescue objectives tested here.

Updated CMC reference inventory: **1,125 instances / 352 normalized URLs / 301 pre-2022 instances**. Pending currency review remains **99 source groups / 146 reference instances**.


## Additional focused source check — 2026-12-22

- **WSACS IAH/ACS consensus:** WSACS's official consensus-resources page continues to identify the 2013 consensus definitions and recommendations as the latest published IAH/ACS guideline. A 2024 international survey informed future updates, and a 2026 Delphi update is in development, but no replacement guideline has been published. CMC-0417 remains aligned with the published 2013 measurement/definition and management statements; recheck when the new guideline is released.

Current CMC pending currency queue: **98 source groups / 145 reference instances**.


## Additional focused source check — 2026-12-22

- **PROSEVA trial:** the 2013 PROSEVA randomized trial remains the pivotal evidence establishing mortality benefit from prolonged prone positioning in appropriately selected severe ARDS. The 2024 ATS ARDS clinical practice guideline continues to recommend prone positioning for severe ARDS, corroborating the trial's ongoing relevance. CMC-0177 also cites the 2024 ATS guideline.

Current CMC pending currency queue: **97 source groups / 144 reference instances**.


## Additional focused source check — 2026-12-22

- **BRUISE CONTROL trial:** remains the pivotal randomized trial showing fewer clinically significant pocket hematomas with continued warfarin than interruption plus heparin bridging for CIED surgery in patients at high thromboembolic risk. The 2022 CHEST perioperative antithrombotic guideline explicitly recommends continuing VKA rather than interrupting and bridging for pacemaker/ICD implantation; the 2023 ACC/AHA/ACCP/HRS AF guideline also discusses the trial. CMC-0629 cites the current CHEST guideline alongside the trial.

Current CMC pending currency queue: **97 source groups / 144 reference instances**.


## Final DIC reference reconciliation — 2026-12-22

- Updated the remaining DIC question **CMC-0218** to the same 2025/2026 ISTH SSC definition/scoring and diagnosis/management communications used by CMC-0121, CMC-0322, and CMC-0963. The final 2015 ISTH DIC citation was removed from the active question set; the question ID and answer key were preserved.

Updated CMC inventory: **1,126 reference instances / 352 normalized URLs / 300 pre-2022 instances**. Pending currency review: **96 source groups / 143 reference instances**.


## Additional focused source checks — 2026-12-22

- **Acute phosphate nephropathy:** retained the 2009 NEJM review as foundational clinicopathologic evidence, now alongside the 2025 review for CMC-0470 and the FDA safety communication for CMC-0918. The original pathophysiologic findings remain valid.
- **FDA oral sodium-phosphate safety communication:** FDA's official safety page remains posted and warns against OTC oral sodium-phosphate products in children under 5 and cautions about older adults and patients with kidney disease, dehydration, bowel obstruction, or renal-risk medications. It remains current for CMC-0918's high-risk safety context.

Current CMC pending currency queue: **94 source groups / 140 reference instances**.


## Additional focused source check — 2026-12-22

- **AHA ECG standardization:** the 2009 AHA/ACCF/HRS recommendations remain foundational for ECG measurement and interpretation; the 2017 AHA hospital ECG-monitoring practice standards provide newer QT-monitoring and rate-correction context. CMC-0595 cites both, and its tachycardia-specific Bazett caveat is supported by the 2017 statement.

Current CMC pending currency queue: **93 source groups / 139 reference instances**.


## Additional focused source check — 2026-12-22

- **US hyponatremia expert-panel recommendations:** the 2013 US recommendations remain one of the principal US/European guideline frameworks referenced in the 2024 hyponatremia treatment-standard review. CMC-0183 and CMC-0481 also cite the 2024 treatment standard, including current discussion of desmopressin/free-water rescue and conservative correction limits. No replacement US expert-panel guideline was identified.

Current CMC pending currency queue: **92 source groups / 137 reference instances**.


## Additional focused source check — 2026-12-22

- **EXTRIP lithium recommendations:** EXTRIP's official lithium page continues to present the 2015 lithium ECTR recommendations as its current lithium-specific guidance; its publications page lists later updates for other toxins but no newer lithium replacement. The current page retains the indications, cessation criteria, and preference for intermittent hemodialysis used by CMC-0364 and CMC-0388.

Current CMC pending currency queue: **91 source groups / 135 reference instances**.


## Current IABP source replacement — 2026-12-22

- Replaced the 2015 percutaneous MCS consensus source for **CMC-0022 and CMC-0023** with the 2025 ACC/AHA ACS guideline. The current guideline explains IABP counterpulsation physiology (diastolic coronary augmentation and systolic afterload reduction) and clarifies that routine IABP use does not improve survival in all AMI-cardiogenic-shock patients. The revised rationales distinguish device mechanism from device indication.

Updated CMC inventory: **1,126 instances / 351 normalized URLs / 298 pre-2022 instances**. Pending currency review: **90 source groups / 133 reference instances**.


## Current SGLT2 guidance replacement — 2026-12-22

- Replaced the 2015 FDA SGLT2 safety communication in **CMC-0594** and **CMC-0790** with the 2027 ADA Standards: Section 6 for sick-day interruption when oral intake cannot be maintained or AKI is a concern, and Section 16 for the perioperative hold (3–4 days; at least 3 days for empagliflozin) and postoperative euglycemic-DKA monitoring. The question IDs were preserved and the perioperative answer was made drug-specific.

Updated CMC inventory: **1,126 instances / 352 normalized URLs / 296 pre-2022 instances**. Pending currency review: **89 source groups / 131 reference instances**.


## Additional source update — 2026-12-22

- **CMC-0293 physiologically difficult airway:** added the 2024 Current Anesthesiology Reports review and 2024 WFSA tutorial. Both reinforce that even brief apnea or inadequate minute ventilation in severe metabolic acidosis can rapidly worsen acidemia; avoid intubation when safely possible, minimize apnea when it is required, preserve spontaneous ventilation when feasible, and match compensatory minute ventilation. The 2015 conceptual framework remains foundational and is now supplemented by current sources.

Updated CMC inventory: **1,128 instances / 354 normalized URLs / 296 pre-2022 instances**. Pending currency review: **88 source groups / 130 reference instances**.


## Additional source update — 2026-12-22

- **CMC-0264 salicylate toxicity:** corrected the ACMT source's title and publication date to its actual March 13, 2013 approval date (the official PDF remains posted; no newer ACMT salicylate-specific replacement was identified) and added the 2025 Austin Clinical Toxicology Service guideline. Both support IV bicarbonate, volume/potassium correction, serial salicylate and blood-gas monitoring, preservation of compensatory ventilation, and dialysis assessment.

Updated CMC inventory: **1,129 instances / 355 normalized URLs / 296 pre-2022 instances**. Pending currency review: **87 source groups / 130 reference instances**.


## Inventory reconciliation — 2026-12-22

The question-linked CMC reference inventory and its two ID-range shards were reconciled after source updates. The current bank contains 1,026 questions, 1,129 reference instances, 353 normalized URL groups, 296 pre-2022 reference instances, and 67 pending normalized source groups covering 98 reference instances. The second shard contains 249 source records/unique URLs; the summary count of 353 deduplicates URLs shared across both shards. Automated assertions now compare these maintained totals and verify question-level source mappings.


## ESC heart-failure guideline retirement — 2026-12-22

The 2026 ESC heart-failure guideline supersedes the 2021 ESC heart-failure guideline. The older ESC citations were removed from CMC-0189, CMC-0234, and CMC-0500: CMC-0189 now cites the 2022 AHA/ACC/HFSA heart-failure guideline; CMC-0234 retains the AHA guideline; CMC-0500 retains the 2023 EACVI lung-ultrasound consensus. The 2026 ESC guideline's official terms require a formal license for use in software, so it was not added to the question bank. The reconciled bank now has 1,127 reference instances, 351 normalized URL groups, and 296 pre-2022 reference instances.


## ELSO VV-ECMO currency review — 2026-12-22

The official ELSO guideline index continues to list the Adult Respiratory Failure Managed With Venovenous ECMO guideline (last updated June 2021); no newer ELSO replacement was identified. CMC-0281's DOI source is marked current after checking the official index. The index's adult/pediatric anticoagulation guidance is listed as last updated January 2022; the 2022 ISTH ECMO anticoagulation guideline is complementary, not a replacement. The pending currency queue is now 85 normalized source groups / 128 reference instances.


## Additional source corrections — 2026-12-22

- Replaced the superseded 2020 BSH tumour-lysis-syndrome guideline with the 2025 BSH update for CMC-0219 and CMC-0317. The updated BSH guideline was published September 2025 and last reviewed December 2025.
- Removed the superseded ACOG 2018 pregestational-diabetes bulletin citation from CMC-0239 because the acute pregnancy-DKA objective is already supported by the 2024 international hyperglycemic-crises consensus report; the 2024 ACOG update concerns screening and diagnostic criteria rather than acute DKA treatment.
- Replaced the superseded 2016 ASE/EACVI diastolic-function guideline with the 2025 ASE update for CMC-0496.
- Checked the official ASH anticoagulation guideline page (2018 guideline reviewed in 2022, with annual monitoring and no revision/retirement), the AHA 2017 ventricular-arrhythmia guideline page, and the 2018 ACC/AHA/HRS bradycardia guideline hub. These sources remain listed/current for their mapped objectives, with 2025 focused updates noted where applicable.

The reconciled CMC inventory is now 1,126 reference instances, 349 normalized URL groups, 290 pre-2022 instances, and 78 pending source groups / 116 pending reference instances.


The 2016 ASE/EACVI diastolic-function guideline has now been removed from all three mapped questions (CMC-0496, CMC-0696, CMC-0876) and replaced with the 2025 ASE update. The later CMC shard combines the two legacy URL variants into one 2025 source group. The updated CMC inventory is 1,126 reference instances, 349 normalized URL groups, 290 pre-2022 instances, and 78 pending source groups / 116 pending reference instances.


## Additional official-source currency checks — 2026-12-22

The official ASH, AES, AASLD, ASAM, ASE, and FDA pages were checked for the mapped sickle-cell transfusion/acute-chest, convulsive-status, vascular-liver, alcohol-withdrawal, cardiac-chamber, native-valve-regurgitation, echocardiography-monitoring, and pulse-oximetry sources. These remain listed/current for the specific objectives mapped in the question bank. The FDA's 2025 pulse-oximeter document is draft manufacturer guidance and does not replace the 2021 clinical safety communication. The remaining CMC currency queue is 67 normalized source groups / 98 reference instances.


## EHRA implantation-consensus currency check — 2026-12-22

- **CMC-0038:** Checked the 2021 EHRA conventional pacemaker/ICD implantation consensus against the ESC CIED specialist key-reference library. The ESC library continues to list it in the section addressing acute implantation complications. No superseding general implantation-technique consensus was identified; newer EHRA documents address specific pacing modalities rather than replacing this source for the mapped lead-displacement/diaphragmatic-stimulation complication.
- Marked the source as current-reference-list checked and removed one source group/reference instance from the pending currency queue.


## Reconciled currency queue — 2026-12-22 (latest)

After the ESC reference-library check for the EHRA implantation consensus mapped to CMC-0038, the CMC reference inventory remains **1,126 instances / 349 normalized URLs / 290 pre-2022 instances**. The current pending queue is **66 normalized source groups / 97 reference instances**. This count supersedes earlier dated checkpoints in this log.


## EULAR antiphospholipid-syndrome management guideline check — 2026-12-22

- **CMC-0638 and CMC-0851:** EULAR's current Recommendations Management index continues to list the 2019 adult APS management recommendations. The 2023 ACR/EULAR document is a classification-criteria update, not a replacement management guideline. The 2019 EULAR recommendations remain applicable to the mapped management objectives.
- Marked the source as current-guideline-page checked and removed one source group/two reference instances from the pending currency queue.

## Latest reconciled CMC currency queue — 2026-12-22

The CMC inventory remains **1,126 reference instances / 349 normalized URLs / 290 pre-2022 instances**. The current pending queue is **65 normalized source groups / 95 reference instances**.


## Syncope guideline currency check — 2026-12-22

- **CMC-1002, CMC-0869, and CMC-0951:** The current ACC Syncope Guideline Hub and HRS clinical-guideline resource continue to list the 2017 ACC/AHA/HRS syncope guideline. No replacement syncope guideline was identified. The JACC and Circulation publications are parallel versions of the same guideline and remain mapped to their respective questions.
- Marked both source records as current-guideline-page checked and removed two source groups/three reference instances from the pending currency queue.

## Latest reconciled CMC currency queue — 2026-12-22

The CMC inventory remains **1,126 reference instances / 349 normalized URLs / 290 pre-2022 instances**. The current pending queue is **63 normalized source groups / 92 reference instances**.
