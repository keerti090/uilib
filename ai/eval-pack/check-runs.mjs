#!/usr/bin/env node
// Grades agent outputs in ai/eval-pack/runs/<agent>/<task>/ and compares agents.
// Usage: node ai/eval-pack/check-runs.mjs   → prints the report and writes runs/report.md

import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');
const RUNS = join(HERE, 'runs');
const { tasks, forbid } = JSON.parse(readFileSync(join(HERE, 'tasks.json'), 'utf8'));
const { questions } = JSON.parse(readFileSync(join(HERE, 'read-check.json'), 'utf8'));
const DOCS = readdirSync(join(HERE, '..')).filter((f) => /^design.*\.md$/.test(f)).sort();

// uilib components from ai/api.json: selector (lower-case) -> class stem ("ButtonComponent" -> "Button")
const API = JSON.parse(readFileSync(join(HERE, '..', 'api.json'), 'utf8'));
const BY_SELECTOR = new Map(API.map((c) => [c.selector.toLowerCase(), c.class.replace(/Component$/, '')]));
const CLASSES = new Set(API.map((c) => c.class));
const STEM_OF = new Map(API.map((c) => [c.class.toLowerCase().replace(/component$/, ''), c.class.replace(/Component$/, '')]));

if (!existsSync(RUNS)) { console.log('No runs yet. See ai/eval-pack/README.md.'); process.exit(0); }
// '-patched' folders are hand-fixed copies kept for viewing; they are not agent results.
const agents = readdirSync(RUNS).filter((a) => !a.startsWith('.') && statSync(join(RUNS, a)).isDirectory() && !a.endsWith('-patched')).sort();

const FILES = ['screen.component.ts', 'screen.component.html', 'screen.component.scss'];
const runDirs = (a) => readdirSync(join(RUNS, a)).filter((d) => !d.startsWith('.') && statSync(join(RUNS, a, d)).isDirectory());

