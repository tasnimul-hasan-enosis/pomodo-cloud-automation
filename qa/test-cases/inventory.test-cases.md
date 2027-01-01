# Pomodo Cloud test cases

Source analysis: `qa/analysis/inventory.analysis.md` · Last synced with live app: 2027-01-01 (product catalogue test cases applied after QA approval) · Owner: QA

## Group 01 - Inventory landing page and access

Source: `qa/requirements/inventory.md`, §1 and §11. Group precondition: Test users exist for CWC (`tech_user`, `non_tech_user`) and Distribu-HQ (`master_retailer`); read-only.

### 01-INV-NAV-01 - tech_user sees the CWC Inventory sub-modules

> Revised 2026-12-11 per review: live tech_user menu also lists **Inventory Snapshot** (10 links, identical to non_tech_user); Manufacturers and Location Quantities are still absent (was: 9 links, Snapshot not listed).
> Clarification needed: Q-INV-022 — Inventory Snapshot for tech_user: intended change or permission regression? The expected result follows the live app until answered.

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
| 2 | Read the list of sub-modules. | These 10 are listed: **Products**, **Product Quick Add**, **Price Check/Change**, **Purchase Orders**, **Inventory Transfer In/Out**, **Buy Down/Price Changes**, **Vendors**, **Departments & Categories**, **Inventory Snapshot**, **Physical Inventory**. |
| 3 | Check for entries that must not be listed. | **Manufacturers** and **Location Quantities** are not listed. |

### 01-INV-NAV-02 - non_tech_user sees the CWC sub-modules plus Inventory Snapshot

> Revised 2026-12-11 per review: live non_tech_user menu is identical to tech_user (10 links incl. Inventory Snapshot); wording aligned with the 01-INV-NAV-01 revision.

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
| 2 | Read the list of sub-modules. | The same 10 sub-modules as for tech_user (01-INV-NAV-01) are listed. |
| 3 | Check for **Inventory Snapshot**. | **Inventory Snapshot** is listed. |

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

### 01-INV-NAV-04 - tech_user opens Inventory Snapshot from the menu and by direct URL

> Revised 2026-12-11 per review: Q-INV-003 answered by the live app — Inventory Snapshot is now in the tech_user menu and also opens by URL (was: URL only, absent from the menu). Intent tracked in Q-INV-022.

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
| 1 | Log in as Tech User and open `BASE_URL` + `/Inventory/InventoryValueBatch` directly. | The page opens with heading **Inventory Snapshot**. |
| 2 | Open **Inventory** and click **Inventory Snapshot** in the sub-module list. | The same page opens. |

### 01-INV-NAV-05 - sub_retailer_1 requesting Inventory gets no server error

> Revised 2026-12-09 per review: Q-INV-004 answered — SETUP-02 enables Inventory for Evolve, so a working Inventory page is expected (was: access denied or working page). HTTP 500 seen before setup (suspected D1/D2) is not drafted as a bug in this phase.
> Revised 2026-12-11 per review: sub-module set recorded live (was `[sub-module set TBD]`): 11 links, no Product Quick Add.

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
| 2 | Inspect the page content. | A working Inventory page lists **Products**, **Price Check/Change**, **Purchase Orders**, **Inventory Transfer In/Out**, **Buy Down/Price Changes**, **Vendors**, **Manufacturers**, **Departments & Categories**, **Inventory Snapshot**, **Physical Inventory**, **Location Quantities**; no stack trace, exception text or server path is shown. |

### 01-INV-NAV-06 - Anonymous access to Inventory redirects to login

> Revised 2026-12-11 per review: Q-INV-006 (ReturnUrl part) answered live — the login URL carries `ReturnUrl` and a successful login lands on the requested Inventory page.

| Field | Value |
| --- | --- |
| Role | Anonymous (not logged in, no credentials) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | No active session. |
| Requirements | REQ-INV-041 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `BASE_URL` + `/Inventory/Products` without logging in. | The browser is redirected to `/Account/Login?ReturnUrl=…` (the requested path); no Inventory content is shown. |
| 2 | Repeat for `/Inventory/Index`. | The browser is redirected to the login page with `ReturnUrl`; no Inventory content is shown. |
| 3 | Log in as Tech User on that login page. | The requested Inventory page (`/Inventory/Index`) opens. |

### 01-INV-NAV-07 - tech_user opens a sub-module not enabled for CWC by URL

> Revised 2026-12-11 per review: Q-INV-006 wording recorded live (was: denial or message, wording TBD).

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
| 1 | Log in as Tech User and open `BASE_URL` + `/Inventory/Manufacturers`. | Heading **Manufacturers** with the text **This module is not activated. Please call for more details!**; no filters, no grid; no server error. |
| 2 | Open `BASE_URL` + `/Inventory/LocationQuantities`. | Heading **This option is not valid for current user.**; no filters, no grid; no server error. |
| 3 | Inspect both pages for data. | No Manufacturers or Location Quantities data of any company is displayed. |

### 01-INV-NAV-08 - master_retailer opens a sub-module not enabled for HQ by URL

