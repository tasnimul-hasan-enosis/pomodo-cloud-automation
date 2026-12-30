**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.113`
- **OS / Viewport:** `Windows 11 (1440x900)`

**Bug Title:** A date typed into an empty date filter is replaced with today's date on Purchase Orders, Inventory Transfer and Inventory Snapshot

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as a Company Admin with valid credentials
3. Open Inventory → Purchase Orders
4. Click into the empty "Order Date" box
5. Type "01/01/2020" on the keyboard
6. Press Tab, then click "Search"
7. Observe the "Order Date" box and the list

**Observed Behavior:**

On the first key typed, the box changes to today's date (12/30/2026). The rest of the typed date is not kept. "Search" then filters by today and shows "There are no purchase orders matching your search."

The same happens at Distribu-HQ on:

- Inventory Transfer In/Out, "Date Created": "There are no transfers matching your search."
- Inventory Snapshot, "Start Date": "There are no Inventory Snapshots using your search."

Customer List "Customer Since" also changed to today's date when "01/01/2020" was typed.

Picking a day in the calendar works. Leaving the box empty (click, then Tab) keeps it empty.

**Expected Behavior:**

The date the user types stays in the box and is used by the search. If a typed value is not a valid date, the user is told.

**Attachment(s):**

Screenshot(s): `./BUG-DRAFT-044-1.png` (Purchase Orders)

Video(s): `./BUG-DRAFT-044.mp4` (Purchase Orders)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: No written requirement — a filter must use what the user enters. Proposed standard B8 (pm-questions row 91). Related: OBS-034. Distinct from BUG-034. Note: test case 02-CUS-FLT-14 (REQ-CUS-003) expects typed text in an empty "Customer Since" box to be discarded and the box to stay empty; the 2026-12-30 probe saw today's date instead, so that case needs a check.
- Linked test case / run: NO-TC · Found during the 2026-12-30 consistency audit (A2)
- Environment and build: QA · https://qa.pomodocloud.com · Unknown · Google Chrome 159.0.8154.113 · Windows 11 1440x900
- Severity rationale: typed dates silently change the search result set; the calendar picker is a workaround.
- Confidence Score: 95%. Two roles on 2026-12-30: `tech_user` (Purchase Orders 2/2) and `master_retailer` (Transfers 2/2, Snapshot 2/2); screenshot and MP4 (Purchase Orders). Customer Since: single run in this re-check.
- Steps UI walk-through: walked with keyboard input through Playwright by `tech_user` on 2026-12-30. The search request carried the date filter for today, not the typed date.
- Verification status: Draft
