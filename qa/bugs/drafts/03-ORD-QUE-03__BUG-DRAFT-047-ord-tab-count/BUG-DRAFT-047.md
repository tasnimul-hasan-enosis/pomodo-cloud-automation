**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.113`
- **OS / Viewport:** `Windows 11 (1440x900)`

**Bug Title:** The Orders "Deleted" tab shows a count of orders but says the queue is empty until Search is clicked

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as a Company Admin with valid credentials and select Distribu-HQ
3. Open Orders
4. Click the "Deleted (73)" tab
5. Observe the list
6. Click "Search" and observe the list again

**Observed Behavior:**

The tab is labelled "Deleted (73)", but the list says "There are no orders in this queue." After "Search" is clicked, the list shows "Showing 1 - 10 of 73". At Evolve, the tab "Deleted (57)" behaves the same way and then shows "Showing 1 - 10 of 57".

**Expected Behavior:**

A tab with a count shows those orders, or says to click "Search" to see them. It does not say the queue is empty.

**Attachment(s):**

Screenshot(s):
- `./BUG-DRAFT-047-1.png` (Distribu-HQ, before Search)
- `./BUG-DRAFT-047-2.png` (Distribu-HQ, after Search)
- `./BUG-DRAFT-047-3.png` (Evolve, before Search)

Video(s): `./BUG-DRAFT-047.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-ORD-003, REQ-ORD-016 (tab counts match the rows); REQ-GRID-002. Related: pm-questions row 76 (Q-ORD-005, whether Search applies only to the active tab); Q-ORD-010 (empty-state wording). If the PO confirms that tabs load only on "Search", the remaining defect is the wording.
- Linked test case / run: 03-ORD-QUE-03 · Found during the 2026-12-30 consistency audit (A5) · 03-ORD-QUE-02 · `tests/features/orders/queues-grid.spec.ts:26` · verify-run during triage 2027-01-01 (no RUN-ID recorded)
- Environment and build: QA · https://qa.pomodocloud.com · Unknown · Google Chrome 159.0.8154.113 · Windows 11 1440x900
- Severity rationale: the message contradicts the count and suggests the orders are gone; clicking "Search" is a workaround.
- Confidence Score: 95%. Two roles on 2026-12-30: `master_retailer` (2/2) and `sub_retailer_1` (1/1); screenshots and MP4. Also reproduced by the automated 03-ORD-QUE-02 run on 2027-01-01.
- Steps UI walk-through: walked by `master_retailer` on 2026-12-30. The list needs about 6 seconds after "Search" before the rows appear.
- Verification status: Draft
