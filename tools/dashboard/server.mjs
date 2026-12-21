#!/usr/bin/env node
/**
 * Agentic QA Control Center — live dashboard, zero dependencies (Node built-ins only).
 *
 *   npm run dashboard            → http://localhost:4567
 *   PORT=8080 npm run dashboard  → custom port
 *
 * Streams (Server-Sent Events on /events):
 *   event: progress  → .qa-progress/progress.json (written by scripts/progress.mjs)
 *   event: metrics   → KPI numbers computed from qa/ and tests/ (recomputed when files change)
 * JSON endpoints:
 *   /api/metrics (alias /api/summary) → KPI numbers incl. bugs.items with confidence, plus the
 *                               additive tcBreakdown (ready/blocked), modules (per-area health),
 *                               confidenceSummary (severity × confidence band) and liveFocus
 *                               (active/last stage, module, TC/REQ ids, batch, agent — parsed from
 *                               progress.json, last-run.json, execution-log.md and, if present,
 *                               qa/execution/current-task.json)
 *   /api/meta                 → stages + model / run mode read from skill & agent frontmatter
 *   /api/artifacts?stage=<id> → generated files for one stage, grouped by source dir (paths + mtimes
 *                               only, never contents)
 *
 * Binds to 127.0.0.1 by default. Never reads .env secrets: only BASE_URL / ENV_NAME are extracted.
 */
import http from 'node:http';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STAGES } from '../../scripts/stages.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const PROGRESS_DIR = path.join(ROOT, '.qa-progress');
const PROGRESS_FILE = path.join(PROGRESS_DIR, 'progress.json');
const PORT = Number(process.env.PORT || 4567);
const HOST = process.env.HOST || '127.0.0.1'; // local only by default

const p = (...parts) => path.join(ROOT, ...parts);
const rel = (abs) => path.relative(ROOT, abs).replace(/\\/g, '/');
const readText = (file) => {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    return '';
  }
};
const listFiles = (dir, re = /./) => {
  try {
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isFile() && re.test(d.name))
      .map((d) => path.join(dir, d.name));
  } catch {
    return [];
  }
};
// One level of sub-folders: <dir>/<folder>/<file matching re> (co-located bug folders).
const listNested = (dir, re = /./) => {
  try {
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .flatMap((d) => listFiles(path.join(dir, d.name), re));
  } catch {
    return [];
  }
};
const walk = (dir, re, out = []) => {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory() && !e.name.startsWith('.') && e.name !== 'node_modules')
      walk(full, re, out);
    else if (e.isFile() && re.test(e.name)) out.push(full);
  }
  return out;
};

// ---------------------------------------------------------------- meta (frontmatter)
function frontmatter(file) {
  const m = readText(file).match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z-]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
  }
  return out;
}

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

function skillExec(skill) {
  const fm = frontmatter(p('.claude', 'skills', skill.name, 'SKILL.md'));
  const forked = fm.context === 'fork';
  const agent = forked && fm.agent ? fm.agent : null;
  const afm = agent ? frontmatter(p('.claude', 'agents', `${agent}.md`)) : {};
  const model = cap(agent ? afm.model : fm.model) || 'Inherit';
  const effort = (agent ? afm.effort : fm.effort) || null;
  const mode = forked
    ? agent
      ? `Forked → ${agent}`
      : 'Forked subagent'
    : skill.gate
      ? 'Inline · Approval Gate'
      : 'Inline';
  return { skill: skill.name, model, effort, mode, agent, forked, gate: Boolean(skill.gate) };
}

function readEnvPublic() {
  // Extract only non-secret display values; the rest of the file is ignored.
  const text = readText(p('.env'));
  const get = (k) =>
    text.match(new RegExp(`^\\s*${k}\\s*=\\s*["']?([^"'\\r\\n#]*)`, 'm'))?.[1]?.trim() || '';
  return { baseUrl: get('BASE_URL'), envName: get('ENV_NAME'), envFile: Boolean(text) };
}

function meta() {
  let project = 'Agentic QA';
  try {
    project = JSON.parse(readText(p('package.json'))).name || project;
  } catch {
    /* default */
  }
  return {
    project,
    root: ROOT.replace(/\\/g, '/'),
    ...readEnvPublic(),
    stages: STAGES.map((s) => ({
      ...Object.fromEntries(Object.entries(s).filter(([k]) => k !== 'artifacts')),
      exec: s.skills.map(skillExec),
    })),
  };
}

