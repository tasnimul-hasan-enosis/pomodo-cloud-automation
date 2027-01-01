# Locators — Configuration: index, accordion side list and sub-pages  (`/Configuration/Index`, `/Configuration/Locations`, `/Configuration/CustomerLoyaltyConfiguration`, `/Configuration/R2RCopyProducts`, `/Configuration/BumpbarConfigure`, `/Configuration/TechUserOptions`, `/Configuration/ProductImport`)   · verified 2026-12-11 via Playwright MCP · role: tech_user (other roles: sections below)

Exploration for `qa/test-cases/configuration.test-cases.md` (2026-12-11, ~05:27–05:33 UTC). Read-only: filters typed and
**Search**/**Reset** clicked, the **Update Company** dialog opened and closed, tabs clicked, one toggle (**Enable Generic
Upload**, PO Import tab) clicked and then discarded with **Cancel** / by navigating away (verified unchanged after reload).
Nothing was saved, imported or copied. Complements `retailer-module-pages.locators.md` (accordion pattern) and
`hq-sub-retailer-controls.locators.md` (Distribu-HQ pages).

## Configuration index (`/Configuration/Index`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('Pomodo Configuration') | Page Title: Pomodo Configuration | |
| Heading | getByRole('heading', { name: 'Pomodo Configuration', level: 3 }) | heading "Pomodo Configuration" [level=3] | followed by the "Welcome to the Pomodo Configuration Page! …" paragraph |
| Side list root | getByRole('tablist').filter({ has: page.getByRole('heading', { level: 4 }) }) | tablist → generic → tab → heading [level=4] → button | same element on every Configuration sub-page |
| Section header | sideList.getByRole('heading', { level: 4 }).getByRole('button', { name: /^\W*Company Control\W*$/ }) | button " Company Control " | names carry private-use icon glyphs → anchored RegExp with `\W*`. Escape `/` and `&` are fine; `Order/Sales Control` needs `\/` inside a RegExp literal |
| Tech Control header | sideList.getByRole('heading', { level: 4 }).getByRole('button', { name: /^\W*Tech Control\W*$/ }) | button " Tech Control  " → generic "Only visible to Tech Users" | the generic's name is a tooltip; it is part of the button's text content only as a glyph |
| Section expanded state | expect(sectionHeader).toHaveAttribute('aria-expanded', 'true' \| 'false') | button … [expanded] | DOM is `<a role="button" data-toggle="collapse">` inside `h4`; all 9 carry `aria-expanded="false"` on load; **all 9 carry `aria-controls="collapseOne"`** although the panels have ids `company-control`, `user-control`, `report-and-receipt-control`, `order-sales-control`, `customer-control`, `product-control`, `shipping-control`, `desktop-pos`, `tech-control` (OBS-022) |
| Section links | sideList.getByRole('tabpanel').getByRole('link', { name: /^\W*Users\W*$/ }) | tabpanel → link "Users " → `/Configuration/Employees` | link names end with a glyph; Tech Control links end with "  " (tooltip glyph) |
| Tech-only marker on links | link.getByTitle('Only visible to Tech Users') — not needed for tests | generic "Only visible to Tech Users" inside each Tech Control link | **R2R Copy Products has no such marker** although it is tech-only (11-CFG-VIS-02) |

### Section → link → route map (tech_user, CWC — 46 links, matches the requirement brief; Q-CFG-003 "53" is not confirmed)

| Section | Link name (snapshot) → route |
|---|---|
| Company Control | Your Pomodo Account Details → `/Configuration/Locations`; Company Details → `/Configuration/Details`; Tax Groups → `/Configuration/TaxGroups`; Payment Types & Credit Cards → `/Configuration/TenderTypes`; Accounting → `/Configuration/Accounting` |
| User Control | Users → `/Configuration/Employees`; Custom Data Employees → `/Configuration/CustomEmployeeFields` |
| Report & Receipt Control | Receipt Control → `/Configuration/Receipts`; Report Control → `/Configuration/Reports` |
| Order/Sales Control | Order Custom Data → `/Configuration/CustomOrderFields`; Order Entry → `/Configuration/Orders`; Auto Process → `/Configuration/AutoProcess`; Cloud POS → `/Configuration/CloudPos` |
| Customer Control | Customer Custom Data → `/Configuration/CustomCustomerFields`; Additional Contact Custom Roles → `/Configuration/AdditionalContactCustomRoles`; Customer Portal → `/Configuration/CustomerPortal`; Recurring Billing → `/Configuration/RecurringBilling`; Additional Customer Config Options → `/Configuration/AdditionalCustomerConfiguration`; Customer Wizards → `/Configuration/CustomerWizards`; Customer Loyalty → `/Configuration/CustomerLoyaltyConfiguration` |
| Product & Inventory Control | Products Custom Data → `/Configuration/CustomProductFields`; Price Levels → `/Configuration/PriceLevels`; Additional Product Config Options → `/Configuration/Products`; Markups → `/Configuration/Markups`; Purchase Order Stages → `/Configuration/PurchaseOrderStages`; Custom Transfer References → `/Configuration/TransferStages`; Package Types → `/Configuration/PackageTypes`; Product Low Stock Email Notification → `/Configuration/ProductEmailNotification`; Physical Inventory → `/Configuration/PhysicalInventories`; Product Quick Add Config → `/Configuration/ProductQuickAdd`; Unit of Measure → `/Configuration/UnitOfMeasure`; Product Wizards → `/Configuration/ProductWizards`; Discount Pricing → `/Configuration/DiscountPricing`; R2R Copy Products → `/Configuration/R2RCopyProducts` |
| Shipping & Delivery Control | Shipping Configuration → `/Configuration/Shipping`; Bumpbar Configuration → `/Configuration/BumpbarConfigure`; Shipping Carriers & Methods → `/Configuration/ShippingCarriers` |
| Pomodo POS Control | POS Registers & Sync Options → `/Configuration/PosStations`; POS Register Options → `/Configuration/DesktopPosOptions`; POS Home Screen → `/Configuration/PosHomeScreen` |
| Tech Control | Tech User Config Options → `/Configuration/TechUserOptions`; Product Import → `/Configuration/ProductImport`; Product Pricing Import → `/Configuration/ProductPricingImport`; Product Markup Import → `/Configuration/ProductMarkupImport`; Vendor Import → `/Configuration/VendorImport`; Customer Import → `/Configuration/CustomerImport` (answers Q-CFG-005 routes) |

### Link smoke (01-CFG-PAG-09 / 01-CFG-PAG-10) — every link opened by URL, tech_user, 2026-12-11 ~05:30 UTC
All 46 returned HTTP 200, no ASP.NET error page, no "An unexpected error occurred." text after `load`. Slowest: Tax Groups
3.6 s, Accounting 2.2 s, Order Entry 1.7 s, Custom Data Employees 1.1 s; the rest < 0.75 s.

Page title / first heading per link (for 01-CFG-PAG-10 assertions):

| Link | Page title | Heading (level) |
|---|---|---|
| Your Pomodo Account Details | Your Pomodo Account Details | "Your Pomodo Account Details" (h3) |
| Company Details | Cake & Wedding Cottage | "Cake & Wedding Cottage" (h3) — company name |
| Users | Users | "Users" (h3) |
| Custom Data Employees | Custom Data: Users | "Custom Data Users" (h2) |
| Order Custom Data / Customer Custom Data / Products Custom Data | **Configuration** (generic) | "Custom Fields for Order" / "… for Customer" / "… for Product" (h3) — OBS-023 |
| Cloud POS | Cloud POS | "Cloud Pos" (h2) |
| Customer Portal / Recurring Billing / Physical Inventory / Shipping Configuration | same as link (Shipping → "Shipping") | h2, not h3 |
| Additional Customer Config Options | Customer Configuration | "Customer Configuration" (h3) |
| Additional Product Config Options | Product Configuration | "Product Configuration" (h3) |
| Markups | Markups from Cost | "Markups from Cost" (h3) |
| Product Quick Add Config | Product Quick Add | "Product Quick Add" (h3) |
| Shipping Carriers & Methods | Shipping Carriers and Methods | "Shipping Carriers and Methods" (h3) |
| Bumpbar Configuration | Bumpbar Configuration | "Bumpbar, Delivery Bumpbar" (**h2**) |
| Tech User Config Options | **Tech User Options** | "Tech User Config Options" (h3) |
| all other links | equals the link name | equals the link name (h3) |

Recommended assertion: `expect(page.getByRole('heading', { name: <heading> })).toBeVisible()` without a level (levels vary h2/h3).

## Your Pomodo Account Details (`/Configuration/Locations`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Your Pomodo Account Details', level: 3 }) | heading "Your Pomodo Account Details" [level=3] | title "Your Pomodo Account Details" |
| Company Code | getByRole('textbox', { name: 'Company Code' }) | textbox "Company Code" | |
| Company Name | getByRole('textbox', { name: 'Company Name' }) | textbox "Company Name" | |
| Search | getByRole('button', { name: 'Search' }) | button " Search" | sends `POST /Configuration/LocationsData` (wait for it) |
| Reset | getByRole('button', { name: 'Reset' }) | button " Reset" | clears both filters and reloads the grid |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: '# of Registers' }) }) | table → columnheaders "Code", "Name ", "Address", "City", "State", "# of Registers" | header cells are sort links; "Name " carries a sort glyph → `{ name: 'Name' }` substring. **Scope row reads to this table** — the MiniProfiler panel also renders `<table>`s |
| Own company row | grid.getByRole('row', { name: /Cake & Wedding Cottage/ }) | row → cells "cwc", "Cake & Wedding Cottage", "7670 Belair Rd", "Nottingham", "MD", "3" | the only row for CWC ("Showing 1 - 1 of 1") |
| Pager text | getByText(/^Showing \d+ - \d+ of \d+$/) | generic "Showing 1 - 1 of 1" | |
| Empty state | grid.getByRole('cell', { name: 'There are no locations matching your search.' }) | cell | Company Code `QA-NOPE-99999` |
| Invalid-input toast | getByRole('alert').getByText('Input is not valid') | alert → generic "Input is not valid" (+ button "×") | `<script>alert(1)</script>` or `Cake <b>` in Company Name → server answers `Success:false, "Input is not valid"`; **the grid keeps the previous result** (OBS-024). No script dialog |
| Update Company dialog | getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Update Company' }) }) | dialog (**no accessible name**) → heading "Update Company" [level=4] | opened by clicking the grid row; focus moves into the dialog; **Escape closes it** |
| Dialog fields | dialog.getByRole('textbox', { name: 'Billing Address Attention' }) / 'Billing Address' / 'Billing Address Line 2' / 'City' / 'State' / 'Zip' / 'Phone Number' / 'Fax' / 'Email' / 'Notes' | textboxes as named; Company Code "cwc" and Company Name "Cake & Wedding Cottage" are paragraphs (read-only) | |
| Dialog Close | dialog.getByRole('button', { name: 'Close' }) | button "Close" | answers `[label TBD]` of 02-CFG-COM-04 |
| Dialog Save | dialog.getByRole('button', { name: 'Save' }) | button "Save" | never clicked |

Search behaviour (Q-CFG-008, CWC): code `cwc` → CWC; name `Cake & Wedding Cottage` → CWC; partial lower-case `cake` →
CWC (partial + case-insensitive); padded `  Cake & Wedding Cottage  ` → CWC (trimmed); whitespace-only → all rows (treated
as empty); `zzzz-no-such` / `QA-NOPE-99999` → empty-state cell.

## Customer Loyalty (`/Configuration/CustomerLoyaltyConfiguration`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Customer Loyalty', level: 3 }) | heading "Customer Loyalty" [level=3] | |
| Tabs | getByRole('tab', { name: 'Configuration' }) / getByRole('tab', { name: 'Products' }) | tab "Configuration" [expanded], tab "Products" | |
| Loyalty Options group | getByRole('group', { name: 'Loyalty Options' }) | group "Loyalty Options" | |
| Option toggles | getByRole('button', { name: 'Active at POS' }) / 'Active in Cloud' / 'Sign Up' / 'Visit the Store' / 'Purchase Products' / 'Per $1.00' / 'Per Qty' / 'Included' / 'Enabled' / 'Round-Down' / 'Round-Up' / 'Allow Multiple Redemptions in One Transaction' | buttons as named | state only via class (`toggle-active`), no `aria-pressed` (OBS-014 pattern) |
| Points Earned | getByText('Points Earned', { exact: true }) + sibling spinbutton | generic "Points Earned" + **unnamed** spinbutton (×2: Sign Up, Purchase Products); "Points Earned (Once per day)" for Visit the Store | the labels are not associated with the inputs (OBS-025) → no getByLabel; scope by the row: `getByRole('group', { name: 'Loyalty Options' }).locator('div').filter({ has: getByRole('button', { name: 'Sign Up' }) }).getByRole('spinbutton')` |
| Reward Levels group | getByRole('group', { name: 'Reward Levels' }) | group "Reward Levels" | |
| Reward Name filter | getByRole('textbox', { name: 'Reward Name' }) | textbox "Reward Name" | |
| Reward Points filter | getByRole('spinbutton', { name: 'Reward Points' }) | spinbutton "Reward Points" | |
| Status filter | getByRole('combobox', { name: 'Status' }) | combobox "Status" (Active [selected], Inactive, Both) | |
| Reward grid empty | getByRole('cell', { name: 'There are no reward levels in the system yet.' }) | cell | columns "Reward Name", "Points", "Status" |
| Add / Save / Cancel | getByText('Add', { exact: true }) / getByText('Save', { exact: true }) / getByText('Cancel', { exact: true }) | generic [cursor=pointer] "Add", "Save", "Cancel" | **no button role** (OBS-021 pattern); never click Save |

## R2R Copy Products (`/Configuration/R2RCopyProducts`, tech_user CWC)
Locators unchanged from `retailer-module-pages.locators.md` (heading, three tabs, "Select Retailer to Copy From" combobox).
**New 2026-12-11:** the retailer combobox has only the placeholder option "Select Retailer" — `POST
/Configuration/GetRetailersToCopyProductFrom` returns `[]` for CWC. The department/category/package filters and the options
**Copy Price**, **Copy Cost**, **Copy Product**, **Use Package Type Mappings** are **not in the DOM** until a retailer is
chosen, so 07-CFG-PIC-03 step 2 cannot be performed at CWC. Three `<select>` elements share `id="select-retailer-filter"`.

## Bumpbar Configuration (`/Configuration/BumpbarConfigure`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Bumpbar, Delivery Bumpbar', level: 2 }) | heading "Bumpbar, Delivery Bumpbar" [level=2] | |
| Not-activated banner | getByText('These modules are not activated. Please call for more details!') | text + generic "(814) 288-5034, option 1;" | **new**: CWC sees no bumpbar settings, only this banner (Bumpbar suite owns the content) |
| Side list | section "Shipping & Delivery Control" is [expanded] on this page | button " Shipping & Delivery Control " [expanded] | the current section opens automatically on every sub-page |

### Re-check 2026-12-15 ~13:52 UTC (automation stage, Bumpbar suite, tech_user CWC, read-only) — module now enabled (OBS-040)

With Shipping & Delivery Control → **Bumpbar** switched on for CWC (OBS-040), the page **no longer shows** the h2
"Bumpbar, Delivery Bumpbar" nor the not-activated banner. It renders a settings form instead (nothing changed, never saved):

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading (module on) | getByRole('heading', { name: 'Bumpbar Configuration', level: 1 }) | heading "Bumpbar Configuration" [level=1] | page title "Bumpbar Configuration"; drift vs 01-BMP-CFG-01/-08 expected heading |
| Form controls | getByRole('textbox').or(getByRole('combobox')).or(getByRole('spinbutton')) | group "Default Tag Type" → combobox (Select a default tag type / Pdf / Doc / Txt); group "Custom Tag Message" → textbox "Custom Tag Message" [disabled]; group "Bumpbar Column Headers" → table (Queue, Default, Custom Name; rows Pending, In Process, Shipped, On Hold, each with an unnamed textbox) | same "page form controls" locator as `retailer-module-pages.locators.md` → Denied routes |
| Options | group "Bumpbar options" | generics with pointer cursor: "Show Reference in Bumpbar", "Show Move to Complete", "Allow Tender in Shipped Tab", "Auto Move to Complete" | no button role |
| Save / Cancel | getByText('Save', { exact: true }) / getByRole('link', { name: 'Cancel' }) | generic "Save" (no button role); link "Cancel" → `/Configuration/Index` | never click Save |
| Navbar entry | getByRole('navigation').getByRole('link', { name: 'Bumpbar', exact: true }) | link "Bumpbar" → `/Bumpbar/ShippingBumpBar` | shown for tech_user CWC (see customers.locators.md 2026-12-14) |

### Re-check 2027-01-01 (automation stage, 01-BMP-CFG-10, tech_user CWC, read-only)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Option toggle | getByRole('group', { name: 'Bumpbar options' }).locator('a').filter({ hasText: /^\W*<option>\W*$/ }) | generics " Show Reference in Bumpbar", " Show Move to Complete", " Allow Tender in Shipped Tab", " Auto Move to Complete" | **CSS justified:** `<a>` without href (no role), and the help text repeats "Auto Move to Complete" in a `<strong>`. Never click |
| Save | getByText('Save', { exact: true }) | generic " Save" | one match; never click |

### Network failure (01-BMP-CFG-09) — verified 2026-12-15 ~13:52 UTC

`page.route('**/Configuration/BumpbarConfigure', r => r.abort())` then `page.goto(...)` → `page.goto` rejects with
`net::ERR_FAILED`; the tab shows Chromium's own error page (`chrome-error://chromewebdata/`). The route was removed
afterwards and the page loaded normally again.

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Browser error heading | getByRole('heading', { name: /This site can.t be reached/, level: 1 }) | heading "This site can’t be reached" [level=1] + paragraph "The webpage at https://…/Configuration/BumpbarConfigure might be temporarily down …" + text "ERR_FAILED" | curly apostrophe → `.` in the RegExp; Chromium only (all projects use Chrome/Pixel 7 = Chromium). No navbar, side list or Bumpbar heading rendered |

