# uilib Components: Actions and Inputs

> **Read [design.md](design.md) first.** It holds the ten non-negotiable rules, the
> anti-pattern examples and the definition of done. The ones missed most often: library
> components only, token aliases only (no raw hex), one primary action per region, status is
> never color alone, and if nothing in the library fits, name it as a gap rather than
> inventing a component (rule 10). Every prototype ends with a component manifest.

Button, ActionBar, Input, Combobox, Checkbox, CheckboxGroup, RadioButton, RadioButtonGroup, Toggle,
SegmentedControl, NumericStepper, DatePicker, DateRangePicker, MonthPicker.

All are standalone Angular components: add the class to your component's `imports`, then use the selector shown under each
heading. Defaults are in the **Default** column. Outputs are `(name)` event bindings; where an input `x` has an output `xChange`
you can two-way bind it with `[(x)]`. Many text defaults are Storybook placeholders (`'Label'`, `'Help Text'`, `'Button'`):
always set the text inputs you show, and pass `""` to hide an optional text.

---

## Button

Built on Angular Material `mat-button`. The workhorse action.

**`<appcore-button>`** · class `ButtonComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(buttonClick)` | `void` | The click output. Use it, not `(click)`. There is no `disabled` input: use `state="disabled"` |

Content slots: `[leftIconSwap]`, `[rightIconSwap]`.


Visuals:

| Type | Look | Use for |
| --- | --- | --- |
| `primary` | Filled `$primary-main`, white text; hover blue-70, pressed blue-80 | The one main action of a view, form submit |
| `secondary` | 1px blue outline, blue text, white bg | Cancel, alternative actions, paired with primary |
| `tertiary` | Text only, blue | Low-emphasis actions in toolbars and cards |
| `toned` | `$primary-light` fill, blue text | Medium emphasis, e.g. "Add filter", in-card actions |
| `link` | Underlined blue text, 4px side padding | Navigation-like actions: "View report ↗", "Reorder widgets" |

States: `disabled` = gray fill / gray text, not focusable; `loading` = a loading glyph replaces the label;
`error` = filled red (destructive confirm, e.g. "Delete"); `success` = filled green (e.g. "Saved").

Rules:
- One `primary` per region. Pair **Cancel** (`secondary`) left of **Confirm** (`primary`) in footers, both 120px wide in dialogs.
- Icon-only buttons are still `appcore-button` with `[buttonText]="false"` and a meaningful `label` ("Delete invoice").
- Use `small` in dense toolbars, tables and cards; `medium` in forms; `large` on landing / auth CTAs.
- Labels are verbs: "Save dashboard", "Add customer", not "OK".

```html
<appcore-button label="Save dashboard" type="primary" size="small" (buttonClick)="save()"></appcore-button>
<appcore-button label="View report" type="link" size="small" [showRightIcon]="true" rightIconName="open_in_new"></appcore-button>
<appcore-button label="Delete invoice" [buttonText]="false" [showLeftIcon]="true" leftIconName="delete" type="tertiary"></appcore-button>
<appcore-button label="Saving" state="loading"></appcore-button>
```

---

## ActionBar

A compact toolbar of icon (or text) buttons in up to three sets separated by dividers, plus a kebab.

**`<appcore-actionbar>`** · class `ActionbarComponent` · standalone.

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

Shapes:

- `ActionBarButtonConfig` = `{ icon: string; iconSet?: 'material' \| 'asset'; }`
- `ActionBarTextButtonConfig` = `{ label: string; leftIconName?: string; }`


Look: icon buttons with 4px padding, 8px radius, `$text-secondary` icons, `$gray-30` hover;
24px-tall 1px dividers between sets; kebab (`more_vert`) sits in a `$gray-30` rounded container.

Use above tables and lists for bulk actions (add, filter, attach, delete, export).

> **Gap:** `appcore-actionbar` has **no outputs** (the source emits nothing when a button is pressed), so it can show a
> toolbar but cannot react to clicks. When the actions must do something, use a row of `appcore-button type="tertiary"`
> with `(buttonClick)` instead and list the ActionBar under `gaps`.

---

## Input

Custom field with a separate label row, affixes, clear button and info button (imports the Material form-field and input modules).

**`<appcore-input>`** · class `InputComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(valueChange)` | `string \| number \| null` |  |
| `(inputFocus)` | `FocusEvent` |  |
| `(inputBlur)` | `FocusEvent` |  |
| `(keydown)` | `KeyboardEvent` |  |
| `(keyup)` | `KeyboardEvent` |  |
| `(enter)` | `Event` |  |
| `(paste)` | `ClipboardEvent` |  |
| `(cleared)` | `void` | The clear (`cancel`) button appears when the field has a value; its `aria-label` is fixed English "Clear" |
| `(infoClick)` | `MouseEvent` |  |

