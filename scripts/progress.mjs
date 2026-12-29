#!/usr/bin/env node
/**
 * Progress tracker CLI — zero dependencies.
 * Skills call this at every stage transition; the dashboard and the Claude Code
 * status line read the resulting .qa-progress/progress.json in real time.
 *
 * Usage:
 *   node scripts/progress.mjs start  <stage> "what is happening"
 *   node scripts/progress.mjs step   <stage> "sub-step detail"      (update detail, stays running)
 *   node scripts/progress.mjs wait   <stage> "Awaiting QA approval: ..."   (HITL gate)
 *   node scripts/progress.mjs done   <stage> "summary"
 *   node scripts/progress.mjs fail   <stage> "reason"
 *   node scripts/progress.mjs skip   <stage> "reason"
 *   node scripts/progress.mjs reset                                  (new workflow run)
 *   node scripts/progress.mjs init                                   (create file if missing)
 *   node scripts/progress.mjs reconcile                              (SessionStart: mark stages
 *                                                                     left running/waiting by a
 *                                                                     previous session as interrupted)
 *   node scripts/progress.mjs status                                 (print summary)
 *
 * After a HITL answer, always send `step` (e.g. "Approved — applying") so the stage leaves
 * the waiting state. Restarting a stage marks every later stage that already finished as
 * `stale` (shown as "previous cycle" on the dashboard) until it runs again.
 *
 * Stages: requirements | test-cases | exploration | sync | automation | execution | triage | bug-report
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STAGES, STAGE_IDS } from './stages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, '.qa-progress');
const FILE = path.join(DIR, 'progress.json');
const MAX_EVENTS = 300;
/** A running/waiting stage with no update for this long is considered abandoned on reconcile. */
const RECONCILE_AFTER_MS = 2 * 60_000;

const emptyStage = () => ({
  status: 'pending',
  detail: '',
  startedAt: null,
  finishedAt: null,
  updatedAt: null,
  stale: false,
});

function freshState() {
  const now = new Date().toISOString();
  return {
    runStartedAt: now,
    updatedAt: now,
    current: null,
    stages: Object.fromEntries(STAGE_IDS.map((id) => [id, emptyStage()])),
    events: [],
  };
}

function load() {
  try {
    const state = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    state.events ??= [];
    state.stages ??= {};
    for (const id of STAGE_IDS) state.stages[id] = { ...emptyStage(), ...state.stages[id] };
    return state;
  } catch {
    return freshState();
  }
}