## Tech User Config Options (`/Configuration/TechUserOptions`, tech_user CWC) — **tabbed layout**

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('Tech User Options') | Page Title: Tech User Options | title ≠ heading |
| Heading | getByRole('heading', { name: 'Tech User Config Options', level: 3 }) | heading "Tech User Config Options" [level=3] | |
| Tabs | getByRole('tab', { name: 'Inventory' }) / 'Payment Types & Credit Cards' / 'File Uploads' / 'PO Import' / 'API' | tab "Inventory", tab "Payment Types & Credit Cards", tab "File Uploads", tab "PO Import", tab "API" | unselected tabs show `[expanded]` in the a11y tree (stale `aria-expanded`); use `aria-selected`/visible panel, not `expanded` |
| Inventory tab | getByText('Display Modifier Group Product Options') / 'Price Includes Tax' / getByText('Display "Update Children with Parent Cost"') / getByText('Update All Children with Parent Cost', { exact: true }) / getByText('Enable Weighted Products') | toggles are **generics** with pointer cursor (not buttons) except the panel buttons | read-only; "Update All Children with Parent Cost" is an action — never click |
| Payment Types & Credit Cards tab | getByRole('button', { name: 'Enable Tender Surcharge' }) / getByRole('button', { name: 'Enable Tender Surcharges with triPOS' }) / getByRole('button', { name: 'Help' }) | button "Enable Tender Surcharge", button "Enable Tender Surcharges with triPOS" [disabled], button " Help" | never change (tender settings) |
| File Uploads tab | getByRole('button', { name: 'Enable Inventory File Uploads' }) / 'Enable Customer File Uploads' / 'Enable User File Uploads' / 'Enable Purchase Order File Uploads'; getByRole('combobox', { name: 'Storage Tier' }) | buttons as named; combobox "Storage Tier" (Select a Storage Tier [selected], 1 GB, 3 GB, 6 GB, 10 GB, 20 GB, 30 GB, Unlimited) | banner "This is a paid feature." |
| PO Import tab | getByRole('button', { name: 'Enable Generic Upload' }) / getByRole('button', { name: 'Enable Fintech Upload' }) | buttons as named | state class `toggle-inactive` → `active toggle-active` on click |
| API tab | getByRole('button', { name: 'Add Partner' }) / getByRole('link', { name: 'View the Partner API documentation' }) / getByText('No partners have been added for this location yet.') | button " Add Partner", link " View the Partner API documentation", paragraph | |
| Save & Continue (per tab) | getByRole('tabpanel').getByRole('button', { name: 'Save & Continue' }) | button " Save & Continue" | one per tab panel (Inventory, Payment Types, File Uploads, PO Import); **API tab has none** |
| Cancel (per tab) | getByRole('tabpanel').getByRole('button', { name: 'Cancel' }) | button "Cancel" | **navigates to `/Configuration/Index`** without saving and without a prompt |
| Toggle state | expect(button).toHaveClass(/\btoggle-active\b/) | class `btn btn-default toggle-inactive` → `btn btn-default active toggle-active` after a click | verified 2026-12-11 ~05:55 UTC (automation stage) |
| PO Import save request | `POST /Configuration/SavePOImportTechConfigOptions` | network (request aborted in the MCP browser — nothing saved; reload showed `toggle-inactive`) | sent by **Save & Continue** on the PO Import tab; the page stays on `/Configuration/TechUserOptions`. Verified 2026-12-11 ~05:55 UTC (automation stage, 12-CFG-SAV-02/05) |

