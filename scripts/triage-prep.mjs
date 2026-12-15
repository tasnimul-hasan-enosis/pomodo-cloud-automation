#!/usr/bin/env node
/**
 * Triage prep — one compact digest for /triage-failures instead of reading raw logs and bug folders.
 *
 *   node scripts/triage-prep.mjs                  → pending failures + flaky tests of the last run
 *   node scripts/triage-prep.mjs --all            → also list failures already ticked `- [x]` in the log
 *   node scripts/triage-prep.mjs --json           → machine-readable
 *   node scripts/triage-prep.mjs --run <file>     → use another run record (default qa/execution/last-run.json)
 *
 * Reads (read-only, never writes):
 *   - qa/execution/last-run.json                         failures + flaky tests (stable: triage re-runs never overwrite it)
 *   - qa/execution/execution-log.md                      ONLY the tail — the section of that run, for ticked failures
 *   - qa/bugs/{drafts,verified}/<TC>__BUG-…/BUG-….md      existing bugs, matched on primary TC ID or `Linked test case / run:`
 *
 * Groups failures by error signature (first error line with numbers/paths/quotes normalised + the Locator line) so
 * one root cause is investigated once, and flags every TC that already has a BUG-* so the skill updates that bug
 * (link run, upgrade confidence) instead of drafting a duplicate.
 */
import fs from 'node:fs';
import path from 'node:path';
import { Buffer } from 'node:buffer';

const argv = process.argv.slice(2);
const flag = (n) => argv.includes(n);
const runFile = (() => {
  const i = argv.findIndex((a) => a === '--run' || a.startsWith('--run='));
  if (i < 0) return path.resolve('qa/execution/last-run.json');
  return path.resolve(argv[i].includes('=') ? argv[i].split('=')[1] : argv[i + 1]);
})();
if (flag('--help')) {
  console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('*/')[0]);
  process.exit(0);
}

const TC_ID_RE = /\b\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,}\b/g;
const rel = (p) => path.relative(process.cwd(), p).replace(/\\/g, '/');

// ---- 1. run record ----
let run;
try {
  run = JSON.parse(fs.readFileSync(runFile, 'utf8'));
} catch {
  console.error(`[triage-prep] cannot read ${rel(runFile)} — run the tests first (npm test).`);
  process.exit(1);
}
const failures = run.failures ?? [];
const flaky = run.flaky ?? [];

