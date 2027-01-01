# 🧪 Agentic QA Framework

A clone-and-go QA framework for **any web application**. **Claude Code skills** do the AI work,
the **Playwright MCP** server lets Claude explore the live app in a real browser, and
**Playwright + TypeScript** (Page Object Model) runs the automation.

```
requirements ─► test cases ─► live exploration (MCP) ─► sync ⏸ ─► POM automation ─► run ─► triage ─► bug reports ⏸
```

⏸ = human-in-the-loop approval gate.

> **Pomodo Cloud safety:** before running tests or touching live data, read the safe-tenant and `Distribu-Houston`
> approval rules in [CLAUDE.md](CLAUDE.md#non-negotiable-rules).

## Quick start

```bash
git clone <repo-url> my-app-qa && cd my-app-qa
npm ci
npx playwright install chromium
cp .env.example .env          # PowerShell: Copy-Item .env.example .env — then fill in BASE_URL + role credentials
npm run preflight             # checks .env, roles, dependencies and that BASE_URL is reachable
npm run auth                  # log every role in once (sessions reused by all tests)
npm run test:smoke            # sanity check
claude                        # start Claude Code → approve the "playwright" MCP server
```

In Claude Code:

```
/qa-workflow                  # where am I, what's next?
```

Drop client requirement documents (`.md`, `.txt`, `.docx`) into `qa/requirements/` and follow the
recommendations. **New to the framework? Read [docs/WORKFLOW_GUIDE.md](docs/WORKFLOW_GUIDE.md).**

## Live Progress Dashboard (`localhost:4567`)

Watch the workflow live in your browser while Claude works. The dashboard is a small local server
that keeps running, so give it **its own terminal**:

| Terminal 1 — the dashboard | Terminal 2 — Claude Code |
|---|---|
| `npm run dashboard` | `claude`, then `/qa-workflow` |

1. Open a second terminal tab or window in the project folder (VS Code: **Terminal → Split Terminal**).
2. Run `npm run dashboard` and open **http://localhost:4567** in your browser.
   - It listens on `127.0.0.1:4567` only, so nobody else on the network can see it.
   - Updates stream in automatically, so you never need to refresh. It also works if you start it
     after Claude is already running.
   - Port taken? Use another one: `PORT=4568 npm run dashboard` (PowerShell: `$env:PORT=4568; npm run dashboard`).
3. In the main terminal, run `claude` and then `/qa-workflow` as usual.

What you get:

- **8-stage pipeline:** each stage shows pending / running (blue) / needs approval (amber ⏸) /
  done (green) / failed (red), with a one-line status bar showing what is happening right now.
- **Stage Inspector:** click any stage to see its inputs and outputs, which model and run mode
  power it (e.g. `Opus · Forked → qa-explorer`), and its generated files as `vscode://` links
  with copy-path buttons.
- **Live QA metrics:** requirements, test cases, automation coverage, pass rate and bugs, read
  straight from `qa/` and `tests/`.
- **Activity feed:** every progress event, filterable by approvals, errors or stage.
- **Self-cleaning stages:** a stage left `RUNNING` by a subagent that hit its turn limit is shown as done once `qa/execution/`
  proves the work finished. A genuinely stalled stage (no update for 15 min) gets a **Clear Stale** button that closes it.

Stop it with **`Ctrl+C`** in its terminal. More detail: [Workflow guide §4](docs/WORKFLOW_GUIDE.md#4-watching-progress).

## Repository structure & QA outputs

```
.claude/            skills · agents · settings        templates/   editable team formats (test case, bug report …)
src/ tests/         POM pages/components · specs      scripts/     progress · qa-files · tc:export · tc:todo · triage-prep · run-suite …
                                                        scripts/lib/ shared helpers (tc-parser.mjs)
tools/dashboard/    live QA Control Center (server.mjs · index.html · statusline.mjs)
qa/requirements → analysis → test-cases → exploration → observations
qa/standards/       app-wide UI standards + grid-register.md
qa/execution/       execution-log.md · last-run.json · tc-results.json · traceability-matrix.md (generated)
qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md
qa/bugs/verified/<PRIMARY-TC-ID>__BUG-NNN-<module>-<slug>/BUG-NNN.md
```

- **Bugs are self-contained folders:** the report plus all evidence (`BUG-NNN-1.png`, `BUG-NNN.mp4`, optional redacted
  `BUG-NNN-request-response.txt`) side by side, linked with relative paths (`./BUG-NNN-1.png`). `NO-TC` replaces the
  TC ID when no test case is linked. Promotion is blocked while a `*trace*.zip` or a `.env` secret value is in the folder.
- **Early drafts and TC linking:** Stage 3 drafts clear defects, and each later stage keeps the primary TC ID first on
  the report's `Linked test case / run:` line — see [Early drafting](docs/WORKFLOW_GUIDE.md#early-drafting-and-confidence-upgrade-stage-3--5--7).
- **Sync approval:** an instruction given in advance covers only additive corner-case test cases; destructive edits,
  open questions and scope changes always pause for approval.
- **Subagent turn limits:** the main session resumes the same subagent type instead of finishing the stage itself, and
  marks the stage failed if that does not work.
- **Confidence Score** (4 bands: 95–100 / 80–94 / 60–79 / <60) — rubric in the [Workflow guide](docs/WORKFLOW_GUIDE.md#bug-confidence-scale).
- **`qa/execution/traceability-matrix.md`:** auto-generated KPIs, per-area summary and a TC → requirement → spec → last result →
  linked bug table. Refreshed by `npm run tc:export`, every test run and every bug promotion — never edit it by hand.

## Skills

| Command | Stage | What it does |
|---|---|---|
| `/qa-workflow` | — | Shows status, resumes an interrupted stage, and runs the right next skill |
| `/analyze-requirements` | 1 | Extracts REQ-IDs and functional/negative/edge scenarios, applies the coverage checklist, flags ambiguities |
| `/create-test-cases` | 2 | Writes traceable test cases from the template, plus a CSV export |
| `/explore-live-app` | 3 | Uses Playwright MCP to record real locators, a drift report, proposed TC updates, and an observations log |
| `/sync-test-cases` | 4 ⏸ | Applies approved drift to the test cases |
| `/write-automation` | 5 | Writes POM pages, components, and specs from verified locators, one batch (8 TCs from `npm run tc:todo`) per run |
| `/run-tests` | 6 | Runs the full suite or a smoke/regression/@tag group; writes the execution log and MP4 videos |
| `/triage-failures` | 7 | Starts from `triage-prep`, then separates flaky tests and broken selectors (self-healed) from defects (draft bugs) |
| `/draft-bug-report` | 8a | Writes a JIRA-formatted draft with screenshot and MP4 |
| `/finalize-bug-report` | 8b ⏸ | Re-verifies, gets approval, and promotes the bug folder to `qa/bugs/verified/` |
| `/export-test-cases` | util | CSV for Xray / Zephyr / TestRail / Excel, plus a traceability matrix |

## npm scripts

| Script | Purpose |
|---|---|
| `npm test` · `test:smoke` · `test:regression` · `test:feature -- @tag` | Run suites in two phases: parallel, then `serial-state` (`scripts/run-suite.mjs`) |
| `test:headed` · `test:ui` · `test:debug` · `report` | Debugging & reports |
| `auth` · `auth:force` | Refresh expired role sessions · log every role in again (any shell) |
| `preflight` | Check `.env`, roles, dependencies and `BASE_URL` reachability |
| `test:verify -- <spec:line>` | Re-run specific tests 3× without overwriting the run record (used by triage). Quiet `dot` reporter, then a failure digest (file:line, TC ID, attempts, error) |
| `tc:todo` | Automation to-do list: ready TCs without a spec (next module, first 8). `-- --module BMP` · `--limit N` · `--all` · `<TC IDs>` · `--json` |
| `node scripts/triage-prep.mjs` | Compact triage digest of the last run: failures grouped by error signature, ticked failures, TCs that already have a `BUG-*` (`--all` · `--json`) |
| `videos:convert` | `.webm` → JIRA-friendly `.mp4` (bundled ffmpeg) |
| `docs:convert` | `.docx` requirements → Markdown |
| `tc:export` | Test cases → CSV + REQ→TC matrix, and `qa/execution/traceability-matrix.md` (also runs after every test run) |
| `dashboard` | Live QA Control Center at http://localhost:4567 |
| `verify` | typecheck + lint + format check |

## Documentation
- [Workflow Guide](docs/WORKFLOW_GUIDE.md): start here
- [Architecture](docs/ARCHITECTURE.md): layers, POM rules, auth, HITL, CI
- [Locator Guidelines](docs/LOCATOR_GUIDELINES.md)
- [Model Routing](docs/MODEL_ROUTING.md)
- [MCP Resilience](docs/MCP_RESILIENCE.md): expired sessions, slow pages, modals
- [Customizing Templates](docs/CUSTOMIZING_TEMPLATES.md)

## Security
`.env`, `.auth/` (saved sessions) and `.playwright-mcp/` (browser profile) are gitignored. Claude Code
is denied read access to `.env` and `.auth/` (`.claude/settings.json`), and credentials typed in the MCP browser are
redacted from the AI's context through Playwright MCP's `--secrets`.

`.claude/settings.json` also denies reads of bulky or binary outputs that waste tokens: `qa/test-cases/_export/`,
`qa/execution/traceability-matrix.md` (generated), `qa/execution/phases/`, `*.mp4`, `qa/**/*.png` and `*trace*.zip`. Use `tc:todo`,
`triage-prep` and `last-run.json` instead.
