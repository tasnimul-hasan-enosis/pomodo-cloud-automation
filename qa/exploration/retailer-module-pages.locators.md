# Locators — Retailer module landing pages, sidebars and denial pages (`/Configuration/Index`, `/MyHub/Index`, `/Customers/Index`, `/Inventory/Index`, `/Configuration/R2RCopyProducts`, denied routes)   · verified 2026-12-10 (~07:09–07:16 UTC) via Playwright MCP · roles: tech_user, non_tech_user, master_retailer, sub_retailer_1, super_user

Automation-stage pass for `multi-retailer` (RTL) and `rbac-cascade` (RBAC). Read-only: filters were typed and **Search** /
section toggles / tabs clicked; no Save was clicked anywhere. The user dialog was closed with **Cancel**.

## Accordion sidebar (Configuration and Reports)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Sidebar root | getByRole('tablist').filter({ has: page.getByRole('heading', { level: 4 }) }) | tablist → tab → heading [level=4] → button | the R2R page also has a tablist (Copy Products …) without h4 → filter by the heading |
| Section button | sidebar.getByRole('heading', { level: 4 }).getByRole('button', { name: /^\W*Tech Control\W*$/ }) | button " Tech Control  " (icon glyphs + generic "Only visible to Tech Users") | names carry private-use icon glyphs → anchored RegExp with `\W*` |
| Section expanded | `toHaveAttribute('aria-expanded', 'true')` on the button | button … [expanded] | several sections can be expanded at the same time |
| Section links | sidebar.getByRole('tabpanel').getByRole('link', { name: /^\W*R2R Copy Products\W*$/ }) | tabpanel → link "R2R Copy Products " → `/Configuration/R2RCopyProducts` | link names end with a glyph |

**Configuration sections** — `tech_user` (CWC) and `master_retailer` (Distribu-HQ): 9 = Company Control, User Control, Report &
Receipt Control, Order/Sales Control, Customer Control, Product & Inventory Control, Shipping & Delivery Control, Pomodo POS
Control, Tech Control. `non_tech_user` (CWC): the first 8, **no Tech Control**.

**Configuration links** (Distribu-HQ, all sections expanded): Company Control → Your Pomodo Account Details, Company Details,
Tax Groups, Payment Types & Credit Cards, Accounting · User Control → Users, Custom Data Employees · Report & Receipt Control →
Receipt Control, Report Control · Order/Sales Control → Order Custom Data, Order Entry, Auto Process, Cloud POS · Customer
Control → Customer Custom Data, Additional Contact Custom Roles, Customer Portal, Recurring Billing, Additional Customer Config
Options, Account Receivable Options, Customer Wizards · Product & Inventory Control → Products Custom Data, Price Levels,
Additional Product Config Options, Markups, Purchase Order Stages, Custom Transfer References, Package Types, Product Low Stock
Email Notification, Product Quick Add Config, Unit of Measure, Product Wizards, Discount Pricing, **R2R Copy Products** · Shipping
& Delivery Control → Shipping Configuration, Bumpbar Configuration, Shipping Carriers & Methods · Pomodo POS Control → POS
Registers & Sync Options, POS Register Options, POS Home Screen · Tech Control → Tech User Config Options, Product Import,
Product Pricing Import, Product Markup Import, Vendor Import, Customer Import. CWC Product & Inventory Control also has
Physical Inventory. **R2R Copy Products is a link in Product & Inventory Control, not a section.**

**Reports categories** (`/MyHub/Index`, title "Pomodo Reports", heading "Pomodo Reports" [level=3], `tech_user`): Sales Reports,
Customer Reports, Inventory Reports, E-mail Reports, POS Reports, User Reports, Accounting Reports, Delivery Bumpbar, Custom Reports.

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Configuration heading | getByRole('heading', { name: 'Pomodo Configuration', level: 3 }) | heading "Pomodo Configuration" [level=3] | title "Pomodo Configuration" |
| Reports heading | getByRole('heading', { name: 'Pomodo Reports', level: 3 }) | heading "Pomodo Reports" [level=3] | |
| Delivery Bumpbar category | sidebar.getByRole('heading', { level: 4 }).getByRole('button', { name: /^\W*Delivery Bumpbar\W*$/ }) | button " Delivery Bumpbar " → [expanded] after click | verified 2026-12-15 ~13:52 UTC, tech_user CWC (Bumpbar suite) |
| Delivery Bumpbar reports | sidebar.getByRole('tabpanel').getByRole('link', { name: /^\W*My Trips\W*$/ }) / Activity Log / Status Report | link "My Trips " → `/MyHub/TripPlanner`, link "Activity Log " → `/MyHub/BumpbarActivityLog`, link "Status Report " → `/MyHub/BumpbarStatusReport` | exactly these three links, in this order; nothing opened |

