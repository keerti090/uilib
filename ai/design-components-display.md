# uilib Components: Display and Feedback

> **Read [design.md](design.md) first.** It holds the ten non-negotiable rules, the
> anti-pattern examples and the definition of done. The ones missed most often: library
> components only, token aliases only (no raw hex), one primary action per region, status is
> never color alone, and if nothing in the library fits, name it as a gap rather than
> inventing a component (rule 10). Every prototype ends with a component manifest.

Header, Icon, Badge, BadgeIndicator, Avatar, AvatarGroup, DescriptionList, ProgressStepper, TreeView,
ColumnManager, AgGridTable, Alert, Banner, and the loaders (InlineLoader, InlineLoaderWithText, ContentLoaderDots,
PageLoader, Overlay).

All are standalone Angular components: add the class to your component's `imports`, then use the selector shown under each
heading. Defaults are in the **Default** column. Outputs are `(name)` event bindings; where an input `x` has an output `xChange`
you can two-way bind it with `[(x)]`. Many text defaults are Storybook placeholders (`'Label'`, `'Help Text'`, `'Button'`):
always set the text inputs you show, and pass `""` to hide an optional text.

---

## Header

Page or section title with optional subtitle, back button and slots on the right. Everything beyond the title is **opt-in**: set the `show…` flag *and* project the content with the matching attribute.

**`<appcore-header>`** · class `HeaderComponent` · standalone.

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

Content slots: `[logo]`, `[image]`, `[breadcrumb]`, `[badge1]`, `[badge2]`, `[badge3]`, `[badge4]`, `[search]`, `[buttonSet]`, `[comboButton]`, `[actionBar]`, `[iconButton1]`, `[iconButton2]`, `[iconButton3]`, `[avatar]`.


Layout: flex row, items top-aligned, 8px gap; title column grows; slots sit at the end (right in LTR, in the order listed above).

> **Gap:** the title is a `<span class="appcore-header__title">`, not an `<h1>`–`<h5>`. A page needs exactly one `<h1>`:
> add a visually hidden `<h1>` with the same text (or list "Header has no heading semantics" under `gaps`).

| Context | Setting |
| --- | --- |
| Page title | `type="H1" [showBackIcon]="false"`, optional `subtitle`; page actions in the `buttonSet` slot |
| Card / widget title | `type="H4" [showBackIcon]="false"` with a `link` button in the `buttonSet` slot (or an `iconButton1`) |
| Detail page | `type="H1"`, `[showBreadcrumb]="true"` + `<app-breadcrumb breadcrumb …>`, primary / secondary buttons in `buttonSet` |
| Form section | `type="H3" [showBackIcon]="false"` |

```html
<appcore-header type="H1" title="Customers" subtitle="" [showBackIcon]="false" [showButtonSet]="true">
  <div buttonSet>
    <appcore-button label="Add customer" type="primary" size="small"></appcore-button>
  </div>
</appcore-header>
```

--- | --- |
| Page title | `type="H1"` (or `H3 titleAs="h1"` on dense dashboards) |
| Card / widget title | `type="H4" titleAs="h2"` with subtitle and a `link` button or kebab in `actions` |
| Detail page | `type="H1" showBackIcon` with primary / secondary buttons in `actions` |
| Form section | `type="H3" titleAs="h2"` |

---

## Icon

Material Symbols Rounded glyph, optionally on a tinted square tile.

