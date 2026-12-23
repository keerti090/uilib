---
name: create-poc
description: Build a quick clickable prototype or proof of concept from a prompt using uilib components and tokens. Use when asked to prototype, mock up or build a proof of concept of a screen or flow with uilib.
argument-hint: <what to prototype> [figma-url]
---

# Create a proof of concept with uilib

Input: whatever the user typed after `/create-poc`.

Follow the [uilib-design-system](../uilib-design-system/SKILL.md) skill and [design-prototyping.md](../uilib-design-system/ai/design-prototyping.md). Rules are in [design.md](../uilib-design-system/ai/design.md); tokens in [design-foundations.md](../uilib-design-system/ai/design-foundations.md).

- Favour speed and clarity: uilib `appcore-*` components and tokens only, realistic sample data, and the states a reviewer would ask about (loading, empty, error). Look up selectors and inputs in [api.json](../uilib-design-system/ai/api.json); never guess a prop.
- If a Figma link is included and a Figma tool is available, take structure and variables from it and use the exact SCSS names from section 1.8 of `design-foundations.md`. Otherwise use the aliases in that file.
- Never a raw hex or an off-scale px. If the library has no component for something, say so instead of inventing one.
- Finish with the component manifest and a short list of assumptions and gaps.
