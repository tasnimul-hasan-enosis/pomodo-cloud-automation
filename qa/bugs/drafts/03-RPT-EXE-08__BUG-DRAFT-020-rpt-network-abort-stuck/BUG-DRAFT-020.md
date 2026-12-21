**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.108`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Reports: "Product Sales By Date" shows no error and leaves Show Report disabled when the report request cannot reach the server

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as the Tech User of Cake & Wedding Cottage with valid credentials
3. Click **Reports** in the navbar, expand **Sales Reports** and open **Product Sales By Date**
4. Cut the connection for the report request (for example, block the request to `Report/ProductSalesByDateReport` in the browser developer tools, or go offline)
5. Click **Show Report**
6. Wait about 15 seconds and observe the page
7. Restore the connection and observe **Show Report** again

**Observed Behavior:**

The "Generating report..." message appears for a few seconds and then disappears. No error message is shown and no report appears. **Show Report** stays greyed out and cannot be clicked, even after the connection is restored. The user cannot run a report again until the page is reloaded.

By comparison, when the server answers but reports a failure, the page shows "Unexpected error occurred while generating report."

**Expected Behavior:**

When the request cannot reach the server, a friendly error message is shown, the progress message is cleared and **Show Report** is enabled again so the report can be run once the connection is back.

**Attachment(s):**

Screenshot(s): `./BUG-DRAFT-020-1.png` (failed automated run: no error message after the aborted request)

Video(s): `./BUG-DRAFT-020.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-RPT-015 — qa/analysis/reports.analysis.md (running a report; failure handling is TC-defined); expected "friendly error is shown; no stuck spinner; the UI is recoverable" from TC 03-RPT-EXE-08.
- Linked test case / run: 03-RPT-EXE-08 `tests/features/reports/execution.spec.ts:19` · verify run 2026-12-21 (`node scripts/verify-run.mjs …execution.spec.ts --repeat 3`): failed 3/3 waiting for a friendly error · suite runs RUN-20261221T084115 and RUN-20261221T084808 (`--grep @rpt`): failed · live reproduction 2026-12-21 (Playwright MCP, request aborted: toast gone after ~5 s, no error, Show Report still disabled at 15 s). Same defect pattern as BUG-DRAFT-018 (Inventory → Products search) on a different page; the page's `activelyFetching` flag (Show Report `disabled` binding) is probably cleared only when a response arrives. Kept as a separate bug because the page and fix are different; consider linking both when filing.
- Environment and build: qa · https://qa.pomodocloud.com · build Unknown · Google Chrome 159.0.8154.108 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: the user is stuck on the page with no feedback, but a reload restores Show Report (workaround); no data is lost. Real network drops are less common than server errors.
- Confidence Score: 95%. Reproduced by two independent sources — live exploration (Playwright MCP, request aborted) and the automated test (3/3 verify, 2 suite runs) — with screenshot and video; one role (Tech User); failure simulated by aborting the request, not a real outage.
- Steps UI walk-through: steps 4–7 walked on 2026-12-21 via request blocking in Playwright MCP (tech_user); a real offline switch was not tried.
- Verification status: Draft
