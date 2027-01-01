# Locators — Customers (`/Customers/Index`, `/Customers/CustomerList`, `/Customers/Edit/0?customerType=1`)   · verified 2026-12-14 via Playwright MCP · role: tech_user (Cake & Wedding Cottage); master_retailer, non_tech_user, sub_retailer_1 and unauthenticated sections below

Slice 7 (Customers), read-only. Nothing was saved: Grid Options toggles and Name Search Options were clicked and
reverted without **Save** (reload confirmed the saved state is unchanged); the Add form was opened and left with
**Cancel**. Two Export Grid CSVs were downloaded to the git-ignored `.playwright-mcp/output/` and deleted afterwards
(they contain customer data).

## Customers landing (`/Customers/Index`, tech_user)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Navbar entry | getByRole('navigation').getByRole('link', { name: 'Customers', exact: true }) | link "Customers" → `/Customers/Index` | unchanged (app-shell.locators.md) |
| Heading | getByRole('heading', { name: 'My Customers', level: 3 }) | heading "My Customers" [level=3] | document title "My Customers"; welcome text "Welcome to the Pomodo Customer Page! …" |
| Sub-module: Customer List | getByRole('link', { name: /^\W*Customer List\W*$/ }) | link "Customer List " → `/Customers/CustomerList` | trailing icon glyph in the name |
| Sub-module: Pending Shipment Invoices | getByRole('link', { name: /^\W*Pending Shipment Invoices/ }) | link "Pending Shipment Invoices (0) " → `/Customers/PendingInvoices` | **new since 2026-12-09**; name carries a live count "(0)" (`Customers/PendingShipmentStatusDataCount`) — never assert the count |
| Sub-module: Customer Payments | getByRole('link', { name: /^\W*Customer Payments\W*$/ }) | link "Customer Payments " → `/Customers/CustomerPayments` | **new** |
| Sub-module: Customer Statements | getByRole('link', { name: /^\W*Customer Statements\W*$/ }) | link "Customer Statements " → `/Customers/CustomerStatements` | **new** |
| Sub-module: Accounts Receivable Summary | getByRole('link', { name: /^\W*Accounts Receivable Summary\W*$/ }) | link "Accounts Receivable Summary " → `/Customers/AccountsReceivableSummary` | **new** (the old docs called it "AR Summary") |
| Sub-module: Auto Apply AR Credits | getByRole('link', { name: /^\W*Auto Apply AR Credits\W*$/ }) | link "Auto Apply AR Credits " → `/Customers/AutoApplyARCredits` | **new** |
| Sub-module list (scope) | page.getByRole('link', { name: /Customer List/ }).locator('..').getByRole('link') | generic container holding the 6 links | count = 6 at CWC; use for "exact list" assertions |
| Sidebar collapse | — | generic "" [cursor=pointer] (no name) | not a test target |

Direct-URL checks (HTTP via the signed-in session, 2026-12-14): all five new routes return 200 with their own title
(`Pending Shipment Invoices`, `Customer Payments`, `Customer Statements`, `Accounts Receivable Summary`,
`Auto Apply AR Credits`). `/Customers/AgeVerification` (not listed) returns 200 with title "Age Verification" and the text
"This module is not activated. Please call for more details!". `/Customers/NoSuchPage` → 404 yellow ASP.NET page (OBS-002).

## Customer List (`/Customers/CustomerList`, tech_user)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Customers', level: 3 }) | heading "Customers" [level=3] | document title "Customers" |
| Add | getByRole('link', { name: 'Add' }) | link " Add" → `/Customers/Edit/0?customerType=1` (in group "Click \"Add\" to create a new Customer") | a **link**, not a button |
| Filter group | getByRole('group', { name: 'Enter filter data then click "Search"' }) | group "Enter filter data then click \"Search\"" | scope every filter to this group |
| Account # | getByRole('textbox', { name: 'Account #' }) | textbox "Account #" | `#acct-number-filter`; partial + case-insensitive match |
| Company / name | getByRole('textbox', { name: /^Company or/ }) | textbox "Company or Last Name" (default) / "Company or First/Last Name" (after **First Name** is switched on) | **accessible name changes with the Name Search Options** (hidden "First/" span); use the regex. `#name-filter` |
| Phone Number | getByRole('textbox', { name: 'Phone Number' }) | textbox "Phone Number" | `type=tel`; literal substring match on the stored text (no digit normalisation, OBS-037) |
| Email | getByRole('textbox', { name: 'Email', exact: true }) | textbox "Email" | `type=email`, but no client validation on Search |
| Customer Since | getByRole('textbox', { name: 'Customer Since' }) | textbox "Customer Since" | bootstrap-datepicker. **Typed text is discarded** (fill + Tab → empty; pressSequentially → replaced by today). Pick a day in the calendar popup (`.datepicker` — month header "December 2026", « / », "Clear"). Filter = created **on or after** the date (OBS-034) |
| Address | getByRole('textbox', { name: 'Address' }) | textbox "Address" | `type=tel` (OBS-035); no CWC customer has an address, so unverifiable |
| Status | getByRole('combobox', { name: 'Status' }) | combobox "Status": Active [selected], Inactive, Both | default Active (691), Inactive (5), Both (696) on 2026-12-14 |
| Price Level | getByRole('combobox', { name: 'Price Level' }) | combobox "Price Level": All [selected], Base Price | sends `PriceLevelId` |
| Search | getByRole('button', { name: 'Search' }) | button " Search" | **Enter in a filter does not search** (OBS-038); double-click sends one request |
| Reset | getByRole('button', { name: 'Reset' }) | button " Reset" | clears every filter **and re-runs the search** (unfiltered list, current sort kept) |
| Export Grid | getByRole('button', { name: 'Export Grid' }) | button " Export Grid" | downloads `Customers-M_D_YYYY.csv`, month and day not zero-padded (seen `Customers-1_1_2027.csv`, 2027-01-01) (all rows of the current filter, visible columns, header row; header-only file for an empty result) |
| Name Search Options: Company Name | getByRole('button', { name: 'Company Name', exact: true }) | button " Company Name" | on by default (class `toggle-active`); state only in the class / icon — no aria-pressed |
| Name Search Options: First Name | getByRole('button', { name: 'First Name', exact: true }) | button "First Name" | **off** by default; switching it on renames the name filter to "Company or First/Last Name"; not persisted (no request, lost on reload) |
| Name Search Options: Last Name | getByRole('button', { name: 'Last Name', exact: true }) | button " Last Name" | on by default |
| Not present | — | — | **no State filter**, no "Created At Location" at CWC |

