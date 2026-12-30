# Cross-app UX and behaviour consistency audit, 2026-12-30

Read-only audit of the 10 explored modules. Nothing was drafted, promoted or applied.

## 0. Scope, method and limits

**Sources:** repo evidence (grid register, locator maps, drift reports, observations log, verified bugs, analyses) plus live
checks on QA, desktop viewport.

**Live roles:** `tech_user` (CWC), `master_retailer` (Distribu-HQ), `super_user` (Company Listing and Options only, no
company opened). Distribu-Houston was never selected. Evolve was not visited: CWC and HQ had the data needed.

**Failed-load probe:** all XHR/fetch requests were aborted in the browser after the page had loaded, then `Search` or
`Show Report` was clicked. Most screens were watched for 8 to 9 s. Users and Orders were watched for 60 s. Bumpbar aborted
only its data request, on a tab click.

**Citations:** `file:line` is relative to `qa/`. `live` means `live 2026-12-30`.

| Short | File |
|---|---|
| GR | `standards/grid-register.md` |
| OBS | `observations/observations-log.md` |
| CL / IL / OL | `exploration/customers` / `inventory` / `orders.locators.md` |
| CFGL / RL / RMP | `exploration/configuration` / `reports` / `retailer-module-pages.locators.md` |
| D30 | `exploration/drift-report-2026-12-30-audit.md` |
| BUG-nnn | `bugs/verified/*__BUG-nnn-*/BUG-nnn.md` |

**Not checked (no claim is made about these):**
- Delete confirmations and save feedback: need writes. Rows below come from repo evidence only.
- Order editor and its two modals: would need an existing order opened in edit mode.
- CWC Price Check, Buy Down, Quick Add, Physical Inventory: no live failed-load probe.
- CWC Contact Custom Roles, Custom Customer/Order/Product Fields, Loyalty Rewards, POS Registers, Tax Groups, Tender Types,
  Price Levels, stage and unit grids: no failed-load probe.
- Super User company detail tabs, Dashboard widgets, R2R Copy Products tabs.
- Naturally empty states were not manufactured. `N/A (has data)` means the grid had rows.
- `*.proposed.md`, BUG-DRAFT-033 and BUG-DRAFT-039 folders were not opened, so overlap with them is unchecked.
- "Row 60" was not found in any file read.

## 1. Scorecard

| Category | Result |
|---|---|
| Idle (before-search) prompts | 5 different prompt wordings, plus screens that use "There are no … in the system yet." as the prompt |
| No-results search | 5 different behaviours; 3 of them never say the search found nothing |
| Naturally empty grid | 8 different sentence patterns, 3 with grammar errors |
| Failed or aborted load | 4 different behaviours; **0 of 26 probed screens showed any message** |
| Rejected search input (server error toast) | 10 different strings |
| Reset control | 5 labels; 2 behaviours (re-runs the search, or clears inputs and leaves old results) |
| Text matching | Most grids trim and partial-match; Package Types, Retailer Groups, PO # and Transfers differ |
| Enter key | Runs the search on every grid tested; 2 send it twice |
| Default page size | 10 on every grid where it was read |
| Typed dates | 3 behaviours (replaced with today, ignored without `Apply`, custom picker) |
| Module or option denial | 4 message variants |
| Accordion keyboard | `Enter` works and `Space` does not, on Configuration and Reports |

## 2. Comparison matrices

### 2.1 Idle / before-search state

