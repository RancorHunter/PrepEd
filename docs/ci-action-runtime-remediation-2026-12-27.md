# GitHub Actions runtime and dependency-warning remediation — 2026-12-27

## Scope

This record covers the independent CI workflow updates on:

- `feat/aacn-ccrn-adult-foundation`
- `audit/barkley-subject-classification`

No question-bank data, clinical references, application runtime, package manifests, or lockfiles were changed as part of this remediation. No workflow_dispatch deployment was run. No pull request was merged.

## Warning source investigation

The pre-remediation Barkley run [52096449161](https://github.com/RancorHunter/PrepEd/actions/runs/52096449161) was inspected at job-log level.

- GitHub explicitly reported the Node.js 20 deprecation for `actions/checkout@v4`, `actions/setup-node@v4`, and `actions/upload-artifact@v4`.
- `DEP0040` (`punycode`) and `DEP0169` (`url.parse()`) appeared during the Node-based setup-node cache initialization and repeatedly during upload-artifact execution.
- The warnings did not appear in the `npm ci` dependency-install step. The committed package lock contains Playwright 1.66.0, Playwright Core 1.66.0, and optional fsevents; no direct `punycode` dependency was present.
- This evidence attributed the observed warnings to the old GitHub Actions runtime/dependency paths, not to the PrepEd application source. No warning suppression or unrelated dependency churn was introduced.

## Workflow changes

Both authorized branches now use:

| Action | Previous | Updated |
|---|---:|---:|
| `actions/checkout` | v4 | v7 |
| `actions/setup-node` | v4 | v7 |
| `actions/upload-artifact` | v4 | v7 |
| `actions/configure-pages` | v5 | v6 |
| `actions/upload-pages-artifact` | v3 | v5 |
| `actions/deploy-pages` | v4 | v5 |

The Pages action changes update workflow definitions only. The Pages deployment workflow was not manually dispatched and no deployment was performed.

### CCRN branch commits

- `b3960db1e1fce2b101a47b870fb979f825b61a3c` — validation workflow actions.
- `92f60057a51d5fd214153bb912bf42da6c6d1f99` — preview workflow actions.
- `49e59cbc38773b44d153edd03b9721d0b378e831` — Pages action versions.
- `95ee3cf99b93baa095160de4b9f8ea5a3e32fd27` — final Pages setup-node v7 correction.

### Barkley branch commits

- `7bf004826ad510dc4860503b63321ebbe2ba5658` — validation workflow actions.
- `ab832bc8d3bb8500aa8876daad5c8f89f3841980` — preview workflow actions.
- `939d3860720dac45bdd3f459ccf5c4c24ad2ed50` — Pages action versions.

## Verification on exact workflow-configuration heads

### CCRN Adult

- Push run [52100890670](https://github.com/RancorHunter/PrepEd/actions/runs/52100890670), exact head `95ee3cf99b93baa095160de4b9f8ea5a3e32fd27`: success; 24/24 workflow steps succeeded; 205 tests passed, 0 failed; no skipped steps.
- Pull-request run [52100895824](https://github.com/RancorHunter/PrepEd/actions/runs/52100895824), same exact head: success; 22 steps succeeded, 2 event-gated production wait/browser steps skipped; 205 tests passed, 0 failed. The separate production-hosted acceptance smoke passed.
- Both completed logs contain no `punycode`, `url.parse()`, or Node.js 20 deprecation warnings.
- Accessibility: 10 local and 10 production-targeted views; zero WCAG 2.1 AA axe violations.

### Barkley Prep

- Pull-request run [52100891463](https://github.com/RancorHunter/PrepEd/actions/runs/52100891463), exact head `939d3860720dac45bdd3f459ccf5c4c24ad2ed50`: success; 22 steps succeeded, 2 event-gated production wait/browser steps skipped; 226 tests passed, 0 failed. The separate production-hosted acceptance smoke passed.
- The completed log contains no `punycode`, `url.parse()`, or Node.js 20 deprecation warnings.
- Accessibility: 10 local and 10 production-targeted views; zero WCAG 2.1 AA axe violations.

## Disposition

The identified Node.js 20 action warning and the observed `punycode` / `url.parse()` deprecation warnings are resolved in the validated workflow runs. No application dependency upgrade was warranted by the evidence. The two skipped steps in pull-request events are explicitly event-gated; their separate production-hosted acceptance smoke passed, and the CCRN push run also completed the live-production wait and browser smoke successfully.

This remediation does not clear either certification's independent release gate. CCRN remains on HOLD for AACN exam-administration status and attributable independent clinical/product-owner authorization. Barkley remains on HOLD for attributable independent product-owner/release authorization.
