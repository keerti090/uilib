# uilib Design System: AI Prototyping Guide (Angular)

Start here. This folder describes the **uilib** design system as built in this repo (Angular 18 standalone
components + Angular Material 18 + SCSS tokens), so an AI tool or a designer can produce prototypes that look and
behave like the real product.

Everything in these files comes from the source: `projects/uilib/src/lib/*` (components),
`projects/uilib/src/styles/*.scss` (tokens) and `ai/api.json` (the component API, generated from the source by
`node ai/eval-pack/extract-api.mjs`). If something here disagrees with the code, the code wins.

A React + MUI port of the same system exists (sibling repo `uilib-react`). Tokens, sizes and component names
match; selectors, inputs / outputs and styling mechanics do not. Do not mix the two.

---

## Which file to load

| File | Read it when you need… |
| --- | --- |
| [design.md](design.md) | The rules that apply to every prototype (this file). Always load it. |
| [design-foundations.md](design-foundations.md) | Colors, type scale, spacing, radius, shadows, icons, breakpoints, z-index, motion, and how to reach each as an SCSS variable. |
| [design-components-inputs.md](design-components-inputs.md) | Button, ActionBar, Input, Combobox, Checkbox, Radio, Toggle, SegmentedControl, NumericStepper, Date / Range / Month pickers. |
| [design-components-display.md](design-components-display.md) | Header, Icon, Badge, BadgeIndicator, Avatar, AvatarGroup, DescriptionList, ProgressStepper, TreeView, ColumnManager, AgGridTable (data grid), Alert, Banner, Loaders. |
| [design-components-navigation-overlays.md](design-components-navigation-overlays.md) | NavBar, SideNavBar, Breadcrumb, Footer, Modal, DialogueBox, Overlay, PageLoader. |
| [design-patterns.md](design-patterns.md) | Page shells and screen recipes: dashboard, list/table, detail, form, settings, auth, wizard, empty/loading/error states. |
| [design-accessibility-content.md](design-accessibility-content.md) | Accessibility rules, RTL, i18n, writing style and copy patterns. |
| [design-prototyping.md](design-prototyping.md) | How to build the prototype: Storybook route, plain HTML/CSS fallback, prompt template, review checklist. |

Load only what the task needs. A typical screen prototype needs: `design.md`, `design-foundations.md`,
`design-patterns.md`, the component file(s) for the parts you use, and `design-prototyping.md`.

---

## What the product looks like (one paragraph)

A calm, dense, enterprise B2B interface (cloud marketplace / reseller portal). Light gray page
background (`#F5F5F5`), white cards with soft shadows and 8px corners, one strong brand blue
(`#0C558C`) for primary actions, links, selection and the top app bar. Inter for text, Material
Symbols Rounded for icons. Status is shown with green / yellow / red tints plus text and icons,
never color alone. Layouts are grid-based, information-rich, and responsive down to phone width.

---

## How a screen is built here

- Every library component is a **standalone Angular component**. Add its class to the `imports` of your screen
  component, then use its **selector** in the template: `<appcore-button label="Save" type="primary">`.
- Configuration is through **inputs** (`[size]="'small'"` or `size="small"`); results come back through
  **outputs** (`(valueChange)="…"`). Both are listed per component and in `ai/api.json`.
- Slots use **content projection** with attribute selectors (`<div buttonSet>…</div>` inside `appcore-header`).
- Styling for your own markup is SCSS using **token aliases**: `@use 'prototype-tokens' as *;` then
  `color: $text-secondary; padding: $sp-16;`. The aliases live in `projects/uilib/src/styles/_prototype-tokens.scss` and ship in the package;
  each one points at a real token next to it. In an app that installs uilib, add the folder to the build options in
  `angular.json` so the `@use` resolves: `"stylePreprocessorOptions": { "includePaths": ["node_modules/uilib/styles"] }`.
- **Selector prefixes are not uniform.** Most are `appcore-*`; several are `app-*` (`app-badge`, `app-icon`,
  `app-nav-bar`, `app-footer`, `app-breadcrumb`…); one is `AppCore-avatar` (mixed case, exactly as written).
  Copy selectors from the inventory below. Never guess a prefix.

