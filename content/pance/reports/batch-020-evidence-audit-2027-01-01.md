# Batch 020 evidence and semantic duplicate audit — 2027-01-01

**Branch:** `feat/pance-question-bank`  
**Questions:** PANCE-0401–PANCE-0420  
**Review scope:** all 20 answer keys, rationales, clinical pearls, 60 distractor explanations, references, population/overlay metadata, and comparison against the full 1,200-question inventory.

## Semantic duplicate adjudication

Nine questions repeated a previously tested decision and were replaced while preserving their original IDs and answer-position distribution:

| Question | Repeated decision | Replacement topic |
|---|---|---|
| PANCE-0401 | IV thrombolysis eligibility (PANCE-0365) | Factor Xa inhibitor-associated intracerebral hemorrhage reversal |
| PANCE-0404 | Four foundational HFrEF medication classes (PANCE-0342) | Primary-prevention ICD eligibility |
| PANCE-0408 | Acute cholecystitis inpatient treatment (PANCE-0077) | Same-admission cholecystectomy after mild biliary pancreatitis |
| PANCE-0409 | Warm AIHA DAT confirmation (PANCE-0139) | Acquired hemophilia A diagnostic workup |
| PANCE-0412 | Simple febrile seizure evaluation (PANCE-0030) | Infantile epileptic spasms syndrome |
| PANCE-0414 | Initial RA DMARD treatment (PANCE-0102/0264) | CPP crystal arthritis diagnosis |
| PANCE-0416 | Tension pneumothorax decompression (PANCE-0010) | First-line treatment of anaphylaxis |
| PANCE-0418 | Gestational diabetes screening window (PANCE-0088) | Postpartum glucose testing after GDM |
| PANCE-0420 | AF stroke-prevention anticoagulation (PANCE-0131/0321) | Medication safety in pre-excited AF |

Other high-similarity candidates were manually adjudicated as different clinical decisions: pediatric appendicitis initial imaging versus next-step imaging after a nondiagnostic ultrasound; pyelonephritis clinical recognition versus urine testing/culture; PID empiric-treatment threshold versus outpatient regimen; acute chest syndrome recognition versus management; and retained placenta versus uterine atony.

## Material evidence and currentness findings

- **PANCE-0401 — important US availability correction:** Andexxa ceased US commercial sales on December 22, 2025; the FDA later revoked its biologics license effective December 23, 2025. The replacement item therefore does not list it as an available US reversal agent. For factor Xa inhibitor-associated spontaneous ICH, 4-factor PCC or activated PCC may be considered under the AHA/ASA guideline and local protocol. The 2022 AHA/ASA recommendation is qualified by the subsequent FDA safety and market-status actions.
- **PANCE-0404:** The 2022 AHA/ACC/HFSA heart-failure guideline recommends primary-prevention ICD therapy for eligible patients with LVEF 35% or less, NYHA II–III symptoms on chronic GDMT, and expected meaningful survival beyond one year.
- **PANCE-0408:** The 2024 ACG acute pancreatitis guideline recommends early cholecystectomy, preferably before discharge, for mild acute biliary pancreatitis. Routine ERCP is not appropriate without cholangitis or persistent common-bile-duct obstruction.
- **PANCE-0409:** 2023 ASH laboratory guidance and 2025 Swiss Society of Hematology consensus support direct factor VIII activity and inhibitor testing. An immediate mixing study alone is insufficient to rule out a time-dependent factor VIII inhibitor.
- **PANCE-0412:** The 2022 interdisciplinary infantile-spasm guideline supports prompt hormonal treatment; vigabatrin is particularly favored when spasms are associated with tuberous sclerosis complex.
- **PANCE-0414:** 2023 ACR/EULAR criteria and current professional references support synovial-fluid CPP crystal identification. CPP crystals do not exclude concurrent septic arthritis; Gram stain and culture remain important when infection is suspected.
- **PANCE-0416:** The 2023 AAAAI/ACAAI practice parameter supports prompt intramuscular epinephrine as first-line acute anaphylaxis treatment.
- **PANCE-0418:** ADA Standards of Care 2026 recommend a 75-g OGTT at 4–12 weeks postpartum after GDM, using nonpregnancy criteria. OGTT is preferred over A1c during this interval.
- **PANCE-0420:** The 2023 AF guideline identifies AV-nodal blocking drugs as potentially harmful in pre-excited AF; procainamide or ibutilide may be used in stable patients, with synchronized cardioversion for instability.
- **PANCE-0406:** Replaced the older ACOG reference with WHO's 2025 consolidated PPH guideline and corrected the erroneous empty correct-answer distractor entry. Ongoing hemorrhage with retained placenta requires the PPH first-response bundle and prompt manual removal under appropriate anesthesia; WHO also recommends antibiotic prophylaxis for manual removal.
- **PANCE-0413:** Updated the OA reference to ACR's 2026 guideline update, which retains topical NSAIDs among recommended pharmacologic options when clinically appropriate.

