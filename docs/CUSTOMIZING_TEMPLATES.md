# Customizing Templates & Checklists

All team standards are plain Markdown files. Edit them and the skills follow your version automatically.

| File | Controls | Safe to change | Keep intact |
|---|---|---|---|
| `templates/requirement-analysis.template.md` | Analysis layout | Sections, columns, wording | `REQ-<AREA>-<NNN>` IDs, the Ambiguities section |
| `templates/test-case.template.md` | Test-case format | Extra metadata rows, tag rules, wording | `## Group NN - Name` + `Source: … Group precondition: …` paragraph, `### NN-AREA-SUB-NN - Title` heading, callout prefixes (`Clarification needed`, `Manual only`, `Deprecated`), `\| Field \| Value \|` header with the `Role`, `Precondition`, `Requirements` and `Tags` rows, and the `\| # \| Steps \| Expected result \|` header (needed for CSV export and automation) |
| `templates/bug-report.template.md` | Bug report layout (reporter-facing + internal Tracking) | Reporter-facing sections and wording, Test Environment fields, severity scale, Tracking lines | The `<!-- Internal tracking … -->` marker (separates what gets pasted into JIRA), and the `Verification status:` and `Confidence Score:` Tracking lines (drive draft → verified) |
| `templates/observation.template.md` | Observation entries | Categories, impact scale | `OBS-<NNN>` IDs |
| `templates/execution-log-entry.template.md` | Triage notes | Columns | Classification labels (used by `triage-failures`) |
| `checklists/web-app-coverage-checklist.md` | Implicit behaviours checked during analysis & exploration | Add/remove items for your domain (e.g. payments, PII) | Item IDs (`A1`, `B3`…) once referenced |

## Examples
- **Extra bug fields:** add a bullet under **Test Environment** (e.g. `- **Device:** …`) for fields
  reporters should see, or under **Tracking** (e.g. `- Sprint:`) for internal-only fields.
- **Test-management export columns:** add metadata rows to the test-case template, then list them in
  `META_FIELDS` at the top of `scripts/export-test-cases-csv.mjs`.
- **Domain checklist:** add a section such as `## K. Payments` with `K1 … K5` items.
  The analysis skill cross-checks every applicable item.

## Starting a new project from this framework
1. Copy or clone the repo, then clear `qa/` (keep the READMEs and `.gitkeep` files).
2. Remove `tests/features/*`, and any app-specific pages and components you don't need.
3. Keep `templates/` and `checklists/` — they are your team's reusable assets.
