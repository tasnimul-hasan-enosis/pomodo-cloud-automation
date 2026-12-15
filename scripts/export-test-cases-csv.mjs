#!/usr/bin/env node
/**
 * Exports Markdown test cases (qa/test-cases/*.test-cases.md) to CSV for import into
 * Xray, Zephyr Scale, TestRail, Azure Test Plans, or Excel.
 *
 *   node scripts/export-test-cases-csv.mjs                → qa/test-cases/_export/test-cases.csv
 *   node scripts/export-test-cases-csv.mjs --flat-steps   → one row per step (Xray/Zephyr style)
 *   node scripts/export-test-cases-csv.mjs --strict-grids → also exit 1 on grid-register gaps (see below)
 *
 * Also writes qa/test-cases/_export/traceability-matrix.csv (REQ → test case IDs).
 * Also writes qa/execution/traceability-matrix.md — a 100% generated Markdown matrix (KPIs, per-area summary and
 * TC → requirement → spec → last result → linked bug) built from the test cases, the tests/ spec files,
 * qa/execution/tc-results.json (written by the execution-log reporter) and the co-located bug folders in
 * qa/bugs/{drafts,verified}/. run-suite.mjs and `qa-files.mjs promote-bug finish` regenerate it.
 *
 * Parsing contract (see templates/test-case.template.md):
 *   - Groups:     ## Group <NN> - <Name>, then "Source: …. Group precondition: …." paragraph
 *   - Test cases: ### <NN>-<AREA>-<SUB>-<NN> - <Title>
 *   - Callouts:   > Clarification needed: … | > Revised …: … | > Manual only: … | > Deprecated …: …
 *   - Metadata:   | Field | Value |  (Role, Environment, Precondition, Requirements, Tags)
 *   - Steps:      | # | Steps | Expected result |
 *
 * Grid register check (qa/standards/grid-register.md): every grid whose status is `covered` must list test
 * cases that exist and carry REQ-GRID-001 (sort) / REQ-GRID-002 (empty message) in their Requirements row;
 * `gap` rows and orphan REQ-GRID test cases are reported as warnings (errors with --strict-grids).
 *
 * Exits with code 1 if two test cases share an ID (that would corrupt traceability).
 * Other problems (missing Requirements, ID not matching its group, no steps) are warnings.
 */
import fs from 'node:fs';
import path from 'node:path';

const TC_DIR = path.resolve('qa/test-cases');
const OUT_DIR = path.join(TC_DIR, '_export');
const flatSteps = process.argv.includes('--flat-steps');
const strictGrids = process.argv.includes('--strict-grids');
const REGISTER_FILE = path.resolve('qa/standards/grid-register.md');

const META_FIELDS = ['Role', 'Environment', 'Precondition', 'Requirements', 'Priority', 'Tags'];

const GROUP_RE = /^##\s+Group\s+(\d{2,})\s*[-–—]\s*(.+)$/i;
const TC_RE = /^###\s+(\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,})\s+[-–—]\s+(.+)$/;
const CALLOUTS = [
  { status: 'Deprecated', re: /^deprecated\b/i },
  { status: 'Needs clarification', re: /^clarification needed\b/i },
  { status: 'Manual only', re: /^manual only\b/i },
];

const csvCell = (v = '') =>
  `"${String(v)
    .replace(/"/g, '""')
    .replace(/<br\s*\/?>/gi, '\n')
    .trim()}"`;
const splitRow = (line) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, '|'));
const isDivider = (line) => /^\|?\s*:?-{2,}/.test(line.trim());

const warnings = [];
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

function parseGroupSummary(text) {
  const m = text.match(/Source:\s*(.*?)\s*Group precondition:\s*(.*)$/i);
  const clean = (s = '') => s.trim().replace(/\.$/, '').trim();
  if (m) return { source: clean(m[1]), precondition: clean(m[2]) };
  const s = text.match(/Source:\s*(.*)$/i);
  return { source: clean(s?.[1]), precondition: '' };
}

function finishTable(tc, table) {
  if (!tc || !table.length) return;
  const header = table[0].map((h) => h.toLowerCase());
  if (header[0] === 'field') {
    for (const [k, v] of table.slice(1)) tc.meta[k] = v ?? '';
  } else {
    const iStep = header.findIndex((h) => /^steps?$/.test(h));
    const iExp = header.findIndex((h) => h.startsWith('expected'));
    if (iStep < 0 || iExp < 0) return;
    for (const row of table.slice(1))
      tc.steps.push({ action: row[iStep] ?? '', expected: row[iExp] ?? '' });
  }
}

