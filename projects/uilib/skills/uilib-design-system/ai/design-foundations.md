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

Library tokens `$primitives-colors-others-<name>-dark`, `-medium` and `-light`, mirrored as `$color-tokens-content-others-<name>-dark|medium|light`:

| Name | Dark | Medium | Light |
| --- | --- | --- | --- |
| `blue` | #0262C9 | #51A5FF | #E7EFFF |
| `green` | #00804D | #00C275 | #EBFAF4 |
| `orange` | #B35A00 | #F57B2A | #FFF7F0 |
| `pink` | #C63758 | #F3678F | #FEF0F4 |
| `purple` | #6239A9 | #A87CE9 | #F6F0FF |
| `turquoise` | #097B98 | #92CDDC | #ECFAFD |
| `yellow` | #8C7000 | #F3C623 | #FEFAEB |

Every `-dark` shade has at least 4.7:1 contrast with white, so put **white** text on `-dark` fills; put **black** (`$text-primary`) on
`-medium` fills (6:1 or better) and on `-light` tints. Do not put white text on `-medium`. For charts, use the dark shades as series
colors, `-medium` for secondary series or hover, and the light shades as fills. The brand ramps `TDS Green` (`$primitives-colors-tds-green-green-10|20|30`)
and `WLMP Blue` (`…-wlmp-wlmp-blue-10|20|30`) are for those two brands only; their semantic tokens are `…-td-synnex-*` and `…-wlmp-*` in 1.8.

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

Library tokens `$primitives-colors-primary-blue-N`. Figma defines only steps 10, 20, 60, 70 and 80; steps 30, 40, 50, 90 and 100 exist in the SCSS only (marked `// not in Figma`), so do not reach for them when a design names a Figma variable:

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
| `$color-tokens-surface-neutral-white` (default has **no** `-default` suffix), `…-white-hover`, `…-white-pressed` | white | gray-40 | gray-50 |
| `$color-tokens-surface-neutral-black-*` | gray-100 | gray-90 | black |
| `$color-tokens-surface-secondary-*` (orange) | orange-60 | orange-70 | orange-80 |
| `$color-tokens-content-<primary|error|success|warning|secondary>-*` | same ramp as the matching surface | | |

Other surface tokens: `…-neutral-white-disabled` and `…-neutral-white-faded` = gray-30; every status has `-background-light` (step 0) and
`-background-dark` (step 25); `…-surface-tertiary-*` = cyan (`-default`, `-background-dark`, `-background-light`); TD-Synnex and WLMP brands have
`-default`, `-background-dark`, `-background-light`. The full list with values is in 1.8.

Content (text) roles: `$color-tokens-content-neutral-display-heading1-label1-selected` = black,
`…-heading2-label2-body1` = gray-90, `…-body2` = gray-80, `…-disabled` = gray-60, `…-button-darkbg` = white.
Border roles: `$color-tokens-border-neutral-light-stroke-divider` = gray-50, `…-dark-stroke-divider` = gray-70. Status and brand borders come in
`-dark` (the strong colour, e.g. `$color-tokens-border-primary-dark` = blue-60) and `-light` (e.g. `…-primary-light` = blue-20). The old
`$color-tokens-border-<primary|secondary|success|warning>-default` names still compile but are deprecated; write `-dark`.
`$color-tokens-border-focus-blue-focus-a11y` is the focus-ring colour.

### 1.7 Color usage rules

- Page = `$bg-page`; content sits on `$bg-paper` cards.
- Blue is for interaction and selection. Do not use it for decorative headings.
- Status tints (`*.light`) for backgrounds, `*.main` for borders / fills / dots, `*.dark` for text on tints
  (except warning: use `$text-primary`).
- Max one saturated fill per card (e.g. the primary button). Badges use `Toned` or `Outlined` in dense views.
- Disabled = `$text-disabled` text on `$gray-30` fill; never lower opacity on the whole control as the only cue.

### 1.8 Figma variable → SCSS token (every semantic and spacing variable)

Generated from `ai/eval-pack/figma-variables.css`; regenerate with `node ai/eval-pack/token-table.mjs` after re-exporting the variables from Figma.
Primitives follow the rule in 1.1 (`--Colors-Neutral-Gray-80` → `$primitives-colors-neutral-gray-80`).

