# FNP Reference Audit — 2026-12-21

## Current inventory

- Questions: **1,086**
- Reference instances: **1,246**
- Normalized URL groups: **752**
- References dated before 2022: **311**
- Missing publication years: **0**
- Missing URLs: **0**
- Remaining older-source currency queue (latest reconciled inventory): **113 source groups / 134 reference instances**

The full source inventory is maintained in data/fnp/reference-audit-current.json. The FNP test suite verifies both directions of the mapping: every question reference must map to a source group containing that question ID, and every source group must reconcile to the actual question references and instance count.

## Question-level reference corrections

Seven gastrointestinal questions had been incorrectly mapped to the same GERD guideline URL. The references have been corrected to match the tested objective:

| Question | Tested objective | Correct source |
|---|---|---|
| FNP-GI-0006 | GERD diagnosis and alarm-feature evaluation | 2022 ACG GERD guideline |
| FNP-GI-0007 | GERD management | 2022 ACG GERD guideline |
| FNP-GI-0009 | Acute gallstone pancreatitis | 2024 ACG acute pancreatitis guideline |
| FNP-GI-0011 | Celiac disease diagnostic evaluation | 2023 ACG celiac disease guideline |
| FNP-GI-0012 | Celiac disease management | 2023 ACG celiac disease guideline |
| FNP-GI-0014 | Colorectal cancer screening with first-degree family history | 2021 ACG colorectal cancer screening guideline |
| FNP-GI-0017 | Acute upper gastrointestinal bleeding | 2021 ACG upper-GI and ulcer-bleeding guideline |

FNP-EMH-1021 was updated from the superseded 2017 ATA pregnancy guideline to the 2026 ATA guideline for thyroid disease in preconception, pregnancy, and postpartum. The answer remains a prompt, individualized levothyroxine increase after pregnancy confirmation, with TSH monitoring approximately every four weeks in early pregnancy.

## Question-level reference correction

- FNP-EMH-0025: removed the retired 2014 Endocrine Society PPGL guideline citation and replaced it with the 2025 Japan Endocrine Society PPGL guideline. The rationale now describes fractionated catecholamines and their metabolites as the biochemical screening approach.
- FNP-APM-0030: replaced the 2013 FDA safety communication with the 2026 FDA azithromycin prescribing information, which explicitly retains the QT-prolongation warning and lists sotalol among relevant class III antiarrhythmics.
- FNP-EMH-0040: removed the older NHLBI report citation for this pediatric fever objective and retained the 2024 AAP clinical report, which directly specifies urgent fever triage, CBC/reticulocyte count, blood culture, and prompt parenteral antibiotics.

## Currency checks recorded

- ACOG gestational hypertension/preeclampsia Practice Bulletin 222 (2020): retained with the 2024 focused biomarker update tracked as a related update.
- BSG iron-deficiency anaemia guideline (2021): professional guideline page reviewed in 2026; page indicates next review due in 2031.
- ACR gout guideline (2020): official guideline page still lists the 2020 guideline.
- ACC/AHA valvular heart disease guideline (2020): remains listed as the current US guideline; the 2025 ESC/EACTS guideline is complementary European guidance.
- Endocrine Society primary adrenal insufficiency guideline (2016): professional guideline page still lists the 2016 guideline.
- AHA/ACC chest pain guideline (2021): remains the current US guideline identified in this check.
- USPSTF abdominal aortic aneurysm screening recommendation (2019): no newer USPSTF replacement identified.
- ACG colorectal cancer screening guideline (2021): current professional page continues to list the 2021 guideline.
- ACG upper-GI and ulcer-bleeding guideline (2021): current guideline summary page reviewed in 2026; no replacement guideline identified.
- ATA thyroid-nodule guideline (2015): remains listed by ATA; newer ATA updates identified in this check address pregnancy or thyroid cancer rather than replacing the nodule guideline.

## Remaining work

Historical audit checkpoint: 206 pending source groups (263 reference instances) remained in the currency-review queue at that point. They should be checked individually for a superseding guideline or focused update. Publication age alone is not treated as proof that a source is obsolete. Where a new guideline is confirmed, update the affected question references and rationales as well as the audit metadata.


## PPGL source retirement reconciliation — 2026-12-21

- The Endocrine Society's 2014 pheochromocytoma/paraganglioma guideline was formally retired on December 2, 2022 (published correction notice, DOI 10.1210/clinem/dgad064). FNP-EMH-0819 now retains the 2025 Japan Endocrine Society PPGL guideline (published online October 2025; 2026 journal issue) and no longer cites the retired Endocrine Society guideline.
- The retired source was removed from the current reference inventory. The Japan guideline source group already existed in the inventory and already mapped FNP-EMH-0819, so the current unique-source count is 753. The FNP currency queue is now 206 source groups / 263 reference instances; pre-2022 references are 315.


## Additional current-guideline checks — 2026-12-21

