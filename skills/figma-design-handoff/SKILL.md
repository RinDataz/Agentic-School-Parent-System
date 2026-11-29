---
name: figma-design-handoff
description: Produce Figma user flows and screens from use cases through the Figma MCP connector, using the design system, and write a frame-to-use-case design spec for developer handoff.
---
# Figma design and handoff

1. **Flow first.** Use `generate_diagram` (FigJam) to make one flow per use case, with the extension branches shown.
2. **Reuse the system.** Call `search_design_system` for buttons, inputs, steppers, tables and status badges. Use variables for color, spacing and type. Don't hard-code hex values.
3. **Frames.** Name them `FR-## <Screen> · UC-##`. Draw a state for each extension: empty, error, loading, success.
4. **Accessibility.** Text contrast of 4.5:1 or more, a visible focus ring, a label on every input, and errors that don't rely on color alone.
5. **Spec.** Write `design-spec.md` with this table:

| Frame | Screen | UC step | Components | States |
|---|---|---|---|---|

6. **Review pack.** Use `get_screenshot` on every frame and link the images in the gate summary.