function parseFile(file) {
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const cases = [];
  let group = null; // { serial, name, source, precondition, summaryDone }
  let tc = null;
  let table = null;
  let summary = null; // lines of the group summary paragraph being collected
  let inComment = false;

  const closeTable = () => {
    if (table) finishTable(tc, table);
    table = null;
  };
  const closeSummary = () => {
    if (summary && group) Object.assign(group, parseGroupSummary(summary.join(' ')));
    summary = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    // skip HTML comments (the template's guidance block)
    if (inComment) {
      if (line.includes('-->')) inComment = false;
      continue;
    }
    if (line.startsWith('<!--')) {
      if (!line.includes('-->')) inComment = true;
      continue;
    }

    const g = line.match(GROUP_RE);
    if (g) {
      closeTable();
      closeSummary();
      group = { serial: g[1], name: g[2].trim(), source: '', precondition: '', summaryDone: false };
      tc = null;
      continue;
    }
    if (line.startsWith('### ')) {
      closeTable();
      closeSummary();
      if (group) group.summaryDone = true;
      const m = line.match(TC_RE);
      if (!m) {
        warn(rel, `heading not in "### NN-AREA-SUB-NN - Title" format: "${line}"`);
        tc = null;
        continue;
      }
      tc = {
        id: m[1],
        title: m[2].trim(),
        group,
        callouts: [],
        meta: {},
        steps: [],
        file: rel,
      };
      cases.push(tc);
      continue;
    }

    if (line.startsWith('|')) {
      closeSummary();
      if (!table) table = [];
      if (!isDivider(line)) table.push(splitRow(line));
      continue;
    }
    closeTable(); // any non-table line (incl. blank) ends the table

    if (tc && line.startsWith('>')) {
      const text = line.replace(/^>\s?/, '');
      if (!text) continue;
      // a callout starts with "<Label>:"; other quote lines continue the previous callout
      if (/^[A-Z][^:]{2,40}:/.test(text) || !tc.callouts.length) tc.callouts.push(text);
      else tc.callouts[tc.callouts.length - 1] += ` ${text}`;
      continue;
    }

    if (group && !tc && !group.summaryDone) {
      if (line) (summary ??= []).push(line);
      else if (summary) {
        closeSummary();
        group.summaryDone = true;
      }
    }
  }
  closeTable();
  closeSummary();
  return cases;
}

const files = fs.existsSync(TC_DIR)
  ? fs.readdirSync(TC_DIR).filter((f) => f.endsWith('.test-cases.md') && !f.startsWith('_'))
  : [];
const cases = files.flatMap((f) => parseFile(path.join(TC_DIR, f)));

if (!cases.length) {
  console.log(
    'No test cases found in qa/test-cases/*.test-cases.md ' +
      '(expected headings like "### 01-ADM-MOD-01 - Enable the module").',
  );
  process.exit(0);
}

// ---- validation ----
const seen = new Map();
const duplicates = [];
for (const tc of cases) {
  if (seen.has(tc.id)) duplicates.push(`${tc.id} (${seen.get(tc.id)} and ${tc.file})`);
  else seen.set(tc.id, tc.file);
  if (!tc.group) warn(tc.file, `${tc.id} is not inside a "## Group NN - Name" section`);
  else if (!tc.id.startsWith(`${tc.group.serial}-`))
    warn(tc.file, `${tc.id} does not start with its group serial "${tc.group.serial}-"`);
  if (!tc.meta['Requirements']?.match(/REQ-/)) warn(tc.file, `${tc.id} has no Requirements`);
  if (!tc.steps.length) warn(tc.file, `${tc.id} has no steps table rows`);
}

const statusOf = (tc) =>
  CALLOUTS.find((c) => tc.callouts.some((t) => c.re.test(t)))?.status ?? 'Ready';

