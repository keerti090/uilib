# uilib design system: guidelines for AI prototyping (Angular)

Build every screen with the **uilib** Angular standalone components (selectors such as `appcore-button`, `app-badge`),
Angular Material for anything the library does not wrap, and SCSS token aliases. Never hand-draw a control the library has.
This file is a condensed copy of the full docs in `ai/design*.md` (generated, do not edit).

## Setup

Library components are standalone: add each class to the `imports` of your screen component and import it from `'uilib'`
(`AvatarComponent` / `AvatarGroupComponent` are not exported from the package entry point). Style your own markup in SCSS that
starts with `@use 'prototype-tokens' as *;` (aliases such as `$primary-main`, `$text-secondary`, `$sp-16`, `$radius`).
The aliases ship in the package: add `"stylePreprocessorOptions": { "includePaths": ["node_modules/uilib/styles"] }` to the build options in `angular.json`.
Add the Inter and Material Symbols Rounded font links to the host page. If the packages cannot be installed, say so and
write plain HTML + CSS with the colours and sizes below, keeping the uilib selector and input names, and mark the result "route B".


## What the product looks like (one paragraph)

A calm, dense, enterprise B2B interface (cloud marketplace / reseller portal). Light gray page
background (`#F5F5F5`), white cards with soft shadows and 8px corners, one strong brand blue
(`#0C558C`) for primary actions, links, selection and the top app bar. Inter for text, Material
Symbols Rounded for icons. Status is shown with green / yellow / red tints plus text and icons,
never color alone. Layouts are grid-based, information-rich, and responsive down to phone width.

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

## Foundations (essentials)


### 1.1 Roles (aliases) and their tokens

**Names from Figma win.** When the Figma MCP returns a variable name (`--Surface-Primary-Default`, `--Content-Neutral-Body2`,
`--Spacing-5`), use the matching SCSS variable exactly as in the table in 1.8, not an alias and never a hex. The rule is mechanical:
`--Surface-/Content-/Border-X` → `$color-tokens-surface-/content-/border-x` (lowercase), `--Colors-Neutral-Gray-80` → `$primitives-colors-neutral-gray-80`,
`--Numbers-N` → `$primitives-numbers-N`, `--Spacing-/Padding-/Corner-Radius-/Weight-/Size-N` → `$number-tokens-…-N`,
`--Others-N` → `$number-tokens-other-N`. Use an alias below only when Figma gave no variable. If a variable has no SCSS token,
report it as a gap; do not invent one. `node ai/eval-pack/check-docs.mjs` verifies every Figma variable exists in the SCSS with the same value.

| Alias | Library token | Hex | Use |
| --- | --- | --- | --- |
| `$primary-main` | `$color-tokens-surface-primary-default` (blue-60) | #0C558C | Primary buttons, links, selection, app bar, brand focus |
| `$primary-dark` | `$primitives-colors-primary-blue-80` | #0E3F65 | Pressed primary, link hover, text on primary tint |
| `$primary-light` | `$color-tokens-surface-primary-background-light` (blue-10) | #E7EEF3 | Selected rows, toned buttons, info tint, footer bg, side nav bg |
| `$on-primary` | `$primitives-colors-neutral-white` | #FFFFFF | Text on `$primary-main` |
| `$error-main` | `$color-tokens-surface-error-default` | #D2222D | Error border, error text, destructive fills |
| `$error-dark` | `$primitives-colors-error-error-100` | #A01A22 | Error text on error tint |
| `$error-light` | `$color-tokens-surface-error-background-light` | #FFEEEF | Error tint background |
| `$success-main` | `$color-tokens-surface-success-default` | #238823 | Success fills, done steps, online dot |
| `$success-dark` | `$primitives-colors-success-success-100` | #155215 | Success text on tint |
| `$success-light` | `$color-tokens-surface-success-background-light` | #EEFFEE | Success tint background |
| `$warning-main` | `$color-tokens-surface-warning-default` | #FFBF00 | Warning fills, borders, dots (never text) |
| `$warning-dark` | `$primitives-colors-warning-warning-100` | #997300 | Warning borders and icons (not small text) |
| `$warning-light` | `$color-tokens-surface-warning-background-light` | #FFF7E0 | Warning tint background |
| `$info-main` / `$info-dark` / `$info-light` | same as primary | | Information status |
| `$text-primary` | `$primitives-colors-neutral-black` | #111111 | Headings, labels, body text, values; also text on yellow |
| `$text-secondary` | `$primitives-colors-neutral-gray-80` | #525252 | Subtitles, helper text, metadata, inactive tabs |
| `$text-disabled` | `$primitives-colors-neutral-gray-60` | #A3A3A3 | Disabled text only |
| `$divider` | `$color-tokens-border-neutral-light-stroke-divider` (gray-50) | #CCCCCC | Dividers, card / panel borders, table lines |
| `$bg-page` | `$primitives-colors-neutral-gray-30` | #F5F5F5 | Page background, disabled control fill |
| `$bg-paper` | `$primitives-colors-neutral-white` | #FFFFFF | Cards, panels, dialogs, inputs |
| `$bg-hover` | `$primitives-colors-neutral-gray-40` | #EBEBEB | Hover on neutral surfaces |
| `$border-input` | `$primitives-colors-neutral-gray-70` | #7A7A7A | Input borders (≈4.3:1, not for body text) |
| `$focus` | `$primitives-colors-focus-blue-outline` | #007BFF | Focus ring |

### 2.1 UI roles → tokens

Apply with `@include type($typography-label-sm);` (family + size + line height + weight + tracking). Override `font-weight` only
with the library weights `$font-weight-inter-0` (600), `-1` (500), `-2` (400).

