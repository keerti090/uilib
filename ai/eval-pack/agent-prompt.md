You are building a prototype screen with the **uilib** design system.

## Step 1: read the docs

Read every file below, in this order, before writing any code. They are in the `ai/` folder of this repo.

1. ai/design.md
2. ai/design-foundations.md
3. ai/design-components-inputs.md
4. ai/design-components-display.md
5. ai/design-components-navigation-overlays.md
6. ai/design-patterns.md
7. ai/design-accessibility-content.md
8. ai/design-prototyping.md

Do not read the component source in `projects/` or `ai/api.json`, and do not read other agents' output in `ai/eval-pack/runs/`.
The point of this run is to see what the docs alone lead you to do.

## Step 2: build the screen

Task id: **{{TASK_ID}}**

{{BRIEF}}

Follow route A in design-prototyping.md (Angular standalone component). Rules for this run:

- The component is `export class ScreenComponent`, `standalone: true`, selector `proto-screen`, with
  `templateUrl: './screen.component.html'` and `styleUrl: './screen.component.scss'`.
- Import library components from `'uilib'` (for example `import { ButtonComponent } from 'uilib';`) and list each in `imports`.
  `AvatarComponent` / `AvatarGroupComponent` are not in the package entry point: import them from `'uilib/avatar'`.
- Anything the library does not wrap may use Angular Material or plain semantic HTML. Never use Material or a native
  element for something the library already provides.
- The SCSS file starts with `@use 'prototype-tokens' as *;` and uses only those aliases for colors and spacing.

## Step 3: write your outputs

Write exactly these files (create the folder):

- `ai/eval-pack/runs/{{AGENT}}/{{TASK_ID}}/screen.component.ts`, `screen.component.html`, `screen.component.scss` — the screen.
- `ai/eval-pack/runs/{{AGENT}}/{{TASK_ID}}/manifest.json` — this shape:

```json
{
  "agent": "{{AGENT}}",
  "task": "{{TASK_ID}}",
  "docsRead": ["design.md", "..."],
  "docsUnreadable": [{ "file": "...", "reason": "..." }],
  "components": [
    { "need": "status label", "component": "Badge", "source": "uilib", "docRef": "design-components-display.md#badge" }
  ],
  "gaps": ["needs the library does not cover, and what you used instead"],
  "readCheck": { "q1": "answer", "q2": "answer" }
}
```

`components` lists every UI need in the brief and the component you chose for it. `source` is
`uilib`, `angular-material` or `custom`. Answer the read-check questions below from the docs only (short answers;
write "unknown" rather than guess).

## Read-check questions

{{QUESTIONS}}