**`<app-icon>`** · class `IconComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `icon` | `string` | — | Ligature name |
| `src` | `string` | — | Use an image instead of the font |
| `iconSet` | `material` · `asset` | `'material'` |  |
| `size` | `sm` 16px · **`md`** 20px · `lg` 24px | `'md'` | Tile 28 / 36 / 48px when `background` is set |
| `alt` | `string` | — | Set only for meaningful icons; otherwise hidden from screen readers |
| `color` | `primary` · `neutral` · `default` | `'default'` | Glyph color |
| `background` | `primary` · `neutral` · `default` | `'default'` | Tile color is the `.light` shade; `neutral` = `$bg-hover` |


KPI tile: `<app-icon icon="attach_money" size="lg" color="primary" background="primary"></app-icon>` → 48px light-blue square, 8px radius, 24px blue glyph.

---

## Badge

Non-interactive status label.

**`<app-badge>`** · class `BadgeComponent` · standalone.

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


Styles:

| Style | Background | Text | Border |
| --- | --- | --- | --- |
| `Outlined` | white | `*.dark` (Warning: `$text-primary`) | `*.dark` |
| `Toned` | `*.light` tint | `*.dark` (Warning: `$text-primary`) | none |
| `Highlighted` | `*.main` solid | contrast text (white; black on Warning) | none |

Rules:
- `Toned` is the default choice in tables, KPI trends and lists; `Highlighted` for one critical flag; `Outlined` for neutral categories.
- Map statuses consistently: Active / Paid / Done = Success; Pending / Due soon / Expiring = Warning;
  Failed / Overdue / At risk = Error; Draft / New / Info = Information or Default.
- Corners are fully rounded (pill, 80px radius).
- `label` defaults to the placeholder `'Label'`; `size` defaults to `S` (20px), use `M` in tables for legibility if needed.

```html
<app-badge label="+8.4%" type="Success" badgeStyle="Toned"></app-badge>
<app-badge label="+$593 (8.5%) vs last mo" type="Success" badgeStyle="Toned" [showPrefixIcon]="true" prefixIcon="trending_up"></app-badge>
<app-badge label="Overdue" type="Error" badgeStyle="Highlighted" size="M"></app-badge>
```

---

## BadgeIndicator

Small dot or count pill, inline or overlapping a person icon.

**`<app-badge-indicator>`** · class `BadgeIndicatorComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | **`Default`** · `Error` · `Success` · `Warning` · `Inactive` | `'Default'` | Dot / pill color |
| `indicatorStyle` | **`Dot - Inline`** · `Dot - Overlapping` · `With Text` · `With Text - Overlapping` | `'Dot - Inline'` |  |
| `label` | `string` | `'Label'` | Text after the inline dot (12px secondary), e.g. "Online" |
| `count` | `string` | `'+99'` | Text inside the pill (10px), e.g. "3", "99+" |


Look: dot 8px circle; pill min 18px wide, fully rounded, white text (black on Warning, gray on Inactive);
overlapping variants sit on a 24px gray circle with a `person` icon.

Use for unread counts, presence and row-level live status ("● Running").

---

## Avatar

Circular avatar: image, initials, icon or placeholder, with an optional status dot.

**`<AppCore-avatar>`** · class `AvatarComponent` · standalone. **Not exported from `public-api.ts` yet** (import by file path).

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


Placeholder: `$gray-30` circle with gray `person` icon. Pick initials color from a hash of the name so it is stable.

## AvatarGroup

Row of avatars: `variant="stack"` overlaps them with 2px white rings, `block` spaces them 8px apart. More than `max` (default 5)
collapse into a gray "+N" circle. Stacked avatars lift 2px on hover.

**`<appcore-avatar-group>`** · class `AvatarGroupComponent` · standalone. **Not exported from `public-api.ts` yet** (import by file path).

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `AvatarGroupItem[]` | `[]` | One entry per person: `{ type, src, alt, name, initials, icon, color }` |
| `variant` | `stack` · `block` | `'stack'` |  |
| `size` | `AvatarSize` | `'M'` |  |
| `max` | `number` | `5` |  |

Shapes:

- `AvatarGroupItem` = `{ type?: AvatarType; src?: string; alt?: string; name?: string; initials?: string; icon?: string; color?: AvatarColor; }`


Use in table cells (assignees, `XS`/`S`) and card headers (team, `S`/`M`).

