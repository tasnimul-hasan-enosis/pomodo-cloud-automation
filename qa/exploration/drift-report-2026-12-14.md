# Drift report — 2026-12-14

Scope: Slice 7 `customers` (`qa/test-cases/customers.test-cases.md`, `qa/analysis/customers.analysis.md`) plus the
pending-slice Customer grids of `qa/standards/grid-register.md`. Read-only, Playwright MCP. Nothing was saved: Grid
Options / Name Search Options toggles were reverted without **Save** (reload confirmed), the Add form was left with
**Cancel**, two Export Grid CSVs were downloaded to the git-ignored MCP output folder and deleted. Pre-flight passed
(expired TLS certificate = warning only). Locator map: `qa/exploration/customers.locators.md`.

## tech_user (Cake & Wedding Cottage), ~06:18–06:27 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-CUS-LST-01 / REQ-CUS-001 | `/Customers/Index`, **My Customers**, **Customer List** is the only sub-module | Title + h3 "My Customers"; **six** sub-modules: Customer List, Pending Shipment Invoices (0), Customer Payments, Customer Statements, Accounts Receivable Summary, Auto Apply AR Credits | Requirement drift | `screenshots/2026-12-14-cus-cwc-landing-six-submodules.png` | Revise step 2 to the six links (Q-CUS-015 confirms whether the modules were enabled on purpose) |
| 01-CUS-LST-06 / REQ-CUS-011 | None of Pending Shipment Invoices, Payments, Statements, AR Summary, Auto Apply AR Credits, Age Verification listed | Five of them are listed; only **Age Verification** is absent (direct URL → "This module is not activated. Please call for more details!") | Requirement drift | same screenshot; locator map → Direct-URL checks | Revise: only Age Verification absent; the denial text for its direct URL becomes an assertion (Q-CUS-015) |
| 01-CUS-LST-04 / REQ-CUS-002 | `/Customers/CustomerList`, title **Customers** | as expected (h3 "Customers") | Match | locator map | none |
| 01-CUS-LST-05 / REQ-CUS-004 | Add, Search, Reset, Export Grid visible and enabled | All four present; **Add is a link** (`/Customers/Edit/0?customerType=1`), the others buttons | Match (locator detail) | locator map | Note "Add (link)" in the step |
| 01-CUS-LST-11 / REQ-CUS-013, REQ-GRID-001 | Sort/paging work; details per Q-CUS-004 | Grid loads only after Search/letter; default sort Company asc; page size 10 ("Showing 1 - 10 of 691"); all 8 visible columns (+ Price Level when shown) flip asc→desc; Email icon-only | Match (answers Q-CUS-004 sort/page part) | locator map → Grid sweep | Rewrite as the GRID-CUS-01 sort TC (`REQ-GRID-001`) |
| 02-CUS-FLT-01 / REQ-CUS-003 | Nine filters incl. **Company or First/Last Name** and **State**; no Created At Location | Eight filters: Account #, **Company or Last Name**, Phone Number, Email, Customer Since, Address, Status, Price Level. **No State filter.** Name filter label follows the Name Search Options ("Company or First/Last Name" only when **First Name** is switched on). No Created At Location | Requirement drift | locator map → Customer List | Revise expected list (Q-CUS-016 State removed?; Q-CUS-017 label) |
| 02-CUS-FLT-03 / REQ-CUS-005 | Account # search returns the matching customer | Exact and partial (`410817`), case-insensitive (`F05F05`) | Match (answers Q-CUS-005 Account # part) | locator map | Record partial + case-insensitive |
| 02-CUS-FLT-04 / REQ-CUS-005 | Name fragment → rows contain text | Works for Company and Last Name; **First Name is not searched by default** (`Alice` → only "Diane Malice") | Requirement drift (pre-condition) | locator map | Pick the fragment from Company or Last Name, or switch **First Name** on first |
| 02-CUS-FLT-05 / REQ-CUS-005 | Phone and Email search find the customer | Phone: literal substring of the stored text (`410-513-4302` found, `4105134302` not). Email: **no CWC customer has an e-mail** → step 2 unexecutable | Match (phone) / data gap (email) | locator map | Phone value read from the grid as displayed; email step blocked until a customer with an e-mail exists (Q-CUS-018) |
| 02-CUS-FLT-06 / REQ-CUS-005 | Status, Price Level, **State** filters | Status Active 691 / Inactive 5 / Both 696; Price Level Base Price 14; **no State filter** | Requirement drift (step 3) | locator map | Remove the State step (Q-CUS-016) |
| 02-CUS-FLT-07 / REQ-CUS-005 | State + Status combined | No State filter; combination Status + Price Level and filter + letter bar work | Requirement drift | locator map | Combine Status + Price Level instead |
| 02-CUS-FLT-09 / REQ-CUS-006 | Reset clears filters, grid unfiltered | Reset clears the fields and **re-runs the search** (691 rows; current sort kept) | Match (answers Q-CUS-004 Reset part) | locator map | Make expected result concrete; replace State with Status |
| 02-CUS-FLT-10 / REQ-CUS-005, REQ-GRID-002 | Empty grid, no error page | cell "There are no customers matching your search."; no range label, no pager | Match | locator map → States | Add exact text + `REQ-GRID-002` |
| 02-CUS-FLT-11 / REQ-CUS-005 | No script; no match or literal match; page usable | `<script>…` → toast **"Input is not valid"** (`Success:false`), grid **keeps previous rows**; `O'Brien "QA"`, `%`, `_`, `José` → no match; no script ran | Requirement drift (validation toast) + OBS-024 pattern | locator map | Expected: toast "Input is not valid" for `<`/`>` input, no dialog; quote input → no-match message |
| 02-CUS-FLT-12 / Q-CUS-006 | Baseline | Partial, case-insensitive, padded input trimmed (`  Noplos  ` → 1 row); **whitespace-only → 682 rows, not the unfiltered 691** | Match (answers Q-CUS-006) + Observation (OBS-039) | locator map | Record baseline; whitespace-only result not asserted |
| 02-CUS-FLT-13 / Q-CUS-005 | Not asserted | `abc` in Phone → no match; `not-an-email` / `@` in Email → no match, no validation message, no error page | Match | locator map | Make expected concrete ("no-match message, no error") |
| 02-CUS-FLT-14 / Q-CUS-009 | Not asserted | Single date via datepicker; filter = created on/after the date (03/10/2025 → 4 rows, 03/08/2025 → 17, 10/26/2023 → 689); typed/invalid dates are discarded (empty or replaced by today) | Match (answers Q-CUS-009) + OBS-034 | `screenshots/2026-12-14-cus-customer-since-picker.png` | Make expected concrete; automation picks the date in the calendar |
| 02-CUS-FLT-15 / REQ-CUS-003 | Every filter labelled and keyboard-reachable | All 8 filters have `<label for>`; Tab order Account # → … → Price Level → Search → Reset → Export Grid → Company/First/Last Name → Grid Options → letter bar. Customer Since cannot be typed (OBS-034) | Match (with OBS-034) | locator map | none |
| 02-CUS-FLT-16 / Q-CUS-004 | One search on double-click; F5 per Q-CUS-004 | Double-click → one `CustomersData` request; F5 clears filters and returns to the before-search text | Match (answers Q-CUS-004 refresh part) | locator map | Make expected concrete |
| 03-CUS-GRD-01 / REQ-CUS-008 | Name display choice + 9 toggles incl. **Show State** + Save | 9 toggles: Show Account Number, Company Name, First Name, Last Name, **Customer Since**, Phone Number, Email, **Price Level**, **Loyalty Points**; **no Show State**; **no name display choice** (it is the "Name Search Options" in the filter bar) | Requirement drift | locator map → Grid Options | Revise the list (Q-CUS-016/017) |
| 03-CUS-GRD-02 / Q-CUS-008 | Toggle off + Save → column hidden | Toggle shows/hides the column **immediately** (no Save needed for the current view); Save persists (not executed); state only in CSS class | Match (answers Q-CUS-008 "when") | locator map | Add "column hides immediately"; keep the Save + restore steps |
| 03-CUS-GRD-03 / REQ-CUS-008 | Name display option in Grid Options | Not in Grid Options; Name Search Options in the filter bar control **which name fields the search matches** (not the grid display) and are not persisted | Requirement drift | locator map | Rewrite as a Name Search Options TC (no save, no restore) |
| 03-CUS-GRD-04 / REQ-CUS-009 | Show Loyalty Points offered, Show Location not | as expected | Match | locator map | none |
| 03-CUS-GRD-09 / REQ-CUS-007 | A file is downloaded | `Customers-12_14_2026.csv` (CSV, header = visible columns, 691 data rows = whole filtered result, not just the page) | Match (answers Q-CUS-007) | locator map | Add filename pattern / CSV header assertions |
| 03-CUS-GRD-10 / Q-CUS-007 | Not asserted | Empty result → header-only CSV, no error | Match | locator map | Make expected concrete |
| 03-CUS-GRD-11 / REQ-CUS-007 | One download | not probed (double-click Search probed instead) | — | — | keep |
| 04-CUS-ADD-01 / REQ-CUS-010 | Add opens the form; leave without saving | `/Customers/Edit/0?customerType=1`, title "Add/Edit Customer", tab Details; **Cancel** → Customer List, no prompt | Match | locator map → Add/Edit | Replace "navigate back" with **Cancel** |
| 04-CUS-ADD-02 / 04-CUS-ADD-03 / Q-CUS-001 | Required fields TBD | Required markers: **Account Number\***, **First Name\***, **Last Name\***; Save & Continue / Save / Cancel are clickable text, not buttons (OBS-036). Validation messages not probed (read-only) | Match (labels resolved, partly answers Q-CUS-001) | locator map | Replace `[fields TBD]` with the three required fields |
| Q-CUS-003 | Row click behaviour unknown | Account # link → `/Customers/Edit/<id>` in a **new tab** (`target=_blank`) | Match (answers Q-CUS-003 URL part) | locator map | New TC for the record link (no edit) |
| — / REQ-CUS-005 | (not documented) | Letter bar "All, 0-9, A…Z" above and below the grid filters by first letter of the display name, combines with filters | Requirement drift (undocumented feature) | locator map | New TC 02-CUS-FLT-17 |
| — / security | (not documented) | `POST /Customers/CustomersData` returns, for every row, the full `CreatedByUser` / `UpdatedByUser` objects including **non-empty `PasswordHash`, `SecurityStamp`** (10/10 rows) and **`PointOfSalePassword`** (6/10 rows) — values not recorded | **Bug** (suspected, security) — escalates OBS-013 (blank values there) | network response (values not stored) | Suspected defect CUS-D1 → `/draft-bug-report` |

