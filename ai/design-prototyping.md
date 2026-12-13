# Building uilib Prototypes

> **Read [design.md](design.md) first.** It holds the ten non-negotiable rules, the
> anti-pattern examples and the definition of done. The ones missed most often: library
> components only, token aliases only (no raw hex), one primary action per region, status is
> never color alone, and if nothing in the library fits, name it as a gap rather than
> inventing a component (rule 10). Every prototype ends with a component manifest.

Two ways to build a prototype, a prompt template for AI tools, and the review checklist.

| Route | Use when | Fidelity |
| --- | --- | --- |
| **A. Angular standalone component** (in this repo, shown in Storybook) | You can run `npm run storybook` here | Exact: real components |
| **B. Plain HTML / CSS** | The tool only outputs a single HTML file (design tools, AI canvases, quick share) | Close: hand-styled from tokens |

Prefer route A. Use route B only for throwaway concepts; label it as such.

---

## A. Angular standalone component

### Where the files go

```text
src/stories/prototypes/<name>/
  screen.component.ts      standalone component; imports the uilib classes it uses
  screen.component.html    template
  screen.component.scss    starts with  @use 'prototype-tokens' as *;
  screen.stories.ts        Storybook story that renders the screen
  manifest.json            component manifest (see design.md)
```

Run `npm run storybook`; the a11y addon checks the screen as you go. Fonts: Material Symbols is already linked in
`.storybook/preview-head.html`; **Inter is not loaded anywhere**, so add this line to that file (and to the host page
of any real app):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" />
```

### Starter screen

```ts
// screen.component.ts
import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { ButtonComponent, BadgeComponent, HeaderComponent, IconComponent, NavBarComponent, FooterComponent } from '../../../../projects/uilib/src/public-api';

@Component({
  selector: 'proto-dashboard',
  standalone: true,
  imports: [NgFor, ButtonComponent, BadgeComponent, HeaderComponent, IconComponent, NavBarComponent, FooterComponent],
  templateUrl: './screen.component.html',
  styleUrl: './screen.component.scss',
})
export class ScreenComponent {
  navItems = ['Dashboard', 'Customers', 'Subscriptions', 'Orders', 'Quotes', 'Billing', 'Reports', 'Support'];
  activeNav = 'Dashboard';
  kpis = [
    { icon: 'attach_money', value: '$7,596', label: 'Monthly Revenue', trend: '+8.4%', type: 'Success' },
    { icon: 'group', value: '8', label: 'Active Customers', trend: '+6.8%', type: 'Success' },
    { icon: 'autorenew', value: '6', label: 'Renewals (60 days)', trend: 'Due soon', type: 'Warning' },
  ];
}
```

```html
<!-- screen.component.html -->
<div class="shell">
  <app-nav-bar [navItems]="navItems" [activeItem]="activeNav" (navItemClick)="activeNav = $event" userName="Jane Cooper" searchPlaceholder="Search product, customer etc."></app-nav-bar>
  <main class="page">
    <div class="page-head">
      <h1 class="sr-only">Dashboard</h1>
      <appcore-header type="H1" title="Dashboard" subtitle="Your business at a glance" [showBackIcon]="false" [showButtonSet]="true">
        <div buttonSet>
          <appcore-button label="Export" type="secondary" size="small" [showLeftIcon]="true" leftIconName="download"></appcore-button>
          <appcore-button label="Add customer" type="primary" size="small" [showLeftIcon]="true" leftIconName="add"></appcore-button>
        </div>
      </appcore-header>
    </div>
    <section class="kpis" aria-label="Key metrics">
      <article class="card kpi" *ngFor="let k of kpis">
        <app-icon [icon]="k.icon" size="lg" color="primary" background="primary"></app-icon>
        <div class="kpi-text">
          <span class="kpi-value">{{ k.value }}</span>
          <span class="kpi-label">{{ k.label }}</span>
          <app-badge [label]="k.trend" [type]="k.type" badgeStyle="Toned"></app-badge>
        </div>
      </article>
    </section>
  </main>
  <app-footer></app-footer>
</div>
```

```scss
// screen.component.scss
@use 'prototype-tokens' as *;

