---
name: write-automation
description: Stage 5 — writes reusable Playwright + TypeScript automation following the Page Object Model (reusable UI components separated from page objects) for test cases that are not Manual only, Deprecated or awaiting clarification, using only locators verified via Playwright MCP. Use after exploration/sync, or to automate specific TC IDs.
argument-hint: "[test-case file | group | TC IDs, e.g. admin-portal-srs or 01-ADM-MOD-01,01-ADM-MOD-02]"
context: fork
agent: qa-automation-engineer
background: false
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(node scripts/*), Bash(npm run *), Bash(npx playwright test*), mcp__playwright__*
---

# Write POM Automation

You are running as an isolated task. Scope: `$ARGUMENTS`.

**Find the work with `npm run tc:todo`**, not by reading whole TC files. It applies the dashboard's rules (ready = no
Manual only / Deprecated / Clarification callout; automated = a `tc` annotation in `tests/`) and lists the gaps with
title, role, tags and source file.
- `$ARGUMENTS` empty → `npm run tc:todo` (next module with gaps, first **8** TCs). Automate only those 8; report the
  remaining count so the user can run again.
- `$ARGUMENTS` is a module code (`BMP`) → `npm run tc:todo -- --module BMP` (add `--limit N` / `--all` only if asked).
- `$ARGUMENTS` lists TC IDs → `npm run tc:todo -- <IDs>`; a TC file/group → read just that file's relevant `###` sections.
- Then open only the `###` sections of the picked TCs (grep the ID in the TC file with a few lines of context) — don't read the
  whole file.
`tc:todo` already excludes TCs with a `> Manual only:`, `> Deprecated …:` or `> Clarification needed:` callout; if the
user names such a TC explicitly, skip it and list the ID with the reason in your summary.

## Read first
- `docs/ARCHITECTURE.md` and `docs/LOCATOR_GUIDELINES.md`
- Existing code: `src/components/*`, `src/pages/*`, `src/fixtures/test.ts`, `tests/smoke/*` (follow these patterns)
- The picked TCs' sections in `qa/test-cases/` (not the whole files) and the relevant locator maps in `qa/exploration/*.locators.md`

## Steps
1. `node scripts/progress.mjs start automation "Planning page objects & components"`
   - **Pre-flight:** `node scripts/preflight.mjs`. On any **✖** →
     `node scripts/progress.mjs fail automation "Pre-flight: <first ✖ line>"`, report the fix, stop.
   - **Resume check:** run `npm run typecheck` first. Errors in `src/` or `tests/features/` mean a
     previous run was interrupted mid-file. Finish or repair those files before writing new ones,
     and don't create duplicates of classes or specs that already exist.
2. **Plan** (write nothing yet): list the pages, components and specs you will create or extend.
   - A widget used on 2+ pages, or with its own behaviour (modal, table, date-picker, nav, stepper)
     → **component** in `src/components/<name>.component.ts` extending `BaseComponent`.
   - A route → **page** in `src/pages/<name>.page.ts` extending `BasePage`; compose components as
     readonly properties; methods are user intents (`addItem(name)`, `checkout()`), returning
     `Promise<void>` or the next page object.
   - Reuse/extend existing classes instead of duplicating.
3. **Locators:** use only entries from the locator maps. If one is missing or marked TBD, open the
   page with Playwright MCP (`browser_navigate` + `browser_wait_for` + `browser_snapshot`), verify, and
   add the row to the locator map before using it. Follow `docs/MCP_RESILIENCE.md` (expired session →
   log in again with secret names; modals and overlays; one retry per page).
4. **Implement** (`progress step automation "Writing <file>"`):
   - Register each new page in `src/fixtures/test.ts` (add to the `PageFixtures` type at the
     `<generated-page-fixtures>` marker and the implementation at `<generated-page-fixture-impl>`).
   - Export new classes from `src/pages/index.ts` / `src/components/index.ts`.
   - Specs: `tests/features/<feature>/<flow>.spec.ts`
     ```ts
     import { test, expect, useRole } from '../../../src/fixtures/test';

     test.describe('Cart', { tag: ['@regression', '@cart'] }, () => {
       test.use(useRole('tech_user'));

       test('01-CRT-ITM-01: Adds an item to the cart', {
         tag: ['@smoke'],
         annotation: { type: 'tc', description: '01-CRT-ITM-01' },
       }, async ({ cartPage }) => {
         await cartPage.goto();
         await cartPage.addItem('Backpack');
         await expect(cartPage.itemRow('Backpack')).toBeVisible();
       });
     });
     ```
   - One `test()` per TC; **title = `<TC ID>: <TC title>`** (exact ID, colon, space, the TC title as written,
     e.g. `'04-SU-MOD-06: Module items are keyboard operable and expose their checked state'`); tags = the TC's
     **Tags** row in the `tag` option (Playwright appends them to the reported title); annotation `tc` = the same
     TC ID. ESLint (`playwright/valid-title`) rejects feature/setup test titles without the ID prefix. Put the tests of one `## Group` in one `test.describe`.
   - **Role:** use the role key in backticks from the TC's Role row — e.g. "Tech User (`tech_user`, …)" →
     `useRole('tech_user')`. Use `asRole()` when one test needs two roles (e.g. `super_user` changes, `tech_user` verifies).
   - **Grid standards:** a TC with `REQ-GRID-001` calls `<page>.grid.expectColumnsSortable([{ name, kind }])` (and
     `expectNotSortable(...)` for non-sortable headers); a TC with `REQ-GRID-002` calls `<page>.grid.expectEmptyMessage(<registered text>)`.
     Columns, types and texts come from `qa/standards/grid-register.md`. Never write your own sort loops or comparisons in a
     spec or page object. If the helper lacks a capability, extend `DataGridComponent` (and keep `npm run typecheck` and `npm run lint` green)
     instead. The page object must expose its grid as a `DataGridComponent`. Do not drop a column the helper reports as flat or
     not toggling: that is a finding for `/triage-failures` or a register note, not a test change.
   - **Known defects:** when `qa/observations/observations-log.md` or `qa/bugs/drafts/*/` (or `verified/`) records a
     known defect for the TC, still write the spec asserting the **true expected requirement**. Never weaken or invert
     the assertion to match the buggy behaviour and never add `test.skip`/`fixme` for an unfixed app bug. The spec will
     fail until the app is fixed; Stage 7 (`/triage-failures`) then links that failure to the existing bug and upgrades its confidence.
   - **Preconditions:** set up the Group precondition and the TC's Precondition in `beforeEach` or at
     the start of the test; apply any restore note in `afterEach`.
   - Data: test data is written inline in the Steps text. For data the test creates, keep that value
     recognisable but make it unique (`` `QA Org ${Date.now()}` ``); clean up via UI/API in `afterEach`.
5. **Quality gate:** `npm run typecheck` → `npm run lint` → fix everything →
   `node scripts/verify-run.mjs <new spec files> --repeat 1` and make them pass. Use `verify-run`, not
   bare `npx playwright test`: it keeps these runs out of `qa/execution/last-run.json` and the execution log.
   A failure caused by the **app** (not your code) must not be "fixed" in the test — leave the test
   correct, note it, and let `triage-failures` handle it.
6. Do **not** edit TC files (they are HITL-protected). A TC counts as automated once a spec carries
   its ID in a `tc` annotation — list the automated and skipped IDs in your summary.
7. `node scripts/progress.mjs done automation "<s> specs, <p> pages, <c> components"`.
   On an unrecoverable error: `node scripts/progress.mjs fail automation "<reason>"`.

> **Turn-limit fallback:** if this forked subagent hits its turn limit or exits before closing `progress.mjs`,
> the parent session does **not** finish the stage work itself (`qa-workflow`). It **resumes the same subagent**, or, if
> that is not possible, starts a new one of the same type (`qa-automation-engineer`) briefed on what is already on disk.
> If that also fails, it runs `node scripts/progress.mjs fail automation "<reason>"` and reports what is done and what is
> not. Never leave `automation` `running`.

## Return
Files created/changed, TC-IDs automated, test results, any app failures observed, next step: `/run-tests`.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
