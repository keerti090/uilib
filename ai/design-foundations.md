# uilib Foundations

> **Read [design.md](design.md) first.** It holds the ten non-negotiable rules, the
> anti-pattern examples and the definition of done. The ones missed most often: library
> components only, token aliases only (no raw hex), one primary action per region, status is
> never color alone, and if nothing in the library fits, name it as a gap rather than
> inventing a component (rule 10). Every prototype ends with a component manifest.

Tokens, scales and global styles. Source: `projects/uilib/src/styles/_primitives.scss`, `_colors.scss`, `_numbers.scss`,
`_typography.scss` and `styles.scss`. Everything is an **SCSS variable**; there are no CSS custom properties and no Tailwind.

How to reference a token, from best to last resort:

1. **Alias** from `projects/uilib/src/styles/_prototype-tokens.scss` (`uilib/styles` in the package): `@use 'prototype-tokens' as *;` then `color: $text-secondary`, `background: $primary-light`,
   `border-color: $divider`, `padding: $sp-16`, `@include type($typography-label-sm)`, `@include focus-ring`.
   Each alias points at a real library token (the checker verifies this).
2. **Library token** (full name), when no alias exists: `$color-tokens-surface-primary-hover`, `$primitives-colors-others-pink-dark`.
   The alias partial re-exports all four token files, so these work after the same `@use`.
3. Never a literal `#hex`, `rgb()` or an off-scale `px` in prototype code.

---

## 1. Color

### 1.1 Roles (aliases) and their tokens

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

### 1.2 Neutral scale (`$gray-*`)

| Alias | Library token | Hex | Typical use |
| --- | --- | --- | --- |
| `$bg-paper` | `$primitives-colors-neutral-white` | #FFFFFF | Surfaces |
| `$gray-30` | `$primitives-colors-neutral-gray-30` | #F5F5F5 | Page bg, disabled fill, overflow avatar, ActionBar kebab bg |
| `$gray-40` | `$primitives-colors-neutral-gray-40` | #EBEBEB | Hover on white |
| `$gray-50` | `$primitives-colors-neutral-gray-50` | #CCCCCC | Light dividers, stepper connector lines |
| `$gray-60` | `$primitives-colors-neutral-gray-60` | #A3A3A3 | Disabled text / icons, not-done step border |
| `$gray-70` | `$primitives-colors-neutral-gray-70` | #7A7A7A | Input borders, dark dividers (not for body text) |
| `$gray-80` | `$primitives-colors-neutral-gray-80` | #525252 | Secondary text |
| `$gray-90` | `$primitives-colors-neutral-gray-90` | #3D3D3D | Body text alternative, tree item text |
| `$gray-100` | `$primitives-colors-neutral-gray-100` | #252525 | Dark surfaces, default avatar bg |
| `$text-primary` | `$primitives-colors-neutral-black` | #111111 | Primary text |

### 1.3 Accent colors (`others`): avatars, categories, charts

Library tokens `$primitives-colors-others-<name>-dark` and `-light`:

| Name | Dark | Light |
| --- | --- | --- |
| `blue` | #1724B9 | #E7EFFF |
| `green` | #00BD72 | #EBFAF4 |
| `orange` | #F38416 | #FEF5EC |
| `pink` | #F34971 | #FEF0F4 |
| `purple` | #6239A9 | #E7DAFB |
| `turquoise` | #0FBBE6 | #ECFAFD |
| `yellow` | #F3C40B | #FEFAEB |

Orange, pink, turquoise and yellow dark shades need **black text** for contrast; blue, purple, green use white
(as `AppCore-avatar` does). For charts, use the dark shades as series colors and the light shades as fills.

### 1.4 Other fixed colors