## Customer Search Grid Options (inline collapsible panel)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Toggle | getByRole('button', { name: 'Customer Search Grid Options' }) | button " Customer Search Grid Options " [expanded] | an `<a role=button>` inside an h4; collapsed on load |
| Options group | getByRole('group', { name: /^Default Options/ }) | group "Default Options (Click \"Save\" to remember the settings for future)" | |
| Column toggles | getByRole('group', { name: /^Default Options/ }).getByRole('button', { name: 'Show Phone Number' }) | buttons "Show Account Number", "Show Company Name", "Show First Name", "Show Last Name", "Show Customer Since", "Show Phone Number", "Show Email", "Show Price Level", "Show Loyalty Points" | 9 toggles at CWC. **No "Show State"** (server entity still has `ShowState:false`). On/off only in class `toggle-active`/`toggle-inactive`. A toggle shows/hides the column **immediately**; Save persists it |
| Save | getByRole('group', { name: /^Default Options/ }).getByRole('button', { name: 'Save' }) | button " Save" | persists (not clicked) |
| Saved state CWC 2026-12-14 | — | `Configuration/GetCustomerListGridShowHideOptions` | all on except **Show Price Level = off** |
| Name display choice | — | — | **not in Grid Options** — the Company/First/Last choice is the "Name Search Options" in the filter bar |

## Data grid (GRID-CUS-01)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Caption | getByText('Customer Search', { exact: true }) | generic "Customer Search" | |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Account #' }) }) | table | scope to this table (MiniProfiler renders tables too) |
| Sortable header | getByRole('columnheader', { name: 'Account #' }).getByRole('link') | columnheader "Account #" → link "Account #" (`#`) | sorted header's name gains a glyph ("Loyalty Points ") → substring match |
| Row account link | getByRole('row').getByRole('link', { name: '<account #>' }) | link "4108179651" → `/Customers/Edit/134681` | `target=_blank` (opens a new tab); row also `cursor=pointer` |
| Pager | getByRole('link', { name: '2', exact: true }) | links "1"…"5", "", "" | page size 10 |
| Range label | getByText(/^Showing \d+ - \d+ of \d+$/) | generic "Showing 1 - 10 of 691" | hidden for an empty result |
| Letter bar (top / bottom) | getByRole('navigation').filter({ has: page.getByRole('button', { name: '0-9' }) }).first().getByRole('button', { name: 'Q', exact: true }) | navigation → buttons "All", "0-9", "A"…"Z" (two identical bars) | filters by the **first letter of the display name** (Q → Sharon Queen); combines with the filters; both bars highlight the same letter |
| Empty (before search) | getByRole('cell', { name: 'Click search or select a letter to find the matching customers.' }) | cell "Click search or select a letter to find the matching customers." | grid does not load on open |
| Empty (no match) | getByRole('cell', { name: 'There are no customers matching your search.' }) | cell "There are no customers matching your search." | `QA-NOMATCH-99999`, letters X / 0-9 |
| Invalid-input toast | getByText('Input is not valid') | toast "×Input is not valid" | `<`/`>` in the name filter → `Success:false`; the grid **keeps the previous rows** (OBS-024 pattern); toast stays until closed |

### Grid sweep (REQ-GRID-001/002), tech_user CWC, 691 active customers

Default sort: **Company asc** (`PrimarySort=CompanyName`). Each sort = one `POST /Customers/CustomersData` (≈0.7–0.8 s).
Wait for that response, not for the header icon (the icon flips before the rows arrive — a stale read in the first pass).

| Column | Type | 1st click | 2nd click | Rows verified | Notes |
|---|---|---|---|---|---|
| Account # | text | asc (`0001112222, 1111111111, 1757154695169f …`) | desc (`ff2f4abb…, f05f05…, ee10c5…`) | both | alphanumeric text order |
| Company | text | asc (blanks first) | desc (`Princess Cakes, Montgonery County Govt, Harford County Public Schools, Cathy Crites`) | desc only | only 4 companies |
| First Name | text | asc (blanks, `Ada, Addy, Adele …`) | desc (`Zion, Zelda, Zakiyya …`) | both | case-insensitive |
| Last Name | text | asc (blanks first) | desc (`Zuromsky, Zekas, Zachary, Young, Yost, yon …`) | desc | case-insensitive |
| Customer Since | date | asc (`10/07/2020, 10/25/2023, 10/26/2023 …`) | desc (`03/10/2025 …`) | both | icon `fa-sort-amount-*` |
| Phone Number | text | asc (blanks) | desc (`4107464479 …, 410-513-4302`) | desc | hyphens ignored (REQ-GRID-001-c) |
| Email | text | asc | desc | icon-only | no customer has an e-mail (blank both ways) |
| Loyalty Points | number | asc (blanks) | desc (`342, 306, 300, 284 …`) | desc | icon `fa-sort-numeric-*` |
| Price Level | text | asc (blanks) | desc (`Base Price` ×10) | icon-only | hidden by saved Grid Options; shown temporarily for the probe |

Every column flipped asc → desc and the range kept "Showing 1 - 10 of 691". No non-sortable column.

