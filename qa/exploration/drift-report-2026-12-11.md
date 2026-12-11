# Drift report — 2026-12-11

Scope: `configuration` (`qa/test-cases/configuration.test-cases.md`, `qa/analysis/configuration.analysis.md`), read-only,
Playwright MCP. Nothing was saved, imported or copied; one toggle was clicked and discarded (Cancel / navigate away) and
verified unchanged. Locator map: `qa/exploration/configuration.locators.md`.

## tech_user (Cake & Wedding Cottage), ~05:27–05:33 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-CFG-PAG-01 / REQ-CFG-001 | `/Configuration/Index`, title **Pomodo Configuration**, collapsible sections | Title + h3 "Pomodo Configuration", 9 collapsible sections | Match | `configuration.locators.md` → index | none |
| 01-CFG-PAG-03 / REQ-CFG-002 / Q-CFG-004 | Expand shows links, collapse hides them | Works for all 9; all collapsed on load; **several can be open at once** | Match (answers part of Q-CFG-004) | locator map | Add the observed facts to the TC (no assertion change) |
| 01-CFG-PAG-04 / REQ-CFG-003 | Sub-page repeats the side list; Users opens `/Configuration/Employees` | Side list on Locations with **Company Control auto-expanded**; User Control → Users → `/Configuration/Employees` | Match | locator map | none |
| 01-CFG-PAG-05 / REQ-CFG-001 | Unauthenticated → sign-in | `/Account/Login?ReturnUrl=%2FConfiguration%2FIndex` | Match | locator map → States | none |
| 01-CFG-PAG-07 / Q-CFG-004 | Re-render after F5; Back/Forward OK | F5 → re-renders, **all sections collapsed** (state not kept); Back/Forward Locations ↔ Employees OK | Match (answers Q-CFG-004 refresh part) | locator map | Replace "per Q-CFG-004" with the observed state in the proposal |
| 01-CFG-PAG-08 / Q-CFG-010 | Enter/Space expand/collapse; focus visible | Headers are `<a role="button">` with `aria-expanded`; Tab reaches them; focus outline visible; **Enter toggles, Space does nothing**; all headers point `aria-controls="collapseOne"` | Observation (OBS-022) — no requirement for Space | locator map | Proposal asserts Enter only; Space noted as OBS-022 |
| 01-CFG-PAG-09 / REQ-CFG-004..012 | Each link opens without an error page | 46/46 links HTTP 200, no error page | Match | locator map → Link smoke | none |
| 01-CFG-PAG-10 / REQ-CFG-001 | Meaningful title/heading; Bumpbar heading "Bumpbar, Delivery Bumpbar" | Users h3 "Users"; Account Details h3; Bumpbar **h2** "Bumpbar, Delivery Bumpbar". Custom Data pages have generic title "Configuration" | Match (OBS-023 for the generic titles) | locator map → title table | none |
| 02-CFG-COM-01 / REQ-CFG-004 | 5 links; Account Details → `/Configuration/Locations` | as expected | Match | locator map | none |
| 02-CFG-COM-02 / REQ-CFG-017 | Filters, buttons, 6 columns; own company only | as expected; only `cwc` row | Match | locator map | none |
| 02-CFG-COM-03 / Q-CFG-008 | Search by code / name, Reset clears | Works; partial + case-insensitive (`cake`), padded value trimmed, whitespace-only = no filter | Match (answers Q-CFG-008 matching part) | locator map | Record answers in proposal notes |
| 02-CFG-COM-04 / REQ-CFG-017 | Dialog opens; close label `[label TBD]` | Dialog "Update Company" opens on row click; **Close** button (and Escape) closes; row unchanged | Match (label resolved) | locator map | Replace `[label TBD]` with **Close** |
| 02-CFG-COM-05 / Q-CFG-008 | Empty grid, no error | cell "There are no locations matching your search." | Match | locator map | Add the empty-state text (optional assertion) |
| 02-CFG-COM-06 / REQ-CFG-017 | No script; grid shows no match; page usable | No script runs; server rejects with toast **"Input is not valid"** (alert); **the grid keeps the previous rows** (CWC row still listed if it was shown before) | Requirement drift (expected "no match" in the grid; app shows a validation toast instead) + OBS-024 | `screenshots/2026-12-11-cfg-locations-script-filter-toast-stale-grid.png` | Revise expected result: toast "Input is not valid", no dialog, page usable (do not assert the grid) |
| 03-CFG-USR-01 / REQ-CFG-005 | Users (`/Configuration/Employees`), Custom Data Employees | as expected (`/Configuration/CustomEmployeeFields`) | Match | locator map | none |
| 04-CFG-RRC-01, 05-CFG-OSC-01, 08-CFG-SDC-01, 09-CFG-POS-01 | link lists | exactly as documented | Match | locator map → route map | none |
| 06-CFG-CCT-01 / REQ-CFG-008 | 7 links incl. Customer Loyalty; no Account Receivable Options | as expected | Match | locator map | none |
| 06-CFG-CCT-03 / REQ-CFG-023 | Tabs Configuration/Products; Points Earned, Reward Name, Reward Points, 5 options | All present (plus Sign Up / Visit the Store / Purchase Products, Included, Enabled toggles). Points Earned inputs have no accessible name | Match (OBS-025) | locator map | none |
| 07-CFG-PIC-01 / REQ-CFG-009 | 14 links | exactly as documented | Match | locator map | none |
| 07-CFG-PIC-03 / REQ-CFG-022 | Tabs + Select Retailer + filters + Copy Price/Cost/Product/Use Package Type Mappings visible | Tabs + "Select Retailer to Copy From" visible; the retailer list is **empty** (`GetRetailersToCopyProductFrom` → `[]`) and the filters / four options are rendered **only after a retailer is chosen** → not visible at CWC | Requirement drift (precondition: needs a source retailer) | locator map → R2R | Revise step 2: options appear after a retailer is selected; at CWC assert only the empty retailer list; run the options check where a retailer exists (see master_retailer rows) |
| 08-CFG-SDC-02 / REQ-CFG-025 | Heading "Bumpbar, Delivery Bumpbar" | h2 "Bumpbar, Delivery Bumpbar" + banner "These modules are not activated. Please call for more details!" | Match (banner new, owned by the Bumpbar suite) | locator map | Note in proposal |
| 10-CFG-TEC-01 / REQ-CFG-012 | 6 Tech Control links | as documented; routes captured | Match (answers Q-CFG-005 routes) | locator map | none |
| 10-CFG-TEC-03 / REQ-CFG-020 | Sections Gift Card (Generate / Import Gift Card Numbers), Tender Surcharge, triPOS, file uploads + Storage Tier, Generic/Fintech Upload, Add Partner, Requisition Printing Group + printers; each section has Save & Continue + Cancel | Page is now **tabbed**: Inventory (Display Modifier Group Product Options, Price Includes Tax, Display "Update Children with Parent Cost", Update All Children with Parent Cost, Enable Weighted Products), Payment Types & Credit Cards (Enable Tender Surcharge, Enable Tender Surcharges with triPOS [disabled], Help), File Uploads (4 toggles + Storage Tier), PO Import (Enable Generic Upload, Enable Fintech Upload), API (Add Partner, View the Partner API documentation; **no Save/Cancel**). **No Gift Card section; no visible Requisition Printing Group / Printers** | Requirement drift | locator map → Tech User Config Options | Revise 10-CFG-TEC-03 to the tab structure; Gift Card / Requisition Printing removal needs PO confirmation (new Q) |
| 10-CFG-TEC-04 / REQ-CFG-021 | First Pass, Second Pass, Update Departments & Categories, Update Weighted Avg. Cost, Import Local File, Cancel | all present (Cancel is a generic, not a button) | Match | locator map | none |
| 12-CFG-SAV-02 / Q-CFG-007 | Cancel discards per Q-CFG-007 | **Cancel navigates to `/Configuration/Index`** without a save request and without a prompt; reopening shows the original value | Match (answers Q-CFG-007 Cancel part) | locator map | Make the expected result concrete |
| 12-CFG-SAV-06 / Q-CFG-007 | Unsaved-changes behaviour unspecified | No warning when leaving a modified form via the side list; nothing saved | Match (answers Q-CFG-007 warning part; no warning = OBS-026) | locator map | Make the expected result concrete ("no prompt; nothing saved") |
| SC-CFG-067 / Q-CFG-011 (tech_user) | Usable without horizontal scroll at 375 px (if in scope) | No horizontal page scroll; side list (≈600 px) stacks above the content, heading at y≈785 | Observation (OBS-027) | `screenshots/2026-12-11-cfg-locations-375-sidebar-pushes-content.png` | none (mobile scope still open) |

