**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (start page footer, read before login on 2026-12-11)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Tech User sorting Inventory Purchase Orders by PO # gets the numbers in text order (0, 1, 10, 100 …) instead of number order

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as the Tech User of Cake & Wedding Cottage with valid credentials
3. Open **Inventory → Purchase Orders**
4. Wait until the **Purchase Orders** grid shows its rows ("Showing 1 - 10 of …")
5. Click the **PO #** column header
6. Observe the order of the **PO #** values
7. Click the **PO #** column header again and observe the order

**Observed Behavior:**

After the first click the sort icon on **PO #** points up (ascending), and the rows read 0, 1, 10, 100, 101, 102, 102320, 103, 104, 105. The numbers are ordered like words, character by character, so 10 and 100 come before 2, and PO 102320 sits between 102 and 103. After the second click the sort icon points down (descending), and the rows read 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, so the highest purchase order numbers (for example 102320) are not at the top.

**Expected Behavior:**

PO numbers sort by their value: ascending 0, 1, 2, 3 … up to the highest number, and descending from the highest number down, like the other number columns in Pomodo grids (for example **Total**).

**Attachment(s):**

Screenshot(s): `qa/bugs/attachments/BUG-008/BUG-008-1.png` (after the first click on **PO #**), `qa/bugs/attachments/BUG-008/BUG-008-2.png` (after the second click on **PO #**)

Video(s): `qa/bugs/attachments/BUG-008/BUG-008.mp4` (automated run clicking the column headers, including **PO #**)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-GRID-001-c (number columns sort by value; text that looks numeric stays text only when the column is text) — qa/standards/grid-standards.md; grid GRID-INV-04 in qa/standards/grid-register.md; REQ-INV-025 (Purchase Orders). **PO #** is numeric: confirmed by QA on 2026-12-11, closing **Q-INV-024** (qa/analysis/inventory.analysis.md). The sort icon class is `fa-sort-alpha-*`, so the app treats the column as text. Suspected defect INV-D3 in qa/exploration/drift-report-2026-12-11.md.
- Linked test case / run: 05-INV-PO-06 · `tests/features/inventory/purchase-orders-transfers.spec.ts:16` · RUN-20261211T131159 (failed incl. retry: "first click on "PO #" (number) should sort the column — icon asc but rows are unsorted") · finalize re-run 2026-12-11 ~14:05 UTC (`node scripts/verify-run.mjs …:16`, 3 repeats, no retries): reproduced 3/3, all three failing on the same assertion ("first click on "PO #" (number) should sort the column — icon asc but rows are unsorted"); details in qa/execution/verify/last-verify.json · earlier verify run ~13:28–13:40 UTC: 0/3 (1 × PO #, 2 × server-load timeouts on an earlier column) · trace: not attached (in test-results/features-inventory-purchas-9b916-rid-columns-sort-and-toggle-chromium*/trace.zip until the next run clears it).
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.7.1 (start page footer, 2026-12-11) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: finding a purchase order by number through sorting is unreliable (the newest/highest PO numbers do not come first); the **PO #** filter is a workaround.
- Confidence Score: 92%. Reproduced on every re-run (3/3, same assertion) and UI-walked verbatim on 2026-12-11; the expected behaviour is explicit since Q-INV-024 was answered on 2026-12-11 (PO # is numeric; raised from 68%).
- Steps UI walk-through: walked verbatim by tech_user on 2026-12-11 (Playwright MCP; default filter Status = Open, "Showing 1 - 10 of 513"). First click: icon `fa-sort-alpha-asc`, rows 0, 1, 10, 100, 101, 102, 102320, 103, 104, 105. Second click: icon `fa-sort-alpha-desc`, rows 99, 98, 97, 96, 95, 94, 93, 92, 91, 90.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-11
- Promoted from: BUG-DRAFT-008 on 2026-12-11 → BUG-008
