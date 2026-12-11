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
7. `/triage-failures` → self-heal code or `qa/bugs/drafts/`
8. `/draft-bug-report` → `/finalize-bug-report` (HITL) → `qa/bugs/verified/`

## Non-negotiable rules
- **Secrets:** never read, print, or commit `.env` or `.auth/`. Use `node scripts/print-config.mjs` for
  non-secret config. In the browser, type credentials with the Playwright MCP secret names
  (`ADMIN_PASSWORD`, …) — never the values.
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
  for every new page from Slice 6 (`Inventory`); Slices 1–5 are retrofitted first. Standards are edited with the team,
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
- **Bug file names:** verified bugs are `qa/bugs/verified/BUG-NNN-<module>-<slug>.md` (lower-case area code +
  2-3-word slug, e.g. `BUG-001-rtl-retailer-bypass.md`); the bug ID stays `BUG-NNN`.
- **Self-healing:** only locators/waits/test-data may change; never weaken or delete assertions to make
  a test pass.
- **Templates are the contract:** always use `templates/*.template.md` formats; teams may edit them.
- **Progress:** every stage reports via `node scripts/progress.mjs <start|step|wait|done|fail|skip> <stage> "<detail>"`;
  after a HITL answer send `step` so the stage leaves `waiting`; on any unrecoverable error send `fail`.
- **Verification runs:** re-run individual tests with `node scripts/verify-run.mjs <spec:line>` (never bare
  `npx playwright test`) so `qa/execution/last-run.json` and the execution log keep the real run.
- **File moves/deletes in `qa/`:** use `node scripts/qa-files.mjs` (`discard`, `tick`, `promote-bug`), not shell commands.
- **Live browser:** follow `docs/MCP_RESILIENCE.md` (pre-flight, re-login, waits, dialogs, save as you go).
- **Quality gate:** after changing TypeScript run `npm run typecheck` and `npm run lint`.

## Useful commands
`npm run preflight` · `npm run auth` · `npm run auth:force` · `npm run test:smoke` · `npm test` · `npm run test:feature -- @tag` (all via `scripts/run-suite.mjs`: parallel phase, then `serial-state`) ·
`npm run report` · `npm run videos:convert` · `npm run docs:convert` · `npm run tc:export` (also checks `qa/standards/grid-register.md`; `-- --strict-grids` fails on gaps) ·
`npm run dashboard` (long-running server on 127.0.0.1:4567 — the user starts it in a second terminal; never run it from a skill) · `npm run test:verify -- <spec:line>` · `node scripts/print-config.mjs` · `node scripts/env-info.mjs` (browser/OS/viewport for bug reports)
