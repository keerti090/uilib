---
name: implement-design
description: Implement a Figma design (or a written UI brief) as an Angular component using uilib components and the exact Figma token names. Use when asked to implement, build or code a design, Figma frame or link with uilib.
argument-hint: <figma-url or description> [extra instructions]
---

# Implement a design with uilib

Input: whatever the user typed after `/implement-design` (a Figma link, a description, or both).

Follow the [uilib-design-system](../uilib-design-system/SKILL.md) skill strictly. Its docs are in [../uilib-design-system/ai/](../uilib-design-system/ai/design.md).

1. **Get the design.** If there is a Figma link, use the Figma MCP tools available in this session to fetch the frame structure, a screenshot and the variables bound to each element. If no Figma tool is available or the link cannot be read, stop and say so; do not guess the design. For a written brief, restate it as a list of regions and elements first.
2. **Read the docs.** [design.md](../uilib-design-system/ai/design.md), [design-foundations.md](../uilib-design-system/ai/design-foundations.md) (section 1.8), only the component docs you need, and [api.json](../uilib-design-system/ai/api.json) for selectors and inputs.
3. **Map before you write.** List each Figma element → uilib component, and each Figma variable → SCSS token from section 1.8, using the exact SCSS name for the Figma variable. Aliases only where Figma gave no variable. Flag every element with no matching component and every variable with no SCSS token as a gap.
4. **Implement** a standalone Angular component (ts, html, scss) that imports every uilib component it uses. Cover the states in the design plus loading, empty, error and disabled where relevant; a focus ring on custom focusable elements; responsive at 360, 768, 1280 and 1600px.
5. **Verify.** Build or compile what you can and fix errors; compare with the screenshot.
6. **Finish** with the component manifest and a short list of gaps and assumptions.