Not on the page any more (vs REQ-CFG-020): **Gift Card** section (Generate Pomodo Gift Card Numbers, Import Gift Card
Numbers) — absent from the DOM; **Requisition Printing Group / Printers** — exist only as a hidden edit modal in the DOM, no
visible section or opener. Data calls: `GetTechUserConfigOptions`, `HasActiveTenderOfPomodoGiftCard`, `GetApiPartners`.

## Product Import (`/Configuration/ProductImport`, tech_user CWC) — read only, nothing imported

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Product Import', level: 3 }) | heading "Product Import" [level=3] | title "Product Import" |
| First Pass / Second Pass | getByRole('group', { name: 'General Options' }).getByRole('button', { name: 'First Pass' }) / { name: 'Second Pass' } | button " First Pass", button " Second Pass" | group "General Options" |
| Update Departments & Categories / Update Weighted Avg. Cost | getByRole('group', { name: 'Existing Product Options' }).getByRole('button', { name: 'Update Departments & Categories' }) / { name: 'Update Weighted Avg. Cost' } | buttons as named | |
| Import Local File | getByRole('group', { name: 'Microsoft Excel File Upload' }).getByRole('button', { name: 'Import Local File' }) | button " Import Local File" | never click |
| Choose File | getByRole('button', { name: 'Choose File' }) | button "Choose File" | file input |
| Cancel | getByRole('group', { name: 'Microsoft Excel File Upload' }).getByText('Cancel', { exact: true }) | generic "Cancel" | **no button role** |

