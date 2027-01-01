# PANCE Batch 030 — source-currentness and claim-level evidence audit

**Audit date:** 2027-01-01  
**Scope:** PANCE-0601–PANCE-0620  
**Branch:** `feat/pance-question-bank`

## Outcome

All 20 questions received targeted keyed-answer, clinical-claim, source-status, and distractor-rationale checks. Generic placeholder references were replaced with identifiable sources and dates or explicit access-date qualifications. The distractor explanations were individually rewritten because the prior file contained explanations assigned to the wrong answer choices, unrelated explanations, and several explanations that described the keyed answer rather than the distractor.

This is an AI-assisted evidence audit, not independent clinician review.

## Question-level evidence findings

| ID | Source/currentness and claim result |
|---|---|
| 0601 | **ISTH 2025 focused TTP update:** the update did not change the 2020 acute immune-TTP recommendation. Draw ADAMTS13 before plasma if feasible, but start therapeutic plasma exchange and glucocorticoids immediately when suspicion is high. Platelet transfusion is generally avoided except for life-threatening bleeding or essential procedures. |
| 0602 | **NCI Myeloma PDQ:** serum/urine monoclonal protein evaluation, serum free light chains, and bone-marrow plasma-cell assessment are appropriate diagnostic components; CRAB features alone do not replace confirmation of a plasma-cell neoplasm. The PDQ page did not expose a specific revision date in the retrieved source. |
| 0603 | **NCI AML PDQ and VA 2026 APL pathway:** suspected APL is a medical emergency; begin ATRA before confirmatory PML::RARA results and urgently manage the coagulopathy. |
| 0604 | **KDIGO 2024 lupus nephritis guideline:** substantial proteinuria with dysmorphic RBCs and RBC casts warrants prompt nephrology evaluation and kidney biopsy for histologic classification when feasible. |
| 0605 | **ACR/Vasculitis Foundation 2021 GCA guideline:** visual ischemia is threatened vision; the option and rationale were strengthened to specify immediate IV pulse glucocorticoids, urgent specialist assessment, and biopsy/imaging in parallel rather than waiting for confirmation. |
| 0606 | **ACOG Practice Bulletin 222 / 2025 interim update:** at 34 weeks with severe features, stabilize maternal severe hypertension, administer magnesium sulfate for seizure prophylaxis, then proceed to delivery after stabilization. Protein quantity does not determine severe-feature status. |
| 0607 | **WHO 2025 postpartum-haemorrhage guidance:** IV oxytocin is the recommended first-line uterotonic for treatment; uterine massage is appropriate when atony is identified. Activate the hemorrhage response, resuscitate, and escalate if bleeding persists. |
| 0608 | **University of Missouri pediatric ileocolic-intussusception pathway, last edited August 2026:** in a stable child without peritonitis/free air, coordinate radiology and pediatric surgery and proceed to pneumatic/contrast enema reduction. |
| 0609 | **POSNA SCFE study guide:** stop weight bearing and arrange urgent orthopedic management/fixation; forceful reduction and continued activity are inappropriate. The online study guide did not display a publication date. |
| 0610 | **AAO optic-neuritis resource, published February 2, 2026:** painful eye movement, subacute monocular visual loss, color desaturation, and RAPD support optic neuritis; the fundus may initially appear normal in retrobulbar disease. |
| 0611 | **NINDS ALS clinical resource:** progressive combined upper- and lower-motor-neuron findings with preserved sensation raise concern for ALS; clinical evaluation must assess bulbar/respiratory function and exclude mimics. The page did not expose a publication date. |
| 0612 | **ATS/ERS/JRS/ALAT 2022 IPF guideline update:** a UIP pattern supports IPF only after relevant connective-tissue disease, exposure, medication, and other causes are excluded. |
| 0613 | **CDC/NIOSH 2026 engineered-stone resource:** respirable crystalline silica exposure in countertop fabrication is a recognized cause of silicosis. Upper-lobe nodules and eggshell hilar-node calcification are compatible; the exposure history is central. |
| 0614 | **KDIGO 2025 IgAN/IgAV guideline:** concurrent or near-concurrent hematuria with an upper-respiratory infection and normal complement is a classic IgA-nephropathy pattern. The vignette supports a likely diagnosis; histologic confirmation is by kidney biopsy when indicated. |
| 0615 | **NCBI Bookshelf renal tubular acidosis reference:** hypokalemic non-anion-gap acidosis, inappropriately alkaline urine, and calcium-phosphate stones support distal (type 1) RTA. This is an educational clinical reference, not a new society guideline. |
| 0616 | **AAO 2024 Retinal and Ophthalmic Artery Occlusions Preferred Practice Pattern:** acute symptomatic CRAO requires immediate stroke-center referral and systemic embolic-source evaluation; do not defer to routine outpatient follow-up. |
| 0617 | **AAO 2025 retinal-detachment review:** new flashes, a shower of floaters, and a curtain/shadow require immediate ophthalmic assessment because retinal detachment threatens permanent vision loss. |
| 0618 | **CDC babesiosis clinical overview and 2026 clinical-care page:** hemolytic anemia, thrombocytopenia, fever, intraerythrocytic parasites, and Maltese-cross tetrads support babesiosis; manual smear review is important, with molecular testing when needed. |
| 0619 | **NCBI Bookshelf DRESS reference:** delayed drug eruption with fever, facial edema, eosinophilia, and hepatitis is concerning for DRESS. Stop allopurinol immediately and urgently assess systemic organ involvement; do not rechallenge. The page did not expose a specific publication date. |
| 0620 | **SAMHSA medication-treatment resources:** offer evidence-based medication for OUD, including buprenorphine or methadone, without an abstinence-only prerequisite; offer naloxone and longitudinal support. |