---

## Non-negotiable rules

1. **Use the library components first.** If a component exists in uilib, use it with its inputs (`type`, `size`,
   `label`, `badgeStyle`…). For anything not wrapped, use Angular Material (`mat-tab-group`,
   `matTooltip`, `mat-menu`, `MatSnackBar`, `mat-accordion`, `mat-progress-bar`…) styled with
   the token aliases. Never hand-draw a button, input, checkbox, etc.
2. **Token aliases only.** Colors come from `prototype-tokens` (`$primary-main`, `$text-secondary`, `$gray-30`,
   `$success-light`…), never raw hex / rgb in templates or SCSS. Spacing uses `$sp-4 … $sp-32`; radius `$radius`.
3. **One primary action per view or region.** Secondary actions use `type="secondary"` (outlined),
   `type="tertiary"` (text) or `type="link"` buttons.
4. **Status = color + text (+ icon).** A red border alone is never the only signal.
5. **Warning yellow never carries text.** Yellow is for fills, borders and dots; text on or near it is
   `$text-primary` (near-black).
6. **Accessible by default.** Visible labels on every field, accessible names on icon-only buttons,
   visible focus ring (`@include focus-ring`: 2px `#007BFF`, offset 2px) on every custom focusable element,
   4.5:1 text contrast, keyboard reachable.
7. **Logical direction.** Use `margin-inline-start`, `padding-inline-end`, `text-align: start`, `inset-inline-end`
   so layouts flip in RTL. Never `margin-left`, `padding-right`, `left`, `right`.
8. **No hard-coded strings inside reusable components.** Pass labels as inputs (prototype page copy is fine).
9. **Realistic content.** Use believable names, amounts, dates and long strings to test wrapping.
   Prefer domain data: customers, subscriptions, licenses, invoices, orders, quotes, renewals.
10. **Name gaps, never invent.** If neither the library nor Angular Material covers a need, list it under `gaps` in
    the component manifest and use the closest Material component or plain semantic HTML styled with tokens.
    Do not create a component that imitates a library one (a custom `my-button`, `my-badge`, `my-modal`…).

---

## Component inventory (quick reference)

Selectors are exact. "Built on" names the Angular Material piece the component uses internally; most uilib
components are custom-built (`—`).