## Add / Edit Customer (`/Customers/Edit/0?customerType=1`, tech_user) — opened, not saved

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Page | expect(page).toHaveTitle('Add/Edit Customer') | title "Add/Edit Customer" | no page heading; tab "Details" |
| Tab | getByRole('tab', { name: 'Details' }) | tab "Details" | only tab on a new customer |
| Account Details group | getByRole('group', { name: 'Account Details' }) | group "Account Details" | |
| Customer Type | getByRole('combobox', { name: 'Customer Type' }) | combobox "Customer Type" (option "Customer") | |
| Account Number (required) | getByRole('textbox', { name: 'Account Number*' }) | textbox "Account Number*" | `*` = required marker |
| Customer Since | — | textbox [disabled] "12/14/2026" (no name) | read-only, today's date; label not associated |
| Company Name | getByRole('textbox', { name: 'Company Name' }) | textbox "Company Name" | |
| First Name (required) | getByRole('textbox', { name: 'First Name*' }) | textbox "First Name*" | |
| Last Name (required) | getByRole('textbox', { name: 'Last Name*' }) | textbox "Last Name*" | |
| Sales Rep | getByRole('combobox', { name: 'Sales Rep' }) | combobox "Sales Rep" ("Choose Rep") | |
| Price Level | getByRole('combobox', { name: 'Price Level' }) | combobox "Price Level" ("Base Price" selected) | |
| Tax Exempt / Tax ID # | getByRole('button', { name: 'Tax Exempt' }) / getByRole('textbox', { name: 'Tax ID #' }) | button "Tax Exempt", textbox "Tax ID #" | toggle button |
| Active | getByRole('button', { name: 'Active' }) | button " Active" | toggle, on |
| Billing contact | getByRole('group', { name: 'Billing Contact Information' }).getByRole('textbox', { name: 'Address Line 1' }) | group "Billing Contact Information" → Attention, Address Line 1/2, City, State, Zip, Phone, Fax, Email | **same names in the Shipping group → always scope to the group** |
| Shipping contact | getByRole('group', { name: 'Shipping Contact Information' }) | group "Shipping Contact Information" (same 9 textboxes) + combobox "Shipping Carrier", "Shipping Method" | |
| Copy to Shipping | getByRole('button', { name: 'Copy to Shipping' }) | button "Copy to Shipping" | |
| Customer History | getByRole('group', { name: 'Customer History' }) | headings "Created On: December 14, 2026", "Updated On: …", "Created By:", "Updated By:", "Created At:" | |
| Save & Continue / Save / Cancel | getByRole('tabpanel').getByText('Save & Continue', { exact: true }) / getByRole('tabpanel').getByText('Save', { exact: true }) / getByRole('tabpanel').getByText('Cancel', { exact: true }) | generic "Save & Continue", generic "Save", generic "Cancel" [cursor=pointer] inside the (unnamed, only) tabpanel | **not buttons** (OBS-036); hint "Only Save to update, otherwise Cancel; Save & Continue to remain on page; Save will close the current page." **Healed 2026-12-14 (triage RUN-20261214T072956):** a page-wide `getByText('Cancel')` resolves to 7 elements; the other six belong to hidden modals (additional contact, add note, print address label, add contact detail, modify loyalty points, email report). Scope to `getByRole('tabpanel')`; MCP re-check ~07:41 UTC: 1 tabpanel, 1 visible match `<a class="btn btn-default" data-bind="click: goBackToList">` |
| Cancel result | expect(page).toHaveURL(/\/Customers\/CustomerList$/) | — | Cancel → Customer List, no prompt, nothing saved |

Existing customer: `/Customers/Edit/<id>` (e.g. `/Customers/Edit/22355`) — title "Add/Edit Customer", heading "Customer: … ()".
The page took ≈4 s server time (`Customers/Edit` 4029 ms in MiniProfiler).

## master_retailer (Distribu-HQ), ~06:29–06:33 UTC

### Landing (`/Customers/Index`)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'My Customers', level: 3 }) | heading "My Customers" [level=3] | user menu "Tech Support Distribu-HQ" |
| Sub-modules | getByRole('link', { name: /^\W*Prospect List\W*$/ }) etc. | links "Customer List " → `/Customers/CustomerList`, **"Prospect List " → `/Customers/ProspectList`**, "Customer Statements ", "Accounts Receivable Summary ", "Auto Apply AR Credits " | **five** links; no Pending Shipment Invoices, no Customer Payments; Prospect List is HQ-only |

Evidence: `screenshots/2026-12-14-cus-hq-landing-five-submodules.png`.

### Customer List (`/Customers/CustomerList`) — HQ differences

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Price Level | getByRole('combobox', { name: /^Price Level/ }) | combobox "Price Level State" | **name polluted**: the State `<label for>` also points at `#price-level-filter` |
| State | getByRole('combobox').filter({ has: page.getByRole('option', { name: 'WY', exact: true }) }) | combobox (no name) with options All, AK … WY | HQ-only. No accessible name and **the same `id="price-level-filter"` as Price Level** (duplicate id, CUS-D2). Filtered by an option instead of CSS |
| Created At Location | getByRole('combobox', { name: 'Created At Location' }) | combobox "Created At Location": Select Location [selected], dishq, dismn, diswh | options are company **codes**, not names. dishq 73, diswh 30, dismn 22 active customers (sum = 125) |
| Grid Options toggles | getByRole('group', { name: /^Default Options/ }).getByRole('button', { name: 'Show Location' }) | buttons Show Location, Show Account Number, Show Company Name, Show First Name, Show Last Name, **Show State**, Show Customer Since, Show Phone Number, Show Email, Show Price Level | 10 toggles; **no Show Loyalty Points**. Saved state: only Company, First Name, Last Name, Email on |
| Grid | same as CWC | columnheaders "Company", "First Name", "Last Name", "Email" | 125 active customers from Distribu-HQ, Distribu-Houston and Evolve |

Grid sweep HQ (default Company asc): Company 1st click **desc** (`Zeee Trading Inc., Whittco …`) → asc (`3B's Burgers and Beer, A thru Z …`);
First Name asc (blanks, `Aaniya, Alex …`) → desc (`Zeeshan, Xin Fei …`); Last Name asc (blanks) → desc (`Zuniga, Xu, Wiland …`);
Email icon-only (no e-mails). All flip; "Showing 1 - 10 of 125" unchanged. State `TX` → 85 rows all TX; `MD` → no-match message.
CUS-D1 reproduced at HQ: 20/20 embedded user objects carry a non-empty `PasswordHash`/`SecurityStamp`, 13/20 a `PointOfSalePassword`.

