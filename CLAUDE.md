# Agentic QA Framework — Agent Rules

This repository is a reusable QA framework for **any web application**. Claude Code acts as the
QA team's assistant through single-purpose skills in `.claude/skills/`. Start with `/qa-workflow`.

## Workflow (one skill per stage)
1. `/analyze-requirements` → `qa/analysis/`
2. `/create-test-cases` → `qa/test-cases/` (+ CSV via `/export-test-cases`)
3. `/explore-live-app` (Playwright MCP) → `qa/exploration/`, `qa/observations/`, `*.proposed.md`
4. `/sync-test-cases` (HITL) → applies approved drift to `qa/test-cases/`
5. `/write-automation` → `src/pages`, `src/components`, `tests/features`
6. `/run-tests` → `qa/execution/`
7. `/triage-failures` → self-heal code or a draft bug folder in `qa/bugs/drafts/`
8. `/draft-bug-report` → `/finalize-bug-report` (HITL) → `qa/bugs/verified/<TC>__BUG-NNN-…/`

## Directory layout (QA outputs)
```
qa/requirements → analysis → test-cases (+ _export/*.csv) → exploration → observations
qa/standards/                      app-wide UI standards + grid-register.md
qa/execution/                      execution-log.md · last-run.json · tc-results.json (latest result per TC)
                                   traceability-matrix.md   ← 100% generated (npm run tc:export); never edit by hand
qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md
qa/bugs/verified/<PRIMARY-TC-ID>__BUG-NNN-<module>-<slug>/BUG-NNN.md
                                   + BUG-NNN-1.png · BUG-NNN.mp4 · optional redacted BUG-NNN-request-response.txt
```
There is no `qa/bugs/attachments/`: each bug is a self-contained folder holding its report **and all its evidence**.

## Non-negotiable rules
- **Safe tenants:** create, change or clean up data only in Cake & Wedding Cottage (`CWC`), `Distribu-HQ` and `Evolve`.
  Testing is desktop-only (`Q-HOME-015`: mobile/tablet out of scope).
- **`Distribu-Houston`:** never edit, deactivate, toggle or delete it autonomously. The enable → login → restore flow in
  `qa/automation-plan.md` (`01-RTL-ENA-*`, also `01-HOME-SIN-12`) needs **explicit user approval for each run**.
- **State-changing tests are opt-in**, by tag, and excluded from all Playwright runs without their flag:
  `@houston-mutation` (touches `Distribu-Houston` or writes on `Distribu-HQ`, which propagates) and `@cascade` (other
  cross-company or global checks) need `ALLOW_HOUSTON_MUTATION=1`; `@writes-cwc` (Cake & Wedding Cottage only) needs
  `ALLOW_CWC_WRITES=1`. Neither flag grants the other. Set one only after the user approves that run, inline so it does
  not linger: `ALLOW_CWC_WRITES=1 npm test` (PowerShell:
  `$env:ALLOW_CWC_WRITES=1; try { npm test } finally { Remove-Item Env:ALLOW_CWC_WRITES }`). Putting a flag in
  `.env` has no effect. Without it, verifying such a spec reports "No tests found". The `qa-setup` project is not
  gated and saves a missing module on CWC or Evolve; use `--no-deps` for a strictly read-only run. Two untagged negative
  tests, `04-CUS-ADD-03` and `02-INV-PRD-14`, click Save on CWC and expect a refusal; if the app ever accepts it, a
  record is created there.
- **Secrets:** never read, print, or commit `.env` or `.auth/`. Use `node scripts/print-config.mjs` for
  non-secret config. In the browser, type credentials with the Playwright MCP secret names
  (`PASSWORD`, `TECH_USER_USERNAME`, …) — never the values.
- **No hallucinated selectors:** every locator in `src/` must come from a live `browser_snapshot`
  recorded in `qa/exploration/*.locators.md`.
