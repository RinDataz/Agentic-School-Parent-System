---
name: requirements-extraction
description: Derive atomic, testable functional and non-functional requirements from discovery findings, with MoSCoW priority and source traceability. Outputs requirements.json.
---
# Requirements extraction

For each finding, ask: *what must the system do, or be, so that this pain goes away?*

Each requirement:
```json
{ "id": "REQ-001", "type": "functional|non-functional", "capability": "Registration",
  "statement": "The system shall ...", "priority": "Must|Should|Could|Won't",
  "source": ["F-01"], "acceptance": "Measurable condition" }
```

Checks before you finish:
- **Atomic**: one "shall" per requirement. Split on "and".
- **Testable**: someone could write a pass/fail test for it.
- **Traced**: `source` is never empty.
- **Unambiguous**: no "fast", "easy" or "user-friendly" without a number.
- **Consistent**: no two requirements conflict. List suspected conflicts as `Q-##`.
- About 60% of the scope or less is Must. If more, flag it at the gate.