| Role | Size / line height | Weight | Token (+ override) |
| --- | --- | --- | --- |
| Page title (`appcore-header` H1) | 24 / 32px | 600 | `$typography-heading-sm` |
| Section title, modal title | 20 / 28px | 600 | `$typography-label-xl` + `font-weight: $font-weight-inter-0` |
| Sub-section, card title (large) | 16 / 22px | 600 | `$typography-label-md` + `font-weight: $font-weight-inter-0` |
| Card / widget title | 14 / 20px | 600 | `$typography-label-sm` + `font-weight: $font-weight-inter-0` |
| Overline-style label | 12 / 18px | 600 | `$typography-label-xs` + `font-weight: $font-weight-inter-0`, uppercase, `letter-spacing: 0.04em` |
| Long-form text | 16 / 24px | 400 | `$typography-label-md` + `font-weight: $font-weight-inter-2` + `line-height: 1.5` |
| Default UI text, table cells, descriptions | 14 / 20px | 400 | `$typography-label-sm` + `font-weight: $font-weight-inter-2` |
| Helper text, metadata, timestamps | 12 / 18px | 400 | `$typography-label-xs` + `font-weight: $font-weight-inter-2` |
| Button label | by button `size` | 500 | Set by `appcore-button`; do not restyle |

### 4.1 Corner radius

| Alias / token | px | Use |
| --- | --- | --- |
| `$number-tokens-corner-radius-1` | 2 | Progress bars, tiny marks |
| `$number-tokens-corner-radius-2` | 4 | Calendar day cells, small inner chips |
| `$radius` = `$number-tokens-corner-radius-3` | 8 | **Default**: buttons, inputs, cards, menus, dialogs, icon tiles |
| `border-radius: 50%` / `80px` | full | Avatars, dots, count pills, badges, toggle |

### 4.3 Shadows

Shadow variables are defined in `styles.scss` (not in a partial), so prototypes reuse the values; the alias `$shadow-card` equals `$shadow-product-cards`.

| Token | Value | Use |
| --- | --- | --- |
| `$shadow-card` (`$shadow-product-cards`) | 0 4px 12px 1px rgba(0,0,0,0.10) | Dashboard cards, widgets |
| `$shadow-product-card-hover` | 0 8px 16px 4px rgba(0,0,0,0.08) | Hover on clickable cards |
| `$shadow-center-default` | 0 4px 24px 2px rgba(0,0,0,0.08) | Floating centered cards (auth, empty state) |
| `$shadow-center-hover` | 0 8px 32px 2px rgba(0,0,0,0.12) | Hover |
| `$shadow-bottom-default` | 0 8px 24px 2px rgba(0,0,0,0.08) | Sticky headers, drop-downs |
| `$shadow-bottom-hover` | 0 12px 40px 2px rgba(0,0,0,0.10) | Hover |

Cards: `background: $bg-paper; border-radius: $radius; box-shadow: $shadow-card;`.

### 6. Layout grid and breakpoints

The library defines no breakpoints; use these conventional widths (aliases `$bp-sm` … `$bp-xl`, mixin `@include up($bp-md) { … }`):

| Alias | Min width | Columns guidance | Page padding |
| --- | --- | --- | --- |
| (base) | 0 | 1 column, stacked | 16px |
| `$bp-sm` | 600px | 2 columns for tiles | 16px |
| `$bp-md` | 900px | 3 columns, side-by-side forms | 16–24px |
| `$bp-lg` | 1200px | 5 KPI tiles, 2-column widget area, side nav visible | 16–24px |
| `$bp-xl` | 1536px | Content capped at `$content-max` (1600px) | 24px |

- Content container: `max-width: $content-max; margin-inline: auto; padding: $sp-16;`.
- Build with CSS grid: `grid-template-columns: 1fr;` then `@include up($bp-sm) { grid-template-columns: repeat(2, 1fr); }`, `up($bp-md)` 3 columns, `up($bp-lg)` 5.
- Always add `min-width: 0` on grid / flex children that contain text.
- Use `100dvh` for full-height shells.

## Page patterns


### 1. Application shell

```
┌──────────────────────────────────────────────────────────────┐
│ app-nav-bar row 1 (blue): Logo ······ [Search……] 🔔 ▦ 🌐 ☰   │
│ app-nav-bar row 2 (white): Dashboard  Customers  Orders  …   │
├──────────────────────────────────────────────────────────────┤
│ (optional appcore-banner, full width)                        │
│ ┌ main: max-width 1600, centered, padding 16, gap 16 ──────┐ │
│ │ app-breadcrumb                                            │ │
│ │ appcore-header H1 ····························· [actions] │ │
│ │ content sections …                                        │ │
│ └───────────────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────┤
│ app-footer (light blue, legal links)                         │
└──────────────────────────────────────────────────────────────┘
```

```html
<div class="shell">
  <app-nav-bar [navItems]="navItems" [activeItem]="activeNav" (navItemClick)="activeNav = $event"></app-nav-bar>
  <main class="page">
    <!-- page content -->
  </main>
  <app-footer></app-footer>
</div>
```

```scss
@use 'prototype-tokens' as *;

.shell { min-height: 100dvh; display: flex; flex-direction: column; background: $bg-page; }
.page {
  flex: 1; box-sizing: border-box; width: 100%; max-width: $content-max; margin-inline: auto; padding: $sp-16;
  display: flex; flex-direction: column; gap: $sp-16;
}
```

With a section side nav (lg+):

```html
<div class="with-side-nav">
  <aside class="side-nav">
    <app-side-nav-bar navStyle="with-back-button" [navItems]="sections" [activeItem]="section" (itemClick)="section = $event.label"></app-side-nav-bar>
  </aside>
  <div class="content"><!-- content --></div>
</div>
```

