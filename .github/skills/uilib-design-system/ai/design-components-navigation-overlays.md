# uilib Components: Navigation and Overlays

> **Read [design.md](design.md) first.** It holds the ten non-negotiable rules, the
> anti-pattern examples and the definition of done. The ones missed most often: library
> components only, token aliases only (no raw hex), one primary action per region, status is
> never color alone, and if nothing in the library fits, name it as a gap rather than
> inventing a component (rule 10). Every prototype ends with a component manifest.

NavBar, SideNavBar, Breadcrumb, Footer, Modal, DialogueBox, plus how they combine with Angular Material Tabs, Menu,
Sidenav and Paginator.

All are standalone Angular components: add the class to your component's `imports`, then use the selector shown under each
heading. Defaults are in the **Default** column. Outputs are `(name)` event bindings; where an input `x` has an output `xChange`
you can two-way bind it with `[(x)]`. Many text defaults are Storybook placeholders (`'Label'`, `'Help Text'`, `'Button'`):
always set the text inputs you show, and pass `""` to hide an optional text.

---

## NavBar

Application header with three platform layouts, chosen with `platform`: **`CCP`** (default: blue top bar + white navigation row), **`WLMP`**
(white top bar with marketplace name and "View Cart" + dark navigation row) and **`CBOT`** (compact blue bar with only the signed-in user). Rendered as `<nav>`.
The CCP layout is described below. The wordmark is fixed text ("StreamOne Ion"); there is no brand input.

**Row 1: top bar** (`$primary-main` blue, static, 56px min height, 16px gaps, wraps on small screens)

| Slot | Look |
| --- | --- |
| Brand | Fixed wordmark, 18px / 700, white |
| Search trigger | Button with white 15% fill (25% hover), 8px radius, `search` icon + placeholder text (14px, 90% opacity); 240px min width from `sm`, icon-only (40px) on `xs`. Opens the search drawer |
| Actions | White icon buttons: `notifications`, `apps`, `language` (region) |
| User | `userName` 14px / 500, visible from `md` |
| Menu | `menu` icon button |

**Row 2: primary navigation** (white, 1px bottom divider, scrolls horizontally when it overflows)

- Items 14px, 12px × 10px padding, `$text-secondary` / 500.
- Active item: `$primary-main`, 600, 2px blue bottom border, `aria-current="page"`. Hover: blue text.

**Search drawer** (CCP and WLMP): slides from the top, min 25vh, `role="dialog"`, closes on Escape. Header row: search icon, full-width
input (autofocus), close button, 1px divider. Optional `searchResults` render below with 16px padding.

**`<app-nav-bar>`** · class `NavBarComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `platform` | `CCP` · `WLMP` · `CBOT` | `'CCP'` |  |
| `navItems` | `string[]` | `[...DEFAULT_NAV_ITEMS]` | `string[]` of labels (**not** objects). Defaults to 11 sample items: always pass your own |
| `activeItem` | `string` | `'Dashboard'` | Label of the active item (must equal one of `navItems`) |
| `cartCount` | `number` | `0` |  |
| `userName` | `string` | `'SMP RESELLER'` |  |
| `marketplaceName` | `string` | `'Marketplace'` |  |
| `loggedInUser` | `string` | `'John Doe'` |  |
| `searchPlaceholder` | `string` | `'Global Search'` | e.g. "Search product, customer etc." |
| `searchValue` | `string` | `''` | Two-way: `[(searchValue)]` |
| `searchOpen` | `boolean` | `false` | Two-way: `[(searchOpen)]` |

| Output | Emits | Notes |
| --- | --- | --- |
| `(navItemClick)` | `string` |  |
| `(searchOpenChange)` | `boolean` |  |
| `(searchValueChange)` | `string` |  |
| `(searchSubmit)` | `string` |  |

Content slots: `[searchResults]`.


Rules: always the first element of an app page; one per page; 6–11 top-level items; item labels are nouns.
The notification / apps / region / menu icon buttons are fixed and emit nothing: a prototype that needs those menus must list them under `gaps`.

```html
<app-nav-bar [navItems]="navItems" activeItem="Customers" (navItemClick)="onNav($event)"
  searchPlaceholder="Search product, customer etc."></app-nav-bar>
