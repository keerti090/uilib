# uilib Patterns: Page Shells and Screen Recipes

> **Read [design.md](design.md) first.** It holds the ten non-negotiable rules, the
> anti-pattern examples and the definition of done. The ones missed most often: library
> components only, token aliases only (no raw hex), one primary action per region, status is
> never color alone, and if nothing in the library fits, name it as a gap rather than
> inventing a component (rule 10). Every prototype ends with a component manifest.

How to assemble foundations and components into whole screens. Spacing values are the `$sp-*` aliases (px in the name).
Every snippet is an Angular standalone component template plus SCSS that starts with `@use 'prototype-tokens' as *;`.

---

## 1. Application shell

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

---

## 2. Card (the basic container)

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

---

## 3. Dashboard

```
Header H3 "Welcome, …"        [Date range ▾] [Currency ▾] Add widgets ▾  Reorder  [Save]
┌KPI┐┌KPI┐┌KPI┐┌KPI┐┌KPI┐        ← 1 / 2 / 3 / 5 columns (base / sm / md / lg)
┌ Widget (1fr) ──────┐┌ Widget (1.4fr) ─────────┐
│ FinOps Analysis    ││ Top 5 by Customer Rev.  │
│ $7,596  badge      ││ [Revenue|Subscriptions] │
│ bars, insights     ││ DescriptionList         │
└────────────────────┘└─────────────────────────┘
┌ Chart card ────────┐┌ Chart card ─────────────┐
```

- Toolbar: `display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: $sp-16`.
  Filters are `appcore-combobox size="sm"`; page actions are `link` buttons + one `primary` small.
- **KPI tile**: a card in row direction, gap 12px: `<app-icon icon="attach_money" size="lg" color="primary" background="primary">`, then
  value (24px / 600), label (14px, `$text-secondary`), trend `app-badge` (`Toned`, `S`; Success / Warning / Error).
- **Widget grid**: `grid-template-columns: 1fr` then `1fr 1.4fr` from `$bp-lg`, `align-items: start`, each column a flex stack with gap 16.
- **Bar list**: label + amount (500) + percent (`$text-secondary`), then a 4px-tall bar (`mat-progress-bar` restyled, or a `div` with 2px radius), track `$bg-hover`, fill `$primary-main`.
- **Insights**: stacked `appcore-alert`, Warning for savings / risk, Information for opportunities. (The alert is always `role="alert"`.)
- **Charts**: series colors `$primary-main`, then `$primitives-colors-others-<name>-dark` (turquoise, orange, purple, green, pink); gridlines
  `$divider`; axis text 12px `$text-secondary`; tooltips white with `$shadow-bottom-default`. No chart library is part of uilib. Placeholder: 1px dashed
  `$divider` box, 8px radius, `$bg-page`, 220px (base) / 280px (md) tall, `role="img"` + `aria-label`.

---

## 4. List / table page

```
app-breadcrumb
appcore-header H1 "Customers"  (subtitle: "128 customers")        [Export] [+ Add customer]
┌ card ──────────────────────────────────────────────────────────┐
│ [🔍 Search customers…]  [Status ▾] [Region ▾]  Clear all   ⚙ ⋮ │ ← filter bar
│ Active filters: (Status: Active ✕) (Region: EMEA ✕)            │
│ ☐ Name ▲        Status     MRR       Renewal     Owner      ⋮  │ ← header row
│ ☐ Techify Inc   ●Active    $1,380    12 Jan 2027  (JC)      ⋮  │
│ …                                                              │
│ 3 selected · [Delete] [Assign]                 ‹ 1 2 3 … 13 ›  │
└────────────────────────────────────────────────────────────────┘
```