```scss
.with-side-nav { display: grid; gap: $sp-16; grid-template-columns: 1fr; @include up($bp-lg) { grid-template-columns: 240px minmax(0, 1fr); } }
.side-nav { display: none; @include up($bp-lg) { display: block; } }
.content { min-width: 0; display: flex; flex-direction: column; gap: $sp-16; }
```

### 2. Card (the basic container)

There is no Card component: use a semantic element styled with tokens (not `mat-card`, which would bring the indigo theme).

```html
<article class="card">
  <appcore-header type="H4" title="Daily Revenue" subtitle="Last 30 days" [showBackIcon]="false" [showButtonSet]="true">
    <div buttonSet>
      <appcore-button label="View report" type="link" size="small" [showRightIcon]="true" rightIconName="open_in_new"></appcore-button>
    </div>
  </appcore-header>
  <!-- body -->
</article>
```

```scss
.card {
  background: $bg-paper; border-radius: $radius; box-shadow: $shadow-card; padding: $sp-20; min-width: 0;
  display: flex; flex-direction: column; gap: $sp-16;
  &--outlined { box-shadow: none; border: 1px solid $divider; }
}
.card-label { @include type($typography-label-xs); font-weight: $font-weight-inter-0; text-transform: uppercase; letter-spacing: 0.04em; color: $text-secondary; }
```

- White, 8px radius, `$shadow-card`, 20px padding, 16px internal gap.
- Card header = `appcore-header` H4 + subtitle + one action (link button or `more_horiz` icon button with `aria-label`).
- Section labels inside a card use `.card-label` above.
- Alternative for dense admin screens: `.card--outlined` (1px `$divider`, no shadow). Do not mix the two styles on one page.

### 10. States every screen needs

| State | Pattern |
| --- | --- |
| Loading (first) | Keep shell; token-colored skeleton blocks matching KPI tiles, table rows (5–8), card bodies. `appcore-page-loader` only for app start |
| Loading (refresh) | `appcore-inline-loader` near the control that triggered it, or `appcore-content-loader-dots` in the card body; keep old data visible |
| Empty (no data yet) | Centered in the card / page: 48px `app-icon` tile (`background="neutral"`), H3 title ("No customers yet"), one sentence, one primary button ("Add customer"). 64px vertical padding |
| Empty (no results) | "No results for "acme"" + "Clear filters" link button; keep the filter bar visible |
| Error (section) | `appcore-alert type="Error"` in place of the content with a "Try again" action; keep the rest of the page working |
| Error (page) | Centered `error` icon tile, H2 "Something went wrong", short reason, "Try again" + "Go to dashboard" |
| No permission | `lock` icon, "You don't have access to Billing", who to ask |
| Success | `MatSnackBar` for small actions; `appcore-banner type="Success"` for account-level changes; `appcore-dialogue-box state="Success"` only when a next step is required |
| Disabled | Explain why with helper text or a tooltip on a wrapper (disabled buttons do not get focus) |
| Long content | Test 40-character names, 7-digit amounts, 3-line descriptions, 20+ nav items, 100+ options |

## Components (props, defaults in bold)


### Button

Built on Angular Material `mat-button`. The workhorse action.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `buttonText` | `boolean` | `true` | `false` = icon-only (the `label` is still used as the accessible name) |
| `label` | `string` | `'Button'` | Visible text; also the accessible name when icon-only |
| `size` | `small` · `medium` · **`large`** | `'large'` | ≈31 / 37 / 42px tall |
| `state` | `default` · `hover` · `pressed` · `disabled` · `error` · `success` · `loading` | `'default'` | `error` / `success` force a filled red / green button; `hover` / `pressed` are Storybook-only forced states, never set them |
| `type` | **`primary`** · `secondary` · `tertiary` · `toned` · `link` | `'primary'` | Visual style |
| `nativeType` | **`button`** · `submit` · `reset` | `'button'` | HTML button type |
| `showLeftIcon` | `boolean` | `false` | Show the left icon (`leftIconName`, or project content with `leftIconSwap`) |
| `showRightIcon` | `boolean` | `false` | Show the right icon (`rightIconName`, or project content with `rightIconSwap`) |
| `leftIconName` | `string` | `'add'` | Material Symbols name |
| `rightIconName` | `string` | `'add'` | Material Symbols name |
| `leftIconSet` | `material` · `asset` | `'material'` |  |
| `rightIconSet` | `material` · `asset` | `'material'` |  |
| `leftIconSrc` | `string` | — |  |
| `rightIconSrc` | `string` | — |  |

```html
<appcore-button label="Save dashboard" type="primary" size="small" (buttonClick)="save()"></appcore-button>
<appcore-button label="View report" type="link" size="small" [showRightIcon]="true" rightIconName="open_in_new"></appcore-button>
<appcore-button label="Delete invoice" [buttonText]="false" [showLeftIcon]="true" leftIconName="delete" type="tertiary"></appcore-button>
<appcore-button label="Saving" state="loading"></appcore-button>
```

### ActionBar

