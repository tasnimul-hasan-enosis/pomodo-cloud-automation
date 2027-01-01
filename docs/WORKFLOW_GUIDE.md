# QA Workflow Guide — from zero to your first bug report

> **Who is this for?** A QA engineer using this framework for the first time. No prior
> experience with Claude Code, MCP, or Playwright is assumed. Read it top to bottom once (~15 min).

---

## 1. The big picture

You work with **Claude Code** (an AI assistant in your terminal/IDE). The framework gives it
**skills**: small, single-purpose instruction sets, one per QA task. You run a skill by typing a
slash command such as `/analyze-requirements`. Each skill reads inputs from the `qa/` folder,
does one job, writes its output back into `qa/` (or `src/`/`tests/` for code), and tells you the next step.

```
 client docs            ┌────────────────────── HUMAN-IN-THE-LOOP gates ⏸ ──────────────────────┐
     │                  │                                                                         │
     ▼                  ▼                                                                         ▼
① analyze ──► ② create ──► ③ explore live app ──► ④ sync test ──► ⑤ write ──► ⑥ run ──► ⑦ triage ──► ⑧ bug
  requirements   test cases   (Playwright MCP)       cases ⏸        automation   tests    failures      reports ⏸
     │              │            │      │               │              │           │        │    │         │
     ▼              ▼            ▼      ▼               ▼              ▼           ▼        ▼    ▼         ▼
 qa/analysis   qa/test-cases  locator  observations  test cases    src/pages   execution  self-  drafts → verified
                + CSV export   maps    log           updated       src/components  log    heal   (JIRA-ready .md
                               drift report                        tests/features         code   + screenshot + mp4)
```

You can always ask Claude: **`/qa-workflow`** — it checks what has been done and recommends the next step.

---

## 2. One-time setup (≈10 minutes)