<!-- figma-tokens:start (generated by ai/eval-pack/token-table.mjs; do not edit by hand) -->

**Surface**

| Figma variable | SCSS token | Value |
| --- | --- | --- |
| `--Surface-Error-Background-Dark` | `$color-tokens-surface-error-background-dark` | #FFDADC |
| `--Surface-Error-Background-Light` | `$color-tokens-surface-error-background-light` | #FFEEEF |
| `--Surface-Error-Default` | `$color-tokens-surface-error-default` | #D2222D |
| `--Surface-Error-Hover` | `$color-tokens-surface-error-hover` | #B01D26 |
| `--Surface-Error-Pressed` | `$color-tokens-surface-error-pressed` | #A01A22 |
| `--Surface-Neutral-Black-Default` | `$color-tokens-surface-neutral-black-default` | #252525 |
| `--Surface-Neutral-Black-Hover` | `$color-tokens-surface-neutral-black-hover` | #3D3D3D |
| `--Surface-Neutral-Black-Pressed` | `$color-tokens-surface-neutral-black-pressed` | #111111 |
| `--Surface-Neutral-White` | `$color-tokens-surface-neutral-white` | #FFFFFF |
| `--Surface-Neutral-White-Disabled` | `$color-tokens-surface-neutral-white-disabled` | #F5F5F5 |
| `--Surface-Neutral-White-Faded` | `$color-tokens-surface-neutral-white-faded` | #F5F5F5 |
| `--Surface-Neutral-White-Hover` | `$color-tokens-surface-neutral-white-hover` | #EBEBEB |
| `--Surface-Neutral-White-Pressed` | `$color-tokens-surface-neutral-white-pressed` | #CCCCCC |
| `--Surface-Primary-Background-Dark` | `$color-tokens-surface-primary-background-dark` | #CEDDE8 |
| `--Surface-Primary-Background-Light` | `$color-tokens-surface-primary-background-light` | #E7EEF3 |
| `--Surface-Primary-Default` | `$color-tokens-surface-primary-default` | #0C558C |
| `--Surface-Primary-Hover` | `$color-tokens-surface-primary-hover` | #0C5082 |
| `--Surface-Primary-Pressed` | `$color-tokens-surface-primary-pressed` | #0E3F65 |
| `--Surface-Secondary-Background` | `$color-tokens-surface-secondary-background` | #FFF7EB |
| `--Surface-Secondary-Default` | `$color-tokens-surface-secondary-default` | #FB9500 |
| `--Surface-Secondary-Hover` | `$color-tokens-surface-secondary-hover` | #D68003 |
| `--Surface-Secondary-Pressed` | `$color-tokens-surface-secondary-pressed` | #B06B05 |
| `--Surface-Success-Background-Dark` | `$color-tokens-surface-success-background-dark` | #D2F4D2 |
| `--Surface-Success-Background-Light` | `$color-tokens-surface-success-background-light` | #EEFFEE |
| `--Surface-Success-Default` | `$color-tokens-surface-success-default` | #238823 |
| `--Surface-Success-Hover` | `$color-tokens-surface-success-hover` | #1B671B |
| `--Surface-Success-Pressed` | `$color-tokens-surface-success-pressed` | #155215 |
| `--Surface-TD-Synnex-Background-Dark` | `$color-tokens-surface-td-synnex-background-dark` | #B8D0D0 |
| `--Surface-TD-Synnex-Background-Light` | `$color-tokens-surface-td-synnex-background-light` | #E0EBEB |
| `--Surface-TD-Synnex-Default` | `$color-tokens-surface-td-synnex-default` | #005758 |
| `--Surface-Tertiary-Background-Dark` | `$color-tokens-surface-tertiary-background-dark` | #D5F1F5 |
| `--Surface-Tertiary-Background-Light` | `$color-tokens-surface-tertiary-background-light` | #F1FAFC |
| `--Surface-Tertiary-Default` | `$color-tokens-surface-tertiary-default` | #24B9D5 |
| `--Surface-Warning-Background-Dark` | `$color-tokens-surface-warning-background-dark` | #FFF2CC |
| `--Surface-Warning-Background-Light` | `$color-tokens-surface-warning-background-light` | #FFF7E0 |
| `--Surface-Warning-Default` | `$color-tokens-surface-warning-default` | #FFBF00 |
| `--Surface-Warning-Hover` | `$color-tokens-surface-warning-hover` | #C29100 |
| `--Surface-Warning-Pressed` | `$color-tokens-surface-warning-pressed` | #997300 |
| `--Surface-WLMP-Background-Dark` | `$color-tokens-surface-wlmp-background-dark` | #D7E3F0 |
| `--Surface-WLMP-Background-Light` | `$color-tokens-surface-wlmp-background-light` | #E7EEF6 |
| `--Surface-WLMP-Default` | `$color-tokens-surface-wlmp-default` | #3674B2 |