// ---- test-cases.csv ----
fs.mkdirSync(OUT_DIR, { recursive: true });
const header = [
  'ID',
  'Title',
  'Group',
  'Source',
  'Group Precondition',
  ...META_FIELDS,
  'Status',
  'Notes',
  ...(flatSteps ? ['Step #', 'Action', 'Expected Result'] : ['Steps', 'Expected Results']),
  'Source File',
];
const rows = [header.map(csvCell).join(',')];
for (const tc of cases) {
  const base = [
    tc.id,
    tc.title,
    tc.group ? `Group ${tc.group.serial} - ${tc.group.name}` : '',
    tc.group?.source ?? '',
    tc.group?.precondition ?? '',
    ...META_FIELDS.map((f) => tc.meta[f] ?? ''),
    statusOf(tc),
    tc.callouts.join('\n'),
  ];
  if (flatSteps) {
    const steps = tc.steps.length ? tc.steps : [{ action: '', expected: '' }];
    steps.forEach((s, i) =>
      rows.push(
        [
          ...(i === 0 ? base : [tc.id, ...base.slice(1).map(() => '')]),
          i + 1,
          s.action,
          s.expected,
          i === 0 ? tc.file : '',
        ]
          .map(csvCell)
          .join(','),
      ),
    );
  } else {
    const steps = tc.steps.map((s, i) => `${i + 1}. ${s.action}`).join('\n');
    const expected = tc.steps.map((s, i) => `${i + 1}. ${s.expected}`).join('\n');
    rows.push([...base, steps, expected, tc.file].map(csvCell).join(','));
  }
}
const tcFile = path.join(OUT_DIR, 'test-cases.csv');
fs.writeFileSync(tcFile, '﻿' + rows.join('\r\n')); // BOM so Excel opens UTF-8 correctly

// ---- traceability matrix REQ → test cases ----
const matrix = new Map();
for (const tc of cases) {
  for (const req of (tc.meta['Requirements'] ?? '').match(/REQ-[A-Z0-9]+-\d+/g) ?? []) {
    if (!matrix.has(req)) matrix.set(req, []);
    matrix.get(req).push(tc.id);
  }
}
const mRows = [['Requirement ID', 'Test Case IDs', 'Count'].map(csvCell).join(',')];
for (const [req, ids] of [...matrix.entries()].sort())
  mRows.push([req, ids.join(', '), ids.length].map(csvCell).join(','));
const mFile = path.join(OUT_DIR, 'traceability-matrix.csv');
fs.writeFileSync(mFile, '﻿' + mRows.join('\r\n'));

// ---- qa/execution/traceability-matrix.md (generated; never edit by hand) ----
function walkFiles(dir, re, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkFiles(full, re, out);
    else if (re.test(e.name)) out.push(full);
  }
  return out;
}
const EXEC_DIR = path.resolve('qa/execution');
const relFromExec = (p) => path.relative(EXEC_DIR, p).replace(/\\/g, '/');
const TC_ID_RE = /\b\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,}\b/g;

