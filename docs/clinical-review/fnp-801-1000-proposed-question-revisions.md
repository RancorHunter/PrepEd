# FNP 801–1000: targeted question revisions

These are concrete editorial replacements for the review branch. They preserve the original 200-question source backup. Apply them to the question data only after the final bank schema and category mapping are confirmed.

## Q962 — replace ambiguous primary ITP key with drug-induced immune thrombocytopenia

**Revised stem**

A 64-year-old woman presents with new petechiae and easy bruising. She began trimethoprim-sulfamethoxazole 8 days ago for a urinary infection. Her platelet count is 18,000/µL; hemoglobin and leukocyte counts are normal. Peripheral smear shows large platelets without schistocytes. Creatinine, bilirubin, and coagulation studies are unremarkable. Which diagnosis is most likely?

**Options**

A. Drug-induced immune thrombocytopenia  
B. Acute leukemia  
C. Disseminated intravascular coagulation  
D. Hemolytic uremic syndrome

**Correct answer: A. Drug-induced immune thrombocytopenia**

**Rationale**

The abrupt, severe isolated thrombocytopenia after a plausible medication exposure on a compatible timeline is concerning for drug-induced immune thrombocytopenia (DITP). TMP-SMX is a recognized cause. Stop the suspected medication, document the suspected reaction and avoid re-exposure, assess bleeding and clinical stability, and arrange urgent hematology-guided management. Severe bleeding may require additional treatment; do not assume that every patient without active bleeding requires platelet transfusion or automatic corticosteroid treatment. DITP can be difficult to distinguish from primary ITP, so medication timing and exclusion of other causes are essential.

**Distractors**

- B: Acute leukemia more often produces abnormal immature cells and/or additional cytopenias; the presented pattern and drug timeline favor DITP.
- C: DIC usually has systemic illness and abnormal coagulation studies, often with additional laboratory evidence of consumption.
- D: HUS typically includes microangiopathic hemolytic anemia, thrombocytopenia, and acute kidney injury; schistocytes would be expected.

**Evidence anchor:** https://pmc.ncbi.nlm.nih.gov/articles/PMC3728035/

## Q956 — recommended replacement to avoid duplicating the existing latent-TB treatment item

**Revised stem**

A 39-year-old woman had close household exposure to a person with infectious pulmonary tuberculosis. The exposure ended 3 weeks ago. She has no symptoms, her chest radiograph is normal, and an initial IGRA obtained 2 weeks after the last exposure is negative. She is immunocompetent and has no prior TB history. What is the most appropriate next step?

**Options**

A. Repeat the IGRA 8–10 weeks after the last exposure  
B. Diagnose active pulmonary tuberculosis and begin multidrug treatment  
C. Begin a full latent-TB regimen immediately despite the early negative test  
D. Repeat the IGRA every week until it becomes positive

**Correct answer: A. Repeat the IGRA 8–10 weeks after the last exposure**

**Rationale**

An IGRA can be negative during the immunologic window period after recent exposure. For an immunocompetent adult with no symptoms and a normal chest radiograph, repeat testing 8–10 weeks after the last exposure is appropriate. Evaluate promptly if symptoms develop. Window-period preventive treatment is considered for selected high-risk contacts (particularly young children and immunocompromised people) in consultation with public health/TB experts; it is not automatically indicated for every immunocompetent adult.

**Evidence anchor:** CDC TB blood test guidance and contact-investigation guidance should be cited in the final item:
- https://www.cdc.gov/tb/hcp/testing-diagnosis/tuberculin-skin-test.html
- https://www.cdc.gov/tb/hcp/investigation-evaluation/contact-investigations.html

## Q991 — recommended replacement to avoid duplicating pheochromocytoma screening question 819

Replace the current metanephrine-screening vignette with a distinct **adrenal crisis** decision question. Q862 already tests recognition of primary adrenal insufficiency, so Q991 should test acute treatment rather than repeat the diagnosis:

**Proposed stem**

A 42-year-old woman with known primary adrenal insufficiency develops vomiting and diarrhea and cannot retain her prescribed glucocorticoid. She presents with profound weakness, blood pressure 78/46 mmHg, sodium 126 mEq/L, potassium 5.8 mEq/L, and glucose 58 mg/dL. Which immediate treatment is most appropriate?

**Options**

A. Immediate parenteral hydrocortisone and rapid isotonic IV fluid resuscitation, with dextrose for hypoglycemia  
B. Oral fludrocortisone alone and discharge  
C. Fluid restriction and a loop diuretic  
D. Delay glucocorticoid treatment until cortisol and ACTH results return

**Correct answer: A**

**Rationale**

This is adrenal crisis until proven otherwise. Give stress-dose parenteral hydrocortisone and isotonic fluid resuscitation immediately; treat hypoglycemia with dextrose. Draw cortisol/ACTH and other labs first only if this does not delay treatment. Continue monitored emergency care and address the precipitating illness.

## Q994 — recommended replacement to avoid duplicating renal-colic imaging questions

Replace the current noncontrast-CT renal-colic vignette with a recurrent calcium oxalate stone-prevention decision:

**Proposed stem**

A 61-year-old man has had three calcium oxalate kidney stones in 2 years. Stone analysis confirms calcium oxalate. He drinks little water and frequently eats high-sodium processed foods. Kidney function is stable. Which prevention strategy is most appropriate?

**Options**

A. Increase fluid intake to achieve a urine volume of at least 2.5 L/day, maintain normal dietary calcium, reduce sodium, and obtain metabolic evaluation for recurrent stones  
B. Restrict dietary calcium to near zero  
C. Increase sodium intake to increase urine output  
D. Avoid all fruits and vegetables

**Correct answer: A**

**Rationale**

Recurrent calcium oxalate nephrolithiasis warrants metabolic evaluation, typically including 24-hour urine testing. Fluid intake should be increased enough to produce at least 2.5 L of urine daily. Maintain normal dietary calcium (rather than restricting it), reduce sodium, and individualize additional measures such as oxalate moderation, citrate, or thiazide therapy according to stone analysis and urine findings.

**Evidence anchor:** AUA Medical Management of Kidney Stones guideline:
https://www.auanet.org/guidelines-and-quality/guidelines/kidney-stones-medical-management-guideline

## Important implementation note

These revised items are content patches, not a completed import. The original source DOCX/JSON remain intact. The replacement questions must be assigned correct PrepEd category metadata, given current references, converted to the application's question schema, and validated before they enter the production bank.