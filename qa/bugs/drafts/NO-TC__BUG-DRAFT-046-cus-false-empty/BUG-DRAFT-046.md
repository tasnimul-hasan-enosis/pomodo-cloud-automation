**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.113`
- **OS / Viewport:** `Windows 11 (1440x900)`

**Bug Title:** Auto Apply AR Credits and Customer Statements say there is nothing in the system before any search, although records exist

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as a Company Admin with valid credentials and select Distribu-HQ
3. Open Customers → Auto Apply AR Credits
4. Read the message in the list, then click "Search"
5. Open Customers → Customer Statements
6. Read the message in the list, then click "Search"

**Observed Behavior:**

Before any search, Auto Apply AR Credits says "There are no customers in the system yet." and Customer Statements says "There are no customers statements yet." Clicking "Search" with no filters then shows "Showing 1 - 5 of 5" on each screen.

On Auto Apply AR Credits, a first search that matches nothing also keeps "There are no customers in the system yet."

**Expected Behavior:**

Before a search, the screen asks the user to search. After a search with no match, it says nothing matched. It never says there are no records while records exist.

**Attachment(s):**

Screenshot(s):
- `./BUG-DRAFT-046-1.png` (Auto Apply AR Credits)
- `./BUG-DRAFT-046-2.png` (Customer Statements)

Video(s): `./BUG-DRAFT-046.mp4` (Auto Apply AR Credits)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-GRID-002 (qa/standards/grid-standards.md). Proposed standard B3 (pm-questions row 86). Related: BUG-012 (same kind of false empty text elsewhere).
- Linked test case / run: NO-TC · Found during the 2026-12-30 consistency audit (A4)
- Environment and build: QA · https://qa.pomodocloud.com · Unknown · Google Chrome 159.0.8154.113 · Windows 11 1440x900
- Severity rationale: the user may conclude there are no customers or statements to work on; clicking "Search" is a workaround.
- Confidence Score: 90%. One role (`master_retailer`), both screens 2/2 on 2026-12-30; screenshots and MP4. The `sub_retailer_1` account showed no list or message on these pages, so there is no second role.
- Steps UI walk-through: walked by `master_retailer` on 2026-12-30. "Apply", "Print Statements" and "Email Statements" were not clicked. The no-match first search is from the earlier audit run (2/2).
- Verification status: Draft