- Use `appcore-ag-grid-table` (see [AgGridTable](design-components-display.md#aggridtable)). It brings the header, rows,
  sorting, column filters, column chooser, CSV export, pager and row count, so do not build those again around it.
  Put page actions in `appcore-header`, or in the grid's `customToolbarActions` when they act on the rows.
- First column = object name as a `$primary-main` link (500). Numbers right-aligned (`text-align: end`), tabular figures.
- Status column: `app-badge badgeStyle="Toned" size="S"` or `app-badge-indicator` dot + label.
- Status, avatars and row menus inside grid cells are cell renderer components.
- People: `AppCore-avatar size="XS"` / `appcore-avatar-group size="XS" [max]="3"` (not in `public-api.ts` yet, see design.md).
- Row actions: `more_vert` icon (`appcore-button` icon-only, `type="tertiary"`) → `mat-menu`. Bulk actions appear when rows are selected
  (a selection bar showing "n selected" with `appcore-button`s; `appcore-actionbar` emits no events).
- Filters: column filters (`filter: 'agTextColumnFilter'`) cover most needs. For page-level search or filters, put
  `appcore-input size="small" prefixIconName="search" type="prefix-suffix"` and `appcore-combobox size="sm"` above the grid
  and pass it the filtered `rowData`.
- Active page-level filters: removable chips (`mat-chip-row`, restyled with `$primary-light` fill). uilib has no removable chip: list it under `gaps`.
- Pagination: `[pagination]="true"`. Do not add `mat-paginator`.
- Mobile (< `$bp-md`): turn each row into a stacked card (name + status badge on the first line, `appcore-description-list size="S"` below).

---

## 5. Detail page

```
app-breadcrumb  Customers › Techify Inc
appcore-header H1 Techify Inc  (Active)           [Edit] [Actions ▾] [+ New order]
    Customer since 2021 · ID CUS-00412
┌ Summary band: appcore-description-list layout="horizontal" itemType="Vertical" ┐
│ MRR $1,380 │ Subscriptions 6 │ Renewal 12 Jan 2027 │ Owner (JC) Jane Cooper     │
└───────────────────────────────────────────────────────────────────────────────┘
Tabs (mat-tab-group): Overview | Subscriptions | Orders | Invoices | Contacts | Activity
┌ main (2fr) ─────────────────────┐┌ aside (1fr) ───────────────┐
│ cards / tables for the tab       ││ Details (DescriptionList)  │
│                                  ││ Contacts (Avatar + name)   │
└──────────────────────────────────┘└────────────────────────────┘
```

- `appcore-header type="H1"` with the status `app-badge` in the `badge1` slot (`[showBadge1]="true"`) and actions in `buttonSet`:
  one primary, one or two secondary, overflow in a "More" `mat-menu`. Navigation back is the breadcrumb (the header's back button has no output).
- Grid: `grid-template-columns: 1fr` then `2fr 1fr` from `$bp-lg`, gap 16.
- Activity / history: vertical list with 12px date caption, 14px text, `AppCore-avatar size="S"`.

---

## 6. Create / edit form

- Single column, `max-width: 720px`, inside a `.card` with `padding: $sp-24`. Wider forms: two columns from `$bp-md`
  (`grid-template-columns: 1fr 1fr`, gap 16), with full-width rows for long fields.
- Group fields into sections with `appcore-header type="H3" [showBackIcon]="false"` + optional subtitle, 32px between sections, 16px between fields.
- Field types per the "Choosing an input" table in [design-components-inputs.md](design-components-inputs.md).
- Footer: Cancel (`secondary`) + Save (`primary`), bottom-end; on long forms make it a sticky bar
  (white, top 1px `$divider`, 12px × 16px padding).
- On submit with errors: `appcore-alert type="Error"` at the top listing the problems, move focus to it (`tabindex="-1"` + `.focus()`), each field shows its own error.
- Unsaved changes: `appcore-dialogue-box state="Warning"` "Discard changes?" with "Keep editing" / "Discard".
- Success: navigate back and show a `MatSnackBar` and/or `appcore-alert type="Success"` ("Customer created").

---

## 7. Multi-step flow (wizard)

```
appcore-header H1 "New order"
app-progress-stepper (horizontal): ✓ Customer — ● Products — 3 Billing — 4 Review
┌ card: current step form ────────────────────────────────┐
└──────────────────────────────────────────────────────────┘
[Cancel]                                   [Back] [Continue]
```

- 3–6 steps; the last step is always Review (`appcore-description-list` per section with "Edit" link buttons).
- Continue is `primary`; Back is `secondary`; Cancel is `tertiary` at the start side.
- Steps with errors use the `error` state; skipped optional steps use `partially-done`.
- On narrow screens, use the vertical stepper above the form or show "Step 2 of 4" text with a `mat-progress-bar`.

---

## 8. Settings page

- `app-side-nav-bar navStyle="with-header"` (or vertical `mat-tab-group`) listing settings groups; content on the right.
- Each group is a `.card` with an `appcore-header H3` and rows: label + description on the start side, control on the end side
  (`appcore-toggle`, `appcore-combobox size="sm"`, or a `link` button "Change"), 16px vertical padding, 1px dividers.
- Toggles apply instantly and confirm with a `MatSnackBar`; other edits use an explicit Save.

---

## 9. Auth pages (login, signup)

```
┌ header: white, bottom divider, 24px / 16px padding — wordmark "StreamOne Ion" ──────┐
│                                                                                 │
│                ┌ card max-width 420, padding 24, center shadow ┐                │
│                │ appcore-header H3 "Login to Stream ION"       │                │
│                │            subtitle "Welcome back"            │                │
│                │ [appcore-alert Error, dismissible] (if needed)│                │
│                │ Email      [                 ]                │                │
│                │ Password   [                 ]                │                │
│                │                                   [ Login ]   │                │
│                └───────────────────────────────────────────────┘                │
│                 Don't have an account? Sign Up (link, 600)                       │
└ app-footer ─────────────────────────────────────────────────────────────────────┘
```

- Form gap 16, margin-top 24 below the header. Submit `appcore-button type="primary" size="medium" nativeType="submit"`, end-aligned.
- Native `autocomplete` (`email`, `current-password`, `new-password`) cannot be set on `appcore-input` (it has no such input): list it under `gaps`, or use a Material
  `mat-form-field` + `matInput` restyled with tokens, which rule 1 allows for auth pages. Show / hide password via `suffixIconName`.
- The card here uses `box-shadow: $shadow-center-default`.

---

## 10. States every screen needs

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

---

## 11. Responsive rules

- Design mobile-first; check 360, 768, 1280 and 1600px.
- Toolbars wrap (`flex-wrap: wrap`) instead of overflowing; on narrow screens move secondary actions into a "More" menu.
- Grids collapse: 5 → 3 → 2 → 1 KPI columns; 2-column widgets → 1 below `$bp-lg`.
- Tables become stacked cards below `$bp-md`, or scroll horizontally inside the card with the first column sticky.
- Modals: `appcore-modal` and `appcore-dialogue-box` have fixed pixel sizes (S = 640px wide) and no viewport cap: they overflow below 640px. Check 360px and list it under `gaps` if the screen must work on phones.
- Touch targets at least 40×40px on narrow screens (use `size="medium"` buttons); keep 8px between adjacent targets.
- The library SCSS contains no `@media` rules, so no component adapts to screen width by itself (nav bar, modal, pickers). Responsive behaviour is your layout's job; check 360px and list overflow under `gaps`.
