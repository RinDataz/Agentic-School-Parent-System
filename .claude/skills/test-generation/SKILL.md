---
name: test-generation
description: Convert Gherkin scenarios into Playwright end-to-end tests (node:test runner), using accessible selectors and requirement tags, then run them.
---
# Test generation

- One test per Gherkin scenario. Name it `T-### [@UC-## @REQ-###] <scenario title>`. The trace script reads those tags.
- **Selectors, in order of preference:** `getByRole`, then `getByLabel`, then `[data-req=…]`. Never use CSS classes.
- Given steps go to setup, When steps to actions, Then steps to `assert`.
- Each test starts fresh, with `localStorage` cleared.
- Run `npm test`. The results are written to `06-testing/results.json`.
- When a test fails, **re-check the scenario before you change the test**. If the prototype is wrong, log a defect and leave the test red.