| Name | Token | Value | Use |
| --- | --- | --- | --- |
| Focus ring | `$focus` | `#007BFF` | 2px solid outline, 2px offset, on every focusable element (`@include focus-ring`) |
| Overlay (light / dark) | `appcore-overlay` `type` | rgba(17,17,17,0.4) / 0.7 | Dim behind custom panels; Modal backdrop is 0.6 |
| Hyperlink unopened | `$primitives-colors-hyperlink-hyperlink-unopened` | #0000FF | Legacy inline links (prefer `$primary-main`) |
| Hyperlink opened | `$primitives-colors-hyperlink-hyperlink-opened` | #800080 | Visited legacy links |
| Secondary orange 60 | `$primitives-colors-secondary-orange-60-secondary-color` | #FB9500 | Marketing accents only |
| Tertiary cyan 10 | `$primitives-colors-tertiary-cyan-10` | #24B9D5 | Marketing accents only |

### 1.5 Full primary blue ramp

Library tokens `$primitives-colors-primary-blue-N`:

| Step | Hex | Step | Hex |
| --- | --- | --- | --- |
| 10 | #E7EEF3 | 60 (brand, `…-blue-60-primary-color`) | #0C558C |
| 20 | #CEDDE8 | 70 | #0C5082 |
| 30 | #6D99BA | 80 | #0E3F65 |
| 40 | #467EA8 | 90 | #0F293D |
| 50 | #33709E | 100 | #101F2A |

Status ramps (`$primitives-colors-<status>-<status>[-N]`; steps 0 / 25 / 50 / default / 75 / 100):

- Error: #FFEEEF / #FFDADC / #DD575F / #D2222D / #B01D26 / #A01A22
- Success: #EEFFEE / #D2F4D2 / #58A558 / #238823 / #1B671B / #155215
- Warning: #FFF7E0 / #FFF2CC / #FFCE3D / #FFBF00 / #C29100 / #997300

### 1.6 Semantic tokens (`$color-tokens-*`)

Interaction states follow **default → hover → pressed**, one step darker each:

| Role | Default | Hover | Pressed |
| --- | --- | --- | --- |
| `$color-tokens-surface-primary-*` | blue-60 | blue-70 | blue-80 |
| `$color-tokens-surface-error-*` | error | error-75 | error-100 |
| `$color-tokens-surface-success-*` | success | success-75 | success-100 |
| `$color-tokens-surface-warning-*` | warning | warning-75 | warning-100 |
| `$color-tokens-surface-neutral-white-*` | white | gray-40 | gray-50 |
| `$color-tokens-surface-neutral-black-*` | gray-100 | gray-90 | black |

Content (text) roles: `$color-tokens-content-neutral-display-heading1-label1-selected` = black,
`…-heading2-label2-body1` = gray-90, `…-body2` = gray-80, `…-disabled` = gray-60, `…-button-darkbg` = white.
Border roles: `$color-tokens-border-neutral-light-stroke-divider` = gray-50, `…-dark-stroke-divider` = gray-70,
`$color-tokens-border-primary-default` = blue-60, `…-primary-light` = blue-20.

### 1.7 Color usage rules

- Page = `$bg-page`; content sits on `$bg-paper` cards.
- Blue is for interaction and selection. Do not use it for decorative headings.
- Status tints (`*.light`) for backgrounds, `*.main` for borders / fills / dots, `*.dark` for text on tints
  (except warning: use `$text-primary`).
- Max one saturated fill per card (e.g. the primary button). Badges use `Toned` or `Outlined` in dense views.
- Disabled = `$text-disabled` text on `$gray-30` fill; never lower opacity on the whole control as the only cue.

---

## 2. Typography

Font: **Inter** (400, 500, 600, 700), `$font-inter` = `"Inter", sans-serif`. Base 16px (1rem).

> **Gap:** components set `font-family: $font-inter` but the library never loads the font. Add the Google Fonts link for Inter to the
> host page (`.storybook/preview-head.html` or `index.html`), or text falls back to the default sans-serif.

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

### 2.2 Full token scale (`$typography-*` maps)

