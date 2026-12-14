#!/usr/bin/env node
// Builds ai/figma-make-guidelines.md: one condensed file for tools with small context (Figma Make, chat UIs).
// Everything is copied from the design*.md files, so it cannot drift. Usage: node ai/eval-pack/build-guidelines.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const AI = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(AI, f), 'utf8');
const section = (text, re) => { // from the heading matching re to the next heading of same or higher level
  const lines = text.split('\n'); const i = lines.findIndex((l) => re.test(l)); if (i < 0) return '';
  const level = lines[i].match(/^#+/)[0].length; let j = i + 1;
  while (j < lines.length && !(/^#+\s/.test(lines[j]) && lines[j].match(/^#+/)[0].length <= level)) j++;
  return lines.slice(i, j).join('\n').replace(/\n---\s*$/, '').trim();
};

const design = read('design.md');
const out = [];
out.push(`# uilib design system: guidelines for AI prototyping (Angular)

Build every screen with the **uilib** Angular standalone components (selectors such as \`appcore-button\`, \`app-badge\`),
Angular Material for anything the library does not wrap, and SCSS token aliases. Never hand-draw a control the library has.
This file is a condensed copy of the full docs in \`ai/design*.md\` (generated, do not edit).

## Setup

Library components are standalone: add each class to the \`imports\` of your screen component and import it from \`'uilib'\`
(\`AvatarComponent\` / \`AvatarGroupComponent\` are not exported from the package entry point). Style your own markup in SCSS that
starts with \`@use 'prototype-tokens' as *;\` (aliases such as \`$primary-main\`, \`$text-secondary\`, \`$sp-16\`, \`$radius\`).
The aliases ship in the package: add \`"stylePreprocessorOptions": { "includePaths": ["node_modules/uilib/styles"] }\` to the build options in \`angular.json\`.
Add the Inter and Material Symbols Rounded font links to the host page. If the packages cannot be installed, say so and
write plain HTML + CSS with the colours and sizes below, keeping the uilib selector and input names, and mark the result "route B".
`);
out.push(section(design, /^## What the product looks like/));
out.push(section(design, /^## How a screen is built here/));
out.push(section(design, /^## Non-negotiable rules/));
out.push(section(design, /^## Known gaps/));
out.push(section(design, /^## Anti-patterns/));
out.push(section(design, /^## Component inventory/));
out.push(section(design, /^## Component manifest/));

// foundations essentials
const f = read('design-foundations.md');
out.push('## Foundations (essentials)\n');
for (const re of [/^### 1\.1 /, /^### 2\.1 /, /^#### ?|^### 4\.1 /, /^### 4\.3 /, /^## 6\. /]) { const s = section(f, re); if (s) out.push(s.replace(/^#+/, '###')); }

// patterns
const p = read('design-patterns.md');
out.push('## Page patterns\n');
for (const re of [/^## 1\. Application shell/, /^## 2\. Card/, /^## 10\. States/]) { const s = section(p, re); if (s) out.push(s.replace(/^#+/, '###')); }

// components: heading, intro line, first table, first code block
out.push('## Components (props, defaults in bold)\n');
for (const file of ['design-components-inputs.md', 'design-components-display.md', 'design-components-navigation-overlays.md']) {
  for (const block of read(file).split(/^## /m).slice(1)) {
    const lines = block.split('\n'); const title = lines[0];
    if (/^(Choosing|Form field|Material pieces|Navigation model|Modal accessibility)/.test(title)) continue;
    const intro = lines.slice(1).find((l) => l.trim() && !l.startsWith('|') && !l.startsWith('```')) ?? '';
    const t0 = lines.findIndex((l) => l.startsWith('|')); let t1 = t0; while (t0 >= 0 && t1 < lines.length && lines[t1].startsWith('|')) t1++;
    const table = t0 >= 0 ? lines.slice(t0, t1).join('\n') : '';
    const c0 = lines.findIndex((l) => l.startsWith('```html')); const c1 = c0 >= 0 ? lines.indexOf('```', c0 + 1) : -1;
    const code = c0 >= 0 && c1 > c0 ? lines.slice(c0, c1 + 1).join('\n') : '';
    out.push([`### ${title}`, intro, table, code].filter(Boolean).join('\n\n'));
  }
}
out.push(section(design, /^## Prototype definition of done/));
const text = out.filter(Boolean).join('\n\n') + '\n';
writeFileSync(join(AI, 'figma-make-guidelines.md'), text);
console.log(`ai/figma-make-guidelines.md: ${(text.length / 1024).toFixed(1)} KiB, ~${Math.round(text.length / 4)} tokens`);