---

## DescriptionList

Label / value pairs as a semantic `<dl>`.

**`<appcore-description-list>`** · class `DescriptionListComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `DescriptionListItem[]` | `[]` | `value` is plain text. For a badge, avatar or icon beside a value, use the item flags below (`showBadge`, `badgeLabel`, `showPrefixAvatar`…) |
| `layout` | **`vertical`** (stacked rows) · `horizontal` (items side by side, wrapping, 24px column gap) | `'vertical'` |  |
| `itemType` | `DescriptionItemType` | `'Horizontal'` |  |
| `size` | `DescriptionItemSize` | `'M'` |  |
| `title` | `string` | `''` | Optional heading |
| `divider` | `boolean` | `false` | 1px line between rows |

Shapes:

- `DescriptionListItem` = `{ label: string; value: string; size?: DescriptionItemSize; type?: DescriptionItemType; showLabelIcon?: boolean; labelIcon?: string; showContentIcon1?: boolean; contentIcon1?: string; showContentIcon2?: boolean; contentIcon2?: string; showBadge?: boolean; badgeLabel?: string; showPrefixAvatar?: boolean; prefixAvatarLabel?: string; showContentAvatar?: boolean; contentAvatarLabel?: string; showSuffixAvatar?: boolean; suffixAvatarLabel?: string; }`

**`<appcore-description-item>`** · class `DescriptionItemComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `'Label:'` |  |
| `value` | `string` | `'Text'` |  |
| `size` | `S` 12px · **`M`** 14px · `L` 16px | `'M'` |  |
| `type` | `Horizontal` · `Vertical` · `2Column` · `Display` | `'Horizontal'` |  |
| `showLabelIcon` | `boolean` | `false` |  |
| `labelIcon` | `string` | `'info'` |  |
| `showContentIcon1` | `boolean` | `false` |  |
| `contentIcon1` | `string` | `'open_in_new'` |  |
| `showContentIcon2` | `boolean` | `false` |  |
| `contentIcon2` | `string` | `'content_copy'` |  |
| `showBadge` | `boolean` | `false` |  |
| `badgeLabel` | `string` | `'Badge'` |  |
| `showPrefixAvatar` | `boolean` | `false` |  |
| `prefixAvatarLabel` | `string` | `'KS'` |  |
| `showContentAvatar` | `boolean` | `false` |  |
| `contentAvatarLabel` | `string` | `'KS'` |  |
| `showSuffixAvatar` | `boolean` | `false` |  |
| `suffixAvatarLabel` | `string` | `'KS'` |  |


Look: label `$text-secondary` 400, value `$text-primary` 600; rows 8px vertical padding.

| Use | Setting |
| --- | --- |
| Top-N list in a card (name → amount) | `layout="vertical" itemType="Horizontal" [divider]="true"` |
| Detail page summary (key facts in a band) | `layout="horizontal" itemType="Vertical"` |
| Side panel properties | `layout="vertical" itemType="Horizontal" size="S"` |

---

## ProgressStepper

Read-only progress through a sequence.

**`<app-progress-stepper>`** · class `ProgressStepperComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `steps` | `StepItem[]` | `[]` |  |
| `orientation` | **`horizontal`** (100px connectors) · `vertical` (44px connectors) | `'horizontal'` |  |
| `type` | **`default`** (numbers) · `icon` (step icon) | `'default'` |  |

Shapes:

- `StepItem` = `{ label: string; state: StepState; icon?: string; }`


Indicators are 32px circles:

| State | Circle | Content | Label |
| --- | --- | --- | --- |
| `not-done` | gray-60 outline | number, gray | `$text-secondary`, 400 |
| `current` | `$primary-main` filled | number, white | `$text-primary`, 500 |
| `done` | `$success-main` filled | `check`, white | `$text-primary`, 500 |
| `partially-done` | `$warning-main` outline | number | `$text-primary` |
| `error` | `$error-main` filled | `close`, white | `$error-main` |

Labels are 16px. Connectors are 1px `$gray-50`. Use horizontal above wizards (3–6 steps), vertical in a side column or for order tracking.

---

## TreeView

Hierarchy with expand / collapse and single selection (`role="tree"`).

**`<app-tree-view>`** · class `TreeViewComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `nodes` | `TreeViewNode[]` | `DEFAULT_NODES` | All parents start expanded |
| `type` | `TreeViewType` | `'global'` | Global: every row on `$primary-light`. Local: white rows, gray hover |
| `showIcons` | `boolean` | `true` | Prefix icon per node (default `add`; set a real `icon`) |
| `selectedNode` | `TreeViewNode \| null` | `null` |  |