| Screen | Observed | Source | Tracked |
|---|---|---|---|
| Products, Quick Add, Buy Down, Location Quantities | "Click search to find the matching products." | GR:28; IL:90,230; live (Products, LQ) | |
| Price Check | "Please click the Search button to search." | IL:129 | |
| Customer List, Prospects | "Click search or select a letter to find the matching customers." | CL:73,174; live | |
| Retailer Groups | "Click Search to find the matching groups." | GR:25; live | |
| SU Messages | "Click Search to find the matching messages." | GR:26; live | |
| AR Summary | "There are no customers in the system yet." (39 exist) | GR:65; live | BUG-012 |
| Customer Payments | "There are no payments in the system yet." (231 exist) | GR:64; live | BUG-012 |
| Auto Apply AR Credits | "There are no customers in the system yet." (5 rows after `Search`) | live HQ | **new, A4** |
| Customer Statements | "There are no customers statements yet." (5 rows after `Search`) | live HQ | **new, A4** |
| Vendors | "There are no vendors in the system yet." (143 exist at CWC) | GR:56; live | BUG-007, OBS-033 |
| Order modals (customer, product) | "There are no customers in the system yet." / "There are no products in the system yet." | GR:69,70 | none found |
| Grids that load on open (PO, Transfers, Manufacturers, Departments, Snapshot, Users, Company Listing, Configuration grids) | no prompt; rows or empty text | live | OBS-032 (flash of empty text) |

### 2.2 No-results search

"First search" means a no-match search on a grid that has not shown rows yet. Live results suggest one cause: several grids
change their message only after they have had rows.

| Screen | Observed | Source | Tracked |
|---|---|---|---|
| Customer List | first: keeps idle prompt; later: "There are no customers matching your search." | BUG-010:28; live | BUG-010 |
| Prospects | keeps idle prompt (two searches in a row) | live HQ | BUG-010 |
| Products | keeps "Click search to find the matching products." on first search | live CWC | BUG-007 |
| Quick Add, Price Check, Buy Down | keep idle prompt on first search | BUG-007:26-36 (not re-run) | BUG-007 |
| Location Quantities | first: keeps idle prompt; after rows: "There are no products matching your search." (both `Success: true`, 0 rows) | live HQ | OBS-054 |
| Vendors | first search: "There are no vendors in the system yet."; next: "There are no vendors matching your search." | live CWC | BUG-007 (see C) |
| Retailer Groups | keeps "Click Search to find the matching groups." | BUG-006:23; live | BUG-006 |
| SU Messages | keeps "Click Search to find the matching messages." | live | **new, A6** |
| AR Summary | "There are no customers in the system yet." | live HQ | BUG-012 family |
| Customer Payments | first search `999999999`: "There are no payments in the system yet."; CL:334 records "There are no payments matching your search." at Evolve | live HQ; CL:334 | BUG-012 family |
| Auto Apply AR Credits | "There are no customers in the system yet." | live HQ | **new, A4** |
| Purchase Orders | "There are no purchase orders matching your search." | live CWC | |
| Transfers | HQ: "There are no transfers matching your search."; CWC (no data): "There are no transfers in the system yet." | live | |
| Manufacturers | "There are no Manufacturers matching your search." | GR:61; live | |
| Users | "There are no users matching your search." | GR:29; live | |
| Company Listing | "There are no retailers matching your search." | GR:21; live | |
| Account Details | "There are no locations matching your search." | GR:31; live | |
| Payment Terms | "There are no Payment Terms matching your search." | GR:33; live | |
| Package Types | "There are no PackageTypes matching your search." | GR:39; live | |
| Discount Pricing | "There are no Discount Pricing matching your search." | live CWC | |
| Departments / Sub Category | "There are no departments matching your search." / "There are no sub categories matching your search." | IL:286,293 | |
| Inventory Snapshot | "There are no Inventory Snapshots using your search." | GR:59; live | |
| Orders | "There are no orders in this queue." (same as empty) | OL:103; live | |
| Bumpbar queues | "There are no shipments in this queue." (same as empty) | GR:71 | |
| Shipping Carriers (CWC has none) | "There are no shipping carriers in the system yet." | GR:45; live | OBS-046 |
| Reports | no message; $0.00 totals or blank document | D30:18; live (Customer List) | Q-RPT-011 |

### 2.3 Naturally empty grid or tab