## master_retailer (Distribu-HQ), ~06:29–06:33 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-CUS-LST-03 / REQ-CUS-001 | **My Customers** lists **Customer List** | Lists Customer List plus **Prospect List**, Customer Statements, Accounts Receivable Summary, Auto Apply AR Credits | Requirement drift | `screenshots/2026-12-14-cus-hq-landing-five-submodules.png` | Revise to the five links (Q-CUS-015) |
| 01-CUS-LST-07 / REQ-CUS-011 | Out-of-scope sub-modules not listed | Statements, AR Summary, Auto Apply AR Credits listed; Pending Shipment Invoices, Customer Payments, Age Verification absent | Requirement drift | same | Revise: absent = Pending Shipment Invoices, Customer Payments, Age Verification |
| 02-CUS-FLT-02 / REQ-CUS-003 | Nine filters + Created At Location | Account #, Company or Last Name, Phone Number, Email, Customer Since, Address, Status, Price Level, **State**, Created At Location (10). State exists **only at HQ** | Match (HQ) — confirms State is company-specific | locator map → HQ | Keep the HQ list; move State out of the CWC TC |
| 02-CUS-FLT-02 / REQ-CUS-003 (a11y) | Filters labelled | Price Level accessible name "Price Level State"; State select has **no name** and shares `id="price-level-filter"` with Price Level | **Bug** (suspected, CUS-D2) | locator map → HQ | Draft bug; automation uses the option-filter locator |
| 02-CUS-FLT-08 / REQ-CUS-005, REQ-CUS-009 | Created At Location filters by location | dishq 73 / diswh 30 / dismn 22 rows; rows belong to the chosen company (`RetailerId`); options are codes | Match | locator map | Expected text: options are company codes |
| 03-CUS-GRD-05 / REQ-CUS-009 | Show Location offered, Show Loyalty Points not | as expected; HQ also offers **Show State** | Match | locator map | Note Show State (HQ only) |
| GRID-CUS-01 (HQ) / REQ-GRID-001 | — | 4 visible columns flip; Company (default asc) 1st click desc; Email icon-only | Match | locator map | Sort TC runs at CWC (more columns); HQ optional |
| C3 IDOR (analysis §4) / Q-CUS-019 | Another company's customer is not shown (access denied / redirect / empty) | Executed ~06:47 UTC after user approval (read-only GET). `/Customers/Edit/134681` and `/Customers/Edit/22355` (CWC customers; baseline as tech_user shows the records) → document 200, title "Add/Edit Customer", heading "Customer: ()", **every customer field empty**, toast "An unexpected error occurred."; `GetCustomer/<id>` → `Success:false` (no entity), `GetCustomFieldsForCustomer/<id>` → `Entity:null`, "Failed to find customer details." | Match (no IDOR) + Observation (generic error toast on an editable shell instead of an explicit denial) | `screenshots/2026-12-14-cus-idor-mr-134681.png`; analysis §4 "Q-CUS-019 IDOR probe" | New TC: foreign customer id → no customer data + error toast; tab endpoints / Save not probed |

