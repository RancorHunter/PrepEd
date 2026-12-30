# PANCE mock-exam validation

## Engine-level validation

The automated test suite builds a synthetic 510-item fixture bank with all required subject/task cells and controlled pediatric/surgical tags. The test verifies that the sampler can:

- Select exactly 300 unique items.
- Allocate five blocks of 60 items.
- Match every medical-content quota exactly.
- Match every clinical-task quota exactly.
- Keep pediatric coverage within 12–15%.
- Keep general-surgery coverage within 8–10%.
- Fail closed when fewer than 300 eligible items are available.

This synthetic fixture validates allocation logic only. It is not learner content and is not evidence that the current bank can support an examination.

## Current real-bank status

- Current PANCE records: 18
- Eligible for standard mock exams: 0
- Project bank target: 1,200 unique questions (four non-overlapping full-length forms)\n- Required eligible records for a single full mock: 300
- Actual full mock generated from PANCE learner content: no
- Actual 5-block/timer acceptance test against a full PANCE bank: pending

The 15-minute tutorial, five 60-minute blocks, shared 45-minute break timer, within-block navigation, block locking, answer persistence, and end-of-exam review are implemented in the learner UI. End-to-end browser acceptance remains pending CI and a full approved question bank.
