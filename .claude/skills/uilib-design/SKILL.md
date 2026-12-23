---
name: uilib-design
description: Build screens, prototypes and proofs of concept with the uilib Angular design system (appcore-* components, SCSS tokens, Figma variables). Use whenever the task is to implement a Figma design, prototype a UI, or write markup or styles that should use uilib components and tokens.
---

# uilib design system

The rules live in the `ai/` docs of this repo. Read them from disk; do not work from memory.

## Read in this order

1. `ai/design.md`: the non-negotiable rules, anti-patterns, component inventory, definition of done. Always.
2. `ai/design-foundations.md`: tokens. Section 1.8 maps every Figma variable to its SCSS token.
3. Only the component doc you need:
   - `ai/design-components-inputs.md` (button, input, combobox, date pickers, checkbox, radio, toggle, stepper)
   - `ai/design-components-display.md` (header, badge, avatar, banner, alert, table, tree)
   - `ai/design-components-navigation-overlays.md` (nav bars, modal, dialog, tabs)
4. `ai/design-patterns.md` for page shells, cards, forms, states. `ai/design-prototyping.md` for the workflow and checklist. `ai/design-accessibility-content.md` for a11y and copy.
5. `ai/api.json` for exact selectors, inputs and outputs. Never guess a prop name.

## Rules that are missed most

- **Figma token names win.** If Figma gives a variable (`--Surface-Primary-Default`, `--Spacing-5`), write the matching SCSS variable from section 1.8 of `design-foundations.md` exactly (`$color-tokens-surface-primary-default`, `$number-tokens-spacing-5`). Use an alias (`$primary-main`, `$sp-16`) only when there is no Figma variable. Never a hex, rgb() or off-scale px.
- Library components only (`appcore-*`). If nothing fits, name it as a gap; do not invent a component.
- One primary action per region. Status is never colour alone.
- If a Figma variable has no SCSS token, or a value disagrees, report it; do not paper over it.
- End every prototype with a component manifest (see `ai/design.md`).

Token source files: `projects/uilib/src/styles/` (`_primitives.scss`, `_colors.scss`, `_numbers.scss`, `_typography.scss`, `_prototype-tokens.scss`).
Check the docs against code and Figma with `node ai/eval-pack/check-docs.mjs`.

## Commands

- `/implement-design <figma-url> [notes]`: production implementation of a Figma design.
- `/create-poc <what to build>`: fast prototype for designers.