```

with `navItems: string[] = ['Dashboard', 'Customers', 'Subscriptions', 'Orders', 'Billing', 'Reports']` in the class. `navItemClick` emits the item string.

---

## SideNavBar

Vertical secondary navigation for a section (e.g. inside a customer or product area).

**`<app-side-nav-bar>`** · class `SideNavBarComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `navStyle` | **`with-back-button`** · `with-header` | `'with-back-button'` | `with-back-button` shows the back pill (`backButtonLabel`, `(backClick)`); `with-header` shows the header card (`headerTitle`, `headerIcon`) |
| `backButtonLabel` | `string` | `'All Customers'` | Back pill at the top (`with-back-button`) |
| `headerTitle` | `string` | `'Products'` | Header card (`with-header`) |
| `headerIcon` | `string` | `'category'` |  |
| `activeItem` | `string` | `''` | Label of the active item |
| `navItems` | `TreeNavItem[]` | `[]` | `{ label, level?, hasChildren?, isExpanded?, children? }[]`, two levels. Clicking a parent toggles it |

| Output | Emits | Notes |
| --- | --- | --- |
| `(backClick)` | `void` |  |
| `(itemClick)` | `TreeNavItem` |  |

Shapes:

- `TreeNavItem` = `{ label: string; level?: 1 \| 2; hasChildren?: boolean; isExpanded?: boolean; children?: TreeNavItem[]; }`


Look:
- Panel: 240px wide, min 400px tall, 24px padding, 16px gap, `$primary-light` background.
- Back button: `chevron_left` + 12px / 500 label, 8px × 16px padding, blue border.
- Header card: white, 8px radius, 32px gray icon tile + title 16px / 600 uppercase, 0.02em tracking.
- Items: full-width buttons, 12px vertical padding, 8px radius, 14px text. Level 2 indented 30px with a
  1px start-side divider line. Active: `$primary-main` text, 600. Parents show `expand_more` / `expand_less`.

Use beside the main content on `lg`+ (`display: grid; grid-template-columns: 240px 1fr`). Below `lg`, move it into a Material
`mat-sidenav` opened from a "Menu" button, or replace it with `mat-tab-group`.

---

## Breadcrumb

`<nav aria-label="Breadcrumb">` with an ordered list.

**`<app-breadcrumb>`** · class `BreadcrumbComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | `(see source)` | Last item = current page (plain text, `aria-current="page"`). Defaults to a Home › Section sample: always pass your own |
| `size` | `S` 12px · **`M`** 14px · `L` 16px | `'M'` | Chevron 14 / 16 / 18px |

| Output | Emits | Notes |
| --- | --- | --- |
| `(itemClick)` | `{ item: BreadcrumbItem; index: number }` | Emitted for links. An item without `href` (or `href="#"`) does not navigate; give real `href`s or handle the output |

Shapes:

- `BreadcrumbItem` = `{ label: string; href?: string; }`


Look: links `$primary-main`, underline on hover; separators `chevron_right` in `$text-secondary`; current page `$text-primary`.

Place above the page `Header` on pages two or more levels deep (Customers › Techify Inc › Subscriptions).
Do not repeat the NavBar item as the only crumb.

---

## Footer

Legal footer, `<footer>`, two layouts via `platform`: **`TC`** (default) = `$primary-light` background, `$primary-dark` text, 12px,
12px × 24px padding, wrapping row: fixed brand "TD SYNNEX" (700) then `tcLinks` separated by `|`. **`WLMP`** = wordmark, `tagline`,
`contactEmail`, `wlmpMenuLinks` and `copyrightText`. Links render as `href="#"`.

**`<app-footer>`** · class `FooterComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `platform` | `TC` · `WLMP` | `'TC'` |  |
| `tcLinks` | `string[]` | `[...DEFAULT_TC_LINKS]` |  |
| `wlmpMenuLinks` | `string[]` | `[...DEFAULT_WLMP_MENU_LINKS]` |  |
| `tagline` | `string` | `'We provide the tools, resource…` |  |
| `contactEmail` | `string` | `'sales@techdata.com'` |  |
| `copyrightText` | `string` | `'⓪ Tech Data Corporation, 2021 …` |  |


Always last on the page; push it down with a flex column shell (`min-height: 100dvh`, main `flex: 1`).

---

## Modal

Centered dialog with header, scrolling body and a fixed footer with two buttons.