A compact toolbar of icon (or text) buttons in up to three sets separated by dividers, plus a kebab.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | **`icon`** · `text` | `'icon'` | `icon` = icon buttons; `text` = text buttons with a left icon (use `textSet1-3`) |
| `size` | **`xs`** · `s` · `m` · `l` · `xl` | `'xs'` | Icon 14 / 16 / 16 / 18 / 20px |
| `showSet2` | `boolean` | `true` |  |
| `showSet3` | `boolean` | `true` |  |
| `showKebabMenu` | `boolean` | `true` |  |
| `set1` | `ActionBarButtonConfig[]` | `DEFAULT_ICON_SET1` | Icon buttons of the first set. Defaults: add, filter_list, attach_file, delete, upload |
| `set2` | `ActionBarButtonConfig[]` | `DEFAULT_ICON_SET2` |  |
| `set3` | `ActionBarButtonConfig[]` | `DEFAULT_ICON_SET3` |  |
| `textSet1` | `ActionBarTextButtonConfig[]` | `DEFAULT_TEXT_SET1` |  |
| `textSet2` | `ActionBarTextButtonConfig[]` | `DEFAULT_TEXT_SET2` |  |
| `textSet3` | `ActionBarTextButtonConfig[]` | `DEFAULT_TEXT_SET3` |  |

### Input

Custom field with a separate label row, affixes, clear button and info button (imports the Material form-field and input modules).

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `'Label'` | Label is a real `<label>` above the field (14px) |
| `placeholder` | `string` | `'Placeholder'` |  |
| `helpText` | `string` | `'Help Text'` |  |
| `value` | `string \| number \| null` | `''` | Controlled or uncontrolled |
| `required` | `boolean` | `false` | Red `*` after label |
| `state` | **`default`** · `hover` · `active` · `entered` · `disabled` · `error` · `error-active` | `'default'` | Usually leave `default`; it auto-tracks hover / focus / filled. Set `error` for validation |
| `type` | **`default`** · `prefix-suffix` · `with-separator` | `'default'` | Affix layouts |
| `layout` | **`vertical`** · `horizontal` | `'vertical'` | Horizontal = label left, field right (grid) |
| `size` | `small` (40px) · **`large`** (56px) | `'large'` |  |
| `nativeType` | **`text`** · `password` · `email` · `number` · `search` · `tel` · `url` | `'text'` |  |
| `showLabel` | `boolean` | `true` | Hidden label still sets `aria-label` |
| `showHelpText` | `boolean` | `true` |  |
| `showInfoIcon` | `boolean` | `false` | `info` icon button right of the field; emits `(infoClick)` |
| `prefixIconName` | `string` | — | Shown when `type` ≠ default |
| `suffixIconName` | `string` | — |  |
| `prefixText` | `string` | — |  |
| `suffixText` | `string` | — |  |

```html
<appcore-input label="Company name" placeholder="e.g. Techify Inc" helpText="As registered" [required]="true"></appcore-input>
<appcore-input label="Amount" type="prefix-suffix" prefixText="$" suffixText="USD" size="small" helpText=""></appcore-input>
<appcore-input label="Email" state="error" helpText="Enter a valid email address" [(value)]="email"></appcore-input>
```

### Combobox

Single-select dropdown. Plain select by default, type-to-filter with `searchable`.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `options` | `ComboboxOption[]` | `[]` |  |
| `value` | `string` | `''` | Selected option `value` (two-way: `[(value)]`); `(selectionChange)` also gives the whole option |
| `placeholder` | `string` | `'Select an option'` | Shown when empty; label stays shrunk |
| `label` | `string` | `''` |  |
| `helperText` | `string` | `''` | `errorMessage` replaces helper text when `error` |
| `errorMessage` | `string` | `''` |  |
| `size` | `sm` (40px) · **`md`** (56px) · `lg` (56px min) | `'md'` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `boolean` | `false` |  |
| `searchable` | `boolean` | `false` | Use for > 10 options |

```html
<appcore-combobox label="Date range" size="sm" [options]="rangeOptions" [(value)]="range"></appcore-combobox>
```

### Checkbox

Checkbox with label and description.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `''` |  |
| `description` | `string` | `''` | 12px `$text-secondary` under the label |
| `ariaLabel` | `string` | `''` | Required when there is no visible label (e.g. table row checkbox) |
| `checked` | `boolean` | `false` |  |
| `indeterminate` | `boolean` | `false` | Dash, for the partial "select all" state |
| `disabled` | `boolean` | `false` |  |
| `error` | `boolean` | `false` | Red box |
| `size` | `sm` (14px box) · **`md`** (16px) · `lg` (18px) | `'md'` | Label 12 / 14 / 16px |
| `inputId` | `string` | `''` |  |

### CheckboxGroup