## Customers (`/Customers/Index`, `tech_user`)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'My Customers', level: 3 }) | heading "My Customers" [level=3] | title "My Customers" |
| Customer List | getByRole('link', { name: /^\W*Customer List\W*$/ }) | link "Customer List " → `/Customers/CustomerList` | only sub-module at CWC |

## Inventory sidebar (`/Inventory/Index`, `sub_retailer_1`; `/Inventory/PriceCheck`, `master_retailer`)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Sub-module link | getByRole('link', { name: /^\W*Products\W*$/ }) | link "Products " → `/Inventory/Products` | plain links (no accordion). Evolve: Products, Price Check/Change, Purchase Orders, Inventory Transfer In/Out, Buy Down/Price Changes, Vendors, Manufacturers, Departments & Categories, Inventory Snapshot, Physical Inventory, Location Quantities |

## Denied routes

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Not valid for user | getByRole('heading', { name: 'This option is not valid for current user.', level: 2 }) | heading [level=2] | `non_tech_user` on `/Configuration/TechUserOptions` and `/Configuration/ProductImport` (title "Configuration"); only the sidebar + heading render — no textbox/combobox, no import/upload button |
| Not valid for HQ | getByRole('heading', { name: 'This option is not valid for HQ', level: 2 }) | heading [level=2] | `master_retailer` (Distribu-HQ) on `/Inventory/PriceCheck` (title "Support") and `/Configuration/BumpbarConfigure` (title "Configuration"); sidebar + heading only |
| Page form controls (absence) | getByRole('textbox').or(getByRole('combobox')).or(getByRole('spinbutton')) | none on the denied pages | "no page controls" check |

## R2R Copy Products (`/Configuration/R2RCopyProducts`, `tech_user` CWC; same layout for `master_retailer`)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'R2R Copy Products', level: 3 }) | heading "R2R Copy Products" [level=3] | title "R2R Copy Products" |
| Tabs | getByRole('tab', { name: 'Copy Products' }) / 'History' / 'Package Type Mapping' | tab "Copy Products", tab "History", tab "Package Type Mapping" | |
| Select Retailer label | getByText('Select Retailer to Copy From', { exact: true }) | generic "Select Retailer to Copy From" | |
| Retailer select | getByRole('combobox', { name: /^Select Retailer to Copy From/ }) | combobox "Select Retailer to Copy From From Retailer Select Retailer to Copy From" (option "Select Retailer" [selected]) | label collision in the name |

## Your Pomodo Account Details additions (`/Configuration/Locations`, `master_retailer`)

| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: '# of Registers' }) }) | columnheaders Code, Name, Address, City, State, # of Registers | |
| Grid refresh request | `POST /Configuration/LocationsData` | network log (one per Search) | sync point; the grid re-renders after the response (reads right after `networkidle` lagged one search) |
| Empty state | getByRole('cell', { name: 'There are no locations matching your search.' }) | cell | Company Name `zzzz-no-such` |
| Search results | — | Company Code `dis` → dismn, dishq, diswh; Company Name `Evolve` → diswh Evolve; `Houston` → dismn Distribu-Houston | answers the "[not run live]" note of 04-RTL-MST-02 |

## Location Quantities additions (`/Inventory/LocationQuantities`, `master_retailer`)
Header order (columnheader names): Item Code, Description, Department, Category, Sub Category, Manufacturer, Product Type,
Pkg Type, Sub Type, Distribu-Houston Qty on Hand/Committed/Available, Evolve Qty on Hand/Committed/Available, Distribu-HQ Qty on
Hand/Committed/Available. Grid table: getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Item Code' }) });
initial cell "Click search to find the matching products.". Heading "Location Quantities" [level=3].

## Users page additions (`/Configuration/Employees`, `tech_user`)

| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Empty state | getByRole('cell', { name: 'There are no users matching your search.' }) | cell | First Name `zzzz-no-such` + Search |
| Allotted users (**corrected**) | getByText(/Number of Allotted Users:\s*\d+/) | generic "Number of Allotted Users: 20" | raw text has whitespace before the number; the single-space RegExp in cwc-users-permissions.locators.md matches 0 (automation run 2026-12-10) |
| Roles filter (absence) | filterGroup.getByText('Roles', { exact: true }).filter({ visible: true }) | not in the snapshot | the DOM keeps **one hidden** "Roles" text in the filter group (shared SU template) — count only visible elements |
| POS Login / Active filters | filterGroup.locator('div', { has: getByText('<label>', { exact: true }) }).filter({ has: getByRole('combobox') }).last().getByRole('combobox') | unnamed combobox | replaces the `.locator('..')` (XPath parent) form of cwc-users-permissions.locators.md |
| R2R label (**scoped**) | getByRole('tabpanel').getByText('Select Retailer to Copy From', { exact: true }) | — | the hidden Package Type Mapping panel repeats the label (strict-mode violation unscoped) |
| User dialog tab state | `aria-expanded="true"` only after Bootstrap switched to the tab | — | the initially open **Details** tab has no attribute until re-selected |
| Row toggle state (dialog) | class `toggle-active` / `toggle-inactive` | DOM: `A.btn.toggle-active` (Enable Web Login, Active, User/Menu roles), `BUTTON.btn.toggle-active` (Home Page, Special Permissions) | Cathy: Show Dashboard = `toggle-inactive`, Show Quick Links = `toggle-active` |
| Special Permissions nesting | getByRole('group', { name: 'Special Permissions' }).getByRole('group', { name: 'Orders' }) | group "Special Permissions" → groups Orders, Customers, Purchase Orders, Inventory | the four groups are inside Special Permissions |
| Selected items in a group | `group.locator('.toggle-active')` (CSS) | — | **CSS justified:** state only as class (OBS-014) |