## non_tech_user (Cake & Wedding Cottage), ~05:34–05:36 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 11-CFG-VIS-01 / REQ-CFG-013 | 8 sections, no Tech Control | 8 sections, no Tech Control | Match | `configuration.locators.md` → non_tech_user | none |
| 11-CFG-VIS-02 / REQ-CFG-013 | No R2R; other 13 links incl. Physical Inventory | as expected; all other sections identical to tech_user | Match | locator map | none |
| 11-CFG-VIS-03 / REQ-CFG-014 | TechUserOptions → "This option is not valid for current user.", no controls | h2 with that text, title "Configuration", no inputs | Match | locator map | none |
| 11-CFG-VIS-04 / REQ-CFG-014 | ProductImport denied, no First Pass/Second Pass/Import Local File | as expected | Match | locator map | none |
| 11-CFG-VIS-05 / REQ-CFG-014 / Q-CFG-005 | Route `[route TBD]`; denial expected | Route is **`/Configuration/R2RCopyProducts`**; same denial heading, no controls. The other four Tech Control routes (`ProductPricingImport`, `ProductMarkupImport`, `VendorImport`, `CustomerImport`) are denied the same way | Match (route resolved; answers Q-CFG-005) | locator map | Fill in the route; propose new TC 11-CFG-VIS-08 for the four other Tech Control routes |
| 11-CFG-VIS-06 / REQ-CFG-014 | Navbar Configuration + User Configuration tile work | `/Configuration/Index` and `/Configuration/Employees` open; session valid | Match | locator map | none |

