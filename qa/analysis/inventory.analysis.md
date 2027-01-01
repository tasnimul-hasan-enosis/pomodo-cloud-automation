# Requirement Analysis — Pomodo Cloud Inventory

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/inventory.md` (derived baseline; background `qa/automation-plan.md` §4.3, §4.6, §4.8, §7) |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline from read-only live exploration 2026-12-09 (no external version) |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
Inventory (`/Inventory/Index`) is a landing page that lists sub-modules (Products, Product Quick Add, Price
Check/Change, Purchase Orders, Transfers, Buy Down, Vendors, Manufacturers, Departments & Categories, Inventory
Snapshot, Location Quantities, Physical Inventory). Which sub-modules exist is configured **per company**: CWC
(Cake & Wedding Cottage, `tech_user` / `non_tech_user`) and Distribu-HQ (`master_retailer`) differ (matrix in REQ-INV-001..003).
Only page landmarks (filters, buttons, columns) were observed read-only; behaviour after Search/Add/Save, validation
rules and export formats were not explored and are logged as questions. `sub_retailer_1` (Evolve) gets HTTP 500 on
the landing page (suspected defect D1/D2, recorded as risk only).

## 2. Requirements Inventory
Priority: P0 = release-blocking smoke, P1 = core flow, P2 = secondary, P3 = low.
Company scope: **CWC** = Cake & Wedding Cottage (`tech_user`, `non_tech_user`); **HQ** = Distribu-HQ (`master_retailer`).

| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-INV-001 | CWC: `/Inventory/Index` lists exactly these sub-modules for tech_user: Products, Product Quick Add, Price Check/Change, Purchase Orders, Inventory Transfer In/Out, Buy Down/Price Changes, Vendors, Departments & Categories, Physical Inventory. Inventory Snapshot is not in the tech_user menu; Manufacturers and Location Quantities are not listed | §1 matrix | P0 | tech_user |
| REQ-INV-002 | CWC: `/Inventory/Index` for non_tech_user lists the same sub-modules as tech_user plus Inventory Snapshot | §1 matrix | P0 | non_tech_user |
| REQ-INV-003 | HQ: `/Inventory/Index` for master_retailer lists Products, Product Quick Add, Price Check/Change, Purchase Orders, Inventory Transfer In/Out, Buy Down/Price Changes, Manufacturers, Departments & Categories, Inventory Snapshot, Location Quantities. Vendors and Physical Inventory are not listed | §1 matrix | P0 | master_retailer |
| REQ-INV-004 | HQ: opening Price Check/Change shows the message "This option is not valid for HQ" and no price-edit controls | §1 matrix | P1 | master_retailer |
| REQ-INV-005 | CWC: `/Inventory/InventoryValueBatch` (Inventory Snapshot) opens when tech_user enters the URL directly although the menu entry is absent (observed; intent unconfirmed, see Q-INV-003) | §1 matrix, §11.3 | P3 | tech_user |
| REQ-INV-006 | `sub_retailer_1` (Evolve, Sub): requesting `/Inventory/Index` does not produce an unhandled server error (HTTP 500) or a stack trace; the exact expected outcome (access-denied vs working page) is undefined (D1, D2) | plan §4.6 D1/D2 | P1 | sub_retailer_1 |
| REQ-INV-007 | Products (`/Inventory/Products`, CWC and HQ) shows filters: Item Code, Description, Department, Category (via Select Categories / Multi-Category), Sub Category, Manufacturer, Product Type (Standard, Non-Inventory, Auto-Return), Package Type, Active? (Active, Inactive, Both) | §2.1 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-008 | Products grid shows no products until **Search** is clicked | §2.4 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-009 | Clicking **Search** on Products returns only products matching the entered filters (single and combined); filter semantics (exact vs partial, case) are not specified (Q-INV-007) | §2.1, §2.4 | P0 | tech_user, non_tech_user, master_retailer |
| REQ-INV-010 | The Products **Active?** filter offers Active, Inactive and Both and restricts results accordingly | §2.1 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-011 | **Clear Filter** on Products resets all filter inputs (effect on the grid not specified, Q-INV-007) | §2.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-012 | Products grid columns are: Item Code, Description, Department, Category, Sub Category, Manufacturer, Product Type, Pkg Type, Active, Qty on Hand, Qty Committed, PO/Transfer/Return Qty, Avg Price | §2.3 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-013 | **Product Search Grid Options** offers "Show …" column toggles and **Save**; saved column choice is applied to the grid (persistence scope unknown, Q-INV-017) | §2.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-014 | **Export Grid** on Products exports the grid (format, name, content not specified, Q-INV-008) | §2.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-015 | **Select Categories** and **Multi-Category** let the user pick one or more categories for the Category filter | §2.1, §2.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-016 | Every Products/Location Quantities filter control has an accessible name equal to its visible label; the Manufacturer filter's label currently reads "Department" (D3) | §2.5, plan §4.6 D3 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-017 | **Add** on Products opens a new-product form; required fields, uniqueness of Item Code and validation messages are not specified (Q-INV-002) | §2.2, §11.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-018 | Product Quick Add (`/Inventory/ProductQuickAdd`) shows: "Scan Barcode or Enter Item Code followed by "Enter"", **Pick Product Style**, **Next**, **Clear** | §3.1 | P0 | tech_user, non_tech_user, master_retailer |
| REQ-INV-019 | Entering an Item Code and pressing Enter (or **Next**) advances to the product entry form; **Clear** resets the entry. Result for a new vs an existing code is not specified (Q-INV-010) | §3.1 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-020 | Product entry form has Item Code* (Bar Code), Item Description, Department, Category, Manufacturer, Pkg Type, Vendor, Vendor Cost; **Save Products** persists the product so it is findable on Products | §3.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-021 | **Add Products to PO** on Quick Add adds the entered products to a purchase order (target PO selection not specified, Q-INV-011) | §3.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-022 | **Add Category** and **Add Manufacturer** on Quick Add allow creating those lookups inline (dialog content not observed) | §3.2 | P3 | tech_user, non_tech_user, master_retailer |
| REQ-INV-023 | CWC: Price Check/Change (`/Inventory/PriceCheck`) offers **Full Product Search** with Item Code, Description, Department, Category, Package Type, Product Type, Active?, plus **Only Show Sellable Products**, **Include All Products in Package Family**, **Search**, **Reset** | §4.1 | P1 | tech_user, non_tech_user |
| REQ-INV-024 | CWC: price edit shows Cloud and POS prices with **Save & Continue**, **Save**, **Cancel**; a **Warning** dialog exists (trigger and text unknown, Q-INV-009). Cancel must not change stored prices | §4.2 | P1 | tech_user, non_tech_user |
| REQ-INV-025 | Purchase Orders (`/Inventory/PurchaseOrders`) filters Order Date, PO #, Vendor, Status, Drop Shipped, Stage, Order/Quote #, Item code, Product description, Customer/Company, Reference, Time Period Type, From/To; **Search** applies them and **Reset** clears them | §5.1, §5.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-026 | **Copy PO** creates a copy of a selected purchase order (what is copied/status of copy unknown, Q-INV-011) | §5.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-027 | A purchase order can be started via **Manual** (and **Help**, meaning unknown) | §5.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-028 | Inventory Transfers (`/Inventory/AllTransfers`) filters Transfer #, Requested By, Date Created, Date Completed, # of Products, Status, Type, To/From Name, Item Code, Item Description, Custom Transfer Reference, Serial #, Line Item Cost; **Search** applies and **Reset** clears | §6.1, §6.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-029 | **Export Grid** on Transfers exports the grid (format unspecified, Q-INV-008) | §6.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-030 | **Copy Transfer** creates a copy of a selected transfer (Q-INV-012) | §6.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-INV-031 | Buy Down/Price Changes (`/Inventory/BuyDown`) shows Buy Down Type, Buy Down Value, Buy Down Name, Department, Category, Item Code, Description, Package Type, Current/Saved Base Price ranges; **Search**, **Reset**, **Only Show Current Buy Downs** filter the list | §7.1, §7.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-032 | **Create Buy Down** creates a buy down and **Remove Buy Down** removes it (type options, value semantics, validation unknown, Q-INV-013) | §7.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-033 | **Select All for Bulk Action** and **Exempt all Price Levels from Buy Downs** are available on Buy Down (effect unknown, Q-INV-013) | §7.2 | P3 | tech_user, non_tech_user, master_retailer |
| REQ-INV-034 | CWC: Vendors (`/Inventory/Vendors`) filters Code, Name, Account #, Active?; **Add**, **Search**, **Clear Filter**, **Export Grid** | §8.1 | P1 | tech_user, non_tech_user |
| REQ-INV-035 | HQ: Manufacturers (`/Inventory/Manufacturers`) filters Name, Code, Active?; **Add**, **Search**, **Reset** | §8.2 | P1 | master_retailer |
| REQ-INV-036 | Departments & Categories (`/Inventory/Departments`, CWC and HQ) has tabs **Departments** and **Sub Category**; filters Department, Active, Sub Category, Name, Category; **Add**, **Search**, **Reset**, **Export Data**, **Associate with Category** | §8.3 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-INV-037 | Inventory Snapshot (`/Inventory/InventoryValueBatch`; CWC non_tech menu, HQ) shows Auto Batch Frequency, BatchId, Total Weighted Avg Cost Value, Location (HQ), Start/End Date; **Create Snapshot**, **Search**, **Reset**, **Save PDF**, **Email PDF** | §9.1 | P1 | non_tech_user, master_retailer (tech_user by URL) |
| REQ-INV-038 | HQ: Location Quantities (`/Inventory/LocationQuantities`) has product filters and per-location Qty on Hand / Qty Committed columns; grid shows "Click search to find" until searched | §9.2 | P1 | master_retailer |
| REQ-INV-039 | CWC: Physical Inventory (`/Inventory/PhysicalInventories`) filters Physical Inventory #, Description, Status, Open/Close Date Search Range; **Add**, **Search**, **Reset**, **Export Grid** | §9.3 | P1 | tech_user, non_tech_user |
| REQ-INV-040 | Inventory grids and lookups show only the signed-in company's data (implicit; observed: Location Quantities shows Distribu-HQ columns only) | plan §4.5, checklist C3 | P1 | master_retailer, tech_user, non_tech_user |
| REQ-INV-041 | Unauthenticated access to any `/Inventory/*` URL redirects to the login page (implicit; pattern observed for `/Admin/Index` with `ReturnUrl`) | checklist C2/C5, plan §4.4 | P1 | anonymous |
| REQ-INV-042 | A product with Item Type **Assembly** is filled with component products on its **Assembly** tab | product-catalogue-features.md §2 | P1 | tech_user |
| REQ-INV-043 | An assembly Base Price is read-only and equals the sum of its components | product-catalogue-features.md §2 | P1 | tech_user |
| REQ-INV-044 | With **Assembly Package** on, the entered **Assembly Package Price** is used | product-catalogue-features.md §2 | P1 | tech_user |
| REQ-INV-045 | A modifier group is created with **Code**, **Description** and existing products | product-catalogue-features.md §3 | P1 | tech_user |
| REQ-INV-046 | A product **Modifier Groups** tab adds a group with **Minimum** and **Maximum** | product-catalogue-features.md §3 | P2 | tech_user |
| REQ-INV-047 | **Use Product Specific Markup** with **Mark Up Type** and **Value** recalculates **Base Price** and price levels on save | product-catalogue-features.md §4 | P1 | tech_user |
| REQ-INV-048 | A volume discount can be added on the product **Pricing** tab | product-catalogue-features.md §5 | P1 | tech_user |
| REQ-INV-049 | **Apply Discounts to Price Levels** applies the product volume discounts to price level prices | product-catalogue-features.md §5 | P2 | tech_user |
| REQ-INV-050 | An automatic discount can be changed and removed on the product **Pricing** tab | product-catalogue-features.md §6 | P2 | tech_user |

## 3. Testable Scenarios
All scenarios that create/change data use unique `QA-AUTO-<timestamp>` names and clean up (see §7); they are **blocked** until Q-INV-001 is answered.

### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-INV-001 | REQ-INV-001 | tech_user opens `/Inventory/Index` | The 9 CWC sub-modules are listed; no Inventory Snapshot, Manufacturers or Location Quantities |
| SC-INV-002 | REQ-INV-002 | non_tech_user opens `/Inventory/Index` | Same 9 plus Inventory Snapshot |
| SC-INV-003 | REQ-INV-003 | master_retailer opens `/Inventory/Index` | 10 HQ sub-modules listed; no Vendors, no Physical Inventory |
| SC-INV-004 | REQ-INV-007, 008 | Open Products as each of the three roles, observe before Search | All listed filters/buttons present; grid shows no products |
| SC-INV-005 | REQ-INV-009 | Search Products by a known Item Code | Only matching product row(s) appear with the 13 listed columns |
| SC-INV-006 | REQ-INV-009 | Search by Description plus Department (combined filter) | Results satisfy both filters |
| SC-INV-007 | REQ-INV-010 | Search with Active? = Active, Inactive, Both in turn | Active column values match the choice; Both is the union |
| SC-INV-008 | REQ-INV-011 | Fill several filters then click Clear Filter | All filter inputs return to default |
| SC-INV-009 | REQ-INV-012 | Search any product, check grid headers | Columns are those listed in REQ-INV-012 |
| SC-INV-010 | REQ-INV-013 | Open Product Search Grid Options, toggle one "Show …" column, Save, search | Column visibility changes as chosen (preference is a data change, restore afterwards) |
| SC-INV-011 | REQ-INV-014 | Search then Export Grid | A file download starts (content/format per Q-INV-008) |
| SC-INV-012 | REQ-INV-015 | Use Select Categories / Multi-Category to pick two categories, Search | Category filter shows the selection; results limited to them |
| SC-INV-013 | REQ-INV-018 | Open Product Quick Add | Barcode/Item Code input, Pick Product Style, Next, Clear present |
| SC-INV-014 | REQ-INV-019 | Enter a unique `QA-AUTO-` Item Code and press Enter | Product entry form with the 8 listed fields appears (Item Code carry-over per Q-INV-010) |
| SC-INV-015 | REQ-INV-020 | Complete the Quick Add form for a `QA-AUTO-` product, Save Products; search it on Products; delete/deactivate afterwards | Product is findable with entered Description/Department/Category; cleanup done (data-changing) |
| SC-INV-016 | REQ-INV-021 | Quick Add a `QA-AUTO-` product with Add Products to PO | Product appears on a PO; PO cleaned up (data-changing) |
| SC-INV-017 | REQ-INV-022 | Click Add Category / Add Manufacturer on Quick Add | An add dialog/form opens; cancel leaves data unchanged (read-only) |
| SC-INV-018 | REQ-INV-023 | CWC: Price Check/Change, Full Product Search with Only Show Sellable Products, Search, then Reset | Results filtered; Reset clears filters |
| SC-INV-019 | REQ-INV-024 | CWC: open a product's price edit, change a price, click Cancel | No price change persists; list unchanged (read-only safe) |
| SC-INV-020 | REQ-INV-024 | CWC: change Cloud price of a `QA-AUTO-` product, Save; reopen | New price is shown; restore/cleanup (data-changing) |
| SC-INV-021 | REQ-INV-025 | Purchase Orders: search by Status, by Vendor (CWC), Time Period From/To, then Reset | Grid honours each filter; Reset clears all |
| SC-INV-022 | REQ-INV-026 | Copy PO on a `QA-AUTO-` PO | A new PO is created (copy semantics per Q-INV-011); cleanup |
| SC-INV-023 | REQ-INV-027 | Start a PO via Manual for a `QA-AUTO-` product | PO editor opens; saved PO is searchable by PO #; cleanup |
| SC-INV-024 | REQ-INV-028 | Transfers: search by Status, Type, Date Created range; Reset | Grid honours filters; Reset clears |
| SC-INV-025 | REQ-INV-029 | Transfers: search then Export Grid | File download starts |
| SC-INV-026 | REQ-INV-030 | Copy Transfer on a `QA-AUTO-` transfer | Copy created; cleanup |
| SC-INV-027 | REQ-INV-031 | Buy Down: Search by Buy Down Type/Name; toggle Only Show Current Buy Downs; Reset | List filtered; toggle limits to current buy downs |
| SC-INV-028 | REQ-INV-032 | Create a `QA-AUTO-` buy down on a `QA-AUTO-` product; then Remove Buy Down | Buy down listed after creation, gone after removal (data-changing) |
| SC-INV-029 | REQ-INV-033 | Select All for Bulk Action then inspect available actions (no apply) | Bulk controls enabled; nothing applied (read-only) |
| SC-INV-030 | REQ-INV-034 | CWC: Vendors search by Name and Active?; Export Grid | Filtered list; export downloads |
| SC-INV-031 | REQ-INV-034 | CWC: Add a `QA-AUTO-` vendor, search, remove/deactivate | Vendor listed; cleanup (data-changing) |
| SC-INV-032 | REQ-INV-035 | HQ: Manufacturers search by Name/Code/Active? | Filtered list; Reset clears |
| SC-INV-033 | REQ-INV-036 | Open Departments & Categories; switch between Departments and Sub Category tabs; search; Export Data | Each tab shows its filters/grid; export downloads |
| SC-INV-034 | REQ-INV-036 | Add a `QA-AUTO-` department then Associate with Category | Department listed and associated; cleanup (data-changing) |
| SC-INV-035 | REQ-INV-037 | Inventory Snapshot (non_tech CWC, HQ): view page, search by Start/End Date | Snapshot batches in range listed with BatchId and Total Weighted Avg Cost Value |
| SC-INV-036 | REQ-INV-037 | Create Snapshot; then Save PDF | New batch listed; PDF downloads (data-changing; deletability unknown, Q-INV-014) |
| SC-INV-037 | REQ-INV-038 | HQ: open Location Quantities, then Search | "Click search to find" shown first; after Search Qty on Hand / Qty Committed per location appear |
| SC-INV-038 | REQ-INV-039 | CWC: Physical Inventory search by Status and Open/Close date range; Export Grid | Filtered list; export downloads |
| SC-INV-039 | REQ-INV-040 | master_retailer / tech_user search products | Rows belong only to the signed-in company; no other company name/data visible |
| SC-INV-040 | REQ-INV-016 | Resolve each Products filter by label (`getByLabel`) | Control found by its visible label (expected to fail for Manufacturer while D3 stands) |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-INV-041 | REQ-INV-004 | master_retailer opens Price Check/Change | Message "This option is not valid for HQ"; no price controls |
| SC-INV-042 | REQ-INV-006 | sub_retailer_1 opens `/Inventory/Index` | No HTTP 500 / stack trace; defined outcome per Q-INV-004 (currently fails: D1/D2) |
| SC-INV-043 | REQ-INV-041 | Anonymous request to `/Inventory/Products` | Redirect to login page (ReturnUrl handling per Q-INV-006) |
| SC-INV-044 | REQ-INV-001, 003 | Direct URL to a sub-module not enabled for the company (e.g. tech_user `/Inventory/Manufacturers`, master `/Inventory/Vendors`, `/Inventory/PhysicalInventories`) | Behaviour undefined (Q-INV-006); at minimum no server error and no other company's data |
| SC-INV-045 | REQ-INV-009 | Search Products with an Item Code that matches nothing | Empty grid with a no-results indication (wording unknown) |
| SC-INV-046 | REQ-INV-017 | Add product with required fields empty | Save rejected with per-field error (messages/required set per Q-INV-002) |
| SC-INV-047 | REQ-INV-017, 020 | Add a product with an Item Code that already exists | Rejected or handled per Q-INV-002 (no duplicate created) |
| SC-INV-048 | REQ-INV-024 | Price edit with non-numeric / negative price | Rejected with message (wording and rules per Q-INV-009) |
| SC-INV-049 | REQ-INV-009, 025 | Enter `<script>` and `' OR 1=1` in Description / Reference filters, Search | Rendered escaped; no error, no script execution |
| SC-INV-050 | REQ-INV-017 | Enter `<script>` in new product Description and save; search the code (QA-AUTO- prefix) | Save rejected cleanly (`Success:false`, "Input is not valid", no server or console error, no script runs); nothing is created |
| SC-INV-051 | REQ-INV-009 | Server error / network drop during Search (route abort) | Friendly error, controls re-enabled, no half-rendered grid |
| SC-INV-052 | REQ-INV-040 | master_retailer changes a product/vendor ID in a URL to another company's record (IDOR) | Other company's data is not shown (outcome wording per Q-INV-006) |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-INV-053 | REQ-INV-009 | Item Code with leading/trailing spaces; upper vs lower case | Behaviour per Q-INV-007 (trim / case rules) |
| SC-INV-054 | REQ-INV-009 | Search with no filter at all | Defined result or message; no timeout (Q-INV-007) |
| SC-INV-055 | REQ-INV-009, 012 | Large result set | Pagination/page size works; counts and sort per column |
| SC-INV-056 | REQ-INV-009 | Sort each Products column asc/desc | Order correct for text and numeric columns (sortability assumed unconfirmed) |
| SC-INV-057 | REQ-INV-013 | Hide all optional columns, Save; reload | Grid still usable; preference persists as defined in Q-INV-017; restore default |
| SC-INV-058 | REQ-INV-020 | Description / Item Code at and one over max length; Unicode and emoji (QA-AUTO-) | Limits per Q-INV-002; no truncation without notice |
| SC-INV-059 | REQ-INV-020 | Double-click Save Products | Only one product created (idempotent) |
| SC-INV-060 | REQ-INV-025, 028, 037, 039 | Date range with From later than To; same-day range | Rejected/empty per defined rule (Q-INV-007); same-day returns that day |
| SC-INV-061 | REQ-INV-038 | Location Quantities: refresh / Back after Search | Grid state defined; default "Click search to find" shown again if not restored |
| SC-INV-062 | REQ-INV-009 | Refresh or back after Search | Page loads; filter state per app behaviour (observed, then documented) |
| SC-INV-063 | REQ-INV-024 | Two tabs edit the same product price (QA-AUTO-) | Last save wins or conflict message (Q-INV-009) |
| SC-INV-064 | REQ-INV-037 | Snapshot with future date range / empty range | Empty state shown |
| SC-INV-065 | REQ-INV-005 | tech_user opens `/Inventory/InventoryValueBatch` by URL | Page opens (observed); confirm intended (Q-INV-003) |
| SC-INV-066 | REQ-INV-012 | Product with very long Description in grid | Wraps/truncates without breaking layout |
| SC-INV-067 | REQ-INV-034 | Make the Vendors data request fail and click Search. | Spinner stops, an error is shown, no "no vendors" text, Search usable again (08-INV-VND-05, BUG-043). |
| SC-INV-068 | REQ-INV-037 | Type letters in the Inventory Snapshot BatchId filter and Search. | Reported as invalid or no matches, never the unfiltered list (11-INV-SNP-08, BUG-045). |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields | Yes (Add forms) | No (unspecified) | SC-INV-046, Q-INV-002 |
| A2 Format validation | Yes (dates, numeric price/cost) | No | SC-INV-048, SC-INV-060, Q-INV-002 |
| A3 Length limits | Yes | No | SC-INV-058, Q-INV-002 |
| A4 Numeric boundaries | Yes (Vendor Cost, price, Buy Down Value) | No | SC-INV-048, Q-INV-013 |
| A5 Whitespace | Yes | No | SC-INV-053 |
| A6 Special chars / Unicode | Yes | No | SC-INV-049, 050, 058 |
| A7 Paste/autofill | Marginal (barcode entry) | No | Skipped; Q-INV-010 on scanner input |
| A8 Double-submit | Yes (Save Products, Create Snapshot) | No | SC-INV-059 |
| A9 Server-side validation | Yes | No | SC-INV-046, 047 |
| A10 Unsaved changes warning | Yes (price edit, Quick Add) | Partial (Warning dialog, REQ-INV-024) | Q-INV-009 |
| B1 Empty state | Yes | Partial (REQ-INV-008, 038) | SC-INV-045, 064 |
| B2 Loading state | Yes | No | Observed during execution; Q-INV-007 |
| B3 Error state | Yes | Partial (REQ-INV-006) | SC-INV-042, 051 |
| B4 Long text | Yes | No | SC-INV-066 |
| B5 Large data sets | Yes | No | SC-INV-055, Q-INV-007 |
| B6 Success feedback | Yes (after Save/Create/Remove) | No | Part of SC-INV-015/028 expected; wording Q-INV-002 |
| B7 Disabled vs hidden | Yes (menu items per company) | Yes (REQ-INV-001..004) | SC-INV-001..003, 041, 044 |
| C1 Role sees permitted menus | Yes | Yes (REQ-INV-001..003) | SC-INV-001..003 |
| C2 Direct URL denial | Yes | Partial (REQ-INV-041, 006) | SC-INV-043, 044, Q-INV-006 |
| C3 IDOR / other company data | Yes | Partial (REQ-INV-040) | SC-INV-039, 052 |
| C4 Logout / back | Yes | No | Covered by auth analysis; not repeated here |
| C5 Session timeout | Yes | Partial (REQ-INV-041) | SC-INV-043 |
| C8 Two tabs / concurrency | Yes | No | SC-INV-063 |
| D1 Back/forward | Yes | No | SC-INV-062 |
| D2 Deep links / refresh | Yes (routes known) | Yes (routes in §1) | SC-INV-044, 062 |
| D3 404 for unknown routes | Marginal | No | Not scoped here (global navigation analysis) |
| D4 Breadcrumbs / active nav | Yes | No | Not observed; no scenario |
| E1-E5 Responsive / cross-browser | Yes | No | Q-INV-021 (is mobile in scope), default desktop Chromium |
| F1 Keyboard | Yes | No | No scenario beyond REQ-INV-016; add during test-case design |
| F2 Input labels | Yes | Yes (REQ-INV-016) | SC-INV-040, Q-INV-005 |
| F5 Dialogs focus/Esc | Yes (Warning dialog, Add dialogs) | No | Add in test cases for SC-INV-017/019 |
| G1 Create/update/delete | Yes | Partial | SC-INV-015, 028, 031, 034 |
| G2 Search | Yes | Partial (REQ-INV-009) | SC-INV-005, 006, 045, 053 |
| G3 Sort & filter | Yes | Partial | SC-INV-006, 056 |
| G4 Persistence after refresh | Yes | No | SC-INV-010, 057, 062 |
| G5 Date/number/currency format | Yes (Avg Price, cost, dates) | No | Q-INV-007 (formats not specified) |
| H2 Download / export | Yes | Partial (REQ-INV-014, 029, 034, 036, 039) | SC-INV-011, 025, 030, 033, 038, Q-INV-008 |
| I1 Page load time | Yes (Super User page took ~6.5 s; Inventory not measured) | No | Q-INV-007 |
| I3 Offline mid-action | Yes | No | SC-INV-051 |
| I4 Console errors | Yes | No | Known noise: `unload` permissions-policy violation, mini-profiler 500 (plan §4.5); filter it |
| J1 Spelling / terminology | Yes | Partial | REQ-INV-016 (D3 label "Department" for Manufacturer) |
| J4 Emails | Yes (Email PDF on Snapshot) | No | Q-INV-014 |

## 5. Ambiguities & Missing Details  ⚠️
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-INV-001 | REQ-INV-015..039 | Can tests create and delete products / vendors / POs / transfers / buy downs / snapshots / physical inventories in the test companies, and how is cleanup done (hard delete, deactivate)? | Data-changing scenarios cannot run or leave residue in shared QA data | None; data-changing scenarios marked blocked, only read-only scenarios are runnable | QA lead / PO | Partly answered 2027-01-01 (QA Lead): `QA-AUTO-` records may be created on safe tenants (CWC preferred); they cannot be deleted, cleanup is make inactive. Deactivation verified for Products and Vendors; a Delete (PO) and Remove Buy Down control exist but were not exercised; still open for Transfers, Snapshots and Physical Inventories (§5.1) |
| Q-INV-002 | REQ-INV-017, 020 | Required fields, max lengths, unique Item Code rules, error and success messages for Add Product / Quick Add / Vendor / Manufacturer / Department | Negative and boundary TCs cannot have an expected result | None; expected results written as "per Q-INV-002" | PO | Partly answered 2027-01-01: observed baseline recorded for Add Product, Quick Add, Vendor and Department at CWC (§5.2); Manufacturer validation not probed (no module at CWC); candidate defects CD-1..CD-6 await confirmation; message wording depends on PM row 93; Manufacturer saves remain unprobed unless explicitly approved |
| Q-INV-003 | REQ-INV-002, 005 | Why does Inventory Snapshot appear in the non_tech menu but not the tech menu, while the page opens for tech by URL? Intended per-user setting (Special/Specific Roles) or defect? | Wrong baseline could codify a defect; hidden-but-reachable page is an access-control smell | Treated as observed baseline | PO / Dev | Answered (live) 2026-12-11: opens for tech_user via menu and URL; intent now Q-INV-022 |
| Q-INV-004 | REQ-INV-006 | sub_retailer_1 `/Inventory/Index` returns HTTP 500 with a detailed stack trace (D1, D2). Expected: access-denied message or working page? Is information disclosure (custom errors off) known/accepted in QA? | Cannot write a pass/fail expectation; security finding (no bug draft in this phase per QA decision) | Answered: Inventory is enabled for Evolve by SETUP-02; a working page is expected. | PO / Dev | Answered 2026-12-09 |
| Q-INV-005 | REQ-INV-016 | Is the Manufacturer filter label meant to read "Manufacturer" (D3)? | Automation uses `getByLabel`; a mismatch breaks locators and a11y | Expected label "Manufacturer" (inferred, to be confirmed) | PO / Dev | Open |
| Q-INV-006 | REQ-INV-041, 001, 003, 040 | What should happen when a user opens an Inventory URL for a feature not enabled for the company (Vendors at HQ, Manufacturers/Location Quantities at CWC, etc.) or when anonymous? Only Price Check at HQ is known ("This option is not valid for HQ"); `/Admin/Index` redirects to login with ReturnUrl | C2/C3 scenarios have no defined expected outcome | Reuse the observed messages "This option is not valid for HQ" / "not valid for current user" only where seen | PO | Answered 2027-01-01: disabled features show "This option is not valid for HQ" / "not valid for current user." / "This module is not activated"; another company's record shows no data and a "Failed to find/retrieve" message; anonymous goes to login. Unknown product ID returns 500: candidate CD-10 (`drift-report-2027-01-01-validation.md`) |
| Q-INV-007 | REQ-INV-008, 009, 011 | Filter semantics (partial/exact, case), default page size, pagination/sort, result when no filter is given, what Clear Filter does to the grid, date-range validation, number/date formats, performance expectation | Search is the P0 core flow; expectations are guesses otherwise | Assertions limited to observed behaviours | PO | Answered 2026-12-30 (QA audit): match, case, trim, page size and sort recorded for Products, Purchase Orders, Transfers and Snapshots; Physical Inventory and PO/Transfer date filters not checked (`qa-self-serve-checklist.proposed.md`, Item 1) |
| Q-INV-008 | REQ-INV-014, 029, 034, 036, 039 | Export Grid / Export Data: format (CSV/XLSX), filename, columns, encoding, whether all pages or visible page | Download tests need verifiable content | Only assert that a download starts | PO | Answered 2026-12-30 (QA audit): CSV downloads with header row and all rows, not the visible page; Physical Inventory excluded (no Export button without opening a case); non-ASCII not verified (self-serve Item 3) |
| Q-INV-009 | REQ-INV-024 | Price Check/Change: what triggers the Warning dialog and its text; difference between Cloud and POS price; role requirement (user record Specific Roles "Price Change" / "Price Check") for non_tech_user; save/cancel behaviour and validation | Price changes affect live selling data; role gating unverified | Cancel path assumed non-persisting (to be verified) | PO | Partly answered 2027-01-01: Price Check/Change validation, messages and Cancel recorded; candidates CD-11, CD-12, CD-13. Still open: Warning dialog trigger, Cloud vs POS price, role gating (`drift-report-2027-01-01-validation.md`) |
| Q-INV-010 | REQ-INV-018, 019 | Quick Add: what do Pick Product Style / Next do; how does an existing vs new Item Code behave; is scanning (keyboard wedge) the only entry method? | Flow after Enter is unobserved | None | PO | Partly answered 2026-12-11: Pick Product Style = Select Style / Multiple PK Type / Copy Product; Next disabled until chosen |
| Q-INV-011 | REQ-INV-021, 026, 027 | PO lifecycle: Status/Stage values, meaning of Manual vs Help, what Copy PO copies, whether POs can be deleted | Cleanup and expected states undefined | None | PO | Open |
| Q-INV-012 | REQ-INV-028, 030 | Transfers: where is a transfer created ("Inventory Transfer In/Out"), allowed Type/Status values, Copy Transfer semantics, deletion | Creation entry not observed | None | PO | Open |
| Q-INV-013 | REQ-INV-032, 033 | Buy Down: Type options, Value semantics (amount/percent), effect of "Exempt all Price Levels" and bulk actions, reversibility | Wrongly applied buy down alters prices | None; bulk/exempt actions not applied by tests | PO | Partly answered 2026-12-11: Buy Down Type = None / % Off / $ New Price |
| Q-INV-014 | REQ-INV-037 | Snapshot: Auto Batch Frequency options, can a snapshot be deleted, who receives Email PDF, PDF content | Created snapshots may be permanent and Email PDF sends real mail | Email PDF not executed in QA | PO | Open |
| Q-INV-015 | REQ-INV-039 | Physical Inventory: which users may Edit/Commit (Specific Roles "Edit Physical Inventory", "Commit Physical Inventory"), is Commit irreversible and does it change stock? | Commit could corrupt shared quantities | Commit never executed by tests | PO | Open |
| Q-INV-016 | REQ-INV-038, 040 | Master retailer scope: should Location Quantities / Products show sub-retailer locations? (Observed: Distribu-HQ only; plan §5 Q4 still open) | Isolation and aggregation expectations unclear | Own company only | PO | Answered (live) 2026-12-11: HQ sees Distribu-Houston and Evolve in Inventory Snapshot (Location filter) and Location Quantities columns; data blocked by INV-D2 |
| Q-INV-017 | REQ-INV-013 | Are Grid Options (Save) stored per user or per company? | A saved change could leak to other roles/runs in shared QA data | Per user assumed; tests restore the default | PO | Open |
| Q-INV-018 | REQ-INV-008, 009 | Are there known, stable products (Item Codes) in CWC and Distribu-HQ that read-only tests may search for? | Search tests need deterministic seed data | Discover via exploration; record in test data | QA lead | Answered 2027-01-01 (QA Lead): stable seeds created in CWC and Distribu-HQ (§5.3). Products are created only at the master retailer and shared to sub-retailers by design |
| Q-INV-019 | REQ-INV-036 | Departments & Categories: meaning/rules of **Associate with Category**, deactivation when products are linked | Data integrity rules unknown | None | PO | Open: Associate with Category dialog recorded 2026-12-30 (`drift-report-2026-12-30-audit.md`); deactivation rules unknown |
| Q-INV-020 | REQ-INV-001..003 | Is Shared Bar Codes expected for any test company later? (QA: not enabled) | Scope change | Out of scope | PO | Answered (out of scope) |
| Q-INV-021 | all | Is Inventory used on tablet/mobile (the `mobile` project in plan Q7)? | Responsive scenarios may be wasted or missed | Desktop only | PO | Closed 2026-12-21: duplicate of Q-HOME-015 (desktop web application; mobile/tablet not tested) |
| Q-INV-022 | REQ-INV-001, 002, 005 | tech_user now has Inventory Snapshot in its menu (same as non_tech_user). Intended change or permission regression? | Wrong baseline could codify a defect | Follow the live app (10 links); TC 01-INV-NAV-01 marked clarification needed | PO / Dev | Open |
| Q-INV-023 | REQ-INV-003, 031 | Distribu-HQ lists Buy Down/Price Changes but the page says "This module is not activated". Remove the menu entry or activate the module? | Menu entry leads to a dead end | Assert the observed message (01-INV-NAV-12); log as observation | PO | Open |
| Q-INV-024 | REQ-GRID-001-c | Is PO # a number (then the text sort 0, 1, 10, 100 … is a defect, INV-D3) or a free-text code? | Decides whether INV-D3 is a bug | PO # is numeric; sort TC 05-INV-PO-06 expects numeric order and is expected to fail | PO | Answered 2026-12-11: PO # is numeric; the text sort is a defect (BUG-008) |
| Q-INV-025 | REQ-INV-019, 020, 022 | Quick Add: Enter runs a lookup into Search Results; the entry form needs Pick Product Style + Next and does not take over the code; step 2 has no Manufacturer / Pkg Type / Vendor / Vendor Cost / Add Manufacturer. Which steps hold those fields and what is the intended Enter behaviour? | Quick Add expectations may be wrong | Revise TCs to the live flow; later fields unasserted | PO / Dev | Open |
| Q-INV-026 | REQ-INV-024 | The Price Check/Change dialog has one Base Price. Is the Cloud / POS split gone and what triggers the Warning dialog? | Price-change expectations | Assert Base Price only; Warning dialog out of scope | PO | Open |
| Q-INV-027 | REQ-INV-025, 027 | Purchase Orders has no Time Period Type / From / To filters and no Manual / Help buttons (only Add). Removed? | Filter and create-PO expectations | Treat as removed; align TCs to live filters and Add | PO | Open |
| Q-INV-028 | REQ-INV-038, 040 | Should a sub-retailer (Evolve) see Location Quantities and the HQ / sibling-location columns? | Possible data-isolation issue | No TC until answered | PO | Open |

### 5.1 Deactivate / cancel support (observed 2027-01-01, QA Lead decision on Q-INV-001)
| Entity | Control | Verified by | Result |
|---|---|---|---|
| Products | **Active** toggle on the product page, Save | Deactivated 5 test records (CWC) | Supported |
| Vendors | **Active** toggle on the vendor page, Save | Deactivated 4 test records (CWC) | Supported |
| Departments | **Active** toggle on the department page, Save | Deactivated 2 test records (CWC) | Supported |
| Purchase Orders | **Delete** button on the PO page; list Status has Deleted | Seen on an existing PO, not clicked | Control present, not exercised |
| Buy Downs | **Remove Buy Down** | Seen, not clicked | Control present, not exercised |
| Manufacturers | **Active** toggle on the Add form (Distribu-HQ) | Seen, nothing saved | Control present, not exercised |
| Transfers | List Status has Deleted; no delete control found (HQ cannot open a transfer; a row click at Evolve opened nothing) | View only | **Open** |
| Snapshots | Row actions are **Save PDF** and **Email PDF** only | View only | **Open** (none found) |
| Physical Inventories | Page scripts reference a delete endpoint; CWC has no case to show a control | View only | **Open** |

### 5.2 Observed validation baseline (CWC, `tech_user`, 2027-01-01)
Observed behaviour, not a confirmed specification. Message wording may change with PM row 93 (audit B10).

| Form | Required | Limits (field stops accepting input) | Unique | Messages |
|---|---|---|---|---|
| Add Product | Item Code, Item Description, Department, Category (checked one at a time) | Item Code 35, Item Description 35 | Item Code (inactive products count) | "Product Item Code required." · "Product description is required." · "Must select department and category." · "This item code is already in use by another product.  Please enter a unique item code." · create: "Successfully created product, returning to list." · update: "Successfully updated product, returning to list." |
| Quick Add (Multiple PK Type) | Step 2: Item Code, Item Description, Department, Category; step 3: Vendor | Item Code 35, Item Description 140 | Item Code (inactive products count) | "Product ItemCode is required." · "Product Description is required." · "At least one product must have a vendor." · "Item code '<code>' is already in use by another product.  Please enter a unique item code." · "Successfully created new products." |
| Vendor | Vendor Name, Vendor Code | Name 50, Code 50 | Code only (duplicate names accepted) | "Vendor name is required." · "Vendor code must be unique." (also shown for an empty code) · no success message seen on create or update |
| Department | Name | Name 50 | Name | "Department name cannot be blank." (also for spaces only) · "You already have a department called <name>. Department names must be unique." · no success message seen |
| Manufacturer | not probed | Name 100, Code 100 (HQ form, read only) | not probed | not probed |

Quick Add step 3 fields: Item Code, Name, Price, Vendor, Vendor Cost, Vendor Reorder #, **Save Products** (no Manufacturer or Pkg Type at CWC; relevant to Q-INV-025). Saving with an empty Price stores $0.00.

| Candidate | Observation (single run each; not drafted as bugs) |
|---|---|
| CD-1 | Add Product saves an Item Code and Item Description made only of spaces |
| CD-2 | Vendor saves a Vendor Name made only of spaces |
| CD-3 | Item Description limit is 35 in Add Product and 140 in Quick Add; an 84-character Quick Add name then shows in the 35-limit field |
| CD-4 | Empty Vendor form or empty Vendor Code reports "Vendor code must be unique." |
| CD-5 | After a successful product update, the redirect raised a browser "Leave site?" prompt (seen once; suppressed for the later saves) |
| CD-6 | Vendor and Department saves gave no success message, unlike Product (relates PM row 93) |

### 5.3 Seed data and test residue (2027-01-01)
| Company | Item Code | Item Description | Department / Category | State |
|---|---|---|---|---|
| CWC | `QA-AUTO-SEED-001` | QA-AUTO-SEED Alpha Product | Bakery / Bakery | Active, keep |
| CWC | `QA-AUTO-SEED-002` | QA-AUTO-SEED Bravo Product | Bakery / Bakery | Active, keep |
| CWC | `QA-AUTO-SEED-LONG` | QA-AUTO-SEED Long 35 chars ABCDEFGH (35, the Add Product maximum) | Bakery / Bakery | Active, keep |
| Distribu-HQ | `QA-AUTO-SEED-001` | QA-AUTO-SEED Alpha Product | Sample Department / Sample Category (existing) | Active, keep (product 1417640) |
| Q-INV-029 | REQ-INV-042 | CWC has the **Assemblies** module on and **Enable Assembly Feature** off, and on Add Product **Assembly** is hidden in **Item Type** while **Kit** (flag on) is offered. Is hiding it the intended behaviour, and should testing turn the feature on? The brief lists the Kit toggle but no Kit product flow. | `14-INV-ASM-01` is blocked while the flag is off | Corrected 2027-01-01: the earlier reading came from hidden markup. Not treated as a defect | PO | Open |
| Q-INV-030 | REQ-INV-042, 043, 044 | Assembly rules: component quantities, nesting, rounding of the summed price, and how is a test assembly removed? | Creating assemblies leaves permanent products | None; creation TCs stay blocked | PO | Open |
| Q-INV-031 | REQ-INV-045, 046 | Modifier groups: **Code** / **Description** limits and uniqueness, **Minimum** greater than **Maximum**, and can a group be deleted or detached? | Validation and clean-up unknown | None | PO | Open |
| Q-INV-032 | REQ-INV-047 | Product markup: allowed **Mark Up Type** values and limits, and how **Price will never Decrease** affects restoring the old price. | A saved markup may not be reversible | None | PO | Open |
| Q-INV-033 | REQ-INV-048, 049, 050 | When volume discount, automatic discount and price level all apply, which wins, and what are the discount limits? | Expected order prices cannot be calculated | None | PO | Open |
| Q-INV-034 | REQ-INV-049 | Opening a product **Pricing** tab sends `POST /Inventory/ApplyVolumeDiscountToPriceLevel` without any user action. Intended? | Viewing a product may write data | Captured 2027-01-01: fires on the Pricing tab click, body `productId=479800&applyVolumeDiscountToPriceLevels=false` (equals the stored value). Blocked; server effect unknown; candidate CD-19, not drafted | PO | Open |

Distribu-HQ check (2027-01-01, `master_retailer`): Products search returned the seed (20 s). Location Quantities lists it with Distribu-Houston, Evolve and Distribu-HQ columns, all 0 on hand / 0 committed. No quantity was changed and Distribu-Houston was not signed in to.

Catalog model (QA Lead 2027-01-01, expected design): products are created only at the master retailer and shared down to sub-retailers; sub-retailers cannot create products and can only update quantity and a few fields.

Inactive residue at CWC: products 1417632-1417636 (including one with a spaces-only code), vendors 9583-9586, departments 4531-4532. The Quick Add probe product `QA-AUTO-INV002-Q1` remains linked to the existing vendor "1st Class Bridal Veils" (cost 1.00).

## 6. Out of Scope / Not Testable
- Shared Bar Codes — not enabled for test companies (QA 2026-12-09).
- Sub-modules not enabled for a company (Vendors and Physical Inventory at HQ; Manufacturers and Location Quantities at CWC; Price Check/Change at HQ beyond the message) — tested only for absence/denial, not function.
- Inventory for `sub_retailer_1` (Evolve) and `sub_retailer_2` (Distribu-Houston, inactive) beyond REQ-INV-006 — blocked by D1/D6 and company inactive.
- Super User module-enablement effect on Inventory — QA banner says all modules are accessible; tracked in the Super User/RBAC analyses.
- Email PDF delivery, POS-side price synchronisation, and Physical Inventory Commit — not safely testable in shared QA data.
- Printed/PDF content correctness (Save PDF) — only that a download starts.

## 7. Risks & Test Approach Notes
- **Shared QA data (REQ-INV-015..039):** every data-changing test uses unique `QA-AUTO-<timestamp>` names (Item Code, vendor, department, buy down name, PO reference) and cleans up in `afterEach`/`afterAll`, or stays read-only. Where deletion is impossible (snapshots, POs, possibly products), set Inactive or keep the scenario manual-only until Q-INV-001 is answered.
- **Per-company scoping:** data-driven tests per company/role (CWC tech, CWC non-tech, Distribu-HQ); do not run Vendors/Physical Inventory as master or Manufacturers/Location Quantities/Snapshot-in-menu as tech.
- **Suspected defects D1-D3 (not reported, QA decision 2026-12-09):** D1/D2 (HTTP 500 + stack trace for sub_retailer_1) and D3 (Manufacturer filter label reads "Department") will make SC-INV-040/042 fail; tag them as known-defect scenarios, do not weaken assertions.
- **Evolve has no modules (D6):** sub_retailer_1 Inventory flow is not testable until D1/D6 are resolved.
- **Price/Buy Down/Physical Inventory:** affect stock valuation and selling price; limit to QA-AUTO products and never to existing products.
- **Test data dependency:** read-only Products search needs known Item Codes (Q-INV-018).
- **Console noise:** filter `unload` permissions-policy and mini-profiler 500 before asserting "no console errors".
- **Slow pages:** server time up to several seconds seen elsewhere; use web-first assertions, no fixed waits.
- **Locators:** all selectors must come from a live snapshot in Stage 3 (landmarks in plan §4.8 are planning evidence only).