## Structural and metadata validation

- 20 questions; unique sequential IDs.
- Four options and one valid answer key per question.
- 60 nonempty distractor explanations; no correct-answer key appears in the distractor map.
- Answer distribution remains A=5, B=5, C=5, D=5.
- Pediatric overlay: 4; surgical overlay: 6.
- All items have references, rationales, clinical pearls, and evidence-based authoring status.
- Independent clinician review remains outstanding. Older cited guidance (including 2011 AAP febrile seizure guidance, 2018 Tokyo Guidelines, and 2020 AUA urotrauma guidance) is not represented as newly issued guidance; their continuing status should remain part of source-by-source review.
- This is not a claim of full-bank source-currentness verification, runtime integration, CI validation, merge, or deployment.

## References checked

- AHA/ASA 2022 spontaneous ICH guideline: https://www.ahajournals.org/doi/10.1161/STR.0000000000000407
- FDA Andexxa safety communication (December 18, 2025): https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication
- FDA permanent discontinuations: https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/cber-regulated-products-permanent-discontinuations
- AHA/ACC/HFSA 2022 heart failure guideline: https://www.jacc.org/doi/full/10.1016/j.jacc.2021.12.012
- ACG 2024 acute pancreatitis guideline: https://pmc.ncbi.nlm.nih.gov/articles/PMC13221274/
- ASH 2023 acquired hemophilia A laboratory review: https://ashpublications.org/hematology/article-pdf/2023/1/11/2313155/11platton.pdf
- Swiss Society of Hematology 2025 acquired hemophilia consensus: https://www.sgh-ssh.ch/wp-content/uploads/How-to-diagnose-and-treat-acquired-hemophilia_v3.pdf
- Infantile spasm syndrome guideline: https://pmc.ncbi.nlm.nih.gov/articles/PMC9643068/
- 2023 ACR/EULAR CPPD classification criteria: https://acrjournals.onlinelibrary.wiley.com/doi/10.1002/art.42619
- AAAAI/ACAAI 2023 anaphylaxis practice parameter: https://www.aaaai.org/Aaaai/media/Media-Library-PDFs/Allergist-Resources/Statements%20and%20Practice%20Parameters/Anaphylaxis-Practice-Paramaters-2023.pdf
- ADA Standards of Care 2026: https://diabetesjournals.org/care/article-lookup/doi/10.2337/dc26-S015
- AHA/ACC/ACCP/HRS 2023 AF guideline: https://www.ahajournals.org/doi/10.1161/CIR.0000000000001193
- WHO 2025 consolidated PPH guideline: https://www.ncbi.nlm.nih.gov/books/NBK619233/
- ACR 2026 OA guideline update: https://rheumatology.org/press-releases/american-college-of-rheumatology-updates-osteoarthritis-guidance-reinforcing-personalized-comprehensive-care