| Screen | Observed | Source | Tracked |
|---|---|---|---|
| Transfers (CWC), Purchase Order Stages, Reward levels, Contact Custom Roles | "There are no … in the system yet." | GR:32,34,44,54 | |
| Custom Customer / Order Fields | "There are no custom fields yet." | GR:35,36 | |
| Transfer Stages | "There are no Custom Transfer References in the system yet." | GR:48 | |
| Unit of Measure | "There are no unit of measure in the system yet." | GR:49 | **new, A9** |
| Physical Inventory | "There are no physical inventory in the system yet." | GR:60 | **new, A9** |
| Customer Statements | "There are no customers statements yet." | live HQ | **new, A9** |
| POS Home Screen | "There are no records to show on POS Home Screen." | GR:41 | |
| Orders, Bumpbar | "There are no orders in this queue." / "There are no shipments in this queue." | live | |
| Order lines | "There are no products on this order." | OL:85 | |
| Inventory Snapshot (flashes before rows load) | "There are no Inventory Snapshots." | GR:59 | OBS-032 |
| Tech User Options > API | "No partners have been added for this location yet." | CFGL:150 | |
| Users (only seen after a failed load) | "There are no users for this organization yet." | OBS:248 | OBS-012 |
| Vendors, PO, Departments, Package Types, Users, Manufacturers, Payment Terms | N/A (has data) | live | |

### 2.4 Failed or aborted load

| Behaviour | Screens (live) | Tracked |
|---|---|---|
| **B1.** Spinner stays, `Search` disabled, no message (22) | Products | BUG-019 |
| | Customer List | Q-CUS-011 (D30:21), no bug |
| | Vendors, Purchase Orders, Transfers, Departments, Manufacturers, Inventory Snapshot, Location Quantities (abort), Prospects, Customer Payments, AR Summary, Customer Statements, Auto Apply, Users, Package Types, Shipping Carriers, Discount Pricing, Account Details, Payment Terms, Retailer Groups, SU Messages | **new, A1** |
| **B2.** Spinner stays, `Search` still enabled, no message (2) | Orders (60 s), Bumpbar Shipped | **new, A1** |
| **B3.** "Generating report..." disappears, `Show Report` stays disabled, no message | Product List report; Product Sales By Date (repo) | BUG-021 (Sales By Date only) |
| **B4.** "Generating report..." disappears, `Show Report` re-enabled, no message | Customer List report | **new, A1** |
| Stale grid, `Search` disabled until `Reset` or reload | Company Listing (`exploration/drift-report-2026-12-30-su.md:12`, not re-run) | BUG-DRAFT-039 |

In B1 and B2 the old grid text stays under the spinner, so the screen can state something false, for example "There are no
vendors in the system yet." (143 exist), "There are no payments in the system yet." (231 exist), or "There are no shipments
in this queue." (never loaded). On Users, `Reset` re-enabled `Search` after connectivity returned.

**Rejected input toasts (repo):** "Input is not valid" (CL:75, CFGL:75), "Unexpected error while fetching product data."
(BUG-031), "Unexpected error occurred while searching for orders" (BUG-032), "Unexpected error while getting shipments"
(BUG-039), "An unexpected error occurred while fetching the location quantities products grid data." (BUG-038), "An unexpected
error occurred while fetching shipping carriers." and "An unexpected error occurred while loading package type" (BUG-025),
"Unexpected error occurred while generating report." (BUG-020), "Unexpected error occurred while generating customer list
report." (OBS-047), "An unexpected error occurred." (OBS-012, OBS-053).

### 2.5 Filter, reset, sort and paging

