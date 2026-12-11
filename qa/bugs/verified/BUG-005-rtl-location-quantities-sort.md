**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (home page footer, checked 2026-12-11)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Master Retailer sees Location Quantities rows out of order after the first click on the Item Code and Description column headers

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Click **Login**, sign in as the Master Retailer with valid credentials and click **Log in**
3. On **Select a Company**, click **Select** in the **Distribu-HQ** row
4. Click **Inventory** → **Location Quantities**
5. Click **Search** (leave every filter empty) and wait until the **Product Search** grid shows rows (each request takes about 20-25 seconds)
6. Click the **Item Code** column header once and wait for the grid to reload
7. Observe the order of the **Item Code** values on the first page
8. Click the **Item Code** column header a second time, wait for the grid to reload and observe the order again
9. Repeat steps 6-8 with the **Description** column header

**Observed Behavior:**

After the first click on **Item Code**, the header shows the ascending sort icon, but the rows are not in ascending order. The first page reads: 150399, 272327, 433PXT895, 5001B, ALP430-F, GJO60465, 021802021413, 054H-BLK, 054H-MC, 07909. That is two separate ascending runs, not one. The state does not change after waiting two minutes. The second click (descending) sorts correctly. **Description** behaves the same way: after the first click the first page starts with "3.25 oz Souffle Cups…" and runs to "Mint Flavored Wrapped Toothpicks", then starts again at "5 oz. Black Plastic Ladle…" and "#2 Kraft paper bag…".

**Expected Behavior:**

The first click on a column header sorts all rows in one ascending order, the same as the icon says. The second click flips them to descending order. The other grids in the application do this.

**Attachment(s):**

Screenshot(s): `qa/bugs/attachments/BUG-005/BUG-005-1.png`, `qa/bugs/attachments/BUG-005/BUG-005-2.png` (full first page after the first **Item Code** click)

Video(s): `qa/bugs/attachments/BUG-005/BUG-005.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-GRID-001 (clauses a-b: a header click sorts the whole result and flips to the opposite order) — qa/standards/grid-standards.md; grid GRID-RTL-02 in qa/standards/grid-register.md. No product requirement document states the sort rule; expected behaviour from the app-wide standard decided with the team on 2026-12-11.
- Linked test case / run: 04-RTL-MST-08 · `tests/features/multi-retailer/master-retailer-scope.spec.ts:74` · verify run 2026-12-11 (3 passed, 1 failed; "icon asc but rows are unsorted", 120 s poll) · finalize re-run 2026-12-11: 3/3 failed (repeat 3, 1 worker, no retries; same error on the first "Item Code" click; qa/execution/verify/last-verify.json; the 3 passes are the setup project) · trace `qa/bugs/attachments/BUG-005/BUG-005-trace.zip`. Same result in two earlier audit runs on 2026-12-11. The video is of the failing test run (about 3.5 minutes).
- Environment and build: qa · https://qa.pomodocloud.com · 1.0.7.1 · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: the data is complete but a sort ascending gives a misleading order; descending works, so users can sort descending and read it in reverse. Pages with this column are large, so users may not notice.
- Confidence Score: 90%. Re-run 3/3 and UI-walked verbatim (Item Code and Description both wrong on the first click, stable for over 60 s); expected behaviour written in the team standard REQ-GRID-001, not in a product document.
- Steps UI walk-through: walked verbatim by master_retailer on 2026-12-11 (Playwright MCP). Steps fixed first: added step 3, the **Select a Company** page shown after login. Item Code after first click (asc icon): 150399, 272327, 433PXT895, 5001B, ALP430-F, GJO60465, 021802021413, 054H-BLK, 054H-MC, 07909. After second click (desc icon): YTH10044, YTH100120000, YTH10010, YTH10006, YTH10004, YTD19903, YS400, YLS3FR, YLS2FR, YLS1FR (correct). The first-click Description order equals the unsorted order shown right after **Search**.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-11
- Promoted from: BUG-DRAFT-005 on 2026-12-11 → BUG-005