- **Locator priority:** `getByRole` → `getByLabel` → `getByPlaceholder` → `getByText` → `getByTestId` →
  CSS (justify in a comment). XPath, `nth-child`, `waitForTimeout`, and `force: true` are banned (ESLint enforces).
- **POM:** specs contain no raw locators. Reusable widgets → `src/components/*.component.ts`;
  routes → `src/pages/*.page.ts`; import `test`/`expect` from `src/fixtures/test.ts`.
- **Traceability:** REQ-IDs (`REQ-AREA-NNN`) → test case IDs (`NN-AREA-SUB-NN`, e.g. `01-ADM-MOD-01`, in
  `qa/test-cases/<doc>.test-cases.md`) → spec `annotation: { type: 'tc' }`. Test titles start with the exact TC ID: `'04-SU-MOD-06: <TC title>'`
  (tags stay in the `tag` option; ESLint enforces the prefix in `tests/features` and `tests/setup`). IDs are never renumbered or reused.
- **App-wide standards (`qa/standards/`):** reusable UI behaviours that every page inherits without restating them in
  its analysis: `REQ-GRID-001` (column-header sorting: every click flips the column to the **opposite** order) and
  `REQ-GRID-002` (an empty grid shows an informational message), with the inventory `qa/standards/grid-register.md`.
  Every data grid gets a register row (added at exploration), **one sort test case per grid** whose `Requirements` row
  lists `REQ-GRID-001` next to the page's own REQ-ID, and an empty-result test case that carries `REQ-GRID-002`.
  Specs call `DataGridComponent.expectColumnsSortable / expectSortToggles / expectNotSortable / expectEmptyMessage` and
  never hand-roll sort loops. `npm run tc:export` reports register gaps (`-- --strict-grids` fails on them). Mandatory
  for every new page from Slice 6 (`Inventory`) on; per-grid status, including the Slices 1–5 retrofit, is in the register. Standards are edited with the team,
  not by a skill run; new standards follow `qa/standards/README.md`.
- **Retiring test cases:** during the **initial framework setup phase** (current), an obsolete or unneeded test
  case is **deleted cleanly**: remove its `###` section, its automated test and its analysis scenario row, then
  `npm run tc:export`. Leave the ID as a gap (never renumber, never reuse). Once the team declares the suite
  baselined, retire test cases instead with a `> Deprecated YYYY-MM-DD: <reason>` stub so history stays visible.
- **HITL gates:** never overwrite existing test cases without explicit approval (write `*.proposed.md`
  first), and never move a bug to `qa/bugs/verified/` without explicit approval.
- **Git (manual only):** never run `git add`, `git commit` or `git push` (nor anything that stages, commits or
  pushes, e.g. `git rm`, `git mv`, `git commit --amend`). The user reviews, stages, commits and pushes all
  changes manually; leave every change unstaged in the working tree. Read-only git commands (`status`, `diff`,
  `log`) are fine.
- **Bug folders (co-located):** every bug is a folder `qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md`
  that becomes `qa/bugs/verified/<PRIMARY-TC-ID>__BUG-NNN-<module>-<slug>/BUG-NNN.md` (lower-case area code + 2-3-word slug,
  e.g. `03-RTL-SEL-13__BUG-001-rtl-retailer-bypass/BUG-001.md`; the bug ID stays `BUG-NNN`). `<PRIMARY-TC-ID>` is the main linked
  test case, `NO-TC` when there is none; list every other affected TC ID in `Linked test case / run:`. All evidence lives in the
  same folder (`BUG-NNN-1.png`, `BUG-NNN.mp4`, optional **redacted** `BUG-NNN-request-response.txt`) and is referenced with relative
  paths (`./BUG-NNN-1.png`). `BUG-DRAFT-NNN` is auto-selected (next free number) — never asked, never reused.