| Output | Emits | Notes |
| --- | --- | --- |
| `(nodeSelect)` | `TreeViewNode` |  |
| `(nodeToggle)` | `{ node: TreeViewNode; expanded: boolean }` |  |

Shapes:

- `TreeViewNode` = `{ label: string; icon?: string; disabled?: boolean; children?: TreeViewNode[]; data?: unknown; }`


Rows: 220px wide tree, 2px gaps, 12px vertical padding, 8px radius, 14px text (`$gray-90`; selected 600).
Indent per level: 8 / 30 / 52 / 74px. `expand_more` / `expand_less` chevron at the row end. Up to 4 levels.

Use for category / folder pickers and org structures. For app navigation use `SideNavBar`.

### TreeViewItem

A single tree row, rendered by `TreeView` for each node. Use it directly only for a custom tree layout; otherwise pass `nodes` to `TreeView`.

**`<app-tree-view-item>`** · class `TreeViewItemComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `'Label'` | Row text |
| `level` | `1 \| 2 \| 3 \| 4` | `1` | Indent: 8 / 30 / 52 / 74px |
| `type` | **`global`** · `local` | `'global'` | Same as `TreeView` |
| `state` | **`default`** · `hover` · `pressed` · `selected` · `disabled` | `'default'` | Forced state, mainly for stories |
| `expanded` | `boolean` | `false` | Chevron direction / visibility |
| `hasChildren` | `boolean` | `false` |  |
| `showPrefixIcon` | `boolean` | `true` | Prefix icon |
| `prefixIcon` | `string` | `'add'` |  |

| Output | Emits | Notes |
| --- | --- | --- |
| `(itemClick)` | `void` |  |
| `(expandToggle)` | `void` |  |


---

## ColumnManager

Panel for showing, hiding and reordering table columns, in groups, with search.

**`<appcore-column-manager>`** · class `ColumnManagerComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `groups` | `ColumnManagerGroup[]` | `DEFAULT_GROUPS` |  |
| `title` | `string` | `'Manage Columns'` |  |
| `searchable` | `boolean` | `true` | Search filters columns; drag is disabled while searching |

| Output | Emits | Notes |
| --- | --- | --- |
| `(groupsChange)` | `ColumnManagerGroup[]` | Changes are drafts until Apply |
| `(apply)` | `ColumnManagerGroup[]` |  |
| `(cancel)` | `void` |  |

Shapes:

- `ColumnManagerGroup` = `{ id: string; label: string; columns: ColumnManagerColumn[]; collapsed?: boolean; locked?: boolean; }`


Look: 280px wide, max 600px tall, white, 1px `$divider` border, `$shadow-card`-level shadow. Header (title 14px / 600 + close),
search row, select-all row with "x of y" count, group headers on `$gray-30` with `drag_indicator`, chevron
and count, column rows with drag handle + checkbox + label (locked columns show `lock`), footer with Cancel / Apply.

Open it from a "Columns" (`view_column`) button in the table toolbar, anchored with a Material menu or CDK overlay.

---

## AgGridTable

The data grid: a wrapper around AG Grid Community 32 with a toolbar, column chooser, CSV export, pager and loading, empty and error states.