## sub_retailer_1 (Evolve), ~06:31–06:34 UTC

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Navbar entry | getByRole('navigation').getByRole('link', { name: 'Customers', exact: true }) | link "Customers" → `/Customers/Index` | present (SETUP-02 applied); navbar Home, Reports, Customers, Inventory, Orders, Configuration, Support; user menu "Tech Support Evolve" |
| Landing sub-modules | getByRole('link', { name: /^\W*Customer List\W*$/ }) … | links "Customer List ", "Prospect List ", "Customer Payments ", "Accounts Receivable Summary " | **four** links |
| Customer List filters | getByRole('textbox', { name: /^Company or/ }), 'Phone Number', 'Email', 'Address'; combobox 'Status', 'Price Level', 'Created At Location' | textbox "Company or Last Name", "Phone Number", "Email", "Address"; combobox "Status", "Price Level", "Created At Location" (Select Location, dishq, dismn, diswh) | **no Account #, no Customer Since, no State** filter |
| Grid Options toggles | getByRole('group', { name: /^Default Options/ }).getByRole('button', { name: 'Show Location' }) | Show Location, Show Company Name, Show First Name, Show Last Name, Show Phone Number, Show Email, Show Price Level | 7 toggles. Saved: Company, First Name, Last Name, Email on |
| Grid | same as CWC | columnheaders "Company", "First Name", "Last Name", "Email" (after Grid Options load) | **before `GetCustomerListGridShowHideOptions` returns, all 7 headers render** (Created At Location, Company, First Name, Last Name, Phone Number, Email, Price Level) — wait for that response before reading headers |

Evolve sees **125** active customers — the same set as Distribu-HQ: Created At Location dishq 73 / dismn 22 / diswh 30
(`RetailerId` 282 / 283 / 284). Sort: Company (default asc) → desc → asc, First Name and Last Name asc → desc; all flip.

## non_tech_user (Cake & Wedding Cottage), ~06:33–06:34 UTC

- Navbar identical to tech_user (Home, Reports, Customers, Inventory, Orders, Bumpbar, Configuration, Support); user menu "Cathy C Cake & Wedding Cottage".
- `/Customers/Index`: the same **six** sub-module links as tech_user.
- `/Customers/CustomerList`: same 8 filters, Add / Search / Reset / Export Grid, same 9 Grid Options toggles **with the same saved
  state** as tech_user (all on except Show Price Level) — consistent with company-wide Grid Options (Q-CUS-008, not proven).
- Also opens `/Configuration/CustomCustomerFields` and `/Configuration/AdditionalContactCustomRoles` (no denial).

## Other Customers sub-module grids (registered, not sort-swept)

| Grid | Route (role) | Locator | Snapshot / DOM evidence | Empty-state text | Notes |
|---|---|---|---|---|---|
| Prospects (GRID-CUS-02) | `/Customers/ProspectList` (sub_retailer_1; also listed for master_retailer) | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Company' }) }) | title/h3 "Prospects"; filters Company or First/Last Name, Phone Number, Email, Address, Status, Price Level, Created At Location; Add, Search, Reset, Export Grid; letter bar; headers Company, First Name, Last Name, Email (sort links) | before search: "Click search or select a letter to find the matching customers."; no match: "There are no customers matching your search." (says "customers" on the Prospects page) | same component and endpoint (`/Customers/CustomersData`) as Customer List; Evolve 10 prospects |
| Customer Payments (GRID-CUS-03) | `/Customers/CustomerPayments` (sub_retailer_1, non_tech_user) | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Payment #' }) }) | h3 "Customer Payments"; filters Customers : Selected 0, Payment Source, Payment #, Transaction #, Date Range, Payment Amount, Reference; Add, Select Customers, Search, Reset Filter, Export Grid; headers Account #, Customer, Payment Source, Payment #, Transaction #, Date, Payment Type, Payment Amount, Reference, (Evolve: Payment Location) — all sort links — plus 3 unnamed columns without links | "There are no payments in the system yet." (on load and after Search, CWC and Evolve) | `/Customers/GetAllCustomerPayments`; no payments in either company |
| Accounts Receivable Summary (GRID-CUS-04) | `/Customers/AccountsReceivableSummary` (sub_retailer_1) | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Total Balance' }) }) | title "Accounts Receivable Summary"; buttons Search, Reset, Only show customers with an AR balance, Use Customer Selection Pop Up, Export Grid, Print; headers Account #, Company, Billing First Name, Billing Last Name, Current Customer Payment Terms, Credit, Current, 1-30, 31-60, 61-90, 90+, Total Balance (all sort links) | before search: **"There are no customers in the system yet."** although Search then returns "Showing 1 - 10 of 39" (CUS-D4) | `/Customers/GetAccountsReceivableSummary` ≈2.9 s |

Customer Statements, Auto Apply AR Credits and Pending Shipment Invoices were checked by HTTP only (titles/headings);
their grids render client-side and were not opened live — they carry batch actions (Print/Email Statements, Apply AR
Credits, Move to Complete) and stay out of the read-only sweep until Q-CUS-015 is answered.

## Customer-related Configuration grids (GRID-CFG-04, GRID-CFG-05), non_tech_user CWC

| Grid | Route | Locator | Evidence | Empty-state text | Notes |
|---|---|---|---|---|---|
| Additional Contact Custom Roles | `/Configuration/AdditionalContactCustomRoles` | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Role Name' }) }) | title/h2 "Additional Contact Custom Roles"; filters Role Name (text), Status (select); Search, Reset, Add New Contact Custom Role; headers Role Name, Status (sort links) | "There are no custom roles in the system yet." (on load and after Search) | `/Customers/GetAdditionalContactCustomRolesGridData`; no roles at CWC → sort unverifiable |
| Custom Fields for Customer | `/Configuration/CustomCustomerFields` | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'FieldType' }) }) | heading "Custom Fields for Customer" (title "Configuration"); Add Field; headers Name, FieldType, Display Order, Caption, Description, Active (sort links) | "There are no custom fields yet." | no fields at CWC → sort unverifiable; no Search button |

## Reusable components seen
- Navbar (tech_user CWC, 2026-12-14): Home, Reports, Customers, Inventory, Orders, **Bumpbar** (`/Bumpbar/ShippingBumpBar`), Configuration, Support, user menu "Tech Support Cake & Wedding Cottage". No Orders dropdown / Virtual Terminal entry today (owned by HOME; noted only).
- Customers sidebar with the 6 sub-module links on every Customers page.
- MiniProfiler panel top-left on every page (OBS-003) — covers the start of the sidebar labels; console error = HTTP 500 from `mini-profiler-resources/results` only.
- Filter group / Grid Options / letter bar / pager follow the Inventory Products pattern (`inventory-products.locators.md`).