**Content (text and icons)**

| Figma variable | SCSS token | Value |
| --- | --- | --- |
| `--Content-Error-Default` | `$color-tokens-content-error-default` | #D2222D |
| `--Content-Error-Hover` | `$color-tokens-content-error-hover` | #B01D26 |
| `--Content-Error-Pressed` | `$color-tokens-content-error-pressed` | #A01A22 |
| `--Content-Hyperlink-Opened-Default` | `$color-tokens-content-hyperlink-opened-default` | #800080 |
| `--Content-Hyperlink-Opened-Hover` | `$color-tokens-content-hyperlink-opened-hover` | #610061 |
| `--Content-Hyperlink-Opened-Pressed` | `$color-tokens-content-hyperlink-opened-pressed` | #4D004D |
| `--Content-Hyperlink-Unopened-Default` | `$color-tokens-content-hyperlink-unopened-default` | #0000FF |
| `--Content-Hyperlink-Unopened-Hover` | `$color-tokens-content-hyperlink-unopened-hover` | #0000C2 |
| `--Content-Hyperlink-Unopened-Pressed` | `$color-tokens-content-hyperlink-unopened-pressed` | #000099 |
| `--Content-Neutral-Body2` | `$color-tokens-content-neutral-body2` | #525252 |
| `--Content-Neutral-Button-DarkBG` | `$color-tokens-content-neutral-button-darkbg` | #FFFFFF |
| `--Content-Neutral-Disabled` | `$color-tokens-content-neutral-disabled` | #A3A3A3 |
| `--Content-Neutral-Display-Heading1-Label1-Selected` | `$color-tokens-content-neutral-display-heading1-label1-selected` | #111111 |
| `--Content-Neutral-Heading2-Label2-Body1` | `$color-tokens-content-neutral-heading2-label2-body1` | #3D3D3D |
| `--Content-Neutral-Hover` | `$color-tokens-content-neutral-hover` | #252525 |
| `--Content-Others-Blue-dark` | `$color-tokens-content-others-blue-dark` | #0262C9 |
| `--Content-Others-Blue-light` | `$color-tokens-content-others-blue-light` | #E7EFFF |
| `--Content-Others-Blue-medium` | `$color-tokens-content-others-blue-medium` | #51A5FF |
| `--Content-Others-Green-dark` | `$color-tokens-content-others-green-dark` | #00804D |
| `--Content-Others-Green-light` | `$color-tokens-content-others-green-light` | #EBFAF4 |
| `--Content-Others-Green-medium` | `$color-tokens-content-others-green-medium` | #00C275 |
| `--Content-Others-Orange-dark` | `$color-tokens-content-others-orange-dark` | #B35A00 |
| `--Content-Others-Orange-light` | `$color-tokens-content-others-orange-light` | #FFF7F0 |
| `--Content-Others-Orange-medium` | `$color-tokens-content-others-orange-medium` | #F57B2A |
| `--Content-Others-Pink-dark` | `$color-tokens-content-others-pink-dark` | #C63758 |
| `--Content-Others-Pink-light` | `$color-tokens-content-others-pink-light` | #FEF0F4 |
| `--Content-Others-Pink-medium` | `$color-tokens-content-others-pink-medium` | #F3678F |
| `--Content-Others-Purple-dark` | `$color-tokens-content-others-purple-dark` | #6239A9 |
| `--Content-Others-Purple-light` | `$color-tokens-content-others-purple-light` | #F6F0FF |
| `--Content-Others-Purple-medium` | `$color-tokens-content-others-purple-medium` | #A87CE9 |
| `--Content-Others-Turquoise-dark` | `$color-tokens-content-others-turquoise-dark` | #097B98 |
| `--Content-Others-Turquoise-light` | `$color-tokens-content-others-turquoise-light` | #ECFAFD |
| `--Content-Others-Turquoise-medium` | `$color-tokens-content-others-turquoise-medium` | #92CDDC |
| `--Content-Others-Yellow-dark` | `$color-tokens-content-others-yellow-dark` | #8C7000 |
| `--Content-Others-Yellow-light` | `$color-tokens-content-others-yellow-light` | #FEFAEB |
| `--Content-Others-Yellow-medium` | `$color-tokens-content-others-yellow-medium` | #F3C623 |
| `--Content-Primary-Default` | `$color-tokens-content-primary-default` | #0C558C |
| `--Content-Primary-Hover` | `$color-tokens-content-primary-hover` | #0C5082 |
| `--Content-Primary-Pressed` | `$color-tokens-content-primary-pressed` | #0E3F65 |
| `--Content-Secondary-Default` | `$color-tokens-content-secondary-default` | #FB9500 |
| `--Content-Secondary-Hover` | `$color-tokens-content-secondary-hover` | #D68003 |
| `--Content-Secondary-Pressed` | `$color-tokens-content-secondary-pressed` | #B06B05 |
| `--Content-Success-Default` | `$color-tokens-content-success-default` | #238823 |
| `--Content-Success-Hover` | `$color-tokens-content-success-hover` | #1B671B |
| `--Content-Success-Pressed` | `$color-tokens-content-success-pressed` | #155215 |
| `--Content-TD-Synnex-Dark` | `$color-tokens-content-td-synnex-dark` | #005758 |
| `--Content-TD-Synnex-Light` | `$color-tokens-content-td-synnex-light` | #E0EBEB |
| `--Content-Tertiary-Dark` | `$color-tokens-content-tertiary-dark` | #24B9D5 |
| `--Content-Tertiary-Light` | `$color-tokens-content-tertiary-light` | #D5F1F5 |
| `--Content-Warning-Default` | `$color-tokens-content-warning-default` | #FFBF00 |
| `--Content-Warning-Hover` | `$color-tokens-content-warning-hover` | #C29100 |
| `--Content-Warning-Pressed` | `$color-tokens-content-warning-pressed` | #997300 |
| `--Content-WLMP-Dark` | `$color-tokens-content-wlmp-dark` | #3674B2 |
| `--Content-WLMP-Light` | `$color-tokens-content-wlmp-light` | #E7EEF6 |