- IDSA asymptomatic bacteriuria: the official IDSA guideline page continues to list the 2019 update, with no newer IDSA replacement identified. FNP-RGU-0010 and related FNP ASB references retain the 2019 guideline and are marked current-page checked.
- Male hypogonadism: the Endocrine Society continues to list its 2018 testosterone guideline. Its July 16, 2026 statement reiterates the core diagnostic approach and summarizes updated safety/monitoring considerations. FNP-EMH-0987 now includes that 2026 statement as a supplementary source; it is not described as a replacement CPG.
- Updated FNP currency queue: 195 source groups / 250 reference instances. Current reference inventory: 1,239 instances across 754 normalized URL groups; 315 pre-2022 instances.


- ATA hyperthyroidism: the ATA professional guideline index continues to list the 2016 adult hyperthyroidism/thyrotoxicosis guideline, with no replacement ATA CPG identified. FNP-EMH-0026 also cites the 2026 multi-society thyroid-storm consensus for its acute treatment sequence. The 2016 ATA source is marked current-page checked.


- CPPD: EULAR's 2011 Part I (terminology/diagnosis) and Part II (management) remain the foundational recommendation sets identified. The 2023 EULAR update addresses imaging and does not replace the diagnostic synovial-fluid finding or acute management recommendations tested in FNP-MSK-0023 and FNP-MSK-0926. Both older source groups are marked current-guideline-page checked.


- ATA hypothyroidism: the ATA's current professional guideline index continues to list the 2014 thyroid hormone replacement guideline; no replacement adult hypothyroidism treatment CPG was identified. The source for FNP-EMH-0041 is marked current-guideline-page checked.


- CHEST anticoagulant management: the 2012 guideline's INR 4.5–10/no-bleeding recommendations remain the applicable source identified in CHEST's later antithrombotic compendium. The 2022 CHEST guideline is a perioperative-management update, not a replacement for this objective. FNP-APM-0034's source is marked current-guideline-page checked.


## Current reconciled inventory — December 22, 2026

FNP reference inventory: 1,239 reference instances / 754 normalized URLs / 315 pre-2022 instances. Remaining currency queue: 196 unique source groups / 251 reference instances.


- Fibromyalgia: EULAR's 2017 revised management recommendations remain the latest EULAR fibromyalgia management guidance identified; no newer EULAR fibromyalgia CPG was found. Both affected FNP source groups are marked current-guideline-page checked.


- Lumbar spinal stenosis: NASS's official completed-guidelines index continues to list the 2011 stenosis-specific guideline; its 2021 low-back-pain guideline has a different scope and is not a replacement. The source used by FNP-MSK-0037 is marked current-guideline-page checked.


## Source-currency follow-up — December 21–22, 2026

Official professional-society pages and current source records were checked for three pending source groups:

- **Hyponatraemia (2014 joint ESE/ESICM/ERA guideline):** ESE still lists the 2014 guideline. The ESE/ERA successor page invites professional review of a near-final draft but does not publish a final replacement. Retain the 2014 source for now; it is not considered superseded.
- **Tubal ectopic pregnancy (ACOG Practice Bulletin 193, 2018):** ACOG PB 193 remains the identified bulletin and was reaffirmed in 2025. No replacement bulletin was identified.
- **Rheumatoid arthritis (ACR 2021 treatment guideline):** the ACR's official RA guideline page continues to list the 2021 guideline as its current final treatment guideline.

These checks move three source groups and ten reference instances out of the pending queue. Current FNP queue: **192 source groups / 240 reference instances**. Current inventory remains **1,239 reference instances / 754 normalized URL groups / 315 pre-2022 instances**.


## Additional source checks — December 21–22, 2026

- AASM adult OSA diagnostic-testing guideline (2017): current dedicated AASM diagnostic guideline identified; recommendations on PSG versus HSAT remain applicable. No superseding AASM diagnostic-testing guideline identified.
- AAD cutaneous melanoma guideline: official AAD melanoma page continues to direct clinicians to its current melanoma guideline; no newer AAD replacement identified.
- USPSTF colorectal cancer screening: official final recommendation remains the May 18, 2021 statement.
- The three source groups above were checked and moved out of the pending queue. Current FNP inventory: 1,239 reference instances / 754 normalized URLs / 315 pre-2022 instances. Pending queue: **189 source groups / 231 reference instances**.

- FNP-APM-0026 now includes the 2025 nationwide cohort study of AKI risk after NSAID addition to renin-angiotensin system inhibitor plus diuretic therapy. The 2013 BMJ study is retained as foundational evidence; the 2025 observational study is supplementary and does not alter the question's tested triple-whammy objective. FNP inventory increases to **1,240 reference instances / 755 normalized URLs**; pre-2022 count remains 315 and pending queue remains 189 groups / 231 instances.


## Additional focused-scope review — December 22, 2026

