# uilib Accessibility, Internationalization and Content

> **Read [design.md](design.md) first.** It holds the ten non-negotiable rules, the
> anti-pattern examples and the definition of done. The ones missed most often: library
> components only, token aliases only (no raw hex), one primary action per region, status is
> never color alone, and if nothing in the library fits, name it as a gap rather than
> inventing a component (rule 10). Every prototype ends with a component manifest.

Target: **WCAG 2.2 AA**. Prototypes should meet this bar so usability tests are valid. Library components do **not** yet meet all of it
(see the gaps below and in [design.md](design.md)); the prototype's own markup and SCSS must cover what they miss.

---

## 1. Accessibility rules

### Perceivable

- **Text contrast** at least 4.5:1 (3:1 for 18px+ / 14px+ bold). Safe text colors on white: `$text-primary`,
  `$text-secondary`, `$primary-main`, `$primary-dark`, `$error-main`, `$success-main`, all `*-dark` shades.
  Not safe for text: `$gray-70` and lighter, `$warning-*` (all) on white for small text.
- **Non-text contrast** at least 3:1 for borders of inputs, focus rings and meaningful icons (`$gray-70` borders pass).
- **Color is never the only signal.** Status badges have words; errors have text and an icon; selected tabs have a border and weight; chart series also differ by label or pattern.
- **Images and icons**: decorative icons use `<app-icon>` without `alt`; meaningful ones get `[alt]`. Charts get
  `role="img"` and an `aria-label` summarising the trend, plus a data table or text summary nearby.
- **Text resize** to 200% without loss; use the rem-based `type(...)` mixin and `$sp-*` tokens; avoid fixed heights on text containers.
- **Reflow** at 320px width without horizontal page scrolling (tables may scroll inside their card).

### Operable

- **Keyboard**: everything clickable is a real `button` / `a` / form control (library components render real buttons; never put `(click)` on a `div`).
  Tab order follows the visual order. No keyboard traps except inside open modal dialogs.
- **Focus visible**: 2px `$focus` outline, 2px offset: use `@include focus-ring` on your own interactive elements. Never remove it.
- **Focus management**: `appcore-modal` and `appcore-dialogue-box` have **no focus trap, no Escape handling and no focus return**: move focus into the dialog
  after opening, handle `(keydown.escape)`, and refocus the trigger on close in your component. After
  form submit with errors, focus the error summary. After deleting a row, focus the next row or the table heading.
- **Target size**: at least 24×24px (WCAG 2.2), 40×40px preferred on touch. Check small icon buttons in the rendered story.
- **No time limits / motion**: the library has no `prefers-reduced-motion` rule, so add `@media (prefers-reduced-motion: reduce)` to your own animations; no auto-advancing carousels; toasts that contain
  actions must not auto-hide.
- **Keyboard patterns** provided by components:

| Component | Keys |
| --- | --- |
| Button, Toggle, Checkbox | Space / Enter |
| RadioButtonGroup | `role="radiogroup"` wrapper around native radios: arrow keys move, Tab enters / leaves |
| Combobox | `role="combobox"` with `role="listbox"` / `option`; Escape closes; verify arrow-key behaviour in the story before relying on it |
| NumericStepper | Arrow Up / Down step the value |
| Input | `(enter)` and `(keydown)` outputs |
| TreeView | `role="tree"`, items expose `aria-selected`; click selects, chevron toggles |
| NavBar search | Escape closes the search; Enter emits `searchSubmit` |

### Understandable

- **Visible labels** on every field (placeholder is not a label). Icon-only buttons need an accessible name
  that includes the object: "More options: FinOps Analysis", "Delete invoice INV-2041".
- **Headings** form an outline: one `h1` per page; card titles `h2`. `appcore-header` renders its title in a `<span>` (no heading), so add a visually hidden
  `<h1>` / `<h2>` (a `.sr-only` class in your SCSS) for the real outline.
- **Landmarks**: `header` `nav` (NavBar, Breadcrumb, SideNavBar), `main`, `footer`; set them on your own wrapper elements and check what the library components render.
  Give repeated `section`s an `aria-label` ("Key metrics", "Widgets").
- **Library labels are English-only.** Close / Clear / Increment style `aria-label`s are hard-coded in templates with no input to change them; list this under `gaps` for translated screens.
- **Errors** say what happened and how to fix it, next to the field and in a summary for long forms.
- **Consistent**: same action, same label and icon everywhere.

### Robust

- Live regions: `appcore-alert` and banners always render `role="alert"`, even for Info / Success, so use them sparingly
  for non-urgent messages (put calm status text in your own `role="status"` element). `appcore-inline-loader-with-text` takes a `label`;
  wrap other loaders in an element with `role="status"` and a text alternative.
- Current page / item: `aria-current="page"` (set it yourself on the active nav item; check the story output). Expanded state: `aria-expanded` for your own disclosure widgets.
- Windows High Contrast (forced colors): the library has no `forced-colors` rules; add `@media (forced-colors: active)` borders to your own surfaces and never rely on background color alone for shape.

---

## 2. RTL and internationalization

