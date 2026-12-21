**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.108`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Reports: "Product Sales By Date" fails with "Unexpected error occurred while generating report" when the Item Description filter contains HTML-like text such as <script> or <b>

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as the Tech User of Cake & Wedding Cottage with valid credentials
3. Click **Reports** in the navbar, expand **Sales Reports** and open **Product Sales By Date**
4. Expand **Product Sales By Date Report - Filter Options**
5. In **Item Description** type `<script>alert(1)</script>`
6. Click **Show Report**
7. Wait about 10 seconds and observe the page
8. Repeat steps 4–7 with `<b>x</b>`, then with `O'Brien & Sons`

**Observed Behavior:**

The toast "Unexpected error occurred while generating report." appears and no report is shown. The server answers HTTP 200 with `Success: false` and the message "Unexpected error occurred while generating Product Sales by Date Report." `<b>x</b>` fails the same way. No script runs (no alert dialog appears). Text without angle brackets (`plain`, `O'Brien & Sons`) generates the report normally.

**Expected Behavior:**

Special characters in a free-text parameter are accepted and escaped: the report is generated (an empty report if nothing matches), the text is never executed, and no error is shown.

**Attachment(s):**

Screenshot(s): `./BUG-DRAFT-019-1.png` (failed automated run: error toast after Show Report with `<script>alert(1)</script>`)

Video(s): `./BUG-DRAFT-019.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-RPT-015 — qa/analysis/reports.analysis.md (running a report with valid parameters; edge cases are TC-defined); expected "escaped in the output, no script runs, no error" from TC 03-RPT-EXE-12.
- Linked test case / run: 03-RPT-EXE-12 `tests/features/reports/execution.spec.ts:58` · verify run 2026-12-21 (`node scripts/verify-run.mjs …execution.spec.ts --repeat 3`): failed 3/3 at "no error for markup text" · suite runs RUN-20261221T084115 and RUN-20261221T084808 (`--grep @rpt`): failed · live reproduction 2026-12-21 (Playwright MCP, tech_user): `<script>alert(1)</script>` and `<b>x</b>` fail, `plain` and `O'Brien & Sons` succeed. Not a test-vs-app mismatch: the TC states "no error". Only Product Sales By Date was exercised; other reports with a free-text parameter may share the cause (likely ASP.NET request validation on `<` followed by a letter, caught by the generic handler).
- Environment and build: qa · https://qa.pomodocloud.com · build Unknown · Google Chrome 159.0.8154.108 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: the report cannot be run with such text, but a clear generic error is shown, no data is lost or exposed, and the workaround is to avoid angle brackets; no script execution observed.
- Confidence Score: 95%. Reproduced by two independent sources — live exploration (Playwright MCP, 2 markup variants) and the automated test (3/3 verify, 2 suite runs) — with screenshot and video; one role (Tech User), one report (Product Sales By Date).
- Steps UI walk-through: steps 1–8 walked live on 2026-12-21 via Playwright MCP (tech_user).
- Verification status: Draft
