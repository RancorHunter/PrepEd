# CMC Batch 7 Authoring QA — CMC-0301–0350

Branch: `feat/cmc-certification-foundation`. Draft only; not independent clinical approval.

## Structural checks
- 50 sequential questions: CMC-0301 through CMC-0350.
- Four answer choices (A–D) and one keyed answer per question.
- Rationale, distractor rationales, clinical pearl, and at least one reference present for every item.
- `distractorRationales` normalized to the repository schema's required string field; each incorrect option is identified separately.
- All 50 remain `draft_needs_independent_clinical_review`.
- Blueprint allocation: 11 cardiovascular; 11 non-cardiovascular; 22 therapeutic interventions; 6 monitoring/diagnostics.
- Correct-answer distribution: A 13; B 12; C 13; D 12.

## Coverage
CV (11): ACS antiplatelet; pre-excited AF; acute aortic syndrome; acute limb ischemia; severe AS; hypertensive pulmonary edema; tamponade; high-risk myocarditis; hypertensive emergency; high-risk PE; endocarditis-associated stroke.
Non-CV (11): adrenal crisis; thyroid storm; severe hypothermia; pancreatitis; variceal hemorrhage; tumor lysis; hemolytic transfusion reaction; heat stroke; compartment syndrome; acute tubular injury; DIC.
Interventions (22): temporary pacing failure to capture/undersensing; unstable tachycardia cardioversion; pulseless torsades; electrical storm; pre/post-thrombolysis BP; massive transfusion calcium; severe hypercalcemia; CRRT citrate; ECMO bleeding; COPD NIV; VAP prevention; VV-ECMO lung rest; severe asthma magnesium; PLR fluid responsiveness; septic source control; severe hyponatremia; restrictive RBC transfusion; DKA potassium/bicarbonate; post-arrest temperature control.
Monitoring (6): PA wedge validation; RV strain on echo; ABG interpretation; pulse-oximetry limitations; post-arrest oxygen target; CVP limitations.

## Clinical-review flags — must be resolved before release
- Verify exact AACN 2026 test-plan taxonomy and domain weights.
- CMC-0310's 2026 PE reference is a generic journal landing page; replace with the exact final guideline citation and independently verify the clinical recommendation.
- Verify current ACS P2Y12 selection and patient-specific exceptions.
- Recheck post-arrest oxygenation/temperature guidance and severe hyponatremia correction protocols.
- Confirm restrictive transfusion thresholds in special populations and device-specific pacing/ECMO protocols.
- Review every reference for question-level relevance and currency; older or broad references are not sufficient evidence by themselves.
- Perform objective-level duplicate audit against prior batches once their complete source JSON is available.

## Release gate
This is authoring/structural QA only. No item is clinically reviewed or release-approved. Qualified independent clinician review remains mandatory.


**Overlap-audit follow-up (2026-12-23):** CMC-0325 was revised to assess the post-defibrillation CPR cycle and no longer duplicates the initial-shock objective in CMC-0089.