## Automation-stage verification (2026-12-14, ~06:56 UTC, tech_user CWC, read-only)

Verified via Playwright MCP by `/write-automation` for locators the specs need that were not recorded above.

| Element | Recommended Playwright locator | Snapshot / DOM evidence | Notes |
|---|---|---|---|
| Search (Customer List) | getByRole('button', { name: /^\W*Search\W*$/ }) (glyphName) | button " Search" | a bare `{ name: 'Search' }` is ambiguous: it also matches button " Customer Search Grid Options " (strict-mode violation seen) |
| Filter-group buttons | getByRole('group', { name: 'Enter filter data then click "Search"' }).getByRole('button') | Search, Reset, Export Grid, Company Name, First Name, Last Name | the Name Search Options buttons sit inside the filter group, after Export Grid |
| Letter bar selected letter | LetterBarComponent.button('S') → class `active` | `<button class="btn navbar-default active">S</button>` in **both** bars; unselected `btn navbar-default` | no aria-pressed / aria-current; state only in the class. Buttons are `disabled` while a grid request runs. Bottom bar = the second navigation (`.last()`) |
| Invalid-input toast | getByRole('alert').getByText('Input is not valid') | `#toast-container[role=alert]` → `.toast.toast-error` → div "Input is not valid" | toastr; fades out after the close click (assert `toBeHidden`) |
| Toast close | getByRole('alert').getByRole('button', { name: '×' }) | button "×" (`toast-close-button`) | |
| Filter tab order | — | Account # → Company or Last Name → Phone Number → Email → Customer Since → Address → Status → Price Level → Search → Reset → Export Grid → Company Name (Name Search Options) | matches 02-CUS-FLT-15 |
| Customer Since calendar | DatePickerComponent (visible table with columnheader "«") | columnheaders «, "December 2026", », Su…Sa, "Clear"; day "1" and "30" each appear twice (previous / next month) | same bootstrap-datepicker as Inventory; a day ≤ 12 duplicate is in the next month (first cell = current month), a day ≥ 23 duplicate is in the previous month (last cell = current month) |
| Customer Payments heading | getByRole('heading', { name: 'Customer Payments', level: 3 }) | heading "Customer Payments" [level=3] | filter group "Enter filter data then click \"Search\"" → button " Search", " Reset Filter", " Export Grid"; button " Customer Payments Grid Options "; caption "Customer Payments"; 3 unnamed trailing columnheaders |
| Accounts Receivable Summary heading | getByRole('heading', { name: 'Accounts Receivable Summary', level: 3 }) | heading "Accounts Receivable Summary" [level=3] | filter group with textboxes Account Number, Company Name, First Name, Last Name, combobox Payment Terms, 6 unnamed comparator comboboxes + spinbuttons (Total Balance defaults to ">"); buttons " Search", " Reset", " Only show customers with an AR balance", "Use Customer Selection Pop Up"; button " Accounts Receivable Summary Grid Options "; default sort icon on **Company** |
| Additional Contact Custom Roles heading | getByRole('heading', { name: 'Additional Contact Custom Roles', level: 3 }) | heading [level=3] (not h2) | filter group: textbox "Role Name", combobox "Status", button " Search", " Reset"; Configuration accordion sidebar (Customer Control expanded) |
| Custom Fields for Customer heading | getByRole('heading', { name: 'Custom Fields for Customer', level: 3 }) | heading [level=3]; "Add Field" is a generic (no role); caption "Customer Search"; default sort icon on Display Order | title "Configuration" |
| Customers landing sub-module container | getByRole('link', { name: /Customer List/ }).locator('..').getByRole('link') | generic (no role) holding the 6 links | the container has no role or name; CSS parent step justified in code |

Master Retailer (Distribu-HQ), ~07:00 UTC, read-only (Grid Options toggled **without Save**; reload confirmed the saved
state Company / First Name / Last Name / Email is unchanged):

| Element | Recommended Playwright locator | Snapshot / DOM evidence | Notes |
|---|---|---|---|
| Grid Options toggle timing | expand, then wait until the panel stops animating | first clicks on "Show State" / "Show Location" right after expanding were **ignored** (classes stayed `toggle-inactive`); the same clicks after the panel had opened worked | Bootstrap `collapsing` transition, as in the Configuration accordion; verify the class after each click |
| Location column | grid column "Created At Location" | header "Created At Location" (first column) after **Show Location** | values are company **codes**: `dishq`, `dismn`, `diswh` |
| State column | grid column "State" | header "State" after **Show State** | values are state codes, e.g. `TX` (State = TX search → "Showing 1 - 10 of 85", every visible row TX) |
| Prospect List requests | — | on open: `POST /Configuration/GetCustomerListGridShowHideOptions` (same as Customer List); Search: `POST /Customers/CustomersData` | Distribu-HQ prospects: "Showing 1 - 10 of 10", headers Company, First Name, Last Name, Email |
| Price Level column (CWC) | grid column "Price Level" | shown immediately by **Show Price Level** (saved off) | values "Base Price" or blank (exploration sweep) |
| Grid Options applied | getByRole('group', { name: /^Default Options/, includeHidden: true }).getByRole('button', { includeHidden: true }) → at least one class `toggle-active` | MCP 2026-12-14 ~07:40 UTC (tech_user CWC), sampled every 250 ms after load: `0/10` active … then `8/10` | Added at triage RUN-20261214T072956. The page first renders **all** columns (CWC: + Price Level; Evolve Prospects: + Created At Location, Phone Number, Price Level) and applies the saved options only when `GetCustomFieldsForCustomerGrid`, `GetCustomerListGridShowHideOptions` and `GetCustomFieldsForCustomerSearch` have all finished (`$.when`), > 5 s under parallel load. Export Grid clicked before that sends empty `Show…=` flags → a CSV with no header. `CustomerSearchPage.expectLoaded()` waits for this condition. Saved options unchanged (reload: `ShowCustomerPriceLevel:false`); a toggle without Save, with or without a following Search, is **not** persisted |

## States captured
- before search: "Click search or select a letter to find the matching customers."
- no match: "There are no customers matching your search." (no range label, no pager)
- rejected input: toast "Input is not valid", previous rows kept.
- after F5: filters cleared, grid back to the before-search text; saved Grid Options unchanged.
- unauthenticated `/Customers/Index` → `/Account/Login?ReturnUrl=%2FCustomers%2FIndex`.

