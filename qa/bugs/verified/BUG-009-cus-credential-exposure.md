**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0` (footer of the public home page, read 2026-12-14)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Tech User searching the Customer List receives other users' password hashes and security stamps in the data the grid loads

**Severity:** S1 - Critical

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Click **Login**, sign in as the Tech User of Cake & Wedding Cottage with valid credentials and click **Log in**
3. Click **Customers** → **Customer List**
4. Leave every filter empty and click **Search**
5. Open the browser developer tools → **Network** tab, click **Search** again and select the request the grid sends when it loads the customers (the one sent right after **Search** is clicked)
6. In that request's **Preview** tab, expand a customer row and then its **CreatedByUser** and **UpdatedByUser** details, and check whether the fields **PasswordHash** and **SecurityStamp** are filled (check only that they are not empty; do not copy the values)

**Observed Behavior:**

The grid shows the customers normally ("Showing 1 - 10 of 691"). Behind the grid, the data sent to the browser for every customer row also contains the full details of the users who created and last updated that customer. In these details the fields **PasswordHash** and **SecurityStamp** are filled in for all 10 rows on every grid page checked (pages 1 to 5): **PasswordHash** has 69 characters and **SecurityStamp** has 36 characters. The field **PointOfSalePassword** was also filled in for 1 of the 50 rows checked (grid page 2, 4 characters); it was empty in the others. The same happens when signing in as the Master Retailer of Distribu-HQ. Anyone who can open the Customer List can read this data in the browser, although it is never shown on screen.

**Expected Behavior:**

The grid receives only the customer details it displays. Credential data of other users (password hashes, security stamps, point-of-sale passwords) is never sent to the browser.

**Attachment(s):**

Screenshot(s): `qa/bugs/attachments/BUG-009/BUG-009-1.png`

Video(s): `qa/bugs/attachments/BUG-009/BUG-009.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: No written requirement — expected behaviour based on the general security rule that credential data is never sent to a client; escalates OBS-013 (same fields blank in the Users grid response). Customer List: REQ-CUS-002 / REQ-CUS-013 — qa/requirements/customers.md §2.
- Linked test case / run: Found during exploration (qa/exploration/drift-report-2026-12-14.md, CUS-D1); re-measured 2026-12-14 06:52 UTC, 2 runs, counts and lengths only; verified again 2026-12-14 07:19 UTC during the UI walk-through (pages 1-5, same counts and lengths). No automated test (the check needs the response body; candidate security spec later).
- Environment and build: qa · https://qa.pomodocloud.com · 1.0.8.0 · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100) (1440x900)
- Severity rationale: Security exposure of other users' credential material (hashes and stamps of every creating/updating user) to any user with Customer List access; there is no user-side workaround.
- Confidence Score: 88%. Reproduced 3/3 manual tries for PasswordHash/SecurityStamp (10/10 rows, both users, pages 1-5) and at a second company; steps UI-walked; expected behaviour inferred from security convention, no written rule. PointOfSalePassword count differs from the first exploration (6/10 on page 1 then; 0/10 now, 1 row on page 2, confirmed again at the walk-through), so it is recorded as observed now.
- Evidence handling: Only field names, row counts and string lengths were recorded. No secret value, raw response body or response screenshot was saved or logged. The video shows the UI only (recorded after login).
- Steps UI walk-through: walked verbatim by tech_user on 2026-12-14. Steps 1-4 in the UI ("Showing 1 - 10 of 691"); steps 5-6 (developer tools) done through the Playwright MCP network tools: the grid's request was read from the network log and re-sent once per grid page 1-5 in the same session, returning only counts of non-empty values and maximum lengths (CreatedByUser/UpdatedByUser: PasswordHash 10/10 rows, 69 chars; SecurityStamp 10/10, 36 chars; PointOfSalePassword 1/50 rows, CreatedByUser on page 2, 4 chars). No value or raw response body was viewed or saved. Steps 5-6 reworded for clarity (click Search with the Network tab open; name the Preview tab and the CreatedByUser/UpdatedByUser details).
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-14
- Promoted from: BUG-DRAFT-010 on 2026-12-14 → BUG-009