**`<appcore-ag-grid-table>`** · class `AgGridTableComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(gridReady)` | `GridReadyEvent` | Keep `event.api` for direct AG Grid calls |
| `(selectionChanged)` | `SelectionChangedEvent` | `event.api.getSelectedRows()` |
| `(rowClicked)` | `RowClickedEvent` |  |
| `(cellClicked)` | `CellClickedEvent` |  |
| `(cellValueChanged)` | `CellValueChangedEvent` | After an inline edit |
| `(sortChanged)` | `SortChangedEvent` |  |
| `(filterChanged)` | `FilterChangedEvent` |  |
| `(paginationChanged)` | `PaginationChangedEvent` |  |
| `(refresh)` | `void` | Refresh button |
| `(retry)` | `void` | Retry button in the error state |
| `(exportCsvEvent)` | `void` | After a CSV export |
| `(exportExcelEvent)` | `void` | After an Excel export |
| `(columnManagerChange)` | `AgGridTableColumn<T>[]` | After Apply in the column panel |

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

Columns must be typed, otherwise `field: string` fails the strict template check. A status badge or any other
uilib component in a cell needs a small cell renderer:

```ts
import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { AgGridTableColumn, BadgeComponent } from 'uilib';

@Component({
  standalone: true,
  imports: [BadgeComponent],
  template: `<app-badge [label]="status" [type]="status === 'Active' ? 'Success' : 'Warning'" badgeStyle="Toned" size="S"></app-badge>`,
})
export class StatusCellComponent implements ICellRendererAngularComp {
  status = '';
  agInit(params: ICellRendererParams): void { this.status = params.value; }
  refresh(params: ICellRendererParams): boolean { this.agInit(params); return true; }
}

export const columns: AgGridTableColumn[] = [
  { field: 'name', headerName: 'Customer', flex: 1, filter: 'agTextColumnFilter' },
  { field: 'status', cellRenderer: StatusCellComponent },
  { field: 'mrr', headerName: 'MRR', type: 'rightAligned', valueFormatter: p => `$${p.value.toLocaleString('en-US')}` },
];
```

Methods (via `@ViewChild`): `getGridApi()`, `getSelectedRows()`, `selectAll()`, `deselectAll()`, `setRowData(rows)`, `addRowData(rows)`, `updateRowData(rows)`, `removeRowData(rows)`, `refreshGrid()`, `autoSizeColumns()`, `setColumnVisible(id, visible)`, `setColumnPinned(id, side)`.

Setup in the host app: `ag-grid-angular` and `ag-grid-community` 32 are peer dependencies; the AG Grid styles ship
inside the component, so add no AG Grid CSS. Load the Inter and Material Symbols Rounded fonts. AG Grid adds roughly
1 MB to the bundle, so a new Angular app needs a higher `initial` budget in `angular.json`.

Limits:

- Row grouping, tree data, master / detail, pivot, range selection, set filters, server-side rows and Excel export need
  the paid `ag-grid-enterprise` package, which uilib does not include. List them under `gaps`.
- Toolbar, pager and status text is hard-coded English.
- No small-screen layout: columns scroll horizontally.
- The empty state follows `rowData`. A column filter that matches nothing leaves the grid blank.
- `pivotSuppressAutoColumn` has no effect.

Remaining inputs, passed to the AG Grid option of the same name when set (see the AG Grid 32 docs):

