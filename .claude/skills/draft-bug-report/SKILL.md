---
name: draft-bug-report
description: Stage 8a — creates or completes a DRAFT bug report from a suspected defect (exploration drift report, manual finding, or a triage draft) using the team bug template (reporter-facing section + internal Tracking), with screenshot + MP4 evidence collected. Drafts are unverified and are never submitted. Use when the user describes a bug or a suspected defect needs writing up.
argument-hint: "[short description | BUG-DRAFT-ID | path to drift report]"
model: haiku
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(node scripts/*), Bash(npm run videos:convert*)
---

# Draft Bug Report

Input: `$ARGUMENTS` — a description from the user, an existing `BUG-DRAFT-<NNN>` to complete, or
"Suspected defects" from the latest `qa/exploration/drift-report-*.md`.

## Steps
1. `node scripts/progress.mjs start bug-report "Drafting bug report"`
2. Read `templates/bug-report.template.md` — its header comment holds the writing rules; follow them.
3. Collect facts (never guess them):
   - `node scripts/print-config.mjs` → Environment (`ENV_NAME`) and Application URL (`BASE_URL`).
   - `node scripts/env-info.mjs` → Browser & Version (always Google Chrome — the Playwright MCP browser
     used to walk the steps), OS and Viewport.
   - Placeholders in the template are `[square brackets]`; replace every one. Never leave text in
     `<angle brackets>` in a report — Markdown preview hides it as an HTML tag.
   - Build / Release Version: from the evidence, the test output or the user; otherwise `Unknown`.
4. Check `qa/bugs/drafts/*/` and `qa/bugs/verified/*/` for a **duplicate** (same screen + same symptom).
   If found, add the new information to that report's folder instead of creating another.
5. Pick the ID and folder: the next free `BUG-DRAFT-<NNN>` (3 digits) — one more than the highest
   `BUG-DRAFT-NNN` among the folders in `qa/bugs/drafts/` (never reuse a number; auto-select it, do not ask).
   Create the self-contained bug folder `qa/bugs/drafts/<PRIMARY-TC-ID>__BUG-DRAFT-<NNN>-<module>-<slug>/`:
   `<PRIMARY-TC-ID>` = the main linked test case (e.g. `03-RTL-SEL-13`), or `NO-TC` when there is none;
   `<module>` = lower-case area code (`rtl`, `su`, `cus`…); `<slug>` = 2-3 lower-case words naming the defect.
   List every other affected TC ID in Tracking → `Linked test case / run:`.
6. Fill the **reporter-facing** section:
   - **Bug Title:** one plain sentence — what fails, when/where, for which role. No blame, no
     "doesn't work", no IDs.
   - **Severity:** `S1 - Critical` / `S2 - High` / `S3 - Medium` / `S4 - Low` — criteria in the
     template's header comment. Set it once here; Tracking only explains *why* (never repeats the level).
   - **Steps To Reproduce:** step 1 = the Application URL; step 2 = login as the role. Then name
     modules, screens and controls exactly as the UI labels them — never URL paths, API calls or
     selectors. Add a setup step for any data/state the bug needs that may not exist. End with
     "Observe <screen>". Adjust the number of steps to the bug; keep each step one action.
   - **Observed / Expected Behavior:** short simple sentences; copy labels, messages and counts
     exactly from the screenshot/error. No spec sections, TC-IDs or run IDs. Do not invent
     eligibility or business rules — if the requirement is silent, say what the user reasonably
     expects and record the gap in Tracking.
   - **Attachment(s):** real files only, referenced with **relative paths** (`./BUG-DRAFT-<NNN>-1.png`, see
     step 7). Missing evidence → write `None captured — <reason>`.
7. **Evidence** goes **inside the bug folder** (never `qa/bugs/attachments/`, which no longer exists), named with the bug ID:
   - Screenshots → `<BUG-DRAFT-ID>-1.png`, `-2.png` … (copy from `test-results/` or
     `qa/exploration/screenshots/`).
   - Video → `<BUG-DRAFT-ID>.mp4`. If only a `.webm` exists, run
     `node scripts/convert-videos.mjs <file.webm> --out <bug folder>` and rename the
     result to `<BUG-DRAFT-ID>.mp4`.
   - Optional failing request/response → `<BUG-DRAFT-ID>-request-response.txt`, **redacted**: no cookies,
     tokens, passwords or personal data (never a HAR or raw dump). Never copy a Playwright trace into the
     folder — traces hold cookies/login traffic and block promotion (`*trace*.zip` is git-ignored).
8. Fill **Tracking** (below the `Internal tracking` marker): requirement source (REQ-IDs + document
   section), linked test case / run (primary TC-ID first, then all other affected TC-IDs, spec:line, RUN-ID),
   environment and build, severity rationale (why the **Severity** set in step 6 fits), a Confidence Score
   per the 4-band rubric in `docs/WORKFLOW_GUIDE.md` ("Bug confidence scale") plus a one-line justification, the Steps UI walk-through line (usually
   `Steps not UI-walked: drafted from <source>` at this stage), and `Verification status: Draft`.
9. Remove the template's guidance comments (keep the `Internal tracking` marker line) and save as
   `<bug folder>/BUG-DRAFT-<NNN>.md`.
10. `node scripts/progress.mjs done bug-report "Draft <ID> ready for verification"`.
    On an unrecoverable error: `node scripts/progress.mjs fail bug-report "<reason>"`. A half-written draft
    stays in its folder under `qa/bugs/drafts/`. Re-running with its ID completes it (step 4 finds it as a duplicate).

## Return
The draft folder + file path, the Bug Title, severity, confidence score, missing evidence, and next step:
`/finalize-bug-report <ID>`. Never mark a draft as verified, and never write into `qa/bugs/verified/`.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