- Use logical properties in your SCSS: `margin-inline-start`, `padding-inline-end`, `border-inline-start`, `inset-inline-end`,
  `text-align: start | end`. Never `left` / `right` for layout. Library component SCSS still uses physical `left` / `right`, so library components will not mirror.
- Directional icons (`arrow_back`, `chevron_left` / `chevron_right`) mirror in RTL; non-directional icons do not.
- Set `dir="rtl"` on `<html>` to test your own layout.
- Allow 30–40% text expansion (German, French): no fixed-width buttons except dialog footers (120px, which wrap); let toolbars wrap.
- All user-facing strings inside reusable components are `@Input()`s or Angular `i18n` / a translation pipe in the page; the library's own hard-coded labels are a known gap.
- Format with Angular pipes (`currency`, `date`, `number`) or `Intl`.
  Never concatenate translated fragments; use full sentences with placeholders.
- Date display: `12 Jan 2027` (unambiguous) in tables; `Jan 2027` for months; ISO in exports.
- Currency: symbol + amount with grouping (`$1,380`), currency code when mixed (`1,380 USD`). Negative: `−$135`.

---

## 3. Voice and tone

The product serves resellers, partners and admins managing cloud subscriptions and billing.

- **Clear**: plain words, no jargon unless the user uses it (MRR, SKU, renewal are fine for this audience).
- **Concise**: front-load the key information; one idea per sentence.
- **Helpful**: say what to do next, especially in errors and empty states.
- **Neutral and calm**: no exclamation marks in errors, no blame ("We couldn't save…", not "You failed to…").
- **Specific**: numbers and names over adjectives ("3 licenses unused for 30+ days", not "Some licenses are unused").

---

## 4. Writing rules

| Element | Rule | Example |
| --- | --- | --- |
| Page title | Noun, sentence case | "Customer invoices" |
| Card title | Noun phrase; subtitle gives scope / period | "Daily Revenue" / "Last 30 days" |
| Button | Verb + object, sentence case, ≤ 3 words | "Add customer", "Save dashboard", "View report" |
| Link button | Where it goes | "View all orders" |
| Field label | Noun, no colon | "Company name" |
| Placeholder | Example format, not an instruction | "e.g. Techify Inc", "name@company.com" |
| Helper text | Constraint or why we ask | "Used on invoices" |
| Error (field) | What's wrong + how to fix | "Enter an email address in the format name@company.com" |
| Badge | 1–2 words, state not action | "Active", "Due soon", "Overdue" |
| Toggle label | The setting | "Auto-renew subscriptions" |
| Empty state | What's here + how to start | "No orders yet. Orders you place for customers appear here." + "New order" |
| Confirmation title | Question naming the object | "Delete invoice INV-2041?" |
| Confirmation body | Consequence | "This can't be undone. The customer will no longer see this invoice." |
| Confirm button | Repeat the verb | "Delete" (never "OK" / "Yes") |
| Success toast | Past tense, object | "Invoice sent to Techify Inc" |
| Tooltip | Name of the action, ≤ 5 words | "Filter results" |

Capitalization: sentence case everywhere except proper nouns and product names (Microsoft 365, StreamOne Ion).
Uppercase only for `h5` overline section labels (via CSS, not typed in caps).

Numbers: digits for all numbers in UI ("3 customers"); `+8.4%` with sign for trends; ranges with an en dash
("1–25 of 312"); abbreviate large values in KPIs only ($1.2M) and show the full value in a tooltip.

Time: relative for recent ("5 min ago", "Yesterday"), absolute after 7 days ("12 Jan 2027"); show timezone for scheduled actions.

---

## 5. Domain vocabulary (use consistently)

| Use | Avoid |
| --- | --- |
| Customer | Client, account (unless it's a cloud account) |
| Subscription | Plan, contract |
| License / seat | User slot |
| Renewal | Re-up |
| Order, Quote, Invoice | PO (unless that is the field) |
| Partner, Reseller | Vendor |
| Marketplace | Store, shop |
| Monthly recurring revenue (MRR) | Monthly income |
| Product | SKU (in UI copy), item |

---

## 6. Sample content for prototypes

Customers: Techify Inc, Nova Digital, CloudBase Corp, DataSync Ltd, Apex Solutions, Brightline Health,
Northwind Logistics, Helios Energy GmbH, Sakura Retail KK, Contoso Pharmaceuticals International Ltd (long name).

Products: Microsoft 365 Business Basic, Microsoft 365 Business Standard, Microsoft 365 Business Premium,
Teams Essentials, Azure Plan, Dynamics 365 Sales, Adobe Acrobat Pro, Google Workspace Business Starter.

People: Jane Cooper, Wade Warren, Esther Howard, Cameron Williamson, Brooklyn Simmons, Leslie Alexander,
Guy Hawkins, Kristin Watson, Robert Fox, Jacob Jones.

KPIs: Monthly Revenue $7,596 (+8.4%), Active Subscriptions 6 (+1 this month), Active Customers 8 (+6.8%),
Renewals (60 days) 6 (Due soon), At-Risk Subscriptions 2 (Needs attention).

IDs: CUS-00412, SUB-10233, ORD-58821, QUO-3302, INV-2041. Dates: within the last / next 12 months.