| Need | Use | Selector | Built on |
| --- | --- | --- | --- |
| Action | `ButtonComponent` (`primary` `secondary` `tertiary` `toned` `link`) | `appcore-button` | `mat-button` |
| Toolbar of icon actions | `ActionbarComponent` | `appcore-actionbar` | — |
| Text field | `InputComponent` | `appcore-input` | `mat-form-field` + `matInput` modules |
| Single select / searchable select | `ComboboxComponent` (`searchable`) | `appcore-combobox` | — |
| Checkbox, checkbox list | `CheckboxComponent`, `CheckboxGroupComponent` | `appcore-checkbox`, `appcore-checkbox-group` | — |
| Radio list | `RadioButtonComponent`, `RadioButtonGroupComponent` | `appcore-radio-button`, `appcore-radio-button-group` | — |
| On/off setting | `ToggleComponent` | `appcore-toggle` | — |
| 2–5 exclusive views | `SegmentedControlComponent` | `app-segmented-control` (+ `app-segmented-control-item`) | — |
| Quantity | `NumericStepperComponent` | `appcore-numeric-stepper` | — |
| Date, range, month | `DatePickerComponent`, `DateRangePickerComponent`, `MonthPickerComponent` | `appcore-datepicker`, `appcore-daterangepicker`, `appcore-monthpicker` | — |
| Page / section title | `HeaderComponent` (`H1`–`H5`) | `appcore-header` | — |
| Icon / KPI icon tile | `IconComponent` (`background`) | `app-icon` | Material Symbols font |
| Status label | `BadgeComponent` | `app-badge` | — |
| Dot / count indicator | `BadgeIndicatorComponent` | `app-badge-indicator` | — |
| Person | `AvatarComponent`, `AvatarGroupComponent` (**not in `public-api.ts` yet**) | `AppCore-avatar`, `appcore-avatar-group` | — |
| Label / value pairs | `DescriptionListComponent` | `appcore-description-list` (+ `appcore-description-item`) | — |
| Multi-step progress | `ProgressStepperComponent` | `app-progress-stepper` | — |
| Hierarchy | `TreeViewComponent` | `app-tree-view` (+ `app-tree-view-item`) | `MatTreeModule` |
| Data table / grid (sort, filter, paging, selection, export) | `AgGridTableComponent` | `appcore-ag-grid-table` | AG Grid Community |
| Table column chooser | `ColumnManagerComponent` | `appcore-column-manager` | — |
| Inline message | `AlertComponent` | `appcore-alert` | — |
| Page-level message strip | `BannerComponent` | `appcore-banner` | — |
| Loading | `InlineLoaderComponent`, `InlineLoaderWithTextComponent`, `ContentLoaderDotsComponent`, `PageLoaderComponent`, `OverlayComponent` | `appcore-inline-loader`, `appcore-inline-loader-with-text`, `appcore-content-loader-dots`, `appcore-page-loader`, `appcore-overlay` | — |
| Top app bar | `NavBarComponent` (`platform` `CCP` · `WLMP` · `CBOT`) | `app-nav-bar` | — |
| Side navigation | `SideNavBarComponent` | `app-side-nav-bar` | — |
| Breadcrumb | `BreadcrumbComponent` | `app-breadcrumb` | — |
| Legal footer | `FooterComponent` (`platform` `TC` · `WLMP`) | `app-footer` | — |
| Dialog with content | `ModalComponent` | `appcore-modal` | — |
| Confirmation | `DialogueBoxComponent` | `appcore-dialogue-box` | — |

Not in the library (use Angular Material or plain HTML, styled with tokens): Tabs (`mat-tab-group`),
Tooltip (`matTooltip`), Menu (`mat-menu`), Pagination outside the data grid (`mat-paginator`),
Snackbar / toast (`MatSnackBar`), Card (a `<section>` with the card styles in design-patterns.md),
Accordion (`mat-accordion`), Drawer (`mat-sidenav`), Skeleton (CSS placeholder, no Material equivalent),
progress bar (`mat-progress-bar`), Chip input.

> Angular Material's own theme in `styles.scss` is the stock **indigo / pink** M2 palette, not uilib blue. Any
> Material component you use directly (tabs, menu, paginator…) must be restyled with token aliases, or it will
> show indigo. This is a known gap, not something to copy.

---

## Known gaps in the Angular library

Verified from the source. Prototypes built with the library will show them.

