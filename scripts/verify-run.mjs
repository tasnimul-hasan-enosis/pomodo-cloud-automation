#!/usr/bin/env node
/**
 * Verification run — re-runs specific tests WITHOUT touching the main execution record.
 *
 * Normal runs (npm test, run-tests skill) write qa/execution/last-run.json and append an entry
 * to qa/execution/execution-log.md. Verification runs (triage re-runs, write-automation's
 * quality gate, finalize-bug-report re-runs) must not overwrite that record — otherwise an
 * interrupted triage loses its failure list and the dashboard pass rate reflects a 1-spec run.
 * This wrapper sets QA_RUN_KIND=verify, so the execution-log reporter writes
 * qa/execution/verify/last-verify.json instead. Works the same in PowerShell, cmd and bash.
 *
 *   node scripts/verify-run.mjs <spec[:line]> [more specs…] [--repeat 3] [--project chromium] [--headed]
 *
 * Defaults: --repeat 3, --project chromium, --retries=0. Exit code = Playwright's exit code.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'node_modules', '@playwright', 'test', 'cli.js');
const RESULT = path.join(ROOT, 'qa', 'execution', 'verify', 'last-verify.json');

const argv = process.argv.slice(2);
if (!argv.length || argv.includes('--help')) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0]);
  process.exit(argv.length ? 0 : 1);
}

let repeat = '3';
let project = 'chromium';
const targets = [];
const passthrough = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--repeat') repeat = argv[++i];
  else if (a.startsWith('--repeat=')) repeat = a.split('=')[1];
  else if (a === '--project') project = argv[++i];
  else if (a.startsWith('--project=')) project = a.split('=')[1];
  else if (a.startsWith('-')) passthrough.push(a);
  else targets.push(a);
}
if (!targets.length) {
  console.error(
    '[verify-run] give at least one spec path, e.g. tests/features/cart/add.spec.ts:12',
  );
  process.exit(1);
}
if (!fs.existsSync(CLI)) {
  console.error('[verify-run] @playwright/test is not installed. Run: npm ci');
  process.exit(1);
}

const args = [
  CLI,
  'test',
  ...targets,
  `--project=${project}`,
  `--repeat-each=${repeat}`,
  '--retries=0',
  ...passthrough,
];
console.log(`[verify-run] ${targets.join(' ')} · project=${project} · repeat=${repeat}`);
const child = spawn(process.execPath, args, {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, QA_RUN_KIND: 'verify' },
});
child.on('exit', (code) => {
  try {
    const r = JSON.parse(fs.readFileSync(RESULT, 'utf8'));
    const c = r.counts;
    console.log(
      `[verify-run] ${c.passed} passed, ${c.failed} failed, ${c.flaky} flaky — details: qa/execution/verify/last-verify.json`,
    );
  } catch {
    /* reporter did not run (e.g. config error) — Playwright already printed why */
  }
  // keep qa/execution/traceability-matrix.md in step with the newest result
  spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'export-test-cases-csv.mjs')], {
    cwd: ROOT,
    stdio: 'ignore',
  });
  process.exit(code ?? 1);
});