Content slots: `[appcoreLabelSuffix]` (e.g. an "Optional" badge after the label), `[appcorePrefix]`, `[appcoreSuffix]` (custom affix content).


Look: white field, 1px `$gray-70` outline, 8px radius; hover dark outline; focus 2px blue;
error red outline and red help text; disabled gray fill and gray text. Min width 200px.

```html
<appcore-input label="Company name" placeholder="e.g. Techify Inc" helpText="As registered" [required]="true"></appcore-input>
<appcore-input label="Amount" type="prefix-suffix" prefixText="$" suffixText="USD" size="small" helpText=""></appcore-input>
<appcore-input label="Email" state="error" helpText="Enter a valid email address" [(value)]="email"></appcore-input>
```

For auth pages a Material `mat-form-field` (floating label) is acceptable once restyled with token aliases.
Do not mix both styles on one form. `helpText` defaults to `'Help Text'`: set it, or pass `helpText=""` / `[showHelpText]="false"`.

---

## Combobox

Single-select dropdown. Plain select by default, type-to-filter with `searchable`.

**`<appcore-combobox>`** · class `ComboboxComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(valueChange)` | `string` |  |
| `(selectionChange)` | `ComboboxOption \| null` |  |

Shapes:

- `ComboboxOption` = `{ value: string; label: string; disabled?: boolean; }`


```html
<appcore-combobox label="Date range" size="sm" [options]="rangeOptions" [(value)]="range"></appcore-combobox>
```

with `rangeOptions = [{ value: 'ytd', label: 'Year to Date' }, { value: 'mtd', label: 'Month to Date' }]` in the component class.

Use `sm` for filter bars and page toolbars, `md` in forms. There is no multi-select: use `appcore-checkbox-group`, or Material `mat-select multiple` restyled with tokens (list it under `gaps`).

---

## Checkbox

Checkbox with label and description.

**`<appcore-checkbox>`** · class `CheckboxComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(checkedChange)` | `boolean` |  |


Layout: box top-aligned with the first label line, 8px gap.

## CheckboxGroup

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(selectionChange)` | `CheckboxItem[]` | Returns the full updated list |

Shapes:

- `CheckboxItem` = `{ id: string; label: string; checked: boolean; description?: string; disabled?: boolean; }`


---

## RadioButton / RadioButtonGroup

Prefer the group for normal use; `appcore-radio-button` alone is for custom layouts (label 12 / 14 / 16px for `sm` / `md` / `lg`).

**`<appcore-radio-button>`** · class `RadioButtonComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(valueChange)` | `string` |  |

**`<appcore-radio-button-group>`** · class `RadioButtonGroupComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `RadioButtonItem[]` | `[]` |  |
| `value` | `string` | `''` |  |
| `groupLabel` | `string` | `''` | 500 weight label, sized with `size` |
| `groupDescription` | `string` | `''` |  |
| `orientation` | **`vertical`** (12px gap) · `horizontal` · `horizontal-next-row` (16px gap, wraps) | `'vertical'` |  |
| `size` | `RadioButtonSize` | `'md'` |  |
| `disabled` | `boolean` | `false` |  |

| Output | Emits | Notes |
| --- | --- | --- |
| `(valueChange)` | `string` |  |

Shapes:

- `RadioButtonItem` = `{ id: string; label: string; value: string; disabled?: boolean; }`


Use radios for 2–6 mutually exclusive options that should all be visible; use Combobox beyond that,
SegmentedControl for switching views.

---

## Toggle

Immediate on/off settings (no Save button needed). Input `checked` + output `(checkedChange)` support `[(checked)]`.

**`<appcore-toggle>`** · class `ToggleComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `''` |  |
| `checked` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `size` | `sm` · `md` · `lg` | `'md'` |  |

| Output | Emits | Notes |
| --- | --- | --- |
| `(checkedChange)` | `boolean` |  |


Label size is 12 / 12 / 14px for `sm` / `md` / `lg`.

Label describes the setting, not the state: "Email notifications", not "On". Checked track is `$primary-main`.

---

## SegmentedControl

Exclusive choice; one option is always selected. Pass `items` (the component renders the segments itself); `app-segmented-control-item` is the internal segment.

**`<app-segmented-control>`** · class `SegmentedControlComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `items` | `SegmentItem[]` | `(see source)` | 2–5 items `{ label, icon?, disabled? }`. The default value is a 3-item sample: always pass your own |
| `size` | `SegmentSize` | `'M'` |  |
| `selectedIndex` | `number` | `0` |  |
| `disabled` | `boolean` | `false` |  |