## sub_retailer_1 (Evolve), ~06:31–06:34 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-CUS-LST-13 / REQ-CUS-012 | Customers in navbar; Customer List loads its grid [sub-module set TBD] | Customers present; landing lists Customer List, Prospect List, Customer Payments, Accounts Receivable Summary; Customer List loads (125 rows after Search) | Match (TBD resolved) | locator map → Evolve | Replace `[sub-module set TBD]` with the four links |
| 01-CUS-LST-09 / REQ-CUS-012 | `/Customers/Index` opens, no 500 | opens (title "My Customers") | Match | locator map | none |
| REQ-CUS-003 (Evolve) | (not documented for Evolve) | Filters differ from CWC and HQ: no Account #, no Customer Since, no State; Created At Location present | Requirement drift (company-specific filter set) | locator map → Evolve | Document per-company filter sets (Q-CUS-016) |
| Q-RTL-010 / REQ-CUS-012 | Analysis assumption (Q-RTL-010): "different sub-retailers never see each other's records" | Evolve (sub retailer) lists **all 125** group customers, including 22 created at Distribu-Houston (dismn) and 73 at Distribu-HQ | Requirement drift / suspected defect (CUS-D3) — depends on Q-RTL-010 | locator map → Evolve | PO to decide whether customers are shared across the group; if not, draft bug |
| GRID-CUS-01 (Evolve) / REQ-GRID-001 | — | Company, First Name, Last Name flip; headers render unfiltered until Grid Options load | Match + automation note | locator map | Wait for `GetCustomerListGridShowHideOptions` before reading headers |
| C3 IDOR (analysis §4) / Q-CUS-019 | Another company's customer is not shown | Executed ~06:48 UTC (read-only GET). `/Customers/Edit/134681` (CWC customer) → document 200, heading "Customer: ()", every customer field empty, toast "An unexpected error occurred."; `GetCustomer/134681` and `GetCustomFieldsForCustomer/134681` responses byte-identical to the HQ denials (`Success:false`, no entity) | Match (no IDOR) + Observation (same generic error) | `screenshots/2026-12-14-cus-idor-sr1-134681.png` | Same TC as HQ, run as sub_retailer_1 |