## CRUD exploration 2026-12-14 (tech_user CWC, ~08:02 UTC onward, user-approved isolated `QA-AUTO-` data)

Data-changing pass, approved by the user for this dedicated QA environment. Every record is `QA-AUTO-` prefixed and
cleaned up at the end (see "Cleanup" below). Baseline before the run: Account # `QA-AUTO`, Status **Both** → 0 rows.

### Add form (`/Customers/Edit/0?customerType=1`)

| Element | Recommended Playwright locator | Snapshot / DOM evidence | Notes |
|---|---|---|---|
| Form ready | getByRole('group', { name: 'Billing Contact Information' }).getByRole('textbox', { name: 'Address Line 1' }) visible | the two contact groups render their 9 textboxes **after** the Account Details group (≈3–7 s: `Configuration/GetPriceLevels`, `Retailer/GetEmployeeList`, `Configuration/GetPaymentTerms` …); Price Level first shows "Choose Price Level", then "Base Price" | wait for this before filling, otherwise the contact fields do not exist yet |
| Save & Continue | getByRole('tabpanel').locator('a').filter({ hasText: /^Save & Continue$/ }) | generic "Save & Continue" [cursor=pointer] = `<a class="btn btn-default" data-bind="click: SaveBasicDetailsAndContinue">` (no href → no link role) | **`getByRole('tabpanel').getByText('Save & Continue', { exact: true })` is ambiguous (2 matches)**: the hint line contains `<b>Save & Continue</b>`. CSS `a` step justified: the control has no role |
| Save | getByRole('tabpanel').locator('a').filter({ hasText: /^Save$/ }) | generic "Save" [cursor=pointer] | **`getByText('Save', { exact: true })` → 3 matches** (hint has `<b>Save</b>` twice) |
| Cancel | getByRole('tabpanel').getByText('Cancel', { exact: true }) | generic "Cancel" | 1 match (hint reads "Cancel;"), unchanged from the read-only map |
| Account Number | getByRole('textbox', { name: 'Account Number*' }) | textbox "Account Number*" `#basic-account-number` | **`maxlength=14`** (`attr: { maxlength: AccountNumberLength }`) → `QA-AUTO-<timestamp>` does not fit; use ≤ 14 chars (e.g. `QA-AUTO-E1`, `QA-AUTO-<6 digits>`) |
| Max lengths (DOM) | — | Company / First / Last Name 100; Tax ID # 50; Attention, Address Line 1/2, City 256; **State 2**; Zip 10 (`type=tel`); Phone / Fax 128 (`type=tel`); Email 128 (`type=email`) | no HTML `required` on the name fields; Address Line 1/2, City, State, Zip carry `required` but have no `*` and are not enforced |
| Validation toast | getByRole('alert').getByText('Account number is required.') | alert → button "×" + generic "Account number is required." | **server-side only** (`POST /Customers/SaveCustomer` → `{"Success":false,"Messages":["Account number is required."]}`), no inline field errors, one message at a time |
| Success toast (update) | getByRole('alert').getByText('Successfully updated customer.') | alert "× Successfully updated customer." | shown after **Save & Continue** on an existing customer |

Save behaviour:
- Empty form → **Save** → toast "Account number is required.", stays on `/Customers/Edit/0?customerType=1`.
- Account Number + First Name, **Last Name empty** → **Save & Continue** → **saved** (`SaveCustomer` 200, ≈15 s), redirect to
  `/Customers/Edit/<newId>` (here 134700). Last Name\* is **not enforced** (suspected defect CUS-D5). No toast survived the redirect.
- Existing customer → **Save & Continue** → stays on `/Customers/Edit/<id>`, toast "Successfully updated customer.".
- Existing customer → **Save** → redirect to `/Customers/CustomerList` (no toast, grid in the before-search state).

### Existing customer (`/Customers/Edit/<id>`)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Customer: QA-AUTO-F (QA-AUTO-E1)', level: 2 }) | heading "Customer: QA-AUTO-F (QA-AUTO-E1)" [level=2] | format `Customer: <First Last or name> (<Account #>)` |
| Tabs | getByRole('tab', { name: 'Custom Fields' }) … | tabs Details, Custom Fields, Order History, Invoice History, Transfer History, Statements, Account Receivable, Loyalty, Notes | 9 tabs on a saved customer (1 on a new one) |
| Account Number (locked) | getByRole('textbox', { name: /^Account Number\*/ }) | textbox "Account Number*   " [disabled] + button "" (unlock) + hints "Only visible to Tech Users", "Only applicable when editing", "Visibility is configurable per user, so may vary" | name has trailing icon spaces → regex; the request flag `updateAccountNumber=false` |
| Customer History | getByRole('heading', { name: 'Created By: Tech Support', level: 5 }) | headings "Created By: Tech Support", "Updated By: Tech Support", "Created At: Cake & Wedding Cottage" | |
| Contact values loaded | expect(billing.getByRole('textbox', { name: 'Email' })).toHaveValue(...) | after reload the saved Phone / Email were **empty for ≈2 s after "Address Line 1" was visible**, then filled | assert with a web-first `toHaveValue`, never read `inputValue()` right after the textbox appears |
| Delete | — | **no Delete control** on the Details tab (snapshot: only Copy to Shipping, Email Customer, Print Address Label, Tax Exempt, Active, unlock, Save & Continue / Save / Cancel) | cleanup = Active toggle (see below) |

### Customer List with the created record

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Row link | getByRole('row').getByRole('link', { name: 'QA-AUTO-E1' }) | row → link "QA-AUTO-E1" (/Customers/Edit/134700), cells "QA-AUTO-Co", "QA-AUTO-F", "QA-AUTO-L", "12/14/2026", "4105550123", "qa-auto-e1@example.com", (empty Loyalty) | range "Showing 1 - 1 of 1", pager link "1" |
| Email filter | getByRole('textbox', { name: 'Email', exact: true }) | — | **case-insensitive substring** of the Billing e-mail: `qa-auto-e1@example.com`, `QA-AUTO-E1@EXAMPLE.COM`, `qa-auto-e1`, `example.com`, `auto-e1@exa` → 1 row; `qa-auto-zz@example.com` → "There are no customers matching your search." |
| Address filter | getByRole('textbox', { name: 'Address' }) | — | **case-insensitive substring of Address Line 1 only**: `QA-AUTO 1 Test Street`, `Test Street`, `qa-auto 1 test` → 1 row; City `QA-AUTO-City`, Zip `21201`, State `MD` → 0 rows. Email + Address combine with AND |
| First empty search | — | a **first** Search after page load that returns 0 rows keeps "Click search or select a letter to find the matching customers."; "There are no customers matching your search." appears only after a search that had rows | suspected defect CUS-D8 (REQ-GRID-002 wrong reason) |