**`<appcore-modal>`** · class `ModalComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `visible` | `boolean` | `true` | Toggle this, or render conditionally with `@if` / `*ngIf` |
| `size` | **`S`** 640×480 · `M` 640×720 · `L` 1200×560 · `XL` 1400×720 | `'S'` | Fixed pixel size, **not** capped to the viewport (no responsive rules in the library): wider than the screen below 640px |
| `title` | `string` | `'Header Label'` | Title 20px / 600; `subtitle` 14px secondary. `title` defaults to the placeholder `'Header Label'` |
| `subtitle` | `string` | `'Text'` |  |
| `cancelLabel` | `string` | `'Cancel'` | Footer buttons: `secondary` + `primary`, small, 120px wide, 12px apart, end-aligned. `confirmLabel` defaults to `'Confirm'` |
| `confirmLabel` | `string` | `'Confirm'` |  |
| `closeOnOverlayClick` | `boolean` | `false` |  |

| Output | Emits | Notes |
| --- | --- | --- |
| `(close)` | `void` | Header close (`close` icon, `aria-label="Close modal"`) |
| `(cancel)` | `void` | Footer Cancel button |
| `(confirm)` | `void` | Footer Confirm button |

Body: project any content between the tags (16px × 12px padding, scrolls).


Look: white panel over a heavy dark overlay (60% black), z-index 1000; header and footer separated by 1px dividers.

Size guide: `S` short forms (add user, rename); `M` longer single-column forms; `L` side-by-side content or a
table selection; `XL` complex editors and previews. If content is a full workflow, use a page instead.

## DialogueBox

Confirmation dialog with a status icon. 640px wide.

**`<appcore-dialogue-box>`** · class `DialogueBoxComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(close)` | `void` |  |
| `(cancel)` | `void` |  |
| `(confirm)` | `void` |  |

Content slots: default `<ng-content>`.


Use `size="S"` for most confirmations. For destructive actions use `state="Error"`, a title that names the
object ("Delete invoice INV-2041?"), a description of the consequence, and a confirm verb ("Delete").

### Modal accessibility notes for prototypes

`Modal` and `DialogueBox` set `role="dialog"` and `aria-modal="true"` (Modal also `aria-labelledby="modal-title"`, a fixed id), but do not
trap focus, move focus into the dialog, or close on Escape. For keyboard usability tests add an Escape handler and initial focus
in your screen, or list "dialog focus management" under `gaps`. Do not swap in `MatDialog`: rule 1 still applies.

---

## Angular Material pieces commonly used with these (style to match)

| Need | Angular Material | Styling to match uilib |
| --- | --- | --- |
| Page sub-navigation | `mat-tab-group` + `mat-tab` | `text-transform: none`, 14px / 500, `$text-secondary`; selected `$primary-main` 600; 2px indicator; bottom 1px `$divider` |
| Overflow menu | `mat-menu` + `mat-menu-item` | 14px items, 8px radius panel, card shadow, 20px icons, destructive item in `$error-main` |
| Side panel / filters | `mat-sidenav` (end position) | 400–480px wide, header row with title (20px) + close, footer with Cancel / Apply |
| Pagination | `mat-paginator` | Small, brand blue; not for data grids, `appcore-ag-grid-table` has its own pager |
| Tooltip | `matTooltip` | Required on every icon-only button; short text, sentence case |
| Toast | `MatSnackBar` | Bottom-start, auto-hide 5s, one at a time |
| Accordion | `mat-accordion` + `mat-expansion-panel` | Flat, 1px `$divider` border, 8px radius |

Material's default theme here is indigo: override `--mdc-*` / `--mat-*` tokens or component SCSS with token aliases before shipping any of these.

--- | --- | --- |
| Page sub-navigation | `Tabs` + `Tab` | `textTransform: 'none'`, 14px / 500, `$text-secondary`; selected `$primary-main` 600; 2px indicator; bottom 1px divider |
| Overflow menu | `Menu` + `MenuItem` | 14px items, 8px radius paper, `bottomDefault` shadow, `ListItemIcon` 20px icons, destructive item in `$error-main` |
| Side panel / filters | `Drawer anchor="right"` | 400–480px wide, header row with title (h2 20px) + close, footer with Cancel / Apply |
| Pagination | `Pagination` / `TablePagination` | `color="primary"`, `shape="rounded"`, size small; place bottom-end of tables |
| Tooltip | `Tooltip` | Required on every icon-only button; short text, sentence case |
| Toast | `Snackbar` + uilib `Alert` | Bottom-start, auto-hide 5s, one at a time |
| Accordion | `Accordion` | `elevation={0}`, 1px divider border, 8px radius, h4 summary |

---

## Navigation model

```
NavBar (global: product areas)
 └─ Breadcrumb (where am I, 2+ levels deep)
     └─ Header H1 (page title + page actions)
         ├─ Tabs (views of the same object)          — or —
         └─ SideNavBar (many sub-pages of an area, lg+)
             └─ SegmentedControl (views of one widget's data)
```

- Selection state always shows in blue + weight 600; never color alone (add the bottom border or `aria-current`).
- Back buttons (`Header showBackIcon`) return to the parent list and keep its filters.
- Opening detail from a list: navigate to a page for rich objects; use a right `Drawer` for quick peeks and edits.