- **Adult community-acquired pneumonia:** ATS issued a 2025/2026 focused guideline update covering lung ultrasound, antibacterial treatment when respiratory viral testing is positive, antibiotic duration, and systemic corticosteroids. It does not replace the full 2019 ATS/IDSA guideline. The existing 2019 source is retained for outpatient empiric regimen, follow-up imaging, and aspiration anaerobic-coverage topics; the updated-scope questions retain the 2025/2026 ATS source as well.
- **Postpartum hemorrhage:** ACOG's 2025 Clinical Practice Update is a focused update to nonsurgical hemorrhage-control devices, not a wholesale replacement of Practice Bulletin 183. The two existing questions address initial uterine-atony response and traumatic laceration assessment, so the 2017 bulletin remains relevant alongside the 2025 WHO/ACOG sources.
- The two CAP URL variants and ACOG PPH source group were individually checked and removed from the pending queue. FNP pending queue is now **184 source groups / 219 reference instances**. Inventory: **1,241 reference instances / 756 normalized URL groups / 314 pre-2022 instances**.


## Focused currency review — 2026-12-22

Three pending source groups (five reference instances) were reviewed individually against current official source pages and mapped question objectives:
- ACR Low Back Pain Appropriateness Criteria (FNP-MSK-0881): official topic page remains current; question tests radiculopathy recognition, not imaging selection. Retained.
- ASH VTE diagnosis guideline (FNP-CV-0032, FNP-IMS-0019): ASH's official page records February 2022 review and continued annual monitoring without revision or retirement. Retained.
- KDIGO Glomerular Diseases guideline (FNP-RGU-0028): KDIGO updates disease-specific chapters sequentially; 2024 lupus/ANCA and 2025 IgAN updates do not replace the adult nephrotic-syndrome recognition/referral content in this question. Retained.

Queue reconciled after this review: 181 source groups / 214 reference instances.


## Latest reconciled inventory — 2026-12-22

The machine-readable `data/fnp/reference-audit-current.json` is the canonical current inventory: 1,240 reference instances, 755 normalized URL groups, 315 pre-2022 instances, and 181 pending source groups / 214 pending reference instances. Earlier queue figures in this historical log are dated checkpoints, not current totals.


## BMJ DOI correction — 2026-12-22

- FNP-APM-0026's 2013 triple-whammy AKI study had an incorrect DOI: `10.1136/bmj.f6780` resolves to an unrelated orbital-ultrasound anatomy quiz. Corrected to `10.1136/bmj.e8525`, the BMJ nested case-control study by Lapi et al. The 2025 nationwide cohort (DOI `10.1186/s40780-025-00485-8`) remains as supplementary evidence. The 2013 study is retained as foundational rather than described as superseded.
- The question-level reference and canonical audit manifest now agree. FNP totals remain 1,240 instances / 755 normalized URLs / 315 pre-2022 instances; pending queue is now 180 groups / 213 instances.


## Focused source-currency review — 2026-12-22 (additional)

Four source groups covering five reference instances were checked against official professional-society guideline indexes and their mapped question objectives:

- **ACR/Vasculitis Foundation GCA/Takayasu guideline (2021):** the ACR and Vasculitis Foundation official indexes continue to list the 2021 guideline. No replacement ACR/VF GCA/Takayasu guideline was identified. FNP-MSK-0019 also cites the 2025 EULAR large-vessel vasculitis recommendations as complementary updated guidance; FNP-MSK-0992 and FNP-NP-0015 additionally cite the 2023 EULAR imaging update.
- **ACG colon ischemia guideline (2015):** ACG's official guideline index continues to list the colon ischemia guideline, with no replacement CPG identified. FNP-GI-0044 remains mapped to its initial-imaging objective. Its keyed option was clarified to include oral and IV contrast, matching the guideline recommendation and the existing rationale.
- **SHEA/IDSA adult CDI focused update (2021):** IDSA continues to list the 2021 focused update as current. It directly supports fidaxomicin preference for initial nonfulminant adult CDI, with oral vancomycin an acceptable alternative. FNP-GI-0035 remains aligned.

The four checked source groups (five reference instances) were removed from the pending currency queue. Current FNP queue: **176 source groups / 208 reference instances**. Canonical inventory remains **1,241 reference instances / 756 normalized URLs / 314 pre-2022 instances**. These are source-page currency checks, not independent clinical sign-off.


## Withdrawn adolescent dysmenorrhea source replacement — 2026-12-22

- FNP-WHP-0038 no longer cites ACOG Committee Opinion No. 760 (2018), which was withdrawn and replaced by ACOG Clinical Practice Guideline No. 11 (2026) for endometriosis diagnosis.
- The primary-treatment objective now cites the 2025 SOGC Guideline No. 345 on primary dysmenorrhea; the 2026 ACOG guideline is included for current evaluation/diagnosis of suspected endometriosis if symptoms persist.
- The question remains an empiric first-line NSAID decision for typical primary dysmenorrhea when hormonal contraception is not desired. The new 2025 SOGC guideline supports treatment without delaying for pelvic examination or definitive diagnosis.
- Updated FNP inventory: **1,241 reference instances / 756 normalized URLs / 314 pre-2022 instances**. Currency queue: **175 source groups / 207 reference instances**.


## Additional focused source check — 2026-12-22

