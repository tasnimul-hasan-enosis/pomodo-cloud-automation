import fs from 'node:fs';
import path from 'node:path';
import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';

/**
 * Execution-log reporter.
 * After every run it:
 *   1. Appends a human-readable entry to qa/execution/execution-log.md
 *   2. Writes machine-readable results to qa/execution/last-run.json
 *      (consumed by the triage-failures skill and the dashboard)
 *
 * Verification runs (QA_RUN_KIND=verify, set by scripts/verify-run.mjs and scripts/auth.mjs)
 * only write qa/execution/verify/last-verify.json, so re-running a single failure during triage
 * never overwrites the real run's failure list or adds a bogus "pending triage" entry.
 *
 * Two-phase runs (scripts/run-suite.mjs sets QA_RUN_ID and QA_RUN_PHASE):
 *   - phase "parallel" (chromium + mobile) only writes qa/execution/phases/<runId>.parallel.json;
 *   - phase "serial"   (serial-state, the state-changing and @retailer-switch tests) merges that file with
 *     its own results and writes ONE last-run.json and ONE execution-log entry for the whole run.
 *   The parallel phase file is kept, so the first execution's results are never overwritten.
 */
interface TestRecord {
  title: string;
  file: string;
  line: number;
  project: string;
  tags: string[];
  testCaseIds: string[];
  status: string;
  retries: number;
  flaky: boolean;
  error: string;
  attachments: { name: string; path?: string; contentType: string }[];
}

interface SkipRecord {
  title: string;
  file: string;
  line: number;
  project: string;
  testCaseIds: string[];
  reason: string;
}

interface Counts {
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  timedOut: number;
  didNotRun: number;
}

interface PhaseSummary {
  runId: string;
  kind: 'run' | 'verify';
  phase?: string;
  suite: string;
  status: FullResult['status'];
  startedAt: string;
  finishedAt: string;
  durationSec: number;
  counts: Counts;
  failures: TestRecord[];
  flaky: TestRecord[];
  skippedTests: SkipRecord[];
  didNotRun: SkipRecord[];
  phases?: {
    phase: string;
    status: string;
    startedAt: string;
    durationSec: number;
    counts: Counts;
  }[];
  notes?: string[];
}

const LOG_DIR = path.resolve(process.cwd(), 'qa', 'execution');
const LOG_FILE = path.join(LOG_DIR, 'execution-log.md');
const LAST_RUN = path.join(LOG_DIR, 'last-run.json');
const PHASE_DIR = path.join(LOG_DIR, 'phases');
const VERIFY_DIR = path.join(LOG_DIR, 'verify');
const LAST_VERIFY = path.join(VERIFY_DIR, 'last-verify.json');
// Latest result per test case (all runs, incl. verify runs) — feeds qa/execution/traceability-matrix.md.
const TC_RESULTS = path.join(LOG_DIR, 'tc-results.json');
const TC_RANK: Record<string, number> = { passed: 0, skipped: 1, flaky: 2, failed: 3 };
const SETUP_PROJECTS = new Set(['setup', 'qa-setup']);
const isVerifyRun = () => process.env.QA_RUN_KIND === 'verify';
const runPhase = () => process.env.QA_RUN_PHASE; // 'parallel' | 'serial' | undefined

const ANSI_ESCAPE = new RegExp(String.fromCharCode(27) + '\\[[0-9;]*m', 'g');
const stripAnsi = (s: string) => s.replace(ANSI_ESCAPE, '');
const rel = (p: string) => path.relative(process.cwd(), p).replace(/\\/g, '/');
const emptyCounts = (): Counts => ({
  passed: 0,
  failed: 0,
  flaky: 0,
  skipped: 0,
  timedOut: 0,
  didNotRun: 0,
});
const STATUS_RANK: Record<string, number> = { passed: 0, interrupted: 1, timedout: 2, failed: 3 };
const worst = (a: string, b: string) => ((STATUS_RANK[a] ?? 3) >= (STATUS_RANK[b] ?? 3) ? a : b);

export default class ExecutionLogReporter implements Reporter {
  private startedAt = new Date();
  private grep = '';
  private suite?: Suite;
  private counts = emptyCounts();
  private failures: TestRecord[] = [];
  private flaky: TestRecord[] = [];
  private skippedTests: SkipRecord[] = [];
  private tcOutcomes = new Map<string, string>();
  // `playwright test --list` only lists tests; it must never replace the real run record.
  private readonly listOnly = process.argv.includes('--list');

  onBegin(config: FullConfig, suite: Suite): void {
    this.startedAt = new Date();
    this.suite = suite;
    const grepArgIndex = process.argv.findIndex((a) => a === '--grep' || a === '-g');
    this.grep = grepArgIndex >= 0 ? (process.argv[grepArgIndex + 1] ?? '') : '';
    if (!this.grep && config.grep) this.grep = String(config.grep);
  }