## non_tech_user (CWC, Cathy C) · verified 2026-12-11 ~05:34–05:36 UTC

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Section headers | sideList.getByRole('heading', { level: 4 }).getByRole('button') → count 8 | buttons Company Control … Pomodo POS Control | **no Tech Control** |
| Product & Inventory Control links | sideList.getByRole('tabpanel').getByRole('link', { name: /^\W*R2R Copy Products\W*$/ }) → count 0 | 13 links, Physical Inventory present, R2R absent | other sections identical to tech_user (39 links in total) |
| Denied page heading | getByRole('heading', { name: 'This option is not valid for current user.', level: 2 }) | heading "This option is not valid for current user." [level=2] | page title "Configuration"; HTTP 200; side list still rendered; 0 visible inputs/selects; no First Pass / Import Local File / Save & Continue button |

Denied routes verified (all identical): `/Configuration/TechUserOptions`, `/Configuration/ProductImport`,
`/Configuration/R2RCopyProducts`, `/Configuration/ProductPricingImport`, `/Configuration/ProductMarkupImport`,
`/Configuration/VendorImport`, `/Configuration/CustomerImport`.
Navbar **Configuration** → `/Configuration/Index` ("Pomodo Configuration"); Home tile **User Configuration** →
`/Configuration/Employees` (h3 "Users"); session valid after the denied pages.

