---
name: finalize-bug-report
description: Stage 8b — verifies a draft bug (re-runs the failing test and walks the Steps To Reproduce verbatim in the live app via Playwright MCP), sets the confidence score, confirms evidence (screenshots + JIRA-compatible MP4), presents the report for QA approval, and only after explicit approval moves it to qa/bugs/verified/. Use when draft bugs need to be confirmed before filing in JIRA.
argument-hint: "[BUG-DRAFT-ID]  (default: all drafts)"
model: sonnet
effort: medium
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(node scripts/*), Agent, AskUserQuestion
---

# Finalize Bug Report (HITL gate)

Target: `$ARGUMENTS` (default: every file in `qa/bugs/drafts/`).
Format rules: header comment of `templates/bug-report.template.md`.

## How this skill is split
- **Verification (steps 2.1–2.6)** is handed off, one draft at a time, to the `qa-triager` subagent
  via the Agent tool. Its test re-runs and browser snapshots stay in the subagent; you only get back a
  short verification record. Do **not** run Playwright or use the browser yourself in this skill.
- **Approval (steps 2.7–2.9)** stays here, in the QA engineer's conversation, because subagents cannot
  ask questions. Only this part may move a report to `qa/bugs/verified/`.

## Steps
1. `node scripts/progress.mjs start bug-report "Verifying draft bugs"`
   - **Resume:** a draft whose Tracking already has a `- Promoted from:` line was approved by an
     interrupted earlier run. Do not ask again. Finish it with step 2.9's write + `promote-bug finish`.
2. For each draft (one at a time):

   **Hand off verification.** `progress step bug-report "Verifying <ID> (qa-triager)"`, then call the
   Agent tool with `subagent_type: qa-triager`. In the prompt, give the draft path and ask it to do
   steps 2.1–2.6 below **exactly as written**, update the draft in `qa/bugs/drafts/` in place, never
   write to `qa/bugs/verified/`, never run `scripts/progress.mjs` (you report progress, not the subagent), run `browser_close` when done, and reply **only** with this record:
   ```
   ID: <BUG-DRAFT-ID>
   Re-run: <x>/3 | not automated
   Walk-through: walked verbatim by <role> on <YYYY-MM-DD> | not UI-walked: <reason>
   Steps changed: yes (<one line why>) | no
   Reproduced: yes | no
   Confidence: <NN>% — <one-line basis>
   Evidence: <files in qa/bugs/attachments/<ID>/> | missing: <what>
   Quality fixes: <short list> | none
   ```
   Then read the updated draft and continue with step 2.7. Steps 2.1–2.6 (done by the subagent):
   1. **Re-run.** If Tracking links an automated test, run `node scripts/verify-run.mjs <file>:<line>`
      (3 repeats, no retries; does not touch `qa/execution/last-run.json`) and note x/3.
   2. **UI walk-through.** Using Playwright MCP, follow the Steps To Reproduce **verbatim** as the
      stated role (credentials via MCP secret names, e.g. `STANDARD_PASSWORD`; config via
      `node scripts/print-config.mjs`). Snapshot before each step, and follow `docs/MCP_RESILIENCE.md`
      (expired session, slow pages, dialogs).
      - Steps can't be followed as written (missing setup, wrong label, ambiguous control) → fix the
        steps from what the UI really shows, then walk them again.
      - Bug reproduces → take a fresh screenshot if the existing one is missing or outdated
        (save as the next `<ID>-N.png`).
      - Set `Steps UI walk-through: walked verbatim by <role> on <YYYY-MM-DD>`, or
        `Steps not UI-walked: <reason>` (e.g. app unreachable, destructive action on shared env).
   3. **Not reproduced** (0/3 re-runs AND walk-through doesn't show it) → do not finalise; recommend
      `/triage-failures`, leave it as a draft and lower the confidence score.
   4. **Confidence Score:** set it from the scale in `docs/WORKFLOW_GUIDE.md` ("Bug confidence scale"),
      with a one-line basis (e.g. `92%. Re-run 3/3 and UI-walked; requirement explicit`).
   5. **Evidence check** in `qa/bugs/attachments/<ID>/`: `<ID>-1.png` (+ more) and `<ID>.mp4` exist;
      convert a `.webm` if needed (`node scripts/convert-videos.mjs <file.webm> --out <dir>`, then
      rename to `<ID>.mp4`). The Attachment(s) section lists only files that exist.
   6. **Quality check:** title is one sentence (what/when/who); **Severity** is one of
      `S1 - Critical`/`S2 - High`/`S3 - Medium`/`S4 - Low` and matches the Tracking severity rationale;
      step 1 is the URL and later steps use UI names only (no URL paths/API calls); observed/expected
      use simple sentences with exact labels and no REQ/TC/run IDs; Tracking is complete; no
      credentials, tokens or personal data anywhere.
   Steps 2.7–2.9 (done by you, inline). If the record says `Reproduced: no`, skip the gate: keep it as
   a draft and recommend `/triage-failures`.
   7. `node scripts/progress.mjs wait bug-report "Awaiting QA approval for <ID>"`
   8. **⚠️ HITL GATE:** show the user the Bug Title, severity, confidence score, walk-through result,
      re-run result and evidence list, then ask with AskUserQuestion:
      *Approve as verified / Edit first (tell me what) / Reject (not a bug) / Keep as draft*.
      Right after the answer run `node scripts/progress.mjs step bug-report "<answer> — <ID>"`.
   9. **Approve** → three resumable steps (never rename or delete files by hand):
      1. Choose the file-name suffix `<module>-<slug>`: `<module>` = lower-case area code of the linked
         TC/REQ (e.g. `rtl`, `rbac`, `su`), `<slug>` = 2-3 lower-case words naming the defect (e.g.
         `role-bypass`). Run `node scripts/qa-files.mjs promote-bug prepare <BUG-DRAFT-ID> --by "<QA name>" --name <module>-<slug>`; it picks the next
         `BUG-<NNN>` and copies the attachments to `qa/bugs/attachments/BUG-<NNN>/` with renamed files. It
         rewrites the draft in place (IDs and paths, `Verification status: Verified by …`, plus a
         `Promoted from:` line).
      2. Read the rewritten draft and write it unchanged to `qa/bugs/verified/BUG-<NNN>-<module>-<slug>.md` (path printed by prepare) with the
         Write tool (Claude Code will prompt for permission on this folder; that second gate is expected).
      3. `node scripts/qa-files.mjs promote-bug finish <BUG-DRAFT-ID>` deletes the draft and the old
         attachments folder only after it finds the verified report.
      **Reject** → move the content to `qa/observations/observations-log.md` if it is a UX
      observation. Then `node scripts/qa-files.mjs discard qa/bugs/drafts/<ID>.md --with-attachments`,
      and log the decision in the execution log.
3. `node scripts/progress.mjs done bug-report "<v> verified, <k> kept as draft, <r> rejected"`.
   On an unrecoverable error: `node scripts/progress.mjs fail bug-report "<reason>"`.

## Return
For each verified bug: path, Bug Title, confidence score, and the attachment files to upload. Remind
the user that the reports are **ready to paste into JIRA**: paste everything above the `Internal tracking`
marker into the issue and attach the files. The Tracking section stays in the repo. No API calls are made.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