## non_tech_user (Cake & Wedding Cottage), unauthenticated, other grids, ~06:28–06:34 UTC

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-CUS-LST-02 / REQ-CUS-001 | Same page and list as tech_user (only Customer List) | Same page and **same six** links as tech_user | Requirement drift (follows 01-CUS-LST-01) | locator map → non_tech_user | Revise expected list together with 01-CUS-LST-01 |
| 01-CUS-LST-10 / REQ-CUS-002 | Unauthenticated `/Customers/CustomerList` → sign-in | `/Account/Login?ReturnUrl=%2FCustomers%2FCustomerList`, heading "Welcome back" | Match | locator map → States | none |
| 01-CUS-LST-12 / REQ-CUS-013 | Long-name customer needs creation | not executed (read-only) | — | — | keep (data-changing) |
| SC-CUS-063 / Q-CUS-012 | Responsive if in scope | 375 px: no page-level horizontal scroll (document 360 px); grid scrolls inside its container; heading at y≈433 below the stacked sidebar | Match (same pattern as OBS-027) | — | none |
| GRID-CUS-02 Prospects / REQ-GRID-002 | (not documented) | New page `/Customers/ProspectList` (HQ, Evolve); same component as Customer List; no-match text says "customers" | Requirement drift (new page) | locator map → Other grids | Scope decision Q-CUS-015; register row added |
| GRID-CUS-03 Customer Payments | (not documented) | No payments at CWC or Evolve; "There are no payments in the system yet." | Observation (data gap) | locator map | Register row `blocked` |
| GRID-CUS-04 AR Summary / REQ-GRID-002-b | (not documented) | Before Search the grid says "There are no customers in the system yet."; Search returns 39 rows | **Bug** (suspected, CUS-D4 — BUG-007 family) | locator map | Draft bug or append to BUG-007 |
| GRID-CFG-04 / GRID-CFG-05 | pending-slice | Additional Contact Custom Roles and Custom Fields for Customer are empty at CWC (no roles, no fields); headers are sort links; empty texts recorded | Match (sort unverifiable) | locator map → Configuration grids | Register: sort `blocked`, empty `gap`, owned by Slice 7 (Q-CUS-021) |

## Suspected defects

| ID | Page / request | What | Evidence | Severity (suggested) |
|---|---|---|---|---|
| CUS-D1 | `POST /Customers/CustomersData` (Customer List grid, CWC) | The grid response embeds the creating/updating Pomodo user objects with credential material: `PasswordHash` and `SecurityStamp` non-empty for 10/10 rows on page 1, `PointOfSalePassword` non-empty for 6/10 (3 distinct users), plus `Retailer` (≈250 fields). Response ≈372 KB for 10 rows. Any user with Customer List access receives other users' password hashes and POS passwords. OBS-013 saw the same fields **blank** on the Users grid; here they are filled. Values were not copied or logged. Reproduced at Distribu-HQ (master_retailer): 20/20 embedded user objects with non-empty `PasswordHash`/`SecurityStamp`, 13/20 with `PointOfSalePassword`; ≈386 KB for 10 rows. | Reproduce: sign in as tech_user, Customer List → Search, inspect the `CustomersData` response for `CreatedByUser.PasswordHash` (check presence/length only) | S1 (security) |
| CUS-D2 | `/Customers/CustomerList` filter bar (Distribu-HQ) | The State `<select>` has the same `id="price-level-filter"` as the Price Level `<select>`, and its `<label for>` points at that id: Price Level's accessible name becomes "Price Level State", State has no accessible name, `getByLabel('State')` resolves to Price Level. Same defect family as the Inventory Products D3 label mismatch. | locator map → HQ; DOM: two `select#price-level-filter` | S3 (accessibility) |
| CUS-D3 (conditional) | `/Customers/CustomerList` as sub_retailer_1 (Evolve) | A sub retailer sees the customers of its sister sub retailer (Distribu-Houston, 22) and of HQ (73). A defect **only if** Q-RTL-010 rules that customers are isolated per sub retailer; otherwise record as the shared-customer baseline. Cross-company isolation (outside the Distribu group) holds at record level: the Q-CUS-019 IDOR probe (Evolve and Distribu-HQ opening CWC customers by id) returned no data. | locator map → Evolve (counts per Created At Location); analysis §4 "Q-CUS-019 IDOR probe" | S2 if isolation is required |
| CUS-D4 | `/Customers/AccountsReceivableSummary` (Evolve) | Before the first Search the grid shows "There are no customers in the system yet." although the company has customers (Search → "Showing 1 - 10 of 39"). Wrong reason per REQ-GRID-002-b; same family as BUG-007 (Inventory "… in the system yet." before search). | locator map → Other grids | S4 (copy) — candidate to append to BUG-007 |

