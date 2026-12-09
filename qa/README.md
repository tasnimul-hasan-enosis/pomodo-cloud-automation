# `qa/` — QA artifacts for the application under test

Everything the workflow produces for **your** project lives here. The framework code
(`src/`, `.claude/`, `templates/`) stays generic; this folder is project-specific.

| Folder | What goes here | Written by |
|---|---|---|
| `automation-plan.md` | Pomodo Cloud automation plan: config, roles/retailers, phased roadmap (approval gate before test cases) | Planning session |
| `known-defects.md` | Defects that current automated tests expose (not bug reports), with status Confirmed / Needs reproduction | Run review |
| `requirements/` | **You drop client docs here** (`.md`, `.txt`, `.docx`). `_converted/` = auto docx→md | You / `npm run docs:convert` |
| `analysis/` | `<doc>.analysis.md` — REQ-IDs, scenarios, ambiguities | `/analyze-requirements` |
| `test-cases/` | `<doc>.test-cases.md` (one per requirement doc) + `*.proposed.md` (pending approval) + `_export/*.csv` | `/create-test-cases`, `/sync-test-cases` |
| `exploration/` | `<page>.locators.md` (verified locators), `drift-report-<date>.md`, `screenshots/` | `/explore-live-app` |
| `observations/` | `observations-log.md` — UX / improvement findings (not bugs) | `/explore-live-app` |
| `execution/` | `execution-log.md` (history + triage), `last-run.json` (latest failures) | test reporter, `/triage-failures` |
| `bugs/drafts/` | `BUG-DRAFT-NNN.md` — **unverified**, never filed | `/triage-failures`, `/draft-bug-report` |
| `bugs/verified/` | `BUG-NNN.md` — approved by a QA engineer, ready to paste into JIRA | `/finalize-bug-report` |
| `bugs/attachments/<BUG-ID>/` | `<BUG-ID>-1.png` (…`-2.png`), `<BUG-ID>.mp4`, `<BUG-ID>-trace.zip` — renamed with the folder when a draft is verified | triage / bug skills |

Starting a new project from this framework? Clear this folder's contents (keep the
`.gitkeep` files and this README) and drop in the new requirement documents.