- **Opioid-induced constipation:** AGA's current Opioid-Induced Constipation guideline pocket guide (page updated July 20, 2026) continues to present the 2019 AGA guideline recommendations: traditional laxatives as first-line treatment, with escalation to PAMORAs for laxative-refractory symptoms. No newer AGA replacement guideline was identified. FNP-APM-0028's initial scheduled laxative regimen remains aligned; both the guideline and technical-review source records are marked current-page checked.

The two checked source groups (two reference instances) were removed from the pending currency queue. Current FNP queue: **173 source groups / 205 reference instances**.


## Question-level reference scope correction — 2026-12-22

- Removed ACOG Practice Bulletin No. 190 (gestational diabetes) from FNP-IMS-0029. That question tests diabetic ketoacidosis in a pregnant patient with type 1 diabetes, not gestational-diabetes screening or routine GDM management. The current ADA Standards of Care in Diabetes—2026 and 2024 multi-society hyperglycemic-crises consensus remain as the directly relevant references.
- The 2018 ACOG source was removed from the active question-reference inventory and recorded in `supersededSources` as out-of-scope for this specific question objective; the question itself and its ID were preserved.

Updated FNP inventory: **1,240 reference instances / 755 normalized URLs / 314 pre-2022 instances**. Remaining currency queue: **172 source groups / 204 reference instances**.


## Inventory reconciliation — 2026-12-22

The current question-linked inventory records 1,084 questions, 1,240 reference instances, 755 normalized URL groups, and 314 pre-2022 reference instances. The outstanding source-by-source currency queue is 172 normalized source groups covering 204 reference instances. Sources remain pending until their exact question-level objective has been checked against current authoritative guidance; age alone is not a reason to replace a reference.


## Source replacements — 2026-12-22

- FNP-WHP-0136 now cites the 2021 ACOG/SMFM low-dose aspirin practice advisory rather than the 2018 ACOG Committee Opinion; the USPSTF 2021 recommendation remains in place.
- FNP-DH-0970 now cites the 2026 International Pressure Injury Guideline, replacing the 2019 NPIAP/EPUAP/PPPIA guideline.

The FNP bank remains at 1,084 questions and 1,240 reference instances / 755 normalized URLs. Pre-2022 references: 312. Pending currency queue: 170 source groups / 202 reference instances.


## Official-source checks and URL canonicalization — 2026-12-22

- Checked the official ASMBS 2020 perioperative nutrition guideline, AGA 2020 GI-evaluation guideline and technical review, ACOG Rh D alloimmunization PB181, EXTRIP metformin recommendations, EULAR APS management recommendations, ATS home-oxygen guideline, and AAO-HNS sudden-hearing-loss guideline. No superseding guideline was identified for the mapped objectives.
- Canonicalized duplicate URL variants for the AGA 2020 guideline, ACOG PB181, and AAO-HNS sudden-hearing-loss guideline, preserving every question-level reference and question ID.

FNP reference inventory remains 1,240 instances; normalized URL groups are now 752, pre-2022 instances 312 (227 pre-2022 URL groups), and the pending currency queue is 159 source groups / 188 reference instances.


## Additional currency checks — 2026-12-22

The ACG chronic-pancreatitis, achalasia, IBS and dyspepsia guidelines; Tokyo Guidelines 2018; ASH 2019 ITP observation threshold; 2021 MG consensus; EAN trigeminal-neuralgia guideline; AACE 2020 osteoporosis guideline; and KDIGO 2017 CKD-MBD guideline were checked against official society pages. No replacement was identified for the mapped objectives. ASH 2026 explicitly retained the 2019 ITP observation threshold; AACE and KDIGO updates remain in development. The three URL variants for the ACG 2021 IBS guideline were consolidated to the canonical DOI.

Current FNP inventory: 1,240 reference instances / 750 normalized URL groups / 312 pre-2022 reference instances / 225 pre-2022 URL groups / 147 pending source groups / 174 pending reference instances.


## Current prenatal cfDNA screening guidance — 2026-12-22

- **FNP-WHP-0054:** ACOG Practice Bulletin No. 226 (2020) is superseded by SMFM Consult Series #74 (published 2025 and endorsed by ACOG in its January 2026 Practice Advisory). Replaced the question's citation with the ACOG advisory/endorsed updated guidance. The tested principle remains that cfDNA is screening rather than diagnostic and a high-risk result warrants counseling and an offer of diagnostic testing.
- Removed one source group and one reference instance from the pending currency queue. The question ID, answer key, and eligibility mappings were preserved.


## Reconciled currency queue — 2026-12-22 (latest)

After the ACOG Practice Bulletin No. 226 replacement for FNP-WHP-0054, the FNP reference inventory remains **1,240 instances / 750 normalized URLs / 314 pre-2022 instances**. The current pending queue is **145 source groups / 172 reference instances**. This count supersedes earlier dated checkpoints in this log.


## Pediatric hypertension guideline currency check — 2026-12-22

