---
name: explore-live-app
description: Stage 3 — explores the deployed web application in a real browser via the Playwright MCP server, captures verified accessibility-tree locators per page, compares the live app against requirements and test cases (drift report + proposed test-case updates), and logs non-bug UX findings in the observations log. Use once the app is running at BASE_URL.
argument-hint: "[module or URL path to focus on, e.g. checkout or /settings] [--fresh]  (default: all modules with test cases)"
context: fork
agent: qa-explorer
background: false
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(node scripts/*), mcp__playwright__*
---

# Explore Live App (Playwright MCP)

You are running as an isolated task with the Playwright MCP browser. Focus: `$ARGUMENTS`
(default: every module that has a file in `qa/test-cases/`).

## Inputs
- Base URL, login path & role names: run `node scripts/print-config.mjs` (prints non-secret values
  and masks passwords). **Never read `.env` directly.**
- `qa/analysis/*.analysis.md`, `qa/test-cases/*.test-cases.md`, `checklists/web-app-coverage-checklist.md`.
- **Resilience rules (read first):** `docs/MCP_RESILIENCE.md`. They cover expired sessions, slow
  pages, dialogs and overlays, the one-retry budget, and saving work as you go.

## Steps
1. `node scripts/progress.mjs start exploration "Opening live app via Playwright MCP"`
2. **Pre-flight:** `node scripts/preflight.mjs`. On any **✖** →
   `node scripts/progress.mjs fail exploration "Pre-flight: <first ✖ line>"`, report the fix, stop.
3. **Plan & resume:** list the pages/flows in scope. Unless `--fresh` was given, skip pages whose
   `qa/exploration/<page>.locators.md` header already says `verified <today>`, and say which ones you skipped.
4. **Login (once per role needed).** Navigate to the login page and log in using the MCP secret
   names (`ADMIN_USERNAME`/`ADMIN_PASSWORD`, etc.). The browser profile is persistent
   (`.playwright-mcp/profile`), so you may already be logged in. Check first. If the session
   expires mid-run, log in again (`docs/MCP_RESILIENCE.md` §1). To explore as a different role, log
   out and log in with that role's secrets.
5. **For each page/flow in scope** (`progress step exploration "Exploring <page> (<n>/<total>)"`):
   1. `browser_navigate` → `browser_wait_for` (an expected heading/label) → `browser_snapshot`.
      The snapshot is your **only** source for locators. A page that still fails after one retry is
      logged as `ENVIRONMENT` in the drift report, and you move on.
   2. Walk the flows described by the test cases using `browser_click`, `browser_type`,
      `browser_fill_form`, `browser_select_option`, etc. Snapshot after each meaningful state change
      (validation errors, modals, empty states, success toasts).
   3. Probe relevant checklist items cheaply: submit empty forms, resize with `browser_resize`
      (375×812 mobile, 768×1024 tablet), keyboard-tab through the main form, check
      `browser_console_messages` for errors, and visit an unknown route for the 404 page.
   3a. **Grid sweep** (standards `REQ-GRID-001/002` in `qa/standards/grid-standards.md`): for every data grid on the page
      add a `## Grid` section to the locator map and add or update its row in `qa/standards/grid-register.md`:
      anchor header, sortable columns with type (text/number/date), non-sortable columns (header without a link), default
      sort, and the empty-state texts (before search / no match / nothing exists yet). Verify the toggle with real clicks:
      read the column order, click the header, expect the **opposite** order, click again; wait for the grid refresh
      (changed rows or the grid's request), never a fixed delay. Judge a column only when the visible page holds ≥2 distinct
      values; otherwise mark it unverifiable and note which data would unblock it. Run a zero-result search to record the
      message. A header that does not flip, a blank empty grid or a stale grid is drift: list it under "Suspected defects".
      Never delete register rows; set `pending-slice` rows to `gap` when their slice starts.
   4. Take a `browser_take_screenshot` for any finding; save it under `qa/exploration/screenshots/`.
   5. **Save this page now** (before moving to the next one): write its locator map (step 6 format)
      and append its rows to today's drift report (step 7). If you are interrupted, the finished pages are kept.
6. **Locator map format** per page: `qa/exploration/<page-kebab>.locators.md`:
   ```md
   # Locators — <Page name>  (`/route`)   · verified YYYY-MM-DD via Playwright MCP · role: <role>
   | Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
   |---|---|---|---|
   | Email input | getByLabel('Email address') | textbox "Email address" | required |
   | Submit | getByRole('button', { name: 'Sign in' }) | button "Sign in" | disabled until valid |
   ## Reusable components seen
   - navbar: navigation "Main" → links: Home, Orders, Settings
   ## States captured
   - empty-state text: "No orders yet"
   ```
   Locator priority: getByRole → getByLabel → getByPlaceholder → getByText → getByTestId → CSS (justify). Never XPath.
   Record blocking overlays (cookie banner, onboarding tour) under "Reusable components seen".
7. **Drift analysis.** Compare live behaviour with each TC & REQ. Write
   `qa/exploration/drift-report-<YYYY-MM-DD>.md` with a table:
   `| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |`
   Classification is one of **Bug** / **Requirement drift** / **Observation** / **Match** (plus
   **ENVIRONMENT** for pages that would not load). If the file already exists today, append to it.
8. **Proposed test-case updates** (drift only): for each affected TC file write
   `qa/test-cases/<doc-kebab>.test-cases.proposed.md` with the full updated content in the
   `templates/test-case.template.md` format: real labels from the snapshot replacing
   `[label TBD — verify in exploration]`, changed steps marked with a
   `> Revised YYYY-MM-DD per review: <what changed>` callout, new TCs for undocumented behaviour
   appended to their group with the next free ID, and removed behaviour marked with a
   `> Deprecated YYYY-MM-DD: <reason>` callout in the proposal (at sync time, during the initial setup phase, the
   TC is deleted instead — see CLAUDE.md "Retiring test cases"). Never renumber or reuse an ID.
   **Never edit the original TC files.**
9. **Observations:** append each UX/improvement finding to `qa/observations/observations-log.md`
   using `templates/observation.template.md` (continue the OBS-### numbering).
10. **Suspected bugs & early drafting:** list every suspected defect in the drift report under "Suspected defects".
   For a **clear functional, validation or security defect** (the app contradicts an explicit requirement, accepts
   invalid input, shows wrong data, crashes or exposes data; **not** mere selector/label drift, copy changes or UX
   observations) write the draft right away, using **only the report-writing steps** of
   `.claude/skills/draft-bug-report/SKILL.md` (steps 2–9) and `templates/bug-report.template.md`. **Do not run its
   `progress.mjs` steps (1 and 10) or any other `progress.mjs … bug-report` command:** Stage 3 reports only `exploration`.
   Create `qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-NNN-<module>-<slug>/BUG-DRAFT-NNN.md` (`NNN` = next free number
   across drafts **and** verified, never reused) with the screenshot/MP4 evidence in the same folder. The primary TC ID is
   an existing one or the ID you propose in step 8; use `NO-TC` only when no TC ID exists yet. Set
   `Linked test case / run: <primary TC ID or proposed ID> · Found during exploration` (TC ID first, as in the template;
   only `Found during exploration` for `NO-TC`; if you assign a proposed ID after drafting, add it to the front of that
   line), `Verification status: Draft`, and the
   `Confidence Score` per the 4-band rubric (`docs/WORKFLOW_GUIDE.md` → "Bug confidence scale"): `60–79%` for a single
   live reproduction with attachments, `80–94%` if reproduced repeatedly during exploration with attachments
   (`<60%` when evidence is thin; state what is missing). Check existing drafts/verified bugs first: if the same
   defect is already drafted, add the evidence there instead of creating a duplicate. Log the draft ID
   (`BUG-DRAFT-NNN`) in `qa/observations/observations-log.md` (a line referencing the draft and the TC/REQ) and in the drift
   report row. Drafts are never promoted here — `/finalize-bug-report` stays the HITL gate.
11. `browser_close`, then `node scripts/progress.mjs done exploration "<p> pages, <d> drifts, <o> observations"`.
    On an unrecoverable error: `browser_close`, then `node scripts/progress.mjs fail exploration "<reason>"`.

> **Turn-limit fallback:** if this forked subagent hits its turn limit or exits before closing `progress.mjs`,
> the parent session does **not** finish the stage work itself (`qa-workflow`). It **resumes the same subagent**, or, if
> that is not possible, starts a new one of the same type (`qa-explorer`) briefed on what is already on disk. If that also
> fails, it runs `node scripts/progress.mjs fail exploration "<reason>"` and reports what is done and what is not.
> Never leave `exploration` `running`.

## Return
Pages explored, locator maps written, drift counts by class, proposed files, observations added,
suspected defects and the `BUG-DRAFT-NNN` drafts created (with confidence), and next step: `/sync-test-cases` (if any `.proposed.md`) or `/write-automation`.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
