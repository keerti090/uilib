---
description: Build a quick clickable prototype from a prompt using uilib
argument-hint: <what to prototype> [figma-url]
---

Build a proof of concept for: $ARGUMENTS

Use the `uilib-design` skill and `ai/design-prototyping.md`.

- Favour speed and clarity: uilib `appcore-*` components and tokens only, realistic sample data, the states a reviewer would ask about (loading, empty, error).
- If a Figma link is included and a Figma tool is available, take structure and variables from it and use the exact SCSS names from section 1.8 of `ai/design-foundations.md`. Otherwise use the aliases in `design-foundations.md`.
- Never a raw hex or off-scale px. If the library has no component for something, say so instead of inventing one.
- Finish with the component manifest and a short list of assumptions and gaps.