- **FNP-WHP-0045:** The official AAP Pediatrics publication page continues to present the 2017 pediatric hypertension clinical practice guideline. No newer AAP replacement guideline was identified in this check; the source remains applicable to the question's pediatric BP screening and office-management objective.
- Marked the source as current-guideline-page checked and removed one source group/reference instance from the pending currency queue.

## Latest reconciled FNP currency queue — 2026-12-22

The FNP inventory remains **1,240 reference instances / 750 normalized URLs / 314 pre-2022 instances**. The current pending queue is **145 source groups / 171 reference instances**.


## Current-source currency checks — 2026-12-22

Six pending source groups were reviewed against current society/publisher guidance and cleared for their mapped objectives:

- **FNP-CV-0051 — ASH VTE diagnosis:** ASH's official page records its February 2022 expert review and continued monitoring without revision or retirement.
- **FNP-CV-0083 — infective-endocarditis prevention:** The 2026 AHA IE statement continues to identify the 2021 prevention statement as focused current guidance. The question's older wallet-card reference was replaced with the current 2026 AHA prevention wallet card.
- **FNP-RI-0042 — incidental pulmonary nodules:** Fleischner 2017 remains the latest guideline identified; no replacement guideline was found.
- **FNP-NP-0003 — migraine with aura:** The official ICHD-3 online criteria remain the current classification reference.
- **FNP-RI-0019 and FNP-RI-0975 — adult OSA PAP treatment:** The 2019 AASM PAP guideline remains the current guideline identified; no newer PAP CPG was found.
- **FNP-GI-0848 — abnormal liver chemistries:** ACG continues to list its 2017 guideline; the question also cites a 2025 AAFP adult-jaundice review.

Six source groups / seven reference instances were removed from the pending queue. The FNP inventory remains **1,241 reference instances / 751 normalized URLs / 314 pre-2022 instances**; the pending queue is now **134 source groups / 158 reference instances**.


## Additional current-source checks — 2026-12-22

Four further pending source groups were reviewed and cleared for the objectives they support:

- **FNP-EMH-0052 — Endocrine Society lipid management:** the Society's official guideline page continues to list the 2020 endocrine-disorders lipid guideline; no replacement was identified.
- **FNP-GI-0040 — Microscopic colitis:** current UEG resources continue to cite the 2021 UEG/EMCG guideline; no replacement guideline was identified.
- **FNP-NP-0044 — Simple febrile seizure:** the AAP continues to host the simple febrile-seizure neurodiagnostic guideline; the question is explicitly scoped to a neurologically healthy child with a simple event.
- **FNP-WHP-0033 and FNP-WHP-0042 — Developmental surveillance/screening:** current AAP resources continue to recommend surveillance at each health-supervision visit and standardized screening at 9, 18, and 30 months, consistent with the 2020 clinical report.

Four source groups / five reference instances were removed from the pending queue. The FNP inventory remains **1,241 reference instances / 751 normalized URLs / 314 pre-2022 instances**; the pending queue is now **130 source groups / 153 reference instances**.


## Additional current-source checks — 2026-12-22

Nine more FNP source groups were reviewed and cleared for their mapped objectives:

- AACC biotin-interference guidance (2020)
- AAP identification and management of eating disorders report (2021)
- Official ICHD-3 migraine-with-aura and medication-overuse-headache criteria (2018)
- Idiopathic intracranial hypertension management consensus (2018)
- AASM/AADSM oral-appliance treatment CPG (2015)
- WAO anaphylaxis guidance (2020)
- ACG esophageal physiologic-testing guideline (2020)
- AAP developmental dysplasia of the hip evaluation/referral report (2016)

The 2015 oral-appliance CPG remains the AASM treatment guideline; the 2025 AADSM standards update is added as a current companion for dentist-side screening, fabrication, and follow-up. Nine groups / nine reference instances were removed from the pending queue. The FNP inventory is now **1,242 reference instances / 757 normalized URLs / 314 pre-2022 instances**, with **121 pending source groups / 144 pending reference instances**.


## WHP clinical-review completion — 2026-12-22

Reviewed FNP-WHP-0139 through FNP-WHP-0156. All 18 items passed objective-uniqueness, answer-key, distractor, rationale, clinical-pearl, and reference checks and were promoted from pending review to **clinically_reviewed**. The neonatal ocular-prophylaxis explanation was tightened to CDC wording: apply erythromycin as soon as possible after delivery.

Eight supporting source groups / ten reference instances were checked and cleared: SMFM ICP Consult #53; ACOG GBS CO797; ACOG magnesium-sulfate neuroprotection CO455; antenatal corticosteroids CO713; adolescent dysmenorrhea/endometriosis CO760; PPROM PB217; ASCCP 2019 risk-based guidelines; and CDC neonatal gonorrhea guidance.

FNP review inventory: **1,086 clinically reviewed / 0 pending / 0 draft**. The final draft, FNP-WHP-0138 (tamoxifen/CYP2D6), was reviewed and promoted to clinically_reviewed after the WHP source-ID collision was resolved. FNP reference currency queue: **113 source groups / 134 reference instances**.