| Behaviour | Observed | Source | Tracked |
|---|---|---|---|
| `Reset` label | "Reset" (most); "Reset Filter" (Payments, Statements); "Clear Filter" (Products, Vendors, LQ, Retailer Groups, Messages); "Clear" (Orders); "Clear Filter Options" (Quick Add) | live; IL:88; CL:175 | |
| `Reset` re-runs the search | Customer List, Prospects, PO, Transfers, Users, Package Types, Shipping Carriers, Discount Pricing, Account Details, Payment Terms, Manufacturers | live | |
| `Reset` clears inputs, grid keeps old result | Products, Vendors, Orders; Retailer Groups, Price Check (repo) | live; IL:125; `exploration/super-user-options-global-settings.locators.md:71` | |
| Trim, case, partial all work | Customer List, Products (Description), Vendors, Users; Account Details and Company Listing (repo) | live; `exploration/drift-report-2026-12-30-rtl.md:56` | |
| Whole value only, no trim | Package Types: `Each` and `EACH` match; `  Each  `, an inner fragment and spaces-only find nothing | live CWC | **new, A7** |
| Whole name only | Retailer Groups | `exploration/super-user-options-global-settings.locators.md:69-70` | |
| PO # and Transfers do not trim | | `exploration/drift-report-2026-12-29-cus-inv-ord.md:78` | |
| Spaces-only name | Customer List "Showing 1 - 10 of 682" (unfiltered 691); Users, Vendors, Products return all | live | OBS-039 |
| Letters in a numeric-ID filter ignored, all rows returned | Payments `Payment #` (BUG-016); Inventory Snapshot ID `abc` sent as `BatchId=abc`, "Showing 1 - 10 of 114" | BUG-016:24; live HQ | Snapshot **new, A3** |
| `Enter` runs the search | all 10 CWC grids probed, Company Listing | live | contradicts OBS-010, OBS-038 |
| `Enter` sends two identical requests | Users, Products (Item Code) | live CWC | **new, A8** |
| Default page size | 10 | live; CL:70 | |
| Sort | first click and toggle vary per grid | GR | BUG-005, 008, 027, 028 |

### 2.6 Forms, access, dates and accessibility

| Behaviour | Observed | Source | Tracked |
|---|---|---|---|
| Typed date replaced with today, filter then applies today | PO "Order Date", Transfers "Date Created", Snapshot "Start Date": `01/01/2000` became `12/30/2026` and was sent | live | PO, Transfers, Snapshot **new, A2** |
| Same, Customer Since | `12/30/2026` sent | OBS:712; live | OBS-034 |
| Typed date ignored unless picker `Apply` | Sales reports | BUG-034 | BUG-034 |
| Start after End accepted, no message | Product Sales By Date, Snapshot | `exploration/drift-report-2026-12-29-rpt.md:6` | Q-RPT-001 |
| Delete confirmation | Only Orders recorded: "Are you sure you want to delete this order?" with "NO" / "YES" | OL:72 | Q-CFG-007 (others unknown) |
| Cancel / save button sets | "Save & Continue", "Save", "Cancel"; "Save & Add"; "Save & Close"; "Save", "Close"; "Save Settings" | CL:117; CFGL:199,275; RMP | OBS-025, OBS-036 |
| Save feedback | "Successfully updated customer." / "Successfully updated order" / "Group successfully saved." / "Account successfully updated" / none (Save Modules) | CL:249; BUG-030; super-user maps; RMP:104 | Q-SU-004, Q-CFG-007 |
| Unsaved changes | Orders warns (browser prompt); Customers, Configuration, Bumpbar Config do not | OL:93; CL:295; D30:22 | OBS-026 |
| Denial: role | "This option is not valid for current user." | RMP:58 | |
| Denial: HQ | "This option is not valid for HQ" (no full stop) | live HQ | |
| Module off | "This module is not activated. Please call for more details!" + "(814) 288-5034, option 1;" (Bumpbar, Pending Invoices, Z Report, Email Reports, Physical Inventory) | live HQ | D30:16,20 omit the `;` |
| Module off, variant | "These modules are not activated. …" (Bumpbar Config) | CFGL:113 | |
| Retailer on `/Admin/*` | silent redirect to sign-in | `exploration/drift-report-2026-12-30-su.md:23` | Q-SU-001, Q-RBAC-005 |
| Page heading on Pending Shipment Invoices | "Bumpbar" | live HQ | **new, A10** |
| Accordion | `Enter` opens, `Space` does nothing, focus outline visible | live (Reports); OBS:458 (Configuration) | OBS-022 |
| Controls not keyboard reachable | Select a Company, role toggles, SU module toggles | OBS | OBS-004, OBS-014, BUG-004 |
| Copy typo | "Uncheck All Customeres" (Auto Apply) | live HQ | **new, A9** |

