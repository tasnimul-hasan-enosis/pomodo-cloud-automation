**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.113`
- **OS / Viewport:** `Windows 11 (1440x900)`

**Bug Title:** Spelling and grammar errors in a button, a report header and empty-list messages

**Severity:** S4 - Low

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as a Company Admin with valid credentials and select Distribu-HQ
3. Open Customers → Auto Apply AR Credits and read the buttons above the list
4. Open Customers → Customer Statements and read the message in the list
5. Login as a Company Admin of a company with no units of measure and no physical inventory
6. Open Configuration → Unit of Measure, then Inventory → Physical Inventory, and read the message in each list
7. Open Reports → Customer Reports → Customer List, click "Show Report" and read the report header

**Observed Behavior:**

- Button: "Uncheck All Customeres"
- Customer Statements: "There are no customers statements yet."
- Unit of Measure: "There are no unit of measure in the system yet."
- Physical Inventory: "There are no physical inventory in the system yet."
- Customer List report header: "Generatd On: 12/30/2026"

**Expected Behavior:**

- "Uncheck All Customers"
- "There are no customer statements yet."
- "There are no units of measure in the system yet."
- "There are no physical inventories in the system yet."
- "Generated On:"

**Attachment(s):**

Screenshot(s):
- `./BUG-DRAFT-048-1.png` (Auto Apply AR Credits)
- `./BUG-DRAFT-048-2.png` (Physical Inventory)
- `./BUG-DRAFT-048-3.png` (Unit of Measure)
- `./BUG-DRAFT-048-4.png` (Customer List report)
- `./BUG-DRAFT-048-5.png` (Customer Statements)

Video(s): `./BUG-DRAFT-048.mp4` (Physical Inventory, Unit of Measure, Customer List report)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: No written requirement — correct English. The expected wording is a suggestion.
- Linked test case / run: NO-TC · Found during the 2026-12-30 consistency audit (A9)
- Environment and build: QA · https://qa.pomodocloud.com · Unknown · Google Chrome 159.0.8154.113 · Windows 11 1440x900
- Severity rationale: wording only; no function is affected.
- Confidence Score: 90%. Every string seen live on 2026-12-30 with screenshots, one role per string (`master_retailer` for the first two, `tech_user` for the rest); MP4 covers the `tech_user` screens.
- Steps UI walk-through: screens were opened directly by address, not through the menus.
- Verification status: Draft
