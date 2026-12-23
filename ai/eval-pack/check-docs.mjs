#!/usr/bin/env node
// Static check of the ai/design*.md pack against itself and against the Angular source (via ai/api.json).
// Usage: node ai/eval-pack/check-docs.mjs [--json]      Exit code 1 if any ERROR is found.
// Run `node ai/eval-pack/extract-api.mjs` first if components changed.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildTable, currentBlock } from './token-table.mjs';
import { skillBundle, BUNDLE_DIR, SKILLS_DIR, PACKAGE_SKILLS_DIR, walk } from './build-skills.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const AI = join(HERE, '..');
const ROOT = join(AI, '..');
const SIZE_WARN = 45 * 1024;

const findings = [];
const add = (level, file, msg) => findings.push({ level, file, msg });

// ---------- api.json is current ----------
const API = JSON.parse(readFileSync(join(AI, 'api.json'), 'utf8'));
const bySelector = new Map(API.filter((c) => c.selector).map((c) => [c.selector, c]));
const apiTime = statSync(join(AI, 'api.json')).mtimeMs;
const newestSrc = Math.max(...API.map((c) => statSync(join(ROOT, c.file)).mtimeMs));
if (newestSrc > apiTime) add('WARN', 'api.json', 'a component source file is newer than api.json; run node ai/eval-pack/extract-api.mjs');