  private skipRecord(test: TestCase, reason: string): SkipRecord {
    return {
      title: test.titlePath().slice(1).join(' › '),
      file: rel(test.location.file),
      line: test.location.line,
      project: test.parent.project()?.name ?? '',
      testCaseIds: test.annotations.filter((a) => a.type === 'tc').map((a) => a.description ?? ''),
      reason,
    };
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    // Only judge the final attempt
    if (result.retry < test.retries && result.status !== 'passed' && result.status !== 'skipped')
      return;
    const project = test.parent.project()?.name ?? '';
    if (project === 'setup' && result.status === 'skipped') return;

    const outcome = test.outcome();
    // In the serial phase the setup projects run a second time; count them only if they fail.
    if (runPhase() === 'serial' && SETUP_PROJECTS.has(project) && outcome !== 'unexpected') return;

    const record = (): TestRecord => ({
      title: test.titlePath().slice(1).join(' › '),
      file: rel(test.location.file),
      line: test.location.line,
      project,
      tags: test.tags,
      testCaseIds: test.annotations.filter((a) => a.type === 'tc').map((a) => a.description ?? ''),
      status: result.status,
      retries: result.retry,
      flaky: outcome === 'flaky',
      error: stripAnsi(result.error?.message ?? '')
        .split('\n')
        .slice(0, 8)
        .join('\n'),
      attachments: result.attachments.map((a) => ({
        name: a.name,
        path: a.path ? rel(a.path) : undefined,
        contentType: a.contentType,
      })),
    });

    const tcStatus =
      outcome === 'expected'
        ? 'passed'
        : outcome === 'skipped'
          ? 'skipped'
          : outcome === 'flaky'
            ? 'flaky'
            : 'failed';
    for (const a of test.annotations) {
      if (a.type !== 'tc' || !a.description) continue;
      const prev = this.tcOutcomes.get(a.description);
      if (!prev || TC_RANK[tcStatus] > TC_RANK[prev]) this.tcOutcomes.set(a.description, tcStatus);
    }

    if (outcome === 'expected') this.counts.passed++;
    else if (outcome === 'skipped') {
      this.counts.skipped++;
      // `test.skip(title, details, body)` adds a `skip` annotation without a description, so fall
      // back to the `blocked` annotation that carries the open question ID.
      const reason =
        test.annotations.find((a) => ['skip', 'fixme', 'blocked'].includes(a.type) && a.description)
          ?.description ?? 'skipped';
      this.skippedTests.push(this.skipRecord(test, reason));
    } else if (outcome === 'flaky') {
      this.counts.flaky++;
      this.flaky.push(record());
    } else {
      if (result.status === 'timedOut') this.counts.timedOut++;
      this.counts.failed++;
      this.failures.push(record());
    }
  }

  /** Tests that never started (e.g. a dependency project failed or the run was interrupted). */
  private collectDidNotRun(): SkipRecord[] {
    if (!this.suite) return [];
    return this.suite
      .allTests()
      .filter((t) => t.results.length === 0)
      .filter((t) => !SETUP_PROJECTS.has(t.parent.project()?.name ?? ''))
      .map((t) => this.skipRecord(t, 'did not run (dependency failed or run interrupted)'));
  }

  onEnd(result: FullResult): void {
    if (this.listOnly) return;
    fs.mkdirSync(LOG_DIR, { recursive: true });
    const finishedAt = new Date();
    const durationSec = Number(
      ((finishedAt.getTime() - this.startedAt.getTime()) / 1000).toFixed(1),
    );
    const runId =
      process.env.QA_RUN_ID ??
      `RUN-${this.startedAt.toISOString().replace(/[-:]/g, '').slice(0, 15)}`;
    const didNotRun = this.collectDidNotRun();
    this.counts.didNotRun = didNotRun.length;

    const own: PhaseSummary = {
      runId,
      kind: isVerifyRun() ? 'verify' : 'run',
      phase: runPhase(),
      suite: this.grep || 'full suite',
      status: result.status,
      startedAt: this.startedAt.toISOString(),
      finishedAt: finishedAt.toISOString(),
      durationSec,
      counts: this.counts,
      failures: this.failures,
      flaky: this.flaky,
      skippedTests: this.skippedTests,
      didNotRun,
    };

    this.saveTcResults(runId, finishedAt);

    if (isVerifyRun()) {
      fs.mkdirSync(VERIFY_DIR, { recursive: true });
      fs.writeFileSync(LAST_VERIFY, JSON.stringify(own, null, 2));
      return;
    }

    if (runPhase() === 'parallel') {
      fs.mkdirSync(PHASE_DIR, { recursive: true });
      fs.writeFileSync(
        path.join(PHASE_DIR, `${runId}.parallel.json`),
        JSON.stringify(own, null, 2),
      );
      return; // the serial phase writes the consolidated record
    }

    const summary = runPhase() === 'serial' ? this.merge(own) : own;
    fs.writeFileSync(LAST_RUN, JSON.stringify(summary, null, 2));
    this.appendLog(summary);
  }