// ---------------------------------------------------------------- metrics
function metrics() {
  // Requirements
  const reqDocs = listFiles(p('qa', 'requirements'), /\.(md|txt|docx)$/i).filter(
    (f) => path.basename(f).toLowerCase() !== 'readme.md',
  );
  const analyses = listFiles(p('qa', 'analysis'), /\.analysis\.md$/);
  const reqIds = new Set();
  // Questions are the table rows `| Q-<AREA>-NNN | … | <status> |` (or legacy `Q-NNN`). A question is
  // open while its status column starts with "Open" or "Partly" (answered / decided / resolved = closed).
  const questions = new Set();
  const openQuestions = new Set();
  for (const f of analyses) {
    const t = readText(f);
    for (const m of t.matchAll(/\bREQ-[A-Z0-9]+-\d{3}\b/g)) reqIds.add(m[0]);
    for (const line of t.split(/\r?\n/)) {
      const id = line.match(/^\|\s*(Q-(?:[A-Z0-9]+-)?\d{3,})\s*\|/)?.[1];
      if (!id) continue;
      const key = `${path.basename(f)}:${id}`;
      questions.add(key);
      const cells = line
        .trim()
        .replace(/^\||\|$/g, '')
        .split('|');
      if (/^[*\s]*(open|partly)/i.test(cells[cells.length - 1].trim())) openQuestions.add(key);
    }
  }

  // Test cases
  const tcFiles = listFiles(p('qa', 'test-cases'), /\.test-cases\.md$/);
  const proposals = listFiles(p('qa', 'test-cases'), /\.proposed\.md$/).length;
  const tcs = [];
  const coveredReqs = new Set(); // REQ-IDs referenced by at least one test case (same rule as the CSV export)
  for (const f of tcFiles) {
    const t = readText(f);
    const docName = docLabel(f);
    const synced = /Last synced with live app:\s*\d{4}-\d{2}-\d{2}/.test(t);
    const parts = t.split(/^### /m).slice(1);
    for (const part of parts) {
      const id = part.match(/^(\d{2}-[A-Z0-9]+-[A-Z0-9]+-\d{2})\b/)?.[1];
      if (!id) continue;
      const reqRow = part.match(/^\|\s*Requirements\s*\|(.*)\|\s*$/m)?.[1] ?? '';
      for (const m of reqRow.matchAll(/\bREQ-[A-Z0-9]+-\d{3}\b/g)) coveredReqs.add(m[0]);
      const head = part.split(/^\|/m)[0];
      tcs.push({
        id,
        area: id.split('-')[1],
        doc: docName,
        synced,
        deprecated: /^>\s*Deprecated/m.test(head),
        manual: /^>\s*Manual only/m.test(head),
        clarification: /^>\s*Clarification needed/m.test(head),
      });
    }
  }
  const deprecated = tcs.filter((t) => t.deprecated).length;
  const active = tcs.length - deprecated;
  const synced = tcs.filter((t) => t.synced && !t.deprecated).length;
  const automatable = tcs.filter((t) => !t.deprecated && !t.manual && !t.clarification);

  // Automation
  const specs = walk(p('tests'), /\.(spec|setup)\.ts$/);
  const featureSpecs = specs.filter((f) => rel(f).startsWith('tests/features/'));
  const annotated = new Set();
  for (const f of specs) {
    for (const m of readText(f).matchAll(
      /type:\s*['"]tc['"]\s*,\s*description:\s*['"]([^'"]+)['"]/g,
    ))
      annotated.add(m[1]);
  }
  const covered = automatable.filter((t) => annotated.has(t.id)).length;
  const tcBreakdown = buildTcBreakdown(tcs, openQuestions.size, questions.size);
  const modules = buildModules(tcs, annotated);

  // Execution
  let run = null;
  let rawFailures = [];
  try {
    const r = JSON.parse(readText(p('qa', 'execution', 'last-run.json')));
    const c = r.counts || {};
    const executed = (c.passed || 0) + (c.failed || 0) + (c.flaky || 0);
    run = {
      runId: r.runId,
      suite: r.suite,
      status: r.status,
      startedAt: r.startedAt,
      durationSec: r.durationSec,
      counts: c,
      executed,
      notExecuted: (c.skipped || 0) + (c.timedOut || 0) + (c.didNotRun || 0),
      // Strict pass rate: passed ÷ executed only. Flaky is shown separately in the UI, never
      // folded into "passed" — a test that failed at least once before succeeding still counts
      // against the rate.
      passRate: executed ? Math.round(((c.passed || 0) / executed) * 1000) / 10 : null,
    };
    rawFailures = r.failures || [];
  } catch {
    /* no run yet */
  }

  // Bugs & observations
  // Co-located bug folders (CLAUDE.md): qa/bugs/drafts/<TC>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md
  // and qa/bugs/verified/<TC>__BUG-NNN-<module>-<slug>/BUG-NNN.md
  const draftFiles = listNested(p('qa', 'bugs', 'drafts'), /^BUG-DRAFT-\d+\.md$/);
  const verifiedFiles = listNested(p('qa', 'bugs', 'verified'), /^BUG-\d+\.md$/);
  const observations = new Set(
    [...readText(p('qa', 'observations', 'observations-log.md')).matchAll(/\bOBS-\d{3}\b/g)].map(
      (m) => m[0],
    ),
  ).size;

  if (run) {
    run.breakdown = failureBreakdown(rawFailures, draftFiles, verifiedFiles);
    run.suiteRate = buildSuiteRate(tcs);
    // The latest run covered fewer tests than the ready suite → partial (e.g. a verify run); the
    // recorded grep string (`/.*/`) cannot tell full from partial.
    run.partial = run.executed < run.suiteRate.tcs;
  }
  const bugItems = [
    ...draftFiles.map((f) => bugItem(f, false)),
    ...verifiedFiles.map((f) => bugItem(f, true)),
  ];

  return {
    requirements: {
      docs: reqDocs.length,
      analyzed: analyses.length,
      reqIds: reqIds.size,
      covered: [...coveredReqs].filter((id) => reqIds.has(id)).length,
      questions: openQuestions.size,
      questionsTotal: questions.size,
    },
    testCases: { total: tcs.length, active, synced, deprecated, proposals, files: tcFiles.length },
    automation: {
      specs: featureSpecs.length,
      allSpecs: specs.length,
      automatable: automatable.length,
      covered,
      coverage: automatable.length ? Math.round((covered / automatable.length) * 100) : null,
    },
    execution: run,
    bugs: {
      drafts: draftFiles.length,
      verified: verifiedFiles.length,
      observations,
      severities: { verified: severityCounts(verifiedFiles), drafts: severityCounts(draftFiles) },
      items: bugItems,
    },
    // Additive fields (dashboard redesign) — every pre-existing field above is unchanged.
    tcBreakdown,
    modules,
    confidenceSummary: buildConfidenceSummary(bugItems),
    liveFocus: buildLiveFocus(modules, run),
    computedAt: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------- dashboard redesign helpers
// "qa/test-cases/customers.test-cases.md" → "Customers"; "home-navigation…" → "Home Navigation".
const docLabel = (file) =>
  path
    .basename(file)
    .replace(/\.test-cases\.md$/, '')
    .split('-')
    .map((w) => (/^(rbac|su|api|ui)$/i.test(w) ? w.toUpperCase() : cap(w)))
    .join(' ');

// Latest result per TC, written by the execution-log reporter.
function readTcResults() {
  try {
    return JSON.parse(readText(p('qa', 'execution', 'tc-results.json'))) || {};
  } catch {
    return {};
  }
}

// total = ready + blocked, exactly. A TC is "ready" when it is neither Deprecated, Manual only, nor
// awaiting a clarification (same rule as automation.automatable). Each blocked TC is counted once, in
// the first matching bucket: Deprecated → Clarification needed → Manual only.
function buildTcBreakdown(tcs, openQs, totalQs) {
  const out = {
    total: tcs.length,
    ready: 0,
    blocked: 0,
    clarification: 0,
    manual: 0,
    deprecated: 0,
  };
  for (const t of tcs) {
    t.state = blockedState(t);
    if (t.state === 'ready') out.ready += 1;
    else {
      out.blocked += 1;
      out[t.state] += 1;
    }
  }
  out.openQuestions = openQs;
  out.questionsTotal = totalQs;
  return out;
}
const blockedState = (t) =>
  t.deprecated ? 'deprecated' : t.clarification ? 'clarification' : t.manual ? 'manual' : 'ready';

// Suite-wide result over the SAME ready TC set as Module Coverage & Health (tc-results.json also holds
// smoke/setup ids and results for TCs that are now blocked — those are excluded).
// Strict rule everywhere: flaky is in the denominator only — passRate = passed ÷ (passed + failed + flaky).
function buildSuiteRate(tcs) {
  const results = readTcResults();
  const out = { tcs: 0, passed: 0, failed: 0, flaky: 0, skipped: 0, notRun: 0 };
  for (const t of tcs) {
    if ((t.state || blockedState(t)) !== 'ready') continue;
    out.tcs += 1;
    const r = results[t.id]?.result;
    if (r === 'passed') out.passed += 1;
    else if (r === 'flaky') out.flaky += 1;
    else if (r === 'failed' || r === 'timedOut') out.failed += 1;
    else if (r === 'skipped') out.skipped += 1;
    else out.notRun += 1;
  }
  const executed = out.passed + out.failed + out.flaky;
  out.executed = executed;
  out.passRate = executed ? Math.round((out.passed / executed) * 1000) / 10 : null;
  return out;
}

// Per module (area code in the TC id, e.g. CUS in 04-CUS-ADD-10): exclusive buckets that sum to total.
//   blocked   → Deprecated / Manual only / Clarification needed
//   passing   → ready, last result passed
//   flaky     → ready, last result flaky (failed then passed on retry; counts as automated)
//   failing   → ready, last result failed / timed out
//   untested  → ready + automated, no recorded result yet
//   manualGap → ready but not automated yet (the gap)
// Application-flow order for Module Coverage & Health (not alphabetical). Unlisted/future modules
// follow, ordered by their earliest TC group prefix (01-, 02-, …) and then by TC count.
const MODULE_FLOW = [
  ['HOME', 'Home & Navigation'],
  ['AUTH', 'Authentication'],
  ['RBAC', 'RBAC Cascade'],
  ['USR', 'Users'],
  ['CFG', 'Configuration'],
  ['RTL', 'Multi Retailer'],
  ['CUS', 'Customers'],
  ['INV', 'Inventory'],
  ['ORD', 'Orders'],
  ['POS', 'Point of Sale'],
  ['BMP', 'Bumpbar'],
  ['RPT', 'Reports'],
  ['SET', 'Settings'],
  ['LOC', 'Localization'],
];

function buildModules(tcs, annotated) {
  const results = readTcResults();
  const byArea = new Map();
  for (const t of tcs) {
    if (!byArea.has(t.area))
      byArea.set(t.area, {
        code: t.area,
        name: MODULE_FLOW.find(([c]) => c === t.area)?.[1] || t.doc,
        firstGroup: 999,
        total: 0,
        passing: 0,
        flaky: 0,
        failing: 0,
        untested: 0,
        skipped: 0,
        notAutomated: 0,
        blocked: 0,
        automated: 0,
      });
    const m = byArea.get(t.area);
    m.total += 1;
    m.firstGroup = Math.min(m.firstGroup, Number(t.id.split('-')[0]) || 999);
    const state = t.state || blockedState(t);
    const auto = annotated.has(t.id);
    if (state !== 'ready') {
      m.blocked += 1;
      continue;
    }
    if (auto) m.automated += 1;
    const r = results[t.id]?.result;
    if (r === 'passed') m.passing += 1;
    else if (r === 'flaky') m.flaky += 1;
    else if (r === 'failed' || r === 'timedOut') m.failing += 1;
    else if (r === 'skipped' && auto) m.skipped += 1;
    else if (auto) m.untested += 1;
    else m.notAutomated += 1;
  }
  const rank = (m) => {
    const i = MODULE_FLOW.findIndex(([c]) => c === m.code);
    return i >= 0 ? i : MODULE_FLOW.length;
  };
  return [...byArea.values()]
    .sort(
      (a, b) =>
        rank(a) - rank(b) ||
        a.firstGroup - b.firstGroup ||
        b.total - a.total ||
        a.code.localeCompare(b.code),
    )
    .map((m) => {
      const out = { ...m };
      delete out.firstGroup;
      return out;
    });
}

// Verified vs draft bugs by severity and by the 4-band confidence score (CLAUDE.md rubric).
const CONF_BANDS = [
  ['95-100', '95–100%', (n) => n >= 95],
  ['80-94', '80–94%', (n) => n >= 80 && n < 95],
  ['60-79', '60–79%', (n) => n >= 60 && n < 80],
  ['lt60', '<60%', (n) => n < 60],
];
function buildConfidenceSummary(items) {
  const bands = CONF_BANDS.map(([key, label]) => ({ key, label, verified: 0, drafts: 0 }));
  const unscored = { verified: 0, drafts: 0 };
  const severity = {
    verified: { S1: 0, S2: 0, S3: 0, S4: 0, unset: 0 },
    drafts: { S1: 0, S2: 0, S3: 0, S4: 0, unset: 0 },
  };
  for (const it of items) {
    const side = it.verified ? 'verified' : 'drafts';
    severity[side][it.severity || 'unset'] += 1;
    const score = it.confidence?.score;
    const i = typeof score === 'number' ? CONF_BANDS.findIndex(([, , fn]) => fn(score)) : -1;
    if (i >= 0) bands[i][side] += 1;
    else unscored[side] += 1;
  }
  const scores = items.map((i) => i.confidence?.score).filter((n) => typeof n === 'number');
  const avgConfidence = scores.length
    ? Math.round(scores.reduce((x, y) => x + y, 0) / scores.length)
    : null;
  return {
    bands,
    unscored,
    avgConfidence,
    severity,
    verified: items.filter((i) => i.verified).length,
    drafts: items.filter((i) => !i.verified).length,
  };
}

// What the pipeline is doing right now, parsed from .qa-progress/progress.json (the stage detail line
// and the stage's recent events), qa/execution/last-run.json + execution-log.md, and — only when
// present — qa/execution/current-task.json. No agent or skill has to change to feed it.
//   current-task.json (all keys optional): { stage, module, tc | tcs[], req | reqs[], batch: "6/17" |
//   {done,total}, agent | subagent, model, detail, startedAt }
const ACTIVE_STATUS = new Set(['running', 'waiting']);
function readJson(file) {
  try {
    return JSON.parse(readText(file));
  } catch {
    return null;
  }
}

// ---- Stale RUNNING reconciliation ----------------------------------------------------------
// A forked subagent can hit its turn limit before it closes its stage, leaving progress.json on
// `running`. When qa/execution already proves the work finished (a run that ended after the last
// update, or a "### Triage" section for the latest run written after it), show the stage as settled.
const STALL_MS = 15 * 60_000;
const SETTLE_GRACE_MS = 2 * 60_000;
function settleStaleStages(state) {
  if (!state || !state.stages) return state;
  const run = readJson(p('qa', 'execution', 'last-run.json')) || {};
  const runEnd = Date.parse(run.finishedAt || '') || 0;
  let logMtime = 0;
  let logText = '';
  try {
    const f = p('qa', 'execution', 'execution-log.md');
    logMtime = fs.statSync(f).mtimeMs;
    logText = readText(f);
  } catch {
    /* no log yet */
  }
  const latest = latestLogHeading();
  const runId = run.runId || latest?.runId;
  const now = Date.now();
  for (const [id, st] of Object.entries(state.stages)) {
    if (st.status !== 'running') continue;
    const upd = Date.parse(st.updatedAt || st.startedAt || '') || 0;
    if (!upd || now - upd < SETTLE_GRACE_MS) continue;
    let reason = '';
    if (id === 'execution' && runEnd > upd) reason = `${run.runId} already completed`;
    else if (
      id === 'triage' &&
      runId &&
      logMtime > upd &&
      logText.includes(`### Triage — ${runId}`)
    )
      reason = `triage of ${runId} already logged`;
    if (!reason) continue;
    st.status = 'done';
    st.settled = true;
    st.finishedAt = st.finishedAt || new Date(Math.max(runEnd, logMtime, upd)).toISOString();
    st.detail = `Settled (${reason})${st.detail ? ` — ${st.detail}` : ''}`;
    if (state.current === id) state.current = null;
  }
  return state;
}
function buildLiveFocus(modules, run) {
  const prog = settleStaleStages(readJson(PROGRESS_FILE) || {});
  const stages = prog.stages || {};
  const ids = STAGES.map((s) => s.id);
  const statusOf = (id) => stages[id]?.status || 'pending';
  const byUpdated = ids
    .filter((id) => stages[id]?.updatedAt)
    .sort((a, b) => String(stages[b].updatedAt).localeCompare(String(stages[a].updatedAt)));
  let stageId =
    (prog.current && stages[prog.current] && prog.current) ||
    ids.find((id) => ACTIVE_STATUS.has(statusOf(id))) ||
    ids.find((id) => statusOf(id) === 'interrupted') ||
    byUpdated[0] ||
    null;
  let mode = 'idle';
  if (stageId && ACTIVE_STATUS.has(statusOf(stageId)))
    mode = statusOf(stageId) === 'waiting' ? 'waiting' : 'running';
  else if (ids.some((id) => statusOf(id) === 'interrupted')) {
    stageId = ids.find((id) => statusOf(id) === 'interrupted');
    mode = 'interrupted';
  }

  // opportunistic current-task.json (ignored when stale: > 30 min since last write)
  const taskFile = p('qa', 'execution', 'current-task.json');
  let task = null;
  try {
    if (Date.now() - fs.statSync(taskFile).mtimeMs < 30 * 60_000) task = readJson(taskFile);
  } catch {
    /* absent */
  }
  if (task?.stage && ids.includes(task.stage)) {
    stageId = task.stage;
    if (mode === 'idle') mode = 'running';
  }

  const st = stageId ? stages[stageId] || {} : {};
  // Only an active/interrupted stage may mine its recent events; a finished or skipped stage would
  // otherwise inherit module/TC/agent context from an earlier cycle.
  const useEvents = ACTIVE_STATUS.has(st.status) || st.status === 'interrupted';
  const events = useEvents ? (prog.events || []).filter((e) => e.stage === stageId).slice(-6) : [];
  const text = [task?.detail, st.detail, ...events.map((e) => e.detail).reverse()]
    .filter(Boolean)
    .join(' \n ');
  const detailText = [task?.detail, st.detail].filter(Boolean).join(' · ');
  const toArr = (v) => (Array.isArray(v) ? v : v ? [v] : []);
  const uniq = (a) => [...new Set(a)];

  const tcIds = uniq([
    ...toArr(task?.tcs),
    ...toArr(task?.tc),
    ...(text.match(TC_ID_RE) || []),
  ]).slice(0, 6);
  const reqIds = uniq([
    ...toArr(task?.reqs),
    ...toArr(task?.req),
    ...(text.match(/\bREQ-[A-Z0-9]+-\d{3}\b/g) || []),
  ]).slice(0, 6);

  // batch counter "6/17" (or task.batch {done,total}); skip dates / ISO times.
  let batch = null;
  if (task?.batch && typeof task.batch === 'object' && task.batch.total)
    batch = { done: Number(task.batch.done) || 0, total: Number(task.batch.total) };
  else {
    const bm =
      String(task?.batch || '').match(/(\d+)\s*\/\s*(\d+)/) ||
      detailText.match(/(?<![\d/.-])(\d{1,4})\s*\/\s*(\d{1,4})(?![\d/-])/);
    if (bm && Number(bm[2]) > 0 && Number(bm[1]) <= Number(bm[2]))
      batch = { done: Number(bm[1]), total: Number(bm[2]) };
  }

  // module: explicit → TC/REQ ids → @tag (suite) → doc name / area code mentioned in the text
  const codes = new Set(modules.map((m) => m.code));
  const asModule = (code) => {
    const m = modules.find((x) => x.code === String(code).toUpperCase());
    return m ? { code: m.code, name: m.name } : null;
  };
  let mod = task?.module ? asModule(task.module) || { code: String(task.module), name: '' } : null;
  if (!mod) for (const id of tcIds) if ((mod = asModule(id.split('-')[1]))) break;
  if (!mod) for (const id of reqIds) if ((mod = asModule(id.split('-')[1]))) break;
  if (!mod) {
    const tag = (stageId === 'execution' && run?.suite ? `${run.suite} ${text}` : text).match(
      /@([a-z]+)\b/i,
    );
    if (tag) mod = asModule(tag[1]);
  }
  if (!mod) {
    const words = text.match(/\b[A-Za-z]{2,}\b/g) || [];
    mod =
      modules
        .map((m) => m)
        .find((m) => words.some((w) => w.toUpperCase() === m.code && codes.has(w.toUpperCase()))) ||
      modules.find((m) =>
        new RegExp(`\\b${m.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text),
      ) ||
      null;
    mod = mod ? { code: mod.code, name: mod.name } : null;
  }

  const agent =
    task?.subagent ||
    task?.agent ||
    text.match(/\b(qa-(?:analyst|automation-engineer|explorer|triager))\b/)?.[1] ||
    null;

  return {
    mode, // running | waiting | interrupted | idle
    source: task ? 'current-task.json' : 'progress.json',
    stage: stageId,
    status: stageId ? statusOf(stageId) : null,
    detail: task?.detail || st.detail || '',
    startedAt: task?.startedAt || st.startedAt || null,
    updatedAt: st.updatedAt || null,
    finishedAt: st.finishedAt || null,
    module: mod,
    tcIds,
    reqIds,
    batch,
    agent,
    model: task?.model || null,
    lastRun: run
      ? {
          runId: run.runId,
          suite: run.suite,
          status: run.status,
          startedAt: run.startedAt,
          durationSec: run.durationSec,
          counts: run.counts,
          passRate: run.passRate,
          logHeading: latestLogHeading(),
        }
      : null,
  };
}
// Newest "## RUN-… — STATUS" heading in qa/execution/execution-log.md.
function latestLogHeading() {
  const all = [
    ...readText(p('qa', 'execution', 'execution-log.md')).matchAll(/^## (RUN-\S+) — (\w+)/gm),
  ];
  const m = all[all.length - 1];
  return m ? { runId: m[1], status: m[2] } : null;
}

// A test case id (NN-AREA-SUB-NN, see CLAUDE.md traceability rule) anywhere in team-written prose.
const TC_ID_RE = /\b\d{2}-[A-Z0-9]+-[A-Z0-9]+-\d{2}\b/g;

// templates/bug-report.template.md's reporter-facing "**Severity:** S{n} - <Label>" field.
const SEVERITY_RE = /^\*\*Severity:\*\*\s*(S[1-4])\s*-\s*([A-Za-z]+)/m;
function parseSeverity(text) {
  const m = text.match(SEVERITY_RE);
  return m ? { level: m[1], label: m[2] } : null;
}
// Tracking line "- Confidence Score: 85%. <why>" or "**Confidence Score:** 85%. <why>"
// (templates/bug-report.template.md). Returns { score, text } or null when absent/unparseable
// (e.g. the unfilled "[NN%]" placeholder).
const CONFIDENCE_RE =
  /^[ \t]*(?:[-*][ \t]+)?(?:\*\*)?Confidence Score(?::\*\*|\*\*:|:)[ \t]*(.+)$/im;
function parseConfidence(text) {
  const m = text.match(CONFIDENCE_RE);
  if (!m) return null;
  const raw = m[1].replace(/\*\*/g, '').trim();
  const n = raw.match(/^\[?\s*(\d{1,3})\s*%/);
  if (!n) return null;
  const score = Number(n[1]);
  return score >= 0 && score <= 100 ? { score, text: raw } : null;
}
function bugItem(f, verified) {
  const text = readText(f);
  return {
    id: path.basename(f).match(/^(BUG-DRAFT-\d+|BUG-\d+)/)?.[1] || path.basename(f),
    path: rel(f),
    verified,
    severity: parseSeverity(text)?.level || null,
    confidence: parseConfidence(text),
  };
}
function severityCounts(files) {
  const counts = { S1: 0, S2: 0, S3: 0, S4: 0, unset: 0 };
  for (const f of files) {
    const sev = parseSeverity(readText(f));
    if (sev) counts[sev.level] += 1;
    else counts.unset += 1;
  }
  return counts;
}

// Bug reports link back to the test case(s) that caught them in a "Linked test case / run: …" Tracking
// line (see templates/bug-report.template.md). Map each linked TC id to the bug that already explains
// it, so a failure that matches is a known app defect, not something still needing triage.
function bugLinksByTestCase(draftFiles, verifiedFiles) {
  const map = new Map();
  const scan = (files, verified) => {
    for (const f of files) {
      const id = path.basename(f).match(/^(BUG-DRAFT-\d+|BUG-\d+)/)?.[1];
      if (!id) continue;
      const text = readText(f);
      const severity = parseSeverity(text)?.level || null;
      const confidence = parseConfidence(text);
      for (const line of text.split(/\r?\n/)) {
        if (!/linked test case/i.test(line)) continue;
        for (const m of line.matchAll(TC_ID_RE)) {
          if (!map.has(m[0])) map.set(m[0], { id, verified, severity, confidence });
        }
      }
    }
  };
  scan(draftFiles, false);
  scan(verifiedFiles, true);
  return map;
}

// qa/execution/execution-log.md's triage tables (written by /triage-failures) carry a Classification
// column — the same taxonomy as the skill's SKILL.md (SELECTOR_BROKEN, FLAKY_TIMING, TEST_DATA,
// ENVIRONMENT, REQUIREMENT_DRIFT, PRODUCT_DEFECT). Map each TC id to its most recent classification.
function triageClassificationsByTestCase() {
  const text = readText(p('qa', 'execution', 'execution-log.md'));
  const map = new Map();
  const rowRe = /^\|\s*`[^`]*`\s*\|\s*(\d{2}-[A-Z0-9]+-[A-Z0-9]+-\d{2})\s*\|\s*([A-Z_]+)\b/gm;
  for (const m of text.matchAll(rowRe)) map.set(m[1], m[2]); // later (more recent) rows overwrite earlier
  return map;
}

const AUTOMATION_CLASSES = new Set(['SELECTOR_BROKEN', 'TEST_DATA', 'REQUIREMENT_DRIFT']);
const ENVIRONMENT_CLASSES = new Set(['ENVIRONMENT', 'FLAKY_TIMING']);

// Root-causes the latest run's failures: a known bug report (app defect) beats a logged triage
// classification, which beats "not looked at yet" — so the dashboard never invents a verdict
// /triage-failures hasn't reached.
function failureBreakdown(rawFailures, draftFiles, verifiedFiles) {
  const failed = rawFailures.filter((f) => f.status === 'failed');
  if (!failed.length) return null;
  const bugs = bugLinksByTestCase(draftFiles, verifiedFiles);
  const classes = triageClassificationsByTestCase();
  const buckets = { defect: 0, automation: 0, environment: 0, untriaged: 0 };
  const items = [];
  for (const f of failed) {
    const tcId = f.testCaseIds?.[0] || null;
    const bug = tcId && bugs.get(tcId);
    const cls = tcId && classes.get(tcId);
    let bucket;
    let note;
    if (bug) {
      bucket = 'defect';
      note = `${bug.id}${bug.verified ? '' : ' (draft)'}`;
    } else if (cls === 'PRODUCT_DEFECT') {
      bucket = 'defect';
      note = 'PRODUCT_DEFECT — no draft yet';
    } else if (AUTOMATION_CLASSES.has(cls)) {
      bucket = 'automation';
      note = cls;
    } else if (ENVIRONMENT_CLASSES.has(cls)) {
      bucket = 'environment';
      note = cls;
    } else {
      bucket = 'untriaged';
      note = 'Pending /triage-failures';
    }
    buckets[bucket] += 1;
    items.push({
      tcId,
      file: f.file,
      bucket,
      note,
      severity: bug?.severity || null,
      confidence: bug?.confidence || null,
    });
  }
  return { buckets, items };
}

// Grouped by source directory (in the stage's own artifact order) so e.g. qa/bugs/drafts and
// qa/bugs/verified — or qa/test-cases and its CSV _export — never get shuffled together.
function artifacts(stageId) {
  const stage = STAGES.find((s) => s.id === stageId);
  if (!stage) return null;
  const seen = new Set();
  const groups = [];
  for (const [dir, re] of stage.artifacts || []) {
    const files = [];
    const nested = dir.endsWith('/*');
    const base = p(...dir.replace(/\/\*$/, '').split('/'));
    for (const f of nested ? listNested(base, re) : listFiles(base, re)) {
      if (seen.has(f)) continue;
      seen.add(f);
      const st = fs.statSync(f);
      const entry = { path: rel(f), size: st.size, mtime: st.mtime.toISOString() };
      // A bug report (qa/bugs/drafts or qa/bugs/verified, see CLAUDE.md naming) carries its own
      // reporter-facing Severity field — surface it so the dashboard can badge it without the
      // caller re-reading every file.
      if (/^BUG-(?:DRAFT-)?\d+/.test(path.basename(f))) {
        const text = readText(f);
        entry.severity = parseSeverity(text)?.level || null;
        entry.confidence = parseConfidence(text);
      }
      files.push(entry);
    }
    if (files.length)
      groups.push({
        dir: dir.replace(/\/\*$/, ''),
        files: files.sort((a, b) => b.mtime.localeCompare(a.mtime)).slice(0, 40),
      });
  }
  return groups;
}

// ---------------------------------------------------------------- live streams
const clients = new Set();
let lastProgress = '';
let lastMetrics = '';

function readProgress() {
  const raw = readText(PROGRESS_FILE);
  try {
    return JSON.stringify(settleStaleStages(JSON.parse(raw)));
  } catch {
    return JSON.stringify({ current: null, stages: {}, events: [], updatedAt: null });
  }
}
const send = (res, event, data) => res.write(`event: ${event}\ndata: ${data}\n\n`);

function pushProgress(force = false) {
  const payload = readProgress();
  if (!force && payload === lastProgress) return;
  lastProgress = payload;
  for (const res of clients) send(res, 'progress', payload);
}
function pushMetrics(force = false) {
  let payload;
  try {
    payload = JSON.stringify(metrics());
  } catch (e) {
    console.error('[dashboard] metrics failed:', e.message);
    return;
  }
  // computedAt changes every time — compare without it.
  const key = payload.replace(/"computedAt":"[^"]*"/, '');
  if (!force && key === lastMetrics) return;
  lastMetrics = key;
  for (const res of clients) send(res, 'metrics', payload);
}

let metricsTimer = null;
const scheduleMetrics = () => {
  clearTimeout(metricsTimer);
  metricsTimer = setTimeout(() => pushMetrics(), 400);
};

fs.mkdirSync(PROGRESS_DIR, { recursive: true });
try {
  fs.watch(PROGRESS_DIR, () => {
    pushProgress();
    scheduleMetrics(); // liveFocus is derived from progress.json
  });
} catch {
  /* polling fallback below */
}
for (const dir of ['qa', 'tests']) {
  try {
    fs.watch(p(dir), { recursive: true }, scheduleMetrics);
  } catch {
    /* recursive watch unsupported → polling fallback below */
  }
}
// fs.watch is fast but not fully reliable across platforms → also poll.
setInterval(() => pushProgress(), 1000);
setInterval(() => pushMetrics(), 5000);
// Keep-alive comment so proxies don't drop the stream
setInterval(() => {
  for (const res of clients) res.write(': ping\n\n');
}, 15000);

const json = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    send(res, 'progress', readProgress());
    try {
      send(res, 'metrics', JSON.stringify(metrics()));
    } catch {
      /* metrics are optional */
    }
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  if (url.pathname === '/api/progress/clear-stale') {
    if (req.method !== 'POST') return json(res, 405, { error: 'POST only' });
    const origin = req.headers.origin;
    if (origin && new URL(origin).host !== req.headers.host)
      return json(res, 403, { error: 'cross-origin request refused' });
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      let stage;
      try {
        stage = JSON.parse(body || '{}').stage;
      } catch {
        return json(res, 400, { error: 'invalid JSON' });
      }
      const state = JSON.parse(readProgress());
      const st = state.stages?.[stage];
      if (!STAGES.some((s) => s.id === stage) || !st)
        return json(res, 400, { error: 'unknown stage' });
      const last = Date.parse(st.updatedAt || st.startedAt || '') || 0;
      if (st.status !== 'running' || Date.now() - last < STALL_MS)
        return json(res, 409, { error: 'stage is not stalled' });
      execFile(
        process.execPath,
        [
          p('scripts', 'progress.mjs'),
          'skip',
          stage,
          'Stale entry cleared from dashboard (previous session ended before closing the stage)',
        ],
        { cwd: ROOT },
        (err) => {
          if (err) return json(res, 500, { error: err.message });
          pushProgress(true);
          scheduleMetrics();
          json(res, 200, { ok: true, stage });
        },
      );
    });
    return;
  }
  if (url.pathname === '/api/progress') return json(res, 200, readProgress());
  if (url.pathname === '/api/meta') return json(res, 200, meta());
  if (url.pathname === '/api/metrics' || url.pathname === '/api/summary')
    return json(res, 200, metrics());
  if (url.pathname === '/api/artifacts') {
    const files = artifacts(url.searchParams.get('stage'));
    return files ? json(res, 200, files) : json(res, 404, { error: 'unknown stage' });
  }
  if (url.pathname === '/' || url.pathname === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(fs.readFileSync(path.join(HERE, 'index.html')));
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(
      `\n  Port ${PORT} is already in use — the dashboard may already be running (open http://localhost:${PORT}).\n` +
        '  Or pick another port: PORT=4568 npm run dashboard  (PowerShell: $env:PORT=4568; npm run dashboard)\n',
    );
    process.exit(1);
  }
  throw e;
});

server.listen(PORT, HOST, () => {
  console.log(`\n  QA Control Center → http://localhost:${PORT}\n`);
  console.log('  Watching .qa-progress/, qa/ and tests/ — press Ctrl+C to stop.\n');
});