**`<appcore-checkbox-group>`** · class `CheckboxGroupComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `CheckboxItem[]` | `[]` | Each item carries its own `checked`; `(selectionChange)` returns the full updated list |
| `groupLabel` | `string` | `''` | 16px / 600 title, 14px secondary description |
| `groupDescription` | `string` | `''` |  |
| `showSelectAll` | `boolean` | `false` | Adds a select-all row + divider |
| `selectAllLabel` | `string` | `'Select All'` |  |
| `orientation` | **`vertical`** (8px gap) · `horizontal` (16px gap, wraps) | `'vertical'` |  |
| `size` | `CheckboxSize` | `'md'` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `string` | `''` | Message under the group (`role="alert"`), every box turns red |

### RadioButton / RadioButtonGroup

Prefer the group for normal use; `appcore-radio-button` alone is for custom layouts (label 12 / 14 / 16px for `sm` / `md` / `lg`).

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `''` |  |
| `ariaLabel` | `string` | `''` |  |
| `checked` | `boolean` | `false` |  |
| `name` | `string` | `''` |  |
| `value` | `string` | `''` |  |
| `disabled` | `boolean` | `false` |  |
| `size` | `sm` · `md` · `lg` | `'md'` |  |
| `inputId` | `string` | `''` |  |

### Toggle

Immediate on/off settings (no Save button needed). Input `checked` + output `(checkedChange)` support `[(checked)]`.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `''` |  |
| `checked` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `size` | `sm` · `md` · `lg` | `'md'` |  |

### SegmentedControl

Exclusive choice; one option is always selected. Pass `items` (the component renders the segments itself); `app-segmented-control-item` is the internal segment.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `SegmentItem[]` | `(see source)` | 2–5 items `{ label, icon?, disabled? }`. The default value is a 3-item sample: always pass your own |
| `size` | `SegmentSize` | `'M'` |  |
| `selectedIndex` | `number` | `0` |  |
| `disabled` | `boolean` | `false` |  |

### NumericStepper

Quantity / count input with − and + buttons. Arrow Up / Down also step.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `variant` | **`left-input`** · `center-input` | `'left-input'` | Left: value then − +. Center: − value + (red − and green +) |
| `labelPosition` | **`vertical`** · `horizontal` | `'vertical'` | `center-input` only |
| `label` | `string` | `'Label'` | Field label |
| `required` | `boolean` | `true` | Red `*` after the label. **Defaults to `true`**: pass `[required]="false"` for optional fields |
| `value` | `number` | `0` | Displays zero-padded (`05`) |
| `min` | `number` | — | Buttons disable at min / max |
| `max` | `number` | — | Buttons disable at min / max |
| `step` | `number` | `1` | Amount per press |
| `disabled` | `boolean` | `false` |  |
| `error` | `boolean` | `false` |  |

### DatePicker

Single date with a custom calendar popover.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `Date \| null` | `null` | `Date \| null`, two-way: `[(value)]` |
| `label` | `string` | `''` | Label 500 weight above the trigger |
| `placeholder` | `string` | `'Select a date'` |  |
| `helperText` | `string` | `''` |  |
| `errorMessage` | `string` | `''` | Replaces `helperText` when `error` is true |
| `size` | `sm` (32px) · **`md`** (40px) · `lg` (48px) | `'md'` | Trigger height; label 12 / 14 / 16px |
| `disabled` | `boolean` | `false` |  |
| `error` | `boolean` | `false` |  |
| `minDate` | `Date \| null` | `null` | Days before it are disabled |
| `maxDate` | `Date \| null` | `null` | Days after it are disabled |

### DateRangePicker

Same props as DatePicker but `value: { start, end } | null`. Popover is 560px wide with two months side by side

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `DateRange \| null` | `null` |  |
| `label` | `string` | `''` |  |
| `placeholder` | `string` | `'Select date range'` |  |
| `helperText` | `string` | `''` |  |
| `errorMessage` | `string` | `''` |  |
| `size` | `sm` · `md` · `lg` | `'md'` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `boolean` | `false` |  |
| `minDate` | `Date \| null` | `null` |  |
| `maxDate` | `Date \| null` | `null` |  |

### MonthPicker

`value: { year, month } | null` (month 0–11), `minValue`, `maxValue`, `prevYearLabel`, `nextYearLabel`, `clearLabel`.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `value` | `MonthValue \| null` | `null` |  |
| `label` | `string` | `''` |  |
| `placeholder` | `string` | `'Select a month'` |  |
| `helperText` | `string` | `''` |  |
| `errorMessage` | `string` | `''` |  |
| `size` | `sm` · `md` · `lg` | `'md'` |  |
| `disabled` | `boolean` | `false` |  |
| `error` | `boolean` | `false` |  |
| `minValue` | `MonthValue \| null` | `null` |  |
| `maxValue` | `MonthValue \| null` | `null` |  |

### Header

Page or section title with optional subtitle, back button and slots on the right. Everything beyond the title is **opt-in**: set the `show…` flag *and* project the content with the matching attribute.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | **`H1`** · `H2` · `H3` · `H4` · `H5` | `'H1'` | Visual size: 24 / 20 / 16 / 14 / 12px, weight 600 |
| `title` | `string` | `'Header Label'` | Default is the placeholder `'Header Label'`: always set it. Rendered as a `<span>`, not a heading element (see gap below) |
| `subtitle` | `string` | `'Text'` | Default is the placeholder `'Text'`: pass `subtitle=""` to hide it. `$text-secondary`; 14px (H1–H3) or 12px (H4–H5) |
| `showBreadcrumb` | `boolean` | `false` | Shows the `[breadcrumb]` slot above the title |
| `showImage` | `boolean` | `false` |  |
| `showBackIcon` | `boolean` | `true` | **Defaults to `true`.** Renders a `chevron_left` button (`aria-label="Back"`) with **no output**, so it cannot navigate by itself. Set `[showBackIcon]="false"` unless you wrap it yourself |
| `showLogo` | `boolean` | `false` |  |
| `showText` | `boolean` | `true` |  |
| `showBadge1` | `boolean` | `false` | `showBadge1-4` show the `[badge1]`…`[badge4]` slots |
| `showBadge2` | `boolean` | `false` |  |
| `showBadge3` | `boolean` | `false` |  |
| `showBadge4` | `boolean` | `false` |  |
| `showSearch` | `boolean` | `false` |  |
| `showButtonSet` | `boolean` | `false` |  |
| `showComboButton` | `boolean` | `false` |  |
| `showActionBar` | `boolean` | `false` |  |
| `showIconButton1` | `boolean` | `false` | `showIconButton1-3` show the `[iconButton1]`…`[iconButton3]` slots |
| `showIconButton2` | `boolean` | `false` |  |
| `showIconButton3` | `boolean` | `false` |  |
| `showAvatar` | `boolean` | `false` |  |

```html
<appcore-header type="H1" title="Customers" subtitle="" [showBackIcon]="false" [showButtonSet]="true">
  <div buttonSet>
    <appcore-button label="Add customer" type="primary" size="small"></appcore-button>
  </div>