## master_retailer (Distribu-HQ selected on Select a Company) · verified 2026-12-11 ~05:35–05:37 UTC

Login lands on **Select a Company** (3 rows) → row `dishq` → **Select** → `/`. Side list: 9 sections incl. Tech Control;
links as tech_user except Customer Control has **Account Receivable Options** (no Customer Loyalty) and Product & Inventory
Control has **no Physical Inventory** (R2R present) — 45 links.

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Account Receivable Options link | sideList.getByRole('tabpanel').getByRole('link', { name: /^\W*Account Receivable Options\W*$/ }) | link "Account Receivable Options " → `/Configuration/AccountReceivable` | |
| AR heading | getByRole('heading', { name: 'Account Receivable Options', level: 3 }) | heading "Account Receivable Options" [level=3] | title "Account Receivable Options" |
| AR tabs | getByRole('tab', { name: 'Payment Terms' }) / 'Statements' / 'Other options' | tab "Payment Terms" [expanded], tab "Statements", tab "Other options" | |
| Payment Terms filters | getByRole('textbox', { name: 'Name' }) / getByRole('textbox', { name: 'Description' }) / getByRole('combobox', { name: 'Active' }) / Search / Reset | textbox "Name", textbox "Description", combobox "Active" (Active [selected], Inactive, Both) | |
| Add Payment Terms | getByRole('link', { name: 'Add Payment Terms' }) | link " Add Payment Terms" (href `#`) | opens a dialog |
| Payment Terms grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Days Due After Invoice Date' }) }) | columnheaders "Name ", "Days Due After Invoice Date", "Active"; 15 rows ("Showing 1 - 10 of 15") | |
| Add Payment Terms dialog | getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Add Payment Terms' }) }) | dialog → heading "Add Payment Terms" [level=4]; textbox "Name"; button " Active"; spinbutton "Days Due After This Date Days Due After Invoice Date"; unnamed textbox; generic "Days Due After Invoice Date" + **unnamed** spinbutton; textbox "Description"; buttons "Save", "Save & Add", "Cancel", "Close" | label collision in the first spinbutton name; use `getByRole('spinbutton', { name: /^Days Due After This Date/ })`. Closed with **Cancel** |
| Add Payment Terms dialog labels | dialog.getByText('Days Due After This Date', { exact: true }) / dialog.getByText('Days Due After Invoice Date', { exact: true }); dialog.getByRole('button', { name: 'Cancel', exact: true }) | text "Days Due After This Date", text "Days Due After Invoice Date" (one visible match each), button "Cancel" | re-verified 2026-12-11 ~05:56 UTC (automation stage); the "Close" header button has a glyph name |
| Statements tab | getByRole('group', { name: 'Statements Receipt Configuration' }); getByRole('button', { name: 'Footer on Customer Statement' }); getByRole('textbox', { name: 'Customer Statement Footer' }) | as named; panel buttons " Save", "Cancel" | never save |
| Other options tab | getByRole('button', { name: 'Show Balance Forward' }); getByRole('button', { name: 'Allow Admin to change Balance Forward' }) | as named; the second is [disabled]; panel buttons " Save", "Cancel" | |
| Company Details heading | getByRole('heading', { name: 'Distribu-HQ', level: 3 }) | heading "Distribu-HQ" [level=3] | title "Distribu-HQ" |
| Company Details tabs | getByRole('tab', { name: 'Contact Info' }) / 'Data Usage' / 'Time Zone' / 'Barcode Printing' | 4 tabs | **no Web Info / API Info tab**; Company Name and Company Logo are not rendered (only in the page script) |
| Contact Info | getByRole('group', { name: 'Billing Contact Information' }) / getByRole('group', { name: 'Shipping Contact Information (used on receipts)' }); getByText('Copy to Shipping'); getByText('Save', { exact: true }) | groups as named; "Copy to Shipping" and "Save" are generics (no button role) | |
| Company Email | getByRole('textbox', { name: 'Company Email' }); getByText('Save Company Email') | textbox "Company Email" (placeholder "Company's Email Address") inside group "This email address will be used as the email sender"; "Save Company Email" is a **generic** with pointer cursor (no button role) | for 12-CFG-SAV-01/03/04 |
| Data Usage | getByText('Database Information') | table of space used; "Space Purchased 5.000 GB" | |
| Barcode Printing | getByText('Barcode Printing Options') | options "PDF Printing", "GoDex Driver" + Save | |
| Account Details grid (HQ) | grid rows | `dismn` Distribu-Houston, `dishq` Distribu-HQ, `diswh` Evolve | 3 rows (unchanged since 2026-12-10) |
| Bumpbar (HQ) | getByRole('heading', { name: 'This option is not valid for HQ', level: 2 }) | heading [level=2] | title "Configuration" |
| R2R (HQ) | getByRole('combobox', { name: /^Select Retailer to Copy From/ }) | only option "Select Retailer"; `GetRetailersToCopyProductFrom` → `[]` | copy options not rendered (as at CWC) |