## Super User Distribu-HQ Details → Sub Retailers: load and save behaviour (`/Admin/Details/282`, read from the page script, nothing clicked)
- Toggles render `toggle-inactive` first and are switched on only after **`POST /Admin/RetailerData/282`**, both
  **`POST /Admin/RetailerListByType?type=…`** (master + sub lists) have answered (`$.when(getData, getMaster, getSub)`). Reading
  the state earlier returns a false "inactive" (seen live at 07:15 UTC). Sync on those responses before reading.
- **Save** (`data-bind="click: SaveChanges"`) → `POST /Admin/SaveRetailer` (whole retailer incl. `SubRetailerList`) → toast
  "Account successfully updated" → redirect to `/Admin/Index` (`goBackToList`). **Save & Continue** stays on the page.
- State 07:15 UTC: Distribu-Houston and Evolve selected (unchanged baseline).

## Login flows observed (for triage)
- `sub_retailer_1` (Evolve) signs in straight to `/` "My Pomodo Dashboard" — **no Select a Company** (same as app-shell.locators.md
  2026-12-10 19:02). Opening `/Account/SelectRetailer` directly lists **dishq Distribu-HQ, dismn Distribu-Houston, diswh Evolve**
  (Evolve = "Current Selection"): a sub-retailer user is offered the HQ and the other sub (03-RTL-SEL-01/02/03/08 drift; possible
  isolation risk, REQ-RTL-012).
- `master_retailer` lands on Select a Company (3 rows), navbar Home, Reports, Inventory, Orders, Configuration, Support.

## Automation run notes (2026-12-10, serial-state verify)
- `POST /Admin/SaveRetailer` is followed immediately by the redirect to `/Admin/Index`; the browser drops the response
  body (`Network.getResponseBody: No resource with given identifier`). `CompanyDetailPage.saveDetails()` reads the JSON
  through a pass-through `page.route` before the redirect.
- non_tech_user (Cathy, Cake & Wedding Cottage) **cannot be saved** from the User Details dialog: client validation shows
  "The point of sale PIN must contain only digits and be 4 digits in length." (twice), and the dialog stays open. This blocks
  04-RBAC-USR-10 and 05-RBAC-CAS-06 (nothing is persisted, so the baseline is unchanged; 04-RBAC-USR-13 re-verified).
- With Distribu-Houston deselected in Distribu-HQ Sub Retailers and saved, the SU listing (Active) still shows Distribu-Houston
  and `sub_retailer_2` still signs in to the dashboard (no "Your company's account is inactive." message).

## Slice 4 re-check (2026-12-10 ~12:06–12:11 UTC, Home & Navigation, read-only)

| Landing page | Page title | Marker verified | Roles |
|---|---|---|---|
| `/Inventory/Index` | "Inventory" | heading "Inventory" [level=3] + sub-module links. CWC tech_user: Products, Product Quick Add, Price Check/Change, Purchase Orders, Inventory Transfer In/Out, Buy Down/Price Changes, Vendors, Departments & Categories, Inventory Snapshot, Physical Inventory | tech_user, master_retailer, sub_retailer_1 |
| `/Customers/Index` | "My Customers" | heading "My Customers" [level=3] | tech_user, master_retailer, sub_retailer_1 |
| `/Configuration/Index` | "Pomodo Configuration" | 9 collapsible h4 section buttons, all `aria-expanded="false"` on load (tech_user) | tech_user, master_retailer, sub_retailer_1 |
| `/MyHub/Index` | "Pomodo Reports" | heading "Pomodo Reports" [level=3] + category headings Sales, Customer, Inventory, E-mail, POS, User, Accounting Reports, Delivery Bumpbar, Custom Reports | tech_user, master_retailer, sub_retailer_1 |
| `/Orders/Index` | "Orders" | URL + title | master_retailer, sub_retailer_1 |

No HTTP 500 or ASP.NET error page on any of them for `sub_retailer_1` (04-HOME-LND-03 Match).