| Token (`$typography-…`) | Size / line | Weight | Tracking |
| --- | --- | --- | --- |
| `display-xl` | 80 / 88 | 700 | -0.01em |
| `display-lg` | 64 / 72 | 700 | -0.01em |
| `display-md` | 48 / 56 | 700 | -0.01em |
| `display-sm` | 40 / 48 | 700 | -0.01em |
| `heading-xl` | 36 / 44 | 600 | |
| `heading-lg` | 32 / 40 | 600 | |
| `heading-md` | 28 / 36 | 600 | |
| `heading-sm` | 24 / 32 | 600 | |
| `label-xl` | 20 / 28 | 500 | 0.01em |
| `label-lg` | 18 / 24 | 500 | 0.01em |
| `label-md` | 16 / 22 | 500 | 0.01em |
| `label-sm` | 14 / 20 | 500 | 0.01em |
| `label-xs` | 12 / 18 | 500 | 0.01em |

Button text uses `$button-large` / `-medium` / `-small` (maps in `styles.scss`, applied by `appcore-button`). Display and large heading tokens are for marketing / landing pages only; application screens top out at `heading-sm` (24px).

### 2.3 Typography rules

- Big numbers (KPIs): 24px / 600 (`@include type($typography-heading-sm)`); hero metric 28px (`$typography-heading-md`).
- Values in label/value pairs are 600; labels are `$text-secondary` 400.
- Use sentence case for titles, labels and buttons. Uppercase only for `h5` overline section labels.
- Never below 12px. Use `font-variant-numeric: tabular-nums` for columns of numbers.
- Wrap long words: titles use `overflow-wrap: anywhere`; single-line cells use ellipsis plus a tooltip.

---

## 3. Spacing

The library has no 8px "unit"; spacing is a token list in `rem` (16px root). Use the `$sp-*` aliases (named by pixels) or the library tokens:

| Alias | Library token | px | Typical use |
| --- | --- | --- | --- |
| – | `$number-tokens-spacing-1` | 2 | Label ↔ helper text in tight groups |
| `$sp-4` | `$number-tokens-spacing-2` | 4 | Icon ↔ text, label ↔ field |
| `$sp-8` | `$number-tokens-spacing-3` | 8 | Inside controls, between chips, list rows |
| `$sp-12` | `$number-tokens-spacing-4` | 12 | Between buttons, form field groups, toolbar items |
| `$sp-16` | `$number-tokens-spacing-5` | 16 | Card gap, grid gap, page padding (mobile), form field gap |
| `$sp-24` | `$number-tokens-spacing-6` | 24 | Card padding (large), section padding |
| `$sp-32` | `$number-tokens-spacing-7` | 32 | Between page sections |
| – | `$number-tokens-spacing-8` | 40 | Large section breaks |
| – | `$number-tokens-spacing-9` | 64 | Empty-state padding, landing sections |
| – | `$number-tokens-spacing-10` | 80 | Landing hero |
| `$sp-20` | `$number-tokens-padding-7` | 20 | Card padding in dashboards |

Padding tokens `$number-tokens-padding-1…14` follow the primitive scale (`$primitives-numbers-N`: 1, 2, 4, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48, 50, 64, 80px).

Rules: stay on the scale; card padding 20px (`$sp-20`) in dashboards, 24px (`$sp-24`) for forms and auth cards; grid gap 16px; gap between a title and its content 16px.

## 4. Shape, borders, elevation

### 4.1 Corner radius

| Alias / token | px | Use |
| --- | --- | --- |
| `$number-tokens-corner-radius-1` | 2 | Progress bars, tiny marks |
| `$number-tokens-corner-radius-2` | 4 | Calendar day cells, small inner chips |
| `$radius` = `$number-tokens-corner-radius-3` | 8 | **Default**: buttons, inputs, cards, menus, dialogs, icon tiles |
| `border-radius: 50%` / `80px` | full | Avatars, dots, count pills, badges, toggle |

### 4.2 Borders

- Weight tokens: `$number-tokens-weight-1` 1px (default), `-2` 2px (focus, selected), `-3` 4px (Banner inline-start accent).
- Card outline (optional): 1px `$divider`. Input outline: 1px `$border-input`; hover `$text-primary`; focus 2px `$primary-main`; error `$error-main`.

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