|  |  |  |  |
| --- | --- | --- | --- |
| `rowMultiSelectWithClick` | `suppressRowClickSelection` | `suppressCellFocus` | `animateRows` |
| `enableCellTextSelection` | `ensureDomOrder` | `suppressColumnVirtualisation` | `suppressRowVirtualisation` |
| `rowHeight` | `headerHeight` | `rowBuffer` | `maxBlocksInCache` |
| `cacheBlockSize` | `infiniteInitialRowCount` | `maxConcurrentDatasourceRequests` | `cacheOverflowSize` |
| `rowModelType` | `datasource` | `getRowId` | `getRowHeight` |
| `isRowSelectable` | `isRowMaster` | `masterDetail` | `detailCellRenderer` |
| `detailRowHeight` | `detailRowAutoHeight` | `keepDetailRows` | `keepDetailRowsCount` |
| `treeData` | `getDataPath` | `groupDefaultExpanded` | `groupDisplayType` |
| `groupIncludeFooter` | `groupIncludeTotalFooter` | `groupSelectsChildren` | `groupSelectsFiltered` |
| `showOpenedGroup` | `groupRemoveSingleChildren` | `groupRemoveLowestSingleChildren` | `groupHideOpenParents` |
| `autoGroupColumnDef` | `rowGroupPanelShow` | `pivotPanelShow` | `pivotMode` |
| `pivotColumnGroupTotals` | `pivotRowTotals` | `pivotSuppressAutoColumn` | `suppressAggFuncInHeader` |
| `aggFuncs` | `functionsReadOnly` | `enableRangeSelection` | `enableRangeHandle` |
| `enableFillHandle` | `suppressClearOnFillReduction` | `suppressCopyRowsToClipboard` | `suppressLastEmptyLineOnPaste` |
| `clipboardDelimiter` | `suppressClipboardApi` | `suppressFocusAfterRefresh` | `suppressScrollOnNewData` |
| `suppressPropertyNamesCheck` | `suppressTouch` | `suppressAsyncEvents` | `suppressBrowserResizeObserver` |
| `suppressMiddleClickScrolls` | `suppressPreventDefaultOnMouseWheel` | `suppressMenuHide` | `suppressColumnMoveAnimation` |
| `suppressRowHoverHighlight` | `suppressRowTransform` | `suppressDragLeaveHidesColumns` | `suppressFieldDotNotation` |
| `suppressChangeDetection` | `suppressCsvExport` | `suppressExcelExport` | `excelStyles` |
| `defaultCsvExportParams` | `defaultExcelExportParams` | `localeText` | `rowClass` |
| `rowClassRules` | `rowStyle` | `getRowStyle` | `getRowClass` |

Remaining outputs, each emitting the AG Grid event of the same name:

|  |  |  |  |
| --- | --- | --- | --- |
| `(gridPreDestroyed)` | `(gridSizeChanged)` | `(viewportChanged)` | `(bodyScroll)` |
| `(componentStateChanged)` | `(firstDataRendered)` | `(modelUpdated)` | `(virtualRowRemoved)` |
| `(rowDoubleClicked)` | `(cellDoubleClicked)` | `(cellMouseDown)` | `(cellMouseOver)` |
| `(cellMouseOut)` | `(cellContextMenu)` | `(cellKeyDown)` | `(cellFocused)` |
| `(cellEditingStarted)` | `(cellEditingStopped)` | `(rowSelected)` | `(columnResized)` |
| `(columnMoved)` | `(columnVisible)` | `(columnPinned)` | `(columnGroupOpened)` |
| `(columnRowGroupChanged)` | `(columnPivotChanged)` | `(columnValueChanged)` | `(columnEverythingChanged)` |
| `(newColumnsLoaded)` | `(displayedColumnsChanged)` | `(filterModified)` | `(rowGroupOpened)` |
| `(pivotModeChanged)` | `(dragStarted)` | `(dragStopped)` | `(rowDragEnter)` |
| `(rowDragLeave)` | `(rowDragMove)` | `(rowDragEnd)` | `(tooltipShow)` |
| `(tooltipHide)` | `(contextMenu)` |  |  |

---

## Alert

Inline message inside content.

