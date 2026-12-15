/**
 * Shared Markdown test-case parser (qa/test-cases/*.test-cases.md).
 * Single source of truth for scripts/export-test-cases-csv.mjs and scripts/tc-todo.mjs.
 * See the parsing contract in the header of export-test-cases-csv.mjs and templates/test-case.template.md.
 */
import fs from 'node:fs';
import path from 'node:path';

export const META_FIELDS = [
  'Role',
  'Environment',
  'Precondition',
  'Requirements',
  'Priority',
  'Tags',
];

export const GROUP_RE = /^##\s+Group\s+(\d{2,})\s*[-–—]\s*(.+)$/i;
export const TC_RE = /^###\s+(\d{2,}-[A-Z0-9]+-[A-Z0-9]+-\d{2,})\s+[-–—]\s+(.+)$/;
export const CALLOUTS = [
  { status: 'Deprecated', re: /^deprecated\b/i },
  { status: 'Needs clarification', re: /^clarification needed\b/i },
  { status: 'Manual only', re: /^manual only\b/i },
];

export const splitRow = (line) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, '|'));
export const isDivider = (line) => /^\|?\s*:?-{2,}/.test(line.trim());

export function parseGroupSummary(text) {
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

export function parseFile(file, warn = () => {}) {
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