Screenshot: `qa/exploration/screenshots/2026-12-11-cfg-hq-company-details-no-web-info-tab.png`.

## sub_retailer_1 (Evolve) · verified 2026-12-11 ~05:37–05:39 UTC
Login → `/` directly (no Select a Company). Navbar: Home, Reports, Customers, Inventory, Orders, Configuration, Support, user
menu "Tech Support Evolve". Navbar **Configuration** → `/Configuration/Index` ("Pomodo Configuration"), **9 sections incl.
Tech Control** (the Evolve login is a tech user). 45 links = the Distribu-HQ list with **Physical Inventory instead of
Product Quick Add Config**; Customer Control has Account Receivable Options (no Customer Loyalty); R2R present. All 45 links
opened by URL: HTTP 200, no error page, no "not valid" heading, no JSON `Success:false` response. One console 404 for an
`/Images/Uploads/<guid>/<guid>.png` image during the link smoke (missing uploaded image; not investigated further).
Locators identical to the tech_user tables above.

### Re-check 2026-12-21 ~13:30 UTC (automation stage, 01-RTL-ENA-10, sub_retailer_1 Evolve, read-only)
| Element | Locator | Snapshot | Notes |
| --- | --- | --- | --- |
| Account Details grid | grid.getByRole('row') | one row: cells "diswh", "Evolve", "330 Rayford Road", … ; "Showing 1 - 1 of 1" | only Evolve's own row |
| Update Company dialog | getByRole('dialog') + heading "Update Company" (h4) | Company Code "diswh" / Company Name "Evolve" (paragraphs), textboxes Billing Address Attention … Notes, buttons "Close" / "Save" | **no** Enabled / Active / status / sub-retailer control — same fields as tech_user CWC and Distribu-HQ |
| `/Admin/Details/283`, `/Admin/Details/282` | URL | redirect to `/Account/Login?ReturnUrl=%2FAdmin%2FDetails%2F283` (resp. `…282`), page "Log in" | Super User portal not rendered; afterwards `/` still opens "My Pomodo Dashboard" (session kept), as in 03-RBAC-DEN-05 |

## Reusable components seen
- Configuration side list (accordion) on every Configuration page; the section of the current page opens automatically;
  several sections can be open at once; on reload all sections start collapsed (Q-CFG-004). No `aria-current` on the
  current link.