.shell { min-height: 100dvh; display: flex; flex-direction: column; background: $bg-page; }
.page { flex: 1; box-sizing: border-box; width: 100%; max-width: $content-max; margin-inline: auto; padding: $sp-16; display: flex; flex-direction: column; gap: $sp-16; }
.kpis { display: grid; gap: $sp-16; grid-template-columns: 1fr; @include up($bp-sm) { grid-template-columns: repeat(2, 1fr); } @include up($bp-md) { grid-template-columns: repeat(3, 1fr); } }
.card { background: $bg-paper; border-radius: $radius; box-shadow: $shadow-card; padding: $sp-20; min-width: 0; }
.kpi { display: flex; align-items: center; gap: $sp-12; }
.kpi-text { display: flex; flex-direction: column; align-items: flex-start; gap: $sp-4; min-width: 0; }
.kpi-value { font-size: 1.5rem; font-weight: 600; line-height: 1.2; color: $text-primary; }
.kpi-label { color: $text-secondary; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
```

The Storybook story renders it with `moduleMetadata({ imports: [ScreenComponent] })` and
`render: () => ({ template: '<proto-dashboard></proto-dashboard>' })`.

### Code rules for prototypes

- Import library classes from the library's `public-api` and add them to the component `imports`. `AvatarComponent` and
  `AvatarGroupComponent` are not exported there; import them by file path under `projects/uilib/src/lib/avatar/`.
- Template selectors and inputs are copied from the component files; `strictTemplates` is on, so a wrong input name
  or a string where a union type is expected is a compile error.
- Style your own markup with SCSS and the aliases in `prototype-tokens`. No raw hex, no `::ng-deep` into library components,
  no Tailwind or Bootstrap.
- Layout and missing pieces: plain semantic elements styled with tokens, or Angular Material (`mat-table`, `mat-tab-group`,
  `matTooltip`, `mat-menu`, `mat-paginator`, `MatSnackBar`). Do not use Material for anything uilib already wraps.
- Keep mock data in a constant on the component class (or `mock-data.ts`); use the sample content in
  [design-accessibility-content.md](design-accessibility-content.md).
- Make interactions real enough to test: class fields for filters, tabs, selection, dialogs and form validation
  (use `[(value)]` only when the component has both `value` and `valueChange`).
- Simulate latency for loading states with `setTimeout` (600–1200ms) behind a toggle.

---

## B. Plain HTML / CSS fallback

Load Inter (above) and Material Symbols, then paste these variables and base classes. They reproduce the theme closely enough
for concept work. Follow the **design intent** values (8px radius everywhere, pill badges).

```css
:root {
  --font: "Inter", "Roboto", "Helvetica Neue", sans-serif;
  --primary: #0C558C; --primary-hover: #0C5082; --primary-pressed: #0E3F65; --primary-tint: #E7EEF3; --primary-tint-2: #CEDDE8;
  --error: #D2222D; --error-dark: #A01A22; --error-tint: #FFEEEF;
  --success: #238823; --success-dark: #155215; --success-tint: #EEFFEE;
  --warning: #FFBF00; --warning-dark: #997300; --warning-tint: #FFF7E0;
  --text: #111111; --text-2: #525252; --text-disabled: #A3A3A3;
  --border: #CCCCCC; --border-strong: #7A7A7A;
  --bg: #F5F5F5; --surface: #FFFFFF; --hover: #EBEBEB;
  --focus: #007BFF; --scrim: rgba(17, 17, 17, 0.6);
  --radius: 8px; --radius-sm: 4px;
  --shadow-card: 0 4px 12px 1px rgba(0, 0, 0, 0.10);
  --shadow-float: 0 4px 24px 2px rgba(0, 0, 0, 0.08);
  --shadow-drop: 0 8px 24px 2px rgba(0, 0, 0, 0.08);
}
* { box-sizing: border-box; }
body { margin: 0; font: 400 14px/20px var(--font); color: var(--text); background: var(--bg); }
:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
h1 { font: 600 24px/32px var(--font); margin: 0; }
h2 { font: 600 20px/28px var(--font); margin: 0; }
h3 { font: 600 16px/22px var(--font); margin: 0; }
h4 { font: 600 14px/20px var(--font); margin: 0; }
.subtitle { color: var(--text-2); font-size: 14px; margin: 0; }
.overline { font: 600 12px/18px var(--font); letter-spacing: .04em; text-transform: uppercase; color: var(--text-2); }
.icon { font-family: "Material Symbols Rounded"; font-size: 20px; line-height: 1; vertical-align: middle; }

/* App bar */
.appbar { background: var(--primary); color: #fff; min-height: 56px; display: flex; align-items: center; gap: 16px; padding: 0 16px; }
.appbar .brand { font-weight: 700; font-size: 18px; }
.appbar .search { margin-inline-start: auto; min-width: 240px; padding: 6px 12px; border-radius: var(--radius); background: rgba(255,255,255,.15); color: #fff; border: 0; text-align: start; }
.navrow { background: var(--surface); border-bottom: 1px solid var(--border); display: flex; padding: 0 8px; overflow-x: auto; }
.navrow a { padding: 10px 12px; color: var(--text-2); font-weight: 500; text-decoration: none; border-bottom: 2px solid transparent; white-space: nowrap; }
.navrow a[aria-current="page"] { color: var(--primary); font-weight: 600; border-bottom-color: var(--primary); }

/* Layout */
.main { max-width: 1600px; margin: 0 auto; padding: 16px; display: flex; flex-direction: column; gap: 16px; }
.card { background: var(--surface); border-radius: var(--radius); box-shadow: var(--shadow-card); padding: 20px; display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.grid-kpi { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }

/* Buttons: .btn + one of .primary .secondary .tertiary .toned .link; sizes .sm .md (default large) */
.btn { font: 500 15px/26px var(--font); padding: 8px 22px; border-radius: var(--radius); border: 1px solid transparent; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; background: none; color: var(--primary); }
.btn.md { font-size: 14px; line-height: 24px; padding: 6px 16px; }
.btn.sm { font-size: 13px; line-height: 22px; padding: 4px 10px; }
.btn.primary { background: var(--primary); color: #fff; }
.btn.primary:hover { background: var(--primary-hover); } .btn.primary:active { background: var(--primary-pressed); }
.btn.secondary { border-color: var(--primary); }
.btn.tertiary:hover, .btn.secondary:hover { background: rgba(12, 85, 140, .04); }
.btn.toned { background: var(--primary-tint); }
.btn.link { text-decoration: underline; padding-inline: 4px; }
.btn.danger { background: var(--error); color: #fff; }
.btn:disabled { background: var(--bg); color: var(--text-disabled); border-color: transparent; cursor: not-allowed; }

/* Fields */
.field { display: flex; flex-direction: column; gap: 4px; }
.field label { font-size: 14px; }
.field .req { color: var(--error); }
.input { height: 40px; padding: 0 14px; font: inherit; border: 1px solid var(--border-strong); border-radius: var(--radius); background: var(--surface); }
.input:hover { border-color: var(--text); }
.input:focus { outline: none; border: 2px solid var(--primary); padding: 0 13px; }
.input[aria-invalid="true"] { border-color: var(--error); }
.help { font-size: 12px; line-height: 18px; color: var(--text-2); }
.help.error { color: var(--error); }

/* Badges: .badge + .success .warning .error .info; style modifiers .toned .solid (default outlined) */
.badge { display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 8px; border-radius: 80px; font: 500 12px/1 var(--font); border: 1px solid var(--primary-pressed); color: var(--primary-pressed); background: var(--surface); }
.badge.toned { border-color: transparent; background: var(--primary-tint); }
.badge.success { color: var(--success-dark); border-color: var(--success-dark); } .badge.success.toned { background: var(--success-tint); border-color: transparent; }
.badge.error { color: var(--error-dark); border-color: var(--error-dark); } .badge.error.toned { background: var(--error-tint); border-color: transparent; }
.badge.warning { color: var(--text); border-color: var(--warning-dark); } .badge.warning.toned { background: var(--warning-tint); border-color: transparent; }

/* Alert / banner */
.alert { display: flex; gap: 12px; padding: 6px 16px; border-radius: var(--radius); background: var(--primary-tint); color: var(--primary-pressed); }
.alert.warning { background: var(--warning-tint); color: var(--text); } .alert.error { background: var(--error-tint); color: var(--error-dark); } .alert.success { background: var(--success-tint); color: var(--success-dark); }
.banner { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-inline-start: 4px solid var(--primary); background: var(--primary-tint); }

/* KPI icon tile, table, dialog, footer */
.tile { width: 48px; height: 48px; border-radius: var(--radius); background: var(--primary-tint); color: var(--primary); display: grid; place-items: center; }
.tile .icon { font-size: 24px; }
table { width: 100%; border-collapse: collapse; }
th { text-align: start; font-weight: 600; background: var(--bg); padding: 12px 16px; border-bottom: 1px solid var(--border); }
td { padding: 14px 16px; border-bottom: 1px solid var(--border); }
tr:hover td { background: var(--hover); }
td.num, th.num { text-align: end; font-variant-numeric: tabular-nums; }
.scrim { position: fixed; inset: 0; background: var(--scrim); display: grid; place-items: center; }
.dialog { width: min(640px, calc(100vw - 32px)); background: var(--surface); border-radius: var(--radius); display: flex; flex-direction: column; }
.dialog header { padding: 12px 16px 8px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; }
.dialog .body { padding: 12px 16px; }
.dialog footer { padding: 16px 12px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end; gap: 12px; }
.dialog footer .btn { width: 120px; justify-content: center; }
.footer { background: var(--primary-tint); color: var(--primary-pressed); font-size: 12px; padding: 12px 24px; display: flex; flex-wrap: wrap; gap: 4px 12px; }
.footer a { color: inherit; text-decoration: none; } .footer a:hover { text-decoration: underline; }
```

Markup conventions: real `<button>` / `<a>` / `<label for>`; `<header>`, `<nav>`, `<main>`, `<footer>`
landmarks; `aria-current="page"` on the active nav link; `role="dialog" aria-modal="true" aria-labelledby` on dialogs;
icons as `<span class="icon" aria-hidden="true">search</span>`.

---

## Prompt template for AI prototyping tools

Copy, fill in the brackets, and attach `design.md`, `design-foundations.md`, `design-patterns.md`,
`design-accessibility-content.md`, this file, and the component files you need.

```text
Build a [clickable prototype / single screen] of [screen or flow name] for [user role] who needs to
[job to be done].

Design system: uilib, as described in the attached design*.md files. Follow them exactly:
- Route: [A: Angular standalone component using the uilib classes | B: single HTML file with the CSS fallback].
- Use the library components listed in design.md; Angular Material for anything not wrapped. No raw hex colors.
- Page shell: app-nav-bar (active item "[item]") + main (max 1600px) + Footer.
- Layout pattern: [dashboard | list/table | detail | form | wizard | settings | auth] from design-patterns.md.

Content:
- [Key sections, in order]
- [Primary action] is the only primary button.
- Use realistic data from the sample content section ([n] rows, include one very long name).

States to include (switchable with a small floating "State" control):
- [default, loading, empty, error, success, permission denied]

Interactions:
- [filters update the table, row click opens detail, dialog confirms delete, form validates on blur …]

Must pass: WCAG 2.2 AA, keyboard-only use, 360px and 1600px widths, the checklist in design-prototyping.md.
```

---

## Review checklist

**Foundations**
- [ ] Only palette / token colors; blue used for interaction and selection only.
- [ ] Type sizes from the scale (`type(...)` mixin); page title 24px, card titles 14px / 600; nothing under 12px.
- [ ] Spacing on the 4 / 8 / 12 / 16 / 24 / 32px scale; cards 20px padding, 16px gaps.
- [ ] 8px corners; card shadow `$shadow-card`; page background `#F5F5F5`.

**Components**
- [ ] Library components used wherever one exists, with uilib input names.
- [ ] One primary button per region; button labels are verbs.
- [ ] Badges use consistent status mapping; warning text is never yellow.
- [ ] Every icon-only button has an accessible name and a tooltip.

**Layout**
- [ ] Shell: NavBar → (Banner) → main → Footer; footer stays at the bottom on short pages.
- [ ] Works at 360 / 768 / 1280 / 1600px; toolbars wrap; grids collapse; no page-level horizontal scroll.
- [ ] Text containers have `min-width: 0`; long names wrap or ellipsize with a tooltip.

**States**
- [ ] Loading, empty, no-results, error, success and disabled states designed for each data region.
- [ ] Destructive actions confirmed with a DialogueBox naming the object.

**Accessibility and content**
- [ ] Keyboard-only walkthrough completes the main task; focus always visible and logical.
- [ ] One `h1`; headings in order; landmarks present; sections labelled.
- [ ] Text contrast 4.5:1; status not conveyed by color alone.
- [ ] Copy follows the writing rules; sentence case; realistic domain data.
- [ ] Layout uses logical (start / end) properties; works with `dir="rtl"`.
