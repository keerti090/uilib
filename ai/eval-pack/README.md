# Design docs eval pack (Angular)

Checks two things:

1. **Can the `ai/design*.md` files be read and trusted?** Each file must be readable, link correctly, agree
   with the others, and match the components, selectors, inputs and outputs in `projects/uilib/src/lib`.
2. **Do agents that read them build with the same components?** Several agents get the same four prototype
   briefs. The briefs describe needs in plain words ("a status label", "a quantity control"), not component
   names, so the pack sees whether every agent maps a need to the same uilib component.

The docs and the checker both read `ai/api.json`, generated from the component source, so the docs cannot drift:

```bash
node ai/eval-pack/extract-api.mjs   # regenerate ai/api.json after changing a component
```

## 1. Check the docs (no agents, about 1 second)

```bash
node ai/eval-pack/check-docs.mjs          # exit 1 on any ERROR; --json for machine output
```

| Check | What fails it |
| --- | --- |
| Readable | Missing, empty, invalid UTF-8, encoding damage, file permissions that block other users |
| Index | `design.md` "Which file to load" table missing a file or listing one that does not exist |
| Links | Relative link or `#anchor` that does not resolve |
| Cross-file claims | A sub-doc citing rules, examples or sections in `design.md` that are not there |
| Docs ↔ code | A component that no doc mentions; a doc naming a component or selector that does not exist |
| Props | An input or output in a props table, or in an HTML example, that is not on the component; a literal value outside the input's type |
| Tokens | A `$alias` or token in the docs that `_prototype-tokens.scss` or the library styles do not define |

## 2. Run agents and compare

An agent builds one standalone component: `screen.component.ts` + `.html` + `.scss` + `manifest.json`.

```bash
bash ai/eval-pack/run.sh 3                   # every task, 3 Claude Code agents each
bash ai/eval-pack/run.sh 2 dashboard         # one task, 2 agents
node ai/eval-pack/check-runs.mjs             # re-grade existing runs -> runs/report.md
```

For chat UIs that cannot read files (Qwen, ChatGPT, Gemini…) add `--chat` and attach `ai/figma-make-guidelines.md`:

```bash
node ai/eval-pack/prompt.mjs dashboard qwen --chat | pbcopy
```

The chat reply has four code blocks (ts, html, scss, json). Save them as `runs/qwen/dashboard/screen.component.ts`,
`screen.component.html`, `screen.component.scss` and `manifest.json`. Doc-read checks are skipped in chat mode.

For other tools (Cursor, Copilot, v0…), print the prompt and paste it in, with the agent name as the folder:

```bash
node ai/eval-pack/prompt.mjs customers-list cursor > /tmp/prompt.md
```

### See what the agents built

```bash
node ai/eval-pack/make-stories.mjs   # copies runs into src/stories/prototypes-eval/ (git-ignored)
npm run storybook                    # open "Eval runs"
```

Run `make-stories.mjs` again whenever runs change. Storybook compiles the screens, so an agent's compile error shows
there too.

### What the report shows

- **Need table:** for every need in the brief, the component each agent used, and whether all agents agree.
- **Needs met:** how many needs used the component the docs prescribe (`tasks.json` → `expect`). A component counts as
  used when its selector appears in the template.
- **Read-check:** 2 questions per doc whose answers exist only in that doc. No correct answer for a file means
  there is no evidence the agent read it, whatever `docsRead` claims.
- **Compiler errors:** every screen is compiled with `ngc` and `strictTemplates` against the real inputs. A screen can
  choose the right components and still fail (wrong input name, a value outside a union type, a missing import).
- **Component overlap:** mean pairwise Jaccard of the uilib components each agent rendered.
- **Issues:** selectors that do not exist, Angular Material where a uilib component exists (`mat-checkbox`, `mat-raised-button`,
  `matInput`, `MatDialog`…), native `<button>` / `<input>`, raw hex, `left` / `right` instead of start / end, a missing
  `@use 'prototype-tokens'`, a manifest that claims components the template does not render.

### Reading the results

- Agents agree and all needs met → the docs steer well.
- Agents agree but on the wrong component → the docs point the wrong way for that need.
- Agents disagree → the docs are ambiguous for that need; the table shows which section to tighten.
- Read-check fails for one file across agents → that file is hard to find, too long, or not linked strongly enough.

Folders ending in `-patched` (e.g. `runs/gpt-patched/`) are hand-fixed copies for viewing in Storybook; the grader ignores them.

## Any prompt (not just the four tasks)

The four task ids are only fixed test briefs. To try your own request:

```bash
node ai/eval-pack/prompt.mjs pricing-page gpt --brief "A pricing page with 3 plans, a billing toggle and an FAQ" --chat | pbcopy
```

Save the output to `runs/gpt/pricing-page/` as usual. Free-form runs are checked for invented selectors, Material used
instead of uilib, raw hex, direction properties and compiler errors, but have no expected-component table.

## Files

| File | Purpose |
| --- | --- |
| `tasks.json` | The 4 briefs, the expected component per need, and the Material / native bypass lists |
| `read-check.json` | Read-check questions and accepted answers |
| `agent-prompt.md`, `agent-prompt-chat.md` | Prompt templates (file-writing agents, chat tools) |
| `prompt.mjs` | Fills a template for one task and agent |
| `run.sh` | Runs Claude Code headless N times per task, then grades |
| `extract-api.mjs` | Reads the component source and writes `ai/api.json` |
| `check-docs.mjs` | Static checks of the docs against `api.json` and the token files |
| `check-runs.mjs` | Grades runs (template scan + `ngc`) and writes `runs/report.md` |
| `make-stories.mjs` | Copies runs into Storybook as stories |
| `avatar-entry.ts` | Lets `import … from 'uilib/avatar'` resolve (Avatar is not in the package entry point) |
| `figma-variables.css` | Figma variables export (CSS). Source of truth for token names and values; re-export from Figma when variables change. `check-docs.mjs` fails if the SCSS differs |
| `token-table.mjs` | Regenerates section 1.8 of `design-foundations.md` from `figma-variables.css` (`check-docs.mjs` fails when it is stale) |
| `build-guidelines.mjs` | Regenerates `ai/figma-make-guidelines.md`, a single-file copy of the docs for Figma Make and chat tools. Re-run after editing any `design*.md` |

The prototype SCSS alias partial is `projects/uilib/src/styles/_prototype-tokens.scss`.