## 3. Findings

### A. Candidate defects not yet logged (10), none drafted

| # | Finding | Suggested severity | Note |
|---|---|---|---|
| A1 | A failed read leaves the screen silent; on most grids the spinner stays and `Search` stays disabled. Old or false empty text stays visible | S2 | Recommend **one app-wide bug** that cross-links BUG-019, BUG-021, BUG-DRAFT-039 and Q-CUS-011, not one per screen |
| A2 | Typed date on PO, Transfers and Snapshot filters is silently replaced with today and filters on it | S3 | Related to OBS-034 and BUG-034 |
| A3 | Inventory Snapshot ID filter ignores letters and returns every row | S3 | Same class as BUG-016 |
| A4 | Auto Apply AR Credits and Customer Statements say there are no records before (and, for Auto Apply, after) a search while 5 exist | S3 | Same class as BUG-012 |
| A5 | Orders: tab reads "Deleted (73)" but the grid says "There are no orders in this queue." until `Search` is clicked again on that tab | S3 | Reproduced live HQ; first seen D30:10 |
| A6 | SU Options > Messages keeps the before-search prompt after a no-match search | S4 | Sibling of BUG-006; could be appended to it |
| A7 | Package Types filter does not trim spaces | S4 | Partial matching may be intended: see B6 |
| A8 | `Enter` sends the search twice on Users and Products Item Code | S4 | Related to BUG-018 (Orders double-click) |
| A9 | Copy errors: "Uncheck All Customeres", "There are no customers statements yet.", "There are no unit of measure in the system yet.", "There are no physical inventory in the system yet.", report header "Generatd On" | S4 | "Generatd On" is only in a drift report |
| A10 | Pending Shipment Invoices shows the heading "Bumpbar" when the module is off | S4 | May be intended gating; confirm first |

A1, A2, A3, A4 and A6 were each observed in one session. Re-run before drafting.

### B. Team or PO wording decisions (12), each a yes/no

| # | Recommended standard | Approve? |
|---|---|---|
| B1 | On any failed load: stop the spinner, re-enable the button, show "Something went wrong while loading. Please try again." and clear stale or empty-state text | ☐ |
| B2 | No results: "There are no <items> matching your search." on every grid, including the first search | ☐ |
| B3 | Before search: "Click Search to find matching <items>." and never use empty-state text as a prompt | ☐ |
| B4 | Naturally empty: "There are no <items> yet." | ☐ |
| B5 | One control labelled "Reset": restores default filters and the screen's initial grid state (re-query if it loads on open, otherwise the prompt) | ☐ |
| B6 | Text filters: trim, case-insensitive, partial match; spaces-only equals empty. Numeric filters reject letters with a message | ☐ |
| B7 | Rejected input: one message, "Please check your search values.", naming the field where possible | ☐ |
| B8 | Dates: typed values are kept and validated (or the box is read-only); Start after End is blocked with a message | ☐ |
| B9 | Denial copy: "This option is not available for your account." / "…for HQ." and "This module is not activated." with full stops | ☐ |
| B10 | Every save shows a success toast, "<Item> saved." | ☐ |
| B11 | Every delete or deactivate confirms with named buttons; leaving a dirty form warns | ☐ |
| B12 | Reports with no data show "There is no data for these criteria." | ☐ |

Already consistent, no decision needed: `Enter` runs the search, and the default page size is 10.

### C. Already covered (cross-links only, no duplicates)

