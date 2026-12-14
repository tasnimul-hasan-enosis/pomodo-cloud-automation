---
name: create-test-cases
description: Stage 2 — generates structured, traceable test cases from a requirement analysis using the editable test-case template (grouped format, one Markdown file per requirement document in qa/test-cases/), then exports CSV. Use after analyze-requirements, or when new scenarios need test cases. Asks before overwriting existing test cases.
argument-hint: "[qa/analysis/<file>.analysis.md]  (default: analyses without test cases)"
model: sonnet
effort: medium
allowed-tools: Read, Glob, Grep, Write, Edit, AskUserQuestion, Bash(node scripts/*), Bash(npm run tc:export*)
---

# Create Test Cases

Target: `$ARGUMENTS` (default: every `qa/analysis/*.analysis.md` with no matching `qa/test-cases/` file).

## Steps
1. `node scripts/progress.mjs start test-cases "Generating test cases"`
2. Read `templates/test-case.template.md` — follow its **parsing contract, ID rules and field rules**
   exactly (`## Group NN - Name` + Source/Group precondition paragraph, `### NN-AREA-SUB-NN - Title`,
   optional callouts, 6-row `| Field | Value |` table (Role, Environment, Precondition, Requirements, Priority, Tags), `| # | Steps | Expected result |` table).
3. For each analysis (`node scripts/progress.mjs step test-cases "<document>"`):
   1. **Groups:** one group per feature / requirement section, each covering one AREA-SUB
      (e.g. `Group 01 - Module administration` → `01-ADM-MOD-NN`). Fill `Source:` with the
      requirement file and section, and `Group precondition:` with the state shared by all its TCs.
   2. Create one TC per scenario (functional, negative, edge, and implicit checklist scenarios).
      Merge trivially similar scenarios; split scenarios that verify more than one outcome.
      Titles are short and action-oriented ("Enable the module").
   3. **Requirements:** fill it for every TC — every REQ-ID in the analysis must be covered by ≥1 TC.
      List any uncovered REQ-ID at the end of your summary.
   3a. **Grid standards:** read `qa/standards/grid-register.md` (the analysis points at it; `REQ-GRID-001/002` are inherited, so they
      are not in the analysis). For every grid on the pages in scope create **one sort test case per grid**, titled
      `<Grid> columns sort and toggle`, with `REQ-GRID-001` in the Requirements row next to the page's own REQ-ID. Steps: read the
      current order → click the header → expect the opposite order → click again (list each sortable column with its type, and
      each non-sortable column as "header has no sort link"). Make sure an empty-result test case carries `REQ-GRID-002`
      (a new one, or add the REQ-ID to the existing no-match TC through the proposed-file gate in step 5, never in place).
      Fill `Sort TC` / `Empty TC` in the register and set the status to `covered`; a grid without enough data is `blocked` with a note.
      `/sync-test-cases` applies register edits that depend on a proposal.
   4. **Role:** display name plus the role key from `node scripts/print-config.mjs`, e.g.
      `Tech User (`admin`, credentials from `.env`)`. **Environment:** `` `BASE_URL` ``.
      **Precondition:** starting state plus a restore note when the TC changes shared data.
   5. **Tags:** `@regression` on all, `@smoke` on the 1–3 most critical happy paths per group, and
      `@<area>` (lower-case AREA). These map 1:1 to Playwright `--grep` groups.
   6. **Steps:** concrete and observable, exact UI labels in **bold**, test data written inline
      (there is no Test Data column). Expected results must be verifiable (exact text where the
      requirement specifies it). Do **not** invent UI labels — use the requirement wording and mark
      unknown labels as `[label TBD — verify in exploration]`.
   7. **Callouts** (blockquote right under the heading, only when needed):
      - depends on an open question → `> Clarification needed: Q-NNN — <question>`
      - needs human judgement (visual design, real emails/SMS, CAPTCHA) → `> Manual only: <reason>`
      Every other TC will be automated by `write-automation`.
4. File name: one file per requirement document — `qa/test-cases/<doc-kebab>.test-cases.md`
   (e.g. `qa/requirements/Admin Portal SRS.docx` → `admin-portal-srs.test-cases.md`). H1 =
   `# <Application name> test cases`, followed by the `Source analysis · Last synced · Owner` line.
   IDs must be unique across all files: check existing `*.test-cases.md` before choosing AREA-SUB codes.
5. **⚠️ HITL GATE — existing files:** if the target file already exists, do NOT overwrite it. Keep
   every existing ID unchanged (append new groups/TCs at the end; retire removed TCs per CLAUDE.md "Retiring test cases": during initial setup delete the
   section and leave the ID as a gap; after baselining add `> Deprecated YYYY-MM-DD: <reason>`).
   Write `qa/test-cases/<doc-kebab>.test-cases.proposed.md` instead, run
   `node scripts/progress.mjs wait test-cases "Approval needed: overwrite <file>?"`, show the user a
   summary of added/changed/removed TCs, and ask with AskUserQuestion:
   *Apply / Keep existing / Let me review the .proposed.md file first*. Right after the answer run
   `node scripts/progress.mjs step test-cases "<answer> — <file>"` so the dashboard leaves the
   waiting state.
   - **Apply** → replace the file with the Write tool (Claude Code will also show a permission prompt for
     `qa/test-cases/**`), then `node scripts/qa-files.mjs discard <proposal path>`.
   - **Keep existing** → `node scripts/qa-files.mjs discard <proposal path>`.
   - **Review first** → keep the proposal. `/sync-test-cases` can apply it later.
6. Run `npm run tc:export` (it also checks the grid register: clear every `[grid]` warning for the pages in scope) to refresh `qa/test-cases/_export/test-cases.csv` and the traceability matrix.
   Fix every `⚠` warning and any duplicate-ID error it prints before finishing.
7. `node scripts/progress.mjs done test-cases "<n> test cases in <m> files"`
   On an unrecoverable error: `node scripts/progress.mjs fail test-cases "<reason>"`.

## Return
Counts per file and group, uncovered REQ-IDs (should be none), TCs marked Clarification needed or Manual only,
and next step: `/explore-live-app` once the app is deployed (otherwise review the TCs with the team).

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