## Not executed (needs approval or data)

- ~~**C3 IDOR** (open a customer record of another company by URL)~~: **executed 2026-12-14 after user approval** (read-only GET, master_retailer → CWC ids 134681 + 22355, sub_retailer_1 → 134681). No customer data rendered, data endpoints return `Success:false`: **no IDOR**. Still not probed (mutating or out of the approved scope): Save on the foreign-id shell, and the customer-id-keyed tab endpoints (Order History, Invoice History, Statements, Account Receivable, Notes, Add'l Addresses).
- **Add form validation / save** (04-CUS-ADD-02/03): read-only run; validation messages not triggered.
- **Grid Options Save / persistence** (03-CUS-GRD-02/06/07/08): not saved (shared setting).
- Customer Statements, Auto Apply AR Credits, Pending Shipment Invoices grids: not opened live (batch actions; scope Q-CUS-015).

## Open questions (Q-CUS-*) with recommended defaults

| Q-ID | REQ-ID / TC | Question | Recommended default (used in the proposal until answered) |
|---|---|---|---|
| Q-CUS-015 | REQ-CUS-001, REQ-CUS-011 / 01-CUS-LST-01..03, -06, -07 | The landing pages now list more sub-modules (CWC 6, HQ 5 incl. Prospect List, Evolve 4). Were they enabled on purpose, and are any of them in scope for Slice 7? | Treat the live lists as the baseline (assert the exact link sets per company); keep the sub-module pages themselves **out of scope** except Prospect List (same read-only component as Customer List) and a "page opens" smoke check for the others. |
| Q-CUS-016 | REQ-CUS-003, REQ-CUS-008 / 02-CUS-FLT-01, -06, -07, 03-CUS-GRD-01 | The filter set and Grid Options differ per company: CWC has no State filter / Show State; HQ has State + Created At Location + Show State + Show Location; Evolve lacks Account # and Customer Since. Intended (company settings) or regression? | Intended, per company: assert the observed set per company and stop expecting State at CWC. |
| Q-CUS-017 | REQ-CUS-003, REQ-CUS-008 / 02-CUS-FLT-01, 03-CUS-GRD-03 | The "name display" choice is now the filter-bar **Name Search Options** (which name fields the search matches; not saved), and the name filter label follows it ("Company or Last Name" by default). Is the default (Company + Last Name, First Name off) intended? | Accept as baseline: default Company + Last Name on, First Name off; assert the label switch; drop the "name display" save TC. |
| Q-CUS-018 | REQ-CUS-005 / 02-CUS-FLT-05 | No CWC or Distribu customer has an e-mail (or an address), so the Email/Address filters cannot be verified. May a `QA-AUTO-` customer with e-mail and address be created (Q-CUS-002 allows creation), or is a seeded record available? | Create one `QA-AUTO-` customer in Cake & Wedding Cottage in a setup step once Q-CUS-001/002 cleanup is settled; until then the e-mail/address steps are skipped with a reason. |
| Q-CUS-019 | analysis §4 C3 / new | May QA run a read-only IDOR probe (open `/Customers/Edit/<id>` of another company's customer while signed in to a different company)? | **Answered 2026-12-14**: user approved a read-only probe; run the same day, no IDOR (no data, error toast). Open follow-up: approve read-only tab clicks on the foreign-id page to cover the tab data endpoints. |
| Q-CUS-020 | REQ-CUS-012, Q-RTL-010 | A sub retailer (Evolve) sees all customers of the Distribu group, including the sister sub retailer's (Distribu-Houston). Shared customers by design? | Assume **shared** (Created At Location exists to tell them apart); record as baseline; reopen CUS-D3 only if the PO says customers are isolated. |
| Q-CUS-021 | REQ-GRID-001/002 / GRID-CFG-04, GRID-CFG-05 | Do the Customer Control configuration grids (Additional Contact Custom Roles, Custom Customer Fields) belong to Slice 7, and may `QA-AUTO-` roles/fields be created to unblock the sort check? | Owned by Slice 7; cover the empty state now; sort stays `blocked` until a data decision. |
| Q-CUS-022 | REQ-CUS-007 / 03-CUS-GRD-09 | Export Grid exports the whole filtered result with the visible columns as `Customers-MM_DD_YYYY.csv` (no BOM). Is this the expected format? | Accept as baseline and assert filename pattern + header row = visible columns. |

## Summary

| Class | Count |
|---|---|
| Match | 31 (many answer open questions: Q-CUS-003/004/005/006/007/008/009; +2 C3 IDOR rows (HQ, Evolve): no IDOR, Q-CUS-019) |
| Requirement drift | 16 (incl. CUS-D3, conditional on Q-CUS-020) |
| Bug (suspected) | 3 rows: CUS-D1 security, CUS-D2 a11y, CUS-D4 copy (+ CUS-D3 conditional) |
| Observation | 1 row (data gap) + 6 new log entries (OBS-034 … OBS-039); OBS-024 / OBS-027 patterns re-seen |
| Not executed | 2 rows (long-name data, double-click Export); IDOR probe executed 2026-12-14 (no IDOR) |
| ENVIRONMENT | 0 |

Proposed test cases: `qa/test-cases/customers.test-cases.proposed.md`. Grid register rows updated: GRID-CUS-01 (`gap`),
new GRID-CUS-02 … GRID-CUS-04, GRID-CFG-04 / GRID-CFG-05 (owned by Slice 7).

## CRUD exploration

Run 2026-12-14 ~08:02–08:13 UTC, tech_user (Tech Support, Cake & Wedding Cottage), Playwright MCP. Data-changing pass,
**approved by the user** for this dedicated QA environment, with isolated `QA-AUTO-` data only. Locators and raw
evidence: `customers.locators.md` → "CRUD exploration 2026-12-14". Pre-flight OK (TLS certificate expired, ignored).

### Records created and cleanup

| Id | Account # | Contents | Cleanup | Verified |
|---|---|---|---|---|
| 134700 | QA-AUTO-E1 | Company QA-AUTO-Co, First QA-AUTO-F, Last QA-AUTO-L, Billing: "QA-AUTO 1 Test Street", QA-AUTO-City, MD, 21201, phone 4105550123, qa-auto-e1@example.com | deactivated (Active toggle off + Save & Continue) | Customer List, Account # `QA-AUTO`: Both → 2 rows, Inactive → 2, Active → 0 |
| 134701 | QA-AUTO-E2 | Company 100-char unbroken `QA-AUTO-LongCompanyName…`, First QA-AUTO-F, Last 100-char `QA-AUTO-L Long Last Name With Spaces …` | deactivated | same search |

Delete is not available for customers (no control anywhere), so both records stay as **Inactive** rows. Baseline
before the run: 0 `QA-AUTO` customers. No other record was opened or changed.

### Answers to open questions

- **Q-CUS-001** (required fields, messages, save flow): validation is **server-side only** (`POST /Customers/SaveCustomer`),
  one toast at a time, no inline field errors:
  - empty Account Number → "Account number is required."
  - Company, First and Last Name all empty → "You must enter at least company name or customer first/last name."
  - Account Number already used → "Account numbers must be unique."
  - **Save** → `/Customers/CustomerList` (no toast, grid in the before-search state). **Save & Continue** on a new customer →
    `/Customers/Edit/<newId>` (heading `Customer: <name> (<account #>)`, 9 tabs); on an existing one → stays on the page with
    the toast "Successfully updated customer.". **Cancel** → Customer List, no unsaved-changes prompt, nothing saved.
  - Limits (DOM `maxlength`): **Account Number 14**, Company / First / Last Name 100, State 2, Zip 10, Phone / Fax / Email 128,
    Address / City / Attention 256. No e-mail or phone format validation (CUS-D6, CUS-D7).
- **Q-CUS-002** (delete vs deactivate): **deactivate**. There is no Delete. The **Active** toggle (Account Details) plus
  Save / Save & Continue sets `Active=false`, with no confirmation. The customer then disappears from Status **Active** and
  shows under **Inactive** / **Both**.
- **Q-CUS-018** (e-mail / address filters): answerable with a `QA-AUTO-` customer. Email = case-insensitive substring of the
  Billing e-mail. Address = case-insensitive substring of **Address Line 1 only**; City, State and Zip do not match.
  Shipping-address matching was not probed.

### Recommended Expected results per test case (proposal only, test cases not edited)

| TC | Classification | Recommended change |
|---|---|---|
| 04-CUS-ADD-02 Create a customer and find it | Requirement drift (data + cleanup) | Step 1: the Account Number must be **≤ 14 chars**, so use `QA-AUTO-<6-digit run id>` (14 chars), not `QA-AUTO-<timestamp>`. Expected: **Save** → `/Customers/CustomerList`, no toast. Step 2: Account # = the number, Status **Both** → exactly 1 row with the entered Account #, First and Last Name and today's Customer Since. Step 3 (cleanup): open the row, switch **Active** off, **Save & Continue** → toast "Successfully updated customer."; Status **Active** search → "There are no customers matching your search.", Status **Inactive** → the row. Precondition `Restore:` = deactivate (Q-CUS-002 answered). Allow ≥ 30 s for `SaveCustomer` (15.3 s seen). |
| 04-CUS-ADD-03 Required fields empty | Match (messages now known) | Step 1 Expected: toast "Account number is required.", URL stays `/Customers/Edit/0?customerType=1`, nothing created. Add step 2: Account Number `QA-AUTO-<id>` with Company / First / Last empty → toast "You must enter at least company name or customer first/last name.", nothing created (check Status Both search = 0 rows). Replace the "First Name\* / Last Name\* required" wording with the real rule (CUS-D5). |
| 01-CUS-LST-12 Long names in the grid | **Bug (suspected, CUS-D9)** | Data: Company Name is capped at **100** chars (maxlength), not 120. With a 100-char unbroken company the grid overflows its panel (table 1320 px in a 1045 px container) and squeezes Last Name to one word per line, so the current Expected ("wraps or truncates without breaking the layout") **fails**. Keep the Expected. Add a measurable check: grid table width ≤ its container, and no page-level horizontal overflow. Precondition: setup creates `QA-AUTO-` with 100-char Company + Last Name; teardown deactivates it. |
| 02-CUS-FLT-05 step 2 (Email) | Match (unblocked) | Precondition: a `QA-AUTO-` customer with Billing Email `qa-auto-<id>@example.com` (setup creates it, teardown deactivates it). Step 2: Status **Both** (the customer may already be inactive) + Email `QA-AUTO-<ID>@EXAMPLE.COM` (upper case) → exactly that customer; a fragment (`auto-<id>@exa`) → also returned. Remove the Q-CUS-018 skip. |

### Proposed new test cases (IDs are suggestions, next free in the group)

| Proposed ID | Title | Steps → Expected |
|---|---|---|
| 04-CUS-ADD-04 | Edit a customer and the change persists | Open the setup `QA-AUTO-` customer, wait until **Company Name** shows its saved value, change Billing **Phone**, **Email** and **Address Line 1**, **Save & Continue** → toast "Successfully updated customer.", URL unchanged; reload → the new values (web-first `toHaveValue`); Customer List search → Phone Number / Email columns show the new values. |
| 04-CUS-ADD-05 | Cancel discards edits | Open the customer, change Phone and Company Name, click **Cancel** → `/Customers/CustomerList`, no prompt; reopen → the old values. |
| 04-CUS-ADD-06 | Deactivate a customer (no delete) | Open the customer → no Delete control; switch **Active** off (class `toggle-inactive`), **Save & Continue** → "Successfully updated customer."; Status Active search → no-match message; Inactive → the row; reopen → Active still off. (Doubles as the teardown of every `QA-AUTO-` test.) |
| 04-CUS-ADD-07 | Duplicate Account Number is rejected | Add with an Account Number that already exists (the setup customer's) → toast "Account numbers must be unique.", stays on `/Customers/Edit/0?customerType=1`, Status Both search still 1 row. |
| 04-CUS-ADD-08 | Name rule: company or first/last name | (a) Account + Company only → saved; (b) Account + First Name only → saved; (c) none → "You must enter at least company name or customer first/last name.". Pending the PO decision on CUS-D5 (the `*` on First and Last Name). |
| 04-CUS-ADD-09 | Field length limits | Type 15 chars into Account Number → value has 14; 101 chars into Company / First / Last Name → 100; 3 chars into State → 2. |
| 02-CUS-FLT-21 | Search by Address (Address Line 1) | Setup customer with Address Line 1 `QA-AUTO <id> Test Street`: Address `test street` (lower case) → the customer; its City / Zip → "There are no customers matching your search." (documents the Address Line 1-only scope; Q-CUS-023). |
| 02-CUS-FLT-22 | Email filter is a case-insensitive substring | Upper-case full e-mail, local-part fragment, domain fragment → the customer; a different e-mail → no-match message. |

### Suspected defects (not drafted; suggested severity)

| # | Where | Finding | Evidence | Class / severity |
|---|---|---|---|---|
| CUS-D5 | Add form, Account Details | **First Name\*** and **Last Name\*** carry the required marker, but the server only requires *company or first/last name*: a customer with only Account Number + First Name was saved (134700, Last Name null). The form and the rule disagree. | `SaveCustomer` request without `LastName` → 200 with entity, redirect `/Customers/Edit/134700` | Requirement drift / Bug if the markers are authoritative, **S4** |
| CUS-D6 | Add/Edit, Billing Email | `not-an-email` accepted and saved (`type=email`, but no client or server check). Invalid addresses reach "Email Customer" / e-mailed invoices. | toast "Successfully updated customer."; stored in `BillingContactDetail.Email` | Bug, **S3** |
| CUS-D7 | Add/Edit, Phone | Letters `abcxyz` accepted and saved in Phone (`type=tel`, `phone:` binding does no masking or validation) | stored `BillingContactDetail.Phone = "abcxyz"` | Bug, **S4** |
| CUS-D8 | Customer List grid | A **first** Search after page load that returns 0 rows keeps "Click search or select a letter to find the matching customers." instead of "There are no customers matching your search." (correct after any search that had rows). Wrong reason per REQ-GRID-002. | Account # `QA-AUTO`, Status Active / Inactive / Both on a fresh page; `CustomersData` 200 `TotalCount:0` | Bug, **S4** (same family as BUG-007 / CUS-D4) |
| CUS-D9 | Customer List grid + Edit heading | A 100-char unbroken Company Name (the allowed maximum) makes the grid overflow its panel, squeezes Last Name to ~63 px, and clips the Edit-page heading (h2 scrollWidth 1578 vs 1046, no scroll). Contradicts 01-CUS-LST-12. | `screenshots/2026-12-14-cus-crud-long-name-grid.png`, `…-long-name-edit-heading.png`, `…-cleanup-inactive-both.png` | Bug, **S4** (cosmetic; realistic names with spaces wrap) |

### Observations (not bugs)

- No unsaved-changes warning on Cancel or navigation (analysis A10): intended or gap? (Q-CUS-001 follow-up.)
- **Save** on a new or edited customer gives no confirmation toast on the Customer List. **Save & Continue** on a new
  customer redirects to `/Customers/Edit/<id>` without a visible toast.
- Inactive customers look the same as active ones in the grid (no Status column or styling) under Status Both.
- Edit page: the textboxes render ≈60 ms after navigation, but the record values arrive 1.4–4 s later. Text typed
  earlier is overwritten. Automation must wait for a known value. A user who types fast could lose input (UX).
- The first create took **15.3 s** (`SaveCustomer`). Updates were much faster.
- Locator correction: `getByRole('tabpanel').getByText('Save & Continue' | 'Save', { exact: true })` is ambiguous (the hint
  line has `<b>Save & Continue</b>` / `<b>Save</b>`). Use `getByRole('tabpanel').locator('a').filter({ hasText: /^Save$/ })`
  (CSS step justified: the control is an `<a>` without href, so it has no role). `Cancel` is unambiguous.
- Console: only MiniProfiler 500s (OBS-003). No app 4xx/5xx.

### New open question

| Q-ID | REQ-ID / TC | Question | Recommended default |
|---|---|---|---|
| Q-CUS-023 | REQ-CUS-005 / 02-CUS-FLT-05, proposed 02-CUS-FLT-21 | The Address filter matches only Billing **Address Line 1** (not City, State, Zip; Shipping not probed). Is that the intended scope? | Accept Address Line 1-only as the baseline and assert it. |
| Q-CUS-024 | REQ-CUS-010 / 04-CUS-ADD-08 | Are First and Last Name really required (the `*` markers), or is "company or first/last name" the rule? | Treat the server rule as the baseline. Raise CUS-D5 as a label fix. |

Summary of this section: 2 records created, 2 deactivated and verified (no Delete). 4 TCs with recommended Expected
results, 8 proposed new TCs, 5 suspected defects (1 × S3, 4 × S4), 6 observations, 2 new questions, 0 ENVIRONMENT issues.

## Automation-stage notes (`/write-automation`, CRUD pass, ~09:35–09:45 UTC)

- 07-CUS-PAY-01 step 3 TBD resolved: the no-match row reads **"There are no payments matching your search."** (Payment #
  `99999999`, sub_retailer_1 Evolve). Drift: Payment # `QA-NOMATCH-99999` (the TC value) is **ignored** by the server
  (`PaymentNumber=QA-NOMATCH-99999` → `Success:true`, 231 payments), so the step as written does not reach the empty state.
  Needs a decision at triage / sync: suspected defect (a non-numeric Payment # silently returns everything) or a numeric
  TC value.
- 07-CUS-PAY-02 column types verified (customers.locators.md → "Automation-stage verification, CRUD pass").
- ENVIRONMENT — fresh MCP sign-in as `tech_user` (~09:42 UTC, twice, also after Sign out) landed on
  `/Account/SelectRetailer` "Select a Company" with an empty grid and the toast "An unexpected error occurred." instead of
  the CWC dashboard; `/Customers/CustomerList` redirected there too. Not retried further; the edit-page load sequence
  (whether contact fields arrive with the names) was therefore not probed. Check `npm run auth:force` before `/run-tests`.
