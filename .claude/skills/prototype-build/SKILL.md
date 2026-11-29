---
name: prototype-build
description: Build a small, faithful, testable web prototype from Figma frames, with design tokens as CSS variables and requirement IDs in the markup.
---
# Prototype build

- **Tokens.** `get_variable_defs` gives you the variables. Copy them into `:root { --color-primary: … }`.
- **Structure.** One `<section data-frame="FR-##">` per frame. Show and hide sections to move between steps.
- **Traceability.** Add `data-req="REQ-###"` to the element that fulfils each requirement, such as a field, a validation message or a button.
- **Testability.** Every input has a `<label>`. Buttons have accessible names. Error messages sit in `role="alert"`.
- **Mock data only.** Use a small in-memory store, plus `localStorage` for persistence, wrapped in try/catch.
- **Run it.** `npm start` serves it on `http://localhost:4173`.
- **PR.** Open it with a table mapping each frame to its file and selector.