// ---- 2. execution-log tail: ticked failures of this run ----
const LOG = path.resolve('qa/execution/execution-log.md');
function readTail(file, bytes) {
  const fd = fs.openSync(file, 'r');
  const { size } = fs.fstatSync(fd);
  const len = Math.min(size, bytes);
  const buf = Buffer.alloc(len);
  fs.readSync(fd, buf, 0, len, size - len);
  fs.closeSync(fd);
  return { text: buf.toString('utf8'), whole: len === size };
}
const ticks = new Map(); // "file:line" → boolean (true = already triaged)
let logNote = '';
if (fs.existsSync(LOG)) {
  let tail = readTail(LOG, 256 * 1024);
  let start = tail.text.indexOf(`## ${run.runId}`);
  if (start < 0 && !tail.whole) {
    tail = readTail(LOG, 2 * 1024 * 1024);
    start = tail.text.indexOf(`## ${run.runId}`);
  }
  if (start < 0) logNote = `no "## ${run.runId}" section in the log tail — nothing is ticked yet`;
  else {
    const rest = tail.text.slice(start + 3);
    const end = rest.search(/^## RUN-/m);
    const section = end < 0 ? rest : rest.slice(0, end);
    for (const m of section.matchAll(/^- \[([ xX])\] `([^`]+?:\d+)`/gm))
      ticks.set(m[2], m[1].toLowerCase() === 'x');
  }
}

// ---- 3. existing bugs ----
const bugs = [];
for (const kind of ['verified', 'drafts']) {
  const root = path.resolve('qa/bugs', kind);
  if (!fs.existsSync(root)) continue;
  for (const d of fs.readdirSync(root, { withFileTypes: true }).filter((x) => x.isDirectory())) {
    const m = d.name.match(
      /^(NO-TC|\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,})__(BUG-DRAFT-\d+|BUG-\d+)(?:-[a-z0-9-]+)?$/,
    );
    const md = m && path.join(root, d.name, `${m[2]}.md`);
    if (!m || !fs.existsSync(md)) continue;
    const text = fs.readFileSync(md, 'utf8');
    const tcs = new Set(m[1] === 'NO-TC' ? [] : [m[1]]);
    for (const line of text.split(/\r?\n/))
      if (/^- Linked test case/i.test(line))
        for (const id of line.match(TC_ID_RE) ?? []) tcs.add(id);
    const conf = text.match(
      /Confidence Score:\**\s*(\d{2,3}\s*[–-]\s*\d{2,3}%|<\s*60%|\d{2,3}%)/i,
    )?.[1];
    bugs.push({
      id: m[2],
      kind: kind === 'verified' ? 'verified' : 'draft',
      folder: rel(path.join(root, d.name)),
      tcs: [...tcs],
      title: text.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? '',
      confidence: conf ?? null,
    });
  }
}
const bugsFor = (ids) => bugs.filter((b) => b.tcs.some((t) => ids.includes(t)));

// ---- 4. signatures ----
function signature(error = '') {
  const lines = error
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  const first = lines[0] ?? '(no error message)';
  const locator = lines.find((l) => /^Locator:/i.test(l)) ?? '';
  // Locator text stays verbatim (different locators are different root causes); only the headline is normalised.
  const headline = first
    .replace(/\b[A-Za-z]:[\\/][^\s'"]+|(?:\.{0,2}\/)[^\s'"]+/g, '<path>')
    .replace(/\d+(\.\d+)?/g, 'N');
  return `${headline} ${locator}`.replace(/\s+/g, ' ').slice(0, 170);
}

function collect(list, isFlaky) {
  const byTest = new Map();
  for (const t of list) {
    const key = `${t.file}:${t.line}`;
    const e = byTest.get(key) ?? {
      key,
      file: t.file,
      line: t.line,
      tcs: [...new Set(t.testCaseIds ?? [])].filter(Boolean),
      title: (t.title ?? '').split(' › ').pop(),
      project: t.project,
      flaky: isFlaky,
      attempts: 0,
      error: t.error ?? '',
      evidence: [],
    };
    e.attempts += 1;
    for (const a of t.attachments ?? [])
      if (a.path && !e.evidence.includes(a.path)) e.evidence.push(a.path);
    byTest.set(key, e);
  }
  return [...byTest.values()].map((e) => ({
    ...e,
    signature: signature(e.error),
    triaged: ticks.get(e.key) === true,
    bugs: bugsFor(e.tcs).map(
      (b) => `${b.id} (${b.kind}${b.confidence ? `, ${b.confidence}` : ''})`,
    ),
  }));
}
const failed = collect(failures, false);
const flakyTests = collect(
  flaky.filter((f) => !failed.some((x) => x.key === `${f.file}:${f.line}`)),
  true,
);
const shown = flag('--all') ? failed : failed.filter((f) => !f.triaged);

const groups = new Map();
for (const f of shown) {
  const g = groups.get(f.signature) ?? { signature: f.signature, tests: [] };
  g.tests.push(f);
  groups.set(f.signature, g);
}
const grouped = [...groups.values()].sort((a, b) => b.tests.length - a.tests.length);

if (flag('--json')) {
  console.log(
    JSON.stringify(
      {
        runId: run.runId,
        suite: run.suite,
        status: run.status,
        counts: run.counts,
        groups: grouped,
        flaky: flakyTests,
        logNote,
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

const c = run.counts ?? {};
console.log(
  `Run ${run.runId} · ${run.suite} · ${run.status} · passed ${c.passed ?? 0} / failed ${c.failed ?? 0} / flaky ${c.flaky ?? 0}`,
);
if (logNote) console.log(`Log: ${logNote}`);
const done = failed.length - failed.filter((f) => !f.triaged).length;
console.log(
  `Failures: ${failed.length} (${done} already ticked in execution-log.md, ${failed.length - done} pending) · flaky: ${flakyTests.length} · bugs on file: ${bugs.filter((b) => b.kind === 'verified').length} verified, ${bugs.filter((b) => b.kind === 'draft').length} draft`,
);
if (!failed.length && !flakyTests.length) {
  console.log('\nNothing to triage.');
  process.exit(0);
}
grouped.forEach((g, i) => {
  console.log(`\n[G${i + 1}] ${g.tests.length} test(s) · signature: ${g.signature}`);
  for (const t of g.tests) {
    console.log(
      `  - ${t.key} [${t.tcs.join(', ') || 'no TC'}] ${t.title}${t.triaged ? ' (ticked)' : ''}`,
    );
    console.log(
      `      bug: ${t.bugs.length ? `EXISTING ${t.bugs.join(', ')} → link this run + upgrade confidence, no new draft` : 'none on file'}`,
    );
    if (t.evidence.length) console.log(`      evidence: ${t.evidence.slice(0, 3).join(' · ')}`);
  }
  console.log(`  error: ${g.tests[0].error.split('\n').slice(0, 3).join(' ⏎ ')}`);
});
if (flakyTests.length) {
  console.log('\nFlaky (passed on retry):');
  for (const t of flakyTests)
    console.log(
      `  - ${t.key} [${t.tcs.join(', ') || 'no TC'}]${t.bugs.length ? ` · existing ${t.bugs.join(', ')}` : ''} · ${t.signature}`,
    );
}
