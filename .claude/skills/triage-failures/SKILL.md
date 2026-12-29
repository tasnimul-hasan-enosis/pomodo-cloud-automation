---
name: triage-failures
description: Stage 7 — inspects failed and flaky Playwright tests from the last run, classifies each as product defect vs broken selector / flaky timing / test data / environment / requirement drift, self-heals automation code when the app is behaving correctly (re-verified via Playwright MCP), and drafts bug reports for genuine defects. Use after run-tests reports failures.
argument-hint: "[test title or spec path to focus on]  (default: all failures in last run)"
context: fork
agent: qa-triager
background: false
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(node scripts/*), Bash(npm run *), Bash(npx playwright test*), mcp__playwright__*
---

# Triage Failures

You are running as an isolated task. Input: `qa/execution/last-run.json` (+ `$ARGUMENTS` filter).

**Start with `node scripts/triage-prep.mjs`** (`--all` to include already-ticked failures). It reads `last-run.json`, only the
tail of `execution-log.md` (which failures are already ticked) and `qa/bugs/{drafts,verified}/`, then prints failures grouped by
error signature and flags every TC that already has a `BUG-*`. Investigate **one test per signature group** first; apply the
same verdict to the rest only after a quick re-run confirms they share the cause. Do not read the whole execution log or
scan bug folders by hand — the prep output replaces both.

## Steps
1. `node scripts/progress.mjs start triage "Triaging <n> failures"`
   - No failures or flaky tests in the prep output / `last-run.json` → `node scripts/progress.mjs skip triage "Nothing to triage"`, stop.
   - **Resume:** failures the prep output reports as ticked (`- [x]` in the latest run of `qa/execution/execution-log.md`)
     were handled by an earlier (possibly interrupted) triage. Skip them and say so.
     `last-run.json` is never overwritten by triage re-runs, so the list is stable.
2. For each remaining failure and flaky test (`progress step triage "<test title> (<n>/<total>)"`):
   1. **Gather evidence:** error text, `error-context.md` / screenshot in `test-results/`, the spec
      and the page object it uses. Run `node scripts/print-config.mjs` for the base URL if needed.
   2. **Re-run in isolation:** `node scripts/verify-run.mjs <file>:<line>` (3 repeats, no retries; writes
      `qa/execution/verify/last-verify.json`, never the main run record).
      If it lands on the login page / 401 for every attempt → `npm run auth:force`, then re-run once
      before classifying. An expired session is not a product defect.
   3. **Inspect the live page** with Playwright MCP: navigate to the page and reproduce the steps. Choose the cheapest probe that answers the question:
      - **Targeted probe first** when the failing locator is known (it is in the spec/page object and the error text):
        `browser_find` for it, or a small read-only `browser_evaluate` (e.g. count/visibility/text of that one element).
        If the probe finds exactly the expected element and the behaviour is as the TC requires, that is enough — no full snapshot.
      - **Mandatory fallback to a full `browser_snapshot`** whenever the probe fails, returns nothing, matches more than one
        element (ambiguous), contradicts the error text, or you suspect structural drift (renamed/moved/re-ordered controls, a
        changed dialog or page layout, a different route). Never classify SELECTOR_BROKEN, REQUIREMENT_DRIFT or PRODUCT_DEFECT from
        a failed or ambiguous probe alone, and never write a new locator that did not come from a full snapshot (CLAUDE.md rule).
      Compare what you see with the locator the test used. Follow
      `docs/MCP_RESILIENCE.md` (re-login, wait for content, dialogs and overlays).
   4. **Classify** (decision guide):
      | Signal | Class |
      |---|---|
      | Locator not found, but snapshot shows the element with a changed name/role/structure and behaviour is correct | SELECTOR_BROKEN |
      | Passes on some re-runs; timing/race/animation/network-idle related | FLAKY_TIMING |
      | Required data missing / already exists / expired account | TEST_DATA |
      | 5xx, timeouts on every page, DNS, or login still failing after `npm run auth:force` | ENVIRONMENT |
      | App consistently does X, requirement says Y, change looks intentional (new design/copy) | REQUIREMENT_DRIFT |
      | App consistently violates a clear requirement / crashes / wrong data / error shown | PRODUCT_DEFECT |
   5. **Act:**
      - SELECTOR_BROKEN → update the locator **in the page/component class** (never in the spec)
        using the live snapshot, update `qa/exploration/<page>.locators.md`, re-run ×3 → must pass.
      - FLAKY_TIMING → replace the root cause with web-first assertions / `waitFor` on a real
        condition / `expect.poll`; never `waitForTimeout`, never increase global timeouts as the fix. Re-run ×3.
      - TEST_DATA → make the test create its own data or fix setup; re-run.
      - ENVIRONMENT → no code change; recommend re-running later.
      - REQUIREMENT_DRIFT → no code change; note for `/sync-test-cases`.
      - PRODUCT_DEFECT → **deduplicate first:** scan every folder in `qa/bugs/drafts/*/` and `qa/bugs/verified/*/`
        for a bug whose `Linked test case / run:` lists this TC ID, or whose root cause matches (same screen + symptom,
        e.g. drafted during Stage 3 exploration or by an interrupted earlier triage). **If a match exists, do NOT create a
        duplicate.** Instead, in that bug's report: append this spec (`tests/...spec.ts:line`) and the run ID
        (`RUN-…` from `qa/execution/execution-log.md`) to `Linked test case / run:` (if that line holds no TC ID, put the
        failing TC ID at the front of it, before the spec and run ID); copy a new failure screenshot into
        the bug's folder (`BUG-…-<n+1>.png`, referenced with a relative path) if it adds value; upgrade `Confidence Score`
        to `95–100%` with a one-line justification citing the 2 independent sources (live exploration + automated spec
        run) — never lower an existing score; leave any `Verification status: Verified by …` line untouched (only set
        `Draft` if the field is empty). Record `BUG-… (existing, confidence upgraded)` in the execution-log triage
        row and tick the failure (step 7). Only when **no match** exists take the next free `BUG-DRAFT-<NNN>` (auto-selected) and create the co-located
        folder `qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-<NNN>-<module>-<slug>/` (`NO-TC` if no test case; other
        affected TC IDs go in Tracking → Linked test case / run). Copy evidence **into that folder** named with
        the bug ID: `BUG-DRAFT-<NNN>-1.png` (more screenshots `-2.png`…), `BUG-DRAFT-<NNN>.mp4` (from
        `npm run videos:convert`), optional redacted `BUG-DRAFT-<NNN>-request-response.txt`; do not copy
        Playwright traces (they block promotion). Reference files with relative paths (`./BUG-DRAFT-<NNN>-1.png`).
        Then create `<folder>/BUG-DRAFT-<NNN>.md` from
        `templates/bug-report.template.md`, following the writing rules in its header comment
        (UI names in steps, no IDs in Observed/Expected, environment from
        `node scripts/print-config.mjs` + `node scripts/env-info.mjs`). In Tracking set
        `Verification status: Draft` and `Steps not UI-walked: drafted from automated failure`.
   6. **Never** weaken/delete assertions, never skip a test silently.
   7. **Checkpoint immediately:** append this test's row to the triage section under the matching run in
      `qa/execution/execution-log.md` (create the section from `templates/execution-log-entry.template.md`
      on the first failure), then `node scripts/qa-files.mjs tick <file>:<line>`. Flaky tests have no
      checkbox, so skip the tick for them.
3. Finish the triage section (self-heal summary, follow-ups).
4. `npm run typecheck && npm run lint` if you changed code.
5. `node scripts/progress.mjs done triage "<h> healed, <d> defects drafted, <o> other"`.
   On an unrecoverable error: `node scripts/progress.mjs fail triage "<reason>"` (ticked items stay ticked).

> **Turn-limit fallback:** if this forked subagent hits its turn limit or exits before step 5 closed
> `progress.mjs`, the parent session does **not** finish the stage work itself (`qa-workflow`). It **resumes the same
> subagent**, or, if that is not possible, starts a new one of the same type (`qa-triager`) briefed on what is already on
> disk (ticked failures are skipped). If that also fails, it runs `node scripts/progress.mjs fail triage "<reason>"` and
> reports what is done and what is not. Never leave `triage` `running`.

## Return
Per-test verdict table, files changed by self-healing, draft bugs created, and next step:
`/finalize-bug-report` for drafts, `/sync-test-cases` for drift, `/run-tests` to confirm heals.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