  /** Merge this run's per-test-case outcomes into qa/execution/tc-results.json. */
  private saveTcResults(runId: string, at: Date): void {
    if (!this.tcOutcomes.size) return;
    let all: Record<string, unknown> = {};
    try {
      all = JSON.parse(fs.readFileSync(TC_RESULTS, 'utf8'));
    } catch {
      /* first run */
    }
    for (const [tc, result] of this.tcOutcomes)
      all[tc] = { result, runId, kind: isVerifyRun() ? 'verify' : 'run', at: at.toISOString() };
    const sorted = Object.fromEntries(Object.entries(all).sort(([a], [b]) => a.localeCompare(b)));
    fs.writeFileSync(TC_RESULTS, JSON.stringify(sorted, null, 2));
  }

  /** Combine the stored parallel phase with this serial phase into one run record. */
  private merge(serial: PhaseSummary): PhaseSummary {
    const file = path.join(PHASE_DIR, `${serial.runId}.parallel.json`);
    const phaseOf = (p: PhaseSummary) => ({
      phase: p.phase ?? '',
      status: p.status,
      startedAt: p.startedAt,
      durationSec: p.durationSec,
      counts: p.counts,
    });
    if (!fs.existsSync(file)) {
      return {
        ...serial,
        phases: [phaseOf(serial)],
        notes: ['Parallel phase record not found — this entry covers the serial phase only.'],
      };
    }
    const parallel = JSON.parse(fs.readFileSync(file, 'utf8')) as PhaseSummary;
    const counts = emptyCounts();
    for (const key of Object.keys(counts) as (keyof Counts)[])
      counts[key] = parallel.counts[key] + serial.counts[key];
    return {
      runId: serial.runId,
      kind: 'run',
      suite: parallel.suite,
      status: worst(parallel.status, serial.status) as FullResult['status'],
      startedAt: parallel.startedAt,
      finishedAt: serial.finishedAt,
      durationSec: Number((parallel.durationSec + serial.durationSec).toFixed(1)),
      counts,
      failures: [...parallel.failures, ...serial.failures],
      flaky: [...parallel.flaky, ...serial.flaky],
      skippedTests: [...parallel.skippedTests, ...serial.skippedTests],
      didNotRun: [...parallel.didNotRun, ...serial.didNotRun],
      phases: [phaseOf(parallel), phaseOf(serial)],
    };
  }

  private appendLog(s: PhaseSummary): void {
    if (!fs.existsSync(LOG_FILE)) {
      fs.writeFileSync(
        LOG_FILE,
        '# Execution Log\n\nNewest runs at the bottom. Written by `src/reporters/execution-log.reporter.ts`; triage notes added by the `triage-failures` skill.\n',
      );
    }
    const c = s.counts;
    const lines = [
      '',
      `## ${s.runId} — ${s.status.toUpperCase()}`,
      '',
      `| Field | Value |`,
      `|---|---|`,
      `| Started | ${s.startedAt} |`,
      `| Duration | ${s.durationSec}s |`,
      `| Suite / grep | \`${s.suite}\` |`,
      `| Environment | ${process.env.ENV_NAME ?? 'local'} |`,
      `| Passed / Failed / Flaky / Skipped / Did not run | ${c.passed} / ${c.failed} / ${c.flaky} / ${c.skipped} / ${c.didNotRun} |`,
      '',
    ];
    if (s.phases?.length) {
      lines.push(
        '| Phase | Status | Passed / Failed / Flaky / Skipped / Did not run |',
        '|---|---|---|',
      );
      for (const p of s.phases) {
        const pc = p.counts;
        lines.push(
          `| ${p.phase} | ${p.status} | ${pc.passed} / ${pc.failed} / ${pc.flaky} / ${pc.skipped} / ${pc.didNotRun} |`,
        );
      }
      lines.push('');
    }
    for (const note of s.notes ?? []) lines.push(`> ${note}`, '');
    if (s.failures.length) {
      lines.push('**Failures** (pending triage):', '');
      for (const f of s.failures) {
        lines.push(
          `- [ ] \`${f.file}:${f.line}\` — ${f.title} (${f.project})${f.testCaseIds.length ? ` [${f.testCaseIds.join(', ')}]` : ''}`,
        );
      }
      lines.push('');
    }
    if (s.flaky.length) {
      lines.push('**Flaky** (passed on retry):', '');
      for (const f of s.flaky) lines.push(`- \`${f.file}:${f.line}\` — ${f.title}`);
      lines.push('');
    }
    if (s.skippedTests.length) {
      lines.push('**Skipped** (reason):', '');
      for (const t of s.skippedTests)
        lines.push(
          `- \`${t.file}:${t.line}\` — ${t.title}${t.testCaseIds.length ? ` [${t.testCaseIds.join(', ')}]` : ''}: ${t.reason}`,
        );
      lines.push('');
    }
    if (s.didNotRun.length) {
      lines.push('**Did not run** (blocked):', '');
      for (const t of s.didNotRun)
        lines.push(`- \`${t.file}:${t.line}\` — ${t.title} (${t.project})`);
      lines.push('');
    }
    fs.appendFileSync(LOG_FILE, lines.join('\n'));
  }

  printsToStdio(): boolean {
    return false;
  }
}
