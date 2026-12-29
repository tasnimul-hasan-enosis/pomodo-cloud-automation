---
name: sync-test-cases
description: Stage 4 — human-in-the-loop sync of test cases with the live app. Reviews *.proposed.md files produced by explore-live-app (requirement drift), shows the QA engineer a clear diff, and only applies changes to qa/test-cases/ after explicit approval. Use after explore-live-app or whenever .proposed.md files exist.
argument-hint: "[qa/test-cases/<file>.proposed.md]  (default: all proposals)"
model: sonnet
effort: medium
allowed-tools: Read, Glob, Grep, Write, Edit, AskUserQuestion, Bash(node scripts/*), Bash(git diff*), Bash(npm run tc:export*)
---

# Sync Test Cases (HITL gate)

Target: `$ARGUMENTS` (default: every `qa/test-cases/*.proposed.md`).

## Steps
1. `node scripts/progress.mjs start sync "Reviewing proposed test-case updates"`
2. If there are no proposals → `progress done sync "Nothing to sync"` and stop.
3. For each proposal:
   1. Read the proposal, the current TC file, and the latest `qa/exploration/drift-report-*.md`.
   2. Build a **change summary** for the user (do not dump whole files):
      ```
      01-CRT-ITM-03  CHANGED    Step 2 label "Add" → "Add to cart" (live snapshot)        [drift]
      01-CRT-ITM-09  ADDED      Quantity cannot exceed stock (undocumented live behaviour)  [drift]
      02-CRT-CPN-01  DEPRECATED Coupon field removed from cart page                        [needs PO?]
      ```
      Optionally show `git diff --no-index <current> <proposal>` for detail if the user asks.
   3. `node scripts/progress.mjs wait sync "Awaiting QA approval for <file>"`
   4. **⚠️ HITL GATE:** ask with AskUserQuestion — *Apply all / Apply some (I'll list IDs) / Reject /
      Raise with PO first*. Never assume approval. Never batch-approve multiple files in one question
      unless the user asks you to. Right after the answer run
      `node scripts/progress.mjs step sync "<answer> — <file>"` so the dashboard leaves the waiting state.
      **Advance approval:** an explicit instruction in the user's prompt (e.g. "sync the new test cases") counts as
      approval **only for additive corner-case TCs** (new IDs, nothing existing changed). Apply those without asking, list
      them in your reply, and record `progress step sync "Advance approval — <file>"`. **Always pause and ask** for:
      changed or removed test cases; anything destructive (including a new TC whose steps delete, import or cannot be
      restored); anything that depends on an open question; and scope changes (new module, role, company or requirement,
      or changes to existing grid-register columns, types or texts).
   5. **Apply** → write the approved content into the real TC file (Claude Code will show a
      permission prompt for `qa/test-cases/**` — that is expected), update `Last synced with live
      app:` in the line under the H1 to today, then remove the proposal with
      `node scripts/qa-files.mjs discard <proposal path>`.
      Keep every ID unchanged: changed TCs get a `> Revised YYYY-MM-DD per review: <what>` callout,
      new TCs are appended to their group, and removed TCs are retired per CLAUDE.md "Retiring test
      cases": during the initial setup phase delete the section (plus its spec and analysis scenario) and
      leave the ID as a gap; after baselining keep a `> Deprecated YYYY-MM-DD: <reason>` stub. Never
      renumber or reuse an ID.
      **Apply some** → apply only the listed TC IDs, and remove the applied ones from the proposal
      (Edit) so a re-run continues with the rest.
      **Reject** → note the decision in the drift report, then `node scripts/qa-files.mjs discard <proposal path>`.
      **Raise with PO** → keep the proposal; add the items to the analysis file's Ambiguities table
      as new `Q-NNN` entries.
   6. Rejected drifts where the app contradicts a clear requirement → list them as **suspected
      defects** for `/draft-bug-report`.
4. **Grid register:** for every applied grid test case update its row in `qa/standards/grid-register.md` (real TC IDs replace the
   planned ones, status `covered`/`blocked`). Sortable columns, types or empty-state texts that exploration found different from the
   register are changes: show them in the change summary as `[grid]` lines and update the row only after the same approval.
4a. **Link bug drafts:** for every new or matched TC you applied, find the drafts in `qa/bugs/drafts/*/` for the same
   defect (the TC or drift report names the `BUG-DRAFT-NNN`, or same screen + symptom) and put its primary TC ID at the
   front of that draft's `- Linked test case / run:` line, keeping what follows. If the line already starts with another
   primary TC ID, add the new one after it. For a proposed ID that was rejected or held, do not leave it as the primary:
   list the draft in your reply. Edit only that line.
5. `npm run tc:export` and resolve the `[grid]` warnings of the touched grids; report any gap that remains.
6. `node scripts/progress.mjs done sync "<a> applied, <r> rejected, <p> pending PO"`
   On an unrecoverable error: `node scripts/progress.mjs fail sync "<reason>"`.

**Resuming:** proposals stay until they are applied or discarded, so a re-run after an interruption
continues with the remaining proposals.

## Return
Decisions per file and next step: `/write-automation`.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