## master_retailer (Distribu-HQ), ~05:35–05:37 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-CFG-PAG-02 / REQ-CFG-001, REQ-CFG-016 | Title, 9 sections incl. Tech Control | as expected (after Select a Company → Distribu-HQ) | Match (precondition: Select a Company step) | `configuration.locators.md` → master_retailer | Add "Distribu-HQ selected on Select a Company" to the precondition |
| 02-CFG-COM-07 / REQ-CFG-017 | Grid lists only Distribu-HQ | Lists **dismn Distribu-Houston, dishq Distribu-HQ, diswh Evolve** (same as RTL drift 2026-12-10, 04-RTL-MST-01/02) | Requirement drift | `screenshots/2026-12-10-rtl-hq-account-details-three-companies.png` | Revise: the HQ grid lists the HQ and its enabled sub-retailers |
| 02-CFG-COM-08 / REQ-CFG-018 | Heading = company name; tabs Contact Info, Data Usage, Time Zone, Barcode Printing; Company Email + Save Company Email, **Company Name**, **Company Logo**; **API Info** (API Status, Enabled Endpoints, docs link) | Heading "Distribu-HQ", 4 tabs, Company Email + "Save Company Email" present. **Company Name, Company Logo and API Info are not rendered** (exist only in the page script); no "Web Info" tab | Requirement drift (possibly module-gated — needs PO) | `screenshots/2026-12-11-cfg-hq-company-details-no-web-info-tab.png` | Revise steps 2–3: drop Company Name/Logo/API Info until PO confirms; new question Q-CFG-016 |
| 06-CFG-CCT-02 / REQ-CFG-016 | AR Options listed; no Customer Loyalty | as expected | Match | locator map | none |
| 06-CFG-CCT-04 / REQ-CFG-024 | Tabs Payment Terms, Statements, Other options; Add Payment Terms, Days Due After This Date, Invoice Date, Footer on Customer Statement, Show Balance Forward | All present. "Days Due After This Date" and "Days Due After Invoice Date" are inside the **Add Payment Terms dialog**; the grid column is "Days Due After Invoice Date" | Match (wording clarified) | locator map | Clarify step 2 (open the dialog, then Cancel) |
| 07-CFG-PIC-02 / REQ-CFG-016 | No Physical Inventory; no Customer Loyalty | as expected | Match | locator map | none |
| 07-CFG-PIC-04 / REQ-CFG-022 / Q-CFG-015 | Tabs + controls of 07-CFG-PIC-03 | Tabs + retailer combobox present; retailer list **empty** (`[]`), so filters / copy options are not rendered | Requirement drift (same as 07-CFG-PIC-03; no source retailer at any test company) | locator map | Revise as 07-CFG-PIC-03; R2R is reachable for master_retailer (answers Q-CFG-015 visibility) |
| 08-CFG-SDC-03 / REQ-CFG-015 | "This option is not valid for HQ" | h2 "This option is not valid for HQ" | Match | locator map | none |
| 10-CFG-TEC-02 / REQ-CFG-012 | Tech Control present with import links | 6 links as for CWC | Match | locator map | none |

## sub_retailer_1 (Evolve), ~05:37–05:39 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-CFG-PAG-06 / REQ-CFG-001 | Configuration in navbar; page opens with title; sections `[section set TBD]`; no 500 | Navbar has Configuration; page opens; **9 sections incl. Tech Control**; 45 links (HQ set with Physical Inventory instead of Product Quick Add Config); all 45 open without error | Match (TBD resolved) | `configuration.locators.md` → sub_retailer_1 | Replace `[section set TBD]` with the 9 sections; keep counts out of the assertion (company-dependent, Q-CFG-014) |

## Suspected defects
| # | Summary | Where | Evidence | Notes |
|---|---|---|---|---|
| CFG-D1 | Tech User Config Options → **API** tab tells the user the partner key is in "Configuration > Company Control > Company Details > **Web Info > API Info**", but Company Details has no Web Info / API Info tab (only Contact Info, Data Usage, Time Zone, Barcode Printing); the API Info markup is only in the page script | `/Configuration/TechUserOptions` (API tab) vs `/Configuration/Details` — Distribu-HQ; CWC Details has the same 4 tabs | `screenshots/2026-12-11-cfg-hq-company-details-no-web-info-tab.png`; `configuration.locators.md` | Contradicts REQ-CFG-018 (API Info) and the app's own help text. Could be module-gated — confirm with PO before filing (Q-CFG-016) |
| CFG-D2 | Account Details filter with HTML-like text (`<script>…`, `Cake <b>`) → server rejects ("Input is not valid" toast) but the grid **keeps the previous results**, so a rejected search looks like a successful one | `/Configuration/Locations` (CWC) | `screenshots/2026-12-11-cfg-locations-script-filter-toast-stale-grid.png` | Low severity; also OBS-024. Not a security issue (no script runs) |

## New open questions (for `qa/analysis/configuration.analysis.md`)
- **Q-CFG-016** (REQ-CFG-018): Company Name, Company Logo and API Info (Web Info) are not rendered on Company Details for Distribu-HQ or CWC. Removed, or gated by a module/plan?
- **Q-CFG-017** (REQ-CFG-020): Tech User Config Options is now tabbed (Inventory, Payment Types & Credit Cards, File Uploads, PO Import, API) and has no Gift Card section and no visible Requisition Printing Group / Printers. Intentional?
- **Q-CFG-018** (REQ-CFG-022): no test company has a retailer to copy from (`GetRetailersToCopyProductFrom` → `[]` for CWC and Distribu-HQ). Which company/source should the R2R options check use?