function save(state) {
  fs.mkdirSync(DIR, { recursive: true });
  state.updatedAt = new Date().toISOString();
  state.events = state.events.slice(-MAX_EVENTS);
  const json = JSON.stringify(state, null, 2);
  const tmp = `${FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, json);
  try {
    // Atomic replace so readers never see half a file. On Windows the rename fails with
    // EPERM/EBUSY/EACCES while another process (e.g. the dashboard) has the file open, so retry
    // briefly, then fall back to a direct write. The tmp file is always removed.
    for (let attempt = 0; ; attempt++) {
      try {
        fs.renameSync(tmp, FILE);
        return;
      } catch (err) {
        if (!['EPERM', 'EBUSY', 'EACCES'].includes(err.code)) throw err;
        if (attempt >= 5) break;
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50 * (attempt + 1));
      }
    }
    fs.writeFileSync(FILE, json);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

const STATUS_FOR = {
  start: 'running',
  step: 'running',
  done: 'done',
  fail: 'failed',
  wait: 'waiting',
  skip: 'skipped',
};

function reconcile() {
  if (!fs.existsSync(FILE)) {
    save(freshState());
    return;
  }
  const state = load();
  const now = Date.now();
  const interrupted = [];
  for (const meta of STAGES) {
    const st = state.stages[meta.id];
    if (!['running', 'waiting'].includes(st.status)) continue;
    const last = Date.parse(st.updatedAt || st.startedAt || state.updatedAt || 0);
    if (now - last < RECONCILE_AFTER_MS) continue;
    const ts = new Date().toISOString();
    const detail = `Interrupted while ${st.status === 'waiting' ? 'awaiting approval' : 'running'}${st.detail ? `: ${st.detail}` : ''}`;
    st.status = 'interrupted';
    st.updatedAt = ts;
    state.events.push({ ts, stage: meta.id, status: 'interrupted', detail });
    if (state.current === meta.id) state.current = null;
    interrupted.push(`${meta.num}. ${meta.label}`);
  }
  if (!interrupted.length) return;
  save(state);
  // SessionStart hook output is shown to Claude — make the recovery path explicit.
  console.log(
    `[progress] A previous session stopped mid-stage: ${interrupted.join(', ')}. ` +
      'Run /qa-workflow to resume from that stage (completed work is kept).',
  );
}

function main() {
  const [cmd, stage, ...rest] = process.argv.slice(2);
  const detail = rest.join(' ').trim();

  if (!cmd || cmd === 'help' || cmd === '--help') {
    console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]);
    return;
  }
  if (cmd === 'reset') {
    save(freshState());
    console.log('[progress] reset — new workflow run started');
    return;
  }
  if (cmd === 'init') {
    if (!fs.existsSync(FILE)) save(freshState());
    return;
  }
  if (cmd === 'reconcile') {
    reconcile();
    return;
  }
  if (cmd === 'status') {
    const s = load();
    for (const meta of STAGES) {
      const st = s.stages[meta.id];
      const status = `${st.status}${st.stale ? ' (prev)' : ''}`;
      console.log(
        `${meta.num}. ${meta.icon}  ${meta.label.padEnd(24)} ${status.padEnd(18)} ${st.detail}`,
      );
    }
    return;
  }
  if (!(cmd in STATUS_FOR)) {
    console.error(`[progress] unknown command "${cmd}". Run with --help.`);
    process.exit(1);
  }
  if (!STAGE_IDS.includes(stage)) {
    console.error(`[progress] unknown stage "${stage}". Valid: ${STAGE_IDS.join(', ')}`);
    process.exit(1);
  }

  const state = load();
  const now = new Date().toISOString();
  const entry = state.stages[stage];
  const status = STATUS_FOR[cmd];

  if (cmd === 'start') {
    entry.startedAt = now;
    entry.finishedAt = null;
    entry.stale = false;
    // A new cycle of this stage makes the results of later, already-finished stages outdated.
    for (const later of STAGE_IDS.slice(STAGE_IDS.indexOf(stage) + 1)) {
      const st = state.stages[later];
      if (['done', 'skipped', 'failed', 'interrupted'].includes(st.status)) st.stale = true;
    }
  }
  // `step`/`wait` on a stage that was never started (or finished earlier) starts it implicitly.
  if (['step', 'wait'].includes(cmd) && (!entry.startedAt || entry.finishedAt)) {
    entry.startedAt = now;
    entry.finishedAt = null;
    entry.stale = false;
  }
  // Non-fatal: `done` without a start/step in this cycle usually means the stage was worked outside its skill.
  if (cmd === 'done' && (!entry.startedAt || entry.finishedAt)) {
    console.warn(
      `[progress] warning: ${stage} marked done but was never started in this cycle (no "start" since it last finished)`,
    );
  }
  if (['done', 'fail', 'skip'].includes(cmd)) {
    entry.finishedAt = now;
    entry.stale = false;
  }
  entry.status = status;
  entry.updatedAt = now;
  if (detail) entry.detail = detail;

  // Safety net: a sub-agent used by the bug-report stage (qa-triager) may have implicitly started
  // `triage` with a `step` call. When bug-report ends, close such a stage so it cannot stay `running`.
  if (stage === 'bug-report' && ['done', 'fail'].includes(cmd)) {
    const tri = state.stages.triage;
    if (
      tri.status === 'running' &&
      tri.startedAt &&
      entry.startedAt &&
      Date.parse(tri.startedAt) >= Date.parse(entry.startedAt)
    ) {
      tri.status = 'done';
      tri.finishedAt = now;
      tri.updatedAt = now;
      tri.stale = false;
      tri.detail = `Closed with bug-report (draft verification)${tri.detail ? `: ${tri.detail}` : ''}`;
      state.events.push({ ts: now, stage: 'triage', status: 'done', detail: tri.detail });
    }
  }

  state.current = ['running', 'waiting'].includes(status)
    ? stage
    : state.current === stage
      ? null
      : state.current;
  state.events.push({ ts: now, stage, status, detail });
  save(state);
  // Keep output short — this runs inside agent sessions.
  console.log(`[progress] ${stage}: ${status}${detail ? ` — ${detail}` : ''}`);
}

main();