**Prerequisites:** Node.js 20+, Git, Google Chrome (used by the live-exploration browser),
and [Claude Code](https://code.claude.com) installed and logged in.

```bash
git clone <this-repo-url> my-app-qa
cd my-app-qa
npm ci                                # install dependencies (incl. bundled ffmpeg)
npx playwright install chromium       # browser for automated tests
cp .env.example .env                  # Windows PowerShell: Copy-Item .env.example .env
```

Open `.env` and fill in:

| Variable | Example | Meaning |
|---|---|---|
| `BASE_URL` | `https://staging.myapp.com` | Where the app is deployed |
| `LOGIN_PATH` | `/login` | Login page path |
| `POST_LOGIN_PATH` | `/dashboard` | A page only logged-in users can see |
| `TEST_ROLES` | `super_user,tech_user,non_tech_user,master_retailer,sub_retailer_1,sub_retailer_2` | Roles to test with |
| `<ROLE>_USERNAME` / `PASSWORD` | | One username per role (e.g. `TECH_USER_USERNAME`); shared `PASSWORD`, or `<ROLE>_PASSWORD` to override |

Then confirm the basics work:

```bash
npm run preflight     # ✔/✖ checklist: .env values, roles, dependencies, BASE_URL reachable
npm run auth          # logs every role in once and saves the sessions in .auth/
npm run test:smoke    # 3 generic health checks — should pass
```

> Every `npm run …` command in this guide works the same in PowerShell, cmd and bash.
> `npm run lint` should report **0 problems**. If you see warnings after your own changes, run `npm run lint:fix`.

> If `npm run auth` fails, the starter `LoginPage` may not match your login form. That is
> normal — run `/explore-live-app login` (step ③) and then `/write-automation` to adapt it,
> or adjust `src/pages/login.page.ts` by hand.

Optional but recommended: open a **second terminal** and run `npm run dashboard`, then open
http://localhost:4567 to watch progress live. See
[Live Progress Dashboard](#live-progress-dashboard-localhost4567) in §4.

Start Claude Code in the project folder (in your main terminal):

```bash
claude
```

On first start, Claude Code asks you to **trust the folder** and **approve the `playwright` MCP
server** — accept both. Type `/mcp` to confirm `playwright` shows as connected.

---

## 3. The workflow step by step

### ① Analyze requirements — `/analyze-requirements`
1. Drop the client documents (`.md`, `.txt`, `.docx`) into `qa/requirements/`.
2. Run `/analyze-requirements`.
3. Open `qa/analysis/<doc>.analysis.md`. You get:
   - a **requirements inventory** with IDs like `REQ-AUTH-001`
   - **functional / negative / edge** scenarios
   - a **coverage-checklist cross-check** (empty states, validation, roles, responsive, a11y …)
   - **⚠️ Ambiguities & missing details** — send these questions to the Product Owner.

### ② Create test cases — `/create-test-cases`
- Produces one `qa/test-cases/<doc>.test-cases.md` per requirement document using
  `templates/test-case.template.md` — test cases grouped as `## Group 01 - …`, each with an ID like
  `01-ADM-MOD-01`, a short `Role / Environment / Precondition / Requirements / Tags` table and a
  `# | Steps | Expected result` table (test data is written inline in the steps),
  plus `qa/test-cases/_export/test-cases.csv` and a REQ→TC traceability matrix.
- Every test case links back to its REQ-IDs (the `Requirements` row). Notes for reviewers go in
  callouts under the heading: `> Clarification needed: …`, `> Revised YYYY-MM-DD per review: …`,
  `> Manual only: …` (never automated) or `> Deprecated YYYY-MM-DD: …` (retired; the ID is never reused). During the initial framework setup phase an
  obsolete test case is deleted instead of deprecated, leaving its ID as a gap (CLAUDE.md "Retiring test cases"). If a file already exists, Claude writes a
  `.proposed.md` instead and **asks you before overwriting** ⏸.

### ③ Explore the live app — `/explore-live-app [module]`
*Needs the app deployed at `BASE_URL`.* Claude opens a real Chrome window through the **Playwright
MCP server**, logs in, and walks through the flows in your test cases. It records:
- `qa/exploration/<page>.locators.md` — **real** locators taken from the page's accessibility tree
  (nothing is guessed)
- `qa/exploration/drift-report-<date>.md` — where the built app differs from the requirements
- `qa/test-cases/*.proposed.md` — suggested test-case updates (originals untouched)
- `qa/observations/observations-log.md` — UX/improvement ideas that are **not bugs**
- `qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md` — **early bug drafts** for clear
  functional, validation or security defects found live (not selector/label drift). `NO-TC` is used when no test case ID
  exists yet; the draft ID is logged in `observations-log.md`. Confidence: `60–79%` for a single live reproduction with
  attachments, `80–94%` if reproduced repeatedly during exploration with attachments. See "Early drafting and confidence upgrade" below.

### ④ Sync test cases — `/sync-test-cases` ⏸
Claude summarises every proposed change (changed/added/deprecated test cases) and **asks you** to
*Apply all / Apply some / Reject / Raise with PO*. Claude Code also shows a permission prompt
before any file in `qa/test-cases/` changes. Nothing changes without your approval.

If your request already says to sync the new test cases, that counts as approval **only for additive corner-case TCs**.
Changed or removed test cases, anything destructive, anything depending on an open question and scope changes always
pause for your answer. After applying, it writes each TC ID first on the matching bug draft's `Linked test case / run:` line.

### ⑤ Write automation — `/write-automation [module code, test-case file or TC IDs]`
Claude finds the work with `npm run tc:todo` (TCs that are ready but have no spec) and automates **one batch per run**: the next module
with gaps, first **8** TCs, then reports how many remain so you can run it again. Narrow or widen it:
`npm run tc:todo -- --module BMP` · `-- --limit 20` · `-- --all` · `-- 01-BMP-CFG-01 …`. Claude writes Playwright + TypeScript code using the **Page Object Model**:
- `src/components/` — reusable widgets (navbar, modal, table, form, toast…)
- `src/pages/` — one class per page, built from components
- `tests/features/<feature>/*.spec.ts` — one test per test case, tagged (`@smoke`, `@cart`) and
  annotated with its test case ID (e.g. `01-ADM-MOD-01`); `Manual only`, `Deprecated` and
  `Clarification needed` test cases are skipped
It only uses locators from step ③ and runs `typecheck` + `lint` + the new tests before finishing.

### ⑥ Run tests — `/run-tests [smoke | regression | full | @tag]`
Or run them yourself:
```bash
npm run test:smoke               # critical paths only
npm run test:regression          # everything tagged @regression
npm test                         # full suite
npx playwright test --grep @cart # one feature group
npm run test:headed              # watch the browser
npm run report                   # open the HTML report
```
Each run is appended to `qa/execution/execution-log.md`; failure details go to
`qa/execution/last-run.json`. Failure videos are converted to `.mp4` (`npm run videos:convert`).
Re-runs with `npm run test:verify -- <spec:line>` print dots, then a **failure digest** (file:line, TC ID, failed/total attempts, error).

### ⑦ Triage failures — `/triage-failures`
Claude starts with `node scripts/triage-prep.mjs`: failures grouped by error signature, which are already ticked, and which TCs already
have a `BUG-*`. It investigates one test per group, re-runs it, inspects the live page via MCP (a targeted `browser_find`/`browser_evaluate`
probe first; a full `browser_snapshot` whenever the probe is empty, ambiguous or suspicious), and classifies it:

| Class | What happens |
|---|---|
| `SELECTOR_BROKEN` / `FLAKY_TIMING` / `TEST_DATA` | Test code is **self-healed** (locators/waits only, never assertions) and re-run 3× |
| `ENVIRONMENT` | No change — re-run later |
| `REQUIREMENT_DRIFT` | Goes to `/sync-test-cases` |
| `PRODUCT_DEFECT` | `qa/bugs/drafts/*/` and `qa/bugs/verified/*/` are scanned first for a matching TC ID or root cause. A match is **upgraded** (no duplicate; see below); otherwise a **draft** bug folder is created in `qa/bugs/drafts/<TC>__BUG-DRAFT-NNN-<module>-<slug>/` |

### ⑧ Bug reports — `/draft-bug-report` → `/finalize-bug-report` ⏸
- **Draft** (`qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-007-<module>-<slug>/BUG-DRAFT-007.md`, e.g.
  `04-SU-MOD-05__BUG-DRAFT-007-su-double-save/`): follows `templates/bug-report.template.md`. `BUG-DRAFT-NNN` is auto-selected
  (next free number); `<PRIMARY-TC-ID>` is the main linked test case or `NO-TC`, and every other affected TC ID is listed in
  Tracking → `Linked test case / run:`.
  - A **reporter-facing** part: Test Environment, Bug Title, **Severity**, Steps To Reproduce,
    Observed/Expected Behavior, Attachment(s).
  - An **internal Tracking** part: requirement source, linked test case/run, severity rationale
    (why, not the level — that's set once in Severity above), confidence, walk-through and
    verification status.
  - Evidence goes **in the same folder** as `BUG-DRAFT-007-1.png`, `BUG-DRAFT-007.mp4` and, optionally, a
    **redacted** `BUG-DRAFT-007-request-response.txt` (no cookies, tokens, passwords or personal data), and is linked with
    relative paths (`./BUG-DRAFT-007-1.png`). Do not keep Playwright traces there: they hold cookies and logins.
  - Drafts are *unverified* — they never go to JIRA.
- **Finalize**: Claude re-runs the test 3× and **walks the steps verbatim in the live app** (Playwright
  MCP) as the stated role. It then sets the confidence score, checks the evidence, and **asks you to
  approve**. Only then does it promote the folder to `qa/bugs/verified/<PRIMARY-TC-ID>__BUG-007-<module>-<slug>/BUG-007.md`
  (e.g. `05-ORD-TOT-02__BUG-007-ord-total-rounding/`), renaming the evidence to `BUG-007-1.png`, `BUG-007.mp4` and so on.
  Promotion steps: (1) `promote-bug prepare` — **blocked** while the draft folder contains a `*trace*.zip` or any `.md`/`.txt` file
  holding a `.env` secret value (it names the file and variable, never the value); otherwise it allocates `BUG-007` and copies the
  evidence; (2) the report is written to the verified folder (second approval prompt); (3) `promote-bug finish` deletes the draft
  folder and regenerates the traceability matrix.
- Filing: create a Bug in JIRA, paste everything **above** the `Internal tracking` marker, and attach the
  files listed under Attachment(s). The Tracking section stays in the repo.

You can also report a bug you found manually: `/draft-bug-report Checkout button does nothing on Safari`.

#### Bug confidence scale
Every bug report carries a **Confidence Score** in its Tracking section: how sure we are that it is a
real, correctly described product defect. Pick the highest band whose conditions are all met.

| Score | Band | Conditions |
|---|---|---|
| 95–100% | Confirmed | Reproduced across **2+ independent sources or roles** (e.g. automated re-run **and** manual UI walk, or two different roles) **with attachments** (screenshot + MP4) |
| 80–94% | Strong | Reproduced **repeatedly by one role** (e.g. 3/3 re-runs or repeated manual tries) **with attachments** |
| 60–79% | Probable | **Single reproduction**, or partial evidence (e.g. missing video/screenshot, steps not UI-walked, intermittent) |
| < 60% | Unconfirmed | Not reproduced, or evidence too thin. **State what is missing**; keep as draft, don't verify |

Write it as `NN%. <one-line justification>`, e.g. `88%. Re-run 3/3 and UI-walked by master_retailer; screenshots + MP4 attached`.
For `<60%` the line must say what is missing, e.g. `40%. Not reproduced on re-verification; need a second reproduction and a video`.

#### Early drafting and confidence upgrade (Stage 3 → 5 → 7)
1. **Stage 3 (explore):** `qa-explorer` drafts a clear defect immediately as `qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md`
   (`NO-TC` only when no existing or proposed TC ID exists yet) with `60–79%` (single live reproduction with attachments) or `80–94%` (reproduced repeatedly with attachments), and logs the draft ID in `observations-log.md`. It writes `Linked test case / run: <primary TC ID or proposed ID> · Found during exploration`, and does not report the `bug-report` stage.

   **TC-ID linking contract (the primary TC ID stays first on that line):** Stage 4 adds the IDs of applied test cases to matching drafts; Stage 7 prepends the failing TC ID if the line has none; Stage 8 stops and asks before promotion if the ID is missing, unsynced or not primary, or if a covered bug would be promoted as `NO-TC`. Promotion then replaces a `NO-TC` folder prefix with the first TC ID on the line.
2. **Stage 5 (automate):** a known defect never changes the spec. It still asserts the true expected requirement: no weakened or inverted assertion, no `test.skip`.
3. **Stage 7 (triage):** when that spec fails, `qa-triager` finds the existing draft/verified bug (same TC ID or root cause) instead of creating a duplicate. It appends the spec and run ID to `Linked test case / run:`, adds new evidence if helpful, upgrades `Confidence Score` to `95–100%` (two independent sources: live exploration + automated spec run), leaves any `Verification status: Verified by …` line untouched and ticks the failure in `execution-log.md`.
4. **Dashboard:** every draft/verified bug shows a confidence badge (`>=95%` highlighted as multi-source confirmed; lower bands muted). `/finalize-bug-report` remains the only way into `qa/bugs/verified/`.

#### Bug severity scale
Every bug report carries a **Severity** in its reporter-facing section (set once; the Tracking
"Severity rationale" line explains *why*, never repeats the level). Pick the highest level whose
condition is met.

| Level | Meaning | Condition |
|---|---|---|
| S1 - Critical | Crash / data loss / security | Crash, data loss, a security exposure, or a core flow blocked with **no workaround** |
| S2 - High | Major function broken | A major function is broken and there is **no reasonable workaround** |
| S3 - Medium | Impaired, workaround exists | The function is impaired but the user can still complete the task another way |
| S4 - Low | Cosmetic | Cosmetic or copy issue with no functional impact |

Write it as `S{n} - <Level>`, e.g. `S2 - High`.

#### Traceability matrix
`qa/execution/traceability-matrix.md` is **generated, never hand-edited**. It has (a) KPI counts, (b) a per-area summary and
(c) one row per test case: `TC ID | Title | Req ID | Area | Spec Link | Last Result | Last Run | Linked Bug`. Spec links are relative
(`../../tests/…#L<line>`); *Linked Bug* links to `../bugs/verified/<folder>/BUG-NNN.md` (or `../bugs/drafts/…` marked *(draft)*) for
every TC ID found in the folder name or in the report's `Linked test case / run:` line. Last results come from
`qa/execution/tc-results.json`, which the execution-log reporter updates after every run and verify-run; a TC shows *Not run* until it has
run once. Regenerate it any time with `npm run tc:export` (it also runs at the end of every test run and after each bug promotion).

---

## 4. Watching progress

### Live Progress Dashboard (`localhost:4567`)

The **QA Control Center** shows the whole workflow live in your browser. It is a small local server
that keeps running, so it needs **its own terminal**:

| Terminal 1 — the dashboard | Terminal 2 — Claude Code |
|---|---|
| `npm run dashboard` | `claude`, then `/qa-workflow` |

1. **Open a second terminal** in the project folder: a new tab or window, or in VS Code
   **Terminal → Split Terminal**.
2. **Start the dashboard:** run `npm run dashboard`. It prints `QA Control Center → http://localhost:4567`.
3. **Open http://localhost:4567** in your browser.
   - It listens on `127.0.0.1:4567` only, so it is never exposed to your network.
   - Updates stream in automatically, so there is no need to refresh. Start it before or after
     Claude; it always shows the current state.
4. **Work as usual in the main terminal:** `claude` → `/qa-workflow`.
5. **Stop it** with `Ctrl+C` in the dashboard terminal. Closing it never affects Claude or your files.

What's on screen:

- **Pipeline:** the 8 stages left to right. Grey = pending, pulsing blue = running,
  amber ⏸ = **waiting for your approval in Claude Code**, green = done, red = failed.
  The status bar under it says what is happening now, for example
  `Running · Stage 3/8: Explore Live App (MCP) · Opus · Forked → qa-explorer · 00:42`.
- **Stage Inspector:** click any stage, or **Inspect stage**, to open a side panel with:
  - what the stage does and its capabilities (Playwright MCP, forked subagent, approval gate);
  - which model and run mode power it, read from the skill/agent files;
  - its inputs and outputs, start/finish times and duration;
  - its generated files, as `vscode://` links that open in VS Code, each with a copy-path button.
- **Live QA metrics:** requirements, test cases (active / synced / waiting to sync), automation
  coverage, last pass rate and bugs, recalculated whenever files in `qa/` or `tests/` change.
- **Stale stages:** a stage left `RUNNING` after its subagent ran out of turns is auto-settled to done when `qa/execution/` shows the run or
  triage finished. If a stage is genuinely stuck (no update for 15 min), the "stalled?" warning shows a **Clear Stale** button that closes it.
- **Activity:** every progress event, newest first. Filter by **All / Approvals / Errors** or by stage.
  File paths in events open in VS Code.

The header shows the target `BASE_URL` (amber if `.env` is missing), the overall run status, the
**Live** connection dot and a light/dark toggle.

| Problem | Fix |
|---|---|
| `Port 4567 is already in use` | It's probably already running, so just open the URL. Or use another port: `PORT=4568 npm run dashboard` (PowerShell: `$env:PORT=4568; npm run dashboard`) |
| Header says **Reconnecting…** | The dashboard server stopped. Run `npm run dashboard` again |
| Pipeline is empty / Idle | Nothing has run yet. Run `/qa-workflow` in Claude Code |

### Other ways to see progress

- **Status line** at the bottom of Claude Code: `🧪 QA ▸ 3/8 🧭 Explore Live App (MCP) · running · …`
- `node scripts/progress.mjs status` prints the same in any terminal. `/qa-workflow reset` starts a
  fresh run on the dashboard.

### If a run is interrupted
Rate limit, closed terminal, browser timeout, pressed Esc? Nothing is lost:
1. Start Claude Code again. The session-start hook marks the unfinished stage as **interrupted**
   (dashboard and status line show ⚠).
2. Run `/qa-workflow resume`. It re-runs that stage, which skips work that is already done:
   - pages already explored today;
   - failures already triaged;
   - test cases that already have specs;
   - bug reports already approved.
3. Approvals are never assumed. If you were asked a question when it stopped, you will be asked again.

---

## 5. Everyday cheat sheet

| I want to… | Do this |
|---|---|
| Know what to do next | `/qa-workflow` |
| Add a new requirement doc | drop it in `qa/requirements/` → `/analyze-requirements <file>` |
| Re-check the app after a new deployment | `/explore-live-app` → `/sync-test-cases` |
| See which test cases still need a spec | `npm run tc:todo` (`-- --module BMP`, `--all`) |
| Automate the next batch / a module / specific TCs | `/write-automation` · `/write-automation BMP` · `/write-automation 01-ADM-MOD-01,01-ADM-MOD-04` |
| Include `@writes-cwc` tests (CWC writes), with approval | `ALLOW_CWC_WRITES=1 npm test` (excluded otherwise, see `CLAUDE.md`) |
| Include `@houston-mutation` / `@cascade` tests, with approval | `ALLOW_HOUSTON_MUTATION=1 npm test` (excluded otherwise) |
| Preview what triage will look at | `node scripts/triage-prep.mjs` |
| Run one feature | `npx playwright test --grep @checkout` |
| Run as a different role in a test | `test.use(useRole('tech_user'))` or `await asRole('super_user')` |
| Add a role | add it to `TEST_ROLES` + `<ROLE>_USERNAME` (and `<ROLE>_PASSWORD` if not the shared one) in `.env`, then `npm run auth` |
| Refresh saved logins | `npm run auth:force` (expired sessions are refreshed automatically on the next run) |
| Re-run one failing test 3× (dot output + failure digest) | `npm run test:verify -- tests/features/cart/add.spec.ts:12` |
| Check my setup | `npm run preflight` |
| Export test cases for Xray/Zephyr | `/export-test-cases --flat-steps` |
| Convert videos for JIRA | `npm run videos:convert` |
| Check code quality | `npm run verify` |

## 6. Troubleshooting

| Symptom | Fix |
|---|---|
| `Missing required environment variable "BASE_URL"` | Create `.env` from `.env.example` (PowerShell: `Copy-Item .env.example .env`), then `npm run preflight` |
| `npm run preflight` says BASE_URL not reachable | Is the app deployed? Are you on the VPN? Open the URL in a browser |
| `npm run auth` fails | Adapt `src/pages/login.page.ts` to your login form (see step ③/⑤) |
| All tests land on the login page | Session expired on the server. Run `npm run auth:force` |
| Dashboard shows ⚠ Interrupted or "Stalled?" | Run `/qa-workflow resume` (see §4). A stage stuck `RUNNING` with no session behind it: click **Clear Stale** |
| `/mcp` shows playwright failed | Run `npm ci`; make sure Google Chrome is installed (or change `--browser chrome` to `msedge` in `.mcp.json`) |
| MCP browser is logged in as the wrong user | Delete `.playwright-mcp/profile/` and explore again |
| Exploration stuck on a cookie banner / pop-up | Claude dismisses it automatically (`docs/MCP_RESILIENCE.md`); if not, tell it which button to press |
| Execution log not updated | Don't pass `--reporter=…` to `playwright test`; it replaces the configured reporters. Use `npm test` or `npm run test:verify` (adds the log reporter itself) |
| Videos won't play in JIRA | Run `npm run videos:convert` and attach the `.mp4`, not the `.webm` |
| `ffmpeg binary not found` | `npm install-scripts approve ffmpeg-static && npm rebuild ffmpeg-static` |
