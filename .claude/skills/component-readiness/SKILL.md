---
name: component-readiness
description: Audit an Angular + Storybook component in projects/uilib against the market-readiness checklist (accessibility, responsive, states, tokens, i18n, performance, testing, docs, release). Use when asked to review, audit, or sign off a component, or to check it is accessible, responsive or scalable.
---

# Component Market-Readiness Audit

Audits one component (or all) in `projects/uilib/src/lib/<name>/` against [checklist.md](checklist.md).

## Workflow

1. **Pick the target.** A component folder name (e.g. `buttons`) or `all`.
2. **Run the static scan:** `bash .claude/skills/component-readiness/scripts/audit.sh <folder|all>`.
   It greps for objectively checkable violations (hard-coded colors/px, `margin-left`, missing OnPush,
   `(click)` on non-buttons, missing aria, missing `prefers-reduced-motion`, missing stories/a11y, etc.).
   Its output is evidence, not a verdict: false positives are possible, so read the flagged lines.
3. **Read the component** (`.component.ts`, its `.scss`, `.stories.ts`) and judge each checklist item
   the scan cannot decide (keyboard pattern, focus management, states, API shape, docs).
4. **Report per component**, one table per section 1-10:
   `item | PASS / FAIL / N/A / NEEDS-MANUAL | evidence (file:line) | fix`.
   - Items needing a browser or screen reader (VoiceOver/NVDA, zoom, cross-browser, forced-colors,
     real contrast) are `NEEDS-MANUAL`. Never mark them PASS from code reading alone.
   - N/A requires a one-line reason.
5. **Gate.** Stable only if sections 1, 3, 4, 8, 9 are 100% complete and 2, 5, 6, 7, 10 are complete or N/A.
   State the resulting status: Alpha / Beta / Stable.
6. **Fix only if asked.** Audit first; propose fixes ordered by severity (a11y blockers first).
   Do not edit components during an audit unless the user says to.

## Rules

- Prefer native elements; ARIA only where native semantics fall short.
- Tokens only: no raw colors, spacing, radii, shadows, font sizes or z-index in component styles.
- Logical CSS properties (`margin-inline-start`) for RTL.
- Standalone, OnPush (or signals), cleaned-up subscriptions, strict types, no `any`.
- Every story set must cover each variant/state/size plus dark, RTL and narrow-container stories.
- Be honest about unchecked items; a long NEEDS-MANUAL list is better than false PASSes.
