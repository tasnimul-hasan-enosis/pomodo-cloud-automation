---
name: analyze-requirements
description: Stage 1 — reads client requirement documents (.md, .txt, .docx) from qa/requirements/, extracts testable functional, negative and edge-case scenarios with REQ-IDs, cross-checks the web application coverage checklist, and flags ambiguities and missing details. Use when new or updated requirement documents are added.
argument-hint: "[path/to/requirement-file]  (default: all unanalysed docs)"
context: fork
agent: qa-analyst
background: false
allowed-tools: Read, Glob, Grep, Write, Edit, Bash(node scripts/*), Bash(npm run docs:convert*)
---

# Analyze Requirements

You are running as an isolated task. Everything you need is in this file and the repository.
Target: `$ARGUMENTS` (if empty → every document in `qa/requirements/` without a matching analysis).

## Steps
1. **Track progress:** `node scripts/progress.mjs start requirements "Reading requirement documents"`
2. **Collect inputs**
   - `.docx` files → run `npm run docs:convert` (writes `qa/requirements/_converted/<name>.md`) and
     analyse the converted Markdown.
   - `.md` / `.txt` → read directly. Ignore `qa/requirements/README.md` and folders starting with
     `_` (except `_converted/`). `_examples/` is only analysed if the user names it explicitly.
   - Skip documents whose `qa/analysis/<name>.analysis.md` is newer than the source, unless the user named the file explicitly.
3. **Read the template** `templates/requirement-analysis.template.md` and the checklist
   `checklists/web-app-coverage-checklist.md`.
4. **For each document** (`node scripts/progress.mjs step requirements "Analysing <file>"`):
   1. Pick a short upper-case AREA code per feature (e.g. AUTH, CART, PROFILE). Reuse codes already
      used in `qa/analysis/` for the same feature.
   2. Build the **Requirements Inventory**: one row per atomic, testable requirement, `REQ-<AREA>-<NNN>`,
      with the source section reference.
   3. Derive scenarios: **functional** (happy path), **negative** (invalid input, unauthorised role,
      failure responses), **edge/boundary** (limits, empty, max length, concurrency, timezones).
   4. **Checklist cross-check:** for every checklist item relevant to this feature, record whether the
      requirement covers it; if not, add a scenario (marked "implicit") and/or a question.
   4a. **App-wide standards:** column sorting and empty-grid messages are inherited from `qa/standards/grid-standards.md`
      (`REQ-GRID-001/002`). Do not create REQ-IDs for them. In section 4 write "Inherited: REQ-GRID-001/002" for each grid the
      document mentions or implies, and raise a `Q-NNN` when the document contradicts a standard.
   5. **Ambiguities:** list every vague term ("fast", "user-friendly", "etc."), missing rule
      (error messages, limits, permissions per role), contradiction, or undefined state as `Q-NNN`
      with the risk and any working assumption.
   6. Set **Overall readiness** (🟢/🟡/🔴).
5. **Write** `qa/analysis/<source-name>.analysis.md` following the template exactly.
6. **Finish:** `node scripts/progress.mjs done requirements "<n> requirements, <m> scenarios, <q> open questions"`
   On any unrecoverable error: `node scripts/progress.mjs fail requirements "<reason>"`.

> **Turn-limit fallback:** if this forked subagent hits its turn limit or exits before closing `progress.mjs`,
> the **parent session MUST** complete the remaining steps directly and then run
> `node scripts/progress.mjs done requirements "<summary>"` (or `fail requirements "<reason>"`). Never leave `requirements` `running`.

## Return to the caller
A short summary: files analysed, counts (requirements / scenarios by type / open questions),
the top 3 highest-risk ambiguities, and the recommended next step: `/create-test-cases`.

## Guardrails
- Never edit anything in `qa/requirements/` (except the generated `_converted/` folder).
- Never invent acceptance criteria — unclear means a question, not an assumption presented as fact.
- Never read `.env` or `.auth/`.

Final response rule: end every response with a concise summary (≤12 bullet lines): status, changed files, blockers, next decision.