## Corrections made

- **PANCE-0607:** Expanded the answer and rationale to include tranexamic acid and IV fluids as components of the WHO 2025 first-response postpartum hemorrhage bundle, alongside uterine massage and IV oxytocin.
- **PANCE-0614:** Clarified that the clinical pattern favors IgA nephropathy but is not definitive; KDIGO 2025 states diagnosis requires kidney biopsy and advises considering biopsy in adults with possible IgAN and proteinuria ≥0.5 g/day.
- Removed empty distractor-rationale properties for keyed answers from all 20 questions. Each item now contains exactly three distractor mappings, with no keyed-answer entry.

- Rewrote all 60 distractor explanations to match the actual non-keyed options. The prior mapping contained materially mismatched explanations in all 20 questions.
- Updated all 20 reference lists, replacing generic placeholders with named sources, working HTTPS URLs, and publication/currentness metadata where available.
- Strengthened PANCE-0605 to specify IV pulse glucocorticoids for suspected GCA with threatened vision.
- Corrected the malformed age text in PANCE-0620.
- Preserved all 20 question IDs and the A5/B5/C5/D5 answer-key distribution.

## Source-currentness qualifications

- The NCI myeloma and AML PDQ pages, POSNA SCFE guide, NINDS ALS page, and NCBI Bookshelf RTA/DRESS pages did not expose a specific publication/revision date in the reviewed view; access date is recorded rather than an invented publication date.
- The ACR/VF GCA guideline is from 2021; no superseding formal guideline was identified in this pass.
- The ATS/ERS/JRS/ALAT IPF guideline is from 2022 and remains the identified formal guideline for the tested diagnostic principle.
- The CDC babesiosis overview is dated 2024; its clinical-care resource was updated November 12, 2026.
- The WHO postpartum-haemorrhage guidance is 2025 and supersedes reliance on the older ACOG 2017 reference for the first-response uterotonic claim.
- An undated/current online source is not represented as newly published merely because it was accessed on the audit date.

## Validation and limitations

- Exactly 20 questions, IDs PANCE-0601–PANCE-0620, unique and sequential.
- Four answer choices and one valid keyed answer per question.
- Three individualized non-keyed distractor explanations per question; no explanation is assigned to the keyed answer.
- References are present and use HTTPS URLs.
- Structural and targeted evidence checks completed; semantic duplicate adjudication is tracked separately.
- No independent clinician review is claimed.