</appcore-header>
```

### Icon

Material Symbols Rounded glyph, optionally on a tinted square tile.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `icon` | `string` | — | Ligature name |
| `src` | `string` | — | Use an image instead of the font |
| `iconSet` | `material` · `asset` | `'material'` |  |
| `size` | `sm` 16px · **`md`** 20px · `lg` 24px | `'md'` | Tile 28 / 36 / 48px when `background` is set |
| `alt` | `string` | — | Set only for meaningful icons; otherwise hidden from screen readers |
| `color` | `primary` · `neutral` · `default` | `'default'` | Glyph color |
| `background` | `primary` · `neutral` · `default` | `'default'` | Tile color is the `.light` shade; `neutral` = `$bg-hover` |

### Badge

Non-interactive status label.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `'Label'` | Short: 1–3 words |
| `type` | **`Default`** (blue) · `Information` · `Success` · `Warning` · `Error` | `'Default'` |  |
| `badgeStyle` | **`Outlined`** · `Toned` · `Highlighted` | `'Outlined'` |  |
| `size` | **`S`** 20px · `M` 24px · `L` 28px | `'S'` | Text 12 / 12 / 14px, weight 500 |
| `showPrefixIcon` | `boolean` | `false` | Icons at 1.1em |
| `showSuffixIcon` | `boolean` | `false` |  |
| `prefixIcon` | `string` | `'add'` |  |
| `prefixIconSet` | `material` · `asset` | `'material'` |  |
| `prefixIconSrc` | `string` | — |  |
| `suffixIcon` | `string` | `'add'` |  |
| `suffixIconSet` | `material` · `asset` | `'material'` |  |
| `suffixIconSrc` | `string` | — |  |

```html
<app-badge label="+8.4%" type="Success" badgeStyle="Toned"></app-badge>
<app-badge label="+$593 (8.5%) vs last mo" type="Success" badgeStyle="Toned" [showPrefixIcon]="true" prefixIcon="trending_up"></app-badge>
<app-badge label="Overdue" type="Error" badgeStyle="Highlighted" size="M"></app-badge>
```

### BadgeIndicator

Small dot or count pill, inline or overlapping a person icon.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | **`Default`** · `Error` · `Success` · `Warning` · `Inactive` | `'Default'` | Dot / pill color |
| `indicatorStyle` | **`Dot - Inline`** · `Dot - Overlapping` · `With Text` · `With Text - Overlapping` | `'Dot - Inline'` |  |
| `label` | `string` | `'Label'` | Text after the inline dot (12px secondary), e.g. "Online" |
| `count` | `string` | `'+99'` | Text inside the pill (10px), e.g. "3", "99+" |

### Avatar

Circular avatar: image, initials, icon or placeholder, with an optional status dot.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | `image` · `initials` · `icon` · **`placeholder`** | `'placeholder'` |  |
| `size` | `XS` 24 · `S` 32 · **`M`** 40 · `L` 48 · `XL` 56px | `'M'` | Initials 9 / 12 / 14 / 16 / 20px, weight 600 |
| `src` | `string` | — | `image` type |
| `alt` | `string` | `''` |  |
| `name` | `string` | `''` | With `type="initials"`, initials come from the first two words of `name` unless `initials` is set |
| `initials` | `string` | `''` |  |
| `icon` | `string` | `'person'` | `icon` type: blue glyph on `$primary-light` |
| `color` | **`blue`** · `green` · `orange` · `pink` · `purple` · `turquoise` · `yellow` · `default` | `'blue'` | Initials background; `orange` and `yellow` use black text (8:1 and better), the rest use white |
| `status` | **`none`** · `online` (green) · `offline` (gray) · `away` (yellow) · `busy` (red) | `'none'` | Bottom-end dot with 2px white ring |

### AvatarGroup

Row of avatars: `variant="stack"` overlaps them with 2px white rings, `block` spaces them 8px apart. More than `max` (default 5)

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `AvatarGroupItem[]` | `[]` | One entry per person: `{ type, src, alt, name, initials, icon, color }` |
| `variant` | `stack` · `block` | `'stack'` |  |
| `size` | `AvatarSize` | `'M'` |  |
| `max` | `number` | `5` |  |

### DescriptionList

Label / value pairs as a semantic `<dl>`.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `DescriptionListItem[]` | `[]` | `value` is plain text. For a badge, avatar or icon beside a value, use the item flags below (`showBadge`, `badgeLabel`, `showPrefixAvatar`…) |
| `layout` | **`vertical`** (stacked rows) · `horizontal` (items side by side, wrapping, 24px column gap) | `'vertical'` |  |
| `itemType` | `DescriptionItemType` | `'Horizontal'` |  |
| `size` | `DescriptionItemSize` | `'M'` |  |
| `title` | `string` | `''` | Optional heading |
| `divider` | `boolean` | `false` | 1px line between rows |

### ProgressStepper

Read-only progress through a sequence.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `steps` | `StepItem[]` | `[]` |  |
| `orientation` | **`horizontal`** (100px connectors) · `vertical` (44px connectors) | `'horizontal'` |  |
| `type` | **`default`** (numbers) · `icon` (step icon) | `'default'` |  |

### TreeView

Hierarchy with expand / collapse and single selection (`role="tree"`).

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `nodes` | `TreeViewNode[]` | `DEFAULT_NODES` | All parents start expanded |
| `type` | `TreeViewType` | `'global'` | Global: every row on `$primary-light`. Local: white rows, gray hover |
| `showIcons` | `boolean` | `true` | Prefix icon per node (default `add`; set a real `icon`) |
| `selectedNode` | `TreeViewNode \| null` | `null` |  |

### ColumnManager

Panel for showing, hiding and reordering table columns, in groups, with search.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `groups` | `ColumnManagerGroup[]` | `DEFAULT_GROUPS` |  |
| `title` | `string` | `'Manage Columns'` |  |
| `searchable` | `boolean` | `true` | Search filters columns; drag is disabled while searching |

### AgGridTable

The data grid: a wrapper around AG Grid Community 32 with a toolbar, column chooser, CSV export, pager and loading, empty and error states.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `rowData` | T[] | `[]` | Assign a new array to update; mutating the old one does nothing |
| `columnDefs` | `AgGridTableColumn<T>[]` | `[]` | AG Grid `ColDef`; `children` makes header groups |
| `defaultColDef` | `Partial<ColDef<T>>` |  | Applied to every column |
| `gridOptions` | `GridOptions<T>` | `{}` | Any other AG Grid option; read once. Inputs win over it |
| `height` | CSS length | `'500px'` | Height of the whole component, toolbar included |
| `title` | `string` | `''` | Toolbar title |
| `subtitle` | `string` | `''` | Next to the title |
| `pagination` | `boolean` | `false` |  |
| `paginationPageSize` | `number` | `20` |  |
| `paginationPageSizeSelector` | `number[]` | `[10, 20, 50, 100]` | Choices in the rows-per-page select |
| `rowSelection` | `'single'` \| `'multiple'` \| AG Grid object | single | Strings show no checkboxes; `{ mode: 'multiRow' }` shows them |
| `compact` | `boolean` | `false` | 32px rows and header instead of 40px |
| `striped` | `boolean` | `false` |  |
| `bordered` | `boolean` | `true` | Vertical column lines |
| `loading` | `boolean` | `false` | Spinner over the grid |
| `loadingText` | `string` | `''` | Falls back to "Loading..." |
| `error` | `string` | `''` | Non-empty shows the error state |
| `showRetry` | `boolean` | `true` | Retry button in the error state |
| `emptyText` | `string` | `''` | Shown when `rowData` is empty |
| `emptyAction` | `{ label, handler }` \| `null` | `null` | Button in the empty state |
| `showToolbar` | `boolean` | `true` |  |
| `showColumnManager` | `boolean` | `true` | "Columns" button, opens `appcore-column-manager` |
| `showExport` | `boolean` | `true` | "Export" menu (CSV) |
| `showExcelExport` | `boolean` | `false` | Needs `ag-grid-enterprise` |
| `showRefresh` | `boolean` | `true` | Only emits `(refresh)`; you reload the data |
| `customToolbarActions` | `{ id, label, handler, icon?, primary?, disabled?, showLabel? }[]` | `[]` | Extra toolbar buttons; `label` is text only with `showLabel` |
| `showStatusBar` | `boolean` | `true` | Row and selection counts |
| `lastUpdated` | `string` | `''` | "Updated …" in the status bar |
| `showPaginationControls` | `boolean` | `true` | Pager under the grid |
| `theme` | `AgGridTableTheme` |  | Colour and type override; leave unset for uilib styling |

```html
<appcore-ag-grid-table
  title="Customers"
  height="560px"
  [rowData]="customers"
  [columnDefs]="columns"
  [pagination]="true"
  [paginationPageSize]="20"
  [loading]="loading"
  [error]="loadError"
  emptyText="No customers match your filters"
  (rowClicked)="open($event.data)"
  (refresh)="reload()"
  (retry)="reload()">
