---
name: uilib-design-system
description: uilib Angular design system for creating prototypes and proofs of concept
cowork:
  category: reference
  icon: BookOpen
---

# uilib Design System Skill

This skill gives designers and developers access to the uilib Angular design system for creating prototypes and proofs of concept.

## Quick Start

Designers can ask Copilot to create prototypes using the uilib design system:

```
/implement design create a dashboard with navigation, data table, and status badges
/create poc build a form with input, combobox, and submit button using uilib components
```

## Available Prompts

### `/implement design <prompt>`
Creates a prototype implementation using uilib components and token aliases.

**Examples:**
- `/implement design create a customer profile card with avatar, name, and status badge`
- `/implement design build a navigation bar with logo, search, and action buttons`
- `/implement design design a data table with sorting, filtering, and pagination`

### `/create poc <prompt>`
Generates a proof of concept using the uilib design system.

**Examples:**
- `/create poc build a login form with email, password, and remember me checkbox`
- `/create poc create a dashboard widget with KPI cards and quick actions`
- `/create poc implement a settings page with toggles and form controls`

## Design System Guidelines

### Core Rules (from `design.md`)
1. **Use library components first** - Prefer `appcore-*` selectors over hand-drawn elements
2. **Tokens only, Figma names first** - If Figma gives a variable (e.g. `--Surface-Primary-Default`), use its exact SCSS name from `ai/design-foundations.md` section 1.8 (`$color-tokens-surface-primary-default`). Otherwise use aliases such as `$primary-main`, `$sp-16`, `$radius`. Never raw hex/rgb or off-scale px
3. **One primary action per view** - Secondary actions use `type="secondary"` (outlined) or `type="tertiary"` (text)
4. **Status = color + text (+ icon)** - Never color alone as the only error signal
5. **Accessible by default** - Visible labels, focus rings, 4.5:1 contrast, keyboard reachable

### Component Reference

| Need | Component | Selector | Notes |
| :--- | :--- | :--- | :--- |
| Button | `ButtonComponent` | `appcore-button` | `primary`, `secondary`, `tertiary`, `toned`, `link` |
| Text Field | `InputComponent` | `appcore-input` | `mat-form-field` + `matInput` under the hood |
| Data Grid | `AgGridTableComponent` | `appcore-ag-grid-table` | AG Grid Community edition |
| Status Badge | `BadgeComponent` | `app-badge` | Use `type="Success"` / `type="Error"` |
| Avatar | `AvatarComponent` | `AppCore-avatar` | Not in `public-api.ts` - import by path |
| Header | `HeaderComponent` | `appcore-header` | `H1`-`H5` titles available |
| Modal | `ModalComponent` | `appcore-modal` | Fixed pixel sizes (S = 640px) |

### Token Aliases (from `design-foundations.md`)
- Colors: `$primary-main`, `$success-main`, `$error-main`, `$text-primary`, `$text-secondary`
- Spacing: `$sp-4`, `$sp-8`, `$sp-12`, `$sp-16`, `$sp-20`, `$sp-24`, `$sp-32` (named by pixels)
- Radius: `$radius` (8px)
- Shadow: `$shadow-card`

### Prototyping Checklist
✅ Uses library components and token aliases only  
✅ Every component listed in screen `imports`  
✅ Works at 360px, 768px, 1280px, 1600px widths  
✅ Keyboard accessible with visible focus ring  
✅ Realistic states: loading, empty, error, success, disabled  
✅ Component manifest at end of prototype  
✅ Copy follows `design-accessibility-content.md`  
✅ Passes checklist at end of `design-prototyping.md`

## How Designers Can Use This

1. **In VS Code with Copilot**: Open any `.md`, `.ts`, or `.html` file and invoke Copilot
2. **Ask natural language**: Use `/implement design` or `/create poc` prefixes
3. **Get exact guidance**: Copilot references `ai/design.md`, `ai/design-foundations.md`, and component docs
4. **Instant component selectors**: Copilot knows `appcore-button`, `appcore-input`, `appcore-ag-grid-table`, etc.
5. **Token usage**: Copilot suggests `$color-tokens-surface-primary-default` (or the alias `$primary-main`) instead of `#0C558C`, `$sp-16` instead of `16px`

## Skill Files Referenced

- `ai/design.md` - Core rules, component inventory, anti-patterns
- `ai/design-foundations.md` - Colors, typography, spacing, radius, shadows
- `ai/design-components-inputs.md` - Component inputs and outputs
- `ai/design-components-display.md` - Display components (header, badge, avatar)
- `ai/design-components-navigation-overlays.md` - Navbars, modals, dialogs
- `ai/design-patterns.md` - Page patterns and screen recipes
- `ai/design-accessibility-content.md` - Accessibility rules, i18n, writing style
- `ai/design-prototyping.md` - Prototyping workflow and checklist

## Example Output

When a designer asks `/implement design create a form with email input and submit button`:

Copilot will respond with:

```json
{
  "components": [
    { "need": "email text field", "component": "InputComponent", "selector": "appcore-input", "props": [{ "name": "label", "value": "Email" }] },
    { "need": "submit button", "component": "ButtonComponent", "selector": "appcore-button", "props": [{ "name": "label", "value": "Submit" }, { "name": "type", "value": "primary" }] }
  ],
  "template": `<appcore-input label="Email"></appcore-input>\n<appcore-button type="primary">Submit</appcore-button>`,
  "tokens": { "color": "$primary-main", "spacing": "$sp-16" },
  "notes": "Use $primary-main for primary button, ensure visible label and focus ring"
}
```

## Publishing

This skill is discovered by Copilot when the `cowork/` folder is committed to a repository connected to GitHub Copilot. Designers on the team can then use it immediately.