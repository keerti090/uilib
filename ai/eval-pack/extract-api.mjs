#!/usr/bin/env node
// Extracts the public API of every Angular component in projects/uilib/src/lib into ai/api.json.
// The design docs and the checker read this file, so docs cannot drift from the code.
// Usage: node ai/eval-pack/extract-api.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const LIB = join(ROOT, 'projects/uilib/src/lib');
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const publicApi = readFileSync(join(ROOT, 'projects/uilib/src/public-api.ts'), 'utf8');
const exportedFiles = [...publicApi.matchAll(/from '\.\/(lib\/[^']+)'/g)].map((m) => m[1] + '.ts');
const allFiles = walk(LIB).filter((p) => /\.component\.ts$/.test(p)).map((p) => relative(join(ROOT, 'projects/uilib/src'), p)).sort();

const out = [];
for (const rel of allFiles) {
  const file = join(ROOT, 'projects/uilib/src', rel);
  let src; try { src = readFileSync(file, 'utf8'); } catch { continue; }
  const dec = src.match(/@Component\(\{([\s\S]*?)\n\}\)\s*\nexport class (\w+)/) ?? src.match(/@Component\(\{([\s\S]*?)\}\)\s*export class (\w+)/);
  if (!dec) continue;
  const selector = dec[1].match(/selector:\s*['"]([^'"]+)['"]/)?.[1];
  const aliases = {};
  for (const m of src.matchAll(/(?:export\s+)?type (\w+)\s*=\s*([^;]+);/g)) aliases[m[1]] = m[2].replace(/\s+/g, ' ').trim();
  const resolve = (ty) => { // expand local aliases until only literals / primitives remain
    if (!ty) return ty;
    let cur = ty;
    for (let i = 0; i < 4; i++) cur = cur.replace(/\b([A-Z]\w*)\b/g, (w) => (aliases[w] && !/[{]/.test(aliases[w]) ? aliases[w] : w));
    return cur;
  };
  const shapes = {};
  for (const m of src.matchAll(/export interface (\w+)\s*\{([\s\S]*?)\n\}/g)) shapes[m[1]] = '{ ' + m[2].replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map((l) => l.replace(/\/\/.*$/, '').trim()).filter(Boolean).join(' ').replace(/;\s*/g, '; ').trim() + ' }';
  for (const [n, v] of Object.entries(aliases)) if (/[{]/.test(v) || /\[\]/.test(v)) shapes[n] = v;
  const inputs = []; const outputs = [];
  // @Input() name[!?][: type] [= default];   (single line)  — also  @Input() set name(v: T)
  for (const m of src.matchAll(/@Input\([^)]*\)\s*(?:set\s+)?(\w+)\s*(?:\(([^)]*)\))?\s*(?:[!?])?\s*(?::\s*((?:=>|[^=;{])+?))?\s*(?:=(?!>)\s*([^;]+?))?\s*(?:;|\{)/g)) {
    const type = (m[3] ?? (m[2] ? m[2].split(':')[1] : '') ?? '').trim();
    let def = m[4]?.trim().replace(/\s+/g, ' ');
    if (def && /[\[{(]$/.test(def)) def = '(see source)'; // multi-line default
    const ty = type.replace(/\s+/g, ' ') || undefined;
    const rt = resolve(ty);
    inputs.push({ name: m[1], type: ty, ...(rt && rt !== ty ? { resolved: rt } : {}), literals: rt ? [...rt.matchAll(/'([^']+)'/g)].map((x) => x[1]) : [], default: def });
  }
  for (const m of src.matchAll(/@Output\([^)]*\)\s*(\w+)\s*(?::\s*[^=]+)?=\s*new EventEmitter<((?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*)>/g)) outputs.push({ name: m[1], emits: m[2].trim() || 'void' });
  // content-projection slots: <ng-content select="[x]"> (named) and bare <ng-content> (default)
  const slots = [...src.matchAll(/<ng-content(?:\s+select=["']([^"']+)["'])?\s*>/g)].map((m) => m[1] ?? '(default)');
  const imports = [...(dec[1].match(/imports:\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/(\w+Component)/g)].map((x) => x[1]);
  const material = [...new Set([...(dec[1].match(/imports:\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/\b(Mat\w+Module)\b/g)].map((x) => x[1]))];
  out.push({ class: dec[2], selector, exported: exportedFiles.includes(rel), file: relative(ROOT, file), inputs, outputs, slots: [...new Set(slots)], material, shapes, usesComponents: imports });
}
writeFileSync(join(ROOT, 'ai/api.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`ai/api.json: ${out.length} components, ${out.reduce((s, c) => s + c.inputs.length, 0)} inputs, ${out.reduce((s, c) => s + c.outputs.length, 0)} outputs`);
for (const c of out) console.log(`${c.selector?.padEnd(28)} ${c.class.padEnd(28)} ${c.exported ? '    ' : 'NOT-EXPORTED'} in:${String(c.inputs.length).padStart(2)} out:${c.outputs.length}`);
