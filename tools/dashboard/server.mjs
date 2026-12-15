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
 *   /api/metrics (alias /api/summary) → KPI numbers incl. bugs.items with confidence
 *   /api/meta                 → stages + model / run mode read from skill & agent frontmatter
 *   /api/artifacts?stage=<id> → generated files for one stage, grouped by source dir (paths + mtimes
 *                               only, never contents)
 *
 * Binds to 127.0.0.1 by default. Never reads .env secrets: only BASE_URL / ENV_NAME are extracted.
 */
import http from 'node:http';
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
  const specs = walk(p('tests'), /\.spec\.ts$/);
  const featureSpecs = specs.filter((f) => rel(f).startsWith('tests/features/'));
  const annotated = new Set();
  for (const f of specs) {
    for (const m of readText(f).matchAll(
      /type:\s*['"]tc['"]\s*,\s*description:\s*['"]([^'"]+)['"]/g,
    ))
      annotated.add(m[1]);
  }
  const covered = automatable.filter((t) => annotated.has(t.id)).length;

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

  if (run) run.breakdown = failureBreakdown(rawFailures, draftFiles, verifiedFiles);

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
      items: [
        ...draftFiles.map((f) => bugItem(f, false)),
        ...verifiedFiles.map((f) => bugItem(f, true)),
      ],
    },
    computedAt: new Date().toISOString(),
  };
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
    return JSON.stringify(JSON.parse(raw));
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
  fs.watch(PROGRESS_DIR, () => pushProgress());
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