| Topic | Tracked as |
|---|---|
| Empty or no-results text | BUG-006, BUG-007, BUG-010, BUG-012, OBS-009, OBS-054 |
| Failed or aborted load | BUG-017, BUG-019, BUG-021, BUG-DRAFT-039, OBS-012, OBS-053, Q-CUS-011, Q-ORD-010 |
| Markup or rejected input errors | BUG-020, BUG-025, BUG-031, BUG-032, BUG-034, BUG-038, BUG-039, OBS-024, OBS-047, OBS-048 |
| Sorting | BUG-005, BUG-008, BUG-027, BUG-028 |
| Input handling and dates | BUG-016, BUG-034, OBS-034, OBS-037, OBS-039 |
| Double submit | BUG-003, BUG-018 |
| Keyboard and focus | BUG-004, BUG-011, OBS-004, OBS-014, OBS-022 (also applies to the Reports accordion), OBS-044 |

**Records that live results contradict (worth re-verifying):**
- OBS-038 says `Enter` does not search on Customer List. Live: `Enter` with `cake` returned "Showing 1 - 2 of 2".
- OBS-010 says `Enter` does not search on Company Listing. Live: it did.
- BUG-007:57 region notes that the Vendors part no longer reproduces. Live: it still does on the first search.
- D30:16 and D30:20 quote the module banner without the trailing `;`. Live: it has one.

## 4. Proposed updates (list only, not applied)

### `standards/grid-register.md`
- GRID-SU-06 (Messages): add "still shows 'Click Search to find the matching messages.' after a no-match search".
- GRID-INV-05: add HQ no-match text "There are no transfers matching your search."
- GRID-INV-07: add "first no-match search shows 'There are no vendors in the system yet.'".
- GRID-RTL-02: add no-match text "There are no products matching your search." and the first-search exception (OBS-054); review the older "search fails" note.
- GRID-INV-10: add "letters in the ID filter are ignored".
- GRID-CUS-03: add "There are no payments matching your search." and the HQ first-search exception.
- GRID-CUS-04: add the no-match behaviour.
- GRID-CFG-08 (Discount Pricing): add "There are no Discount Pricing matching your search."
- GRID-CFG-09: add "whole-value match, no trim".
- New rows: Customer Statements (`/Customers/CustomerStatements`), Auto Apply AR Credits (`/Customers/AutoApplyARCredits`);
  note Pending Shipment Invoices as not activated at HQ.
- Replace stale `BUG-DRAFT-025/027/028` references with `BUG-025/027/028`.
- A new app-wide standard for failed loads (B1) would go through `standards/README.md`, not this register.

### `analysis/pm-questions.proposed.md` (not opened; check for overlap before adding)
1. What should every grid and report show when a load fails? (B1, extends Q-CUS-011 and Q-ORD-010)
2. Approve one no-results, prompt and empty-state wording? (B2 to B4)
3. Should `Reset` re-run the search? One label? (B5)
4. Should Package Types and Retailer Groups match partial names like other grids? (B6)
5. Are date boxes meant to accept typing? (B8, extends Q-ORD-013)
6. Approve one denial and module-off wording? (B9)
7. Should each Orders tab load on selection, given its count? (A5)
8. Is the "Bumpbar" heading on Pending Shipment Invoices intended? (A10)

## 5. 2026-12-30 Follow-up / Dispositions

- A1: severity revised to `S3`. Drafted as BUG-DRAFT-043.
- A2: the overwrite is **visible** (the box changes on the first key), not silent, and the calendar has no `Apply` button. Drafted as BUG-DRAFT-044.
- A3: BUG-DRAFT-045. A4: BUG-DRAFT-046. A5: BUG-DRAFT-047. A9: BUG-DRAFT-048.
- A6: folded into BUG-006.
- A7: moved to B6 (pm-questions row 89).
- A8: logged as observation OBS-058.
- A10: moved to pm-questions row 95.
- OBS-010 and OBS-038: did not reproduce.
- B1 to B11: pm-questions rows 84 to 94; B12 is covered by row 33. Proposed block added to `standards/grid-standards.md`.
