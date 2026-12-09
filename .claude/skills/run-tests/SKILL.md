---
name: run-tests
description: Stage 6 — runs the Playwright suite (full, smoke, regression, a feature tag, a single spec, or a role-specific group), converts failure videos to MP4, and summarises results from the execution log. Use when the user wants to execute tests.
argument-hint: "[full | smoke | regression | @<tag> | <spec path>] [--headed] [--project=mobile]"
context: fork
model: haiku
background: false
allowed-tools: Read, Bash(node scripts/*), Bash(npm run *), Bash(npx playwright test*)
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
   | `@<tag>` (e.g. `@cart`) | `npx playwright test --grep @cart` |
   | spec path | `npx playwright test <path>` |
   Append any extra flags given (`--headed`, `--project=mobile`, `--workers=1`).
3. Run it (timeout up to 10 minutes; for long suites run in the background and wait for completion).
   The `setup` project logs each role in once and reuses `.auth/<role>.json` while that session still
   works. Do not add login steps. If the `setup` project itself fails, or every test lands on the login
   page, run `npm run auth:force` once and repeat the run.
4. If there were failures: `npm run videos:convert` (turns `.webm` into JIRA-friendly `.mp4`).
5. Read `qa/execution/last-run.json` (written by the execution-log reporter).
6. `node scripts/progress.mjs done execution "<passed> passed, <failed> failed, <flaky> flaky"`
   (use `fail` instead of `done` only if the run could not execute at all, e.g. config error).
   If nothing failed or was flaky, also run `node scripts/progress.mjs skip triage "No failures in <RUN-ID>"`.

## Return
A compact table (suite, passed/failed/flaky/skipped, duration), the failing tests with TC-IDs and
first error line, and the next step: `/triage-failures` if anything failed or was flaky,
otherwise "All green ✅ — HTML report: `npm run report`".

Do not analyse failures in depth or edit code — that is the triage skill's job.