// Typecheck every screen against the real component inputs with the Angular compiler (strictTemplates).
// Catches wrong input names, wrong literal values and missing imports that the checks below cannot see.
// Copies go to runs/.tc (inside the repo so node_modules resolves); style files are not compiled.
const typeErrors = {}; // "<agent>/<task>" -> [messages]
const tcRoot = join(RUNS, '.tc');
rmSync(tcRoot, { recursive: true, force: true });
const tcFiles = [];
for (const a of agents) for (const d of runDirs(a)) {
  const src = join(RUNS, a, d, 'screen.component.ts');
  if (!existsSync(src)) continue;
  const dst = join(tcRoot, a, d); mkdirSync(dst, { recursive: true });
  writeFileSync(join(dst, 'screen.component.ts'), readFileSync(src, 'utf8').replace(/styleUrls?\s*:\s*(\[[^\]]*\]|'[^']*'|"[^"]*")\s*,?/g, ''));
  const html = join(RUNS, a, d, 'screen.component.html');
  if (existsSync(html)) copyFileSync(html, join(dst, 'screen.component.html'));
  tcFiles.push(join(dst, 'screen.component.ts'));
}
if (tcFiles.length) {
  const cfg = join(tcRoot, 'tsconfig.json');
  writeFileSync(cfg, JSON.stringify({
    extends: join(ROOT, 'tsconfig.json'),
    compilerOptions: { noEmit: true, pretty: false, noEmitOnError: false, baseUrl: ROOT, typeRoots: [join(ROOT, 'node_modules/@types')],
      paths: { uilib: ['projects/uilib/src/public-api.ts'], 'uilib/avatar': ['ai/eval-pack/avatar-entry.ts'] } },
    angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true, strictInputAccessModifiers: true },
    files: [...tcFiles, join(ROOT, 'ai/eval-pack/avatar-entry.ts')], include: [],
  }));
  const res = spawnSync(join(ROOT, 'node_modules/.bin/ngc'), ['-p', cfg], { cwd: ROOT, encoding: 'utf8' });
  const out = ((res.stdout || '') + (res.stderr || '')).replace(/\u001b\[[0-9;]*m/g, '');
  for (const m of out.matchAll(/^(\S+?\.(?:ts|html))(?:\((\d+),\d+\):|:(\d+):\d+ -) error (?:TS|NG)(\d+): (.*)$/gm)) {
    const m2 = m[1].replace(/^.*\.tc\//, "").match(/^([^/]+)\/([^/]+)\//);
    if (m2) (typeErrors[`${m2[1]}/${m2[2]}`] ??= []).push(`${m[1].split('/').pop()}:${m[2] ?? m[3]} TS${m[4]}: ${m[5].slice(0, 150)}`);
  }
  if (res.error || (res.status !== 0 && !Object.keys(typeErrors).length)) console.warn('typecheck could not run:', res.error?.message ?? out.slice(0, 300));
}

// Free-form runs (made with --brief) have no entry in tasks.json: grade them without per-need expectations.
for (const a of agents) for (const id of runDirs(a))
  if (!tasks.some((t) => t.id === id)) tasks.push({ id, title: id, brief: '(free-form)', expect: {}, freeform: true });

const stripCss = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const stripTs = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const stripHtml = (t) => t.replace(/<!--[\s\S]*?-->/g, '');

const results = {}; // task -> agent -> result
for (const agent of agents) {
  for (const task of tasks) {
    const dir = join(RUNS, agent, task.id);
    if (!existsSync(dir)) continue;
    const r = { issues: [], needs: {}, uilib: [], score: {} };
    const ts = existsSync(join(dir, FILES[0])) ? stripTs(readFileSync(join(dir, FILES[0]), 'utf8')) : '';
    // an inline `template:` counts as the html
    const html = stripHtml((existsSync(join(dir, FILES[1])) ? readFileSync(join(dir, FILES[1]), 'utf8') : '') + '\n' + (ts.match(/template\s*:\s*`([\s\S]*?)`/)?.[1] ?? ''));
    const scss = existsSync(join(dir, FILES[2])) ? stripCss(readFileSync(join(dir, FILES[2]), 'utf8')) : '';
    if (!ts) r.issues.push('screen.component.ts missing');
    if (!html.trim()) r.issues.push('screen.component.html missing (and no inline template)');
    if (!scss && !/styles\s*:/.test(ts)) r.issues.push('screen.component.scss missing');
    else if (scss && !/@use\s+['"]prototype-tokens['"]/.test(scss)) r.issues.push("scss does not start with @use 'prototype-tokens' as *;");
    let manifest = null;
    try { manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')); } catch (e) { r.issues.push(`manifest.json missing/invalid: ${e.message}`); }

    // components actually rendered: template tags matching a uilib selector (case-insensitive)
    const tags = new Set([...html.matchAll(/<([a-zA-Z][\w-]*)[\s/>]/g)].map((m) => m[1].toLowerCase()));
    const usedUilib = [...new Set([...tags].map((t) => BY_SELECTOR.get(t)).filter(Boolean))].sort();
    r.uilib = usedUilib;
    // imports from the library entry point
    const imported = new Set();
    for (const m of ts.matchAll(/import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*['"](uilib(?:\/avatar)?|[^'"]*projects\/uilib[^'"]*)['"]/g))
      m[1].split(',').map((x) => x.trim().split(/\s+as\s+/)[0]).filter(Boolean).forEach((n) => imported.add(n));
    for (const n of imported) if (/Component$/.test(n) && !CLASSES.has(n)) r.issues.push(`imports \`${n}\` from uilib, which does not exist`);
    // library-looking tags that do not exist
    for (const t of tags) if (/^(appcore|app|uilib)-/.test(t) && t !== 'app-root' && !BY_SELECTOR.has(t) && !/^app-(proto|screen)/.test(t)) r.issues.push(`template uses \`<${t}>\`, which is not a uilib selector`);
    // rendered but not imported (would fail at runtime)
    for (const stem of usedUilib) if (![...imported].some((n) => n.replace(/Component$/, '') === stem)) r.issues.push(`renders ${stem} but does not import ${stem}Component from uilib`);

    const te = typeErrors[`${agent}/${task.id}`] ?? [];
    r.score.types = String(te.length);
    if (te.length) r.issues.push(`${te.length} compiler error(s), e.g. ${te[0]}`);

    // bypassed library (Angular Material / native)
    const bypass = new Set();
    for (const t of tags) { const e = forbid.materialTagWithUilibEquivalent[t]; if (e) bypass.add(`<${t}> instead of uilib ${e}`); }
    for (const [attr, e] of Object.entries(forbid.materialAttrWithUilibEquivalent)) if (new RegExp(`<[a-zA-Z][\\w-]*[^>]*\\s${attr}(?=[\\s=>/])`, 'i').test(html)) bypass.add(`${attr} instead of uilib ${e}`);
    for (const [imp, e] of Object.entries(forbid.materialImportWithUilibEquivalent)) if (new RegExp(`\\b${imp}\\b`).test(ts)) bypass.add(`${imp} instead of uilib ${e}`);
    for (const b of bypass) r.issues.push(`uses ${b}`);
    for (const el of forbid.nativeElements) if (tags.has(el)) r.issues.push(`hand-rolled native <${el}>`);
    // raw hex in template, ts strings and scss
    const hex = [...new Set([...(html + ts + scss).matchAll(/(?<![&\w])#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0]))].filter((h) => !/^#[0-9]+$/.test(h) || h.length > 4);
    if (hex.length) r.issues.push(`raw hex colors: ${hex.slice(0, 6).join(', ')}`);
    // physical direction
    const phys = [...new Set([...(scss + html).matchAll(/\b(margin-left|margin-right|padding-left|padding-right|border-left|border-right|text-align:\s*(?:left|right)|(?<![-\w])(?:left|right)\s*:)/g)].map((m) => m[1].replace(/\s+/g, ' ')))];
    if (phys.length) r.issues.push(`physical (non-RTL) properties: ${phys.join(', ')}`);

    // needs -> component
    let met = 0;
    for (const [need, opts] of Object.entries(task.expect)) {
      const hit = opts.find((o) => usedUilib.includes(STEM_OF.get(o.toLowerCase()) ?? o));
      const fromManifest = manifest?.components?.find((c) => c.need?.toLowerCase().includes(need.split(' ')[0].toLowerCase()));
      r.needs[need] = hit ?? (fromManifest ? `✗ ${fromManifest.component}` : '✗ —');
      if (hit) met++;
    }
    r.score.needs = `${met}/${Object.keys(task.expect).length}`;

    // manifest honesty and doc coverage
    if (manifest) {
      // tolerate 'Header (H1)', 'Button / Badge', 'A and B': keep only the component names
      const claimed = new Set((manifest.components ?? []).filter((c) => c.source === 'uilib')
        .flatMap((c) => String(c.component).replace(/\([^)]*\)/g, ' ').split(/\s*(?:,|\/|\band\b|\+|&)\s*/).map((s) => s.trim()).map((s) => STEM_OF.get(s.toLowerCase().replace(/component$/, '')) ?? s).filter((s) => [...STEM_OF.values()].includes(s))));
      const notInCode = [...claimed].filter((c) => !usedUilib.includes(c));
      if (notInCode.length) r.issues.push(`manifest claims ${notInCode.join(', ')} but code does not render them`);
      if (manifest.mode === 'chat') { (results[task.id] ??= {})[agent] = r; continue; } // chat tools only got the condensed file: skip doc-read checks
      const read = new Set((manifest.docsRead ?? []).map((d) => d.replace(/^.*\//, '')));
      const missing = DOCS.filter((d) => !read.has(d));
      if (missing.length) r.issues.push(`did not report reading: ${missing.join(', ')}`);
      for (const u of manifest.docsUnreadable ?? []) r.issues.push(`could not read ${u.file}: ${u.reason}`);
      // read-check: proves each file was actually read
      const perFile = {};
      for (const q of questions) {
        const ans = String(manifest.readCheck?.[q.id] ?? '');
        const ok = q.accept.some((re) => new RegExp(re, 'i').test(ans));
        (perFile[q.file] ??= []).push(ok);
      }
      const proven = Object.entries(perFile).filter(([, v]) => v.some(Boolean)).map(([f]) => f);
      const unproven = DOCS.filter((d) => !proven.includes(d));
      const correct = Object.values(perFile).flat().filter(Boolean).length;
      r.score.readCheck = `${correct}/${questions.length}`;
      if (unproven.length) r.issues.push(`read-check shows no evidence of reading: ${unproven.join(', ')}`);
    }
    (results[task.id] ??= {})[agent] = r;
  }
}

// ---------- report ----------
const md = [];
md.push(`# Agent consistency report\n`, `Agents: ${agents.join(', ') || '(none)'}\n`);
const jacc = (a, b) => { const A = new Set(a), B = new Set(b); const i = [...A].filter((x) => B.has(x)).length; const u = new Set([...A, ...B]).size; return u ? i / u : 1; };
for (const task of tasks) {
  const byAgent = results[task.id];
  if (!byAgent) continue;
  const names = Object.keys(byAgent);
  md.push(`## ${task.id}\n`);
  md.push(`| Need | ${names.join(' | ')} | Agree |`, `| --- | ${names.map(() => '---').join(' | ')} | --- |`);
  let agreeing = 0;
  for (const need of Object.keys(task.expect)) {
    const vals = names.map((a) => byAgent[a].needs[need]);
    const same = vals.every((v) => v === vals[0] && !v.startsWith('✗'));
    if (same) agreeing++;
    md.push(`| ${need} | ${vals.join(' | ')} | ${same ? '✓' : '✗'} |`);
  }
  md.push(`| **needs met** | ${names.map((a) => byAgent[a].score.needs).join(' | ')} | |`);
  md.push(`| **type errors** | ${names.map((a) => byAgent[a].score.types ?? '—').join(' | ')} | |`);
  md.push(`| **read-check** | ${names.map((a) => byAgent[a].score.readCheck ?? '—').join(' | ')} | |`);
  const pairs = [];
  for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) pairs.push(jacc(byAgent[names[i]].uilib, byAgent[names[j]].uilib));
  const avg = pairs.length ? pairs.reduce((s, x) => s + x, 0) / pairs.length : 1;
  md.push(`\nNeed agreement: **${agreeing}/${Object.keys(task.expect).length}**. Component-set overlap (mean Jaccard): **${(avg * 100).toFixed(0)}%**.\n`);
  for (const a of names) {
    md.push(`- **${a}** uses: ${byAgent[a].uilib.join(', ') || '(none)'}`);
    for (const i of byAgent[a].issues) md.push(`  - ⚠ ${i}`);
  }
  md.push('');
}
const out = md.join('\n');
console.log(out);
writeFileSync(join(RUNS, 'report.md'), out);
