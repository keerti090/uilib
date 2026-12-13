You are building a prototype screen with the **uilib** design system (Angular 18, standalone components,
Angular Material, SCSS). The full guidelines are in the attached file `figma-make-guidelines.md` (or pasted above).
Read all of it before writing code, and follow it exactly. You cannot install packages here: write the code as if
`uilib` and `@angular/material` are installed, and import library components from `'uilib'`
(`AvatarComponent` / `AvatarGroupComponent` from `'uilib/avatar'`). Do not define your own versions of library components.

Task id: **{{TASK_ID}}**

{{BRIEF}}

Reply with exactly four fenced code blocks and nothing else, in this order:

1. A `ts` block: `screen.component.ts`, a standalone `ScreenComponent` (selector `proto-screen`) with
   `templateUrl: './screen.component.html'` and `styleUrl: './screen.component.scss'`.
2. An `html` block: `screen.component.html` (use the exact selectors and input names from the guidelines).
3. A `scss` block: `screen.component.scss`, starting with `@use 'prototype-tokens' as *;`, token aliases only.
4. A `json` block with this shape:

```json
{
  "agent": "{{AGENT}}",
  "task": "{{TASK_ID}}",
  "mode": "chat",
  "components": [
    { "need": "status label", "component": "Badge", "source": "uilib", "docRef": "design-components-display.md#badge" }
  ],
  "gaps": ["needs the library does not cover, and what you used instead"]
}
```

`components` lists every UI need in the brief and the component you chose. `source` is `uilib`,
`angular-material` or `custom` (custom only for gaps).
