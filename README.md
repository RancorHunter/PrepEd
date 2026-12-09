# PrepEd

PrepEd is a nursing exam-preparation app prototype. The existing `index.html` interface is preserved.

## FNP bank foundation
- Current authoring milestone: 245/1,000 questions (24.5%); all authored items remain `draft` pending clinical review.
- Latest automated validation: question-bank structure accepted and 11 tests passed. This verifies software/data integrity, not clinical accuracy or release readiness.
- Shared original-question architecture with independent AANPCB FNP-C and ANCC FNP-BC mappings.
- Versioned JSON Schema, certification-specific blueprints, 13 planned subject files, review workflow, modular engines, and validation.
- Target: 1,000 questions. The category counts are PrepEd planning targets, not official board exam weights.
- ANCC's current outline effective October 30, 2026 is Assessment 26, Diagnosis 25, Planning 29, Implementation 50, Evaluation 20.

See [question-bank architecture](docs/question-bank-architecture.md). The legacy interface is not yet connected to the new modules. No item is considered clinically reviewed merely because it passes automated checks.