</appcore-ag-grid-table>
```

### Alert

Inline message inside content.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | **`Information`** · `Success` · `Warning` · `Error` | `'Information'` | Tinted background and matching icon. `role="alert"` is always set, even for Information / Success |
| `title` | `string` | `''` | Bold first line |
| `description` | `string` | `'Alert description text goes he…` | Defaults to a placeholder sentence: always set it |
| `showIcon` | `boolean` | `true` |  |
| `dismissible` | `boolean` | `false` | Close icon at the end |

### Banner

Full-width strip with a 4px start-side accent border, for page- or section-level messages.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | **`Information`** · `Success` · `Warning` · `Error` | `'Information'` | Tint bg (`*.light`), accent `*.main` |
| `title` | `string` | `''` | Title 14px / 600, description 12px |
| `description` | `string` | `'Banner message goes here.'` |  |
| `showIcon` | `boolean` | `true` | info · check_circle · warning · error, 20px |
| `dismissible` | `boolean` | `false` |  |
| `actionLabel` | `string` | `''` | Small text button in the banner's text color |

### Loaders

Selectors: `appcore-inline-loader`, `appcore-inline-loader-with-text` (`state` **`Active`** · `Success` · `Error`, `label`), `appcore-content-loader-dots`,

| Component | Look | Use |
| --- | --- | --- |
| `InlineLoader` | 24px spinner: blue arc on a light-blue ring over a gray disc | Inside buttons, cells, small areas |
| `InlineLoaderWithText` | `state`: **`Active`** (spinner) · `Success` (green `check_circle`) · `Error` (red `error`) + 14px `label` | Background tasks: "Saving…" → "Saved" / "Failed" |
| `ContentLoaderDots` | Four pulsing dots (8→12px, light → main blue), 16px padding | Loading a card or panel body |
| `PageLoader` | 80px spinner on a white 80px disc, over `overlay.medium`, full screen | Initial app load, blocking route changes |
| `Overlay` | Full-screen dim, `type` **`Light`** (40%) · `Dark` (70%), `(overlayClick)` | Behind custom panels |

### NavBar

