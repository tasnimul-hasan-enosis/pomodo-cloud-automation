# Pomodo Cloud test cases

Source analysis: `qa/analysis/orders.analysis.md` · Last synced with live app: 2027-01-01 (Quote and Return test cases applied after QA approval) · Owner: QA

## Group 01 - Orders access and New Order

Source: `qa/requirements/orders.md`, §1 and §3. Group precondition: Orders is enabled for Distribu-HQ (`master_retailer`) and, through the QA setup prerequisites (QA 2026-12-09), for Cake & Wedding Cottage (SETUP-01) and Evolve (SETUP-02). Absence is checked while Orders is temporarily disabled for Cake & Wedding Cottage (serial, restored). All three companies are QA-safe for `QA-AUTO-` orders with cleanup (Q-ORD-002 answered); creation waits only for the New Order form to be explored (Q-ORD-001).

### 01-ORD-ADD-01 - Orders item and New Order tile are available

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-001 |
| Priority | P0 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar and the Home tiles. | **Orders** is in the navbar and the **New Order** tile is on Home. |

### 01-ORD-ADD-02 - Orders link opens the Orders list

> Clarification needed: Q-ORD-017 — is Orders visibility per user record (Special Permissions) rather than per company? Baseline is per named user.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-001, REQ-ORD-003 |
| Priority | P0 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Orders** in the navbar. | URL is `/Orders/Index` and the title is **Orders**. |

### 01-ORD-ADD-03 - Orders is absent for CWC users

> Revised 2026-12-09 per review: SETUP-01 enables Orders for Cake & Wedding Cottage, so absence is checked while the Super User has Orders temporarily disabled for CWC (was: read-only check of the default state).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-01 applied. Super User has de-selected **Orders** on the Cake & Wedding Cottage **Modules** tab and saved. Restore: re-select **Orders**, **Save Modules** and verify Orders is back in the Tech User's navbar. |
| Requirements | REQ-ORD-002 |
| Priority | P1 |
| Tags | @regression @ord @writes-cwc |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As the Tech User (fresh session) look for **Orders** in the navbar and a **New Order** tile on Home. | Neither is present. |
| 2 | Repeat as the Non-Tech User (`non_tech_user`, Cake & Wedding Cottage). | Neither is present. |
| 3 | Restore Orders for Cake & Wedding Cottage as Super User and sign in again as the Tech User. | **Orders** is shown in the navbar. |

### 01-ORD-ADD-05 - Direct URL to Orders without the module

> Clarification needed: Q-ORD-009 — expected denial/redirect when a user whose company lacks Orders opens `/Orders/Index` directly.
>
> Revised 2026-12-09 per review: runs while Orders is temporarily disabled for Cake & Wedding Cottage (SETUP-01 enables it by default).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Super User has de-selected **Orders** for Cake & Wedding Cottage and saved (can share the window of `01-ORD-ADD-03`). Restore: re-select **Orders** and save. |
| Requirements | REQ-ORD-002 |
| Priority | P2 |
| Tags | @regression @ord @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Orders/Index` directly. | Orders content is not shown (denial/redirect form per Q-ORD-009; not asserted until answered). |

### 01-ORD-ADD-06 - Unauthenticated direct URL redirects to sign-in

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | No session. Read-only. |
| Requirements | REQ-ORD-002 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Orders/Index` without a session. | The page is not shown; the sign-in page is displayed. |

### 01-ORD-ADD-07 - New Order tile opens a new order

> Clarification needed: Q-ORD-001 — New Order creates the order at once (orders.locators.md), which conflicts with the expected "no order is created"; whether that is intended is open (PM row 40, OBS-019).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only; leave without saving. |
| Requirements | REQ-ORD-014 |
| Priority | P1 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click the **New Order** tile on Home. | A new-order page opens. |
| 2 | Leave without saving. | No order is created. |

### 01-ORD-ADD-08 - Create an order and see it under Open Orders

> Revised 2027-01-01 per review: Q-ORD-001 — flow recorded (New Order, Set Customer, quick add by Item Code, Save & Continue).
>
> Revised 2026-12-09 per review: Q-ORD-002 answered — Distribu-HQ is QA-safe for `QA-AUTO-` orders with cleanup.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-HQ (QA-safe); a `QA-AUTO-` product and customer exist (created by the test if missing). Restore: delete the order (it moves to **Deleted**); creating orders may change inventory quantities. |
| Requirements | REQ-ORD-014, REQ-ORD-015, REQ-ORD-016 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Note the **Open Orders (n)** count. Click **New Order**, **Set Customer** and pick the QA-AUTO customer, add the QA-AUTO product by **Item Code** and Enter, enter **Reference Number** `QA-AUTO-<timestamp>` (up to 50 characters) and click **Save & Continue**. | The order is saved and a clear success message is shown. |
| 2 | Open **Orders**, search **Ref** for `QA-AUTO-<timestamp>` under **Open Orders**. | The order is listed and the tab count is n+1. |

### 01-ORD-ADD-09 - Delete a test order moves it to Deleted

> Revised 2027-01-01 per review: Q-ORD-001 — the control is **Delete** with a YES/NO confirmation.
>
> Revised 2026-12-09 per review: Q-ORD-002 answered — deleting `QA-AUTO-` orders in Distribu-HQ is allowed.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | The `QA-AUTO-<timestamp>` order from 01-ORD-ADD-08 exists. Restore: none (the order ends in Deleted). |
| Requirements | REQ-ORD-015 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the test order, click **Delete** and confirm with **YES**. | The order leaves **Open Orders**. |
| 2 | Open the **Deleted** tab and search **Ref** for `QA-AUTO-<timestamp>`. | The order appears under **Deleted** and the counts update. |