Overall question 1005 is WHP-0055 (CBT); question 1025 is WHP-0075 (low-risk febrile infant); and question 1045 is WHP-0095 (fezolinetant). The prior WHP-0075 tamoxifen/gabapentin item is retained as WHP-0138; the fezolinetant hepatic-monitoring item is retained as WHP-0919; pregnancy pyelonephritis is WHP-0137. The missing pediatric RSV-prevention item from FNP-RI-1019 was restored as WHP-0135; WHP-0136 remains the transferred FNP-PH-0031 aspirin-prevention item. WHP now contains 135 questions; the FNP bank contains 1,086 questions, of which 1,085 are clinically reviewed and 1 remains a draft.


## Final WHP source-ID and reference reconciliation — 2026-12-22

The final category bank contains **1,086 questions**, **1,253 reference instances**, **752 normalized URL groups**, and **311 pre-2022 reference instances**. The pending source-currency queue is **101 groups / 120 instances**.

Overall question 1005 is WHP-0055 (CBT); question 1025 is WHP-0075 (low-risk febrile infant); and question 1045 is WHP-0095 (fezolinetant). The prior tamoxifen/gabapentin item is preserved as WHP-0138, the separate fezolinetant hepatic-monitoring item as WHP-0919, and pregnancy pyelonephritis as WHP-0137. The missing pediatric RSV-prevention item from FNP-RI-1019 was restored as WHP-0135; WHP-0136 remains the transferred FNP-PH-0031 aspirin-prevention item. Source-link mappings were updated to match the new IDs; no references were dropped.


## Final FNP review and current source reconciliation — 2026-12-22

The final outstanding question, FNP-WHP-0138 (tamoxifen/CYP2D6), was reviewed and promoted to `clinically_reviewed`. The earlier identifier conflict is resolved: WHP-0055 is the menopause CBT item; WHP-0075 is the 42-day febrile-infant item; WHP-0095 is the fezolinetant treatment item; and the separate tamoxifen/CYP2D6 item is WHP-0138. CPIC's 2018 CYP2D6/tamoxifen guideline remains the current CPIC guideline identified; its current full text continues to recommend avoiding moderate and strong CYP2D6 inhibitors during tamoxifen treatment. No FNP question remains pending or draft: **1,086 clinically reviewed / 0 pending / 0 draft**. FNP reference currency queue: **90 source groups / 107 instances**.


Additional current-source checks on 2026-12-22: ACOG CO785; AAN Tourette/tic-treatment guideline; CHEST VTE-disease guideline; AAP GLAD-PC Part II (reaffirmed 2025); AAP ADHD and febrile-infant guidelines; ACOG CO767; BTS adult oxygen guideline; ACR rheumatoid-arthritis guideline; and SAMHSA TIP 63. The 2020 WSES appendicitis guideline was marked superseded by the 2025 WSES Jerusalem edition; the current 2025 edition is now cited by both FNP-GI-0051 and FNP-GI-0866. FNP source-currency queue: **101 groups / 120 instances**.


Additional 2026-12-22 source review: eleven groups / thirteen instances cleared. The 2013 NMS review, 2016 thiazide-hyponatremia review, and 2017 ACEI-angioedema review remain as historical background with newer 2024/2025/2021 companion reviews. Current AAN status-epilepticus, ETA central-hypothyroidism, ISTH TTP-diagnosis, Rhinitis Practice Parameter, AAD actinic-keratosis, and AAD-NPF psoriasis sources were checked. New references were added for KDIGO 2024 CKD potassium guidance, NEJM 2024 NMS review, NCS ENLS 6.0, Nature Reviews 2025 hyponatraemia in ageing, CMAJ 2021 ACEI-angioedema review, and AAD 2022 actinic-keratosis focused update. FNP reference inventory: **1,253 instances / 757 normalized URLs / 314 pre-2022 instances**; currency queue **90 groups / 107 instances**.


## Additional FNP currency review — 2026-12-22

Eight source groups / seventeen reference instances were checked and cleared: ACC 2020 oral-anticoagulant bleeding pathway; ASAM alcohol-withdrawal guideline (official page updated August 2026); CDC STI Treatment Guidelines chapters for epididymitis, PID, and syphilis during pregnancy; Endocrine Society hypopituitarism guideline; AAO-HNS BPPV guideline (still the listed published guideline and cited by its 2026 quality measure); and the AUA 2019 early-stage testicular-cancer guideline, confirmed as amended in 2023. The official 2023 AUA amendment was added as a companion reference to FNP-RGU-0032 and FNP-RGU-0985.

FNP source currency queue: **82 groups / 90 reference instances**. Reference inventory: **1,255 instances / 758 normalized URLs / 314 pre-2022 instances**.


## Additional FNP currency review — 2026-12-22 (continued)

Six further source groups / twelve reference instances were checked: AHA/ASA secondary stroke prevention; the joint AAN/ACR/IDSA Lyme guideline; NICE bronchiolitis NG9; NICE dementia NG97 (reviewed October 2025 with no guideline update warranted); USPSTF lung-cancer screening; and USPSTF unhealthy-alcohol-use screening (the 2018 final recommendation remains in force while a 2025 draft update is under review).