## Answers recorded from live behaviour (no PO decision needed, for the analysis)
- Q-CFG-003: tech_user (CWC) sees **46** links (the brief's list); Distribu-HQ 45; Evolve 45; non_tech_user (CWC) 39.
- Q-CFG-004: all sections collapsed on load; several may be open; state not kept after reload; the current section opens automatically on sub-pages.
- Q-CFG-005: Tech Control routes captured; all 7 tech-only routes (incl. `/Configuration/R2RCopyProducts`) deny non_tech_user with the same heading.
- Q-CFG-007 (part): Cancel on Tech User Config Options navigates to `/Configuration/Index` without saving; no unsaved-changes prompt anywhere tested.
- Q-CFG-008 (part): Account Details search is partial, case-insensitive, trims padding; empty state "There are no locations matching your search."
- Q-CFG-010 (part): accordion headers are `role=button` with `aria-expanded`, Enter works, Space does not; wrong `aria-controls`.

## Totals (configuration, 2026-12-11)
Pages explored: Configuration index (4 roles), Account Details, Update Company dialog, Company Details, Customer Loyalty, Account Receivable Options (+ Add Payment Terms dialog), R2R Copy Products, Bumpbar Configuration, Tech User Config Options (5 tabs), Product Import, 7 denied routes, Users (navigation only), link smoke (46 + 45 links).
Rows: Match 35 · Requirement drift 6 (02-CFG-COM-06, 02-CFG-COM-07, 02-CFG-COM-08, 07-CFG-PIC-03, 07-CFG-PIC-04, 10-CFG-TEC-03) · Observation 2 rows (01-CFG-PAG-08, SC-CFG-067; OBS-022…OBS-027) · Bug 0 (2 suspected defects above) · ENVIRONMENT 0.

## Proposed test-case updates
`qa/test-cases/configuration.test-cases.proposed.md` (originals untouched). Revised: 01-CFG-PAG-02 (precondition), 01-CFG-PAG-06, 01-CFG-PAG-07, 01-CFG-PAG-08, 02-CFG-COM-04, 02-CFG-COM-05, 02-CFG-COM-06, 02-CFG-COM-07, 02-CFG-COM-08, 06-CFG-CCT-04, 07-CFG-PIC-03, 07-CFG-PIC-04, 10-CFG-TEC-03, 11-CFG-VIS-05, 12-CFG-SAV-02, 12-CFG-SAV-06. New: **11-CFG-VIS-08** (other Tech Control import routes denied). Nothing deprecated.
Observations added: OBS-022 … OBS-027 (`qa/observations/observations-log.md`).

---

# Drift report — 2026-12-11 — Inventory (Slice 6)

Scope: `inventory` (`qa/test-cases/inventory.test-cases.md`, `qa/analysis/inventory.analysis.md`) plus the app-wide grid
standards (`qa/standards/`, REQ-GRID-001/002), read-only, Playwright MCP. Focus: Distribu-HQ can view sub-retailer stock for
Evolve and Distribu-Houston. Nothing was created, saved, exported, e-mailed or deleted (Create Snapshot, Save/Email PDF,
Export, Add, Copy, Create/Remove Buy Down were never clicked; one price dialog was opened and cancelled without a change).
Locator maps: `qa/exploration/inventory.locators.md` (new), `qa/exploration/inventory-products.locators.md` (re-verified).
Grid register: GRID-INV-01 moved from `pending-slice` to `gap`, GRID-INV-02 … GRID-INV-12 added, GRID-RTL-02 notes updated.

## anonymous, ~11:35 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-INV-NAV-06 / REQ-INV-041 / Q-INV-006 | `/Inventory/*` without a session redirects to login; ReturnUrl unspecified | `/Inventory/Index` and `/Inventory/Products` → `/Account/Login?ReturnUrl=…`; after login the user lands on the requested page | Match (answers the ReturnUrl part of Q-INV-006) | `inventory.locators.md` → Anonymous access | Assert the ReturnUrl landing |

## tech_user (Cake & Wedding Cottage), ~11:36–12:12 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-INV-NAV-01 / REQ-INV-001 | 9 sub-modules; **Inventory Snapshot** not listed | 10 links: the 9 **plus Inventory Snapshot**; no Manufacturers, no Location Quantities | Requirement drift | `inventory.locators.md` → Landing page | Revise: 10 links incl. Inventory Snapshot (Q-INV-022) |
| 01-INV-NAV-04 / REQ-INV-005 / Q-INV-003 | Snapshot reachable only by direct URL | Snapshot is in the menu and opens from the side list (and by URL) | Requirement drift (answers Q-INV-003) | locator map | Revise to "opens from the menu"; keep URL step |
| 01-INV-NAV-07 / Q-INV-006 | Not-enabled sub-module by URL: outcome undefined | `/Inventory/Manufacturers` → h2 "Manufacturers" + "This module is not activated. Please call for more details!"; `/Inventory/LocationQuantities` → h2 "This option is not valid for current user."; unknown route → ASP.NET 404 page (OBS-002) | Match (wording resolved) | locator map → Sub-modules not enabled for CWC | Fill in the two wordings |
| 02-INV-PRD-01 / REQ-INV-007 | CWC filter set of 2026-12-09 | unchanged | Match | `inventory-products.locators.md` (re-verified) | none |
| 02-INV-PRD-07 / REQ-INV-012 | Fixed column list (2026-12-09 set) | Columns follow the **saved** Grid Options, which changed: Item Code, Description, Department, Category, Sub Category, Product Type, Pkg Type, Active, Qty on Hand, Qty Committed, PO/Transfer/Return Qty, Price, Tax Group, Automatic Discount Name, Vendor Reorder # | Requirement drift (shared preference, Q-INV-017) | locator map → Products | Revise: restore/apply known Grid Options first, or assert the stable core columns only |
| 02-INV-PRD-13 / REQ-GRID-002 | No-match message | cell "There are no products matching your search."; pager empty | Match | locator map | Add REQ-GRID-002 to the Requirements row |
| 02-INV-PRD-21 / REQ-GRID-001 | Pagination + sorting (unspecified) | 14 columns sortable, each flips asc → desc (first click asc); Vendor Reorder # not sortable; default Description asc; every sort is a ≈10.5–11.8 s server request; pager "Showing 1 - 10 of 4313" | Match | locator map → GRID-INV-01 | Split: PRD-21 keeps pagination; new **02-INV-PRD-24** sort TC (REQ-GRID-001) |
| GRID-INV-01 data | — | One Description with a leading blank ("Thanksgiving 12ct") sorts before "#0 …" | Observation (OBS-031) | locator map | none |
| SC responsive (375 px) | (mobile scope open, Q-INV-021) | No page h-scroll; side list pushes the heading to y≈596; grid scrolls inside its container | Observation (same as OBS-027) | — | none |
| 03-INV-QAD-01 / REQ-INV-018 | Hint text, Pick Product Style, Next, Clear | All present; **Next is a `tab`**, disabled until a style is picked; Pick Product Style = Select Style / Multiple PK Type / Copy Product | Match (answers part of Q-INV-010) | locator map → Product Quick Add | Note the roles in the TC |
| 03-INV-QAD-02 / REQ-INV-019 | Item Code + Enter advances to the entry form | Enter runs a **product lookup into "Search Results"**; the form opens only via Pick Product Style + Next; the Item Code is not carried into step 2 | Requirement drift | locator map | Revise the flow (Q-INV-025) |
| 03-INV-QAD-04 / REQ-INV-020 | Form fields incl. Manufacturer, Pkg Type, Vendor, Vendor Cost, Save Products | Step 2 ("Multiple PK Type"): Item Code* (Bar Code), Item Description, Department, Category (unnamed), Add Category, Select Package Sizes, Next, Cancel; **no Manufacturer / Pkg Type / Vendor / Vendor Cost / Save Products** on this step (later steps not opened) | Requirement drift (partial; later steps unseen) | locator map | Mark the TC "Clarification needed: Q-INV-025"; no assertion change until confirmed |
| 03-INV-QAD-06 / REQ-INV-022 | Add Category and Add Manufacturer dialogs | "Add Category" is a generic (no button role); **no Add Manufacturer** at CWC step 2 | Requirement drift | locator map | Revise: Add Category only (Add Manufacturer for HQ unverified) |
| Quick Add / Price Check barcode box | — | `fill()` + Enter loses the value (lookup without ItemCode lists all 4380); key-by-key typing works | Observation (OBS-028) | locator map → behaviour notes | Automation types sequentially |
| 04-INV-PRC-02 / REQ-INV-023 | Full Product Search filters, Only Show Sellable, Include All Products in Package Family, Search, Reset | All present (+ Vendor Reorder #); panel collapsed on load; Only Show Sellable is a toggle **ON by default**; Reset clears inputs, grid keeps its rows; before search "Please click the Search button to search." | Match (details added) | locator map → Price Check | Add the expand step and the default |
| 04-INV-PRC-03 / REQ-INV-024 | Cloud and POS prices; Save & Continue, Save, Cancel; Warning dialog | Dialog "Price Check/Change" with **one Base Price** (no Cloud / POS); footer Refresh, Save & Continue, Save, Cancel are generics without role; Cancel closes, no Warning, no request | Requirement drift + Observation (OBS-029) | locator map | Revise to Base Price; Q-INV-026 |
| 05-INV-PO-01 / REQ-INV-025 | Filters incl. Time Period Type, From, To; grid after Search | **No Time Period Type / From / To**; grid **loads on open** (513 POs); Status All/Open/Partially Received/Closed/Deleted; Drop Shipped Yes/No/Both; Stage All | Requirement drift | locator map → Purchase Orders | Revise filter list; Q-INV-027 |
| 05-INV-PO-03 / REQ-INV-027 | Manual (and Help) start a PO | **No Manual / Help**; "Add" is a generic in group "Click \"Add\" to create a new Purchase Order" | Requirement drift | locator map | Revise to Add; Q-INV-027 |
| GRID-INV-04 / REQ-GRID-001-c | PO # sorts as a number | PO # sorts **as text**: asc 0, 1, 10, 100, 101 …; desc 99, 98, 97 … (PO 542 not first) | Bug (suspected INV-D3) | locator map → GRID-INV-04 | Sort TC 05-INV-PO-06 treats PO # as number; confirm Q-INV-024 before filing |
| 06-INV-TRF-01 / REQ-INV-028 | Filters incl. Serial #, Line Item Cost | **No Serial #, no Line Item Cost**; extra Reference; Transfer #, Requested By, Date Created/Completed, # of Products, Status, Type have **no accessible name** | Requirement drift + Bug (a11y, INV-D4) | locator map → Inventory Transfers | Revise filter list; keep name expectations in a separate a11y step |
| 06-INV-TRF / REQ-GRID-002 | — | CWC has 0 transfers: "There are no transfers in the system yet." on load and after a search | Match | locator map | New empty TC 06-INV-TRF-06 |
| 07-INV-BDN-01 / REQ-INV-031 | Buy Down Type, Value, Name, filters, price ranges, Search, Reset, Only Show Current Buy Downs | All present (Type/Value in the Bulk Edit panel; Type = None / % Off / $ New Price); the four price-range labels all name the **first** spinbutton, the other three are unnamed | Match + Bug (a11y, INV-D4) | locator map → Buy Down | Note Bulk Edit; a11y step |
| 07-INV-BDN-03 / REQ-INV-033 | Bulk controls available | Present; Create/Remove Buy Down exist **twice** (top disabled, bottom enabled) | Match | locator map | Note strict-mode scoping |
| 08-INV-VND-01 / REQ-INV-034 | Code, Name, Account #, Active?, Add, Search, Clear Filter, Export Grid | All present; **Account # is a number input** although account numbers are alphanumeric | Match + Observation (OBS-030) | locator map → Vendors | none |
| 10-INV-DPT-01 / REQ-INV-036 | Filters Department, Active, Sub Category, **Name, Category**; Add, Search, Reset, Export Data, **Associate with Category** | No Name / Category filters; no page-level Associate with Category (a hidden associate dialog is reached from a row); Export Data only on the Departments tab; Sub Category "Add" and Active have no role/name; duplicated element ids | Requirement drift + Bug (a11y, INV-D4) | locator map → Departments & Categories | Revise filter/button lists; Q-INV-019 stays open |
| 11-INV-SNP-01 / REQ-INV-037 | Auto Batch Frequency, BatchId, Total Weighted Avg Cost Value, Start/End Date; Create Snapshot, Search, Reset, Save PDF, Email PDF | All present; **Save PDF / Email PDF appear only after a row is selected**; grid loads on open (53 batches); no Location for CWC | Requirement drift (minor) | locator map → Inventory Snapshot | Add the row-selection step |
| 13-INV-PHY-01 / REQ-INV-039 | Filters, Add, Search, Reset, Export Grid | All present; Open/Close Date Search Range are single range pickers; CWC has 0 rows ("There are no physical inventory in the system yet.") | Match | locator map → Physical Inventory | New empty TC 13-INV-PHY-04 |
| Grid sweep / REQ-GRID-001, REQ-GRID-002 | Every sortable header flips to the opposite order; empty grid shows a message | GRID-INV-02, -03, -06, -07, -08, -09, -10: every sort link flips; each grid shows an informational empty message | Match | locator map → Grid sections; `grid-register.md` | One sort TC + one empty TC per grid (new IDs below) |
| Empty-state flashes | — | PO, Vendors, Departments and Snapshot show "There are no … in the system yet." for ≈1 s before the rows arrive | Observation (OBS-032) | locator map | Specs wait for the grid request before asserting the empty text |

## non_tech_user (Cake & Wedding Cottage), ~12:13–12:16 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-INV-NAV-02 / REQ-INV-002 | Same 9 as tech_user plus Inventory Snapshot | 10 links incl. Inventory Snapshot (identical to tech_user) | Match | `inventory.locators.md` → Landing page | Step 2 wording follows the NAV-01 revision |
| 04-INV-PRC-02 / REQ-INV-023 | Price Check usable by non_tech_user | Same page and Full Product Search as tech_user (role gating Q-INV-009 not exercised) | Match | locator map | none |

## master_retailer (Distribu-HQ selected), ~12:17–12:55 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-INV-NAV-03 / REQ-INV-003 | 10 HQ sub-modules; no Vendors / Physical Inventory | exactly as documented | Match | locator map → Landing page | none |
| 04-INV-PRC-01 / REQ-INV-004 | "This option is not valid for HQ" | h2 "This option is not valid for HQ", no price controls | Match | locator map → Other HQ pages | none |
| 01-INV-NAV-08 / Q-INV-006 | Not-enabled sub-module by URL | `/Inventory/Vendors` → h2 "This option is not valid for HQ"; `/Inventory/PhysicalInventories` → h2 "Physical Inventory" + "This module is not activated. Please call for more details!" | Match (wording resolved) | locator map | Fill in the wordings |
| REQ-INV-003 / REQ-INV-031 (Buy Down at HQ) | Buy Down/Price Changes is an HQ sub-module with filters and grid | Listed in the HQ menu, but opens h2 "Buy Down/Price Changes" + "This module is not activated. Please call for more details!" | Requirement drift | locator map → Other HQ pages | New TC **01-INV-NAV-12** (observed outcome) + Q-INV-023 |
| 02-INV-PRD-01 / REQ-INV-007 (HQ) | Filters incl. Manufacturer; Product Type Standard / Non-Inventory / Auto-Return | Manufacturer present; Multi-Category shown by default; Product Type without Kit; no Tax Group / Automatic Discount / Vendor Reorder # filters | Match | locator map → master_retailer Products | Record the HQ set in the TC |
| 02-INV-PRD-11 / REQ-INV-016 (D3) | Manufacturer filter named "Manufacturer" | Department combobox is named "Department Manufacturer", the Manufacturer combobox has **no name** (D3 still present) | Bug (known D3, already expected by the TC) | locator map | none (TC already asserts the correct name) |
| 02-INV-PRD-07 / REQ-INV-012 (HQ) | Column list | Columns include Manufacturer and Avg Price (HQ saved options) | Match | locator map | Record HQ columns |
| 01-INV-NAV-09 / REQ-INV-040 / 02-INV-PRD-03 (HQ) | HQ Products search returns Distribu-HQ data | **Every search fails** after ≈30.2 s: toast "Unexpected error while fetching product data." (`ProductsData` → `Success:false`), grid stays "Click search to find the matching products." (no filter and Item Code 150399; 2/2) | Bug (suspected INV-D1) | `screenshots/2026-12-11-inv-hq-products-search-error.png` | Blocks NAV-09 and the HQ part of GRID-INV-01 |
| 12-INV-LQT-01 / REQ-INV-038 / REQ-INV-040 / Q-INV-016 | Per-location Qty columns, Distribu-HQ only (observed 2026-12-09); empty until Search | Columns for **Distribu-HQ, Distribu-Houston and Evolve** (Qty on Hand + Qty Committed each); before search "Click search to find the matching products."; **Search fails 3/3** after ≈30.2 s with toast "An unexpected error occurred while fetching the location quantities products grid data." | Requirement drift (sub-retailer columns = slice premise, answers Q-INV-016) + Bug (suspected INV-D2) | `screenshots/2026-12-11-inv-hq-location-quantities-search-error.png` | Revise LQT-01 to the 3 locations; the search part stays failing until INV-D2 is fixed |
| 11-INV-SNP-01 / REQ-INV-037 (HQ) / Q-INV-016 | Location filter (HQ) | Location filter (Select Location, Distribu-HQ, Distribu-Houston, Evolve) + Location column; 114 batches across 3 locations; Location = Evolve → 42 Evolve batches; Distribu-Houston rows visible when sorting by Location | Match (premise confirmed: HQ sees sub-retailer stock values) | locator map → HQ Inventory Snapshot | New TC **11-INV-SNP-07** |
| 09-INV-MFR-01 / REQ-INV-035 | Name, Code, Active?; Add, Search, Reset | All present + letter bar; empty "There are no Manufacturers matching your search." | Match | locator map → Manufacturers | none |
| GRID-INV-05, GRID-INV-12, GRID-INV-10 (HQ) / REQ-GRID-001 | Sort flips | Transfers (4 rows), Manufacturers and Snapshot (incl. Location) flip on every sortable column | Match | locator map | Sort TCs 06-INV-TRF-05, 09-INV-MFR-02 |
| Quick Add, Purchase Orders, Departments, Transfers (HQ) | open | open normally (h3 = page name) | Match | locator map | none |

## sub_retailer_1 (Evolve), ~12:56–13:05 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-INV-NAV-05 / REQ-INV-006 | Working Inventory page, no 500 | Works; 11 links: Products, Price Check/Change, Purchase Orders, Inventory Transfer In/Out, Buy Down/Price Changes, Vendors, Manufacturers, Departments & Categories, Inventory Snapshot, Physical Inventory, Location Quantities (no Product Quick Add) | Match (list recorded) | `inventory.locators.md` → sub_retailer_1 | Add the 11 links to step 2 |
| Evolve Products | Search works | `ProductsData` 12.1 s, 972 rows | Match | locator map | none |
| Evolve Location Quantities / Q-INV-028 | (not specified for sub-retailers) | Page lists **Distribu-HQ, Distribu-Houston and Evolve** columns (a sub-retailer sees its siblings' stock); Search fails after ≈32 s (same as INV-D2) | Requirement drift (scope question Q-INV-028) + Bug (INV-D2) | locator map | No TC until Q-INV-028 is answered |
| GRID-INV-11 | Sort check | Evolve has 1 physical inventory (080322); CWC 0 → sort still unverifiable | n/a (blocked) | locator map | 13-INV-PHY-03 planned, blocked |

## Suspected defects (Inventory)
| # | Summary | Where | Evidence | Notes |
|---|---|---|---|---|
| INV-D1 | Products search at Distribu-HQ always fails after ≈30 s ("Unexpected error while fetching product data."; `POST /Inventory/ProductsData` → `Success:false`), with and without filters. CWC (≈11 s) and Evolve (≈12 s) work | `/Inventory/Products` — master_retailer | `screenshots/2026-12-11-inv-hq-products-search-error.png` | Looks like a server timeout on the HQ aggregate. Blocks 01-INV-NAV-09 and the HQ products checks |
| INV-D2 | Location Quantities search always fails after ≈30–32 s ("An unexpected error occurred while fetching the location quantities products grid data.") — HQ 3/3, Evolve 1/1. **Sub-retailer stock cannot be viewed**, contradicting REQ-INV-038 and the slice premise | `/Inventory/LocationQuantities` — master_retailer, sub_retailer_1 | `screenshots/2026-12-11-inv-hq-location-quantities-search-error.png` | 2026-12-10 the same request took 20–25 s and returned rows (GRID-RTL-02); 04-RTL-MST-08/-09 will fail too |
| INV-D3 | Purchase Orders sort PO # as text (0, 1, 10, 100 …; descending starts at 99) | `/Inventory/PurchaseOrders` — tech_user | `inventory.locators.md` → GRID-INV-04 | REQ-GRID-001-c; confirm PO # is numeric (Q-INV-024) |
| INV-D4 | Filter controls without (or with wrong) accessible names: Transfers (7 filters unnamed), Buy Down price ranges (four labels on the first input, three unnamed), Departments ("Department Department", "Active Active", duplicated ids, Sub Category Active unnamed), HQ Products (D3: "Department Manufacturer", Manufacturer unnamed) | several Inventory pages | `inventory.locators.md` | Same class as D3/D7 (REQ-INV-016 covers only Products/Location Quantities) |

## New open questions (for `qa/analysis/inventory.analysis.md`)
- **Q-INV-022** (REQ-INV-001/002/005): tech_user now has Inventory Snapshot in the menu, the same as non_tech_user. Intended (then REQ-INV-001/005 change), or a permission regression?
- **Q-INV-023** (REQ-INV-003/031): Distribu-HQ lists Buy Down/Price Changes but the page says "This module is not activated". Remove the menu entry, or activate the module for HQ?
- **Q-INV-024** (REQ-GRID-001-c): Is PO # a number (then the text sort is a defect) or a free-text code?
- **Q-INV-025** (REQ-INV-019/020/022): Quick Add flow — Enter looks the code up in Search Results; the entry form needs Pick Product Style + Next and does not take over the code; step 2 has no Manufacturer / Pkg Type / Vendor / Vendor Cost / Add Manufacturer. Which steps hold those fields, and what is the intended Enter behaviour?
- **Q-INV-026** (REQ-INV-024): The price dialog has one Base Price. Is the Cloud / POS split gone, and what triggers the Warning dialog?
- **Q-INV-027** (REQ-INV-025/027): Purchase Orders has no Time Period Type / From / To filters and no Manual / Help (only Add). Removed?
- **Q-INV-028** (REQ-INV-038/040): Should a sub-retailer (Evolve) see Location Quantities and the HQ / sibling-location columns?

## Answers recorded from live behaviour (for the analysis)
- Q-INV-003: Inventory Snapshot opens for tech_user from the menu and by URL (see Q-INV-022 for intent).
- Q-INV-004: Evolve has a working Inventory page with 11 sub-modules.
- Q-INV-006: ReturnUrl is preserved; not-enabled sub-modules show "This module is not activated. Please call for more details!" (Manufacturers at CWC, Physical Inventory and Buy Down at HQ), "This option is not valid for current user." (Location Quantities at CWC) or "This option is not valid for HQ" (Price Check, Vendors at HQ).
- Q-INV-010 (part): Pick Product Style = Select Style / Multiple PK Type / Copy Product; Next is disabled until a style is chosen.
- Q-INV-013 (part): Buy Down Type = None / % Off / $ New Price.
- Q-INV-016: Distribu-HQ sees Distribu-Houston and Evolve in Location Quantities (columns) and Inventory Snapshot (Location filter, 114 batches) — matches the slice premise. Location Quantities data itself is blocked by INV-D2.

## Totals (inventory, 2026-12-11)
Pages explored: Inventory landing (4 roles + anonymous), Products (CWC, HQ, Evolve), Product Quick Add, Price Check/Change (+ price dialog), Purchase Orders, Inventory Transfers (CWC, HQ), Buy Down (CWC; HQ not activated), Vendors, Departments & Categories (2 tabs), Inventory Snapshot (CWC, HQ), Physical Inventory (CWC, Evolve), Manufacturers (HQ), Location Quantities (HQ, Evolve), 7 denied / not-activated routes — 15 pages.
Rows (49, by primary class): Match 26 · Requirement drift 15 (01-INV-NAV-01, 01-INV-NAV-04, 02-INV-PRD-07, 03-INV-QAD-02, 03-INV-QAD-04, 03-INV-QAD-06, 04-INV-PRC-03, 05-INV-PO-01, 05-INV-PO-03, 06-INV-TRF-01, 10-INV-DPT-01, 11-INV-SNP-01, HQ Buy Down, 12-INV-LQT-01, Evolve Location Quantities) · Bug 3 (GRID-INV-04, HQ Products search, known D3) plus 5 rows with a Bug secondary (06-INV-TRF-01, 07-INV-BDN-01, 10-INV-DPT-01, 12-INV-LQT-01, Evolve Location Quantities) — 4 suspected defects INV-D1 … INV-D4 · Observation 4 plus 2 rows with an Observation secondary (04-INV-PRC-03, 08-INV-VND-01) — OBS-028 … OBS-032 · n/a (blocked) 1 (GRID-INV-11) · ENVIRONMENT 0.

## Proposed test-case updates (inventory)
`qa/test-cases/inventory.test-cases.proposed.md` (original untouched). Revised (29): 01-INV-NAV-01, -02, -04, -05, -06, -07, -08, -09; 02-INV-PRD-01, -07, -13, -21; 03-INV-QAD-01, -02, -04, -06; 04-INV-PRC-02, -03; 05-INV-PO-01, -03, -04; 06-INV-TRF-01; 07-INV-BDN-01, -03; 10-INV-DPT-01, -02; 11-INV-SNP-01, -02; 12-INV-LQT-01. New (25): 01-INV-NAV-12; 02-INV-PRD-24; 03-INV-QAD-09, -10; 04-INV-PRC-07, -08; 05-INV-PO-06, -07; 06-INV-TRF-05, -06; 07-INV-BDN-04, -05; 08-INV-VND-03, -04; 09-INV-MFR-02, -03; 10-INV-DPT-03, -04, -05, -06; 11-INV-SNP-05, -06, -07; 13-INV-PHY-03 (blocked), -04. Nothing deprecated (73 → 98 TCs). The sync must also add REQ-GRID-001/002 test-case IDs to the GRID-INV rows of `qa/standards/grid-register.md` and the new questions Q-INV-022 … Q-INV-028 to the analysis.
Observations added: OBS-028 … OBS-032 (`qa/observations/observations-log.md`).
