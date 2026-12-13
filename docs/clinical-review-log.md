# FNP Clinical Content Review Log

## Review pass: Gastrointestinal and hepatobiliary questions 1–48

- Branch: `feat/fnp-question-bank-foundation`
- Review date: 2026-12-13
- Scope: item-level review of stems, keyed answers, all answer options, correct-answer rationale, distractor explanations, clinical pearls, references, and obvious objective overlap.
- Outcome: 48 items reviewed in this pass; 4 items corrected.
- This is an editorial clinical-content review, not independent sign-off by a licensed clinician.

### Corrections made

| Question | Finding | Action |
|---|---|---|
| FNP-GI-0001 | The stem placed the patient exactly 10 years after a normal colonoscopy, but the keyed answer said to repeat in another 10 years. | Changed the correct option to state that screening is due now; clarified rationale and pearl. |
| FNP-GI-0014 | The relative's diagnosis at age 48 means the 10-years-earlier start threshold is age 38; the 43-year-old patient is already overdue. | Clarified that colonoscopy should begin now, not merely at a future age threshold. |
| FNP-GI-0021 | Repeated the alarm-feature/dysphagia-to-endoscopy objective already tested by FNP-GI-0007. | Replaced with a distinct objective on optimizing correctly timed PPI therapy for persistent typical GERD without alarm features. |
| FNP-GI-0045 | The acute liver failure stem did not explicitly state the acute time course or absence of preexisting chronic liver disease. | Specified a 3-week acute illness and no preexisting chronic liver disease; clarified diagnostic criteria and urgent referral. |

### Items reviewed without a content change in this pass

FNP-GI-0002 through FNP-GI-0013 (excluding no omissions); FNP-GI-0015 through FNP-GI-0020; FNP-GI-0022 through FNP-GI-0044; and FNP-GI-0046 through FNP-GI-0048.

### Follow-up source-currency checks

- FNP-GI-0044 cites the 2015 ACG colon-ischemia guideline. Its recommendation supports contrast-enhanced CT as initial imaging; retain a source-currency check for future guideline updates and ensure CTA is not delayed when acute mesenteric ischemia or right-sided/pancolonic ischemia is suspected.
- FNP-GI-0042 cites the 2020 ACG chronic-pancreatitis guideline. Recheck for newer society guidance before release.
- Older references elsewhere in this category were retained where the recommendation remains current; age alone was not treated as proof that a reference is invalid.

## Review-state integrity

The question-bank files currently label all 1,020 items `clinically_reviewed`, but the question objects do not carry per-item reviewer/date/findings evidence. This log records only the 48 items independently rechecked in this pass. The inherited status labels should not be treated as independent clinician approval or as proof of an auditable review trail for items not listed in a review log.

## Review pass: Gastrointestinal and hepatobiliary questions 49–59 and 61–63

- Branch: `feat/fnp-question-bank-foundation`
- Review date: 2026-12-13
- Scope: item-level review of stems, keyed answers, all options, rationale, distractor explanations, clinical pearls, references, taxonomy, and objective overlap against the previously reviewed GI items where relevant.
- Outcome: 14 additional question objects reviewed; 2 metadata/content refinements committed.
- This is an editorial clinical-content review, not independent sign-off by a licensed clinician.

### Corrections and refinements

| Question | Finding | Action |
|---|---|---|
| FNP-GI-0052 | The 2026 ASCRS guideline says antibiotics should be used for diverticular abscesses and image-guided drainage should typically be considered for abscesses >4 cm or clinical deterioration. The previous rationale's wording that a 5.5-cm abscess categorically "requires" hospital-level care was more absolute than the cited recommendation. | Retained the keyed management choice but clarified that hospital-level assessment is generally warranted, drainage should typically be considered when feasible, and care setting/surgery should be individualized. Updated the clinical pearl. |
| FNP-GI-0061 | Taxonomy subtopic described test-of-cure timing and medication washout, but the item tests salvage therapy after optimized bismuth quadruple therapy failure. | Corrected the subtopic to rifabutin-based salvage therapy after optimized bismuth quadruple therapy failure. |

### Items reviewed without a clinical content change in this pass

FNP-GI-0049 through FNP-GI-0051; FNP-GI-0053 through FNP-GI-0060 were not all present—the actual file contains FNP-GI-0059 followed by FNP-GI-0061. Also reviewed FNP-GI-0062 and FNP-GI-0063. In total, the 14 present objects reviewed were FNP-GI-0049 through FNP-GI-0059 and FNP-GI-0061 through FNP-GI-0063, excluding the absent identifier FNP-GI-0060.

### Reference and currency notes

- FNP-GI-0052 now cites the 2026 ASCRS guideline, which explicitly uses a >4-cm threshold for typically considering image-guided drainage. The 2026 ACG diverticulitis guideline is also available and should be incorporated in a future source cross-check if the item is expanded beyond the surgical-management focus.
- FNP-GI-0050's Baveno VIII 2026 reference supports prompt vasoactive therapy, preventive antibiotics at presentation, and endoscopy within 12 hours after hemodynamic resuscitation. Antibiotic duration/necessity may be individualized in selected lower-risk Child-Pugh A patients; the stem does not specify that subgroup.
- FNP-GI-0053's 2026 AGA/AASLD PBC guideline supports UDCA 13–15 mg/kg/day as first-line therapy.
- FNP-GI-0056's 2025 AASLD/IDSA HBV guidance supports shared decision-making for HBeAg-negative indeterminate-phase disease; for women, ALT ULN is 25 U/L, making the stated ALT of 30 U/L above ULN but below 2× ULN. Treatment consideration and close monitoring if deferred are appropriate.
- FNP-GI-0051 cites the 2020 WSES appendicitis guideline. The MRI-after-nondiagnostic-ultrasound principle remains clinically accepted, but the source should be checked against current imaging guidance before release.
- FNP-GI-0054 and FNP-GI-0055 rely on 2022 society guidance; verify for newer updates during final reference-currency review.
- FNP-GI-0057 through FNP-GI-0059 cite the 2025 ACG EoE guideline. FNP-GI-0061 and FNP-GI-0062 cite the 2024 ACG H. pylori guideline.

### Identifier integrity note

The gastrointestinal-hepatobiliary question file contains 103 question objects, but the identifier sequence jumps from FNP-GI-0059 to FNP-GI-0061; no object with ID FNP-GI-0060 was present in the file at review time. This is recorded as an identifier gap, not assumed to be a missing question. Reconcile against the source archive/history before any renumbering or release.

