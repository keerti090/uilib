---
description: Implement a Figma design with uilib components and the exact Figma token names
argument-hint: <figma-url> [extra instructions]
---

Implement this design with the uilib design system: $ARGUMENTS

Use the `uilib-design` skill and follow it strictly.

1. **Get the design.** Use the Figma MCP tools available in this session to fetch the frame's structure, a screenshot, and the variables bound to each element. If no Figma tool is available or the link cannot be read, stop and say so; do not guess the design.
2. **Read the docs.** `ai/design.md`, `ai/design-foundations.md` (section 1.8), then only the component docs you need, and `ai/api.json` for selectors and inputs.
3. **Map before you write.** List each Figma element → uilib component, and each Figma variable → SCSS token from section 1.8, using the exact SCSS name for the Figma variable. Alias only where Figma gave no variable. Flag every element with no matching component and every variable with no SCSS token as a gap.
4. **Implement** as a standalone Angular component (template, scss, ts) that imports every uilib component it uses. All states from the design plus loading, empty, error and disabled where relevant; focus ring on custom focusable elements; responsive at 360, 768, 1280 and 1600px.
5. **Verify.** Run the project build (`npx ng build uilib` or the relevant check) and fix errors. Check against the screenshot.
6. **Finish** with the component manifest and a short list of gaps and assumptions.
