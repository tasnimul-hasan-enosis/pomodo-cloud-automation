# Pomodo Cloud test cases

Source analysis: `qa/analysis/inventory.analysis.md` · Last synced with live app: 2026-12-09 · Owner: QA

## Group 01 - Inventory landing page and access

Source: `qa/requirements/inventory.md`, §1 and §11. Group precondition: Test users exist for CWC (`tech_user`, `non_tech_user`) and Distribu-HQ (`master_retailer`); read-only.

### 01-INV-NAV-01 - tech_user sees the CWC Inventory sub-modules

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-001 |
| Priority | P0 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Tech User and click **Inventory** in the navbar. | `/Inventory/Index` opens. |
| 2 | Read the list of sub-modules. | These 9 are listed: **Products**, **Product Quick Add**, **Price Check/Change**, **Purchase Orders**, **Inventory Transfer In/Out**, **Buy Down/Price Changes**, **Vendors**, **Departments & Categories**, **Physical Inventory**. |
| 3 | Check for entries that must not be listed. | **Inventory Snapshot**, **Manufacturers** and **Location Quantities** are not listed. |

### 01-INV-NAV-02 - non_tech_user sees the CWC sub-modules plus Inventory Snapshot

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-002 |
| Priority | P0 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Non-Tech User and click **Inventory** in the navbar. | `/Inventory/Index` opens. |
| 2 | Read the list of sub-modules. | The same 9 sub-modules as for tech_user are listed. |
| 3 | Check for **Inventory Snapshot**. | **Inventory Snapshot** is listed as well. |

### 01-INV-NAV-03 - master_retailer sees the HQ Inventory sub-modules

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-003 |
| Priority | P0 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer and click **Inventory** in the navbar. | `/Inventory/Index` opens. |
| 2 | Read the list of sub-modules. | These 10 are listed: **Products**, **Product Quick Add**, **Price Check/Change**, **Purchase Orders**, **Inventory Transfer In/Out**, **Buy Down/Price Changes**, **Manufacturers**, **Departments & Categories**, **Inventory Snapshot**, **Location Quantities**. |
| 3 | Check for entries that must not be listed. | **Vendors** and **Physical Inventory** are not listed. |

### 01-INV-NAV-04 - tech_user opens Inventory Snapshot by direct URL

> Clarification needed: Q-INV-003 — is Inventory Snapshot meant to be reachable by URL for tech_user although it is absent from the menu? Observed baseline: the page opens.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-005 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Tech User and open `BASE_URL` + `/Inventory/InventoryValueBatch` directly. | The Inventory Snapshot page opens (observed baseline, intent unconfirmed). |
| 2 | Check the Inventory landing page menu. | **Inventory Snapshot** is not listed there. |

### 01-INV-NAV-05 - sub_retailer_1 requesting Inventory gets no server error

> Revised 2026-12-09 per review: Q-INV-004 answered — SETUP-02 enables Inventory for Evolve, so a working Inventory page is expected (was: access denied or working page). HTTP 500 seen before setup (suspected D1/D2) is not drafted as a bug in this phase.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Logged in; read-only, no data changed. |
| Requirements | REQ-INV-006 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Sub Retailer 1 (select the company **Evolve** if asked) and open `BASE_URL` + `/Inventory/Index`. | The response is not HTTP 500. |
| 2 | Inspect the page content. | A working Inventory page with its sub-module links is displayed [sub-module set TBD — verify in exploration]; no stack trace, exception text or server path is shown. |

### 01-INV-NAV-06 - Anonymous access to Inventory redirects to login

> Clarification needed: Q-INV-006 — whether the original URL is preserved via `ReturnUrl` after login is not specified.

| Field | Value |
| --- | --- |
| Role | Anonymous (not logged in, no credentials) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | No active session. Logged in; read-only, no data changed. |
| Requirements | REQ-INV-041 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `BASE_URL` + `/Inventory/Products` without logging in. | The browser is redirected to the login page. |
| 2 | Repeat for `/Inventory/Index`. | The browser is redirected to the login page; no Inventory content is shown. |

### 01-INV-NAV-07 - tech_user opens a sub-module not enabled for CWC by URL

> Clarification needed: Q-INV-006 — expected outcome for a sub-module not enabled for the company is undefined (denial vs message).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Manufacturers` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-001 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Tech User and open `BASE_URL` + `/Inventory/Manufacturers`, then `/Inventory/LocationQuantities`. | No unhandled server error; access is denied or a not-available message is shown (wording per Q-INV-006). |
| 2 | Inspect the page for data. | No Manufacturers or Location Quantities data of any company is displayed. |

### 01-INV-NAV-08 - master_retailer opens a sub-module not enabled for HQ by URL

> Clarification needed: Q-INV-006 — expected outcome for a sub-module not enabled for the company is undefined (denial vs message).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Vendors` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-003 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer and open `BASE_URL` + `/Inventory/Vendors`, then `/Inventory/PhysicalInventories`. | No unhandled server error; access is denied or a not-available message is shown (wording per Q-INV-006). |
| 2 | Inspect the page for data. | No Vendors or Physical Inventory data is displayed. |

