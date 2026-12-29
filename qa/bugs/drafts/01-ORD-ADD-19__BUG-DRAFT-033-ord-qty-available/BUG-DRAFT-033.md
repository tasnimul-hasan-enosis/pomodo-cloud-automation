**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0`
- **Browser & Version:** `Google Chrome 159.0.8154.113`
- **OS / Viewport:** `Windows 11 (1440x900)`

**Bug Title:** "Qty Available" on an order line shows a negative number for an item with stock on hand for a Master Retailer at Distribu-HQ

**Severity:** S2 - High

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as a Master Retailer with valid credentials and select Distribu-HQ
3. In Inventory, "Products", note "Qty on Hand" for item 2BK (5 during this run)
4. On Home, click "New Order" and set a test customer
5. In "Quick add New Products", add 2 of item 2BK
6. Observe "Qty Available" on the order line

**Observed Behavior:**

"Qty Available" shows -2 for item 2BK, which has 5 on hand. Item 612509LCO with 2 on hand and 5 ordered shows -5, while its product page shows Qty Available -3.

On the product page of item 2BK, the "Location Quantities" tab shows "Quantity on Hand" 5 for "Distribu-HQ (Total All Locations)", 5 for "Evolve" and 0 for "Distribu-Houston".

**Expected Behavior:**

"Qty Available" equals "Qty on Hand" minus "Qty Committed" (3 for 2BK and -3 for 612509LCO), the same as on the product page.

**Attachment(s):**

Screenshot(s): `./BUG-DRAFT-033-1.png`, `./BUG-DRAFT-033-2.png`

Video(s): `./BUG-DRAFT-033.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: No written requirement for the order line columns (REQ-ORD-014, Q-ORD-001); the value differs from the product page total
- Linked test case / run: 01-ORD-ADD-19 · Found during exploration · RUN-20261229T092810 and 3/3 verify runs (01-ORD-ADD-19 `tests/features/orders/order-editor.spec.ts:197`)
- Environment and build: QA · https://qa.pomodocloud.com · 1.0.8.0 · Google Chrome 159.0.8154.113 · Windows 11 (1440x900)
- Severity rationale: staff can judge stock wrongly while taking an order.
- Confidence Score: 65%. The value reproduces (verify run failed 3/3, Expected 3, Received -2), but it is not confirmed as a defect. The column may be location-specific: for 2BK the Distribu-HQ total of 5 equals Evolve 5 plus Distribu-Houston 0, which suggests Distribu-HQ itself holds 0, and 0 minus 2 ordered gives the -2 shown. Missing: the intended meaning of "Qty Available" (PO, Q-ORD-001), or a repeat with an item that has stock at Distribu-HQ itself.
- Steps UI walk-through: walked by Master Retailer on 2026-12-29 (not repeated in draft verification; the automated spec re-ran the flow 3/3)
- Verification status: Draft