- **Bug confidence score (Tracking line, plus a one-line justification):** `95–100%` reproduced across 2+ independent sources/roles
  with attachments · `80–94%` reproduced repeatedly by 1 role with attachments · `60–79%` single reproduction or partial evidence ·
  `<60%` unconfirmed — state what is missing (keep as draft). Full rubric: `docs/WORKFLOW_GUIDE.md`.
- **Early drafting → confidence upgrade loop (Stage 3 → 5 → 7):** Stage 3 may draft a clear functional/validation/security defect at once
  into `qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/` (`NO-TC` if no TC yet; `60–79%` single live reproduction with
  attachments, `80–94%` reproduced repeatedly with attachments; draft ID logged in `observations-log.md`). Stage 5 still writes the spec
  asserting the true requirement (never weaken, invert or `test.skip` for a known app bug). Stage 7 scans `qa/bugs/drafts/*/` and
  `qa/bugs/verified/*/` for a matching TC ID or root cause before drafting; on a match it makes no duplicate, appends the spec/run ID to
  `Linked test case / run:`, upgrades the score to `95–100%` (live exploration + automated run), leaves `Verification status: Verified by …`
  untouched and ticks the failure. Bands: `95–100%`, `80–94%`, `60–79%`, `<60%`. The dashboard shows a confidence badge per bug.
- **Bug promotion guard (secrets):** `node scripts/qa-files.mjs promote-bug prepare` refuses to promote while the draft folder holds a
  `*trace*.zip` (traces record cookies/logins; `qa/bugs/**/*trace*.zip` is git-ignored) or while any non-empty secret value from `.env`
  appears in a `.md`/`.txt` file of the folder (it reports file + variable name, never the value). Redact/delete, then re-run.
- **Traceability matrix (Stage 6 & 8):** `qa/execution/traceability-matrix.md` (KPIs, per-area summary, TC → REQ → spec → last result →
  linked bug) is regenerated by `npm run tc:export`, at the end of every `npm test`/`run-suite` and `verify-run`, and by
  `promote-bug finish`. Never hand-edit it. Last results come from `qa/execution/tc-results.json`, written by the execution-log reporter.
- **Self-healing:** only locators/waits/test-data may change; never weaken or delete assertions to make
  a test pass.
- **Templates are the contract:** always use `templates/*.template.md` formats; teams may edit them.
- **Progress:** every stage reports via `node scripts/progress.mjs <start|step|wait|done|fail|skip> <stage> "<detail>"`;
  after a HITL answer send `step` so the stage leaves `waiting`; on any unrecoverable error send `fail`.
- **Verification runs:** re-run individual tests with `node scripts/verify-run.mjs <spec:line>` (never bare
  `npx playwright test`) so `qa/execution/last-run.json` and the execution log keep the real run.
- **File moves/deletes in `qa/`:** use `node scripts/qa-files.mjs` (`discard`, `tick`, `promote-bug`), not shell commands. `promote-bug prepare` reads `.env` only to compare secret values against the bug files — it never prints them.
- **Live browser:** follow `docs/MCP_RESILIENCE.md` (pre-flight, re-login, waits, dialogs, save as you go).
- **Quality gate:** after changing TypeScript run `npm run typecheck` and `npm run lint`.

## Useful commands
`npm run preflight` · `npm run auth` · `npm run auth:force` · `npm run test:smoke` · `npm test` · `npm run test:feature -- @tag` (all via `scripts/run-suite.mjs`: parallel phase, then `serial-state`) ·
`npm run report` · `npm run videos:convert` · `npm run docs:convert` · `npm run tc:export` (also checks `qa/standards/grid-register.md`; `-- --strict-grids` fails on gaps) ·
`npm run dashboard` (long-running server on 127.0.0.1:4567 — the user starts it in a second terminal; never run it from a skill) · `npm run test:verify -- <spec:line>` · `node scripts/print-config.mjs` · `node scripts/env-info.mjs` (browser/OS/viewport for bug reports)