FNP source currency queue: **76 groups / 78 reference instances**.


## Updated prenatal cfDNA screening source — 2026-12-22

FNP-WHP-0028 now cites the 2025 SMFM Consult Series #74, endorsed by ACOG, which replaces the earlier SMFM cfDNA guidance. ACOG's January 2026 Practice Advisory replaces Practice Bulletin 226. The question's rationale and clinical pearl now state that cfDNA screening for trisomies 21, 18, and 13 should be routinely available to all obstetric patients regardless of age, while remaining a screening (not diagnostic) test. The 2020 PB226 citation remains in the record as superseded historical provenance.

The AASLD 2021 ascites/SBP/HRS practice guidance was checked against the current AASLD guideline page and its June 2026 guideline review; no replacement was identified.

FNP source currency queue: **74 groups / 76 reference instances**. Reference inventory: **1,256 instances / 759 normalized URLs / 314 pre-2022 instances**.


## Additional cardiovascular/neurologic source checks — 2026-12-22

The 2018 ACC/AHA/HRS bradycardia guideline was checked against the current ACC guideline hub and the 2025 AHA adult ALS guideline, which continues to rely on it for comprehensive chronic bradycardia evaluation. The 2021 AHA central retinal artery occlusion scientific statement remains the current AHA statement identified on Professional Heart Daily. Both source groups / two reference instances were cleared.

FNP source currency queue: **72 groups / 74 reference instances**.


## Additional musculoskeletal and behavioral-health source checks — 2026-12-22

The AAOS 2021 knee OA non-arthroplasty CPG remains the listed AAOS guideline for non-arthroplasty management; the 2023 AAOS knee OA CPG addresses surgical management and is not a replacement. APA's 2019 depression guideline remains the current published guideline while its update panel, appointed in 2025, works. Two groups / two reference instances were cleared.

FNP source currency queue: **70 groups / 72 reference instances**.


## Additional USPSTF recommendation currency review — 2026-12-22

Seven USPSTF groups / seven reference instances were checked: thyroid dysfunction screening; adult obesity behavioral interventions; ovarian cancer screening; PAD/ABI screening; cognitive impairment screening in older adults; adult hypertension screening; and vitamin D screening. The cognitive-impairment topic is explicitly update-in-progress; its 2020 final I statement remains the current final recommendation pending publication of a replacement. The other six final recommendations remain current on the official USPSTF pages.

FNP source currency queue: **63 groups / 65 reference instances**.


## Further USPSTF currency review — 2026-12-22

Seven additional recommendation groups / seven reference instances were checked: HIV screening (update in progress; 2019 final remains in force), pancreatic cancer screening, skin cancer counseling, hearing loss screening in older adults, chlamydia/gonorrhea screening, low-dose aspirin for preeclampsia prevention, and prediabetes/type 2 diabetes screening.

FNP source currency queue: **56 groups / 58 reference instances**.


## NICE and IDSA guideline currency review — 2026-12-22

Eight source groups / eight reference instances were checked: NICE NG65 spondyloarthritis, NG71 Parkinson's disease (two page URLs), NG100 rheumatoid arthritis (reviewed November 2024 with no update warranted), NG148 acute kidney injury (updated October 2024), NG88 heavy menstrual bleeding (updated July 7, 2026), IDSA infectious diarrhea, and the IDSA/SHEA 2021 C. difficile focused update. FNP-WHP-0915 now records the NG88 page's July 2026 update date; the ferritin-testing recommendation change does not alter the LNG-IUS treatment answer.

FNP source currency queue: **48 groups / 50 reference instances**.


## Additional specialty-source checks — 2026-12-22

Six further source groups / six reference instances were checked: ASGE foreign-body/food-impaction guidance; FDA TMP-SMX label context; USPSTF unhealthy-drug-use screening; USPSTF hepatitis C screening; the AUA acute-scrotum educational curriculum; and the AHA VGS endocarditis-prevention statement. The 2026 AHA IE diagnosis/management statement was distinguished from the 2021 prevention statement, which remains the current AHA prophylaxis guidance.

FNP source currency queue: **42 groups / 44 reference instances**.


## Additional ACOG guideline currency review — 2026-12-22

ACOG's December 2026 List of Titles confirms Committee Opinion 783 (adnexal torsion in adolescents) was reaffirmed in 2021 and Practice Bulletin 228 (symptomatic uterine leiomyomas) was reaffirmed in 2025. Both remain listed as current documents; no replacement was identified. Two source groups / two reference instances were cleared.

FNP source currency queue: **40 groups / 42 reference instances**.


## Additional NICE, CDC, NHLBI, ACOG, and AAN checks — 2026-12-22

Eight current source groups / eight reference instances were checked: NICE CG113 anxiety/panic guidance (both page URLs), CDC 2021 STI guidance for BV/chlamydia/gonorrhea, NHLBI 2020 NAEPP asthma updates, ACOG Practice Bulletin 217 (reaffirmed 2026), and the AAN 2021 early Parkinson disease dopaminergic-therapy guideline. The eight mapped question references now record the current access date.

