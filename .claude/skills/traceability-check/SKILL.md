---
name: traceability-check
description: Build and verify the end-to-end traceability matrix from finding to requirement, use case, Figma frame, code and test. Fails the gate on any uncovered Must requirement.
---
# Traceability check

Run `node scripts/trace.mjs [--stage use-cases|testing]`.

It reads:
- `02-requirements/requirements.json`
- `Covers:` lines in `03-use-cases/use-cases.md`
- `data-req` attributes in `05-prototype/`
- test titles and `results.json` in `06-testing/`

It writes `06-testing/traceability.md`, with one row per requirement:

| REQ | Priority | Findings | Use cases | In code | Tests | Status |

It exits non-zero if a **Must** requirement has no use case (at the use-case stage) or no passing test (at the testing stage). Paste the summary line into the gate summary.
