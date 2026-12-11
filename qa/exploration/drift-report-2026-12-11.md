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
