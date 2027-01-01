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
Location filter and Show Location column). The new-customer form, its required fields, validation, edit and deactivation were explored on 2026-12-14 (user-approved, isolated `QA-AUTO-` data; customers cannot be deleted, only deactivated).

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
| REQ-CUS-010 | "Add" opens the new-customer form (`/Customers/Edit/0?customerType=1`); a valid customer can be saved, found in the Customer List, edited and deactivated. Details of the rules: REQ-CUS-015. | §2.5, live exploration 2026-12-14 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-011 | Revised 2027-01-01 (live): Customer Statements, Accounts Receivable Summary and Auto Apply AR Credits are listed on the Customers landing page at CWC and Distribu-HQ; Pending Shipment Invoices and Customer Payments at CWC only (of the two); Age Verification was not seen at either. | §1.2 | P3 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-012 | After SETUP-02 (QA 2026-12-09) `sub_retailer_1` (Evolve) has **Customers** in its navbar and `/Customers/Index` opens without a server error. Observed 2026-12-09 before setup: Customers absent. | plan §4.3 | P2 | sub_retailer_1 (Evolve) |
| REQ-CUS-013 | (Implicit, checklist A/G/B series) The Customer List handles empty results, special characters, large result sets (sort/paging), and keeps Grid Options after refresh. Rules not specified (Q-CUS-004, Q-CUS-006, Q-CUS-008). | checklist | P2 | tech_user, non_tech_user, master_retailer |
| REQ-CUS-014 | Prospect List (`/Customers/ProspectList`, title **Prospects**) lists prospects with the Customer List filters, letter bar and grid. Added 2026-12-14 from live exploration (HQ, Evolve); scope per Q-CUS-015. | live exploration 2026-12-14 | P3 | master_retailer, sub_retailer_1 |
| REQ-CUS-015 | Customer create / edit / deactivate rules (required fields, uniqueness, limits, cleanup by deactivation): Account Number is required, unique and max 14 characters; at least a company name or a first/last name is required; field limits are Company/First/Last Name 100, State 2, Zip 10, Phone/Fax/Email 128; **Save** returns to the Customer List, **Save & Continue** keeps (or opens) the record page with the toast "Successfully updated customer." on update; **Cancel** discards edits without a prompt; a customer cannot be deleted, only deactivated with the **Active** toggle (then listed under Status Inactive / Both). Validation is server-side only (one toast at a time). Messages: "Account number is required.", "You must enter at least company name or customer first/last name.", "Account numbers must be unique.". | live exploration 2026-12-14 (drift report "CRUD exploration") | P1 | tech_user (CWC) |
| REQ-CUS-016 | CWC: **Pending Shipment Invoices** (`/Customers/PendingInvoices`) lists shipments awaiting completion; a shipment can be tendered there, selected and **Move to Complete**d. | `orders-shipment.md`; live | P1 | tech_user (CWC) |
| REQ-CUS-017 | A price level assigned to a customer is saved and used on that customer’s orders | product-catalogue-features.md §5 | P1 | tech_user |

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
| SC-CUS-018 | REQ-CUS-009 | As `tech_user` (CWC), open Grid Options. | "Show Loyalty Points" is offered; "Show Location" is not. |
| SC-CUS-019 | REQ-CUS-009 | As `master_retailer` (HQ), open Grid Options. | "Show Location" is offered; "Show Loyalty Points" is not. |
| SC-CUS-020 | REQ-CUS-010 | Click Add as `tech_user`. | The new-customer form opens (assert only that the form/page opens; then cancel/leave without saving). |
| SC-CUS-021 | REQ-CUS-010, REQ-CUS-005, REQ-CUS-015 | Create a customer with the unique prefix `QA-AUTO-<6-digit run id>` (Account Number max 14 chars), find it via Search (Status Both), deactivate it. | **Save** opens the Customer List with no toast; the customer appears in the grid; cleanup by deactivation (no delete exists). No longer blocked (Q-CUS-001/002 answered 2026-12-14). |
| SC-CUS-022 | REQ-CUS-010, REQ-CUS-015 | Edit a customer's Phone, Email and Address Line 1, **Save & Continue**, reload and search. | Toast "Successfully updated customer."; new values after reload and in the list. |
| SC-CUS-023 | REQ-CUS-010, REQ-CUS-015 | Edit Company Name and Phone, click **Cancel**, reopen. | No prompt; Customer List opens; the old values are kept. |
| SC-CUS-024 | REQ-CUS-010, REQ-CUS-015 | Switch **Active** off and save. | No Delete control; no confirmation; the customer is not listed under Status Active, listed under Inactive and Both; still inactive when reopened. |
| SC-CUS-025 | REQ-CUS-005 | Filter by Email (upper case, fragments, different e-mail) using a `QA-AUTO-` customer with an e-mail. | Case-insensitive substring of the Billing e-mail; a different e-mail gives the no-match message. |
| SC-CUS-026 | REQ-CUS-005 | Filter by Address using a `QA-AUTO-` customer with an address. | Case-insensitive substring of Address Line 1 only; City and Zip do not match (Q-CUS-023). |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-CUS-030 | REQ-CUS-011 | On the Customers landing page (CWC and HQ) check the listed sub-modules. | The link set of REQ-CUS-011 for that company; Age Verification is not listed (Q-CUS-015). |
| SC-CUS-031 | REQ-CUS-005, REQ-CUS-013 | Search for a value that matches no customer (e.g. unique string). | Empty grid; empty-state wording per Q-CUS-004. No error page. |
| SC-CUS-032 | REQ-CUS-005 | Enter `<script>`/HTML and quote characters in the name filter (A6). | No script execution; grid shows no match or a literal match; page stays usable. |
| SC-CUS-033 | REQ-CUS-005 | Enter text in the Phone Number / an invalid e-mail format in Email (A2). | Behaviour not specified (Q-CUS-005); scenario is exploratory, no message asserted. |
| SC-CUS-034 | REQ-CUS-010, REQ-CUS-015 | Submit the Add form with all fields empty, then with only an Account Number (A1, A9). | Toast "Account number is required."; then toast "You must enter at least company name or customer first/last name."; nothing is created; URL stays `/Customers/Edit/0?customerType=1`. |
| SC-CUS-035 | REQ-CUS-012 | As `sub_retailer_1` (Evolve), look for Customers in the navbar. | Not present. |
| SC-CUS-036 | REQ-CUS-012 | As `sub_retailer_1`, open `/Customers/Index` directly. | Expected denial behaviour per Q-CUS-010; not asserted. |
| SC-CUS-037 | REQ-CUS-002 | Unauthenticated, open `/Customers/CustomerList` directly (C2). | Not shown; redirect to sign-in. |
| SC-CUS-038 | REQ-CUS-007 | Export Grid when the filtered result is empty. | Behaviour per Q-CUS-007; not asserted. |
| SC-CUS-039 | REQ-CUS-008 | Open Grid Options and Save with every column toggle off (boundary of "no columns"). | Behaviour per Q-CUS-008. Exploratory; restore afterwards. |
| SC-CUS-040 | REQ-CUS-010, REQ-CUS-015 | Add a customer with an Account Number that already exists. | Toast "Account numbers must be unique."; nothing is created. |
| SC-CUS-041 | REQ-CUS-010, REQ-CUS-015 | Save with Account Number + First Name only (no Company, no Last Name) after a rejected save with names empty. | The live rule "company OR first/last name" is the baseline (Q-CUS-024): saved. Suspected CUS-D5: the `*` on First/Last Name overstates the rule. |
| SC-CUS-042 | REQ-CUS-015 | Enter `not-an-email` in Billing Email and save (A2). | Expected: rejected with a validation message. Live: saved. Suspected CUS-D6 (S3). |
| SC-CUS-043 | REQ-CUS-015 | Enter `abcxyz` in Billing Phone and save (A2). | Expected: rejected or not accepted. Live: saved. Suspected CUS-D7 (S4). |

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
| SC-CUS-059 | REQ-CUS-013 | Very long company/customer names in the grid (B4): 100-char unbroken Company Name (the maximum) and 100-char Last Name, using a `QA-AUTO-` customer. | Text wraps/truncates; grid table width does not exceed its container; no page-level horizontal overflow. Live: overflows (suspected CUS-D9, S4). |
| SC-CUS-060 | REQ-CUS-003 | Keyboard-only use and label association of all filters (F1, F2). | Every filter has a programmatic label and can be reached by keyboard. Note the known Manufacturer/Department label mismatch on Products (D3, risk only) as an example of the risk. |
| SC-CUS-061 | REQ-CUS-005 | Customer Since / date columns display (G5). | Date format and timezone per Q-CUS-009. |
| SC-CUS-062 | REQ-CUS-008 | The same user opens Grid Options in two sessions, saves different choices (C8). | Last-write behaviour per Q-CUS-008. **Restore required.** |
| SC-CUS-063 | REQ-CUS-001, REQ-CUS-002 | Responsive layout of the Customer List filters/grid at 768 px / 375 px (E1, E2). | Only if mobile is in scope (Q-CUS-012). |
| SC-CUS-064 | REQ-CUS-015 | Type more characters than allowed into Account Number (15), Company/First/Last Name (101), State (3), Zip (11), Phone/Fax/Email (129) (A3). | Values are truncated to 14 / 100 / 2 / 10 / 128 characters; nothing is saved. |
| SC-CUS-065 | REQ-CUS-010, REQ-CUS-013 | Open the Edit page of a customer with a 100-char unbroken Company Name (B4). | The heading `Customer: <company> (<account #>)` is fully visible. Live: clipped (suspected CUS-D9, S4). |
| SC-CUS-066 | REQ-CUS-011, REQ-GRID-002 | Open Auto Apply AR Credits and Customer Statements at Distribu-HQ and read the list before searching, then Search. | No statement that there are no records while records exist (09-CUS-ARC-01, BUG-046, PM row 86). |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields | Yes (Add) | Yes (REQ-CUS-015) | SC-CUS-034, SC-CUS-041; Q-CUS-001 answered |
| A2 Format validation (phone, e-mail) | Yes (filters, Add) | Yes (REQ-CUS-015) | SC-CUS-033, SC-CUS-053, SC-CUS-042, SC-CUS-043; Q-CUS-005 |
| A3 Length limits | Yes (Add) | Yes (REQ-CUS-015) | SC-CUS-064 |
| A4 Numeric boundaries | Low (Account #) | No | Not scheduled |
| A5 Whitespace | Yes | No | SC-CUS-051 |
| A6 Special chars / Unicode | Yes | No | SC-CUS-032, SC-CUS-052 |
| A8 Double-submit | Yes (Search, Export, Add) | No | SC-CUS-057 |
| A9 Server-side validation errors | Yes (Add) | Yes (REQ-CUS-015) | SC-CUS-034, SC-CUS-040, SC-CUS-041 |
| A10 Unsaved-changes warning | Yes (Add form) | No | Observed 2026-12-14: none on Cancel (SC-CUS-023); intended or gap is open |
| B1 Empty state | Yes | Partially (REQ-CUS-013) | SC-CUS-031; Q-CUS-004 |
| B2 Loading state | Yes (search) | No | Covered during exploration |
| B3 Error state | Yes | No | Q-CUS-011 |
| B4 Long text | Yes | Partially (REQ-CUS-013) | SC-CUS-059, SC-CUS-065 |
| B5 Large data sets | Yes | Partially (REQ-CUS-013) | SC-CUS-055; Q-CUS-004 |
| B6 Success feedback (Grid Options Save, Add) | Yes | No | Q-CUS-008; Add: **Save** shows no toast, update shows "Successfully updated customer." |
| B7 Disabled vs hidden controls | Yes (company-specific columns/filters) | Yes (REQ-CUS-009, REQ-CUS-011) | SC-CUS-018, SC-CUS-019, SC-CUS-030 |
| C1 Role sees permitted menus | Yes | Yes (REQ-CUS-001, REQ-CUS-012) | SC-CUS-002, SC-CUS-035; matrix in RBAC |
| C2 Direct URL denial | Yes | Partially | SC-CUS-036, SC-CUS-037; Q-CUS-010 |
| C3 IDOR (customer by ID) | Yes (customer record URLs) | No | URL pattern `/Customers/Edit/<id>` (Q-CUS-003); probed 2026-12-14, no leak: see "Q-CUS-019 IDOR probe" below |
| C8 Concurrent sessions | Yes | No | SC-CUS-062 |
| D1 Back/forward | Yes | No | SC-CUS-058 |
| D2 Deep links / refresh | Yes | No | SC-CUS-058 |
| D4 Breadcrumbs / active nav | Yes | No | Not described; checked during exploration |
| E1/E2 Responsive | Unknown | No | SC-CUS-063; Q-CUS-012 |
| F1 Keyboard | Yes | No | SC-CUS-060 |
| F2 Labels | Yes | No | SC-CUS-060 |
| F7 Page titles | Yes | Partially (REQ-CUS-001, REQ-CUS-002) | Assert "My Customers" / "Customers" |
| G1 Create → appears in list | Yes | Yes (REQ-CUS-010, REQ-CUS-015) | SC-CUS-021..024 |
| G2 Search (exact, partial, case-insensitive, none, special) | Yes | Partially (REQ-CUS-005) | SC-CUS-008..010, SC-CUS-031, SC-CUS-032, SC-CUS-050 |
| G3 Sort & filter, combined, reset | Yes | Partially (REQ-CUS-005, REQ-CUS-006) | SC-CUS-011, SC-CUS-012, SC-CUS-014, SC-CUS-055 |
| G4 Persistence after refresh | Yes (Grid Options) | Partially (REQ-CUS-008) | SC-CUS-056 |
| G5 Date / number formatting | Yes (Customer Since, Loyalty Points) | No | SC-CUS-061; Q-CUS-009 |
| H2 Export content, filename, encoding | Yes | Partially (REQ-CUS-007) | SC-CUS-015; Q-CUS-007 |
| I4 Console errors | Yes | No | Known baseline noise (see HOME Risks) |
| J1 Spelling / terminology | Yes | No | "Customer Since", "Created At Location" kept verbatim |

### Q-CUS-019 IDOR probe (2026-12-14, read-only, user-approved)

Scope: C3 (customer record by ID across companies), QA environment, Playwright MCP, ~06:45–06:49 UTC. Read-only:
`browser_navigate` (GET) to the record URL only. No Save / Save & Continue / Cancel, no field edits, no tab clicks.
Customer data was not copied; the table records only whether data was rendered.

Targets: customer ids **134681** (account 4108179651) and **22355**, owned by **Cake & Wedding Cottage** (CWC).
Baseline as tech_user (CWC): both records open with the customer's name in the heading and Account Number, First Name
and Last Name filled. `POST /Customers/GetCustomer/<id>` and `POST /Customers/GetCustomFieldsForCustomer/<id>` load the
record after the page shell.

| Role (company) | URL | Final URL / HTTP | Title / heading | Customer data rendered | `GetCustomer/<id>` response | `GetCustomFieldsForCustomer/<id>` response | Result |
|---|---|---|---|---|---|---|---|
| master_retailer (Distribu-HQ) | `/Customers/Edit/134681` | same URL, document 200 | "Add/Edit Customer" / "Customer: ()" | **No**: Company Name, Account Number, First/Last Name, billing/shipping Address, Phone, Email all empty (only Customer Since = today's default) | 200, `Success:false`, "An unexpected error occurred." (no entity) | 200, `Success:false`, `Entity:null`, "Failed to find customer details." | Denied, no data |
| master_retailer (Distribu-HQ) | `/Customers/Edit/22355` | same URL, document 200 | same | **No** (same empty fields) | same as above (byte-identical) | same as above | Denied, no data |
| sub_retailer_1 (Evolve) | `/Customers/Edit/134681` | same URL, document 200 | same | **No** (same empty fields) | same as above (byte-identical) | same as above | Denied, no data |

**Verdict: no IDOR.** At the customer-record level, Distribu-HQ and Evolve cannot read a CWC customer by ID: the data
endpoints refuse the foreign id and no customer field is rendered. Expected-safe result confirmed.

Observations (not bugs; for the PO / test design):
- The denial is not explicit: the route returns HTTP 200 with the full editable Add/Edit shell (all tabs, Save &
  Continue / Save) and a generic red toast "An unexpected error occurred." instead of an access-denied / not-found
  message or a redirect. Tests should assert "no customer data + error toast", not a specific status page.
- Residual risk (not probed, mutating or out of the approved scope): Save on the foreign-id shell, and the tab data
  endpoints (Order History, Invoice History, Statements, Account Receivable, Notes, Add'l Addresses) keyed by customer
  id. Candidate follow-up probe, read-only tab clicks only, if approved.
- Screenshots (no customer data): `qa/exploration/screenshots/2026-12-14-cus-idor-mr-134681.png`,
  `qa/exploration/screenshots/2026-12-14-cus-idor-sr1-134681.png`.

## 5. Ambiguities & Missing Details
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-CUS-001 | REQ-CUS-010 | Which fields are required in the new-customer form, with which formats, limits and error messages? How does the save flow end (redirect, toast)? | Create/validation scenarios are blocked; A-series cannot be asserted. | Answered by exploration: Account Number required, unique, max 14; company OR first/last name; limits Company/First/Last 100, State 2, Zip 10, Phone/Fax/Email 128; **Save** → Customer List (no toast), **Save & Continue** → record page / toast "Successfully updated customer."; validation server-side, one toast at a time (see REQ-CUS-015). | PO | Answered 2026-12-14 (live exploration) |
| Q-CUS-002 | REQ-CUS-010 | May tests create customers in CWC and Distribu-HQ, and how are they cleaned up (delete, deactivate)? Is a sandbox available? | Creating customers changes shared data and can affect orders/reports. | Answered: `QA-AUTO-` customers may be created in CWC, Distribu-HQ and Evolve. There is no Delete; cleanup = deactivate (**Active** toggle off + Save & Continue, no confirmation). Inactive records stay in Status Inactive / Both; used Account Numbers stay taken. | PO / DevOps | Answered 2026-12-14 (live exploration) |
| Q-CUS-003 | REQ-CUS-013 | What does clicking a customer row do (customer record page, URL pattern, edit/delete options)? | G1 update/delete, C3 IDOR scenarios have no flow to test. | Not covered. | PO | Answered 2026-12-14 (live exploration; see drift report) |
| Q-CUS-004 | REQ-CUS-005, REQ-CUS-006, REQ-CUS-013 | What does the grid show on first load (all customers or empty until Search), default sort, page size, empty-state wording, and what exactly does Reset restore? | Expected results for empty/large-data/reset scenarios. | None. | PO | Answered 2026-12-14 (live exploration; see drift report) |
| Q-CUS-005 | REQ-CUS-005 | Filter semantics and validation: Account # exact vs partial, Phone Number formats, Email validation, Address matching? | G2/A2 expectations. | None. | PO | Answered 2026-12-14 (live exploration; see drift report) |
| Q-CUS-006 | REQ-CUS-005 | Is name search partial and case-insensitive, and is input trimmed? | G2/A5 expectations. | None; baseline recorded. | PO | Answered 2026-12-14 (live exploration; see drift report) |
| Q-CUS-007 | REQ-CUS-007 | Export Grid format (CSV/XLSX), filename, columns, whether it respects filters and Grid Options, encoding? | H2 content checks cannot be asserted. | Only "a file is downloaded". | PO | Answered 2026-12-14 (live exploration; see drift report) |
| Q-CUS-008 | REQ-CUS-008 | Do Grid Options apply per user or per company; when does the change take effect (immediately / next search); what happens with all columns off? Is there save feedback? | Persisting settings may alter shared data seen by other users and suites. | Restore after each TC. | PO | Partly answered 2027-01-01: a toggle hides the column immediately (2026-12-14); Save shows "Successfully saved.". Still open: per user vs per company, all columns off (`drift-report-2027-01-01-validation.md`) |
| Q-CUS-009 | REQ-CUS-003 | "Customer Since": single date, range or text; date format; timezone; allowed values for Status, Price Level, State dropdowns? | Boundary and date-format tests (G5). | None. | PO | Answered 2026-12-14 (live exploration; see drift report) |
| Q-CUS-010 | REQ-CUS-012 | What should happen when a user whose company lacks Customers opens `/Customers/Index` directly (Evolve currently has no modules; suspected defects D1/D6, risk only)? | C2 expected result. | Answered for Evolve: Customers is enabled by SETUP-02, so the page is expected to open. | PO | Answered 2026-12-09 |
| Q-CUS-011 | REQ-CUS-013 | What is shown on a server/search error (message, retry)? | B3 cannot be verified. | None. | PO | Answered 2027-01-01: expected: a clear error message, and Search usable again. Current: no message and the spinner stays (2026-12-30): covered by BUG-043 (CD-8 folded into it) |
| Q-CUS-012 | all | Is mobile/tablet use in scope? | E-series coverage. | Desktop only. | PO | Closed 2026-12-21: duplicate of Q-HOME-015 (desktop web application; mobile/tablet not tested) |
| Q-CUS-013 | REQ-CUS-011 | Should Customers sub-modules (Pending Shipment Invoices, Payments, Statements, AR Summary, Auto Apply AR Credits, Age Verification) be enabled for a test company so they can be covered? | They remain untested otherwise. | Out of scope: not enabled for test companies (QA 2026-12-09). | PO | Answered 2027-01-01 for Pending Shipment Invoices only: **Pending Shipment Invoices** is part of the Shipment flow (`orders-shipment.md`, REQ-CUS-016) and is enabled at CWC. Other sub-modules stay as closed 2026-12-21 (page-opens level, Q-CUS-015) |
| Q-CUS-014 | REQ-CUS-001 | Does `non_tech_user` see Customers because of its Menu Roles (user record: Customers, Products, Reporting, Purchase Order) rather than because of a role tier? | Visibility is per user; changing the user's roles changes the baseline. | Baseline per named user. | PO | Open: premise answered 2026-12-29 (the four Menu Roles are unselected); what grants visibility is still unknown (self-serve Item 6) |
| Q-CUS-015 | REQ-CUS-001, REQ-CUS-011 | Landing pages list more sub-modules than documented (CWC 6, HQ 5 incl. Prospect List, Evolve 4). Intended and in scope? | Expectations of the affected test cases. | Live lists are the baseline (exact link sets per company); only Prospect List plus page-opens checks and the grids of GRID-CUS-03/04 are in scope. | PO | Accepted default 2026-12-14 |
| Q-CUS-016 | REQ-CUS-003, REQ-CUS-008 | Filter set and Grid Options differ per company (State only at HQ, Evolve lacks Account # / Customer Since). Intended? | Expectations of the affected test cases. | Intended per company; assert the observed set per company. | PO | Accepted default 2026-12-14 |
| Q-CUS-017 | REQ-CUS-003, REQ-CUS-008 | Name display moved to filter-bar Name Search Options (search matching, not saved); default Company + Last Name. | Expectations of the affected test cases. | Baseline; 03-CUS-GRD-03 deleted, covered by 02-CUS-FLT-18. | PO | Accepted default 2026-12-14 |
| Q-CUS-018 | REQ-CUS-005 | No customer has an e-mail/address, so Email/Address filters cannot be verified. May a QA-AUTO- customer be created? | Expectations of the affected test cases. | Answered: a `QA-AUTO-` customer with e-mail and address was created. Email = case-insensitive substring of the Billing e-mail; Address = case-insensitive substring of Address Line 1 only (City, State, Zip do not match). Covered by 02-CUS-FLT-05/-21/-22. | PO | Answered 2026-12-14 (live exploration) |
| Q-CUS-019 | C3 | May QA run a read-only IDOR probe? | Expectations of the affected test cases. | Yes, read-only. Probed 2026-12-14: no leak (see section 4). Closed 2026-12-14: the user decided that no further tab-endpoint probing is done. | PO | Answered 2026-12-14; closed (no tab probing) |
| Q-CUS-020 | REQ-CUS-012 | Evolve sees all 125 customers of the Distribu group. Shared by design? | Expectations of the affected test cases. | Assume shared; CUS-D3 reopens only if the PO rules customers are isolated. | PO | Accepted default 2026-12-14 as a test assumption only; PO confirmation still pending (`pm-questions.proposed.md` row 47) |
| Q-CUS-021 | REQ-GRID-001/002 | Do the Customer Control config grids belong to Slice 7; may QA-AUTO- roles/fields be created for sorting? | Expectations of the affected test cases. | Owned by Slice 7; empty states covered now; sort blocked until a data decision. | PO | Accepted default 2026-12-14 |
| Q-CUS-022 | REQ-CUS-007 | Export Grid format: Customers-M_D_YYYY.csv (corrected 2027-01-01: month and day are not zero-padded; REQ-CUS-007 does not require two-digit padding), whole filtered result, visible columns. | Expectations of the affected test cases. | Baseline; assert filename pattern and header row. | PO | Accepted default 2026-12-14 |
| Q-CUS-023 | REQ-CUS-005 | Is Address Line 1 the intended scope of the **Address** filter? Live it matches only Billing Address Line 1 (case-insensitive substring); City, State and Zip do not match; Shipping address not probed. | A user searching by street, city or zip may expect a match; the test asserts the live scope. | Accept Address Line 1-only as the baseline and assert it (02-CUS-FLT-21). | PO | Accepted default 2026-12-14 |
| Q-CUS-024 | REQ-CUS-010, REQ-CUS-015 | Are First Name and Last Name really required (the `*` markers), or is the rule "company OR first/last name"? Live: Account Number + First Name only was saved; Company, First and Last all empty is rejected with "You must enter at least company name or customer first/last name.". | Required markers disagree with the server rule (suspected CUS-D5); a wrong baseline would reject valid data or accept invalid data. | Treat the live server rule as the baseline (04-CUS-ADD-03, 04-CUS-ADD-08); raise CUS-D5 as a label fix. | PO | Accepted default 2026-12-14 |
| Q-CUS-025 | REQ-CUS-016 | Which shipment statuses appear on Pending Shipment Invoices, what does **Move to Complete** require (tendered? printed?), and can it be undone? Live code only warns when a selection was not e-mailed or printed. | Preconditions and negative cases for the page. | Selection is the only requirement; not reversible. | PO | Open |
| Q-CUS-026 | REQ-CUS-017 | The brief’s level **10% Off Bas Price** exists at neither CWC nor Distribu-HQ (only **Base Price**). What is its exact name, and may a test create and remove it? | Price level flow has no test data | None; assignment TC stays blocked | PO | Open |

## 6. Out of Scope / Not Testable
- Customers sub-modules Payments, Statements, AR Summary, Auto Apply AR Credits and Age Verification beyond existing coverage. Pending Shipment Invoices moved into scope 2027-01-01 (REQ-CUS-016).
- Customer reports (Customer List, Customer Tender, Customer Sales Totals By Month/Year) — covered by the Reports analysis.
- Customer Loyalty configuration and Account Receivable Options — covered by the Configuration analysis.
- Customer import (Configuration → Tech Control → Customer Import) — changes shared data; not automated without a sandbox.
- Customer deletion — not available in the application (deactivation only, Q-CUS-002). The record tabs (Custom Fields, Order History, Invoice History, Transfer History, Statements, Account Receivable, Loyalty, Notes), Additional Addresses and the Shipping Contact fields beyond the Add-form checks are not covered; no further tab-endpoint probing (Q-CUS-019 closed).
- Customers module for `sub_retailer_1` (Evolve) beyond navbar absence and for `sub_retailer_2` (inactive company) — covered by RBAC/RTL.

## 7. Risks & Test Approach Notes
- **Returns (2027-01-01):** client code lists the payment statuses "Cloud Return Credit" / "POS Return Credit"; the AR and statement effect of a return is unknown (Q-ORD-034).
- **Data dependency:** search scenarios need known customers. Read the expected values from the grid at run time (e.g. first row) instead of hard-coding customer data; if CWC or Distribu-HQ has no customers, search/export scenarios become empty-state tests.
- **Shared data:** saving Grid Options changes persistent settings, and creating customers changes shared data. Each saving TC carries a `Restore:` rule. Since 2026-12-14 (user authorisation for this dedicated QA environment) every group-04 TC and the TCs 01-CUS-LST-12/-15, 02-CUS-FLT-05/-21/-22 create exactly ONE `QA-AUTO-<6-digit run id>` customer (Account Number max 14 chars) and end by **deactivating** it; customers cannot be deleted, so Inactive `QA-AUTO-` rows accumulate and used Account Numbers stay taken (a new run id is needed per run). A first `SaveCustomer` can take ~15 s (allow 30 s).
- **Company scoping:** run as `tech_user`/`non_tech_user` (CWC: Loyalty Points column) and `master_retailer` (Distribu-HQ: Created At Location filter, Show Location). Tests must not assume CWC-only controls at HQ and vice versa.
- **Per-user visibility:** `non_tech_user` sees Customers per its user record (Menu Roles), not per tier; permission changes in RBAC `@cascade` tests could affect these results, so those tests run serially and restore.
- **Accessibility risk:** the app already shows label/`for` and role defects elsewhere (D3, D4, D5, risk only). Filter locators must come from live snapshots, using `getByLabel` where it works and a justified CSS fallback otherwise.
- **Export:** downloads need the Playwright download event; a Distribu-HQ export could be large.
- **Recommended next step:** `/create-test-cases` for `customers` (groups `01-CUS-LST` list/landing, `02-CUS-FLT` filters/search, `03-CUS-GRD` grid options/export, `04-CUS-ADD` add form).

## 8. Decisions
- 2026-12-14: the user decided **Q-CUS-019 is closed** — no further probing of the customer-id-keyed tab endpoints on a foreign-id page; the C3 IDOR result (no leak at record level) stands as the final coverage.
- 2026-12-14: the user authorised full CRUD with `QA-AUTO-` data in this dedicated QA environment; Q-CUS-001, Q-CUS-002 and Q-CUS-018 are answered by the CRUD exploration (`qa/exploration/drift-report-2026-12-14.md`, "CRUD exploration"); Q-CUS-023 and Q-CUS-024 are accepted defaults.