**Border**

| Figma variable | SCSS token | Value |
| --- | --- | --- |
| `--Border-Error-Dark` | `$color-tokens-border-error-dark` | #D2222D |
| `--Border-Error-Light` | `$color-tokens-border-error-light` | #DD575F |
| `--Border-Focus-Blue-Focus-A11y` | `$color-tokens-border-focus-blue-focus-a11y` | #007BFF |
| `--Border-Neutral-Dark-Stroke-Divider` | `$color-tokens-border-neutral-dark-stroke-divider` | #7A7A7A |
| `--Border-Neutral-Light-Stroke-Divider` | `$color-tokens-border-neutral-light-stroke-divider` | #CCCCCC |
| `--Border-Primary-Dark` | `$color-tokens-border-primary-dark` | #0C558C |
| `--Border-Primary-Light` | `$color-tokens-border-primary-light` | #CEDDE8 |
| `--Border-Secondary-Dark` | `$color-tokens-border-secondary-dark` | #FB9500 |
| `--Border-Secondary-Light` | `$color-tokens-border-secondary-light` | #FED9A3 |
| `--Border-Success-Dark` | `$color-tokens-border-success-dark` | #238823 |
| `--Border-Success-Light` | `$color-tokens-border-success-light` | #58A558 |
| `--Border-TD-Synnex-Dark` | `$color-tokens-border-td-synnex-dark` | #005758 |
| `--Border-TD-Synnex-Light` | `$color-tokens-border-td-synnex-light` | #B8D0D0 |
| `--Border-Tertiary-Dark` | `$color-tokens-border-tertiary-dark` | #24B9D5 |
| `--Border-Tertiary-Light` | `$color-tokens-border-tertiary-light` | #D5F1F5 |
| `--Border-Warning-Dark` | `$color-tokens-border-warning-dark` | #FFBF00 |
| `--Border-Warning-Light` | `$color-tokens-border-warning-light` | #FFCE3D |
| `--Border-WLMP-Dark` | `$color-tokens-border-wlmp-dark` | #3674B2 |
| `--Border-WLMP-Light` | `$color-tokens-border-wlmp-light` | #D7E3F0 |