// spec link: first test whose title starts with the TC ID ('NN-AREA-SUB-NN: <title>')
const specOf = new Map();
for (const file of walkFiles(path.resolve('tests'), /\.ts$/).sort()) {
  fs.readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .forEach((line, i) => {
      const m = line.match(/['"`](\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,}):/);
      if (m && !specOf.has(m[1])) specOf.set(m[1], { file, line: i + 1 });
    });
}

// last results persisted by src/reporters/execution-log.reporter.ts
let tcResults = {};
try {
  tcResults = JSON.parse(fs.readFileSync(path.join(EXEC_DIR, 'tc-results.json'), 'utf8'));
} catch {
  /* no run recorded yet */
}

// bugs: co-located folders <PRIMARY-TC-ID|NO-TC>__<BUG-ID>-<module>-<slug>/<BUG-ID>.md
const bugsOf = new Map(); // TC id → [{ id, link, verified }]
const bugTotals = { verified: 0, drafts: 0 };
for (const kind of ['verified', 'drafts']) {
  const root = path.resolve('qa/bugs', kind);
  if (!fs.existsSync(root)) continue;
  for (const d of fs.readdirSync(root, { withFileTypes: true }).filter((x) => x.isDirectory())) {
    const m = d.name.match(
      /^(NO-TC|\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,})__(BUG-DRAFT-\d+|BUG-\d+)(?:-[a-z0-9-]+)?$/,
    );
    const mdFile = m && path.join(root, d.name, `${m[2]}.md`);
    if (!m || !fs.existsSync(mdFile)) continue;
    bugTotals[kind]++;
    const linked = new Set(m[1] === 'NO-TC' ? [] : [m[1]]);
    for (const line of fs.readFileSync(mdFile, 'utf8').split(/\r?\n/))
      if (/^- Linked test case/i.test(line))
        for (const id of line.match(TC_ID_RE) ?? []) linked.add(id);
    for (const id of linked) {
      if (!bugsOf.has(id)) bugsOf.set(id, []);
      bugsOf.get(id).push({ id: m[2], link: relFromExec(mdFile), verified: kind === 'verified' });
    }
  }
}

const esc = (s) =>
  String(s ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\s+/g, ' ')
    .trim();
const areaOf = (id) => id.split('-')[1] ?? '?';
const RESULT_LABEL = { passed: 'Passed', failed: 'Failed', flaky: 'Flaky', skipped: 'Skipped' };
const rowsOut = cases.map((tc) => {
  const spec = specOf.get(tc.id);
  const res = tcResults[tc.id];
  const bugs = bugsOf.get(tc.id) ?? [];
  return {
    id: tc.id,
    area: areaOf(tc.id),
    status: statusOf(tc),
    automated: Boolean(spec),
    result: res ? (RESULT_LABEL[res.result] ?? res.result) : 'Not run',
    resultKey: res?.result ?? 'notrun',
    bugCount: bugs.length,
    cells: [
      tc.id,
      esc(tc.title),
      esc([...new Set(tc.meta['Requirements']?.match(/REQ-[A-Z0-9]+-\d+/g) ?? [])].join(', ')) ||
        '—',
      areaOf(tc.id),
      spec
        ? `[${path
            .relative(process.cwd(), spec.file)
            .replace(/\\/g, '/')
            .replace(/^tests\//, '')}:${spec.line}](${relFromExec(spec.file)}#L${spec.line})`
        : '—',
      res ? (RESULT_LABEL[res.result] ?? res.result) : 'Not run',
      res?.at ? res.at.slice(0, 10) + (res.runId ? ` (${res.runId})` : '') : '—',
      bugs.length
        ? bugs.map((b) => `[${b.id}${b.verified ? '' : ' (draft)'}](${b.link})`).join(', ')
        : '—',
    ],
  };
});
const count = (pred) => rowsOut.filter(pred).length;
const allReqs = new Set(
  cases.flatMap((tc) => tc.meta['Requirements']?.match(/REQ-[A-Z0-9]+-\d+/g) ?? []),
);
const kpis = [
  ['Test cases', rowsOut.length],
  ['Requirements traced', allReqs.size],
  ['Automated (spec found)', count((r) => r.automated)],
  ['Manual only / needs clarification / deprecated', count((r) => r.status !== 'Ready')],
  ['Last result: Passed', count((r) => r.resultKey === 'passed')],
  ['Last result: Failed', count((r) => r.resultKey === 'failed')],
  ['Last result: Flaky', count((r) => r.resultKey === 'flaky')],
  ['Last result: Skipped', count((r) => r.resultKey === 'skipped')],
  ['Last result: Not run', count((r) => r.resultKey === 'notrun')],
  ['Verified bugs', bugTotals.verified],
  ['Draft bugs', bugTotals.drafts],
  ['Test cases with a linked bug', count((r) => r.bugCount > 0)],
];
const areas = [...new Set(rowsOut.map((r) => r.area))].sort();
const areaRows = areas.map((a) => {
  const rs = rowsOut.filter((r) => r.area === a);
  const n = (k) => rs.filter((r) => r.resultKey === k).length;
  return [
    a,
    rs.length,
    rs.filter((r) => r.automated).length,
    n('passed'),
    n('failed'),
    n('flaky'),
    n('skipped'),
    n('notrun'),
    rs.filter((r) => r.bugCount).length,
  ];
});
const table = (head, body) =>
  [
    `| ${head.join(' | ')} |`,
    `|${head.map(() => '---').join('|')}|`,
    ...body.map((r) => `| ${r.join(' | ')} |`),
  ].join('\n');
const md = [
  '# Traceability Matrix',
  '',
  '> Generated by `npm run tc:export` (also run at the end of every test run and bug promotion). **Do not edit** — changes are overwritten.',
  '> Sources: `qa/test-cases/*.test-cases.md`, `tests/**/*.spec.ts`, `qa/execution/tc-results.json`, `qa/bugs/{drafts,verified}/*/`.',
  '',
  '## Summary',
  '',
  table(['KPI', 'Count'], kpis),
  '',
  '## By area',
  '',
  table(
    [
      'Area',
      'Test cases',
      'Automated',
      'Passed',
      'Failed',
      'Flaky',
      'Skipped',
      'Not run',
      'With linked bug',
    ],
    areaRows,
  ),
  '',
  '## Test cases',
  '',
  table(
    ['TC ID', 'Title', 'Req ID', 'Area', 'Spec Link', 'Last Result', 'Last Run', 'Linked Bug'],
    rowsOut.map((r) => r.cells),
  ),
  '',
].join('\n');
const matrixMd = path.join(EXEC_DIR, 'traceability-matrix.md');
fs.mkdirSync(EXEC_DIR, { recursive: true });
fs.writeFileSync(matrixMd, md);

// ---- grid register check (REQ-GRID-001 sorting, REQ-GRID-002 empty message) ----
const GRID_CHECKS = [
  { label: 'sort', req: 'REQ-GRID-001', status: 'Sort status', tc: 'Sort TC' },
  { label: 'empty', req: 'REQ-GRID-002', status: 'Empty status', tc: 'Empty TC' },
];
const GRID_STATUSES = new Set(['covered', 'gap', 'blocked', 'n/a', 'pending-slice']);
const gridProblems = [];
let gridSummary = null;

function readGridRegister() {
  if (!fs.existsSync(REGISTER_FILE)) return null;
  const lines = fs.readFileSync(REGISTER_FILE, 'utf8').split(/\r?\n/);
  const start = lines.findIndex((l) => l.trim().startsWith('|') && /Grid ID/i.test(l));
  if (start < 0) return [];
  const header = splitRow(lines[start]).map((h) => h.toLowerCase());
  const rows = [];
  for (const line of lines.slice(start + 1)) {
    if (!line.trim().startsWith('|')) break;
    if (isDivider(line)) continue;
    const cells = splitRow(line).map((c) => c.replace(/`/g, '').trim());
    rows.push(Object.fromEntries(header.map((h, i) => [h, cells[i] ?? ''])));
  }
  return rows;
}

const register = readGridRegister();
if (register) {
  const byId = new Map(cases.map((tc) => [tc.id, tc]));
  const referenced = new Set();
  gridSummary = Object.fromEntries(GRID_CHECKS.map((c) => [c.label, {}]));
  for (const row of register) {
    const id = row['grid id'];
    if (!id) continue;
    for (const check of GRID_CHECKS) {
      const status = (row[check.status.toLowerCase()] ?? '').toLowerCase();
      const ids = row[check.tc.toLowerCase()]?.match(/\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,}/g) ?? [];
      ids.forEach((tcId) => referenced.add(tcId));
      gridSummary[check.label][status || '?'] = (gridSummary[check.label][status || '?'] ?? 0) + 1;
      if (!GRID_STATUSES.has(status)) {
        gridProblems.push(
          `${id}: ${check.status} "${status}" is not one of ${[...GRID_STATUSES].join(', ')}`,
        );
      } else if (status === 'gap') {
        gridProblems.push(`${id}: ${check.req} (${check.label}) has no test case yet (status gap)`);
      } else if (status === 'covered') {
        const qualifying = ids.filter((tcId) =>
          byId.get(tcId)?.meta['Requirements']?.includes(check.req),
        );
        for (const tcId of ids.filter((x) => !byId.has(x)))
          gridProblems.push(`${id}: ${check.tc} lists ${tcId}, which does not exist`);
        if (!qualifying.length)
          gridProblems.push(
            `${id}: status covered but no listed test case carries ${check.req} in its Requirements row`,
          );
      }
    }
  }
  for (const tc of cases) {
    const reqs = tc.meta['Requirements'] ?? '';
    for (const check of GRID_CHECKS)
      if (reqs.includes(check.req) && !referenced.has(tc.id))
        gridProblems.push(
          `${tc.id} carries ${check.req} but is not listed in the grid register (${check.tc} column)`,
        );
  }
} else {
  gridProblems.push('qa/standards/grid-register.md not found (grid standards cannot be checked)');
}

console.log(
  `✔ ${cases.length} test cases from ${files.length} file(s) → ${path.relative(process.cwd(), tcFile)}`,
);
console.log(`✔ ${matrix.size} requirements → ${path.relative(process.cwd(), mFile)}`);
console.log(`✔ ${cases.length} test cases → ${path.relative(process.cwd(), matrixMd)}`);
if (gridSummary)
  console.log(
    `✔ Grid register: ${Object.entries(gridSummary)
      .map(
        ([k, v]) =>
          `${k} ${Object.entries(v)
            .map(([st, n]) => `${n} ${st}`)
            .join(', ')}`,
      )
      .join(' | ')}`,
  );
for (const w of warnings) console.warn(`⚠ ${w}`);
for (const g of gridProblems) console.warn(`${strictGrids ? '✖' : '⚠'} [grid] ${g}`);
if (strictGrids && gridProblems.length) {
  console.error(`✖ ${gridProblems.length} grid-register problem(s) (--strict-grids)`);
  process.exitCode = 1;
}
if (duplicates.length) {
  console.error(`✖ Duplicate test case IDs (IDs must be unique):\n  ${duplicates.join('\n  ')}`);
  process.exit(1);
}
