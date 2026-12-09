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
 *   2. Writes machine-readable failures to qa/execution/last-run.json
 *      (consumed by the triage-failures skill and the dashboard)
 *
 * Verification runs (QA_RUN_KIND=verify, set by scripts/verify-run.mjs and scripts/auth.mjs)
 * only write qa/execution/verify/last-verify.json, so re-running a single failure during triage
 * never overwrites the real run's failure list or adds a bogus "pending triage" entry.
 */
interface FailureRecord {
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

const LOG_DIR = path.resolve(process.cwd(), 'qa', 'execution');
const LOG_FILE = path.join(LOG_DIR, 'execution-log.md');
const LAST_RUN = path.join(LOG_DIR, 'last-run.json');
const VERIFY_DIR = path.join(LOG_DIR, 'verify');
const LAST_VERIFY = path.join(VERIFY_DIR, 'last-verify.json');
const isVerifyRun = () => process.env.QA_RUN_KIND === 'verify';

const ANSI_ESCAPE = new RegExp(String.fromCharCode(27) + '\\[[0-9;]*m', 'g');
const stripAnsi = (s: string) => s.replace(ANSI_ESCAPE, '');

export default class ExecutionLogReporter implements Reporter {
  private startedAt = new Date();
  private grep = '';
  private counts = { passed: 0, failed: 0, flaky: 0, skipped: 0, timedOut: 0 };
  private failures: FailureRecord[] = [];
  private flaky: FailureRecord[] = [];

  onBegin(config: FullConfig, _suite: Suite): void {
    this.startedAt = new Date();
    const grepArgIndex = process.argv.findIndex((a) => a === '--grep' || a === '-g');
    this.grep = grepArgIndex >= 0 ? (process.argv[grepArgIndex + 1] ?? '') : '';
    if (!this.grep && config.grep) this.grep = String(config.grep);
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    // Only judge the final attempt
    if (result.retry < test.retries && result.status !== 'passed' && result.status !== 'skipped')
      return;
    if (test.parent.project()?.name === 'setup' && result.status === 'skipped') return;

    const outcome = test.outcome();
    const record = (): FailureRecord => ({
      title: test.titlePath().slice(1).join(' › '),
      file: path.relative(process.cwd(), test.location.file).replace(/\\/g, '/'),
      line: test.location.line,
      project: test.parent.project()?.name ?? '',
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
        path: a.path ? path.relative(process.cwd(), a.path).replace(/\\/g, '/') : undefined,
        contentType: a.contentType,
      })),
    });

    if (outcome === 'expected') this.counts.passed++;
    else if (outcome === 'skipped') this.counts.skipped++;
    else if (outcome === 'flaky') {
      this.counts.flaky++;
      this.flaky.push(record());
    } else {
      if (result.status === 'timedOut') this.counts.timedOut++;
      this.counts.failed++;
      this.failures.push(record());
    }
  }

  onEnd(result: FullResult): void {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    const finishedAt = new Date();
    const durationSec = ((finishedAt.getTime() - this.startedAt.getTime()) / 1000).toFixed(1);
    const suite = this.grep || 'full suite';
    const runId = `RUN-${this.startedAt.toISOString().replace(/[-:]/g, '').slice(0, 15)}`;

    const summary = JSON.stringify(
      {
        runId,
        kind: isVerifyRun() ? 'verify' : 'run',
        suite,
        status: result.status,
        startedAt: this.startedAt.toISOString(),
        durationSec: Number(durationSec),
        counts: this.counts,
        failures: this.failures,
        flaky: this.flaky,
      },
      null,
      2,
    );

    if (isVerifyRun()) {
      fs.mkdirSync(VERIFY_DIR, { recursive: true });
      fs.writeFileSync(LAST_VERIFY, summary);
      return;
    }
    fs.writeFileSync(LAST_RUN, summary);

    if (!fs.existsSync(LOG_FILE)) {
      fs.writeFileSync(
        LOG_FILE,
        '# Execution Log\n\nNewest runs at the bottom. Written by `src/reporters/execution-log.reporter.ts`; triage notes added by the `triage-failures` skill.\n',
      );
    }

    const lines = [
      '',
      `## ${runId} — ${result.status.toUpperCase()}`,
      '',
      `| Field | Value |`,
      `|---|---|`,
      `| Started | ${this.startedAt.toISOString()} |`,
      `| Duration | ${durationSec}s |`,
      `| Suite / grep | \`${suite}\` |`,
      `| Environment | ${process.env.ENV_NAME ?? 'local'} |`,
      `| Passed / Failed / Flaky / Skipped | ${this.counts.passed} / ${this.counts.failed} / ${this.counts.flaky} / ${this.counts.skipped} |`,
      '',
    ];
    if (this.failures.length) {
      lines.push('**Failures** (pending triage):', '');
      for (const f of this.failures) {
        lines.push(
          `- [ ] \`${f.file}:${f.line}\` — ${f.title} (${f.project})${f.testCaseIds.length ? ` [${f.testCaseIds.join(', ')}]` : ''}`,
        );
      }
      lines.push('');
    }
    if (this.flaky.length) {
      lines.push('**Flaky** (passed on retry):', '');
      for (const f of this.flaky) lines.push(`- \`${f.file}:${f.line}\` — ${f.title}`);
      lines.push('');
    }
    fs.appendFileSync(LOG_FILE, lines.join('\n'));
  }

  printsToStdio(): boolean {
    return false;
  }
}
