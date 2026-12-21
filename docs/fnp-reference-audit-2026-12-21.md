# FNP Reference Audit — 2026-12-21

## Current inventory

- Questions: **1,084**
- Reference instances: **1,239**
- Normalized URL groups: **754**
- References dated before 2022: **316**
- Missing publication years: **0**
- Missing URLs: **0**
- Remaining older-source currency queue: **207 source groups / 264 reference instances**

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

The 207 pending source groups (264 reference instances) remain in the currency-review queue. They should be checked individually for a superseding guideline or focused update. Publication age alone is not treated as proof that a source is obsolete. Where a new guideline is confirmed, update the affected question references and rationales as well as the audit metadata.