| Output | Emits | Notes |
| --- | --- | --- |
| `(selectedIndexChange)` | `number` |  |

Shapes:

- `SegmentItem` = `{ label: string; icon?: string; iconSet?: 'material' \| 'asset'; iconSrc?: string; disabled?: boolean; }`

**`<app-segmented-control-item>`** · class `SegmentedControlItemComponent` · standalone.

| Input | Type / values | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | `'Label'` |  |
| `size` | `S` · **`M`** · `L` | `'M'` |  |
| `state` | `default` · `hover` · `selected` · `disabled` · `disabled-selected` | `'default'` |  |
| `showIcon` | `boolean` | `false` |  |
| `iconName` | `string` | `'add'` |  |
| `iconSet` | `material` · `asset` | `'material'` |  |
| `iconSrc` | `string` | — |  |

| Output | Emits | Notes |
| --- | --- | --- |
| `(itemClick)` | `void` |  |


Look: `$bg-page` (gray) track with 4px padding and 4px gaps; segments 6px radius,
`$text-secondary` 500 text; selected segment is white with `$primary-main` text and a subtle shadow.

Use to switch the view of the same data (Revenue / Subscriptions, Chart / Table). Not for navigation between pages (use `mat-tab-group`).

---

## NumericStepper

Quantity / count input with − and + buttons. Arrow Up / Down also step.

**`<appcore-numeric-stepper>`** · class `NumericStepperComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(valueChange)` | `number` |  |


Look: 160px wide, 8px padding, 1px `$gray-70` border, 8px radius; blue border on focus, red on error,
gray fill when disabled. Buttons disable at min / max.

Use for license seats and quantities in carts and order forms. The − / + buttons have fixed English `aria-label`s ("Decrement" / "Increment").

---

## DatePicker

Single date with a custom calendar popover.

**`<appcore-datepicker>`** · class `DatePickerComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(valueChange)` | `Date \| null` |  |


Look: trigger = white box, 1px border, `calendar_today` icon, value or secondary placeholder, clear button.
Popover = 280px white panel, 1px divider border, shadow 3, header with ‹ Month YYYY ›, 7-column grid
(Su–Sa, 12px), 4px-radius day cells. Selected day = `$primary-main` fill, white text. Today = blue text with a 4px dot.
Hover = `$primary-light`. Days outside the month are muted.

## DateRangePicker

Same props as DatePicker but `value: { start, end } | null`. Popover is 560px wide with two months side by side
and a vertical divider. Start / end days are filled blue; days in between are `$primary-light`.
Defaults: "Previous month", "Next month", "Clear date range".

**`<appcore-daterangepicker>`** · class `DateRangePickerComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(valueChange)` | `DateRange \| null` |  |

Shapes:

- `DateRange` = `{ start: Date \| null; end: Date \| null; }`


## MonthPicker

`value: { year, month } | null` (month 0–11), `minValue`, `maxValue`, `prevYearLabel`, `nextYearLabel`, `clearLabel`.
Popover: 280px, year header with ‹ ›, 4×3 grid of Jan–Dec. Selected = blue fill; current month = 500 weight.

**`<appcore-monthpicker>`** · class `MonthPickerComponent` · standalone.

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

| Output | Emits | Notes |
| --- | --- | --- |
| `(valueChange)` | `MonthValue \| null` |  |

Shapes:

- `MonthValue` = `{ year: number; month: number; }`


Use for billing periods, invoice months and report ranges.

---

## Choosing an input

| Situation | Use |
| --- | --- |
| Free text, numbers with units | `Input` (`prefix-suffix` for $, %, units) |
| One of many (≤ 10) | `Combobox` |
| One of many (> 10), or remote search | `Combobox searchable` |
| One of 2–6, all visible | `RadioButtonGroup` |
| Several of a list | `CheckboxGroup` (with `showSelectAll` for long lists) |
| Instant on/off setting | `Toggle` |
| Accept terms / single opt-in | `Checkbox` |
| Switch the view of data | `SegmentedControl` |
| Small integer quantity | `NumericStepper` |
| Date / range / month | `DatePicker` / `DateRangePicker` / `MonthPicker` |

## Form field conventions

- Label above the field, 4px gap; helper text below, 12px `$text-secondary`; error text replaces helper text in `$error-main`.
- Vertical rhythm between fields: 16px (`gap: 2`). Between field groups: 24–32px with an `h3`/`h4` group title.
- Mark required fields with `*` (or mark optional ones with "(optional)"; pick one convention per form).
- Validate on blur and on submit; show an `Alert type="Error"` summary at the top of long forms on submit.
- Primary submit button bottom-end of the form (`alignSelf: 'flex-end'`), secondary Cancel to its left.