### More validation, duplicate, long name

| Case | Input | Result (server `SaveCustomer` + toast) |
|---|---|---|
| Empty form | all empty | `Success:false` → toast **"Account number is required."** |
| Names empty | Account Number `QA-AUTO-E2`, Company / First / Last empty | `Success:false` → toast **"You must enter at least company name or customer first/last name."** (the real rule: Company **or** First/Last; the `*` on First Name / Last Name overstates it, CUS-D5) |
| Last Name empty | Account `QA-AUTO-E1` + First Name | **saved** (id 134700) |
| Duplicate Account Number | `QA-AUTO-E1` again (+ First, Last) | `Success:false` → toast **"Account numbers must be unique."**, stays on `/Customers/Edit/0?customerType=1` (case variant not probed: it would need a non-`QA-AUTO-` spelling) |
| Invalid e-mail | Billing Email `not-an-email` on an existing customer | **saved**, toast "Successfully updated customer." (no client or server e-mail validation, CUS-D6) |
| Letters in phone | Billing Phone `abcxyz` | typed as-is (no mask) and **saved** (CUS-D7); `4105550123` typed with the keyboard stays unformatted |
| Long names | 120 chars typed into Company Name / Last Name | `maxlength=100` truncates to 100 on input; saved (id 134701) |

### Edit / Cancel / Deactivate

| Element | Recommended Playwright locator | Snapshot / DOM evidence | Notes |
|---|---|---|---|
| Data loaded (edit) | expect(page.getByRole('textbox', { name: 'Company Name' })).toHaveValue('QA-AUTO-Co') | textbox "Company Name": QA-AUTO-Co | the textboxes are visible ≈60 ms after navigation but the record values arrive ≈1.4–4 s later. Edits typed before that are **overwritten**: wait for a known value first |
| Cancel on edit | getByRole('tabpanel').getByText('Cancel', { exact: true }) | — | no unsaved-changes prompt, no `SaveCustomer` request, → `/Customers/CustomerList`; reload shows the old values (Phone `4105550123`, Company `QA-AUTO-Co`) |
| Active toggle | getByRole('group', { name: 'Account Details' }).getByRole('button', { name: /Active$/ }) | on: button " Active" (check glyph), class `active toggle-active`; off: button "Active" (other glyph), class `toggle-inactive` | `data-bind="toggle: Customer.Active, disable: !IsFromCustomerScreen()"`; state only in the class/glyph (no aria-pressed); the text stays "Active" in both states. No confirmation dialog. Takes effect only after Save / Save & Continue (`customer[Active]=false`) → toast "Successfully updated customer." |
| Delete | — | none: no Delete control in the Details tab, the grid row or the DOM (search for delete/remove/deactivate/archive) | Q-CUS-002: cleanup = **deactivate** |
| Inactive in the grid | Status combobox → Inactive / Both | row has class `clickable`, same colours as active rows; no Status column | Active → "There are no customers matching your search."; Inactive / Both → the 2 rows |

### Long name in the grid (01-CUS-LST-12)

Record 134701 (`QA-AUTO-E2`): Company = 100 chars with no spaces, Last Name = 100 chars with spaces.
- Grid: the company cell grows to 752 px (`white-space: normal`, `overflow-wrap: normal`, no truncation). The table is
  1320 px wide inside a 1045 px container, so it **overflows the "Customer Search" panel** to the right edge of the
  viewport. Last Name is squeezed to 63 px and wraps one word per line (row 396 px tall)
  (`screenshots/2026-12-14-cus-crud-long-name-grid.png`).
- Edit page heading "Customer: QA-AUTO-LongCompany… (QA-AUTO-E2)" (h2) overflows its box (scrollWidth 1578 vs 1046)
  and is **clipped** at the viewport edge with no horizontal scroll (`screenshots/2026-12-14-cus-crud-long-name-edit-heading.png`).
- The heading uses **Company Name** when present, otherwise First (+ Last) Name.

### Errors seen

Console: only `mini-profiler-resources/results` HTTP 500 (OBS-003). Network: no 4xx/5xx on app endpoints; a few
`net::ERR_ABORTED` were caused by navigating away mid-load. The first create (`SaveCustomer`) took **15.3 s**.

### Cleanup (verified 2026-12-14 ~08:12 UTC)

| Id | Account # | Created | Final state |
|---|---|---|---|
| 134700 | QA-AUTO-E1 | Add form (Save & Continue), then edited: Company QA-AUTO-Co, First QA-AUTO-F, Last QA-AUTO-L, Billing Address Line 1 "QA-AUTO 1 Test Street", City QA-AUTO-City, State MD, Zip 21201, Phone 4105550123, Email qa-auto-e1@example.com | **Inactive** |
| 134701 | QA-AUTO-E2 | Add form (long Company / Last Name, First QA-AUTO-F) | **Inactive** |

Customer List, Account # `QA-AUTO`: Status **Both** → 2 rows (both `Active=false`), **Inactive** → 2, **Active** → 0
(`screenshots/2026-12-14-cus-crud-cleanup-inactive-both.png`). Delete is not available, so the rows stay as Inactive
records. Later runs must create **new** Account Numbers (the old ones stay taken: "Account numbers must be unique.").

## Automation-stage verification, CRUD pass (2026-12-14 ~09:35 UTC, sub_retailer_1 Evolve, read-only)

Verified via Playwright MCP by `/write-automation` for 07-CUS-PAY-01 step 3 (TBD) and 07-CUS-PAY-02 (column types).

