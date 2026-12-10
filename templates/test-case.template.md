# {{Application / Project Name}} test cases

Source analysis: `qa/analysis/{{doc}}.analysis.md` · Last synced with live app: never · Owner: {{QA name}}

<!--
  TEMPLATE — used by the create-test-cases and sync-test-cases skills.
  One file per requirement document: qa/test-cases/<doc-kebab>.test-cases.md

  PARSING CONTRACT (needed for `npm run tc:export` → CSV + traceability matrix):
    * Groups:      ## Group <NN> - <Group name>
                   followed by one paragraph: Source: `<file>`, <section>. Group precondition: <text>.
    * Test cases:  ### <NN>-<AREA>-<SUB>-<NN> - <Title>
    * Callouts (optional, blockquotes right under the heading):
                   > Clarification needed: …        (blocked → not automated yet)
                   > Revised YYYY-MM-DD per review: … (history note)
                   > Manual only: <reason>           (never automated)
                   > Deprecated YYYY-MM-DD: <reason> (retired after baselining → not automated, ID never reused)
    * Metadata table with header | Field | Value | and the rows
                   Role, Environment, Precondition, Requirements, Priority, Tags
    * Steps table with header | # | Steps | Expected result |
  You may add metadata ROWS (list them in META_FIELDS in scripts/export-test-cases-csv.mjs to export
  them); keep the headings, callout prefixes and table headers intact.

  ID RULES (IDs are referenced by specs, bugs and the traceability matrix — they must never change):
    * <NN> group serial = the group number (Group 01 → 01-…). <AREA> = the REQ area (REQ-ADM-… → ADM).
      <SUB> = 2–4 letter sub-feature code. Last <NN> = sequence inside the group (01, 02 …).
    * One group = one AREA-SUB. New groups and new test cases are appended at the end.
    * Never renumber or reuse an ID. Retiring: during initial framework setup delete the section (the ID stays a
      gap); after baselining use a `> Deprecated …` callout instead (CLAUDE.md "Retiring test cases").
    * Group 00 is reserved for the framework's own smoke tests (00-SMK-APP-NN).

  FIELD RULES:
    Role:         <Display name> (`<role-key from TEST_ROLES>`, credentials from `.env`) — never values.
    Environment:  `BASE_URL` (optionally + a path) — never a real URL.
    Precondition: starting state, plus any cleanup/restore rule (e.g. "Restore: disable it again").
    Requirements: one or more REQ-IDs, comma-separated (drives the traceability matrix).
    Priority:     P0 (release-blocking, run on every build) · P1 (core flow) · P2 (secondary) · P3 (low / cosmetic).
    Tags:         @regression on all, @smoke on the 1–3 most critical happy paths per group,
                  @<area> in lower case (map 1:1 to Playwright --grep tags).
    Steps:        exact UI labels in **bold**, test data written inline (e.g. enter `QA Org 01`).
-->

## Group 01 - {{Group Name}}

Source: `{{Requirement File}}`, {{Section}}. Group precondition: {{Shared precondition}}.

### 01-AREA-SUB-01 - {{Short, action-oriented title}}

> Clarification needed: {{optional — remove if not needed}}

| Field | Value |
| --- | --- |
| Role | {{Role name}} (`{{role-key}}`, credentials from `.env`) |
| Environment | `BASE_URL` |
| Precondition | {{Starting state and any restore rule}} |
| Requirements | REQ-AREA-001 |
| Priority | P1 |
| Tags | @regression @{{area}} |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as {{Role}} and navigate to **{{Menu → Screen}}**. | The **{{Screen}}** page opens. |
| 2 | {{Exact UI action with inline test data}}. | {{Clear, observable result}}. |