**Spacing**

| Figma variable | SCSS token | Value |
| --- | --- | --- |
| `--Spacing-1` | `$number-tokens-spacing-1` | 2px |
| `--Spacing-2` | `$number-tokens-spacing-2` | 4px |
| `--Spacing-3` | `$number-tokens-spacing-3` | 8px |
| `--Spacing-4` | `$number-tokens-spacing-4` | 12px |
| `--Spacing-5` | `$number-tokens-spacing-5` | 16px |
| `--Spacing-6` | `$number-tokens-spacing-6` | 24px |
| `--Spacing-7` | `$number-tokens-spacing-7` | 32px |
| `--Spacing-8` | `$number-tokens-spacing-8` | 40px |
| `--Spacing-9` | `$number-tokens-spacing-9` | 64px |
| `--Spacing-10` | `$number-tokens-spacing-10` | 80px |

**Padding**

| Figma variable | SCSS token | Value |
| --- | --- | --- |
| `--Padding-1` | `$number-tokens-padding-1` | 2px |
| `--Padding-2` | `$number-tokens-padding-2` | 4px |
| `--Padding-3` | `$number-tokens-padding-3` | 8px |
| `--Padding-5` | `$number-tokens-padding-5` | 12px |
| `--Padding-6` | `$number-tokens-padding-6` | 16px |
| `--Padding-8` | `$number-tokens-padding-8` | 24px |
| `--Padding-9` | `$number-tokens-padding-9` | 28px |
| `--Padding-10` | `$number-tokens-padding-10` | 32px |
| `--Padding-11` | `$number-tokens-padding-11` | 36px |
| `--Padding-12` | `$number-tokens-padding-12` | 40px |
| `--Padding-13` | `$number-tokens-padding-13` | 48px |

**Corner radius**

| Figma variable | SCSS token | Value |
| --- | --- | --- |
| `--Corner-Radius-1` | `$number-tokens-corner-radius-1` | 2px |
| `--Corner-Radius-2` | `$number-tokens-corner-radius-2` | 4px |
| `--Corner-Radius-3` | `$number-tokens-corner-radius-3` | 8px |

**Border weight**

| Figma variable | SCSS token | Value |
| --- | --- | --- |
| `--Weight-1` | `$number-tokens-weight-1` | 1px |
| `--Weight-2` | `$number-tokens-weight-2` | 2px |
| `--Weight-3` | `$number-tokens-weight-3` | 4px |

**Size**

| Figma variable | SCSS token | Value |
| --- | --- | --- |
| `--Size-1` | `$number-tokens-size-1` | 12px |

<!-- figma-tokens:end -->

Deprecated, still defined so existing code compiles (not in Figma; do not use in new code): `$color-tokens-border-<primary|secondary|success|warning>-default`,
`$color-tokens-surface-tertiary-background`, `$number-tokens-padding-4` (10px), `$number-tokens-padding-7` (20px), `$number-tokens-padding-14` (50px).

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
| `$sp-20` | `$number-tokens-padding-7` (deprecated: 20px is no longer a Figma value) | 20 | Card padding in dashboards; prefer `$sp-24` in new designs |

Padding tokens `$number-tokens-padding-N` and `$number-tokens-other-N` follow the Figma number scale `$primitives-numbers-0…13` = 1, 2, 4, 8, 12, 16, 24, 28, 32, 36, 40, 48, 64, 80px (so `padding-1` is 2px, `padding-5` is 12px). `$number-tokens-size-1` is 12px. The full padding list is in 1.8.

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