### 01-ORD-ADD-10 - Orders is available for the CWC Tech User after SETUP-01

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-01 applied (`07-SU-SET-01`). Signed in. Read-only. |
| Requirements | REQ-ORD-018 |
| Priority | P1 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Orders** is shown. |
| 2 | Click **Orders**. | URL is `/Orders/Index`, the title is **Orders** and the tabs **Open Orders (n)**, **Complete (n)**, **Quotes (n)**, **Deleted (n)** are shown. |

### 01-ORD-ADD-11 - Orders is available for Sub Retailer 1 after SETUP-02

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in and **Evolve** selected on **Select a Company**. Read-only. |
| Requirements | REQ-ORD-018 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Orders** is shown. |
| 2 | Click **Orders**. | `/Orders/Index` opens with the four queue tabs; no server error (HTTP 500) is shown. |

### 01-ORD-ADD-12 - A decimal quantity in quick add is not silently changed

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Own `QA-AUTO-` customer. Creates an order: delete it in teardown. |
| Requirements | REQ-ORD-014 |
| Priority | P1 |
| Tags | @regression @ord |

> Known defect: BUG-029.

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create a New Order and set the customer. | The customer is shown. |
| 2 | In **Quick add New Products** enter Quantity Ordered 3.7, a Price and an Item Code, press Enter. | The quantity is kept or rejected with a message; it is not saved as 1. |

### 01-ORD-ADD-13 - A negative shipping charge is rejected

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Own `QA-AUTO-` customer. Creates an order: delete it in teardown. |
| Requirements | REQ-ORD-014 |
| Priority | P1 |
| Tags | @regression @ord |

> Known defect: BUG-030. PO to confirm.

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create a New Order, set the customer and add one item. | The line and totals are shown. |
| 2 | Type -100 in **Shipping**, click **Save & Continue**, reload. | The value is rejected; **Total** is not reduced. |

### 01-ORD-ADD-14 - An inactive customer cannot be selected on an order

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Own `QA-AUTO-` customer. Creates an order: delete it in teardown. Deactivate the customer at the end. |
| Requirements | REQ-ORD-014, REQ-CUS-015 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | With the customer inactive, click **Set Customer** and search by name. | "There are no customers matching your search." |
| 2 | Reactivate the customer and search again. | The customer is listed. |

### 01-ORD-ADD-15 - Adding an item commits stock and deleting the order restores it

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Own `QA-AUTO-` customer. Creates an order: delete it in teardown. Uses item `DCPT600` (record On Hand / Committed first). |
| Requirements | REQ-ORD-014 |
| Priority | P1 |
| Tags | @regression @ord |

> Open question Q-ORD-001 (order form rules). Destructive on own data only.

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create a New Order, set the customer and add quantity 1. | "Successfully added item"; Qty Committed rises by 1, Qty on Hand is unchanged. |
| 2 | Click **Delete** and confirm **YES**. | The order leaves the open queue, appears under **Deleted**, and Qty Committed returns to the start value. |

### 01-ORD-ADD-16 - Shipping is added to the total and an unsaved change warns on leave

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Own `QA-AUTO-` customer. Creates an order: delete it in teardown. |
| Requirements | REQ-ORD-014 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create an order with one "No Tax" item and type a positive **Shipping** amount. | **Total** equals Subtotal plus Shipping. |
| 2 | Reload without saving. | The browser asks to confirm leaving the page. |

### 01-ORD-ADD-17 - An unknown order or customer ID shows no data

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only; never save. |
| Requirements | REQ-ORD-014, REQ-CUS-015 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Orders/Edit/100000`. | No order data is shown. |
| 2 | Open `/Customers/Edit/100000`. | No customer data is shown. |

### 01-ORD-ADD-18 - Another company's record IDs show no data

> Revised 2026-12-29 per review: the purchase order used as test data belongs to Evolve, not Distribu-HQ.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | IDs of a Distribu-HQ customer, product and order, and of an Evolve purchase order, are known as test data. Read-only; never save. |
| Requirements | REQ-CUS-015, REQ-INV-009, REQ-ORD-014 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Customers/Edit/{id}` and `/Inventory/Product/{id}`. | No Distribu-HQ data is shown. |
| 2 | Open `/Orders/Edit/{id}` and `/Inventory/PurchaseOrder/{id}`. | No other company's data is shown. |

### 01-ORD-ADD-19 - Qty Available on an order line reflects stock on hand

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Own `QA-AUTO-` customer. Creates an order: delete it in teardown. Record On Hand / Committed of the items first. |
| Requirements | REQ-ORD-014 |
| Priority | P1 |
| Tags | @regression @ord |

> Known defect: BUG-DRAFT-033.

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Add 2 of an item with stock on hand to a New Order. | **Qty Available** equals On Hand minus Committed. |

### 01-ORD-ADD-20 - A multi-item order with partial stock commits and restores each item

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Own `QA-AUTO-` customer. Creates an order: delete it in teardown. Record On Hand / Committed of the items first. |
| Requirements | REQ-ORD-014 |
| Priority | P1 |
| Tags | @regression @ord |

> Open: stock policy for quantities above stock on hand is not specified (Q-ORD-001).

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Add one item with more than its stock on hand and a second item within stock. | Both lines are added; **Subtotal** and **Total** equal the sum of the lines; **Qty Committed** rises per item. |
| 2 | Delete the order and confirm **YES**. | **Qty Committed** of both items returns to the start value; On Hand is unchanged. |

### 01-ORD-ADD-21 - Volume discount applies to an order line

