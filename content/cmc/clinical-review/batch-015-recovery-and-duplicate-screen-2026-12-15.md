# CMC Batch 15 recovery and reconstruction report — 2026-12-15

## Recovery result

The original attempted 59-question Batch 15 draft was not found in the searched prior conversation/file history, uploaded Library files, or the current repository branch. The repository had no `content/cmc/batches/batch-015.json`; the intended CMC-0701–CMC-0750 range was absent.

The original draft therefore could not be recovered. A replacement Batch 15 was reconstructed and committed. It is explicitly identified as reconstructed, not as the recovered original.

## Batch 15 GitHub verification

- Path: `content/cmc/batches/batch-015.json`
- Range: CMC-0701–CMC-0750
- Count: 50
- IDs: 50 unique, contiguous, exact requested range
- Blueprint allocation: 11 cardiovascular / 11 non-cardiovascular / 22 therapeutic interventions / 6 monitoring and diagnostics
- Each question has four answer options, one keyed answer, three option-specific distractor explanations, rationale, clinical pearl, references, and draft review status.
- All 50 remain `draft_needs_independent_clinical_review`; this is not a clinical approval or release decision.

## Batch 16 preservation

Batch 16 was fetched before and after the Batch 15 creation. It remains CMC-0751–CMC-0800, 50 questions. The nine surplus seed questions CMC-0751–CMC-0759 remain present in Batch 16. No Batch 16 file was edited by this recovery operation.

Verified seed IDs: CMC-0751, CMC-0752, CMC-0753, CMC-0754, CMC-0755, CMC-0756, CMC-0757, CMC-0758, CMC-0759.

## Duplicate-objective screening

The 950 questions in the other present batches (1–14 and 16–20, including array-rooted Batch 4 and Batch 5 files) were screened against the reconstructed Batch 15 by topic label and exact/near topic-name matching. This is a screening pass, not a full semantic adjudication of every stem and answer decision.

### High-confidence same-topic / repeat candidates requiring rewrite or explicit distinct-objective justification

| Batch 15 ID | Reconstructed topic | Existing question(s) |
|---|---|---|
| CMC-0701 | Coronary artery fistula | CMC-0452 |
| CMC-0703 | Ebstein anomaly / accessory pathways | CMC-0409 |
| CMC-0704 | LV hypertrabeculation | CMC-0769, CMC-0873 |
| CMC-0705 | Chagas cardiomyopathy | CMC-0766 |
| CMC-0707 | Spontaneous coronary artery dissection | CMC-0401, CMC-0761, CMC-0869 |
| CMC-0709 | Atrial myxoma | CMC-0408, CMC-0770, CMC-0909 |
| CMC-0710 | Pulmonary valve stenosis | CMC-0556 |
| CMC-0713 | Pheochromocytoma crisis | CMC-0544, CMC-0773 |
| CMC-0714 | Acute chest syndrome | CMC-0270, CMC-0467, CMC-0519 |
| CMC-0716 | Acute hepatic porphyria | CMC-0368, CMC-0389, CMC-0568, CMC-0617, CMC-0672, CMC-0913 |
| CMC-0718 | Acute liver failure definition | CMC-0165, CMC-0263, CMC-0414, CMC-0813 |
| CMC-0719 | Acute eosinophilic pneumonia | CMC-0466, CMC-0916 |
| CMC-0720 | Tumor lysis syndrome | CMC-0219, CMC-0317, CMC-0517, CMC-0884 |
| CMC-0721 | Thyroid storm | CMC-0166, CMC-0313 |
| CMC-0722 | Ethylene glycol poisoning | CMC-0482, CMC-0532 |
| CMC-0724 | IABP timing | CMC-0022, CMC-0023, CMC-0427 |
| CMC-0726 | VA-ECMO differential hypoxemia | CMC-0279 |
| CMC-0727 | Post-cardiotomy low-output syndrome | CMC-0634 |
| CMC-0728 | Acute aortic syndrome anti-impulse therapy | CMC-0137, CMC-0303, CMC-0473, CMC-0543, CMC-0787 |
| CMC-0729 | High-risk PE reperfusion | CMC-0310 |
| CMC-0731 | Electrical storm sedation/sympathetic suppression | CMC-0327, CMC-0374, CMC-0923 |
| CMC-0735 | Uncontrolled infective endocarditis | CMC-0055, CMC-0108, CMC-0934 |
| CMC-0742 | Refractory post-bypass vasoplegia | CMC-0535, CMC-0753 |
| CMC-0743 | Hypertriglyceridemic pancreatitis with DKA | CMC-0817 |

### Potentially adjacent, not automatically duplicates

- CMC-0740 giant-cell myocarditis treatment versus broader myocarditis questions: potentially distinct if the tested decision is biopsy-defined immunosuppression.
- CMC-0746 FDG-PET preparation for cardiac sarcoidosis versus cardiac sarcoidosis diagnosis questions: potentially distinct if focused on preparation and suppression quality.
- CMC-0747 RV-pulmonary artery coupling versus pulmonary artery pulsatility index: related hemodynamic measures but not necessarily the same decision.
- CMC-0734 transcatheter tricuspid intervention versus CMC-0673 transcatheter tricuspid repair: likely overlap and should be compared at stem/decision level.

**Important disposition:** Batch 15 has been committed as a structurally complete draft, but this objective screen identified substantial overlap candidates. The flagged questions must be rewritten to distinct learning objectives or documented as genuinely different decision tasks before the batch is considered duplication-cleared or release-ready. The first 500 existing questions were not changed.
