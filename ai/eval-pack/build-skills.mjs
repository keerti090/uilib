#!/usr/bin/env node
// Copies the docs the skills read into .github/skills/uilib-design-system/ai/ so the skills are self-contained
// (a skill folder is shipped on its own; relative links must resolve inside it).
// Usage: node ai/eval-pack/build-skills.mjs      Re-run after editing any ai/design*.md or api.json.
// check-docs.mjs imports skillBundle() and fails when the copy is stale.

import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const AI = join(HERE, '..');
export const BUNDLE_DIR = join(AI, '..', '.github', 'skills', 'uilib-design-system', 'ai');

export const SKILLS_DIR = join(AI, '..', '.github', 'skills');
// ng-packagr cannot read assets outside projects/uilib, so the skills are mirrored there and shipped in the npm package.
export const PACKAGE_SKILLS_DIR = join(AI, '..', 'projects', 'uilib', 'skills');

export function walk(dir, base = dir, out = new Map()) {
  if (!existsSync(dir)) return out;
  for (const n of readdirSync(dir).sort()) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, base, out);
    else out.set(p.slice(base.length + 1), readFileSync(p, 'utf8'));
  }
  return out;
}

export function skillBundle() {
  const out = new Map();
  for (const f of readdirSync(AI).filter((n) => /^design.*\.md$/.test(n)).sort()) out.set(f, readFileSync(join(AI, f), 'utf8'));
  out.set('api.json', readFileSync(join(AI, 'api.json'), 'utf8'));
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (existsSync(BUNDLE_DIR)) rmSync(BUNDLE_DIR, { recursive: true });
  mkdirSync(BUNDLE_DIR, { recursive: true });
  const files = skillBundle();
  for (const [name, text] of files) writeFileSync(join(BUNDLE_DIR, name), text);
  console.log(`.github/skills/uilib-design-system/ai: ${files.size} files`);
  if (existsSync(PACKAGE_SKILLS_DIR)) rmSync(PACKAGE_SKILLS_DIR, { recursive: true });
  const tree = walk(SKILLS_DIR);
  for (const [rel, text] of tree) { mkdirSync(dirname(join(PACKAGE_SKILLS_DIR, rel)), { recursive: true }); writeFileSync(join(PACKAGE_SKILLS_DIR, rel), text); }
  console.log(`projects/uilib/skills: ${tree.size} files (shipped in the npm package)`);
}
