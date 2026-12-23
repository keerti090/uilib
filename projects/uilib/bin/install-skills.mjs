#!/usr/bin/env node
// Installs the uilib agent skills (/implement-design, /create-poc and the uilib-design-system reference) into a project.
// Usage: npx uilib-skills [--dir <target>]      default target: ./.github/skills  (GitHub Copilot, VS Code)
//        npx uilib-skills --dir .claude/skills   for Claude Code
import { cpSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills');
const i = process.argv.indexOf('--dir');
const dest = resolve(process.cwd(), i > -1 && process.argv[i + 1] ? process.argv[i + 1] : '.github/skills');

if (!existsSync(src)) { console.error(`uilib-skills: no skills folder at ${src}`); process.exit(1); }
const names = readdirSync(src, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
for (const n of names) cpSync(join(src, n), join(dest, n), { recursive: true, force: true });
console.log(`uilib-skills: installed ${names.join(', ')} into ${dest}`);
console.log('Open Copilot Chat (agent mode) and type /implement-design or /create-poc.');