> Clarification needed: Q-ORD-020, Q-INV-033. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Add Order creates a permanent order; no void rule is known. |
| Requirements | REQ-ORD-021 |
| Priority | P1 |
| Tags | @regression @ord @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add Order**, enter the item code, press Enter and click the item. | The item is selected. |
| 2 | Enter **Quantity to Order** at the discount quantity and click **Save**. | The line shows the discounted price and a **D** badge. |

### 01-ORD-ADD-22 - Print an order with total discounts

> Clarification needed: Q-ORD-020. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Uses the order of 01-ORD-ADD-21. |
| Requirements | REQ-ORD-022 |
| Priority | P2 |
| Tags | @regression @ord @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Print Options**, choose **Print With Total Discounts**, **Print to PDF**. | The PDF shows the discounts allowed by Receipt Control. |

### 01-ORD-ADD-23 - Customer price level sets the order price

> Clarification needed: Q-CUS-026, Q-ORD-020. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use the QA-AUTO- customer of 02-CUS-FLT-23; the order stays. |
| Requirements | REQ-ORD-023, REQ-CUS-017 |
| Priority | P1 |
| Tags | @regression @ord @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Orders**, enter the Account Number and confirm **Yes**, then add a product. | The price is the customer’s price level price. |

## Group 02 - Filters and search

Source: `qa/requirements/orders.md`, §2.2 and §2.3. Group precondition: Signed in as `master_retailer` on `/Orders/Index`. All four queues showed 0 orders on 2026-12-09; data-dependent TCs create their own `QA-AUTO-` seed orders in setup and delete them in teardown (Q-ORD-004 answered 2026-12-09), once the New Order form is explored (Q-ORD-001).

### 02-ORD-FLT-01 - Filter panel and default values

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-005 |
| Priority | P1 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | The page renders about 12 s after load and then hides the saved-hidden columns and filters; wait for that, then click **Grid Options → Show All Columns** (do not **Save**) and read the filter panel. | The filters **Customer** (with the **Use Customer Selection Pop Up** button), **Order Number**, **Ref**, **Order Source**, **Order Date**, **Date Created**, **Date Last Updated**, **Shipping Carrier**, **Shipping Method**, **Total Order Price**, **QTY of Items**, **QTY Back Ordered**, **Customer Note**, **Item Code**, **Item Description** are present. |
| 2 | Read the defaults. | **Order Source** = **All**, **Shipping Carrier** = **All Carriers**, **Shipping Method** = **All Methods**. |

### 02-ORD-FLT-02 - Customer Selection Pop Up opens

> Revised 2027-01-01 per review: stale callout removed. Q-ORD-011 answered: pop-up content recorded; only open and close are asserted.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-005 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click the **Use Customer Selection Pop Up** button (a button, not a checkbox) to open the customer picker. | A customer selection pop-up opens. |
| 2 | Close it without choosing. | The pop-up closes and focus returns to the page. |

### 02-ORD-FLT-03 - Date period options

> Clarification needed: Q-ORD-013 — how **Custom** works and which timezone defines **Today**; only the option list is asserted.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-006 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the period selector of **Order Date**, then of **Date Created** and **Date Last Updated** (after **Grid Options → Show All Columns**, unsaved). | Each lists **Today**, **Yesterday**, **This Week**, **Last Week**, **This Month**, **Last Month**, **This Year**, **Last Year**, **Custom**. |

### 02-ORD-FLT-04 - Comparison operators for amounts

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-007 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Wait for the page to finish loading (about 12 s), click **Grid Options → Show All Columns** (do not **Save**), then open the comparison selector of **Total Order Price**, **QTY of Items** and **QTY Back Ordered**. | Each offers `=`, `<`, `>`, `>=`, `<=`. |

### 02-ORD-FLT-05 - Search on each tab with default filters

> Clarification needed: Q-ORD-005 — what each queue contains and what Search applies to; with 0 orders only the empty result is asserted.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-008 |
| Priority | P0 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Open Orders** click **Search**. | The grid refreshes; with 0 orders it is empty and no error is shown. |
| 2 | Repeat on **Complete**, **Quotes** and **Deleted**. | Same: grid refreshes for the current tab without error. |

### 02-ORD-FLT-06 - Clear resets the filters

> Clarification needed: Q-ORD-006 — what exactly **Clear** resets and the default date period.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-008 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `QA-REF` in **Ref**, select **Order Source** other than **All**, enter a **Total**, then click **Clear**. | All filters return to their defaults. |

### 02-ORD-FLT-07 - Search All Tabs

> Clarification needed: Q-ORD-005 — how **Search All Tabs** presents results.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-008 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search All Tabs**. | The search runs across all tabs without error (result presentation per Q-ORD-005). |

### 02-ORD-FLT-08 - Search by Order Number, Customer and Item Code

> Revised 2027-01-01 per review: Q-ORD-001 — the seed order can be created (flow in 01-ORD-ADD-08). Item Code search at Distribu-HQ is slow and has timed out with a search error (candidate CD-7).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | At least one seeded order exists. Read-only. |
| Requirements | REQ-ORD-008 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter an existing **Order Number** (read from the grid) and click **Search**. | Only the matching order is listed. |
| 2 | Click **Clear**; search by **Customer**, then by **Item Code** (values from the seeded order). | Only matching orders are listed. |

### 02-ORD-FLT-09 - Search for a non-existing order

> Revised 2027-01-01 per review: Q-ORD-010 — any clear empty-state message is accepted. Item Code search is slow and has timed out (candidate CD-7).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-008, REQ-ORD-017 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `999999999` in **Order Number** and click **Search**. | A clear "no matching orders" message is shown and no error page. |
| 2 | Click **Clear**, enter `QA-NOPE-99999` in **Item Code** and click **Search**. | A clear "no matching orders" message is shown, not a search error. |