## 5. Icons

- Font: **Material Symbols Rounded** (variable: opsz 20–48, wght 100–700, FILL 0–1). Default unfilled, weight 400.
- Names are snake_case ligatures: `search`, `add`, `delete`, `filter_list`, `more_vert`, `chevron_right`.
- `app-icon` sizes: `sm` 16px, `md` 20px (default), `lg` 24px. Tile (`background` input): 28 / 36 / 48px, 8px radius.
- Tones (`color` and `background`): `primary`, `neutral`, `default` (inherit). There are no success / error / warning tones: color other icons with a token in your own SCSS.
- Decorative icons are hidden from assistive tech; meaningful standalone icons need `alt`.
- Directional icons (`arrow_back`, `chevron_right`) flip in RTL.

Common icon vocabulary in the product:

| Meaning | Icon | Meaning | Icon |
| --- | --- | --- | --- |
| Add | `add` | Revenue | `attach_money` |
| Filter | `filter_list` | Analytics | `monitoring` |
| Attach | `attach_file` | Customers | `group` |
| Delete | `delete` | Renewal | `autorenew` |
| Upload / download | `upload` / `download` | Trend | `trending_up` / `trending_down` |
| More | `more_vert` / `more_horiz` | External link | `open_in_new` |
| Search | `search` | Info / success | `info` / `check_circle` |
| Close / clear | `close` / `cancel` | Warning / error | `warning` / `error` |
| Notifications | `notifications` | Apps / region | `apps` / `language` |
| Menu | `menu` | Calendar | `calendar_today` |
| Back | `arrow_back` | Expand | `expand_more` |
| Settings | `settings` | Category | `category` |
| Edit | `edit` | Person | `person` |

---

## 6. Layout grid and breakpoints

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

## 7. Z-index layers

Values found in the component SCSS:

| Layer | z-index |
| --- | --- |
| Page content | auto |
| `appcore-overlay` | 900 |
| `app-nav-bar` search backdrop | 999 |
| `appcore-modal`, `appcore-dialogue-box`, `appcore-page-loader`, date pickers, combobox list, nav search drawer | 1000 |
| Angular Material overlays (`mat-menu`, `matTooltip`, `MatSnackBar`, `mat-select` panel) | CDK overlay container, `1000` and above |

`app-nav-bar` is static. If you make a header sticky, keep it below 1000 or uilib modals render under it. Material overlays share the
1000 layer with uilib modals: a Material menu opened from inside a modal still appears on top because it is appended later to the body.

## 8. Motion

- Short and functional: 0.15–0.2s ease for hover, border and shadow changes (as in the component SCSS).
- Avatar stack lifts 2px on hover; segmented control and toggle animate selection.
- Loaders: spinner rotation, four pulsing dots (8 → 12px, `$primary-light` → `$primary-main`).
- **Gap:** the library SCSS has no `prefers-reduced-motion` rule. In your own CSS, wrap every transition and animation:
  `@media (prefers-reduced-motion: reduce) { * { transition: none; animation: none; } }`. Do not add decorative animation.

## 9. Global behaviour in this repo

- **Focus:** each component styles its own focus (`2px` `$focus` outline or ring in `checkbox.scss`, `radio-button.scss`,
  `numeric-stepper.scss`…); there is no global focus rule. Your own focusable elements need `@include focus-ring`.
- **Material core:** `styles.scss` includes `mat.core()` and the stock **indigo / pink** M2 theme. It is not brand blue; restyle any Material
  component you use (see design.md).
- **Icon font:** `styles.scss` imports Material Symbols Rounded. **Inter is not loaded** (see 2).
- **Direction:** the library SCSS uses physical `left` / `right` properties (no logical ones), so library components do not mirror in RTL.
  Your own layout code should still use logical properties.
- **Forced colors / high contrast:** no `forced-colors` rules in the library. Add a visible border to custom controls where needed.
- **Page background:** not set by the library; set `background: $bg-page` on your page shell.