> Revised 2026-12-11 per review: Q-INV-006 wording recorded live (was: denial or message, wording TBD).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Vendors` |
| Precondition | Distribu-HQ selected on Select a Company. Logged in; read-only, no data changed. |
| Requirements | REQ-INV-003 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer and open `BASE_URL` + `/Inventory/Vendors`. | Heading **This option is not valid for HQ**; no filters, no grid; no server error. |
| 2 | Open `BASE_URL` + `/Inventory/PhysicalInventories`. | Heading **Physical Inventory** with the text **This module is not activated. Please call for more details!**; no filters, no grid. |
| 3 | Inspect both pages for data. | No Vendors or Physical Inventory data is displayed. |

### 01-INV-NAV-09 - master_retailer sees only Distribu-HQ inventory data

> Clarification needed: HQ Products **Search** with no filters has not been re-checked since it failed on 2026-12-11 (suspected defect INV-D1). Q-INV-018 is answered: seed `QA-AUTO-SEED-001` exists at Distribu-HQ and a filtered search for it succeeded on 2027-01-01. Sub-retailers cannot create products (catalog model, 2027-01-01), so the HQ Products list holds the HQ catalog.
>
> Revised 2026-12-11 per review: blocked — every Distribu-HQ Products search fails after ≈30 s with the toast "Unexpected error while fetching product data." (suspected defect INV-D1). Q-INV-016 is answered for Location Quantities and Inventory Snapshot (HQ sees Distribu-Houston and Evolve); whether the HQ **Products** list may include sub-retailer products still needs PO confirmation, so step 2 is unchanged.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Distribu-HQ selected on Select a Company. Logged in; read-only, no data changed. Allow ≥ 60 s for the search request. |
| Requirements | REQ-INV-040 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer, open **Inventory → Products**, click **Search** with no filters. | Rows are displayed. |
| 2 | Scan the grid and the **Manufacturer** and **Department** filter lists. | Only Distribu-HQ data appears; no Cake & Wedding Cottage or Evolve company data is visible. |

### 01-INV-NAV-10 - tech_user sees only Cake & Wedding Cottage inventory data

> Revised 2027-01-01 per review: Q-INV-018 answered for CWC; seeds `QA-AUTO-SEED-001`/`-002`.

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

> Revised 2027-01-01 per review: Q-INV-006 — another company's record shows no data and a "Failed to find/retrieve" message (CWC product 1417637 may be used).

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
| 2 | Replace the ID in the URL with the ID of a CWC record and load it. | The CWC record's data is not shown; a clear message says it could not be found or is not available; no server error. |

### 01-INV-NAV-12 - master_retailer opens Buy Down/Price Changes from the HQ menu

> Revised 2026-12-11 per review: new TC — the HQ menu lists Buy Down/Price Changes (REQ-INV-003) but the page is not activated for Distribu-HQ (observed 2026-12-11).
> Clarification needed: Q-INV-023 — remove the menu entry for HQ, or activate the module? The expected result records the live outcome until answered.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | Distribu-HQ selected on Select a Company. Logged in; read-only, no data changed. |
| Requirements | REQ-INV-003, REQ-INV-031 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer, open **Inventory** and click **Buy Down/Price Changes**. | `/Inventory/BuyDown` opens with heading **Buy Down/Price Changes** and the text **This module is not activated. Please call for more details!**. |
| 2 | Inspect the page. | No Bulk Edit panel, no filters and no grid are shown; no server error. |

## Group 02 - Products search and grid

Source: `qa/requirements/inventory.md`, §2. Group precondition: Open **Inventory → Products** (`/Inventory/Products`). Run each TC for `tech_user`, `non_tech_user` and `master_retailer` (data-driven, each in its own company); the Role row names the primary role.

### 02-INV-PRD-01 - Products page shows all filters and buttons

> Revised 2026-12-09 per review: CWC live filter set recorded — no **Manufacturer** filter for CWC (Manufacturers is not a CWC sub-module; verify Distribu-HQ in the INV slice); **Select Categories** appears only after **Multi-Category**; Product Type also offers **Kit**; extra filters Qty on Hand, Qty Committed, Qty on PO/Transfer/Return, Price, Tax Group, Automatic Discount and the company custom field Vendor Reorder #. Filters load asynchronously (wait for **Active?**).
> Revised 2026-12-11 per review: Distribu-HQ filter set recorded live: **Manufacturer** present; the page starts in Multi-Category mode (**Categories:** / Select Categories button, no single Category select); Product Type without **Kit**; no Tax Group, Automatic Discount or Vendor Reorder # filters. CWC unchanged.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. Repeat for `master_retailer` (Distribu-HQ). |
| Requirements | REQ-INV-007 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in and open **Inventory → Products**. | The Products page opens. |
| 2 | CWC: wait for the **Active?** filter, then check the filters. | **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Product Type** (Select Item Type, Standard, Kit, Non-Inventory, Auto-Return), **Package Type**, **Active?** (Active, Inactive, Both), **Qty on Hand**, **Qty Committed**, **Qty on PO/Transfer/Return**, **Price**, **Tax Group**, **Automatic Discount** and the custom field **Vendor Reorder #** are present; no **Manufacturer**. |
| 3 | Distribu-HQ: wait for **Active?**, then check the filters. | **Item Code**, **Description**, **Department**, **Categories:** (Select Categories), **Sub Category**, **Manufacturer**, **Product Type** (no Kit), **Package Type**, **Active?**, **Qty on Hand**, **Qty Committed**, **Qty on PO/Transfer/Return**, **Price** are present; no Tax Group, Automatic Discount or Vendor Reorder #. |
| 4 | Check the buttons. | **Search**, **Clear Filter**, **Add** (link), **Export Grid**, **Multi-Category** and **Product Search Grid Options** are present; at CWC **Select Categories** appears after clicking **Multi-Category**. |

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

> Revised 2027-01-01 per review: seed `QA-AUTO-SEED-001` (Q-INV-018); Item Code filter is "contains", case-insensitive (Q-INV-007).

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
| 1 | Open **Inventory → Products**; enter `QA-AUTO-SEED-001` in **Item Code**. | The value is accepted. |
| 2 | Click **Search**. | Only the product(s) with that Item Code are listed. |

### 02-INV-PRD-04 - Search with combined Description and Department filters

> Revised 2027-01-01 per review: stale callout removed. Q-INV-007 answered: Products filters match "contains", case-insensitive.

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

> Revised 2027-01-01 per review: stale callout removed. Q-INV-007: only the filter inputs are asserted.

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
> Revised 2026-12-11 per review: the saved Grid Options changed between runs (shared preference, Q-INV-017), so a fixed list is not stable: the TC now asserts the core columns plus the optional columns that match the **Show …** toggles that are on. Distribu-HQ columns recorded live (headers are readable without a search, INV-D1 blocks only the rows).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. Repeat for `master_retailer`. Read the headers only after the Grid Options have loaded (`GetProductGridShowHideOptions`). |
| Requirements | REQ-INV-012 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Products** and click **Search**. | The grid is populated (Distribu-HQ: see INV-D1). |
| 2 | CWC: read the column headers. | The core columns **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Product Type**, **Pkg Type**, **Active**, **Qty on Hand**, **Qty Committed**, **PO/Transfer/Return Qty**, **Price**, **Tax Group**, **Automatic Discount Name** and the custom field **Vendor Reorder #** are shown. |
| 3 | CWC: open **Product Search Grid Options** and compare the **Show …** toggles with the headers. | Each optional column (**Primary Vendor**, **Vendor Re-order Number**, **Sub Type**, **Qty Available**, **Weighted Average Cost**, **Email Low Stock**) is shown exactly when its toggle is on (2026-12-11: all off). |
| 4 | Distribu-HQ: read the column headers. | **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Manufacturer**, **Product Type**, **Pkg Type**, **Active**, **Qty on Hand**, **Qty Committed**, **PO/Transfer/Return Qty**, **Avg Price** are shown. |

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

> Revised 2027-01-01 per review: stale callout removed. Q-INV-008 answered: CSV with all rows.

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

> Revised 2027-01-01 per review: required fields and messages recorded as observed baseline (Q-INV-002).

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
> Revised 2026-12-11 per review: carries the grid standard REQ-GRID-002 for GRID-INV-01 (register `qa/standards/grid-register.md`); re-verified live 2026-12-11, the pager shows no range label.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-009, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `QA-AUTO-NOMATCH-0000` in **Item Code** and click **Search** (Enter in the field also searches). | No data rows are shown; one message row shows **There are no products matching your search.**; no "Showing X - Y of N" label is shown; no error appears. |

### 02-INV-PRD-14 - Add product with required fields empty is rejected

> Revised 2027-01-01 per review: Q-INV-001 / -002 answered; messages are the observed baseline, wording may change with PM row 93.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Click **Add**. Nothing must be created. Restore: make inactive any product created by mistake. |
| Requirements | REQ-INV-017 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add** and click **Save** with all fields empty. | Save is rejected with "Product Item Code required."; no product is created. |
| 2 | Search Products for `QA-AUTO-`. | No new product exists. |

### 02-INV-PRD-15 - Add product with an existing Item Code is rejected

> Revised 2027-01-01 per review: Q-INV-001 / -002 answered; message is the observed baseline.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: records cannot be deleted; make everything created inactive. Needs one QA-AUTO- product to exist. |
| Requirements | REQ-INV-017, REQ-INV-020 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create a product `QA-AUTO-<timestamp>` via **Add**. | The product is saved. |
| 2 | Add a second product with the same Item Code. | The save is rejected with "This item code is already in use by another product.  Please enter a unique item code."; no duplicate is created. |
| 3 | Restore: make the QA-AUTO- product inactive. | Cleanup done. |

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

### 02-INV-PRD-17 - Script text in a new product description is rejected

> Revised 2027-01-01 per review: Q-INV-001 / -002 answered.
>
> Revised 2027-01-01 per review: the app rejects the save (HTTP 200, `Success:false`) instead of storing the text escaped. REQ-INV-017 does not require the text to be saved; SC-INV-050 was updated to match.
> Minor observation, not asserted: the toast "Input is not valid" appeared twice.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: records cannot be deleted; make everything created inactive. |
| Requirements | REQ-INV-017 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Add product `QA-AUTO-<timestamp>` with Description `<script>alert(1)</script>` and save. | The save is rejected cleanly: the response has `Success:false` (no 500), the message "Input is not valid" is shown, the new-product form stays open, no script runs and there is no console error. |
| 2 | Search the code on Products. | No product is found: nothing was created. |
| 3 | Restore: if a product was created, make it inactive. | Nothing left active. |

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

> Revised 2027-01-01 per review: seed `QA-AUTO-SEED-001`; filters are trimmed and case-insensitive (Q-INV-007, Q-INV-018).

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
| 1 | Search with `  QA-AUTO-SEED-001  ` (spaces around the code). | The spaces are ignored; the seed product is listed. |
| 2 | Search with `qa-auto-seed-001`. | The same product is listed. |

### 02-INV-PRD-20 - Search without any filter

> Revised 2027-01-01 per review: stale callout removed. Q-INV-007 answered: an empty filter set returns all rows.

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

### 02-INV-PRD-21 - Grid pagination on a large result set

> Revised 2027-01-01 per review: stale callout removed. Q-INV-007 answered: page size 10.
>
> Revised 2026-12-11 per review: sorting moved to the grid-standard TC 02-INV-PRD-24 (REQ-GRID-001); this TC keeps pagination. Live: 10 rows per page, label "Showing 1 - 10 of N" (4313 at CWC on 2026-12-11).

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
| 1 | Click **Search** with no filters. | A large result set loads; the pager shows "Showing 1 - 10 of N". |
| 2 | Move to the next page and back. | Pagination works ("Showing 11 - 20 of N", then "Showing 1 - 10 of N") and the total N stays the same. |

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

> Revised 2027-01-01 per review: seed `QA-AUTO-SEED-LONG` carries a 35-character Description, the Add Product maximum (Q-INV-018).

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
| 1 | Search Item Code `QA-AUTO-SEED-LONG`. | The text wraps or truncates; the layout is not broken and columns stay aligned. |

### 02-INV-PRD-24 - Products grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-01 (qa/standards/grid-register.md). Every sort is a `ProductsData` request of ≈11 s at CWC; Distribu-HQ is blocked by INV-D1.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Logged in; read-only, no data changed. Saved Grid Options as in 02-INV-PRD-07. Click **Search** with no filters first (4313 rows on 2026-12-11). Allow ≥ 30 s per sort request. |
| Requirements | REQ-INV-012, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Product Type**, **Pkg Type**, **Active**, **Tax Group**, **Automatic Discount Name** (text) and **Qty on Hand**, **Qty Committed**, **PO/Transfer/Return Qty**, **Price** (number): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Pkg Type** and **Active** hold identical values on the page, so only their sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |
| 3 | Check the **Vendor Reorder #** header. | It has no sort link (not sortable). |

### 02-INV-PRD-25 - A "<" character in a filter does not cause a server error

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Products` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-INV-009 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Type `a<b` in **Description** and click **Search**. | No "Unexpected error" message; the empty-result or a validation message is shown. |

