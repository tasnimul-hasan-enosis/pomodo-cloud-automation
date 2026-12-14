---
name: export-test-cases
description: Utility — exports Markdown test cases to CSV (and a REQ→TC traceability matrix) for importing into Xray, Zephyr Scale, TestRail, Azure Test Plans or Excel. Use when the user asks to export, import, or share test cases as a spreadsheet.
argument-hint: "[--flat-steps]"
model: haiku
allowed-tools: Read, Bash(npm run tc:export*), Bash(node scripts/*)
---

# Export Test Cases

1. Run `npm run tc:export -- $ARGUMENTS`
   - default: one row per test case (steps joined in one cell) — good for Excel / TestRail.
   - `--flat-steps`: one row per step — the format Xray and Zephyr Scale CSV importers expect.
2. Report the output files:
   - `qa/test-cases/_export/test-cases.csv`
   - `qa/test-cases/_export/traceability-matrix.csv`
3. If the script reports 0 test cases, explain the expected heading format
   (`### <NN>-<AREA>-<SUB>-<NN> - Title` inside a `## Group <NN> - Name` section of a
   `qa/test-cases/*.test-cases.md` file — see `templates/test-case.template.md`). If it prints `⚠` warnings
   or a duplicate-ID error, report them to the user.
4. Flag any requirement in the analyses (`qa/analysis/`) that does not appear in the traceability matrix.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