- Accordion animation (verified 2026-12-11 ~06:04 UTC, automation stage): while a panel opens/closes it carries the
  Bootstrap class `collapsing` (`panel-collapse collapsing` → `panel-collapse collapse in` when open, `panel-collapse collapse`
  when closed); `aria-expanded` flips at the start. A toggle (click/Enter) during the transition is **ignored**. Sync point:
  `sideList.locator('.collapsing')` → count 0 (CSS, no role/name for the animation state).
- Keyboard: Tab reaches the section headers after the navbar (10 Tab presses from the page start to **Company Control**);
  focus ring visible (`outline: auto`); **Enter toggles a section, Space does not** (it is an `<a role="button">`, OBS-022).
- Toast container: `getByRole('alert')` (toastr), messages stack (several "Input is not valid" toasts after repeated searches).
- MiniProfiler panel (bottom-left) on every page — it renders its own `<table>`s with SQL text; scope table locators. Hide
  with `Alt+P`. Console noise: HTTP 500 from `mini-profiler-resources/results` only.
- 375×812: no horizontal page scroll (scrollWidth 360 = clientWidth); the side list stacks above the content and pushes the
  page heading to y≈785 (below the fold); the grid (412 px) scrolls inside its container
  (`screenshots/2026-12-11-cfg-locations-375-sidebar-pushes-content.png`).

## States captured
- Unauthenticated `/Configuration/Index` → `/Account/Login?ReturnUrl=%2FConfiguration%2FIndex` (01-CFG-PAG-05).
- Reload after expanding sections → all collapsed. Back/Forward Locations ↔ Employees: pages re-render, session kept.
- Unsaved toggle + side-list navigation (Users) → no warning, nothing saved (`afterNav` = `toggle-inactive`).
- Script text in Company Name → toast "Input is not valid", stale grid
  (`screenshots/2026-12-11-cfg-locations-script-filter-toast-stale-grid.png`).

# Locators — Configuration list and detail pages (corner-case pass)  · verified 2026-12-29 via Playwright MCP · role: tech_user CWC (non_tech_user where stated)

All values come from accessibility snapshots of this run. The side list precedes the content on every page; scope link and button names (`Add` also matches "Additional ..." side links).

| Page (route) | Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|---|
| POS Registers (`/Configuration/PosStations`) | Heading | getByRole('heading', { name: 'POS Registers & Sync Options', level: 3 }) | heading text | |
| Payment Types (`/Configuration/TenderTypes`) | Heading | getByRole('heading', { name: 'Payment Types & Credit Cards', level: 3 }) | heading text | never open or change a tender |
| Shipping Carriers (`/Configuration/ShippingCarriers`) | Filters | getByRole('textbox', { name: 'Carrier' }); getByRole('combobox', { name: 'Active' }) | textbox "Carrier", combobox "Active" | |
| Shipping Carriers | Buttons | getByRole('button', { name: 'Search' }) / 'Reset' / 'Add' (exact) | button " Search", " Reset", " Add" | Add opens `/Configuration/ShippingCarrier/0` |
| Shipping Carriers | Markup error | getByRole('alert').getByText('An unexpected error occurred while fetching shipping carriers.') | alert | `POST /Configuration/GetShippingCarriers`, BUG-DRAFT-025 |
| Shipping Carrier form (`/Configuration/ShippingCarrier/0`) | Buttons | getByRole('button', { name: 'Save & Continue' }) / { name: 'Save', exact: true } / 'Cancel' | buttons as named | text boxes are unnamed |
| Shipping Configuration (`/Configuration/Shipping`) | Heading, selects | getByRole('heading', { name: 'Shipping Configuration', level: 1 }); getByRole('combobox', { name: 'Charge Type' }) / 'Surcharge Type' | as named | carrier/method selects unnamed |
| Package Types (`/Configuration/PackageTypes`) | Filters | getByRole('textbox', { name: 'Package Type' }) / 'Package Contents Count' / 'Each Count'; getByRole('combobox', { name: 'Sellable' }) / 'Receivable' / 'Active' / 'Package Contents' | as named | |
| Package Types | Add | getByRole('link', { name: 'Add', exact: true }) | link " Add" → `/Configuration/PackageType/0` | |
| Package Type (`/Configuration/PackageType/{id}`) | Heading | getByRole('heading', { name: 'Package Type', level: 3 }) | heading | data: `POST/GET /Configuration/PackageTypeData/{id}` (BUG-DRAFT-024) |
| Tech User Options, non_tech_user | Denial | getByRole('heading', { name: 'This option is not valid for current user.', level: 2 }) | heading level 2 | settings request still answers (BUG-DRAFT-026) |
| Purchase Order Stage (`/Configuration/PurchaseOrderStage/0`) | Name | getByRole('textbox', { name: 'Purchase Order Stage Name' }) | textbox | maxlength 50; empty Save sends `SavePurchaseOrderStage` |
| Custom Transfer Reference (`/Configuration/TransferStage/0`) | Name | getByRole('textbox', { name: 'Custom Transfer Reference Name' }) | textbox | maxlength 50 |
| Tax Group (`/Configuration/TaxGroup/0`) | Fields | getByRole('textbox', { name: 'Name' }) / 'Description' / 'Code' | textboxes | maxlength Name 50, Code 3 |
| Custom Product Field (`/Configuration/CustomProductField/0`) | Fields | getByRole('textbox', { name: 'Name' }); getByRole('combobox', { name: 'Type' }); getByRole('button', { name: 'Save & Close' }) | heading "Edit Product Custom Field" | |
| Price Levels | Dialog | getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Update Price Level' }) }) | dialog, textbox "Name" [disabled], button "Save" | opened by clicking the Base Price row |
| Auto Process (`/Configuration/AutoProcess`) | Heading | getByRole('heading', { name: 'Auto Process', level: 3 }) | heading | never click Run Auto Tender |
| Cloud POS (`/Configuration/CloudPos`) | Not activated | getByText('This module is not activated. Please call for more details!') | text | CWC |
| Receipt Control (`/Configuration/Receipts`) | Tabs | getByRole('tab', { name: 'Purchase Orders' }) / 'Transfers' / 'Orders' / 'Packing Slip' / 'Receipt Logo' / 'Receipt Footers' | tabs | |
| Report Control (`/Configuration/Reports`) | Tabs | getByRole('tab', { name: 'Inventory Options' }) / 'Sales Options' / 'Customer Options' | tabs | |
| Discount Pricing (`/Configuration/DiscountPricing`) | Tabs | getByRole('tab', { name: 'Automatic Discounts' }) / 'Volume Discounts' | tabs | |

