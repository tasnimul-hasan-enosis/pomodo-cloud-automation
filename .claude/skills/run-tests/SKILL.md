---
name: run-tests
description: Stage 6 — runs the Playwright suite (full, smoke, regression, a feature tag, a single spec, or a role-specific group), converts failure videos to MP4, and summarises results from the execution log. Use when the user wants to execute tests.
argument-hint: "[full | smoke | regression | @<tag> | <spec path>] [--headed] [--project=mobile]"
context: fork
model: haiku
background: false
allowed-tools: Read, Bash(node scripts/*), Bash(npm run *), Bash(npm test*), Bash(npx playwright test*)
---

# Run Tests

You run as an isolated task (forked context): the raw Playwright console output stays here and only
your **Return** summary goes back to the QA engineer's conversation, so keep that summary compact.

Argument: `$ARGUMENTS` (default: `smoke`).

## Steps
1. `node scripts/progress.mjs start execution "Running <suite>"`, then `node scripts/preflight.mjs`.
   On any **✖** → `node scripts/progress.mjs fail execution "Pre-flight: <first ✖ line>"` and stop.
2. Pick the command:
   | Argument | Command |
   |---|---|
   | `full` | `npm test` |
   | `smoke` | `npm run test:smoke` |
   | `regression` | `npm run test:regression` |
   | `@<tag>` (e.g. `@cart`) | `node scripts/run-suite.mjs --grep @cart` |
   | spec path | `node scripts/run-suite.mjs <path>` |
   Append any extra flags given (`--headed`, `--workers=1`). All of these go through
   `scripts/run-suite.mjs`: phase 1 runs the parallel projects, phase 2 runs the state-changing
   `serial-state` project (tests tagged for serial execution) even if phase 1 failed, and the reporter
   writes one consolidated `last-run.json`. Passing `--project=…` makes a single, unphased run.
   Default Playwright CLI runs to the compact console reporter: add `--reporter=line,./src/reporters/execution-log.reporter.ts`
   (the `--reporter` flag replaces the config's reporters, so keep the execution-log reporter in the list).
   **`@cascade` is opt-in.** These tests change shared state (including deactivating `Distribu-Houston`) and are
   excluded unless `ALLOW_HOUSTON_MUTATION=1`. Set it only when `$ARGUMENTS` or the user's request explicitly approves
   it **for this run**, as a prefix on the one command (`ALLOW_HOUSTON_MUTATION=1 npm test`). Never set it on your own,
   to make "No tests found" go away, or from an earlier approval. State in your summary whether `@cascade` ran.
3. Run it (timeout up to 10 minutes; for long suites run in the background and wait for completion).
   The `setup` project logs each role in once and reuses `.auth/<role>.json` while that session still
   works. Do not add login steps. If the `setup` project itself fails, or every test lands on the login
   page, run `npm run auth:force` once and repeat the run.
4. If there were failures: `npm run videos:convert` (turns `.webm` into JIRA-friendly `.mp4`).
5. Read `qa/execution/last-run.json` (written by the execution-log reporter).
6. `node scripts/progress.mjs done execution "<passed> passed, <failed> failed, <flaky> flaky"`
   (use `fail` instead of `done` only if the run could not execute at all, e.g. config error).
   If nothing failed or was flaky, also run `node scripts/progress.mjs skip triage "No failures in <RUN-ID>"`.

> **Turn-limit fallback:** if this forked subagent hits its turn limit or exits before closing `progress.mjs`,
> the parent session does **not** finish the stage work itself (`qa-workflow`). It **resumes the same subagent**, or, if
> that is not possible, invokes `/run-tests` again (same forked subagent type). If that also fails, it runs
> `node scripts/progress.mjs fail execution "<reason>"` and reports what is done and what is not. Never leave `execution`
> `running`.

## Return
A compact table (suite, passed/failed/flaky/skipped/did not run, per phase and total, duration),
the skipped tests grouped by reason (`skippedTests[].reason` in `last-run.json`), the failing tests with TC-IDs and
first error line, and the next step: `/triage-failures` if anything failed or was flaky,
otherwise "All green ✅ — HTML report: `npm run report`".

Do not analyse failures in depth or edit code — that is the triage skill's job.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