## Group 03 - Product Quick Add

Source: `qa/requirements/inventory.md`, §3. Group precondition: Open **Inventory → Product Quick Add** (`/Inventory/ProductQuickAdd`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 03-INV-QAD-01 - Quick Add page shows the entry controls

> Revised 2026-12-11 per review: roles and options recorded live: the input is the textbox **Bar Code / Item Code**; **Pick Product Style** offers Select Style, Multiple PK Type, Copy Product; **Next** is a tab, disabled until a style is chosen (answers part of Q-INV-010).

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
| 1 | Open **Inventory → Product Quick Add**. | The page opens with heading **Product Quick Add**. |
| 2 | Check the controls. | The text **Scan Barcode or Enter Item Code followed by "Enter"**, the input **Bar Code / Item Code**, **Pick Product Style** (Select Style, Multiple PK Type, Copy Product), **Next** and **Clear** are present. |
| 3 | Check **Next** before and after choosing **Multiple PK Type**. | **Next** is disabled while Select Style is chosen and enabled after a style is picked. |

### 03-INV-QAD-02 - Entering an Item Code runs a lookup; Pick Product Style and Next open the entry form

> Revised 2026-12-11 per review: live flow differs: Enter in **Bar Code / Item Code** runs a product lookup into the **Search Results** grid (it does not open the form); the entry form opens via **Pick Product Style** + **Next**, and the typed code is not carried into it. Step 2 has no Manufacturer, Pkg Type, Vendor or Vendor Cost (later steps not opened). Type the code key by key (OBS-028).
> Clarification needed: Q-INV-025 — intended Enter behaviour and the step that holds Manufacturer / Pkg Type / Vendor / Vendor Cost.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Logged in; read-only, no data changed. Nothing is saved; leave the form by reloading the page. |
| Requirements | REQ-INV-019 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Type `QA-AUTO-<timestamp>` key by key into **Bar Code / Item Code** and press Enter. | A lookup runs; **Search Results** shows **There are no products matching your search.**; no entry form opens. |
| 2 | Choose **Multiple PK Type** in **Pick Product Style** and click **Next**. | The entry form **Enter Product Information** opens with **Item Code\* (Bar Code)** (empty), **Item Description**, **Department**, **Category**, **Add Category**, **Select Package Sizes to Create**, **Next** and **Cancel**. |
| 3 | Click **Next** with **Item Code\* (Bar Code)** empty. | The toast **Product ItemCode is required.** is shown; the form stays open; nothing is saved. |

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

> Clarification needed: Q-INV-025 — confirm the field-to-step mapping (observed 2027-01-01: Price, Vendor, Vendor Cost and **Save Products** are on step 3; no Manufacturer or Pkg Type at CWC).
> Revised 2027-01-01 per review: Q-INV-001 answered for this record type (create `QA-AUTO-` data; cleanup = make inactive or the control named in the precondition).
> Revised 2026-12-11 per review: step 1 of the live form (Multiple PK Type) has no Manufacturer, Pkg Type, Vendor, Vendor Cost or **Save Products**; they may sit on later steps (not opened, read-only run). Clarification needed: Q-INV-025 — confirm the field-to-step mapping before automating; the entry now starts with **Pick Product Style** + **Next**.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: records cannot be deleted; make everything created inactive. |
| Requirements | REQ-INV-020 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Choose **Multiple PK Type**, click **Next**, enter Item Code `QA-AUTO-<timestamp>` and complete the form (Item Description `QA-AUTO product`, Department, Category, Manufacturer, Pkg Type, Vendor, Vendor Cost `1.00` — on whichever step holds them) and click **Save Products**. | The product is saved with the message "Successfully created new products." |
| 2 | Open **Inventory → Products**, filter **Item Code** = `QA-AUTO-<timestamp>`, **Search**. | The product is listed with the entered Description, Department and Category. |
| 3 | Restore: make the product inactive. | Cleanup done. |

### 03-INV-QAD-05 - Add Products to PO from Quick Add

> Revised 2027-01-01 per review: Q-INV-001 answered for this record type (create `QA-AUTO-` data; cleanup = make inactive or the control named in the precondition).
> Clarification needed: Q-INV-011 — target PO selection and PO lifecycle are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: make everything created inactive. Also clean up the PO. A PO is cancelled with its **Delete** button (status Deleted). |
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
> Revised 2026-12-11 per review: on the live entry form (Multiple PK Type, CWC) **Add Category** is a clickable text (no button role) and there is **no Add Manufacturer** (CWC has no Manufacturers module; Distribu-HQ not checked). Clarification needed: Q-INV-025.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Logged in; read-only, no data changed. Cancel without saving. Repeat step 3 for `master_retailer`. |
| Requirements | REQ-INV-022 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Choose **Multiple PK Type**, click **Next**, then click **Add Category**. | An add dialog/form opens. |
| 2 | Cancel it. | The dialog closes; data unchanged. |
| 3 | Distribu-HQ: on the same form click **Add Manufacturer**. | An add dialog/form opens; cancelling leaves data unchanged. |

### 03-INV-QAD-07 - Double-click on Save Products creates one product

> Revised 2027-01-01 per review: Q-INV-001 answered for products.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: records cannot be deleted; make everything created inactive. |
| Requirements | REQ-INV-020 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Complete the form for `QA-AUTO-<timestamp>` and double-click **Save Products**. | The save is processed once. |
| 2 | Search the Item Code on Products. | Exactly one product exists. |
| 3 | Restore: make it inactive. | Cleanup done. |

### 03-INV-QAD-08 - Length limits and Unicode in the product form

> Revised 2027-01-01 per review: limits recorded as observed baseline: Quick Add Item Description 140 (Add Product 35, candidate CD-3).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: records cannot be deleted; make everything created inactive. |
| Requirements | REQ-INV-020 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter Item Description at the maximum length and one character over (`QA-AUTO-` + Unicode/emoji text). | The field accepts 140 characters and no more; the saved value equals the field value. |
| 2 | Restore: make any product saved inactive. | Cleanup done. |

### 03-INV-QAD-09 - Quick Add Search Results columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-02 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Logged in; read-only, no data changed. Expand **Full Product Search**, set **Active?** = Both and click **Search** (4380 rows on 2026-12-11). |
| Requirements | REQ-INV-018, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Item Code**, **Description**, **Pkg Type** (text) and **Price** (number): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Pkg Type** holds identical values on the page, so only its sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 03-INV-QAD-10 - Quick Add lookup with an unknown Item Code shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-02 (qa/standards/grid-register.md). Wording verified live 2026-12-11.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/ProductQuickAdd` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-019, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page before any lookup. | **Search Results** shows the message row **Click search to find the matching products.** |
| 2 | Type `QA-AUTO-NOMATCH-0001` key by key into **Bar Code / Item Code** and press Enter. | No data rows are shown; one message row shows **There are no products matching your search.**; no "Showing X - Y of N" label is shown. |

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

> Revised 2026-12-11 per review: live details: the page heading is **Price Check/Price Change**; **Full Product Search** is collapsed on load; CWC adds the custom filter **Vendor Reorder #**; **Only Show Sellable Products** is a toggle button that is **on by default**; before a search the grid shows **Please click the Search button to search.**; **Reset** clears the inputs but keeps the last grid result.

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
| 1 | Open **Inventory → Price Check/Change** and expand **Full Product Search**. | **Item Code**, **Description**, **Department**, **Category**, **Package Type**, **Product Type**, **Active?**, **Vendor Reorder #**, **Only Show Sellable Products** (on), **Include All Products in Package Family**, **Multi-Category**, **Search**, **Reset** are present; the grid shows **Please click the Search button to search.** |
| 2 | Leave **Only Show Sellable Products** on and click **Search**. | Results are listed ("Showing 1 - 10 of N"). |
| 3 | Enter a Description, then click **Reset**. | The filter inputs return to their defaults; the grid keeps its last result. |

### 04-INV-PRC-03 - Cancel on price edit does not change the price

> Clarification needed: Q-INV-009 — Warning dialog trigger unknown.
> Revised 2026-12-11 per review: the live price dialog **Price Check/Change** shows a single **Base Price** (no separate Cloud / POS price); its footer actions **Refresh**, **Save & Continue**, **Save**, **Cancel** have no button role (OBS-029); Cancel closed the dialog without a Warning and without a save request. Clarification needed: Q-INV-026 — is the Cloud / POS split gone?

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
| 1 | Search a `QA-AUTO-` product and click **Edit** in its row. | The dialog **Price Check/Change** opens with **Base Price** and the actions **Refresh**, **Save & Continue**, **Save**, **Cancel**. |
| 2 | Change **Base Price** and click **Cancel** (confirm the **Warning** dialog if it appears). | The dialog closes; no save request is sent. |
| 3 | Click **Edit** again. | The original **Base Price** is unchanged. |

### 04-INV-PRC-04 - Save a changed Cloud price

> Revised 2027-01-01 per review: Q-INV-001 answered for this record type (create `QA-AUTO-` data; cleanup = make inactive or the control named in the precondition).
> Clarification needed: Q-INV-009 — Cloud vs POS price semantics and role gating (Price Change) are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: make everything created inactive. Restore: set the original price back. |
| Requirements | REQ-INV-024 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the price edit of a `QA-AUTO-` product, change the Cloud price to `9.99` and click **Save**. | The price is saved. |
| 2 | Reopen the price edit. | The Cloud price shows `9.99`. |
| 3 | Restore: set the original price and **Save**. | Original price restored. |

### 04-INV-PRC-05 - Invalid price values are rejected

> Revised 2027-01-01 per review: Q-INV-009 — any clear rejection message is accepted. The dialog shows one **Base Price**; `-1` is currently saved (candidate CD-11).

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
| 1 | Type `abc` as **Base Price** and click **Save**. | The letters are not accepted or the value is rejected with a message; price unchanged. |
| 2 | Enter `-1` and click **Save**. | Rejected with a message; price unchanged. |

### 04-INV-PRC-06 - Two tabs edit the same product price

> Revised 2027-01-01 per review: Q-INV-001 answered for this record type (create `QA-AUTO-` data; cleanup = make inactive or the control named in the precondition).
> Clarification needed: Q-INV-009 — conflict behaviour is undefined (last save wins or conflict message).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: make everything created inactive. Restore: set the original price. |
| Requirements | REQ-INV-024 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the same `QA-AUTO-` product price edit in two tabs and save different prices in each. | Last save wins or a conflict message is shown; no error page. |
| 2 | Restore the original price. | Cleanup done. |

### 04-INV-PRC-07 - Price Check Search Results columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-03 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Logged in; read-only, no data changed. Expand **Full Product Search** and click **Search** with the defaults (Active, Only Show Sellable Products on). |
| Requirements | REQ-INV-023, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Item Code** (sorted ascending by default), **Description**, **Pkg Type** (text) and **Base Price** (number): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Pkg Type** holds identical values on the page, so only its sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |
| 3 | Check the unnamed action column (Edit / Go to Product). | It has no sort link. |

### 04-INV-PRC-08 - Price Check search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-03 (qa/standards/grid-register.md). Wording verified live 2026-12-11.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PriceCheck` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-023, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page and expand **Full Product Search** without searching. | The grid shows the message row **Please click the Search button to search.** |
| 2 | Enter `QA-AUTO-NOMATCH-0000` in **Item Code** and click **Search**. | No data rows are shown; one message row shows **There are no products matching your search.**; no "Showing X - Y of N" label is shown. |

## Group 05 - Purchase Orders

Source: `qa/requirements/inventory.md`, §5. Group precondition: Open **Inventory → Purchase Orders** (`/Inventory/PurchaseOrders`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 05-INV-PO-01 - Purchase Orders filters, Search and Reset

> Clarification needed: Q-INV-007 — filter semantics and date formats are undefined.
> Revised 2026-12-11 per review: live filter set has **no Time Period Type, From or To**; the grid loads on page open (513 POs at CWC); Status offers All, Open, Partially Received, Closed, Deleted. Clarification needed: Q-INV-027 — were the period filters removed?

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
| 1 | Open the page and read the filters. | **Order Date**, **PO #**, **Vendor**, **Status** (All, Open, Partially Received, Closed, Deleted), **Drop Shipped** (Yes, No, Both), **Stage**, **Order/Quote #**, **Item code**, **Product description**, **Customer/Company**, **Reference** are present; the grid already lists purchase orders. |
| 2 | Select **Status** = Open and click **Search**. | Only rows with Status **Open** are listed. |
| 3 | Click **Reset**. | All filters are cleared. |

### 05-INV-PO-02 - Copy PO creates a copy

> Revised 2027-01-01 per review: Q-INV-001 answered for this record type (create `QA-AUTO-` data; cleanup = make inactive or the control named in the precondition).
> Clarification needed: Q-INV-011 — what Copy PO copies and the status of the copy are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: make everything created inactive. Also clean up both POs. A PO is cancelled with its **Delete** button (status Deleted). |
| Requirements | REQ-INV-026 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select a `QA-AUTO-` PO and click **Copy PO**. | A new PO is created (semantics per Q-INV-011). |
| 2 | Restore: remove both POs. | Cleanup done. |

### 05-INV-PO-03 - Start a purchase order with Add

> Revised 2027-01-01 per review: Q-INV-001 answered for this record type (create `QA-AUTO-` data; cleanup = make inactive or the control named in the precondition).
> Clarification needed: Q-INV-011 — PO deletion is undefined.
> Revised 2026-12-11 per review: there are no **Manual** / **Help** controls on the live page; a PO is started with **Add** (a clickable text in the group "Click "Add" to create a new Purchase Order", no link/button role). Clarification needed: Q-INV-027.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: make everything created inactive. Also clean up the PO. A PO is cancelled with its **Delete** button (status Deleted). |
| Requirements | REQ-INV-027 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**. | The PO editor opens. |
| 2 | Add a `QA-AUTO-` product, set Reference `QA-AUTO-<timestamp>` and save. | The PO is saved. |
| 3 | Search by **PO #** / **Reference**. | The PO is listed. |
| 4 | Restore: remove the PO. | Cleanup done. |

### 05-INV-PO-04 - Inverted Order Date range in the PO filter

> Clarification needed: Q-INV-007 — date-range validation rule is undefined.
> Revised 2026-12-11 per review: the **From** / **To** fields no longer exist; the date range is entered in **Order Date** (Q-INV-027). Steps rewritten for Order Date; the picker format was not explored.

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
| 1 | Enter an **Order Date** range whose start is after its end and click **Search**. | Rejected or empty result per the defined rule (Q-INV-007), no error page. |
| 2 | Enter the same day as start and end and click **Search**. | That day is included. |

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

### 05-INV-PO-06 - Purchase Orders grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-04 (qa/standards/grid-register.md). **PO #** is asserted as a number; on 2026-12-11 it sorts as text (0, 1, 10, 100 …) — suspected defect INV-D3, pending Q-INV-024.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Logged in; read-only, no data changed. Wait for the grid to load on open (513 POs on 2026-12-11; an empty-state text flashes first). |
| Requirements | REQ-INV-025, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Date Created** (date, sorted descending by default), **Date Updated**, **Date Last Received** (date), **PO #** (number), **Vendor**, **Customer/Company Name**, **Requisitioner Name**, **Reference**, **Status**, **Order/Quote #**, **Drop Shipped** (text) and **Total** (number): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. Columns whose visible values are blank or identical (Date Last Received, Customer/Company Name, Reference, Status, Order/Quote #, Drop Shipped on 2026-12-11) are asserted by their sort icon only. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |
| 3 | Check the unnamed **Select** column. | It has no sort link. |

### 05-INV-PO-07 - Purchase Orders search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-04 (qa/standards/grid-register.md). Wording verified live 2026-12-11. The text "There are no purchase orders in the system yet." flashes before the rows arrive (OBS-032) — assert only after the grid request finished.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PurchaseOrders` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-025, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Wait for the grid to load, enter `99999999` in **PO #** and click **Search**. | No data rows are shown; one message row shows **There are no purchase orders matching your search.**; no "Showing X - Y of N" label is shown. |

## Group 06 - Inventory Transfers

Source: `qa/requirements/inventory.md`, §6. Group precondition: Open **Inventory → Inventory Transfer In/Out** (`/Inventory/AllTransfers`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 06-INV-TRF-01 - Transfers filters, Search and Reset

> Clarification needed: Q-INV-007 — filter semantics are undefined.
> Revised 2026-12-11 per review: live filter set has **no Serial #** and **no Line Item Cost**, and adds **Reference**; Status offers All, Pending, Complete, Deleted and Type All, In, Out. Transfer #, Requested By, Date Created, Date Completed, # of Products, Status and Type have no accessible name (suspected defect INV-D4). CWC has no transfers, so step 2 runs at Distribu-HQ (4 transfers on 2026-12-11).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/AllTransfers` |
| Precondition | Logged in; read-only, no data changed. Step 2 as `master_retailer` (Distribu-HQ has transfers). |
| Requirements | REQ-INV-028 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page and read the filters. | **Transfer #**, **Requested By**, **Date Created**, **Date Completed**, **# of Products**, **Status** (All, Pending, Complete, Deleted), **Type** (All, In, Out), **To/From Name**, **Item Code**, **Item Description**, **Reference**, **Custom Transfer Reference** are present. |
| 2 | Filter by **Status**, **Type** and a **Date Created** range, clicking **Search** each time. | The grid honours each filter. |
| 3 | Click **Reset**. | All filters are cleared. |

### 06-INV-TRF-02 - Export Grid on Transfers starts a download

> Revised 2027-01-01 per review: stale callout removed. Q-INV-008 answered: Transfers CSV export verified.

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

### 06-INV-TRF-05 - Transfers grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-05 (qa/standards/grid-register.md). Verified at Distribu-HQ (CWC has no transfers).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/AllTransfers` |
| Precondition | Distribu-HQ selected on Select a Company; at least 2 transfers exist (4 "Out To Evolve" on 2026-12-11). Logged in; read-only, no data changed. |
| Requirements | REQ-INV-028, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Transfer #**, **Requested By** (text), **Date Created** (date, sorted descending by default), **Date Completed** (date), **Number of Products** (number), **Reference**, **Status**, **Custom Transfer Reference**, **Type**, **Direction**, **Transferring To/From** (text): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. Date Completed, Reference, Status, Custom Transfer Reference, Type and Direction hold blank or identical values on 2026-12-11, so only their sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 06-INV-TRF-06 - Transfers grid without transfers shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-05 (qa/standards/grid-register.md). Wording verified live 2026-12-11. CWC has no transfers; the zero-result wording for a company that has transfers was not observed.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/AllTransfers` |
| Precondition | Logged in; read-only, no data changed. CWC has no transfers. |
| Requirements | REQ-INV-028, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page. | No data rows are shown; one message row shows **There are no transfers in the system yet.** |
| 2 | Enter `QA-AUTO-NOMATCH-0000` in **Item Code** and click **Search**. | The message row **There are no transfers in the system yet.** is still shown; no "Showing X - Y of N" label; no error. |

## Group 07 - Buy Down and Price Changes

Source: `qa/requirements/inventory.md`, §7. Group precondition: Open **Inventory → Buy Down/Price Changes** (`/Inventory/BuyDown`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 07-INV-BDN-01 - Buy Down filters, Search, current-only toggle and Reset

> Clarification needed: Q-INV-013 — value semantics are unknown.
> Revised 2026-12-11 per review: **Buy Down Type** (None, % Off, $ New Price) and **Buy Down Value** sit in the **Bulk Edit** panel and set a buy down; they are not search filters, so step 2 searches by Buy Down Name only. **Only Show Current Buy Downs** is a toggle button. The four price-range labels all name the first input (suspected defect INV-D4).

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
| 1 | Open the page and read the controls. | **Bulk Edit** shows **Buy Down Type** (None, % Off, $ New Price) and **Buy Down Value**; the filter group shows **Department**, **Category**, **Item Code**, **Description**, **Buy Down Name**, **Package Type** and the Current/Saved Base Price (From/To) ranges; the grid shows **Click search to find the matching products.** |
| 2 | Enter a **Buy Down Name** and click **Search**. | The list is filtered. |
| 3 | Turn on **Only Show Current Buy Downs** and click **Search**. | Only current buy downs are listed (CWC 2026-12-11: none, message row). |
| 4 | Click **Reset**. | All filters are cleared. |

### 07-INV-BDN-02 - Create and remove a buy down

> Revised 2027-01-01 per review: Q-INV-001 answered for this record type (create `QA-AUTO-` data; cleanup = make inactive or the control named in the precondition).
> Clarification needed: Q-INV-013 — type options, value semantics and validation are undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/BuyDown` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: make everything created inactive. Use a QA-AUTO- product only; never an existing product. A buy down is undone with **Remove Buy Down**. |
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
> Revised 2026-12-11 per review: **Create Buy Down** and **Remove Buy Down** exist twice (a disabled pair in the Bulk Edit panel and an enabled pair below the grid) — scope the locators; **Select All for Bulk Action** and **Exempt all Price Levels from Buy Downs** are toggle buttons.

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
| 1 | Click **Search**, then **Select All for Bulk Action**. | Bulk controls are available including **Exempt all Price Levels from Buy Downs**, **Create Buy Down** and **Remove Buy Down**. |
| 2 | Leave without applying. | Nothing is changed. |

### 07-INV-BDN-04 - Buy Down product grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-06 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/BuyDown` |
| Precondition | Logged in; read-only, no data changed. Click **Search** with no filters first. |
| Requirements | REQ-INV-031, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Item Code**, **Description** (sorted ascending by default), **Department**, **Category**, **Pkg Type**, **Buy Down Name** (text) and **Current Base Price**, **Saved Base Price** (number): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. Pkg Type, Buy Down Name and Saved Base Price hold blank or identical values at CWC, so only their sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |
| 3 | Check **Buy Down Price** and the unnamed last column. | They have no sort link. |

### 07-INV-BDN-05 - Buy Down search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-06 (qa/standards/grid-register.md). Wording verified live 2026-12-11.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/BuyDown` |
| Precondition | Logged in; read-only, no data changed. CWC has no current buy downs (2026-12-11). |
| Requirements | REQ-INV-031, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page without searching. | The grid shows the message row **Click search to find the matching products.** |
| 2 | Turn on **Only Show Current Buy Downs** and click **Search**. | No data rows are shown; one message row shows **There are no products matching your search.**; no "Showing X - Y of N" label is shown. |

## Group 08 - Vendors

Source: `qa/requirements/inventory.md`, §8.1. Group precondition: CWC only: open **Inventory → Vendors** (`/Inventory/Vendors`) as `tech_user` / `non_tech_user`.

### 08-INV-VND-01 - Vendors filters, Search, Clear Filter and Export Grid

> Revised 2027-01-01 per review: stale callout removed. Q-INV-008 answered: Vendors CSV export verified at CWC.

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

> Revised 2027-01-01 per review: Q-INV-001 / -002 answered; Vendor Name and a unique Vendor Code are required.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Vendors` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: records cannot be deleted; make everything created inactive. |
| Requirements | REQ-INV-034 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add** and create a vendor with Vendor Name `QA-AUTO-<timestamp>` and a unique Vendor Code. | The vendor is saved. |
| 2 | Search by **Name**. | The vendor is listed. |
| 3 | Restore: make the vendor inactive. | Cleanup done. |

### 08-INV-VND-03 - Vendors grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-07 (qa/standards/grid-register.md). Columns follow the saved Vendors Grid Options (Name, Account Number, Phone Number, City, State on 2026-12-11).
> Revised 2026-12-11 per triage: the Vendors grid no longer loads when the page opens (BUG-007), so the precondition clicks **Search** with empty filters; works whether or not the on-open load returns.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Vendors` |
| Precondition | Logged in; read-only, no data changed. Click **Search** with empty filters and wait for the grid (143 active vendors on 2026-12-11). |
| Requirements | REQ-INV-034, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Name** (sorted ascending by default), **Account Number**, **Phone Number**, **City**, **State** (text): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 08-INV-VND-04 - Vendors search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-07 (qa/standards/grid-register.md). Wording verified live 2026-12-11. "There are no vendors in the system yet." flashes before the first response (OBS-032).
> Revised 2026-12-15 per triage (RUN-20261215T112625, OBS-033): the Vendors grid no longer loads when the page opens (the filter panel says "Enter filter data then click Search"), so the precondition now clicks **Search** with empty filters and waits for the grid before the no-match search; works whether or not an on-open load returns, as in 08-INV-VND-03.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Vendors` |
| Precondition | Logged in; read-only, no data changed. Click **Search** with empty filters and wait for the grid (143 active vendors on 2026-12-15). |
| Requirements | REQ-INV-034, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | After the precondition search, enter `zzzz-no-such` in **Name** and click **Search**. | No data rows are shown; one message row shows **There are no vendors matching your search.**; no "Showing X - Y of N" label is shown. |

### 08-INV-VND-05 - A failed Vendors search stops the spinner and shows an error

> Revised 2027-01-01 per review: new TC from BUG-043. No written requirement; exact wording is not asserted (Q-CUS-011, PM rows 60 and 84). Vendors stands for the other lists named in the draft. Related: BUG-041 (Company Listing), BUG-019 (Products), BUG-021 (report).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Vendors` |
| Precondition | Signed in; the page has finished loading. The search request is made to fail by request interception; no data is changed. |
| Requirements | REQ-INV-034 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Make the next Vendors data request fail and click **Search**. | The loading spinner stops and an error message tells the user that loading failed. No message says that there are no vendors. |
| 2 | Let requests succeed again and click **Search**. | **Search** can be clicked and the list loads. |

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

### 09-INV-MFR-02 - Manufacturers grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-12 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Manufacturers` |
| Precondition | Distribu-HQ selected on Select a Company. Logged in; read-only, no data changed. |
| Requirements | REQ-INV-035, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Name** (sorted ascending by default), **Code**, **Active** (text): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Active** holds identical values, so only its sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 09-INV-MFR-03 - Manufacturers search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-12 (qa/standards/grid-register.md). Wording verified live 2026-12-11.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Manufacturers` |
| Precondition | Distribu-HQ selected on Select a Company. Logged in; read-only, no data changed. |
| Requirements | REQ-INV-035, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `zzzz-no-such` in **Name** and click **Search**. | No data rows are shown; one message row shows **There are no Manufacturers matching your search.**; no "Showing X - Y of N" label is shown. |

## Group 10 - Departments and Categories

Source: `qa/requirements/inventory.md`, §8.3. Group precondition: Open **Inventory → Departments & Categories** (`/Inventory/Departments`); run for `tech_user`, `non_tech_user`, `master_retailer`.

### 10-INV-DPT-01 - Departments and Sub Category tabs, search and export

> Clarification needed: Q-INV-008 — export format is unspecified; only the download start is asserted.
> Revised 2026-12-11 per review: live controls: no **Name** or **Category** filter and no page-level **Associate with Category** button (an associate dialog is reached from a department row); **Export Data** exists only on the Departments tab; Departments **Add** is a link, Sub Category **Add** a clickable text. Q-INV-019 stays open.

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
| 1 | Open the page. | Tabs **Departments** and **Sub Category** are present. |
| 2 | Departments tab: check the controls. | Filters **Department** and **Active** (Both, Active, Inactive); **Add**, **Search**, **Reset**, **Export Data** are present. |
| 3 | Sub Category tab: check the controls. | Filters **Sub Category** and **Active**; **Add**, **Search**, **Reset** are present; no **Export Data**. |
| 4 | Click **Search** on each tab. | Each tab shows its own grid (Department Search / Sub Category Search). |
| 5 | On the Departments tab click **Export Data**. | A file download starts. |

### 10-INV-DPT-02 - Add a department and associate it with a category

> Revised 2027-01-01 per review: Q-INV-001 answered for this record type (create `QA-AUTO-` data; cleanup = make inactive or the control named in the precondition).
> Clarification needed: Q-INV-019 — rules of Associate with Category and deactivation are unknown.
> Revised 2026-12-11 per review: there is no page-level **Associate with Category** button; the associate dialog is opened from the department row (not opened in the read-only run).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Departments` |
| Precondition | Data-changing; use `QA-AUTO-<timestamp>` data only. Restore: make everything created inactive. |
| Requirements | REQ-INV-036 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add** and create department `QA-AUTO-<timestamp>`. | The department is listed. |
| 2 | Open the associate dialog from the department row and associate it with a category. | The association is saved. |
| 3 | Restore: make the department inactive. | Cleanup done. |

### 10-INV-DPT-03 - Departments grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-08 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Departments`, **Departments** tab |
| Precondition | Logged in; read-only, no data changed. The grid loads on open (9 active departments on 2026-12-11). |
| Requirements | REQ-INV-036, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Department Name** (sorted ascending by default), **Active**, **Registers Available** (text) and **# Categories** (number): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Active** and **Registers Available** hold identical values, so only their sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 10-INV-DPT-04 - Departments search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-08 (qa/standards/grid-register.md). Wording verified live 2026-12-11. "There are no departments in the system yet." flashes before the first response (OBS-032).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Departments`, **Departments** tab |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-036, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Department** = Bakery and **Active** = Inactive and click **Search**. | No data rows are shown; one message row shows **There are no departments matching your search.**; no "Showing X - Y of N" label is shown. |

### 10-INV-DPT-05 - Sub Category grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-09 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Departments`, **Sub Category** tab |
| Precondition | Logged in; read-only, no data changed. At least 2 sub categories (2 on 2026-12-11). |
| Requirements | REQ-INV-036, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Sub Category Name** (sorted ascending by default), **Active** (text) and **# Associated Categories** (number): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Active** holds identical values, so only its sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |
| 3 | Check the unnamed edit column. | It has no sort link. |

### 10-INV-DPT-06 - Sub Category search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-09 (qa/standards/grid-register.md). Wording verified live 2026-12-11.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Departments`, **Sub Category** tab |
| Precondition | Logged in; read-only, no data changed. CWC has no inactive sub categories (2026-12-11). |
| Requirements | REQ-INV-036, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Active** = Inactive and click **Search**. | No data rows are shown; one message row shows **There are no sub categories matching your search.**; no "Showing X - Y of N" label is shown. |

## Group 11 - Inventory Snapshot

Source: `qa/requirements/inventory.md`, §9.1. Group precondition: Open **Inventory Snapshot** (`/Inventory/InventoryValueBatch`) as `non_tech_user` or `tech_user` (CWC, both have it in the menu since 2026-12-11) and `master_retailer` (HQ).

### 11-INV-SNP-01 - Snapshot page content and date search

> Revised 2026-12-11 per review: **Save PDF** and **Email PDF** appear only after a batch row is selected (not on page load); the grid loads on open; CWC has no **Location** filter, Distribu-HQ has one (see 11-INV-SNP-07). Neither PDF button is clicked here.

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
| 1 | Open **Inventory → Inventory Snapshot**. | **Auto Batch Frequency**, **BatchId**, **Total Weighted Avg Cost Value**, **Start Date**, **End Date**, **Create Snapshot**, **Search**, **Reset** are present and the grid lists batches. |
| 2 | Click a batch row. | **Save PDF** and **Email PDF** appear (not clicked). |
| 3 | Set **Start Date** and **End Date** and click **Search**. | Only batches in the range are listed with BatchId and Total Weighted Avg Cost Value. |
| 4 | Click **Reset**. | Filters are cleared. |

### 11-INV-SNP-02 - Create Snapshot and Save PDF

> Clarification needed: Q-INV-001 — can tests create and delete this data in the test companies, and how is cleanup done?
> Clarification needed: Q-INV-014 — whether snapshots can be deleted is unknown.
> Revised 2026-12-11 per review: **Save PDF** is shown only after the batch row is selected.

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
| 2 | Select the new batch row and click **Save PDF**. | A PDF download starts. |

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

> Revised 2027-01-01 per review: stale callout removed. Q-INV-007 answered: Start after End is accepted with no message (observed with dates set by script, not typed).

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
| 2 | Set **Start Date** after **End Date** and click **Search**. | The search is accepted with no message and shows "There are no Inventory Snapshots using your search."; no error page. |

### 11-INV-SNP-05 - Inventory Snapshot grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-10 (qa/standards/grid-register.md). No sort icon is shown before the first click (rows newest first).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Logged in; read-only, no data changed. The grid loads on open (53 batches at CWC on 2026-12-11). Repeat for `master_retailer` including **Location** (text). |
| Requirements | REQ-INV-037, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Status** (text), **Opened Date/Time**, **Closed Date/Time** (date), **BatchId** and **Total Weighted Average Cost Value** (number; negative values are shown in parentheses): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Status** holds identical values (Closed), so only its sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 11-INV-SNP-06 - Inventory Snapshot search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-10 (qa/standards/grid-register.md). Wording verified live 2026-12-11. "There are no Inventory Snapshots." flashes before the first response (OBS-032).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-INV-037, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `999999` in **BatchId** and click **Search**. | No data rows are shown; one message row shows **There are no Inventory Snapshots using your search.**; no "Showing X - Y of N" label is shown. |

### 11-INV-SNP-07 - master_retailer sees Inventory Snapshot values of its sub-retailers

> Revised 2026-12-11 per review: new TC — slice premise "Distribu-HQ can view sub-retailer stock for Evolve and Distribu-Houston" confirmed live: Location filter and column, 114 batches across the three locations (42 for Evolve). Answers Q-INV-016 for the snapshot; REQ-INV-040 needs the HQ exception in the analysis.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Distribu-HQ selected on Select a Company. Logged in; read-only, no data changed. |
| Requirements | REQ-INV-037, REQ-INV-040 |
| Priority | P1 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Inventory Snapshot** and open the **Location** filter. | It offers **Select Location**, **Distribu-HQ**, **Distribu-Houston**, **Evolve**; the grid has a **Location** column. |
| 2 | Select **Location** = Evolve and click **Search**. | Rows are listed and every **Location** cell reads Evolve. |
| 3 | Select **Location** = Distribu-Houston and click **Search**. | Rows are listed and every **Location** cell reads Distribu-Houston. |
| 4 | Select **Select Location** (no filter) and click **Search**. | Batches of Distribu-HQ, Distribu-Houston and Evolve are listed together; no Cake & Wedding Cottage batch appears. |

### 11-INV-SNP-08 - A non-numeric BatchId is not silently ignored

> Revised 2027-01-01 per review: new TC from BUG-045. No written requirement; no message wording is asserted (PM row 89).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/InventoryValueBatch` |
| Precondition | Signed in; Distribu-HQ selected. Snapshots exist. Read-only. |
| Requirements | REQ-INV-037 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Type `abc` in **BatchId** and click **Search**. | The value is not silently ignored: the user is told that it is not a valid BatchId, or the search reports no matches. The unfiltered list is not shown. |

## Group 12 - Location Quantities

Source: `qa/requirements/inventory.md`, §9.2. Group precondition: HQ only: open **Location Quantities** (`/Inventory/LocationQuantities`) as `master_retailer`.

### 12-INV-LQT-01 - Location Quantities is empty until Search, then shows per-location quantities

> Revised 2026-12-11 per review: Q-INV-016 answered (slice premise): the grid has **Distribu-HQ, Distribu-Houston and Evolve** Qty on Hand / Qty Committed columns (was: Distribu-HQ only). On 2026-12-11 every search fails after ≈30 s with the toast "An unexpected error occurred while fetching the location quantities products grid data." — suspected defect INV-D2; step 2 is expected to fail until it is fixed.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Distribu-HQ selected on Select a Company. Logged in; read-only, no data changed. Allow ≥ 60 s for the search request. |
| Requirements | REQ-INV-038, REQ-INV-040 |
| Priority | P1 |
| Tags | @regression @smoke @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Inventory → Location Quantities**. | Product filters are shown; the grid header has **Distribu-HQ Qty on Hand**, **Distribu-HQ Qty Committed**, **Distribu-Houston Qty on Hand**, **Distribu-Houston Qty Committed**, **Evolve Qty on Hand**, **Evolve Qty Committed**; the grid shows **Click search to find the matching products.** |
| 2 | Click **Search** (in the filter group). | Rows appear with quantities in the per-location columns for all three locations; no error toast. |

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

### 13-INV-PHY-03 - Physical Inventory grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-INV-11 (qa/standards/grid-register.md).
> Blocked 2026-12-11: CWC has no physical inventory and Evolve has one (080322); sorting needs at least 2 rows in one company. Creating them is data-changing (Q-INV-001, Q-INV-015).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PhysicalInventories` |
| Precondition | Logged in; read-only, no data changed. At least 2 physical inventories exist in the company. |
| Requirements | REQ-INV-039, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Physical Inventory #**, **Description**, **Status**, **Open Date**, **Close Date**, **Report** (types to be confirmed when data exists): read the current order, click the header and wait for the grid request to finish. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. Columns whose visible values are identical are asserted by their sort icon only. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 13-INV-PHY-04 - Physical Inventory grid without data shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md). Register row GRID-INV-11 (qa/standards/grid-register.md). Wording verified live 2026-12-11. CWC has no physical inventory; the zero-result wording for a company that has some was not observed.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/PhysicalInventories` |
| Precondition | Logged in; read-only, no data changed. CWC has no physical inventory. |
| Requirements | REQ-INV-039, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page. | No data rows are shown; one message row shows **There are no physical inventory in the system yet.** |
| 2 | Click **Search** with the default filters. | The same message row is shown; no "Showing X - Y of N" label; no error. |

## Group 14 - Assembly products

Source: `qa/requirements/product-catalogue-features.md`, §2. Group precondition: Signed in as the CWC tech user. Read-only unless stated.

### 14-INV-ASM-01 - Add Product offers the Assembly item type

> Revised 2027-01-01 per review: Assembly is hidden in Item Type while Enable Assembly Feature is off, so the feature is now a precondition (test-drift fix approved by QA).
>
> Clarification needed: Q-INV-029. Enable Assembly Feature is off at CWC and turning it on changes company data.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Product/0` |
| Precondition | Signed in; **Enable Assembly Feature** is ON for the company. Read-only: do not save. |
| Requirements | REQ-INV-042 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Add** product and inspect **Item Type**. | **Assembly** is one of the options. Do not save. |

### 14-INV-ASM-02 - Create an assembly and check its summed Base Price

> Clarification needed: Q-INV-029, Q-INV-030. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Product/0` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use QA-AUTO- codes and deactivate the product and the feature change afterwards. |
| Requirements | REQ-INV-042, REQ-INV-043 |
| Priority | P1 |
| Tags | @regression @inv @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Create a QA-AUTO- product with Item Type **Assembly** and click **Save & Continue**. | The **Assembly** tab is available. |
| 2 | Click **Add Products**, **Include** two QA-AUTO- parts, **Add Selected to Assembly**. | Both parts are listed. |
| 3 | Open **Pricing**. | Base Price is read-only and equals the sum of the parts. |

### 14-INV-ASM-03 - A fixed Assembly Package Price replaces the summed price

> Clarification needed: Q-INV-030. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Product/{assembly}` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use the assembly of 14-INV-ASM-02 and deactivate it. |
| Requirements | REQ-INV-044 |
| Priority | P1 |
| Tags | @regression @inv @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Turn on **Assembly Package**, enter **Assembly Package Price**, click **Save & Continue**. | The entered price is the selling price after a reload. |

## Group 15 - Modifier Groups

Source: `qa/requirements/product-catalogue-features.md`, §3. Group precondition: Signed in as the CWC tech user. Read-only unless stated.

### 15-INV-MDG-01 - Create a modifier group with an existing product

> Clarification needed: Q-INV-031. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Turn Enable Modifier Groups back off; use a QA-AUTO- group. |
| Requirements | REQ-INV-045 |
| Priority | P1 |
| Tags | @regression @inv @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enable **Modifier Groups/Shared Bar Codes**, then **Inventory > Modifier Groups > Add**. | The form has **Code** and **Description**. |
| 2 | Click **Add Existing Product**, turn on **Only Show Modifiers**, **Search**, **Include**, **Add Selected to Modifier Group**, **Save**. | The group is saved with the product. |

### 15-INV-MDG-02 - Add a modifier group to a product with minimum and maximum

> Clarification needed: Q-INV-031. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Product/{id}` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use a QA-AUTO- product and group. |
| Requirements | REQ-INV-046 |
| Priority | P2 |
| Tags | @regression @inv @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Modifier Groups** tab and click **Add Modifier Group**. | **Code**, **Minimum** and **Maximum** can be entered. |
| 2 | Enter values and click **Save**. | The group and limits are shown after a reload. |

## Group 16 - Product pricing, markup and discounts

Source: `qa/requirements/product-catalogue-features.md`, §4–§6. Group precondition: Signed in as the CWC tech user. Read-only unless stated.

### 16-INV-PPR-01 - Pricing tab offers the markup and discount controls

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Product/{id}` |
| Precondition | Signed in, any standard CWC product. Read-only; block POST requests because the tab sends one on opening (Q-INV-034). |
| Requirements | REQ-INV-047, REQ-INV-048, REQ-INV-049, REQ-INV-050 |
| Priority | P2 |
| Tags | @regression @inv |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open a product and the **Pricing** tab. | **Change Automatic Discount**, **Remove Automatic Discount**, **Edit Markup Settings**, **Use Product Specific Markup**, **Apply Discounts to Price Levels** and **Add Volume Discount** are shown. |

### 16-INV-PPR-02 - Product specific markup recalculates Base Price

> Clarification needed: Q-INV-032. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Product/{id}` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use a QA-AUTO- product and deactivate it. |
| Requirements | REQ-INV-047 |
| Priority | P1 |
| Tags | @regression @inv @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Turn on **Edit Markup Settings** and **Use Product Specific Markup**, set **Mark Up Type** and **Mark Up Value**, click **Save & Continue**. | **Base Price** and price level prices match the markup applied to the cost. |

### 16-INV-PPR-03 - Add a volume discount and apply it to price levels

> Clarification needed: Q-INV-033. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Product/{id}` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use a QA-AUTO- product and deactivate it. |
| Requirements | REQ-INV-048, REQ-INV-049 |
| Priority | P1 |
| Tags | @regression @inv @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add Volume Discount**, enter quantity and discount, **Save**. | The row is kept after a reload. |
| 2 | Turn on **Apply Discounts to Price Levels**. | Price level prices for the discount are shown. |

### 16-INV-PPR-04 - Change and remove a product automatic discount

> Clarification needed: Q-INV-033. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Product/{id}` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use a QA-AUTO- product; end with the discount removed. |
| Requirements | REQ-INV-050 |
| Priority | P2 |
| Tags | @regression @inv @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Change Automatic Discount**, select a discount, **Save**. | It is shown as **Current Automatic Discount**. |
| 2 | Click **Remove Automatic Discount**. | No current automatic discount is shown. |
