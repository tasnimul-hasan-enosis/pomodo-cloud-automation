# Requirement Analysis — Customers (CUS)

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/customers.md` (background: `qa/automation-plan.md` §4.3, §4.8, §7) |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline (observed in QA on 2026-12-09, read-only); no document version |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
The Customers module (`/Customers/Index`, "My Customers") lists the customer sub-modules enabled for the company. For the
test companies — Cake & Wedding Cottage (CWC, `tech_user` / `non_tech_user`) and Distribu-HQ (`master_retailer`) — only
**Customer List** is enabled. The list page offers filters, Add / Search / Reset / Export Grid, and a "Customer Search Grid
Options" panel for column visibility, with company-specific extras (CWC: Show Loyalty Points; Distribu-HQ: Created At
Location filter and Show Location column). The new-customer form, required fields and validation were not explored.

## 2. Requirements Inventory
| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-CUS-001 | The Customers landing page (`/Customers/Index`, "My Customers") opens from the navbar and lists exactly one sub-module, "Customer List", for CWC and Distribu-HQ. | §1.1, §1.2 | P0 | tech_user, non_tech_user (CWC), master_retailer (Distribu-HQ) |
| REQ-CUS-002 | "Customer List" opens at `/Customers/CustomerList` with the title "Customers". | §2 | P0 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-003 | The list offers the filters Account #, Company or First/Last Name, Phone Number, Email, Customer Since, Address, Status, Price Level, State; Distribu-HQ additionally offers "Created At Location". | §2.1 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-004 | The list offers the buttons Add, Search, Reset and Export Grid. | §2.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-005 | Search returns the customers matching the entered filters (results shown in the grid). | §2.4 | P0 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-006 | Reset clears all filters (and returns the list to its unfiltered state — exact result per Q-CUS-004). | §2.4 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-007 | "Export Grid" exports the customer grid. (Format, filename and content not specified, Q-CUS-007.) | §2.2 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-008 | "Customer Search Grid Options" lets the user choose the name display (Company Name / First Name / Last Name) and toggle the columns Show Account Number, Show Company Name, Show First Name, Show Last Name, Show State, Show Customer Since, Show Phone Number, Show Email, Show Price Level; "Save" stores the choice. | §2.3 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-009 | CWC additionally offers the column toggle "Show Loyalty Points"; Distribu-HQ additionally offers "Show Location". | §2.3 | P2 | tech_user, non_tech_user (CWC); master_retailer (HQ) |
| REQ-CUS-010 | "Add" opens the new-customer form. (Fields, required fields and save flow not explored: Q-CUS-001.) | §2.5 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-011 | The customer sub-modules Pending Shipment Invoices, Payments, Statements, AR Summary, Auto Apply AR Credits and Age Verification are not listed on the Customers landing page for CWC or Distribu-HQ (baseline; they are not enabled for test companies). | §1.2 | P3 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-012 | After SETUP-02 (QA 2026-12-09) `sub_retailer_1` (Evolve) has **Customers** in its navbar and `/Customers/Index` opens without a server error. Observed 2026-12-09 before setup: Customers absent. | plan §4.3 | P2 | sub_retailer_1 (Evolve) |
| REQ-CUS-013 | (Implicit, checklist A/G/B series) The Customer List handles empty results, special characters, large result sets (sort/paging), and keeps Grid Options after refresh. Rules not specified (Q-CUS-004, Q-CUS-006, Q-CUS-008). | checklist | P2 | tech_user, non_tech_user, master_retailer |

## 3. Testable Scenarios
### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-CUS-001 | REQ-CUS-001 | As `tech_user` (CWC), open Customers from the navbar. | `/Customers/Index` with title "My Customers" lists "Customer List" as the only sub-module. |
| SC-CUS-002 | REQ-CUS-001 | As `non_tech_user` (CWC), open Customers. | Same page and list as `tech_user`. |
| SC-CUS-003 | REQ-CUS-001 | As `master_retailer` (Distribu-HQ), open Customers. | "My Customers" lists "Customer List". |
| SC-CUS-004 | REQ-CUS-002 | Click "Customer List" as `tech_user`. | URL `/Customers/CustomerList`, title "Customers". |
| SC-CUS-005 | REQ-CUS-003 | As `tech_user`, read the filter panel. | The nine filters of REQ-CUS-003 are present with their labels; no "Created At Location". |
| SC-CUS-006 | REQ-CUS-003 | As `master_retailer`, read the filter panel. | The nine filters plus "Created At Location". |
| SC-CUS-007 | REQ-CUS-004 | Check the action buttons. | Add, Search, Reset, Export Grid are visible and enabled. |
| SC-CUS-008 | REQ-CUS-005 | Search by an existing Account # (read from the first grid row) as `tech_user`. | The grid shows the matching customer; every row matches the filter. |
| SC-CUS-009 | REQ-CUS-005 | Search by a Company or First/Last Name fragment taken from existing data. | Rows contain the entered name text. |
| SC-CUS-010 | REQ-CUS-005 | Search by Phone Number and by Email taken from existing data. | The matching customer is returned. |
| SC-CUS-011 | REQ-CUS-005 | Filter by Status, by Price Level and by State (values from the dropdowns). | Only customers with the chosen value are shown. |
| SC-CUS-012 | REQ-CUS-005 | Combine two filters (e.g. State + Status). | Rows satisfy both conditions. |
| SC-CUS-013 | REQ-CUS-005 | As `master_retailer`, filter by "Created At Location". | Rows for the chosen location only. |
| SC-CUS-014 | REQ-CUS-006 | Apply a filter, click Reset. | All filter fields return to empty/default and the grid returns to the unfiltered list. |
| SC-CUS-015 | REQ-CUS-007 | Click Export Grid as `tech_user`. | A download starts. File type and content: Q-CUS-007; the scenario asserts only that a file is produced. |
| SC-CUS-016 | REQ-CUS-008 | Open Customer Search Grid Options, toggle one column off, Save, return to the list. | The column is not shown in the grid. **Restore required:** toggle it back on and save. |
| SC-CUS-017 | REQ-CUS-008 | In Grid Options change the name display (Company Name / First Name / Last Name) and Save. | Name column display follows the choice (exact grid effect: Q-CUS-008). **Restore required.** |
| SC-CUS-018 | REQ-CUS-009 | As `tech_user` (CWC), open Grid Options. | "Show Loyalty Points" is offered; "Show Location" is not. |
| SC-CUS-019 | REQ-CUS-009 | As `master_retailer` (HQ), open Grid Options. | "Show Location" is offered; "Show Loyalty Points" is not. |
| SC-CUS-020 | REQ-CUS-010 | Click Add as `tech_user`. | The new-customer form opens (assert only that the form/page opens; then cancel/leave without saving). |
| SC-CUS-021 | REQ-CUS-010, REQ-CUS-005 | Create a customer with the unique prefix `QA-AUTO-<runId>`, find it via Search, delete/deactivate it. | Customer appears in the list after creation. **Blocked until Q-CUS-001, Q-CUS-002 and a delete/deactivate rule exist.** |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-CUS-030 | REQ-CUS-011 | On the Customers landing page (CWC and HQ) verify the out-of-scope sub-modules are not listed. | Only "Customer List" is shown. |
| SC-CUS-031 | REQ-CUS-005, REQ-CUS-013 | Search for a value that matches no customer (e.g. unique string). | Empty grid; empty-state wording per Q-CUS-004. No error page. |
| SC-CUS-032 | REQ-CUS-005 | Enter `<script>`/HTML and quote characters in the name filter (A6). | No script execution; grid shows no match or a literal match; page stays usable. |
| SC-CUS-033 | REQ-CUS-005 | Enter text in the Phone Number / an invalid e-mail format in Email (A2). | Behaviour not specified (Q-CUS-005); scenario is exploratory, no message asserted. |
| SC-CUS-034 | REQ-CUS-010 | Submit the Add form with all required fields empty (A1). | Validation per Q-CUS-001 (blocked). |
| SC-CUS-035 | REQ-CUS-012 | As `sub_retailer_1` (Evolve), look for Customers in the navbar. | Not present. |
| SC-CUS-036 | REQ-CUS-012 | As `sub_retailer_1`, open `/Customers/Index` directly. | Expected denial behaviour per Q-CUS-010; not asserted. |
| SC-CUS-037 | REQ-CUS-002 | Unauthenticated, open `/Customers/CustomerList` directly (C2). | Not shown; redirect to sign-in. |
| SC-CUS-038 | REQ-CUS-007 | Export Grid when the filtered result is empty. | Behaviour per Q-CUS-007; not asserted. |
| SC-CUS-039 | REQ-CUS-008 | Open Grid Options and Save with every column toggle off (boundary of "no columns"). | Behaviour per Q-CUS-008. Exploratory; restore afterwards. |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-CUS-050 | REQ-CUS-005 | Partial and case-insensitive name search, e.g. lower-case fragment of an existing name (G2). | Per Q-CUS-006 (not specified); record the observed behaviour for a regression baseline. |
| SC-CUS-051 | REQ-CUS-005 | Leading/trailing/only whitespace in the name filter (A5). | Per Q-CUS-006. |
| SC-CUS-052 | REQ-CUS-005 | Unicode / accented names (A6), both stored data (if present) and search input. | Handled without error. |
| SC-CUS-053 | REQ-CUS-005 | Phone Number search with and without separators (e.g. dashes) (A2/G2). | Per Q-CUS-005. |
| SC-CUS-054 | REQ-CUS-005 | Customer Since filter with a boundary date (first / last day) and an invalid date. | Per Q-CUS-009. |
| SC-CUS-055 | REQ-CUS-013 | Sort each visible column and page through a large result set (G3, B5). | Sort/paging behaviour per Q-CUS-004; page size not specified. |
| SC-CUS-056 | REQ-CUS-008 | After saving Grid Options, refresh the page and sign out / in (G4). | The saved column choice persists (scope per user/company: Q-CUS-008). **Restore required.** |
| SC-CUS-057 | REQ-CUS-004 | Double-click Search and Export Grid (A8). | One search / one download; no duplicate request errors. |
| SC-CUS-058 | REQ-CUS-005 | Refresh, Back/Forward after a search (D1, D2). | Page works; filters preserved or cleared per Q-CUS-004. |
| SC-CUS-059 | REQ-CUS-013 | Very long company/customer names in the grid (B4). | Text wraps/truncates without breaking the layout; needs data or sandbox record. |
| SC-CUS-060 | REQ-CUS-003 | Keyboard-only use and label association of all filters (F1, F2). | Every filter has a programmatic label and can be reached by keyboard. Note the known Manufacturer/Department label mismatch on Products (D3, risk only) as an example of the risk. |
| SC-CUS-061 | REQ-CUS-005 | Customer Since / date columns display (G5). | Date format and timezone per Q-CUS-009. |
| SC-CUS-062 | REQ-CUS-008 | The same user opens Grid Options in two sessions, saves different choices (C8). | Last-write behaviour per Q-CUS-008. **Restore required.** |
| SC-CUS-063 | REQ-CUS-001, REQ-CUS-002 | Responsive layout of the Customer List filters/grid at 768 px / 375 px (E1, E2). | Only if mobile is in scope (Q-CUS-012). |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields | Yes (Add) | No | SC-CUS-034; Q-CUS-001 |
| A2 Format validation (phone, e-mail) | Yes (filters, Add) | No | SC-CUS-033, SC-CUS-053; Q-CUS-005 |
| A3 Length limits | Yes (Add) | No | Q-CUS-001 |
| A4 Numeric boundaries | Low (Account #) | No | Not scheduled |
| A5 Whitespace | Yes | No | SC-CUS-051 |
| A6 Special chars / Unicode | Yes | No | SC-CUS-032, SC-CUS-052 |
| A8 Double-submit | Yes (Search, Export, Add) | No | SC-CUS-057 |
| A9 Server-side validation errors | Yes (Add) | No | Q-CUS-001 |
| A10 Unsaved-changes warning | Yes (Add form) | No | Q-CUS-001 |
| B1 Empty state | Yes | Partially (REQ-CUS-013) | SC-CUS-031; Q-CUS-004 |
| B2 Loading state | Yes (search) | No | Covered during exploration |
| B3 Error state | Yes | No | Q-CUS-011 |
| B4 Long text | Yes | No | SC-CUS-059 |
| B5 Large data sets | Yes | Partially (REQ-CUS-013) | SC-CUS-055; Q-CUS-004 |
| B6 Success feedback (Grid Options Save, Add) | Yes | No | Q-CUS-008 |
| B7 Disabled vs hidden controls | Yes (company-specific columns/filters) | Yes (REQ-CUS-009, REQ-CUS-011) | SC-CUS-018, SC-CUS-019, SC-CUS-030 |
| C1 Role sees permitted menus | Yes | Yes (REQ-CUS-001, REQ-CUS-012) | SC-CUS-002, SC-CUS-035; matrix in RBAC |
| C2 Direct URL denial | Yes | Partially | SC-CUS-036, SC-CUS-037; Q-CUS-010 |
| C3 IDOR (customer by ID) | Yes (customer record URLs) | No | Needs the customer detail URL pattern; Q-CUS-003 |
| C8 Concurrent sessions | Yes | No | SC-CUS-062 |
| D1 Back/forward | Yes | No | SC-CUS-058 |
| D2 Deep links / refresh | Yes | No | SC-CUS-058 |
| D4 Breadcrumbs / active nav | Yes | No | Not described; checked during exploration |
| E1/E2 Responsive | Unknown | No | SC-CUS-063; Q-CUS-012 |
| F1 Keyboard | Yes | No | SC-CUS-060 |
| F2 Labels | Yes | No | SC-CUS-060 |
| F7 Page titles | Yes | Partially (REQ-CUS-001, REQ-CUS-002) | Assert "My Customers" / "Customers" |
| G1 Create → appears in list | Yes | Partially (REQ-CUS-010) | SC-CUS-021 (blocked) |
| G2 Search (exact, partial, case-insensitive, none, special) | Yes | Partially (REQ-CUS-005) | SC-CUS-008..010, SC-CUS-031, SC-CUS-032, SC-CUS-050 |
| G3 Sort & filter, combined, reset | Yes | Partially (REQ-CUS-005, REQ-CUS-006) | SC-CUS-011, SC-CUS-012, SC-CUS-014, SC-CUS-055 |
| G4 Persistence after refresh | Yes (Grid Options) | Partially (REQ-CUS-008) | SC-CUS-056 |
| G5 Date / number formatting | Yes (Customer Since, Loyalty Points) | No | SC-CUS-061; Q-CUS-009 |
| H2 Export content, filename, encoding | Yes | Partially (REQ-CUS-007) | SC-CUS-015; Q-CUS-007 |
| I4 Console errors | Yes | No | Known baseline noise (see HOME Risks) |
| J1 Spelling / terminology | Yes | No | "Customer Since", "Created At Location" kept verbatim |

## 5. Ambiguities & Missing Details
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-CUS-001 | REQ-CUS-010 | Which fields are required in the new-customer form, with which formats, limits and error messages? How does the save flow end (redirect, toast)? | Create/validation scenarios are blocked; A-series cannot be asserted. | None; only "form opens" asserted. | PO | Open |
| Q-CUS-002 | REQ-CUS-010 | May tests create customers in CWC and Distribu-HQ, and how are they cleaned up (delete, deactivate)? Is a sandbox available? | Creating customers changes shared data and can affect orders/reports. | Answered: `QA-AUTO-` customers may be created in Cake & Wedding Cottage, Distribu-HQ and Evolve and removed in teardown. Still open: delete vs deactivate. | PO / DevOps | Partly answered 2026-12-09 |
| Q-CUS-003 | REQ-CUS-013 | What does clicking a customer row do (customer record page, URL pattern, edit/delete options)? | G1 update/delete, C3 IDOR scenarios have no flow to test. | Not covered. | PO | Open |
| Q-CUS-004 | REQ-CUS-005, REQ-CUS-006, REQ-CUS-013 | What does the grid show on first load (all customers or empty until Search), default sort, page size, empty-state wording, and what exactly does Reset restore? | Expected results for empty/large-data/reset scenarios. | None. | PO | Open |
| Q-CUS-005 | REQ-CUS-005 | Filter semantics and validation: Account # exact vs partial, Phone Number formats, Email validation, Address matching? | G2/A2 expectations. | None. | PO | Open |
| Q-CUS-006 | REQ-CUS-005 | Is name search partial and case-insensitive, and is input trimmed? | G2/A5 expectations. | None; baseline recorded. | PO | Open |
| Q-CUS-007 | REQ-CUS-007 | Export Grid format (CSV/XLSX), filename, columns, whether it respects filters and Grid Options, encoding? | H2 content checks cannot be asserted. | Only "a file is downloaded". | PO | Open |
| Q-CUS-008 | REQ-CUS-008 | Do Grid Options apply per user or per company; when does the change take effect (immediately / next search); what happens with all columns off? Is there save feedback? | Persisting settings may alter shared data seen by other users and suites. | Restore after each TC. | PO | Open |
| Q-CUS-009 | REQ-CUS-003 | "Customer Since": single date, range or text; date format; timezone; allowed values for Status, Price Level, State dropdowns? | Boundary and date-format tests (G5). | None. | PO | Open |
| Q-CUS-010 | REQ-CUS-012 | What should happen when a user whose company lacks Customers opens `/Customers/Index` directly (Evolve currently has no modules; suspected defects D1/D6, risk only)? | C2 expected result. | Answered for Evolve: Customers is enabled by SETUP-02, so the page is expected to open. | PO | Answered 2026-12-09 |
| Q-CUS-011 | REQ-CUS-013 | What is shown on a server/search error (message, retry)? | B3 cannot be verified. | None. | PO | Open |
| Q-CUS-012 | all | Is mobile/tablet use in scope? | E-series coverage. | Desktop only. | PO | Open |
| Q-CUS-013 | REQ-CUS-011 | Should Customers sub-modules (Pending Shipment Invoices, Payments, Statements, AR Summary, Auto Apply AR Credits, Age Verification) be enabled for a test company so they can be covered? | They remain untested otherwise. | Out of scope: not enabled for test companies (QA 2026-12-09). | PO | Open |
| Q-CUS-014 | REQ-CUS-001 | Does `non_tech_user` see Customers because of its Menu Roles (user record: Customers, Products, Reporting, Purchase Order) rather than because of a role tier? | Visibility is per user; changing the user's roles changes the baseline. | Baseline per named user. | PO | Open |

## 6. Out of Scope / Not Testable
- Customers sub-modules Pending Shipment Invoices, Payments, Statements, AR Summary, Auto Apply AR Credits and Age Verification — not enabled for test companies (QA 2026-12-09).
- Customer reports (Customer List, Customer Tender, Customer Sales Totals By Month/Year) — covered by the Reports analysis.
- Customer Loyalty configuration and Account Receivable Options — covered by the Configuration analysis.
- Customer import (Configuration → Tech Control → Customer Import) — changes shared data; not automated without a sandbox.
- New-customer form fields beyond "form opens", customer record editing and deletion — not explored (Q-CUS-001, Q-CUS-003).
- Customers module for `sub_retailer_1` (Evolve) beyond navbar absence and for `sub_retailer_2` (inactive company) — covered by RBAC/RTL.

## 7. Risks & Test Approach Notes
- **Data dependency:** search scenarios need known customers. Read the expected values from the grid at run time (e.g. first row) instead of hard-coding customer data; if CWC or Distribu-HQ has no customers, search/export scenarios become empty-state tests.
- **Shared data:** saving Grid Options changes persistent settings, and creating customers changes shared data. Each saving TC carries a `Restore:` rule; no customer is created until Q-CUS-001/Q-CUS-002 are answered.
- **Company scoping:** run as `tech_user`/`non_tech_user` (CWC: Loyalty Points column) and `master_retailer` (Distribu-HQ: Created At Location filter, Show Location). Tests must not assume CWC-only controls at HQ and vice versa.
- **Per-user visibility:** `non_tech_user` sees Customers per its user record (Menu Roles), not per tier; permission changes in RBAC `@cascade` tests could affect these results, so those tests run serially and restore.
- **Accessibility risk:** the app already shows label/`for` and role defects elsewhere (D3, D4, D5, risk only). Filter locators must come from live snapshots, using `getByLabel` where it works and a justified CSS fallback otherwise.
- **Export:** downloads need the Playwright download event; a Distribu-HQ export could be large.
- **Recommended next step:** `/create-test-cases` for `customers` (groups `01-CUS-LST` list/landing, `02-CUS-FLT` filters/search, `03-CUS-GRD` grid options/export, `04-CUS-ADD` add form).
