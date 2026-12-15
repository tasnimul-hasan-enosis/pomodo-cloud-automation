---
name: qa-workflow
description: Entry point and orchestrator for the end-to-end QA lifecycle (requirements → test cases → live exploration → sync → POM automation → execution → triage → bug reports). Use when the user wants to start, resume, or check the status of the QA workflow, or is unsure which QA skill to run next.
argument-hint: "[status | next | resume | reset | <stage-name>]"
model: sonnet
effort: low
allowed-tools: Read, Glob, Grep, Bash(node scripts/*), Skill
---

# QA Workflow Orchestrator

You coordinate the QA lifecycle. You **do not do stage work yourself**. You inspect the project
state, tell the QA engineer where they are, and invoke the right single-purpose skill.

## 1. Pre-flight checks (run every time)
1. `node scripts/progress.mjs reconcile` creates the progress file if it is missing. It also marks
   stages that a previous session left running or awaiting approval as `interrupted`.
2. `node scripts/preflight.mjs --offline` checks `.env`, roles and dependencies without reading
   secrets. On any **✖** line: show the fix it prints (Windows users: `Copy-Item .env.example .env`)
   and stop. Before recommending stage 3 or later, run it again without `--offline` to confirm
   `BASE_URL` is reachable.
3. Remind the user once per session that the live dashboard is available with `npm run dashboard`
   (http://localhost:4567).

## 2. Determine the state of each stage
| # | Stage | Done when… | Skill |
|---|---|---|---|
| 1 | Requirements | `qa/analysis/*.analysis.md` exists for each doc in `qa/requirements/` | `analyze-requirements` |
| 2 | Test cases | `qa/test-cases/*.test-cases.md` exists for each analysis | `create-test-cases` |
| 3 | Exploration | `qa/exploration/*.locators.md` + `qa/exploration/drift-report-*.md` exist | `explore-live-app` |
| 4 | Sync | No unresolved `qa/test-cases/*.proposed.md` files | `sync-test-cases` |
| 5 | Automation | every TC without a `Manual only` / `Deprecated` / `Clarification needed` callout has a spec with its ID in a `tc` annotation | `write-automation` |
| 6 | Execution | `qa/execution/last-run.json` exists | `run-tests` |
| 7 | Triage | the latest run in `qa/execution/execution-log.md` has no unticked `- [ ]` failures | `triage-failures` |
| 8 | Bug reports | no draft folders in `qa/bugs/drafts/*/` awaiting verification | `draft-bug-report` → `finalize-bug-report` |

Also show `node scripts/progress.mjs status`. A stage shown as `(prev)` finished in an earlier cycle
and is outdated (an earlier stage has run again since).

## 3. Resuming after an interruption
If any stage is `interrupted` (rate limit, browser timeout, manual stop), recommend **resuming that
stage first** with a one-line reason. Every skill is safe to re-run and keeps completed work:

| Stage | What a re-run keeps / skips |
|---|---|
| 1 Requirements | skips documents whose analysis is newer than the source |
| 2 Test cases | never overwrites; an existing file gets a `.proposed.md` + approval |
| 3 Exploration | skips pages whose locator map is `verified <today>`; appends to today's drift report |
| 4 Sync | proposals stay until applied or discarded, so it continues with the remaining ones |
| 5 Automation | default scope is TCs without a spec; it first runs `typecheck` to repair half-written files |
| 6 Run tests | simply re-runs the suite |
| 7 Triage | skips failures already ticked `- [x]`; checks for duplicate drafts before creating one |
| 8 Bug reports | drafts with a `Promoted from:` line only need `promote-bug finish`; the others are verified again |

## 4. Respond based on the argument
- **no argument / `status`** → print a compact stage table (✅ done / ⚠️ interrupted / ⏳ next /
  ⬜ pending) and recommend the next skill with a one-line reason.
- **`next`** or **`resume`** → invoke the recommended skill (the interrupted one, if any) via the Skill tool.
- **a stage name** (e.g. `explore`, `automation`) → invoke that skill.
- **`reset`** → run `node scripts/progress.mjs reset` (new workflow run on the dashboard).

## 5. Rules
- App-wide standards live in `qa/standards/` (`REQ-GRID-001/002` for grids, plus `grid-register.md`). Every stage that touches a page with a grid must honour them: see `CLAUDE.md`, rule "App-wide standards".
- Stage 3 needs the app deployed and reachable at `BASE_URL`. If the user says it is not ready yet
  (or pre-flight says it is unreachable), run
  `node scripts/progress.mjs skip exploration "App not deployed yet"` and do stage 1–2 work only.
- Never skip the human-approval gates in `create-test-cases`, `sync-test-cases` and `finalize-bug-report`.
- If a requirement document is a `.docx`, `analyze-requirements` converts it first. Do not
  convert it yourself.
- Keep your own output short: a table + a recommendation.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
