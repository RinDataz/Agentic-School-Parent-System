---
name: use-case-writing
description: Write fully-dressed (Cockburn-style) use cases and Gherkin acceptance criteria from requirements. Use in the use-case stage.
---
# Use case writing

Template for each use case:
```
## UC-01 <Verb + goal>
Primary actor · Stakeholders & interests · Preconditions · Trigger
Main success scenario (numbered steps: actor does / system responds)
Extensions (2a, 3a …: alternate and exception flows)
Postconditions (success guarantee)
Covers: REQ-001, REQ-002
```

Gherkin (`features/UC-01.feature`):
- One `Feature` per use case, tagged `@UC-01`.
- One `Scenario` for the main flow, plus one per important extension.
- Tag each scenario with the requirements it proves: `@REQ-003`.
- Use concrete example data, all of it fictional.

Done when `node scripts/trace.mjs --stage use-cases` reports no uncovered Must requirements.