// ---------- 1. every design*.md is readable ----------
const docFiles = readdirSync(AI).filter((f) => /^design.*\.md$/.test(f)).sort();
const docs = {};
for (const f of docFiles) {
  const p = join(AI, f);
  try {
    const buf = readFileSync(p);
    const text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
    if (!text.trim()) add('ERROR', f, 'file is empty');
    if (text.includes('�')) add('ERROR', f, 'contains U+FFFD replacement characters (encoding damage)');
    if (!/^# /m.test(text)) add('WARN', f, 'no H1 heading');
    if (buf.length > SIZE_WARN) add('WARN', f, `${(buf.length / 1024).toFixed(1)} KiB; may be truncated by some agents`);
    const mode = statSync(p).mode & 0o777;
    if (!(mode & 0o044)) add('WARN', f, `permissions ${mode.toString(8)}: not readable by group/others`);
    docs[f] = text;
  } catch (e) { add('ERROR', f, `unreadable: ${e.message}`); }
}
if (!docs['design.md']) add('ERROR', 'design.md', 'entry file missing');

// ---------- 2. index ----------
const indexLinks = new Set();
if (docs['design.md']) {
  const section = docs['design.md'].split(/^## Which file to load/m)[1]?.split(/^---/m)[0] ?? '';
  for (const m of section.matchAll(/\]\(([^)#]+\.md)\)/g)) indexLinks.add(m[1]);
  for (const f of docFiles) if (!indexLinks.has(f)) add('ERROR', 'design.md', `"Which file to load" table does not list ${f}`);
  for (const l of indexLinks) if (!docFiles.includes(l)) add('ERROR', 'design.md', `"Which file to load" lists ${l}, which does not exist`);
}

// ---------- 3. links and anchors ----------
const slug = (h) => h.trim().toLowerCase().replace(/[`*_~]/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
const anchors = {};
for (const [f, t] of Object.entries(docs)) {
  anchors[f] = new Set(); let fence = false;
  for (const line of t.split('\n')) { if (line.startsWith('```')) fence = !fence; const m = !fence && line.match(/^#{1,6}\s+(.*)$/); if (m) anchors[f].add(slug(m[1])); }
}
for (const [f, t] of Object.entries(docs)) {
  for (const m of t.replace(/```[\s\S]*?```/g, '').matchAll(/\]\(([^)\s]+)\)/g)) {
    const href = m[1]; if (/^(https?:|mailto:)/.test(href)) continue;
    const [path, anchor] = href.split('#');
    const target = path ? join(AI, path) : join(AI, f); const tname = path ? relative(AI, target) : f;
    if (path && !existsSync(target)) { add('ERROR', f, `broken link → ${href}`); continue; }
    if (anchor && anchors[tname] && !anchors[tname].has(anchor)) add('ERROR', f, `link anchor not found → ${href}`);
  }
}

// ---------- 4. cross-file promises about design.md ----------
if (docs['design.md']) {
  const rulesBlock = docs['design.md'].split(/^## Non-negotiable rules/m)[1]?.split(/^---/m)[0] ?? '';
  const ruleCount = (rulesBlock.match(/^\d+\.\s/gm) || []).length;
  const words = { ten: 10, nine: 9, eleven: 11, twelve: 12, eight: 8 };
  const checks = [
    { re: /\b(ten|nine|eleven|twelve|eight) non-negotiable rules/i, test: (m) => words[m[1].toLowerCase()] === ruleCount, why: (m) => `says design.md has "${m[1]} non-negotiable rules"; it lists ${ruleCount}` },
    { re: /\(rule (\d+)\)/i, test: (m) => Number(m[1]) <= ruleCount, why: (m) => `cites "rule ${m[1]}"; design.md lists only ${ruleCount}` },
    { re: /anti-pattern examples/i, test: () => /anti-pattern/i.test(docs['design.md']), why: () => 'promises "anti-pattern examples" in design.md; there are none' },
    { re: /component manifest/i, test: () => /manifest/i.test(docs['design.md']), why: () => 'requires "a component manifest"; design.md never defines one' },
  ];
  for (const [f, t] of Object.entries(docs)) if (f !== 'design.md') for (const c of checks) { const m = t.match(c.re); if (m && !c.test(m)) add('ERROR', f, c.why(m)); }
}

// ---------- 5. components: docs ↔ code ----------
// Rows of the "Anti-patterns" table show wrong code on purpose: only their right-hand cell is checked.
const dropAntiLeft = (text) => text.replace(/(## Anti-patterns[\s\S]*?)(?=\n---|$)/, (sec) => sec.split('\n').map((l) => (l.startsWith('| ') && !l.startsWith('| Don') && !l.startsWith('| ---') ? '| ' + l.split(/(?<!\\)\|/).slice(2).join('|') : l)).join('\n'));
const allText = Object.values(docs).join('\n');
for (const c of API) {
  if (!c.selector || c.class === 'UilibComponent') continue;
  if (!allText.includes('`<' + c.selector + '>`') && !allText.includes('`' + c.selector + '`')) add('ERROR', 'docs', `${c.class} (${c.selector}) exists in source but its selector is never documented`);
  if (!allText.includes(c.class)) add('ERROR', 'docs', `${c.class} exists in source but its class name is never mentioned`);
}
for (const [f, t0] of Object.entries(docs)) {
  const t = dropAntiLeft(t0);
  for (const m of t.matchAll(/<\/?((?:app|appcore|AppCore)-[A-Za-z-]+)/g)) {
    if (!bySelector.has(m[1])) add('ERROR', f, `uses selector <${m[1]}>, which does not exist (similar: ${[...bySelector.keys()].filter((k) => k.toLowerCase() === m[1].toLowerCase()).join(', ') || 'none'})`);
  }
}

// ---------- 6. props tables match @Input / @Output ----------
for (const f of docFiles.filter((x) => x.startsWith('design-components-'))) {
  const blocks = docs[f].split(/\*\*`<([^>]+)>`\*\*/).slice(1);
  for (let i = 0; i < blocks.length; i += 2) {
    const sel = blocks[i]; const body = blocks[i + 1];
    const c = bySelector.get(sel); if (!c) { add('ERROR', f, `block for <${sel}> does not match any component`); continue; }
    const inputs = new Set(c.inputs.map((x) => x.name)); const outputs = new Set(c.outputs.map((x) => x.name));
    const cut = body.split('\n**`<')[0].split(/\n#{2,3} /)[0];
    let inApi = false; const apiRows = [];
    for (const line of cut.split('\n')) {
      if (line.startsWith('| Input |') || line.startsWith('| Output |')) { inApi = true; continue; }
      if (!line.startsWith('|')) { inApi = false; continue; }
      if (inApi && line.startsWith('| `')) apiRows.push(line);
    }
    for (const row of apiRows) {
      const name = row.match(/^\| `(\(?)([A-Za-z0-9]+)\)?`/);
      if (!name) continue;
      const isOut = name[1] === '(';
      if (isOut ? !outputs.has(name[2]) : !inputs.has(name[2])) add('ERROR', f, `<${sel}>: documents ${isOut ? 'output' : 'input'} \`${name[2]}\`, which is not in the source`);
    }
    for (const x of c.inputs) if (!cut.includes('| `' + x.name + '` |')) add('ERROR', f, `<${sel}>: input \`${x.name}\` exists in source but is not in the table`);
    for (const x of c.outputs) if (!cut.includes('| `(' + x.name + ')` |')) add('ERROR', f, `<${sel}>: output \`(${x.name})\` exists in source but is not in the table`);
  }
}

// ---------- 7. every HTML example uses real selectors, inputs, outputs ----------
const NATIVE_OK = new Set(['click', 'keydown', 'keyup', 'focus', 'blur', 'input', 'change']);
const GLOBAL_ATTR = /^(class|id|style|slot|role|title|tabindex|hidden|lang|dir|aria-[\w-]+|data-[\w-]+)$/;
const slotAttrs = new Set(API.flatMap((c) => c.slots.filter((s) => s.startsWith('[')).map((s) => s.slice(1, -1))));
const templateIssues = (html) => {
  const out = [];
  for (const m of html.matchAll(/<((?:app|appcore|AppCore)-[A-Za-z-]+)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g)) {
    const c = bySelector.get(m[1]); if (!c) { out.push(`unknown selector <${m[1]}>`); continue; }
    const attrs = m[2] ?? '';
    const has = (n) => c.inputs.some((x) => x.name === n);
    const hasOut = (n) => c.outputs.some((x) => x.name === n);
    // strip attribute values so only attribute names are scanned
    const names = attrs.replace(/="[^"]*"|='[^']*'/g, '=').match(/\[\(\s*\w+\s*\)\]|\[[\w.-]+\]|\([\w.]+\)|\*?#?[A-Za-z@][\w-]*/g) ?? [];
    for (const n of names) {
      let k;
      if ((k = n.match(/^\[\(\s*(\w+)\s*\)\]$/))) { if (!(has(k[1]) && hasOut(k[1] + 'Change'))) out.push(`<${m[1]}> cannot be two-way bound as ${n}`); }
      else if ((k = n.match(/^\[([\w.-]+)\]$/))) { if (!has(k[1]) && !/^(ngClass|ngStyle|class\.|style\.|attr\.|hidden)/.test(k[1])) out.push(`<${m[1]}> has no input ${n}`); }
      else if ((k = n.match(/^\(([\w.]+)\)$/))) { if (!hasOut(k[1]) && !NATIVE_OK.has(k[1])) out.push(`<${m[1]}> has no output ${n}`); }
      else if (/^[*#]/.test(n)) continue;
      else if (!has(n) && !GLOBAL_ATTR.test(n) && !slotAttrs.has(n)) out.push(`<${m[1]}> has no input "${n}"`);
    }
  }
  return out;
};
for (const [f, t0] of Object.entries(docs)) {
  const t = dropAntiLeft(t0);
  let n = 0;
  for (const m of t.matchAll(/```html\n([\s\S]*?)```/g)) { n++; for (const i of templateIssues(m[1])) add('ERROR', f, `html example #${n}: ${i}`); }
  for (const m of t.matchAll(/`(<(?:app|appcore|AppCore)-[^`>]*\s[^`]*>)`/g)) for (const i of templateIssues(m[1])) add('ERROR', f, `inline \`${m[1].slice(0, 50)}\`: ${i}`);
}

// ---------- 8. token aliases ----------
const aliasFile = join(ROOT, 'projects/uilib/src/styles/_prototype-tokens.scss');
if (existsSync(aliasFile)) {
  const alias = readFileSync(aliasFile, 'utf8');
  const defined = new Set([...alias.matchAll(/^\$([a-z0-9-]+):/gm)].map((m) => m[1]));
  const sassVars = new Set();
  for (const f of readdirSync(join(ROOT, 'projects/uilib/src/styles'))) for (const m of readFileSync(join(ROOT, 'projects/uilib/src/styles', f), 'utf8').matchAll(/^\$([a-z0-9-]+):/gm)) sassVars.add(m[1]);
  for (const m of alias.matchAll(/^\$[a-z0-9-]+:\s*\$([a-z0-9-]+);/gm)) if (!defined.has(m[1]) && !sassVars.has(m[1])) add('ERROR', 'projects/uilib/src/styles/_prototype-tokens.scss', `alias points at $${m[1]}, which no token file defines`);
  const allNames = [...defined, ...sassVars];
  // a mention may be a family prefix such as $color-tokens-surface-error-* or $sp-*
  const known = (name) => defined.has(name) || sassVars.has(name) || allNames.some((v) => v.startsWith(name + '-'));
  for (const [f, t0] of Object.entries(docs)) {
    const t = t0.replace(/```html[\s\S]*?```/g, '');
    for (const m of t.matchAll(/\$([a-z][a-z0-9]*(?:-[a-z0-9]+)*)/g)) {
      const name = m[1];
      if (!known(name) && !/^(primitives|color-tokens|number-tokens|typography|font|line-height|letter|paragraph|shadow)-$/.test(name + '-')) add('ERROR', f, `mentions $${name}, which is neither an alias nor a library token`);
    }
  }
} else add('WARN', 'projects/uilib/src/styles/_prototype-tokens.scss', 'alias partial not found');

// ---------- 9. Figma variables ↔ SCSS tokens, and hex values quoted in the docs ----------
// ai/eval-pack/figma-variables.css is the Figma "export variables" CSS. Re-export it from Figma whenever a variable changes.
// Name rule: --Surface-/Content-/Border-X → $color-tokens-…, --Colors-X → $primitives-colors-…, --Numbers-N → $primitives-numbers-N,
// --Others-N → $number-tokens-other-N, --Spacing/Padding/Corner-Radius/Weight/Size-N → $number-tokens-…
{
  const STYLES = join(ROOT, 'projects/uilib/src/styles');
  const hexOf = (v) => {
    v = v.trim();
    let m;
    if ((m = v.match(/^#([0-9a-f]{3})$/i))) return '#' + [...m[1]].map((c) => c + c).join('').toUpperCase();
    if ((m = v.match(/^#([0-9a-f]{6})$/i))) return '#' + m[1].toUpperCase();
    if ((m = v.match(/^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)/))) return '#' + [m[1], m[2], m[3]].map((n) => (+n).toString(16).padStart(2, '0')).join('').toUpperCase();
    return v;
  };
  const readScss = (files, flagLegacy) => {
    const raw = new Map(), legacy = new Set();
    for (const f of files) {
      const p = join(STYLES, f);
      if (!existsSync(p)) continue;
      const t = readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      for (const m of t.matchAll(/^\s*\$([a-z0-9-]+):\s*([^;]+);(.*)$/gm)) {
        raw.set(m[1], m[2].trim());
        if (flagLegacy && /\/\/.*\b(deprecated|not in Figma)\b/i.test(m[3])) legacy.add(m[1]);
      }
    }
    return { raw, legacy };
  };
  const resolver = (raw) => {
    const res = (n, seen = new Set()) => {
      if (!raw.has(n) || seen.has(n)) return undefined;
      seen.add(n);
      const v = raw.get(n), m = v.match(/^\$([a-z0-9-]+)$/);
      return m ? res(m[1], seen) : hexOf(v);
    };
    return res;
  };
  const tok = readScss(['_primitives.scss', '_colors.scss', '_numbers.scss'], true);
  const resTok = resolver(tok.raw);
  const withAlias = readScss(['_primitives.scss', '_colors.scss', '_numbers.scss', '_prototype-tokens.scss'], false);
  const resAll = resolver(withAlias.raw);

  const FIGMA = join(HERE, 'figma-variables.css');
  const SCSS_REL = 'projects/uilib/src/styles';
  if (!existsSync(FIGMA)) add('WARN', 'ai/eval-pack/figma-variables.css', 'missing: export the Figma variables as CSS to this path so token names and values can be checked');
  else {
    const fRaw = new Map();
    for (const m of readFileSync(FIGMA, 'utf8').matchAll(/^\s*--([A-Za-z0-9-]+):\s*([^;]+);/gm)) fRaw.set(m[1], m[2].trim());
    const fRes = (n, seen = new Set()) => {
      if (!fRaw.has(n) || seen.has(n)) return undefined;
      seen.add(n);
      const v = fRaw.get(n), m = v.match(/^var\(--([A-Za-z0-9-]+)\)$/);
      return m ? fRes(m[1], seen) : hexOf(v);
    };
    const toScss = (n) => {
      const l = n.toLowerCase();
      if (l.startsWith('colors-') || l.startsWith('numbers-')) return 'primitives-' + l;
      if (/^(surface|content|border)-/.test(l)) return 'color-tokens-' + l;
      if (l.startsWith('others-')) return 'number-tokens-other-' + l.slice(7);
      return 'number-tokens-' + l;
    };
    const mapped = new Set();
    for (const n of fRaw.keys()) {
      const s = toScss(n);
      mapped.add(s);
      if (!tok.raw.has(s)) { add('ERROR', `${SCSS_REL}`, `Figma variable --${n} has no SCSS token $${s}`); continue; }
      const a = fRes(n), b = resTok(s);
      if (a !== b) add('ERROR', `${SCSS_REL}`, `$${s} is ${b} but Figma --${n} is ${a}`);
    }
    for (const k of tok.raw.keys()) {
      if (mapped.has(k) || tok.legacy.has(k) || !/^(primitives|color-tokens|number-tokens)-/.test(k)) continue;
      add('WARN', `${SCSS_REL}`, `$${k} is not in the Figma export; add it to Figma or mark the line "// deprecated" / "// not in Figma"`);
    }
  }

  // hex values quoted next to a token in a doc table row must equal the token's real value
  for (const [f, t] of Object.entries(docs)) {
    t.split('\n').forEach((line, i) => {
      if (!line.startsWith('|')) return;
      const hexes = [...line.matchAll(/#[0-9A-Fa-f]{6}\b/g)].map((m) => m[0].toUpperCase());
      // only the cells before the hex describe it ("Text on `$primary-main`" after it does not)
      const hexAt = line.search(/#[0-9A-Fa-f]{6}\b/);
      const names = [...line.slice(0, Math.max(hexAt, 0)).matchAll(/`\$([a-z0-9-]+)`/g)].map((m) => m[1]);
      if (hexes.length === 1) for (const n of names) {
        const v = resAll(n);
        if (v && /^#/.test(v) && v !== hexes[0]) add('ERROR', f, `line ${i + 1}: $${n} is ${v} in the SCSS but the doc says ${hexes[0]}`);
      }
      const acc = line.match(/^\|\s*`([a-z]+)`\s*\|\s*(#[0-9A-Fa-f]{6})\s*\|(?:\s*(#[0-9A-Fa-f]{6})\s*\|)?\s*(#[0-9A-Fa-f]{6})\s*\|/);
      if (acc) for (const [shade, hx] of [['dark', acc[2]], ['medium', acc[3]], ['light', acc[4]]]) {
        if (!hx) continue;
        const v = resTok(`primitives-colors-others-${acc[1]}-${shade}`);
        if (v && v !== hx.toUpperCase()) add('ERROR', f, `line ${i + 1}: accent ${acc[1]} ${shade} is ${v} in the SCSS but the doc says ${hx.toUpperCase()}`);
      }
    });
  }
}

// design-foundations.md 1.8 must be the table generated from figma-variables.css
if (docs['design-foundations.md'] && existsSync(join(HERE, 'figma-variables.css'))) {
  const cur = currentBlock(docs['design-foundations.md']);
  if (cur === null) add('ERROR', 'design-foundations.md', 'section 1.8 markers (figma-tokens:start / end) are missing');
  else if (cur !== buildTable()) add('ERROR', 'design-foundations.md', 'section 1.8 is stale: run node ai/eval-pack/token-table.mjs');
}

// the docs copied into the skill folder must equal ai/
{
  const rel = '.github/skills/uilib-design-system/ai';
  for (const [name, text] of skillBundle()) {
    const f = join(BUNDLE_DIR, name);
    if (!existsSync(f)) add('ERROR', rel, `${name} is missing from the skill bundle: run node ai/eval-pack/build-skills.mjs`);
    else if (readFileSync(f, 'utf8') !== text) add('ERROR', rel, `${name} is stale in the skill bundle: run node ai/eval-pack/build-skills.mjs`);
  }
  // projects/uilib/skills (shipped in the npm package) must mirror .github/skills
  const src = walk(SKILLS_DIR), mirror = walk(PACKAGE_SKILLS_DIR);
  const same = src.size === mirror.size && [...src].every(([k, v]) => mirror.get(k) === v);
  if (!same) add('ERROR', 'projects/uilib/skills', 'does not mirror .github/skills: run node ai/eval-pack/build-skills.mjs');
}

// ---------- report ----------
if (process.argv.includes('--json')) console.log(JSON.stringify({ docs: docFiles, components: API.length, findings }, null, 2));
else {
  console.log(`Docs: ${docFiles.length} files (${docFiles.join(', ')})`);
  console.log(`Components in api.json: ${API.length} (${API.filter((c) => !c.exported).length} not exported from public-api.ts)`);
  const errs = findings.filter((x) => x.level === 'ERROR'), warns = findings.filter((x) => x.level === 'WARN');
  for (const x of findings) console.log(`${x.level.padEnd(5)} ${x.file}: ${x.msg}`);
  console.log(`\n${errs.length} error(s), ${warns.length} warning(s)`);
}
process.exit(findings.some((x) => x.level === 'ERROR') ? 1 : 0);