## Grid — POS Registers
Columns (all sort links): Name, Status, Enabled, Sync Active, Sync Frequency, Register Code, Last Checked In, POS Version, triPOS Version, PIN Pad and Firmware Version. Default Name asc; 3 rows. `POST /Configuration/RegisterGridData`. Sync Active does not flip (BUG-DRAFT-028); Status and Sync Frequency identical, triPOS and PIN Pad blank (icon only).

## Grid — Payment Types
Columns (sort links): Name, Description, Type, Opens Drawer, Counted at POS, Print Receipt on Completed Order, Allow Overtendering, Display Order (number), Show on Cloud, Show at POS, Active; hidden: Liability Redemption. Default Name asc; 5 rows. `POST /Configuration/GetTenders`. Type does not sort (BUG-DRAFT-027).

## Grid — Shipping Carriers
Columns: Shipping Carrier, Description, Active, Method Count. Empty (also after a no-match search): "There are no shipping carriers in the system yet."

## Grid — Package Types
Columns: Package Contents Count, Package Contents, Package Type, Each Count, Sellable, Receivable, Active. 1 row at CWC (sort unverifiable). No match: "There are no PackageTypes matching your search."

## Grid — other lists (single or no row at CWC, sort unverifiable)
Tax Groups (1 row; "Taxes in Group" not sortable), Price Levels (1), Custom Product Fields (1), Unit of Measure ("There are no unit of measure in the system yet."), Purchase Order Stages ("There are no Purchase Order Stages in the system yet."), Custom Transfer References ("There are no Custom Transfer References in the system yet."), Physical Inventory ("There are no locations in the system yet."), POS Home Screen ("There are no records to show on POS Home Screen.").

## Automation-stage verification 2026-12-29 (tech_user CWC, read-only)
| Page (route) | Element | Locator | Snapshot | Notes |
|---|---|---|---|---|
| Payment Types (`/Configuration/TenderTypes`) | Grid | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Opens Drawer' }) }) | one match, "Showing 1 - 5 of 5" | not `exact`: a sorted column's header name gains the sort-icon glyph; title "Payment Types & Credit Cards"; header click → `POST /Configuration/GetTenders` |
| POS Registers (`/Configuration/PosStations`) | Grid | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Register Code' }) }) | one match, "Showing 1 - 3 of 3" | title "POS Registers & Sync Options"; Last Checked In is a date (`03/25/2024 11:08:27 am`) |
| Shipping Carriers (`/Configuration/ShippingCarriers`) | Heading | getByRole('heading', { name: 'Shipping Carriers and Methods', level: 3 }) | heading level 3 | same text as the title |
| Shipping Carriers | Grid | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Method Count' }) }) | one match, empty-message cell | Search and Reset → `POST /Configuration/GetShippingCarriers`; Reset clears Carrier |
| Tax Group (`/Configuration/TaxGroup/999999999`) | Name, toast | getByRole('textbox', { name: 'Name', exact: true }); getByRole('alert') "An unexpected error occurred." | textbox "Name" empty, alert | title "Configure Tax Group"; `POST /Configuration/GetTaxGroup/{id}` |
| Package Type (`/Configuration/PackageType/100`) | Record fields | getByRole('textbox') | exactly three, unnamed: "3", "18-Pack-(3X6)", "18" | Package Contents Count, Package Type Name, Total Each Count; `POST /Configuration/PackageTypeData/{id}`; an unknown ID answers `Success:false`, `Entity:null` |

## Tech Control import pages · automation-stage verification 2027-01-01 (tech_user CWC)

| Page | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Product Pricing / Product Markup / Vendor / Customer Import | getByRole('heading', { name: <link name>, level: 3 }); getByRole('button', { name: /import/i }) | heading [level=3]; group "Microsoft Excel File Upload" → button " Import Local File" | title = link name; not clicked |

## Unit of Measure (`/Configuration/UnitOfMeasure`) · automation-stage verification 2027-01-01 (tech_user CWC; aria snapshot of the live page, saved role session; nothing saved)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Unit of Measure', level: 3 }) | heading [level=3] | title "Unit of Measure" |
| Grid | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Abbreviated Name' }) }) | headers Name, Abbreviated Name, Active | loads on open: `POST /Configuration/GetUnitOfMeasures`; cell "There are no unit of measure in the system yet." (BUG-047) |
