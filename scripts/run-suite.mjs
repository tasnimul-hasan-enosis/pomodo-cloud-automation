#!/usr/bin/env node
/**
 * Two-phase test run (automation-plan §1.4, QA decision 2026-12-10).
 *
 *   Phase 1 "parallel": setup → qa-setup → chromium (+ mobile) — read-only / self-contained tests.
 *   Phase 2 "serial":   setup → qa-setup → serial-state — state-changing and @retailer-switch tests, one at a
 *                       time. Runs even when phase 1 failed, so one read-only failure never blocks
 *                       the cascade tests.
 *
 * Both phases share one QA_RUN_ID. The execution-log reporter stores phase 1 in
 * qa/execution/phases/<runId>.parallel.json and, at the end of phase 2, writes ONE consolidated
 * qa/execution/last-run.json and ONE execution-log entry. Each phase keeps its own artifacts:
 *   phase 1 → test-results/, playwright-report/
 *   phase 2 → test-results/serial-state/, playwright-report/serial-state/
 *
 *   node scripts/run-suite.mjs [playwright args…]      e.g. --grep @smoke, tests/features/super-user
 *
 * If you pass --project, a single ordinary run is made instead (no phases).
 * `@houston-mutation` / `@cascade` tests are left out unless ALLOW_HOUSTON_MUTATION=1, `@writes-cwc` tests unless
 * ALLOW_CWC_WRITES=1 (gate in playwright.config.ts).
 * Exit code: non-zero if either phase failed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'node_modules', '@playwright', 'test', 'cli.js');
const LAST_RUN = path.join(ROOT, 'qa', 'execution', 'last-run.json');

if (!fs.existsSync(CLI)) {
  console.error('[run-suite] @playwright/test is not installed. Run: npm ci');
  process.exit(1);
}

const args = process.argv.slice(2);
for (const [flag, tags] of [
  [
    'ALLOW_HOUSTON_MUTATION',
    '@houston-mutation and @cascade (Distribu-Houston / HQ / cross-company)',
  ],
  ['ALLOW_CWC_WRITES', '@writes-cwc (Cake & Wedding Cottage)'],
]) {
  console.log(
    process.env[flag] === '1'
      ? `[run-suite] ${flag}=1 → ${tags} tests INCLUDED`
      : `[run-suite] ${tags} tests excluded (set ${flag}=1 to include them, with approval)`,
  );
}
// Refresh qa/execution/traceability-matrix.md (+ CSV exports) with the new results.
const refreshMatrix = () => {
  const exp = spawnSync(
    process.execPath,
    [path.join(ROOT, 'scripts', 'export-test-cases-csv.mjs')],
    {
      cwd: ROOT,
      stdio: 'inherit',
    },
  );
  if (exp.status !== 0) console.warn('[run-suite] tc:export failed — run: npm run tc:export');
};
const run = (extraArgs, extraEnv) =>
  spawnSync(process.execPath, [CLI, 'test', ...args, ...extraArgs], {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv },
  }).status ?? 1;

if (args.some((a) => a === '--project' || a.startsWith('--project='))) {
  console.log('[run-suite] --project given → single run (no phases)');
  const code = run([], {});
  refreshMatrix();
  process.exit(code);
}

const runId = `RUN-${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}`;
console.log(`[run-suite] ${runId} · phase 1/2: parallel projects`);
const parallel = run([], { QA_RUN_ID: runId, QA_RUN_PHASE: 'parallel' });
console.log(`[run-suite] ${runId} · phase 2/2: serial-state (exit code of phase 1: ${parallel})`);
// --pass-with-no-tests: a filtered run (e.g. --grep @smoke) may select no cascade test at all.
const serial = run(['--pass-with-no-tests'], { QA_RUN_ID: runId, QA_RUN_PHASE: 'serial' });

try {
  const r = JSON.parse(fs.readFileSync(LAST_RUN, 'utf8'));
  if (r.runId !== runId) throw new Error('stale');
  const c = r.counts;
  console.log(
    `[run-suite] ${runId}: ${c.passed} passed, ${c.failed} failed, ${c.flaky} flaky, ` +
      `${c.skipped} skipped, ${c.didNotRun} did not run — qa/execution/last-run.json`,
  );
} catch {
  console.warn(
    `[run-suite] ${runId}: no consolidated record was written (phase 2 did not reach its reporter). ` +
      `Phase 1 results: qa/execution/phases/${runId}.parallel.json`,
  );
}
refreshMatrix();
process.exit(parallel || serial);