### 02-ORD-FLT-10 - Non-numeric text in Total

> Revised 2027-01-01 per review: Q-ORD-010 — the Total box is a number input.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-007, REQ-ORD-017 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Type `abc` in the **Total** amount and click **Search**. | The letters are not accepted; the search runs without an error page. |

### 02-ORD-FLT-11 - Amount boundaries

> Revised 2027-01-01 per review: Q-ORD-010 — out-of-range amounts are accepted as filter values; any clear empty state is fine.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-007 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For **Total** use `0`, `-1`, `0.01` and `999999999999` with each operator and click **Search**. | Matching rows or a clear empty-state message; no error message or error page. |
| 2 | If shown by Grid Options, use `0` with each operator for **Quantity of Items** and **Quantity Back Ordered**. | Matching rows or a clear empty-state message; no error. |

### 02-ORD-FLT-12 - Script text in text filters

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-005 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` and a quote character in **Customer Note**, **Ref** and **Item Description**, then click **Search**. | No script executes and the search stays usable. |

### 02-ORD-FLT-13 - Custom period with end before start

> Clarification needed: Q-ORD-013 — Custom period rules and validation.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-006 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Custom** for **Order Date** with an end date earlier than the start date and click **Search**. | Behaviour per Q-ORD-013 (not asserted). |

### 02-ORD-FLT-14 - Combined filters then Clear

> Revised 2027-01-01 per review: Q-ORD-001 — the seed order can be created (flow in 01-ORD-ADD-08).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | At least one seeded order exists. Read-only. |
| Requirements | REQ-ORD-008 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Combine **Customer**, a date period and **Total** (values from a seeded order) and click **Search**. | Rows satisfy all conditions. |
| 2 | Click **Clear**. | Filters return to defaults. |

### 02-ORD-FLT-15 - Whitespace in Order Number and Ref

> Revised 2027-01-01 per review: Q-ORD-010 — trimming is not asserted; untrimmed matching is candidate CD-9.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-008 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter only spaces, then a padded value, in **Order Number** and **Ref** and click **Search**. | Matching rows or a clear empty-state message; no error. |

### 02-ORD-FLT-16 - Double-click Search and Search All Tabs

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-008, REQ-ORD-017 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Double-click **Search**, then double-click **Search All Tabs**. | One request each; no duplicate-effect or error. |

### 02-ORD-FLT-17 - Filters and tabs are keyboard-operable and labelled

> Revised 2027-01-01 per review: stale callout removed. Q-ORD-014 answered: tablist/tab roles are exposed (`aria-selected` not recorded).
>
> Revised 2027-01-01 per review: BUG-042 approved. Controls found without a label: Date Created, Date Last Updated, Total Order Price, QTY of Items, QTY Back Ordered and (CWC only) # of Shipments; step 2 added.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env); step 2: Tech User — Cake & Wedding Cottage (`tech_user`) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-005, REQ-ORD-008 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Tab through the filters, tabs and the buttons **Search**, **Clear**, **Search All Tabs**. | Every filter has a programmatic label; tabs and actions are keyboard-operable. |
| 2 | As `tech_user`, show all columns in **Grid Options for Open Orders** and inspect **# of Shipments**. | The comparison list and the number box each have a programmatic label. |

### 02-ORD-FLT-18 - A "<" character in a filter does not cause a server error

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-005 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Type `a<b` in **Ref** and click **Search**. | No "Unexpected error" message; the empty-result or a validation message is shown. |

## Group 03 - Queue tabs

Source: `qa/requirements/orders.md`, §2.1. Group precondition: Signed in as `master_retailer` on `/Orders/Index`. Baseline on 2026-12-09: all four counts were 0 (clean-up of created data must keep this state).

### 03-ORD-QUE-01 - Queue tabs show counts

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-003 |
| Priority | P0 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the queue tabs. | **Open Orders (n)**, **Complete (n)**, **Quotes (n)**, **Deleted (n)** each show a numeric count. |

### 03-ORD-QUE-02 - Switch between queue tabs

> Revised 2027-01-01 per review: stale callout removed. Q-ORD-014 answered: tablist/tab roles are exposed (`aria-selected` not recorded).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-004 |
| Priority | P0 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Complete**, then **Quotes**, then **Deleted**, then **Open Orders**. | The clicked tab becomes active, the grid reloads for that queue and no error is shown. |

### 03-ORD-QUE-03 - Tab counts match the rows

> Revised 2027-01-01 per review: Q-ORD-010 — empty queue message is "There are no orders in this queue." (any clear message accepted).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. Baseline 2026-12-09: all four counts are 0. |
| Requirements | REQ-ORD-003, REQ-ORD-016 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On each tab click **Search** and count the rows. | The number of rows equals the tab count (0 shows an empty grid, e.g. **Open Orders (0)** shows no rows). |

### 03-ORD-QUE-04 - Refresh and Back/Forward after switching tabs

> Clarification needed: Q-ORD-005 — does the selected tab persist?

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-004 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Quotes**, press F5, then use Back and Forward. | The page renders; the selected tab is kept or reset per Q-ORD-005. |

### 03-ORD-QUE-05 - Counts after a change in another session

> Clarification needed: Q-ORD-005 — expected reaction (stale until refresh/Search).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Two sessions of the user; a seeded test order. Restore: restore the order's original state. |
| Requirements | REQ-ORD-016 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Keep the list open in session A, delete the order in session B, then click **Search** in A. | Counts update after Search/refresh; behaviour before that per Q-ORD-005. |

## Group 04 - Grid and batch actions

Source: `qa/requirements/orders.md`, §2.4 and §2.5. Group precondition: Signed in as `master_retailer` on `/Orders/Index`. Most TCs are data-dependent: they create their own `QA-AUTO-` seed orders and delete them in teardown (Q-ORD-004 answered 2026-12-09), once the New Order form is explored (Q-ORD-001). Print actions are intercepted only; never print to a device.

### 04-ORD-BAT-01 - Grid column headers

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-ORD-009 |
| Priority | P1 |
| Tags | @regression @smoke @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Wait for the page to finish loading (about 12 s), click **Grid Options → Show All Columns** (do not **Save**) and read the grid header. | The columns **Type**, **Order Source**, **Order Date**, **Date Created**, **Date Last Updated**, **Order #**, **Ref**, **Customer**, **Quantity of Items**, **Total Order Price**, **Quantity Back Ordered**, **Customer Note**, **Shipping Carrier**, **Shipping Method**, **Open Order** are shown; the live grid also shows an extra **Lots** column and a blank one (not asserted). Without **Show All Columns** the saved view hides Date Created, Date Last Updated, Quantity of Items, Quantity Back Ordered, Customer Note, Shipping Carrier, Shipping Method and Open Order. |

### 04-ORD-BAT-02 - Select All and Uncheck Selected Items

> Revised 2027-01-01 per review: Q-ORD-001 — seed orders can be created (flow in 01-ORD-ADD-08).

> Revised 2027-01-01 per review: re-targeted to Evolve (read-only), as Distribu-HQ's queues are empty. With more than one page, Select All asks "Select orders from all pages?"; NO selects the shown rows. The selected count is shown on the batch buttons.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Evolve's **Complete** queue holds more than one page of orders (271 on 2027-01-01). Read-only. |
| Requirements | REQ-ORD-010 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Select All**. | Every order row in the grid is selected. |
| 2 | Click **Uncheck Selected Items**. | All rows are unselected. |

### 04-ORD-BAT-03 - Export actions download files

> Clarification needed: Q-ORD-008 — format/content of the exports (only "a file is downloaded" is asserted).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | At least one seeded order is listed and selected. Read-only. |
| Requirements | REQ-ORD-011 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Export Grid** (capture the download event). | A file is downloaded. |
| 2 | Click **Export Order Bill to Address**. | A file is downloaded. |
| 3 | Click **Export Order Ship to Address**. | A file is downloaded. |

### 04-ORD-BAT-04 - Print actions open their output

> Clarification needed: Q-ORD-007 — what Print, Print Both and Print Packing List produce.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | A seeded order is selected. Read-only; intercept popups/downloads, never print to a device. |
| Requirements | REQ-ORD-012 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Print**. | The print output opens (popup/tab/download per Q-ORD-007). |
| 2 | Click **Print Both**, then **Print Packing List**. | Each opens its print output. |

### 04-ORD-BAT-05 - Copy Order to each target type

> Revised 2027-01-01 per review: Q-ORD-001 — seed orders can be created (flow in 01-ORD-ADD-08).
>
> Revised 2026-12-09 per review: Q-ORD-002 and Q-ORD-004 answered — copying and deleting `QA-AUTO-` orders is allowed in Distribu-HQ; seed orders are created by the test.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | A seeded order is selected. Restore: delete every copy created (they move to **Deleted**); copies may change inventory quantities. |
| Requirements | REQ-ORD-013 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Copy Order** and choose **Order**. | A copy is created as an Order. |
| 2 | Repeat choosing **Quote**, then **Return**. | A copy is created as a Quote, then as a Return. |

### 04-ORD-BAT-06 - Batch actions with nothing selected

> Revised 2027-01-01 per review: Q-ORD-012 — batch buttons stay disabled with nothing selected (observed 2026-12-30).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Signed in; no rows selected. Read-only. |
| Requirements | REQ-ORD-010, REQ-ORD-011, REQ-ORD-012, REQ-ORD-013 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Check **Print**, **Export Order Bill to Address** and **Copy Order** with nothing selected. | Print and Copy Order are disabled; no error page and no data is created. |

### 04-ORD-BAT-07 - Copy Order with several orders selected

> Clarification needed: Q-ORD-012 — single vs multiple selection for Copy Order.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | At least two seeded orders. Restore: delete any copies created. |
| Requirements | REQ-ORD-013 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select two orders and click **Copy Order**. | Behaviour per Q-ORD-012 (not asserted). |

### 04-ORD-BAT-08 - Paging, sorting and Select All across pages

> Revised 2027-01-01 per review: Q-ORD-001 — seed orders can be created; only "no error" is asserted.

> Revised 2027-01-01 per review: re-targeted to Evolve (read-only). Observed scope: YES selects every order and keeps it while paging, NO selects the current page; sorting clears the selection.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Evolve's **Complete** queue holds more than one page of orders (271 on 2027-01-01). Read-only. |
| Requirements | REQ-ORD-017 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sort by a column, page through the grid and use **Select All**. | Sorting and paging work without error; select-all scope per Q-ORD-004. |

### 04-ORD-BAT-09 - Long text in the grid

> Revised 2027-01-01 per review: Q-ORD-001 — seed orders can be created; Reference is limited to 50 characters, the order note to 1024.

> Clarification needed: blocked on test data. Checked 2027-01-01: Evolve (all Complete, Quotes and Deleted rows; Open is empty) has no Reference or note of 25 characters or more, and Distribu-HQ has none either. Needed: one order with a 50-character Reference Number on Evolve or Distribu-HQ (creating it is a write that needs approval).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | A seeded order with long text. Read-only. |
| Requirements | REQ-ORD-009 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search for the long-text order. | The text wraps or truncates without breaking the layout. |

### 04-ORD-BAT-10 - Double-click Export Grid

> Revised 2027-01-01 per review: Q-ORD-001 — seed orders can be created (flow in 01-ORD-ADD-08).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | At least one seeded order. Read-only. |
| Requirements | REQ-ORD-011 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Double-click **Export Grid**. | One download is produced; no duplicate-effect. |

## Group 05 - Add Shipment

Source: `qa/requirements/orders-shipment.md`.

### 05-ORD-SHP-01 - Add Shipment and In Bump Bar are offered when the shipping modules are on

> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | CWC has Shipping and Bumpbar modules on. Read-only: never click **Add Shipment**. |
| Requirements | REQ-ORD-019 |
| Priority | P1 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Orders**. | **Add Shipment** is listed and an **In Bump Bar (n)** tab is shown. |

### 05-ORD-SHP-02 - Add Shipment and In Bump Bar are absent without the Bumpbar module

> Clarification needed: Q-ORD-019 — which module removes the entry points (Evolve has Shipping on, Bumpbar off).
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Evolve has the Bumpbar module off. Read-only. |
| Requirements | REQ-ORD-019 |
| Priority | P2 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Orders**. | No **Add Shipment** button and no **In Bump Bar** tab. |

### 05-ORD-SHP-03 - Create a shipment and send it to the Bump Bar

> Clarification needed: Q-ORD-018 — validation and cleanup rules; the editor labels below come from the source document and are not yet verified live. **Add Shipment** itself creates the record (`POST /Orders/CreateOrder`, client code 2027-01-01).
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | **CWC only: leaves permanent records that cannot be removed.** Needs explicit approval for each run, gated by `ALLOW_SHIPMENT_MUTATION=1` (separate from `ALLOW_HOUSTON_MUTATION`; gate not yet implemented, so add it before automating; `@cascade` alone is not enough). A known CWC customer Account Number and in-stock product exist. |
| Requirements | REQ-ORD-020 |
| Priority | P1 |
| Tags | @regression @orders @cascade @shipment-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add Shipment** (this creates the shipment record at once) and enter the customer Account Number. | The shipment editor shows the customer. |
| 2 | Click **Product Search**, **Include** one product, then **Add Selected to Order**. | The product is on the shipment. |
| 3 | Click **Save & Send to Bump Bar**. | The shipment is saved. |
| 4 | Open the **In Bump Bar** tab. | The new shipment is listed. |

## Group 06 - Quotes

Source: `qa/requirements/orders-quote.md`. Group precondition: Orders is enabled for the company. Read-only cases never click **Add Order**, **Add Quote**, **Add Return**, **Copy Order**, **Convert to Order**, **Delete**, **Save** or **Send**. Cases `-10` to `-13` create records (**Add Quote** saves one on click): each run needs explicit approval, and until deletion is verified they are to be gated by `ALLOW_QUOTE_MUTATION=1` (proposed, not implemented).

### 06-ORD-QTE-01 - Add Quote is offered to Tech and Non-Tech users

> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Tech User and Non-Tech User — Cake & Wedding Cottage (`tech_user`, `non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Read-only: never click **Add Quote**. |
| Requirements | REQ-ORD-024 |
| Priority | P1 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Orders** as each role. | **Add Quote** is listed and a **Quotes (n)** tab is shown. |

