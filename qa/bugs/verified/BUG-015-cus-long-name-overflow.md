**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0` (footer of the public home page, read 2026-12-14)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** For Tech User at Cake & Wedding Cottage, a 100-character company name without spaces stretches the Customer List grid past its panel and cuts off the customer page heading

**Severity:** S4 - Low

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as Tech User (Cake & Wedding Cottage) with valid credentials
3. Click **Customers** → **Customer List** → **Add**
4. Create a test record: enter a new, unused **Account Number** `QA-AUTO-<6 digits>` (for example `QA-AUTO-731601`; an Account Number can be used only once), **Company Name** `QA-AUTO-LongCompanyName` followed by 77 × `X` (100 characters, no spaces), **First Name** `QA-AUTO-F`, **Last Name** `QA-AUTO Lastname Lastname Lastname Lastname Lastname Lastname Lastname Lastname Lastname Lastname La` (100 characters)
5. Click **Save & Continue** and observe the heading "Customer: …" at the top of the page
6. Click **Customers** → **Customer List**, enter the **Account #** from step 4, set **Status** to **Both** and click **Search**
7. Observe the grid
8. Cleanup (test record): click the **Account #** link in the grid (the customer opens in a new tab), switch **Active** off and click **Save & Continue**

**Observed Behavior:**

On the customer page the heading "Customer: QA-AUTO-LongCompanyNameXXX…" runs past the right edge of the page and is cut off. The end of the company name cannot be seen, and there is no way to scroll to it. The account number in brackets wraps to the next line.

In the Customer List the company name does not wrap. The grid becomes wider than its panel, **Last Name** is squeezed to one word per line ("Lastname" repeated down the cell), and **Customer Since**, **Phone Number** and **Email** are pushed out of view to the right.

**Expected Behavior:**

A long company name wraps or is shortened (for example with "…") so that the grid stays inside its panel, every column stays readable, and the page heading stays inside the page. 100 characters is the maximum the **Company Name** field allows, so this length is valid input.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-015/BUG-015-1.png` (Customer List after step 7)
- `qa/bugs/attachments/BUG-015/BUG-015-2.png` (customer page heading after step 5)
- `qa/bugs/attachments/BUG-015/BUG-015-3.png` (verification walk 2026-12-14, test record QA-AUTO-731601: heading after step 5)
- `qa/bugs/attachments/BUG-015/BUG-015-4.png` (verification walk 2026-12-14, test record QA-AUTO-731601: Customer List after step 7)

Video(s): `qa/bugs/attachments/BUG-015/BUG-015.mp4` (verification walk of steps 3-8 on test record QA-AUTO-731601: Add with the long names, Save & Continue, heading, Customer List search, grid layout, opening the record)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-CUS-013 (list handles edge cases; checklist B4 long text) and REQ-CUS-010 / REQ-CUS-015 (Company Name max 100) — qa/analysis/customers.analysis.md, scenarios SC-CUS-059 (grid) and SC-CUS-065 (Edit heading); suspected defect CUS-D9 (S4) in qa/exploration/drift-report-2026-12-14.md. Exploration screenshots: `qa/exploration/screenshots/2026-12-14-cus-crud-long-name-grid.png`, `…-long-name-edit-heading.png`.
- Linked test case / run: 01-CUS-LST-12 (`tests/features/customers/landing-list.spec.ts:162`, grid) and 01-CUS-LST-15 (`tests/features/customers/landing-list.spec.ts:224`, heading) · RUN-20261214T103401 failed earlier at the create step on an automation issue (SaveCustomer body read after navigation, healed in this triage; the first LST-12 attempt timed out on the slow server); verify run after the heal (`node scripts/verify-run.mjs`, 3 repeats, no retries, verify `RUN-20261214T115606`, 11:56-12:17 UTC, viewport of the test project): the save now passes and both tests fail 3/3 on this defect: LST-12 "grid table width ≤ its container" 1346 > 936, LST-15 "heading text fits its box" 1816 > 938 (taken as the finalize re-run: 0/3 passed for each test, not re-run again) · finalize MCP walk 2026-12-14 13:36-13:38 UTC (tech_user, CWC, 1440x900): test record QA-AUTO-731601 (`/Customers/Edit/134829`); Company Name maxlength 100, both names 100 characters; heading h2 scrollWidth 1816 px vs clientWidth 1046 px, document not horizontally scrollable (1425 px), the X run is clipped at the right edge and "(QA-AUTO-731601)" wraps to its own line (the earlier draft text "account number cannot be seen" was corrected); grid table 1346 px in a 1045 px container, Last Name cell 77 px, Customer Since / Phone Number / Email / Loyalty Points headers right of the 1440 px viewport; the Account # link opens the record in a new tab; deactivated in step 8 ("Successfully updated customer.") · earlier MCP walk 2026-12-14 ~11:17-11:19 UTC (tech_user, CWC, 1440x900): record QA-AUTO-911214 (`/Customers/Edit/134730`); heading h2 scrollWidth 1816 px vs clientWidth 1046 px (overflow visible, clipped by the page); grid table 1346 px in a 1045 px container, Last Name cell 77 px wide · no trace attached (SaveCustomer responses embed user records, see BUG-009).
- Test data: QA-AUTO-911214 and QA-AUTO-731601 (MCP walks) and the QA-AUTO- records of the verify runs; all deactivated (Customer List, Account # "QA-AUTO", 2026-12-14 13:41 UTC: Active 0, Inactive 97, Both 97).
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.8.0 (public home page footer, read 2026-12-14) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: layout only; the data is saved correctly and realistic names with spaces wrap, but a long unbroken name hides other columns of every row on the page and the account number in the heading.
- Confidence Score: 85%. Re-run fails 3/3 for both linked tests and steps UI-walked verbatim; "wraps without breaking the layout" inferred from the coverage checklist (B4), no written product rule.
- Steps UI walk-through: walked verbatim by tech_user on 2026-12-14.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-14
- Promoted from: BUG-DRAFT-016 on 2026-12-14 → BUG-015