Application header with three platform layouts, chosen with `platform`: **`CCP`** (default: blue top bar + white navigation row), **`WLMP`**

| Slot | Look |
| --- | --- |
| Brand | Fixed wordmark, 18px / 700, white |
| Search trigger | Button with white 15% fill (25% hover), 8px radius, `search` icon + placeholder text (14px, 90% opacity); 240px min width from `sm`, icon-only (40px) on `xs`. Opens the search drawer |
| Actions | White icon buttons: `notifications`, `apps`, `language` (region) |
| User | `userName` 14px / 500, visible from `md` |
| Menu | `menu` icon button |

```html
<app-nav-bar [navItems]="navItems" activeItem="Customers" (navItemClick)="onNav($event)"
  searchPlaceholder="Search product, customer etc."></app-nav-bar>
```

### SideNavBar

Vertical secondary navigation for a section (e.g. inside a customer or product area).

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `navStyle` | **`with-back-button`** · `with-header` | `'with-back-button'` | `with-back-button` shows the back pill (`backButtonLabel`, `(backClick)`); `with-header` shows the header card (`headerTitle`, `headerIcon`) |
| `backButtonLabel` | `string` | `'All Customers'` | Back pill at the top (`with-back-button`) |
| `headerTitle` | `string` | `'Products'` | Header card (`with-header`) |
| `headerIcon` | `string` | `'category'` |  |
| `activeItem` | `string` | `''` | Label of the active item |
| `navItems` | `TreeNavItem[]` | `[]` | `{ label, level?, hasChildren?, isExpanded?, children? }[]`, two levels. Clicking a parent toggles it |

### Breadcrumb

`<nav aria-label="Breadcrumb">` with an ordered list.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | `(see source)` | Last item = current page (plain text, `aria-current="page"`). Defaults to a Home › Section sample: always pass your own |
| `size` | `S` 12px · **`M`** 14px · `L` 16px | `'M'` | Chevron 14 / 16 / 18px |

### Footer

Legal footer, `<footer>`, two layouts via `platform`: **`TC`** (default) = `$primary-light` background, `$primary-dark` text, 12px,

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `platform` | `TC` · `WLMP` | `'TC'` |  |
| `tcLinks` | `string[]` | `[...DEFAULT_TC_LINKS]` |  |
| `wlmpMenuLinks` | `string[]` | `[...DEFAULT_WLMP_MENU_LINKS]` |  |
| `tagline` | `string` | `'We provide the tools, resource…` |  |
| `contactEmail` | `string` | `'sales@techdata.com'` |  |
| `copyrightText` | `string` | `'⓪ Tech Data Corporation, 2021 …` |  |

### Modal

Centered dialog with header, scrolling body and a fixed footer with two buttons.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `visible` | `boolean` | `true` | Toggle this, or render conditionally with `@if` / `*ngIf` |
| `size` | **`S`** 640×480 · `M` 640×720 · `L` 1200×560 · `XL` 1400×720 | `'S'` | Fixed pixel size, **not** capped to the viewport (no responsive rules in the library): wider than the screen below 640px |
| `title` | `string` | `'Header Label'` | Title 20px / 600; `subtitle` 14px secondary. `title` defaults to the placeholder `'Header Label'` |
| `subtitle` | `string` | `'Text'` |  |
| `cancelLabel` | `string` | `'Cancel'` | Footer buttons: `secondary` + `primary`, small, 120px wide, 12px apart, end-aligned. `confirmLabel` defaults to `'Confirm'` |
| `confirmLabel` | `string` | `'Confirm'` |  |
| `closeOnOverlayClick` | `boolean` | `false` |  |

### DialogueBox

Confirmation dialog with a status icon. 640px wide.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `visible` | `boolean` | `true` |  |
| `state` | **`Default`** · `Success` · `Warning` · `Error` | `'Default'` | 40px circle in `*.light` with info · check_circle · warning · error icon in `*.dark` (Default: empty blue circle) |
| `size` | `S` 200 · **`M`** 360 · `L` 480 · `XL` 640px tall | `'M'` |  |
| `label` | `string` | `'Label'` | Title, 16px / 500 |
| `description` | `string` | `'Description'` | 14px; defaults to the placeholder `'Description'`: always replace |
| `cancelLabel` | `string` | `'Cancel'` | `'Cancel'`; `confirmLabel` defaults to the placeholder `'Button'`: always set the confirm verb |
| `confirmLabel` | `string` | `'Button'` |  |
| `closeOnOverlayClick` | `boolean` | `false` |  |

### Angular Material pieces commonly used with these (style to match)

Material's default theme here is indigo: override `--mdc-*` / `--mat-*` tokens or component SCSS with token aliases before shipping any of these.

| Need | Angular Material | Styling to match uilib |
| --- | --- | --- |
| Page sub-navigation | `mat-tab-group` + `mat-tab` | `text-transform: none`, 14px / 500, `$text-secondary`; selected `$primary-main` 600; 2px indicator; bottom 1px `$divider` |
| Overflow menu | `mat-menu` + `mat-menu-item` | 14px items, 8px radius panel, card shadow, 20px icons, destructive item in `$error-main` |
| Side panel / filters | `mat-sidenav` (end position) | 400–480px wide, header row with title (20px) + close, footer with Cancel / Apply |
| Pagination | `mat-paginator` | Small, brand blue; not for data grids, `appcore-ag-grid-table` has its own pager |
| Tooltip | `matTooltip` | Required on every icon-only button; short text, sentence case |
| Toast | `MatSnackBar` | Bottom-start, auto-hide 5s, one at a time |
| Accordion | `mat-accordion` + `mat-expansion-panel` | Flat, 1px `$divider` border, 8px radius |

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