### 01-INV-NAV-09 - master_retailer sees only Distribu-HQ inventory data

> Clarification needed: Q-INV-018 — stable seed Item Codes per company are not yet known; Q-INV-016 — master scope vs sub-retailer data.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-040 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer, open **Inventory → Products**, click **Search** with no filters. | Rows are displayed. |
| 2 | Scan the grid and the **Manufacturer** and **Department** filter lists. | Only Distribu-HQ data appears; no Cake & Wedding Cottage or Evolve company data is visible. |

### 01-INV-NAV-10 - tech_user sees only Cake & Wedding Cottage inventory data

> Clarification needed: Q-INV-018 — stable seed Item Codes per company are not yet known.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-040 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Tech User, open **Inventory → Products**, click **Search** with no filters. | Rows are displayed. |
| 2 | Scan the grid rows. | Only Cake & Wedding Cottage data appears; no Distribu-HQ or Evolve data is visible. |

### 01-INV-NAV-11 - master_retailer cannot read another company record by editing an ID in the URL

> Clarification needed: Q-INV-006 — expected denial wording for another company record is undefined; Q-INV-018 — no known foreign record IDs.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Logged in; read-only, no data changed. Needs the ID of a record of another company (CWC). |
| Requirements | REQ-INV-040 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer and open a product or vendor of Distribu-HQ; note the ID in the URL. | The record opens. |
| 2 | Replace the ID in the URL with the ID of a CWC record and load it. | The CWC record is not displayed; an access-denied or not-found outcome is shown, no server error. |

## Group 02 - Products search and grid

Source: `qa/requirements/inventory.md`, §2. Group precondition: Open **Inventory → Products** (`/Inventory/Products`). Run each TC for `tech_user`, `non_tech_user` and `master_retailer` (data-driven, each in its own company); the Role row names the primary role.

### 02-INV-PRD-01 - Products page shows all filters and buttons