FNP source currency queue: **32 groups / 34 reference instances**.


## Additional ACC, AAO-HNS, JCIH, ATA, NICE, and USPSTF checks — 2026-12-22

Eight source groups / nine reference instances were checked: ACC/AHA/HRS syncope guideline; AAO-HNS Ménière's disease CPG; both JCIH 2019 position-statement pages; ATA adult hypothyroidism and hyperthyroidism guidelines; NICE NG85 pancreatic-cancer guideline; and USPSTF asymptomatic carotid-artery stenosis screening.

FNP source currency queue: **24 groups / 25 reference instances**.


## Current pyelonephritis, rotator cuff, and septic arthritis guidance — 2026-12-22

Three questions received current guideline companions and updated explanations:
- FNP-RGU-0006: IDSA 2025 complicated UTI guideline, emphasizing culture-directed definitive therapy.
- FNP-MSK-0006: AAOS 2025 rotator cuff injuries CPG.
- FNP-MSK-0015: 2023 EBJIS SANJO guideline for native-joint septic arthritis.

The older AAFP reviews remain as background references but are marked historical_review_supplemented rather than treated as the only current source.

FNP reference inventory: **1,259 instances / 762 normalized URLs / 314 pre-2022 instances**. Queue: **21 groups / 22 reference instances**.


## Historical AAFP reviews supplemented by current guidelines — 2026-12-22

The AAFP 2020 acute-pyelonephritis review, 2016 shoulder-pain review, and 2021 septic-arthritis review remain in the question records as background references. They are marked **historical_review_supplemented** because the mapped questions also cite the IDSA 2025 cUTI guideline, AAOS 2025 rotator-cuff CPG, and EBJIS 2023 SANJO guideline, respectively.

FNP source currency queue: **18 groups / 19 reference instances**.


## 2026-12-23 currency review addendum

- ACEP acute-headache policy: the 2019 final policy was reconfirmed in July 2025; the 2026 revision remains draft, so the current source is retained and cleared.
- Hidradenitis suppurativa: the 2019 North American guideline was superseded by the first joint AAD/HSF guideline published October 20, 2026. FNP-DH-0968 now includes the 2026 guideline, and the 2019 citation remains as historical provenance.

Two pending source groups / two pending reference instances were cleared. The FNP reference queue is now 19 groups / 20 instances.


## 2026-12-23 FDA label refresh

Current FDA labels revised in 2026 were added for apixaban (June 2026), linezolid/Zyvox (October 2026; serotonin-syndrome warning updated June 2026), and gabapentin/Neurontin (November 2026). Earlier FDA labels are retained as historical provenance and marked superseded. Three pending source groups / three reference instances were cleared.


## 2026-12-23 low-back-pain guidance review

ACP's official inactive-guidelines page lists its 2017 low-back-pain guideline as inactive. FNP-MSK-0017 retains it as historical provenance and now cites NICE NG59 (current guideline; July 2026 update information). The question wording was aligned with current recommendations for continued activity, NSAID risk assessment/lowest effective dose/shortest duration, and avoiding routine initial imaging. One pending group / instance cleared.


The official IDSA page was checked 2026-12-23; the 2018 ASCO/IDSA outpatient fever-and-neutropenia guideline remains the current joint update identified for this outpatient-management scope. One pending group / reference instance cleared.


## Current FNP inventory reconciliation — 2026-12-23

The Library source archive `FNP questions.zip` contains 1,084 unique question IDs across its 13 category files; the archive's coverage-inventory JSON is a duplicate representation and is not an additional question bank. The current integration bank contains 1,086 unique IDs. The manually supplied 1,104 category-count snapshot is 18 above both the source archive and current bank; no corresponding 18 extra source IDs are present in the archive.

Current FNP reference inventory: **1,264 reference instances / 765 normalized URL groups / 314 pre-2022 instances**. Current individual source-currency queue: **14 groups / 15 reference instances**. All 13 category files reconcile to 1,086 unique questions; zero missing years or URLs.


## Final FNP currency-queue closure — 2026-12-23

All remaining **14 source groups / 15 reference instances** were individually reviewed and resolved. New current companions were added for HZO (AAO EyeWiki 2026), statin intolerance (NLA 2022), Graves hyperthyroidism (ETA 2018), and unintentional weight loss (2024 review). The current 2026 FDA Neurontin label was added to the second mapped gabapentin question. AAFP reviews were retained as current references where no replacement was identified, or classified as historical background when current companion guidance was already present. ACOG CO767, the Canadian BZRA deprescribing guideline, FDA's gabapentinoid respiratory-depression communication, and the HHS 2020 Smoking Cessation report were checked and retained as current for their scope.

**Final FNP audit:** 1,269 reference instances / 769 normalized URL groups / 315 pre-2022 instances / 0 pending source groups / 0 pending reference instances.
