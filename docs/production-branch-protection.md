# Production branch protection

Target branch: `Unified-PrepEd-release`

Recommended GitHub repository ruleset:
- Enforcement: active
- Target: branch
- Include: `refs/heads/Unified-PrepEd-release`
- Require pull requests before merging (0 approvals, because this repository is maintained by a single authorized maintainer; enable 1 approval when a second reviewer is available).
- Require the production CI status checks listed in the ruleset export.
- Require branches to be up to date before merging.
- Require all review conversations to be resolved.
- Block force pushes and branch deletion.
- Do not change the repository default branch: keep `main`.

The GitHub connection available to this task can read rulesets and branch protection but does not expose the mutation endpoint. This file is the prepared configuration; it is not an applied GitHub ruleset. Apply it through GitHub Settings → Rules → Rulesets when an administrative write-capable connection is available.

Do not protect `main`, `feat/fnp-question-bank-foundation`, or any branch in the separate `xtool` repository as part of this configuration.
