# `qa/` — QA artifacts for the application under test

Everything the workflow produces for **your** project lives here. The framework code
(`src/`, `.claude/`, `templates/`) stays generic; this folder is project-specific.

| Folder | What goes here | Written by |
|---|---|---|
| `automation-plan.md` | Pomodo Cloud automation plan: config, roles/retailers, phased roadmap (approval gate before test cases) | Planning session |
| `known-defects.md` | Defects that current automated tests expose (not bug reports), with status Confirmed / Needs reproduction | Run review |
| `requirements/` | **You drop client docs here** (`.md`, `.txt`, `.docx`). `_converted/` = auto docx→md | You / `npm run docs:convert` |
| `standards/` | App-wide UI standards (`grid-standards.md`) and `grid-register.md`, see [standards/README.md](standards/README.md) | QA team; exploration and test-case skills update the register |
| `analysis/` | `<doc>.analysis.md` — REQ-IDs, scenarios, ambiguities | `/analyze-requirements` |
| `test-cases/` | `<doc>.test-cases.md` (one per requirement doc) + `*.proposed.md` (pending approval) + `_export/*.csv` | `/create-test-cases`, `/sync-test-cases` |
| `exploration/` | `<page>.locators.md` (verified locators), `drift-report-<date>.md`, `screenshots/` | `/explore-live-app` |
| `observations/` | `observations-log.md` — UX / improvement findings (not bugs) | `/explore-live-app` |
| `execution/` | `execution-log.md` (history + triage), `last-run.json` (latest failures), `tc-results.json` (latest result per test case), `traceability-matrix.md` (**generated**, never edit) | test reporter, `/triage-failures`, `npm run tc:export` |
| `bugs/drafts/<TC>__BUG-DRAFT-NNN-<module>-<slug>/` | `BUG-DRAFT-NNN.md` (**unverified**, never filed) + its evidence: `BUG-DRAFT-NNN-1.png`, `BUG-DRAFT-NNN.mp4`, optional redacted `…-request-response.txt` | `/triage-failures`, `/draft-bug-report` |
| `bugs/verified/<TC>__BUG-NNN-<module>-<slug>/` | `BUG-NNN.md` — approved by a QA engineer, ready to paste into JIRA — plus `BUG-NNN-1.png`, `BUG-NNN.mp4` … in the same folder (`<TC>` = primary test case ID or `NO-TC`) | `/finalize-bug-report` |

Starting a new project from this framework? Clear this folder's contents (keep the
`.gitkeep` files and this README) and drop in the new requirement documents.