> Revised 2026-12-09 per review: CWC live filter set recorded — no **Manufacturer** filter for CWC (Manufacturers is not a CWC sub-module; verify Distribu-HQ in the INV slice); **Select Categories** appears only after **Multi-Category**; Product Type also offers **Kit**; extra filters Qty on Hand, Qty Committed, Qty on PO/Transfer/Return, Price, Tax Group, Automatic Discount and the company custom field Vendor Reorder #. Filters load asynchronously (wait for **Active?**).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-007 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in and open **Inventory → Products**. | The Products page opens. |
| 2 | Wait for the **Active?** filter, then check the filters. | **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Product Type** (Select Item Type, Standard, Kit, Non-Inventory, Auto-Return), **Package Type**, **Active?** (Active, Inactive, Both), **Qty on Hand**, **Qty Committed**, **Qty on PO/Transfer/Return**, **Price**, **Tax Group** and **Automatic Discount** are present (CWC also shows its custom field **Vendor Reorder #**); **Manufacturer** is present only for companies with the Manufacturers sub-module (Distribu-HQ). |
| 3 | Check the buttons. | **Search**, **Clear Filter**, **Add** (link), **Export Grid**, **Multi-Category** and **Product Search Grid Options** are present; **Select Categories** appears after clicking **Multi-Category**. |

### 02-INV-PRD-02 - Products grid is empty until Search is clicked

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-008 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Products** without entering anything. | No product rows are displayed. |
| 2 | Click **Search**. | Product rows are displayed (grid populated). |

### 02-INV-PRD-03 - Search by Item Code returns only the matching product

> Clarification needed: Q-INV-018 — stable seed Item Codes per company are not yet known; Q-INV-007 — exact vs partial matching is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. A known Item Code of the signed-in company is needed. |
| Requirements | REQ-INV-009 |
| Priority | P0 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Products**; enter a known Item Code in **Item Code**. | The value is accepted. |
| 2 | Click **Search**. | Only the product(s) with that Item Code are listed. |

### 02-INV-PRD-04 - Search with combined Description and Department filters

> Clarification needed: Q-INV-007 — filter semantics (partial/exact, case) are not specified.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-009 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter a known Description text and select a matching **Department**. | Both filters hold the entered values. |
| 2 | Click **Search**. | Every listed product satisfies both the Description and the Department filter. |

### 02-INV-PRD-05 - Active? filter restricts results

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-010 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Active?** = **Active** and click **Search**. | All listed rows show Active in the **Active** column. |
| 2 | Select **Active?** = **Inactive** and click **Search**. | All listed rows show Inactive in the **Active** column. |
| 3 | Select **Active?** = **Both** and click **Search**. | Rows with both values appear (union of the two previous results). |

### 02-INV-PRD-06 - Clear Filter resets all filter inputs

> Clarification needed: Q-INV-007 — the effect of Clear Filter on the grid is not specified; only the filter inputs are asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-011 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Fill **Item Code**, **Description**, **Department** and set **Active?** = **Inactive**. | The values are shown. |
| 2 | Click **Clear Filter**. | All filter inputs return to their default (empty / default selection). |

### 02-INV-PRD-07 - Products grid shows the specified columns

> Revised 2026-12-09 per review: live CWC grid columns recorded (they follow the saved **Product Search Grid Options**): no Manufacturer and no Avg Price column for CWC; Primary Vendor, Vendor Re-order Number, Sub Type, Qty Available, Price, Weighted Average Cost, Tax Group, Automatic Discount Name and Email Low Stock are shown. Distribu-HQ to be recorded in the INV slice.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-012 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Products** and click **Search**. | The grid is populated. |
| 2 | Read the column headers (CWC, current saved grid options). | Headers are: **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Primary Vendor**, **Vendor Re-order Number**, **Product Type**, **Pkg Type**, **Sub Type**, **Active**, **Qty on Hand**, **Qty Committed**, **PO/Transfer/Return Qty**, **Qty Available**, **Price**, **Weighted Average Cost**, **Tax Group**, **Automatic Discount Name**, **Email Low Stock**. |

### 02-INV-PRD-08 - Hide a column through Product Search Grid Options

> Revised 2026-12-09 per review: **Product Search Grid Options** is an inline collapsible panel (group "Default Options (Click "Save" to remember the settings for future)"), not a dialog; toggles are buttons named "Show …" whose state is only an icon (OBS-011).

> Clarification needed: Q-INV-017 — whether the preference is stored per user or per company is unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Changes a saved grid preference. Restore: re-enable the column and **Save** again. |
| Requirements | REQ-INV-013 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Product Search Grid Options**. | The options panel expands with 20 "Show …" toggles (e.g. **Show Description**, **Show Department**, **Show Price**) and **Save**. |
| 2 | Turn off **Show Description** and click **Save**. | The setting is saved without an error. |
| 3 | Click **Search**. | The **Description** column is no longer displayed in the grid. |
| 4 | Restore: turn **Show Description** on again in **Product Search Grid Options** and click **Save**; click **Search**. | The **Description** column is displayed again. |

### 02-INV-PRD-09 - Export Grid starts a download

> Clarification needed: Q-INV-008 — export format, filename and content are not specified; only the download start is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-014 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search**, then click **Export Grid**. | A file download starts. |

### 02-INV-PRD-10 - Select Categories and Multi-Category choose several categories

> Revised 2026-12-09 per review: live flow — **Multi-Category** turns the Category select into a **Select Categories** button (disabled until a Department is chosen) that opens the modal **Select Categories** (Name search, letter bar, Select per row, Select All, Uncheck Selected Items, **Add Selected Categories (n)**, Close). Escape does not close it (OBS-006).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-015 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Department** = `Cake` and click **Multi-Category**. | The Category select is replaced by an enabled **Select Categories** button. |
| 2 | Click **Select Categories**. | The modal **Select Categories** opens with a category grid ("Showing 1 - 10 of N"). |
| 3 | Click **Select** in two rows (e.g. **Baking Cups** and **Boxes**) and click **Add Selected Categories (2)**. | The modal closes and the Categories filter shows both selections. |
| 4 | Click **Search**. | Results are limited to the two selected categories. |

### 02-INV-PRD-11 - Filter controls expose their visible label as accessible name

> Clarification needed: Q-INV-005 — confirm the Manufacturer filter label is meant to read "Manufacturer".
>
> Revised 2026-12-09 per review: CWC live (suspected D7): **Department** is named "Department Tax Group", **Qty on Hand** "Qty on Hand Qty on PO/Transfer/Return", and **Tax Group**, **Qty Committed**, **Qty on PO/Transfer/Return** have no accessible name — the TC keeps the correct expectation and now lists these filters too. The Manufacturer check runs for Distribu-HQ only.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. Known suspected defect D3: the Manufacturer filter label currently reads "Department"; this TC keeps the correct expectation. |
| Requirements | REQ-INV-016 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Locate each filter by its visible label: **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Product Type**, **Package Type**, **Active?**, **Qty on Hand**, **Qty Committed**, **Qty on PO/Transfer/Return**, **Price**, **Tax Group**, **Automatic Discount**. | Each control is found by its label with an accessible name equal to the visible label. |
| 2 | As `master_retailer` (Distribu-HQ) check the **Manufacturer** filter specifically. | Its label reads **Manufacturer** (not **Department**). |

### 02-INV-PRD-12 - Add opens the new product form

> Clarification needed: Q-INV-002 — required fields and validation of the product form are not specified; only that the form opens is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. Do not save. |
| Requirements | REQ-INV-017 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**. | A new product form opens. |
| 2 | Leave without saving (cancel/back). | No product is created. |

### 02-INV-PRD-13 - Search with an Item Code that matches nothing

> Revised 2026-12-09 per review: no-results wording recorded from the live app.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-009 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `QA-AUTO-NOMATCH-0000` in **Item Code** and click **Search** (Enter in the field also searches). | The grid shows the single cell **There are no products matching your search.**; no error appears. |

### 02-INV-PRD-14 - Add product with required fields empty is rejected

> Clarification needed: Q-INV-002 — required fields and message wording are undefined.
> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Click **Add**. Nothing must be created. Restore: delete any product created by mistake. |
| Requirements | REQ-INV-017 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add** and click save with all fields empty. | Save is rejected with a validation message per required field (wording per Q-INV-002). |
| 2 | Search Products for `QA-AUTO-`. | No new product exists. |

### 02-INV-PRD-15 - Add product with an existing Item Code is rejected

> Clarification needed: Q-INV-002 — uniqueness rule and message for Item Code are undefined.
> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Needs one QA-AUTO- product to exist. |
| Requirements | REQ-INV-017, REQ-INV-020 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create a product `QA-AUTO-<timestamp>` via **Add**. | The product is saved. |
| 2 | Add a second product with the same Item Code. | The save is rejected or handled per Q-INV-002; no duplicate is created. |
| 3 | Restore: remove/deactivate the QA-AUTO- product. | Cleanup done. |

### 02-INV-PRD-16 - Special characters in filters are escaped

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-009 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` in **Description** and click **Search**. | No script executes and no dialog appears; no error page. |
| 2 | Enter `' OR 1=1` in **Description** and click **Search**. | No error; no unrelated rows are returned (no matches or only legitimate matches). |

### 02-INV-PRD-17 - Script text in a new product description is stored escaped

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-002 — product form fields undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. |
| Requirements | REQ-INV-017 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Add product `QA-AUTO-<timestamp>` with Description `<script>alert(1)</script>` and save. | The product is saved. |
| 2 | Search it on Products. | The Description is rendered as text; no script executes. |
| 3 | Restore: remove/deactivate the product. | Cleanup done. |

### 02-INV-PRD-18 - Network failure during Search shows a recoverable error

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. Abort the search request (route abort / offline). |
| Requirements | REQ-INV-009 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Abort the Search request and click **Search**. | A friendly error is shown; no half-rendered grid. |
| 2 | Restore the network and click **Search** again. | The grid loads and controls are enabled. |

### 02-INV-PRD-19 - Item Code whitespace and letter case in Search

> Clarification needed: Q-INV-007 — trim and case rules are undefined; Q-INV-018 — seed data unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. A known Item Code is needed. |
| Requirements | REQ-INV-009 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search with the known Item Code surrounded by spaces. | Result per Q-INV-007 (trimmed match expected). |
| 2 | Search with the Item Code in upper and in lower case. | Result per Q-INV-007; the same product is found or the rule is documented. |

### 02-INV-PRD-20 - Search without any filter

> Clarification needed: Q-INV-007 — result for an empty filter set and performance expectation are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-009 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search** with all filters at default. | A defined result (rows or a message) appears without timeout or error. |

### 02-INV-PRD-21 - Grid pagination and sorting on a large result set

> Clarification needed: Q-INV-007 — page size, pagination and sortable columns are unspecified.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-009, REQ-INV-012 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search** with no filters. | A large result set loads. |
| 2 | Move to the next page and back. | Pagination works and counts stay consistent. |
| 3 | Sort by a text column and a numeric column (e.g. **Description**, **Qty on Hand**) ascending and descending. | Order is correct for both types. |

### 02-INV-PRD-22 - Refresh and Back after a Search

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-009 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run a Search, refresh the page. | The page loads without error; filter and grid state follow app behaviour (observed and documented). |
| 2 | Navigate to another module and use Back. | The Products page loads without error. |

### 02-INV-PRD-23 - Very long Description in the grid

> Clarification needed: Q-INV-018 — no known product with a long Description.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. Needs a product with a very long Description. |
| Requirements | REQ-INV-012 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search for the product with the long Description. | The text wraps or truncates; the layout is not broken and columns stay aligned. |

## Group 03 - Product Quick Add

Source: `qa/requirements/inventory.md`, §3. Group precondition: Open **Inventory → Product Quick Add** (`/Inventory/ProductQuickAdd`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 03-INV-QAD-01 - Quick Add page shows the entry controls

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-018 |
| Priority | P0 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Product Quick Add**. | The page opens. |
| 2 | Check the controls. | The text **Scan Barcode or Enter Item Code followed by "Enter"**, **Pick Product Style**, **Next** and **Clear** are present. |

### 03-INV-QAD-02 - Entering an Item Code advances to the product entry form

> Clarification needed: Q-INV-010 — behaviour for new vs existing Item Code and the meaning of Pick Product Style/Next are unobserved.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Logged in; read-only, no data changed. Nothing is saved; leave the form without saving. |
| Requirements | REQ-INV-019 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `QA-AUTO-<timestamp>` and press Enter (repeat with **Next**). | The product entry form opens. |
| 2 | Check the form fields. | **Item Code** (Bar Code, required), **Item Description**, **Department**, **Category**, **Manufacturer**, **Pkg Type**, **Vendor**, **Vendor Cost** are present. |

### 03-INV-QAD-03 - Clear resets the Quick Add entry

> Clarification needed: Q-INV-010 — the exact reset behaviour is unobserved.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-019 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `QA-AUTO-<timestamp>` in the Item Code input. | The value is shown. |
| 2 | Click **Clear**. | The entry is reset (input empty / initial state). |

### 03-INV-QAD-04 - Quick Add saves a product that is findable on Products

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-002 — required fields and success message are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. |
| Requirements | REQ-INV-020 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter Item Code `QA-AUTO-<timestamp>`, complete the form (Item Description `QA-AUTO product`, Department, Category, Manufacturer, Pkg Type, Vendor, Vendor Cost `1.00`) and click **Save Products**. | The product is saved (success feedback per Q-INV-002). |
| 2 | Open **Inventory → Products**, filter **Item Code** = `QA-AUTO-<timestamp>`, **Search**. | The product is listed with the entered Description, Department and Category. |
| 3 | Restore: remove/deactivate the product. | Cleanup done. |

### 03-INV-QAD-05 - Add Products to PO from Quick Add

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-011 — target PO selection and PO lifecycle are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Also clean up the PO. |
| Requirements | REQ-INV-021 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter a `QA-AUTO-<timestamp>` product and click **Add Products to PO**. | The product is added to a purchase order (target per Q-INV-011). |
| 2 | Open **Inventory → Purchase Orders** and find the PO. | The PO contains the product. |
| 3 | Restore: remove the PO and the product. | Cleanup done. |

### 03-INV-QAD-06 - Add Category and Add Manufacturer dialogs open and cancel

> Clarification needed: Q-INV-010 — dialog content was not observed.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Logged in; read-only, no data changed. Cancel without saving. |
| Requirements | REQ-INV-022 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On the product entry form click **Add Category**. | An add dialog/form opens. |
| 2 | Cancel it, then click **Add Manufacturer**. | An add dialog/form opens; cancelling leaves data unchanged. |

### 03-INV-QAD-07 - Double-click on Save Products creates one product

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. |
| Requirements | REQ-INV-020 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Complete the form for `QA-AUTO-<timestamp>` and double-click **Save Products**. | The save is processed once. |
| 2 | Search the Item Code on Products. | Exactly one product exists. |
| 3 | Restore: remove/deactivate it. | Cleanup done. |

### 03-INV-QAD-08 - Length limits and Unicode in the product form

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-002 — maximum lengths are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. |
| Requirements | REQ-INV-020 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter Item Description at the maximum length and one character over (`QA-AUTO-` + Unicode/emoji text). | Limits per Q-INV-002; no silent truncation. |
| 2 | Restore: remove any product saved. | Cleanup done. |

## Group 04 - Price Check/Change

Source: `qa/requirements/inventory.md`, §4. Group precondition: Open **Inventory → Price Check/Change** (`/Inventory/PriceCheck`). CWC for tech_user/non_tech_user; HQ message for master_retailer.

### 04-INV-PRC-01 - Price Check/Change is not valid for HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-004 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer and open **Inventory → Price Check/Change**. | The message **This option is not valid for HQ** is shown. |
| 2 | Check the page for price-edit controls. | No price-edit controls are rendered. |

### 04-INV-PRC-02 - Full Product Search filters and Reset in Price Check

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Logged in; read-only, no data changed. Run for tech_user and non_tech_user. |
| Requirements | REQ-INV-023 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Price Check/Change**. | **Full Product Search** shows **Item Code**, **Description**, **Department**, **Category**, **Package Type**, **Product Type**, **Active?**, **Only Show Sellable Products**, **Include All Products in Package Family**, **Search**, **Reset**. |
| 2 | Tick **Only Show Sellable Products** and click **Search**. | Results are filtered accordingly. |
| 3 | Click **Reset**. | All filters are cleared. |

### 04-INV-PRC-03 - Cancel on price edit does not change the price

> Clarification needed: Q-INV-009 — Cancel assumed non-persisting; Warning dialog trigger unknown. Q-INV-001 — QA-AUTO- product creation allowed?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Logged in; read-only, no data changed. Use a QA-AUTO- product only; Cancel is the final action. |
| Requirements | REQ-INV-024 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search a `QA-AUTO-` product and open its price edit. | The Cloud and POS prices are shown with **Save & Continue**, **Save**, **Cancel**. |
| 2 | Change the Cloud price and click **Cancel** (confirm the **Warning** dialog if it appears). | The edit closes. |
| 3 | Reopen the price edit. | The original prices are unchanged. |

### 04-INV-PRC-04 - Save a changed Cloud price

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-009 — Cloud vs POS price semantics and role gating (Price Change) are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Restore: set the original price back. |
| Requirements | REQ-INV-024 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the price edit of a `QA-AUTO-` product, change the Cloud price to `9.99` and click **Save**. | The price is saved. |
| 2 | Reopen the price edit. | The Cloud price shows `9.99`. |
| 3 | Restore: set the original price and **Save**. | Original price restored. |

### 04-INV-PRC-05 - Invalid price values are rejected

> Clarification needed: Q-INV-009 — validation rules and wording are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Nothing is saved when validation works. |
| Requirements | REQ-INV-024 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `abc` as Cloud price and click **Save**. | Rejected with a message; price unchanged. |
| 2 | Enter `-1` and click **Save**. | Rejected with a message; price unchanged. |

### 04-INV-PRC-06 - Two tabs edit the same product price

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-009 — conflict behaviour is undefined (last save wins or conflict message).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Restore: set the original price. |
| Requirements | REQ-INV-024 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the same `QA-AUTO-` product price edit in two tabs and save different prices in each. | Last save wins or a conflict message is shown; no error page. |
| 2 | Restore the original price. | Cleanup done. |

## Group 05 - Purchase Orders

Source: `qa/requirements/inventory.md`, §5. Group precondition: Open **Inventory → Purchase Orders** (`/Inventory/PurchaseOrders`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 05-INV-PO-01 - Purchase Orders filters, Search and Reset

> Clarification needed: Q-INV-007 — filter semantics and date formats are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-025 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page and read the filters. | **Order Date**, **PO #**, **Vendor**, **Status**, **Drop Shipped**, **Stage**, **Order/Quote #**, **Item code**, **Product description**, **Customer/Company**, **Reference**, **Time Period Type**, **From**, **To** are present. |
| 2 | Select a **Status** and click **Search**; then set **From**/**To** and **Search**. | Each filter limits the grid accordingly. |
| 3 | Click **Reset**. | All filters are cleared. |

### 05-INV-PO-02 - Copy PO creates a copy

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-011 — what Copy PO copies and the status of the copy are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Also clean up both POs. |
| Requirements | REQ-INV-026 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select a `QA-AUTO-` PO and click **Copy PO**. | A new PO is created (semantics per Q-INV-011). |
| 2 | Restore: remove both POs. | Cleanup done. |

### 05-INV-PO-03 - Start a purchase order with Manual

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-011 — meaning of Manual vs Help and PO deletion are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Also clean up the PO. |
| Requirements | REQ-INV-027 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Manual**. | The PO editor opens. |
| 2 | Add a `QA-AUTO-` product, set Reference `QA-AUTO-<timestamp>` and save. | The PO is saved. |
| 3 | Search by **PO #** / **Reference**. | The PO is listed. |
| 4 | Restore: remove the PO. | Cleanup done. |

### 05-INV-PO-04 - From later than To in the PO date range

> Clarification needed: Q-INV-007 — date-range validation rule is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-025 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Set **From** after **To** and click **Search**. | Rejected or empty result per the defined rule (Q-INV-007), no error page. |
| 2 | Set the same day in both and click **Search**. | That day is included. |

### 05-INV-PO-05 - Special characters in the PO Reference filter

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-025 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` in **Reference** and click **Search**. | No script executes; no error page. |

## Group 06 - Inventory Transfers

Source: `qa/requirements/inventory.md`, §6. Group precondition: Open **Inventory → Inventory Transfer In/Out** (`/Inventory/AllTransfers`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 06-INV-TRF-01 - Transfers filters, Search and Reset

> Clarification needed: Q-INV-007 — filter semantics and Status/Type values are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/AllTransfers` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-028 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page and read the filters. | **Transfer #**, **Requested By**, **Date Created**, **Date Completed**, **# of Products**, **Status**, **Type**, **To/From Name**, **Item Code**, **Item Description**, **Custom Transfer Reference**, **Serial #**, **Line Item Cost** are present. |
| 2 | Filter by **Status**, **Type** and a **Date Created** range, clicking **Search** each time. | The grid honours each filter. |
| 3 | Click **Reset**. | All filters are cleared. |

### 06-INV-TRF-02 - Export Grid on Transfers starts a download

> Clarification needed: Q-INV-008 — export format and content are unspecified; only the download start is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/AllTransfers` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-029 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search**, then **Export Grid**. | A file download starts. |

### 06-INV-TRF-03 - Copy Transfer creates a copy

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-012 — transfer creation entry, copy semantics and deletion are unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/AllTransfers` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Also clean up both transfers. |
| Requirements | REQ-INV-030 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select a `QA-AUTO-` transfer and click **Copy Transfer**. | A copy is created (semantics per Q-INV-012). |
| 2 | Restore: remove both transfers. | Cleanup done. |

### 06-INV-TRF-04 - Date Created range with From later than To

> Clarification needed: Q-INV-007 — date-range validation rule is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/AllTransfers` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-028 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter an inverted **Date Created** range and click **Search**. | Rejected or empty per the defined rule; no error page. |

## Group 07 - Buy Down and Price Changes

Source: `qa/requirements/inventory.md`, §7. Group precondition: Open **Inventory → Buy Down/Price Changes** (`/Inventory/BuyDown`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 07-INV-BDN-01 - Buy Down filters, Search, current-only toggle and Reset

> Clarification needed: Q-INV-013 — Buy Down Type options and value semantics are unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/BuyDown` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-031 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page and read the filters. | **Buy Down Type**, **Buy Down Value**, **Buy Down Name**, **Department**, **Category**, **Item Code**, **Description**, **Package Type**, Current/Saved Base Price ranges are present. |
| 2 | Search by **Buy Down Type** and **Buy Down Name**. | The list is filtered. |
| 3 | Tick **Only Show Current Buy Downs** and click **Search**. | Only current buy downs are listed. |
| 4 | Click **Reset**. | All filters are cleared. |

### 07-INV-BDN-02 - Create and remove a buy down

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-013 — type options, value semantics and validation are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/BuyDown` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. Use a QA-AUTO- product only; never an existing product. |
| Requirements | REQ-INV-032 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Create Buy Down** for a `QA-AUTO-` product with Buy Down Name `QA-AUTO-<timestamp>`. | The buy down is created. |
| 2 | Search by **Buy Down Name**. | The buy down is listed. |
| 3 | Select it and click **Remove Buy Down**. | It is removed from the list. |

### 07-INV-BDN-03 - Bulk-action controls are available (not applied)

> Clarification needed: Q-INV-013 — effect of Select All for Bulk Action and Exempt all Price Levels from Buy Downs is unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/BuyDown` |
| Precondition | Logged in; read-only, no data changed. Do not apply any bulk action. |
| Requirements | REQ-INV-033 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search**, then **Select All for Bulk Action**. | Bulk controls are enabled including **Exempt all Price Levels from Buy Downs**. |
| 2 | Leave without applying. | Nothing is changed. |

## Group 08 - Vendors

Source: `qa/requirements/inventory.md`, §8.1. Group precondition: CWC only: open **Inventory → Vendors** (`/Inventory/Vendors`) as `tech_user` / `non_tech_user`.

### 08-INV-VND-01 - Vendors filters, Search, Clear Filter and Export Grid

> Clarification needed: Q-INV-008 — export format is unspecified; only the download start is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Vendors` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-034 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page. | Filters **Code**, **Name**, **Account #**, **Active?** and buttons **Add**, **Search**, **Clear Filter**, **Export Grid** are present. |
| 2 | Filter by **Name** and **Active?** and click **Search**. | The list is filtered. |
| 3 | Click **Clear Filter**. | Filters are cleared. |
| 4 | Click **Export Grid**. | A file download starts. |

### 08-INV-VND-02 - Add and remove a vendor

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-002 — required fields and validation of the vendor form are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Vendors` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. |
| Requirements | REQ-INV-034 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add** and create vendor `QA-AUTO-<timestamp>`. | The vendor is saved. |
| 2 | Search by **Name**. | The vendor is listed. |
| 3 | Restore: remove/deactivate the vendor. | Cleanup done. |

## Group 09 - Manufacturers

Source: `qa/requirements/inventory.md`, §8.2. Group precondition: HQ only: open **Inventory → Manufacturers** (`/Inventory/Manufacturers`) as `master_retailer`.

### 09-INV-MFR-01 - Manufacturers filters, Search and Reset

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Manufacturers` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-035 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page. | Filters **Name**, **Code**, **Active?** and buttons **Add**, **Search**, **Reset** are present. |
| 2 | Filter by **Name**, **Code** and **Active?** (one at a time) and click **Search**. | The list is filtered. |
| 3 | Click **Reset**. | Filters are cleared. |

## Group 10 - Departments and Categories

Source: `qa/requirements/inventory.md`, §8.3. Group precondition: Open **Inventory → Departments & Categories** (`/Inventory/Departments`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 10-INV-DPT-01 - Departments and Sub Category tabs, search and export

> Clarification needed: Q-INV-008 — export format is unspecified; only the download start is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Departments` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-036 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page. | Tabs **Departments** and **Sub Category** are present; buttons **Add**, **Search**, **Reset**, **Export Data**, **Associate with Category** are present. |
| 2 | Check the filters on each tab. | Filters **Department**, **Active**, **Sub Category**, **Name**, **Category** are present as applicable per tab. |
| 3 | Click **Search** on each tab. | Each tab shows its own grid. |
| 4 | Click **Export Data**. | A file download starts. |

### 10-INV-DPT-02 - Add a department and associate it with a category

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-019 — rules of Associate with Category and deactivation are unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Departments` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: remove/deactivate everything created. |
| Requirements | REQ-INV-036 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add** and create department `QA-AUTO-<timestamp>`. | The department is listed. |
| 2 | Click **Associate with Category** and associate it with a category. | The association is saved. |
| 3 | Restore: remove/deactivate the department. | Cleanup done. |

## Group 11 - Inventory Snapshot

Source: `qa/requirements/inventory.md`, §9.1. Group precondition: Open **Inventory Snapshot** (`/Inventory/InventoryValueBatch`) as `non_tech_user` (CWC) and `master_retailer` (HQ).

### 11-INV-SNP-01 - Snapshot page content and date search

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Logged in; read-only, no data changed. Repeat for `master_retailer` (also shows **Location**). |
| Requirements | REQ-INV-037 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Inventory Snapshot**. | **Auto Batch Frequency**, **BatchId**, **Total Weighted Avg Cost Value**, **Start Date**, **End Date**, **Create Snapshot**, **Search**, **Reset**, **Save PDF**, **Email PDF** are present. |
| 2 | Set **Start Date** and **End Date** and click **Search**. | Only batches in the range are listed with BatchId and Total Weighted Avg Cost Value. |
| 3 | Click **Reset**. | Filters are cleared. |

### 11-INV-SNP-02 - Create Snapshot and Save PDF

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-014 — whether snapshots can be deleted is unknown.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Data-changing; snapshots may be permanent. Restore: delete the snapshot if the app allows it, otherwise record the residue. |
| Requirements | REQ-INV-037 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Create Snapshot**. | A new batch is listed with a BatchId. |
| 2 | Click **Save PDF** for the batch. | A PDF download starts. |

### 11-INV-SNP-03 - Email PDF sends the snapshot by e-mail

> Manual only: Email PDF sends a real e-mail; delivery and PDF content need human verification.
> Clarification needed: Q-INV-014 — recipient and PDF content are undefined.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Do not run in shared QA data. |
| Requirements | REQ-INV-037 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Email PDF** for a batch (use a controlled mailbox). | A confirmation is shown and the PDF arrives at the recipient. |

### 11-INV-SNP-04 - Snapshot with a future or empty date range

> Clarification needed: Q-INV-007 — date-range rules and empty-state wording are undefined.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-037 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Set **Start Date** and **End Date** in the future and click **Search**. | An empty state is shown; no error. |
| 2 | Set **Start Date** after **End Date** and click **Search**. | Rejected or empty per the defined rule. |

## Group 12 - Location Quantities

Source: `qa/requirements/inventory.md`, §9.2. Group precondition: HQ only: open **Location Quantities** (`/Inventory/LocationQuantities`) as `master_retailer`.

### 12-INV-LQT-01 - Location Quantities is empty until Search, then shows per-location quantities

> Clarification needed: Q-INV-016 — whether sub-retailer locations should appear is unconfirmed; Distribu-HQ columns only are observed.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-038 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Location Quantities**. | Product filters are shown and the grid displays **Click search to find**. |
| 2 | Click **Search**. | Rows appear with per-location **Qty on Hand** and **Qty Committed** columns. |

### 12-INV-LQT-02 - Refresh after Search restores the default empty prompt

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-038 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search**, then refresh the page (or use Back). | The page loads; if state is not restored, **Click search to find** is shown again. |

## Group 13 - Physical Inventory

Source: `qa/requirements/inventory.md`, §9.3. Group precondition: CWC only: open **Physical Inventory** (`/Inventory/PhysicalInventories`) as `tech_user` / `non_tech_user`. Edit/Commit are never executed.

### 13-INV-PHY-01 - Physical Inventory filters, Search, Reset and Export Grid

> Clarification needed: Q-INV-015 — Edit/Commit roles are unknown; Commit is never executed. Q-INV-008 — export format unspecified.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PhysicalInventories` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-039 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page. | Filters **Physical Inventory #**, **Description**, **Status**, **Open/Close Date Search Range** and buttons **Add**, **Search**, **Reset**, **Export Grid** are present. |
| 2 | Filter by **Status** and a date range and click **Search**. | The list is filtered. |
| 3 | Click **Reset**. | Filters are cleared. |
| 4 | Click **Export Grid**. | A file download starts. |

### 13-INV-PHY-02 - Physical Inventory date range with Open later than Close

> Clarification needed: Q-INV-007 — date-range validation rule is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PhysicalInventories` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-039 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter an inverted date range and click **Search**. | Rejected or empty per the defined rule; no error page. |
