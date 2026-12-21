#!/usr/bin/env node
/**
 * Automation to-do list — which test cases still need a spec (Stage 5 input).
 *
 *   npm run tc:todo                      → next module with gaps, first 8 TCs
 *   npm run tc:todo -- --module BMP      → one module (area code of the TC ID, e.g. BMP in 01-BMP-CFG-01)
 *   npm run tc:todo -- --limit 20        → change the cap (default 8)
 *   npm run tc:todo -- --all             → every module, no cap
 *   npm run tc:todo -- 01-BMP-CFG-01 …   → those TC IDs (any status; shows why one is not a gap)
 *   npm run tc:todo -- --json            → machine-readable
 *
 * Same rules as the dashboard (tools/dashboard/server.mjs):
 *   - TC parsing = scripts/lib/tc-parser.mjs (shared with `npm run tc:export`)
 *   - "ready"     = no Deprecated / Clarification needed / Manual only callout
 *   - "automated" = some tests/**\/*.spec.ts carries annotation { type: 'tc', description: '<TC ID>' }
 *   - gap         = ready and not automated; last results come from qa/execution/tc-results.json
 * Modules are ordered by their earliest TC group number (01-, 02-, …), like the dashboard's fallback order.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseFile, CALLOUTS } from './lib/tc-parser.mjs';

const TC_DIR = path.resolve('qa/test-cases');
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(n);
const opt = (n) => {
  const i = argv.findIndex((a) => a === n || a.startsWith(`${n}=`));
  if (i < 0) return undefined;
  return argv[i].includes('=') ? argv[i].split('=')[1] : argv[i + 1];
};
if (flag('--help')) {
  console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('*/')[0]);
  process.exit(0);
}
const limit =
  Number.isFinite(Number(opt('--limit'))) && opt('--limit') ? Number(opt('--limit')) : 8;
const moduleArg = opt('--module')?.toUpperCase();
const idArgs = argv.filter((a) => /^\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,}$/.test(a));

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (/\.(spec|setup)\.ts$/.test(e.name)) out.push(full);
  }
  return out;
};

const files = fs.existsSync(TC_DIR)
  ? fs.readdirSync(TC_DIR).filter((f) => f.endsWith('.test-cases.md') && !f.startsWith('_'))
  : [];
const cases = files.flatMap((f) => parseFile(path.join(TC_DIR, f)));
const statusOf = (tc) =>
  CALLOUTS.find((c) => tc.callouts.some((t) => c.re.test(t)))?.status ?? 'Ready';

const annotated = new Set();
for (const f of walk(path.resolve('tests')))
  for (const m of fs
    .readFileSync(f, 'utf8')
    .matchAll(/type:\s*['"]tc['"]\s*,\s*description:\s*['"]([^'"]+)['"]/g))
    annotated.add(m[1]);

let results = {};
try {
  results = JSON.parse(fs.readFileSync('qa/execution/tc-results.json', 'utf8'));
} catch {
  /* no run yet */
}

const rows = cases.map((tc) => ({
  id: tc.id,
  area: tc.id.split('-')[1],
  group: Number(tc.id.split('-')[0]) || 999,
  title: tc.title,
  status: statusOf(tc),
  automated: annotated.has(tc.id),
  role: tc.meta['Role'] ?? '',
  tags: tc.meta['Tags'] ?? '',
  reqs: tc.meta['Requirements'] ?? '',
  file: tc.file,
  last: results[tc.id]?.result ?? null,
}));
const isGap = (r) => r.status === 'Ready' && !r.automated;

const modules = new Map();
for (const r of rows) {
  const m =
    modules.get(r.area) ?? modules.set(r.area, { code: r.area, first: 999, rows: [] }).get(r.area);
  m.first = Math.min(m.first, r.group);
  m.rows.push(r);
}
const ordered = [...modules.values()].sort(
  (a, b) => a.first - b.first || b.rows.length - a.rows.length || a.code.localeCompare(b.code),
);
const summary = ordered.map((m) => ({
  module: m.code,
  total: m.rows.length,
  ready: m.rows.filter((r) => r.status === 'Ready').length,
  automated: m.rows.filter((r) => r.status === 'Ready' && r.automated).length,
  gap: m.rows.filter(isGap).length,
  blocked: m.rows.filter((r) => r.status !== 'Ready').length,
}));

let picked;
let scope;
if (idArgs.length) {
  picked = rows.filter((r) => idArgs.includes(r.id));
  scope = `TC IDs: ${idArgs.join(', ')}`;
} else if (flag('--all')) {
  picked = rows.filter(isGap);
  scope = 'all modules';
} else {
  const code = moduleArg ?? ordered.find((m) => m.rows.some(isGap))?.code;
  picked = rows.filter((r) => r.area === code && isGap(r));
  scope = code ? `module ${code}` : 'none';
}
const total = picked.length;
if (!flag('--all') && !idArgs.length) picked = picked.slice(0, limit);

if (flag('--json')) {
  console.log(JSON.stringify({ scope, total, shown: picked, summary }, null, 2));
  process.exit(0);
}

console.log('Module   Total Ready Auto  Gap  Blocked');
for (const s of summary)
  console.log(
    `${s.module.padEnd(8)} ${String(s.total).padStart(5)} ${String(s.ready).padStart(5)} ${String(s.automated).padStart(4)} ${String(s.gap).padStart(4)} ${String(s.blocked).padStart(7)}`,
  );
const totalGap = summary.reduce((n, s) => n + s.gap, 0);
console.log(
  `\nTo automate — ${scope}: ${picked.length} of ${total}${idArgs.length ? '' : ' gap TC(s)'}`,
);
for (const r of picked)
  console.log(
    `- ${r.id} [${r.status}${r.automated ? ', automated' : ''}${r.last ? `, last ${r.last}` : ''}] ${r.title}\n    role: ${r.role || '—'} · tags: ${r.tags || '—'} · ${r.file}`,
  );
if (!idArgs.length && total > picked.length)
  console.log(`… ${total - picked.length} more in this scope (use --limit N or --all).`);
if (!totalGap) console.log('No automation gaps: every ready test case has a spec.');