| Element | Recommended Playwright locator | Snapshot / network evidence | Notes |
|---|---|---|---|
| Payment # filter | getByRole('group', { name: 'Enter filter data then click "Search"' }).getByRole('textbox', { name: 'Payment #' }) | textbox "Payment #" (plain text input) | other textboxes: "Transaction #"; combobox "Payment Source" (Cloud, POS) |
| No-match row | getByRole('cell', { name: 'There are no payments matching your search.' }) | cell "There are no payments matching your search." after Payment # `99999999` + Search | the on-open text "There are no payments in the system yet." is BUG-DRAFT-013 |
| Non-numeric Payment # | — | Payment # `QA-NOMATCH-99999` + Search → `POST /Customers/GetAllCustomerPayments` with `PaymentNumber=QA-NOMATCH-99999` → `Success:true`, `TotalCount` 231 ("Showing 1 - 10 of 231") | **the server ignores a non-numeric Payment #** and returns every payment; only a numeric value that matches nothing gives the no-match row. Finding for triage / sync (07-CUS-PAY-01 step 3 types `QA-NOMATCH-99999`) |
| Sortable header (sorted) | getByRole('columnheader', { name: /^Payment #/ }) | the sorted header's name gains a glyph ("Payment # ") → exact names fail after a sort | DataGridComponent reads headers by cleaned caption |
| Default sort | — | `PrimarySort=Date&PrimarySortAscending=false` on Search; Date icon `fa-sort-amount-desc` | |

Sort sweep GRID-CUS-03 (231 payments, each click = one `GetAllCustomerPayments`, ≈0.5 s): every column flips.

| Column | Type | 1st click | 2nd click | Rows verified |
|---|---|---|---|---|
| Account # | text | desc (`SWC8388 …, RS9895`) | asc (`2259297780, 2814933334 …`) | both |
| Customer | text | asc (`3B's Burgers and Beer` ×10) | desc (`Supplies by Nitelite …, Sun's Wholesale Club`) | desc |
| Payment Source | text | asc | desc | icon-only (`Cloud` only) |
| Payment # | number | asc (`1` ×10) | desc (`65, 64, 63, 62, 59 …`) | desc |
| Transaction # | text | asc | desc | icon-only (all blank) |
| Date | date | asc (`02/17/2022 …`) | desc (`09/27/2023 …`) | both |
| Payment Type | text | asc (`Check` ×10) | desc (`Prepaid, Debit Created, Credit Created …`) | desc |
| Payment Amount | number | asc (`($92.00), ($70.97) …`) | desc (`$18,018.00, $17,734.63 …`) | both (accounting negatives) |
| Reference | text | asc (blanks) | desc (`WePay 6/18/23 … Credit card fees`, `WePay 6/18/23 … CC fees`, `We Pay Write off …`) | desc (case-insensitive) |
| Payment Location | text | asc (`Distribu-Houston` ×10) | desc (`Evolve` ×10) | both |

### Layout measurements (01-CUS-LST-12, 01-CUS-LST-15)

| Measurement | How | Notes |
|---|---|---|
| Grid wider than its container | the GRID-CUS-01 table's `getBoundingClientRect().width` vs its parent element's `clientWidth` | exploration: 1320 px vs 1045 px |
| Page horizontal overflow | `document.documentElement.scrollWidth` vs `clientWidth` | |
| Last Name squeezed | number of rendered lines of the Last Name cell text (distinct `Range.getClientRects()` tops) vs its number of words | exploration: one word per line |
| Edit heading clipped | getByRole('heading', { name: /^Customer: /, level: 2 }) → `scrollWidth` vs `clientWidth` | exploration: 1578 vs 1046 |

## Behaviour update 2026-12-29 (DOM probes, no new locators)
- `sub_retailer_1` (Evolve) and `master_retailer` (HQ) see a "Created At Location" select (dishq / dismn / diswh); HQ customers are listed for Evolve.
- The Evolve filter panel has no Account #, Customer Since or State field.

## Pending Shipment Invoices (`/Customers/PendingInvoices`, tech_user CWC) · verified 2027-01-01 via Playwright MCP (read-only)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: /^Pending Shipment Invoices/, level: 3 }) | heading "Pending Shipment Invoices Status Info" [level=3] | includes the "Status Info" help link; page title "Pending Shipment Invoices" |
| Grid | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Auto Tender Method' }) }) | table, 12 named columnheaders + 2 unnamed | loaded by `/Bumpbar/ShippingBumpbarData` |
| Empty state | grid.getByRole('cell', { name: 'There are no shipments in this queue.' }) | cell | GRID-CUS-07 |
| Select All | getByText('Select All', { exact: true }) | generic " Select All" | `<a>` without href: no role |
| Move to Complete | getByText('Move to Complete', { exact: true }) | generic "Move to Complete" | `<a>` without href. Client-side warning with nothing selected; otherwise `POST /Bumpbar/MarkShipmentsComplete` |
| Nothing-selected toast | getByRole('alert').getByText('No shipments selected') | alert → generic "No shipments selected" | no request sent |
| Run Auto E-mail | — | generic "Run Auto E-mail" | e-mails customers: **never click** |

## Auto Apply AR Credits and Customer Statements · automation-stage verification 2027-01-01 (aria snapshot of the live page, saved role session; nothing saved)

Roles: `master_retailer` (Distribu-HQ) and `tech_user` (CWC). Apply, Print Statements and Email Statements were not clicked.

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Headings | getByRole('heading', { name: 'Auto Apply AR Credits', level: 3 }) / { name: 'Customer Statements', level: 3 } | heading [level=3] | title = heading |
| Search (both) | getByRole('group', { name: 'Enter filter data then click "Search"' }).getByRole('button', { name: glyphName('Search') }) | button " Search" | `POST /Customers/GetCustomersForAutoApplyARCredits` / `POST /Customers/GetCustomerStatements` |
| Uncheck all (Auto Apply) | getByRole('button', { name: /^Uncheck All/ }) | button "Uncheck All Customeres" | BUG-047 |
| Grid (Auto Apply) | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Total Credits' }) }) | 8 named headers | before Search: cell "There are no customers in the system yet." (BUG-046); HQ Search: "Showing 1 - 5 of 5" |
| Grid (Statements) | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Total Due' }) }) | 7 headers | before Search: cell "There are no customers statements yet."; HQ Search: "Showing 1 - 5 of 5" |