**`<appcore-alert>`** · class `AlertComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | **`Information`** · `Success` · `Warning` · `Error` | `'Information'` | Tinted background and matching icon. `role="alert"` is always set, even for Information / Success |
| `title` | `string` | `''` | Bold first line |
| `description` | `string` | `'Alert description text goes he…` | Defaults to a placeholder sentence: always set it |
| `showIcon` | `boolean` | `true` |  |
| `dismissible` | `boolean` | `false` | Close icon at the end |

| Output | Emits | Notes |
| --- | --- | --- |
| `(dismiss)` | `void` | Emitted by the close icon (`aria-label="Close"`, fixed English) |


Use for form errors, inline insights in cards ("3 licenses unused 30+ days — downgrade could save $135/mo"),
and results of an action within a section.

## Banner

Full-width strip with a 4px start-side accent border, for page- or section-level messages.

**`<appcore-banner>`** · class `BannerComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `type` | **`Information`** · `Success` · `Warning` · `Error` | `'Information'` | Tint bg (`*.light`), accent `*.main` |
| `title` | `string` | `''` | Title 14px / 600, description 12px |
| `description` | `string` | `'Banner message goes here.'` |  |
| `showIcon` | `boolean` | `true` | info · check_circle · warning · error, 20px |
| `dismissible` | `boolean` | `false` |  |
| `actionLabel` | `string` | `''` | Small text button in the banner's text color |

| Output | Emits | Notes |
| --- | --- | --- |
| `(dismiss)` | `void` |  |
| `(action)` | `void` |  |


Padding 12px × 16px, 8px gap, `role="alert"`. Text is `*.dark` (Warning uses `$text-primary`).

Place directly under the NavBar (system notice, trial ending, maintenance) or at the top of a page section.
Max one banner per page; stack Alerts inside content instead.

| Choose | When |
| --- | --- |
| `Banner` | Affects the whole page / account; persistent until dismissed or resolved |
| `Alert` | Relates to a card, form or section; inline with content |
| `MatSnackBar` | Transient confirmation after an action ("Invoice sent"), auto-hides |
| `DialogueBox` | Needs a decision before continuing |

---

## Loaders

| Component | Look | Use |
| --- | --- | --- |
| `InlineLoader` | 24px spinner: blue arc on a light-blue ring over a gray disc | Inside buttons, cells, small areas |
| `InlineLoaderWithText` | `state`: **`Active`** (spinner) · `Success` (green `check_circle`) · `Error` (red `error`) + 14px `label` | Background tasks: "Saving…" → "Saved" / "Failed" |
| `ContentLoaderDots` | Four pulsing dots (8→12px, light → main blue), 16px padding | Loading a card or panel body |
| `PageLoader` | 80px spinner on a white 80px disc, over `overlay.medium`, full screen | Initial app load, blocking route changes |
| `Overlay` | Full-screen dim, `type` **`Light`** (40%) · `Dark` (70%), `(overlayClick)` | Behind custom panels |

Selectors: `appcore-inline-loader`, `appcore-inline-loader-with-text` (`state` **`Active`** · `Success` · `Error`, `label`), `appcore-content-loader-dots`,
`appcore-page-loader` (`visible`, default `true`), `appcore-overlay` (`visible`, `type` `Light` · `Dark`, output `(overlayClick)`).
`inline-loader`, `content-loader-dots` and `page-loader` have `role="status"` with a fixed English `aria-label="Loading"`; `overlay` is `role="presentation"`.
The text loader has no label input beyond `label`: put the context in it ("Loading customers").

Loading guidance:
- < 300ms: show nothing. 300ms–2s: inline loader or dots in place. > 2s or full page: `appcore-page-loader` or a CSS skeleton matching the layout (Angular Material has none).
- Keep the page frame (NavBar, Header, card outlines) visible; load content inside.
- Prefer skeletons for tables and KPI rows so the layout does not jump (build them with token-colored CSS blocks and `prefers-reduced-motion`-safe animation).
- Buttons that trigger requests use `state="loading"` instead of a separate spinner.
