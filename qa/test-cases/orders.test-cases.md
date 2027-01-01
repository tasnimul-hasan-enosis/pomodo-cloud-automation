# Pomodo Cloud test cases

Source analysis: `qa/analysis/orders.analysis.md` · Last synced with live app: 2027-01-01 (stale clarification callouts removed after QA review) · Owner: QA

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
| Tags | @regression @ord @cascade |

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

> Clarification needed: Q-ORD-001 — form fields and flow are unspecified; only that the page opens is asserted.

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

> Clarification needed: Q-ORD-001 — New Order form fields/flow (explored in Stage 3).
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
| 1 | Note the **Open Orders (n)** count, create an order with the QA-AUTO product/customer, reference `QA-AUTO-<timestamp>` [fields TBD — verify in exploration]. | The order is saved (flow per Q-ORD-001). |
| 2 | Open **Orders**, search **Ref** for `QA-AUTO-<timestamp>` under **Open Orders**. | The order is listed and the tab count is n+1. |

### 01-ORD-ADD-09 - Delete a test order moves it to Deleted

> Clarification needed: Q-ORD-001 — depends on 01-ORD-ADD-08 (New Order form explored in Stage 3); the delete control label is not yet known.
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
| 1 | Delete the test order [control label TBD — verify in exploration]. | The order leaves **Open Orders**. |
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

> Clarification needed: Q-ORD-001 — the `QA-AUTO-` seed order is created by the test (Q-ORD-004 answered 2026-12-09) once the New Order form is explored.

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

> Clarification needed: Q-ORD-010 — empty-state wording; only "empty grid, no error page" is asserted.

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
| 1 | Enter `QA-NOPE-99999` in **Order Number** and click **Search**. | The grid is empty and no error page is shown. |
| 2 | Click **Clear**, enter `QA-NOPE-99999` in **Item Code** and click **Search**. | The grid is empty and no error page is shown. |

### 02-ORD-FLT-10 - Non-numeric text in Total

> Clarification needed: Q-ORD-010 — validation behaviour for non-numeric amounts.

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
| 1 | Enter `abc` in the **Total** amount and click **Search**. | Behaviour per Q-ORD-010 (not asserted); no error page. |

### 02-ORD-FLT-11 - Amount boundaries

> Clarification needed: Q-ORD-010 — limits and handling of boundary values.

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
| 1 | For **Total** use `0`, `-1`, `0.01` and `999999999999` with each operator and click **Search**. | Behaviour per Q-ORD-010 (not asserted); no error page. |
| 2 | For **Quantity of Items** and **Quantity Back Ordered** use `0` with each operator. | Behaviour per Q-ORD-010 (not asserted); no error page. |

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

> Clarification needed: Q-ORD-001 — the `QA-AUTO-` seed order used to verify matching rows is created by the test (Q-ORD-004 answered 2026-12-09) once the New Order form is explored.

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

> Clarification needed: Q-ORD-010 — whitespace handling.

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
| 1 | Enter only spaces, then a padded value, in **Order Number** and **Ref** and click **Search**. | Behaviour per Q-ORD-010 (not asserted); no error page. |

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

> Clarification needed: Q-ORD-010 — empty-state wording when a queue has 0 orders.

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

> Clarification needed: Q-ORD-001 — `QA-AUTO-` seed orders are created by the test (Q-ORD-004 answered 2026-12-09) once the New Order form is explored.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | At least one seeded order is listed. Read-only. |
| Requirements | REQ-ORD-010 |
| Priority | P2 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Select All**. | Every order row in the grid is selected. |
| 2 | Click **Uncheck Selected Items**. | All rows are unselected. |

### 04-ORD-BAT-03 - Export actions download files

> Clarification needed: Q-ORD-001 — `QA-AUTO-` seed orders are created by the test (Q-ORD-004 answered 2026-12-09) once the New Order form is explored; Q-ORD-008 — format/content of the exports (only "a file is downloaded" is asserted).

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

> Clarification needed: Q-ORD-001 — `QA-AUTO-` seed orders are created by the test (Q-ORD-004 answered 2026-12-09) once the New Order form is explored; Q-ORD-007 — what Print, Print Both and Print Packing List produce.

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

> Clarification needed: Q-ORD-001 — `QA-AUTO-` seed orders are created by the test once the New Order form is explored.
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

> Clarification needed: Q-ORD-012 — behaviour with no selection (disabled, message, error); not asserted.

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
| 1 | Click **Print**, **Export Order Bill to Address** and **Copy Order** with nothing selected. | Behaviour per Q-ORD-012; no error page and no data is created. |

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

> Clarification needed: Q-ORD-001 — a large `QA-AUTO-` seed set is created by the test (Q-ORD-004 answered 2026-12-09) once the New Order form is explored; paging/select-all scope is unspecified.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Orders/Index` |
| Precondition | More orders than one page (seed data). Read-only. |
| Requirements | REQ-ORD-017 |
| Priority | P3 |
| Tags | @regression @ord |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sort by a column, page through the grid and use **Select All**. | Sorting and paging work without error; select-all scope per Q-ORD-004. |

### 04-ORD-BAT-09 - Long text in the grid

> Clarification needed: Q-ORD-001 — the `QA-AUTO-` seed order with a very long Customer Note/customer name is created by the test (Q-ORD-004 answered 2026-12-09) once the New Order form is explored.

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

> Clarification needed: Q-ORD-001 — `QA-AUTO-` seed orders for a non-empty export are created by the test (Q-ORD-004 answered 2026-12-09) once the New Order form is explored.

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
