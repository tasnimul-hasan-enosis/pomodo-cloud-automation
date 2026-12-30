**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.113`
- **OS / Viewport:** `Windows 11 (1440x900)`

**Bug Title:** When a list fails to load, many screens keep the loading spinner and show no error message

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as a Company Admin with valid credentials
3. Open Inventory → Vendors and wait for the page to finish loading
4. Make the next data request fail (for example, switch the browser to Offline in its developer tools)
5. Click "Search"
6. Wait at least 10 seconds and observe the page

**Observed Behavior:**

The loading spinner stays over the list and the "Search" button stays greyed out. No error or retry message appears. The list can still show "There are no vendors in the system yet." although vendors exist.

The same happens on these screens:

- Company Admin: Vendors, Purchase Orders, Customer List, Package Types, Shipping Carriers, Users, Discount Pricing.
- Distribu-HQ: Inventory Transfer In/Out, Departments & Categories, Manufacturers, Inventory Snapshot, Location Quantities, Prospect List, Customer Payments, Accounts Receivable Summary, Customer Statements, Auto Apply AR Credits, Account Details, Payment Terms.
- System Administration → Options: Retailer Groups and Messages.

On two screens the spinner stays but "Search" is not greyed out: Orders, and the Bumpbar "Shipped" tab (opened by clicking the tab).

**Expected Behavior:**

The spinner stops, the buttons work again, and a clear message says that loading failed so the user can try again. No "no records" text is shown for a list that did not load.

**Attachment(s):**

Screenshot(s):
- `./BUG-DRAFT-043-1.png` (Vendors)
- `./BUG-DRAFT-043-2.png` (Orders)
- `./BUG-DRAFT-043-3.png` (Inventory Transfer In/Out, Distribu-HQ)
- `./BUG-DRAFT-043-4.png` (Bumpbar, Shipped tab)

Video(s): `./BUG-DRAFT-043.mp4` (Vendors)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: No written requirement — general error handling. Proposed standard B1 (qa/standards/grid-standards.md; pm-questions row 84). Related: BUG-019 (Products), BUG-021 (Product Sales By Date report), BUG-DRAFT-039 (Company Listing), pm-questions row 60 (Q-CUS-011, Customer List).
- Linked test case / run: NO-TC · Found during the 2026-12-30 consistency audit (qa/exploration/consistency-audit-2026-12-30.md, A1)
- Environment and build: QA · https://qa.pomodocloud.com · Unknown · Google Chrome 159.0.8154.113 · Windows 11 1440x900
- Severity rationale: the user cannot tell the load failed and waits on a spinner; reloading the page is a workaround.
- Confidence Score: 95%. Reproduced on 2026-12-30 with three accounts (`tech_user` 9 screens, `master_retailer` 12, `super_user` 2), one run per screen in the re-check after one earlier run in the audit; screenshots and MP4. Screenshots and video cover only the screens named under Attachment(s).
- Steps UI walk-through: Steps not UI-walked: the failure was forced by aborting the page's data requests with Playwright; browser Offline mode was not tried. Company Listing (BUG-DRAFT-039) and Products (BUG-019) were not re-run.
- Verification status: Draft