| Item | What the code does | What to do |
| --- | --- | --- |
| `AvatarComponent`, `AvatarGroupComponent` | Exist in `lib/avatar/` but are **not exported** from `public-api.ts` | Import by file path in this repo; flag as a gap if the screen ships as a package |
| Accessible labels | Hard-coded English in templates (`aria-label="Close"` on Modal / Alert / DialogueBox, `"Clear"`, `"More information"`, `"Increment"`…); no inputs to change them | Fine for English prototypes; list "label not localizable" under `gaps` if the screen must be translated |
| Data grid | `appcore-ag-grid-table` has hard-coded English toolbar text and no small-screen layout; grouping, pivot, tree data and Excel export need `ag-grid-enterprise` | Type columns as `AgGridTableColumn[]`; list enterprise needs under `gaps` |
| Selector prefixes | `appcore-*`, `app-*` and `AppCore-avatar` | Copy from the inventory |
| Button `hover` / `pressed` states | Forced states exist for Storybook only | Never set them in a prototype |
| Header `actions` | There is no `actions` input; actions go in the `buttonSet`, `iconButton1-3`, `actionBar`, `comboButton` slots | See [design-components-display.md](design-components-display.md#header) |
| Responsiveness | No `@media` rule anywhere in the library; `appcore-modal` / `appcore-dialogue-box` are fixed pixel sizes (S = 640px) with no viewport cap | Handle width in your own layout; list narrow-screen overflow under `gaps` |
| RTL | Component SCSS uses physical `left` / `right`, never logical properties | Library components do not mirror; your own CSS still uses logical properties |
| Reduced motion / forced colors | No `prefers-reduced-motion` or `forced-colors` rules in the library | Add them to your own CSS |
| Inter font | Components set `font-family: "Inter"` but nothing loads the font | Add the Inter Google Fonts link to the host page |
| Header semantics | The title is a `<span>`, not a heading; the back button (default on) has no output | Add a visually hidden `<h1>`; set `[showBackIcon]="false"` |
| `appcore-actionbar` | No outputs: buttons cannot report clicks | Use `appcore-button type="tertiary"` for actions that must do something |
| Change detection | Components do not use `OnPush` | Nothing to do in prototypes |

Outputs are `EventEmitter`s named without an `on` prefix: `(valueChange)`, `(checkedChange)`, `(selectedIndexChange)`,
`(dismiss)`, `(navItemClick)`, `(selectionChange)`, `(nodeSelect)`. Button's click output is `(buttonClick)`.

---

## Anti-patterns (do not do these)

| Don't | Do |
| --- | --- |
| `<button mat-flat-button style="background:#0C558C">Save</button>` | `<appcore-button label="Save" type="primary"></appcore-button>` |
| `<mat-chip>Active</mat-chip>` | `<app-badge label="Active" type="Success" badgeStyle="Toned"></app-badge>` |
| `MatDialog` for "Delete customer?" | `<appcore-dialogue-box state="Error" label="Delete Contoso Ltd?" confirmLabel="Delete" …>` |
| `<mat-form-field><input matInput …>` for a plain text field | `<appcore-input label="Company name">` |
| `color: #d32f2f;` | `color: $error-main;` |
| `margin-left: 16px; text-align: left;` | `margin-inline-start: $sp-16; text-align: start;` |
| `<appcore-button (onClick)="save()">` | `<appcore-button (buttonClick)="save()">` (the output is `buttonClick`) |
| `<appcore-badge …>` | `<app-badge …>` (check the selector in the inventory) |
| `<appcore-button [disabled]="true">` | `<appcore-button state="disabled">` (the button has no `disabled` input) |
| A hand-built `<table>` or `mat-table` for a data list | `appcore-ag-grid-table` |
| Two `primary` buttons in one toolbar | One `primary`, the rest `secondary` / `tertiary` |
| A red border as the only error signal | Red border + message text + icon |
| `<my-badge>` that copies Badge | Use `app-badge`; if it cannot do the job, record a gap |

---

## Component manifest (end every prototype with this)

A JSON block (or a comment at the end of the component file) listing what was used, so reviewers and tools can
check that every prototype draws on the same components.

```json
{
  "components": [
    { "need": "status label", "component": "BadgeComponent", "selector": "app-badge", "source": "uilib", "docRef": "design-components-display.md#badge" },
    { "need": "data table", "component": "AgGridTableComponent", "selector": "appcore-ag-grid-table", "source": "uilib", "docRef": "design-components-display.md#aggridtable" }
  ],
  "gaps": ["Inline sparkline chart: not in uilib or Material; used a simple SVG with role=\"img\""]
}
```

`source` is `uilib`, `@angular/material` or `custom`. `custom` is only for gaps and must appear in `gaps`.

---

## Prototype definition of done

- Uses library components and token aliases only; no raw hex / rgb in templates or SCSS.
- Every component used is listed in the screen component's `imports`; the template compiles with
  `strictTemplates` (no unknown elements, inputs or outputs).
- Works at 360px, 768px, 1280px and 1600px widths.
- Every interactive element reachable by keyboard with a visible focus ring.
- Every screen shows its realistic states: loading, empty, error, success, disabled, long content.
- Ends with a component manifest (see above); `custom` entries are explained under `gaps`.
- Copy follows [design-accessibility-content.md](design-accessibility-content.md).
- Passes the checklist at the end of [design-prototyping.md](design-prototyping.md).
