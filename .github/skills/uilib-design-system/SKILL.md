---
name: uilib-design-system
description: Rules, tokens and component reference for the uilib Angular design system (appcore-* components, SCSS tokens, Figma variables). Use whenever you build or change UI that should use uilib, such as implementing a Figma design, prototyping, writing component markup or styles, or choosing tokens.
user-invocable: false
---

# uilib design system

All rules live in the `ai/` folder next to this file. Read them from disk; never answer from memory. If `ai/` is missing, stop and say so.

## Read in this order

1. [design.md](./ai/design.md): non-negotiable rules, anti-patterns, component inventory, manifest format, definition of done. Always.
2. [design-foundations.md](./ai/design-foundations.md): tokens. Section 1.8 maps every Figma variable to its SCSS token.
3. Only the component doc you need:
   - [inputs](./ai/design-components-inputs.md): button, input, combobox, date pickers, checkbox, radio, toggle, stepper
   - [display](./ai/design-components-display.md): header, badge, avatar, banner, alert, table, tree
   - [navigation and overlays](./ai/design-components-navigation-overlays.md): nav bars, modal, dialog, tabs
4. [design-patterns.md](./ai/design-patterns.md) for page shells, cards, forms and states. [design-prototyping.md](./ai/design-prototyping.md) for the workflow and checklist. [design-accessibility-content.md](./ai/design-accessibility-content.md) for accessibility and copy.
5. [api.json](./ai/api.json) for exact selectors, inputs and outputs. Never guess a prop name.

## Rules that are missed most

- **Figma token names win.** If Figma gives a variable (`--Surface-Primary-Default`, `--Spacing-5`), write the matching SCSS variable from section 1.8 of `design-foundations.md` exactly (`$color-tokens-surface-primary-default`, `$number-tokens-spacing-5`). Use an alias (`$primary-main`, `$sp-16`) only when Figma gave no variable. Never a hex, `rgb()` or off-scale px.
- Library components only (`appcore-*`). If nothing fits, name it as a gap; do not invent a component.
- One primary action per region. Status is never colour alone.
- If a Figma variable has no SCSS token, or a value disagrees, report it; do not paper over it.
- End every prototype with the component manifest described in `design.md`.

In an app, tokens come from the `uilib/styles` package path (`@use 'prototype-tokens' as *;`); see the top of `design-foundations.md`.