### 06-ORD-QTE-02 - Distribu-HQ offers no Add Quote

> Clarification needed: Q-ORD-024 — is a Master Retailer meant to create quotes only through Copy Order?
>
> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Read-only. |
| Requirements | REQ-ORD-024 |
| Priority | P2 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Orders**. | No **Add Quote** is listed; the **Copy Order** type list includes **Quote**. |

### 06-ORD-QTE-03 - The Quotes queue lists only quotes

> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Evolve has quotes (29 on 2027-01-01). Read-only. |
| Requirements | REQ-ORD-025 |
| Priority | P1 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Orders**, select **Quotes** and click **Search**. | Every row shows Type **Quote**; the range total equals the tab count. |

### 06-ORD-QTE-04 - Quotes grid columns sort on every click

> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Evolve has quotes. Read-only. |
| Requirements | REQ-ORD-025, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Quotes**, click each column header twice (Type, Order Source, Order Date, Order #, PO #, Customer, Total Order Price, Sales Rep). | Each click flips that column to the opposite order. |

### 06-ORD-QTE-05 - A Quotes search with no match shows the empty message

> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Read-only. The tab count follows the filter (BUG-040). |
| Requirements | REQ-ORD-025, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Quotes**, type a value that matches nothing in **PO #** and click **Search**. | "There are no matching orders in this queue." and no rows. |

### 06-ORD-QTE-06 - Find a quote by Order Number and by PO #

> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | A listed quote with a PO #. Read-only. |
| Requirements | REQ-ORD-025 |
| Priority | P2 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Quotes**, search by the quote's **Order Number**. | Only that quote is listed. |
| 2 | Click **Clear**, then search by its **PO #**. | The quote is listed, and every row matches the PO #. |

### 06-ORD-QTE-07 - An opened quote offers the quote actions

> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | A listed quote. Read-only: click no action button. |
| Requirements | REQ-ORD-026 |
| Priority | P1 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Quotes**, click a quote row. | **Modify Order** opens with **Order Type** Quote and the quote's Order Number. |
| 2 | Read the action buttons. | **Convert to Order**, **Delete**, **Email** and **Print** are shown. |

### 06-ORD-QTE-08 - Emailing a quote does not call it an invoice

> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | A listed quote. Read-only: never click **Send**. Fails while BUG-048 is open. |
| Requirements | REQ-ORD-028 |
| Priority | P2 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open a quote and click **Email**. | Subject, message and attachment name refer to a quote, not an invoice. |
| 2 | Click **Cancel**. | The dialog closes and nothing is sent. |

### 06-ORD-QTE-09 - Print Price List on a quote follows the Order setting

> Clarification needed: Q-ORD-029 — what the setting shows on screen and in the PDF; checking both states needs a settings change.
>
> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Orders` |
| Precondition | A CWC quote. Changes a company setting: needs approval. |
| Requirements | REQ-ORD-029 |
| Priority | P3 |
| Tags | @regression @orders @writes-cwc |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Turn **Enable Print Price List Button On Quotes** on, save and open a quote. | **Print Price List** is offered. |
| 2 | Turn the setting off, save and reopen the quote. | **Print Price List** is not offered. |

### 06-ORD-QTE-10 - Create a quote

> Clarification needed: Q-ORD-026 — required fields, numbering and cleanup. Add Quote creates the record on click; needs per-run approval.
>
> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | CWC only. A `QA-AUTO-` customer and product. Leaves records. |
| Requirements | REQ-ORD-024 |
| Priority | P1 |
| Tags | @regression @orders @writes-cwc @quote-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add Quote**, set the customer, add one item and click **Save & Continue**. | The quote is saved with Order Type **Quote**. |
| 2 | Open **Quotes** and search by its number. | It is listed once; the count rose by one. |

### 06-ORD-QTE-11 - Convert a quote to an order

> Clarification needed: Q-ORD-027 — conversion rules (price and tax lock, stock, number). The button acts with no confirmation.
>
> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | CWC only. A `QA-AUTO-` quote. Leaves records. |
| Requirements | REQ-ORD-027 |
| Priority | P1 |
| Tags | @regression @orders @writes-cwc @quote-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the quote and click **Convert to Order**. | Order Type becomes **Order**. |
| 2 | Check **Quotes** and **Open Orders**. | It left Quotes and is listed once under Open Orders, with the same lines and total. |

### 06-ORD-QTE-12 - Delete a quote

> Clarification needed: Q-ORD-026 — where a deleted quote goes and whether it can be restored. Needs per-run approval.
>
> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | CWC only. A `QA-AUTO-` quote. |
| Requirements | REQ-ORD-026 |
| Priority | P2 |
| Tags | @regression @orders @writes-cwc @quote-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the quote, click **Delete** and confirm. | It leaves **Quotes** and is listed under **Deleted**. |

### 06-ORD-QTE-13 - Leaving a new quote unsaved creates no quote

> Clarification needed: Q-ORD-026 — the app creates the record on click (same contradiction as 01-ORD-ADD-07).
>
> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | CWC only. Leaves a record if the app behaves as observed. |
| Requirements | REQ-ORD-024 |
| Priority | P2 |
| Tags | @regression @orders @writes-cwc @quote-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add Quote**, then **Back to Orders** without entering anything. | The **Quotes** count is unchanged. |

### 06-ORD-QTE-14 - Who may create, convert and delete quotes

> Clarification needed: Q-ORD-028 — permissions and the "Open Quotes" module.
>
> Revised 2027-01-01 per review: new TC from `orders-quote.md`.

| Field | Value |
| --- | --- |
| Role | Tech User and Non-Tech User — Cake & Wedding Cottage |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Rules not defined. |
| Requirements | REQ-ORD-024, REQ-ORD-027 |
| Priority | P2 |
| Tags | @regression @orders |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Compare the quote actions offered to each role. | They match the permission rules. |

## Group 07 - Returns

Source: `qa/requirements/orders-return.md`. Group precondition: Orders is enabled for the company. Read-only cases never click **Add Return**, **Copy Order**, **Return Order**, **Delete**, **Save** or **Submit**.

### 07-ORD-RET-01 - Add Return is offered at CWC and Evolve

> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User and Non-Tech User — Cake & Wedding Cottage (`tech_user`, `non_tech_user`, credentials from .env); Sub Retailer 1 — Evolve (`sub_retailer_1`) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Read-only: never click **Add Return**. |
| Requirements | REQ-ORD-030 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Orders** as each role. | **Add Return** is listed. No request creating an order is sent. |

### 07-ORD-RET-02 - Distribu-HQ offers no Add Return

> Clarification needed: Q-ORD-030 — is a Master Retailer meant to create returns only through Copy Order?
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Read-only. |
| Requirements | REQ-ORD-030 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Orders**. | No **Add Return** is listed; the **Copy Order** type list includes **Return**. |

### 07-ORD-RET-03 - The return editor records returned quantities and offers no Email

> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Return/{id}` |
| Precondition | Read-only: open an ID that does not exist (for example `100000`); click nothing. |
| Requirements | REQ-ORD-032 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Orders/Return/100000`. | No record data is shown; the lines table is empty and **Total** is `$0.00`. |
| 2 | Read the lines table and the quick add row. | Columns are **Item Code**, **Description**, **Unit of Measure**, **Qty Returned**, **Price**, **Extended Price**, **Tax Amt**, **Tax Code**, **Sort Order**; no **Qty Available**; the quantity field is **Quantity Returned**. |
| 3 | Look for an **Email** action. | No **Email** button is shown. |

### 07-ORD-RET-04 - The return route shows a normal order in the order editor

> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Return/{id}` |
| Precondition | A deleted Distribu-HQ order exists (ID `189155`). Read-only. |
| Requirements | REQ-ORD-031 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Orders/Return/189155`. | The browser lands on `/Orders/Edit/189155` with **Order Type** `Order`. |

### 07-ORD-RET-05 - An existing return opens in the return editor

> Clarification needed: Q-ORD-031 — no return record exists in any safe company; which queue lists returns?
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | A return exists (none on 2027-01-01). Read-only. |
| Requirements | REQ-ORD-031, REQ-ORD-032 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search the queue that lists returns and click a row of Type **Return**. | `/Orders/Return/{id}` opens with **Order Type** `Return` and its Order Number; totals are shown with the sign defined by Q-ORD-032. |

### 07-ORD-RET-06 - Create a return and find it in the Orders list

> Clarification needed: Q-ORD-031, Q-ORD-037 — **Add Return** saves a record on click; queue and cleanup unverified.
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Cake & Wedding Cottage only; `QA-AUTO-` customer and product. Writes: needs explicit approval per run; gate `ALLOW_RETURN_MUTATION=1` (proposed, not implemented). Restore: **Delete** the return. |
| Requirements | REQ-ORD-030, REQ-ORD-031 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add Return**, **Set Customer**, add one product with **Quantity Returned** `1`, click **Save & Continue**. | A success message is shown and the record is saved. |
| 2 | Open **Orders** and search the queue. | The record is listed with Type **Return**. |

### 07-ORD-RET-07 - Delete an unprocessed return

> Clarification needed: Q-ORD-037 — can it be deleted, and does anything remain?
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Return/{id}` |
| Precondition | Cake & Wedding Cottage only; `QA-AUTO-` customer and product. Writes: needs explicit approval per run; gate `ALLOW_RETURN_MUTATION=1` (proposed, not implemented). Note stock and customer balance first. |
| Requirements | REQ-ORD-031 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create and save a return, then click **Delete** and **YES**. | The return moves to **Deleted**. |
| 2 | Read the product stock and the customer balance. | Both equal the noted values. |

### 07-ORD-RET-08 - Return quantities are validated

> Clarification needed: Q-ORD-035 — limits for zero, negative, decimal and over-returned quantities are unknown.
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Return/{id}` |
| Precondition | Cake & Wedding Cottage only; `QA-AUTO-` customer and product. Writes: needs explicit approval per run; gate `ALLOW_RETURN_MUTATION=1` (proposed, not implemented). Restore: delete the return. |
| Requirements | REQ-ORD-032 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On a new return add a product with **Quantity Returned** `0`, `-1`, `1.5` and `999999999` in turn. | Each is rejected with a clear message or handled as Q-ORD-035 defines; no silent change of the value. |
| 2 | Add a gift card item. | "Cannot add gift card item in Return." and no line is added. |

### 07-ORD-RET-09 - Processing a return creates an invoice with the return amounts

> Clarification needed: Q-ORD-032, Q-ORD-034 — sign, tax and tenders are unknown. Permanent: a processed return cannot be edited.
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Return/{id}` |
| Precondition | Cake & Wedding Cottage only; `QA-AUTO-` customer and product. Writes: needs explicit approval per run; gate `ALLOW_RETURN_MUTATION=1` (proposed, not implemented). No restore known. |
| Requirements | REQ-ORD-033 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Save a return with one product, click **Return Order**. | The tender dialog shows the amount due for the return. |
| 2 | Choose a tender and click **Submit** once. | The return is completed once; the invoice amounts match the editor. |

### 07-ORD-RET-10 - A processed return puts stock back

> Clarification needed: Q-ORD-033 — when stock returns, and whether damaged goods can be excluded.
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Return/{id}` |
| Precondition | Cake & Wedding Cottage only; `QA-AUTO-` customer and product. Writes: needs explicit approval per run; gate `ALLOW_RETURN_MUTATION=1` (proposed, not implemented). Permanent stock change. |
| Requirements | REQ-ORD-034 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Note the product quantity on hand, process a return of quantity `1`, then read it again. | Quantity on hand changes as Q-ORD-033 defines (expected `+1`). |

### 07-ORD-RET-11 - A return on account credits the customer

> Clarification needed: Q-ORD-034 — whether a return creates AR credit and how it is shown.
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Return/{id}` |
| Precondition | Cake & Wedding Cottage only; `QA-AUTO-` customer and product. Writes: needs explicit approval per run; gate `ALLOW_RETURN_MUTATION=1` (proposed, not implemented). Permanent AR change. |
| Requirements | REQ-ORD-034 |
| Priority | P1 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Process a return to the customer account, then open the customer statement. | The credit appears once, with the return amount. |

### 07-ORD-RET-12 - A printed return is titled as a return

> Clarification needed: Q-ORD-038 — expected document title; no return record to print.
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Return/{id}` |
| Precondition | A processed return exists. Read-only: **Print** only. |
| Requirements | REQ-ORD-033 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Print**. | The document names itself a return (wording per Q-ORD-038) and shows the return amounts. |

### 07-ORD-RET-13 - Who may create and process returns

> Clarification needed: Q-ORD-036 — permission rules, including the POS **Returns** permission.
>
> Revised 2027-01-01 per review: new TC from `orders-return.md`.

| Field | Value |
| --- | --- |
| Role | Tech User and Non-Tech User — Cake & Wedding Cottage (`tech_user`, `non_tech_user`, credentials from .env); Sub Retailer 1 — Evolve (`sub_retailer_1`) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | Read-only until the rule is known. |
| Requirements | REQ-ORD-030 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Compare the return actions of each role with the rule of Q-ORD-036. | Each role sees only what the rule allows. |
