# Locators — Distribu-HQ sub-retailer controls (`/Account/SelectRetailer`, `/Configuration/Locations`, `/Configuration/Details`, `/Configuration/TechUserOptions`, `/Inventory/LocationQuantities`)   · verified 2026-12-10 via Playwright MCP · role: master_retailer

Read-only pass for Q-RTL-001 / Q-RTL-002. Nothing was saved. The one dialog opened ("Update Company" for Distribu-Houston) was
closed with **Close**. No toggle, Save or Save & Continue was clicked.

**Result for Q-RTL-001 / Q-RTL-002: no enable or disable control for a sub-retailer exists in the Distribu-HQ UI reachable by
`master_retailer`.** Pages checked: Select a Company, Home, every Configuration section (link list read from the DOM, 9 sections,
incl. Tech Control), Your Pomodo Account Details + its "Update Company" dialog, Company Details (all 4 tabs), Tech User Config Options
(all 4 tabs), user menu. The only company status controls known in the app are the Super User portal **Details** tab Status
buttons **Enabled** / **Active** (`super-user-company-detail.locators.md`).

> **Update 2026-12-10 (Q-RTL-014 answered by QA):** the absence above is expected. Sub-retailers are enabled for the HQ by the
> **Super User** on Distribu-HQ `/Admin/Details/282` → **Details** tab → right-hand **Sub Retailers** section toggles (+ **Save**),
> located read-only in `su-hq-sub-retailers.locators.md`. The HQ tech user then reaches an enabled sub-retailer from
> **Select a Company** → **Select** (`hq-select-a-company.locators.md`).

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Select a Company grid | getByRole('table') | table → columnheader "Code", "Name" | master_retailer now lands here after login (2026-12-09 it went straight to `/`) |
| Row Distribu-HQ | getByRole('row', { name: /dishq/ }) | row → cell "Select", cell "dishq", cell "Distribu-HQ" | |
| Row Distribu-Houston | getByRole('row', { name: /dismn/ }) | row → cell "Select", cell "dismn", cell "Distribu-Houston" | present = Houston is active and linked to the HQ login |
| Row Evolve | getByRole('row', { name: /diswh/ }) | row → cell "Select", cell "diswh", cell "Evolve" | |
| Select (per row) | getByRole('row', { name: /dishq/ }).getByText('Select', { exact: true }) | cell "Select" (inner `<a>` has no href, `data-bind="click: selectRetailer"`) | clicking the **cell** does not navigate; click the inner text. Hide MiniProfiler first (Alt+P). D5 |
| User menu toggle | getByRole('link', { name: /Tech Support Distribu-HQ/ }) | link → img "User Image" + "Tech Support Distribu-HQ" | |
| Change Location/Company | getByRole('link', { name: 'Change Location/Company' }) | link "Change Location/Company" → `/Account/SelectRetailer` | **new** — a company switcher in the user menu (REQ-RTL-011 drift) |
| Profile | getByRole('link', { name: 'Profile' }) | link "Profile" → `/Manage/Index` | |
| Sign out | getByRole('link', { name: 'Sign out' }) | link "Sign out" | |
| Account Details heading | getByRole('heading', { name: 'Your Pomodo Account Details', level: 3 }) | heading "Your Pomodo Account Details" [level=3] | `/Configuration/Locations` |
| Company Code filter | getByRole('textbox', { name: 'Company Code' }) | textbox "Company Code" | |
| Company Name filter | getByRole('textbox', { name: 'Company Name' }) | textbox "Company Name" | |
| Search | getByRole('button', { name: 'Search' }) | button " Search" | icon glyph prefix; name matches by substring |
| Reset | getByRole('button', { name: 'Reset' }) | button " Reset" | |
| Account grid rows | getByRole('row', { name: /Distribu-Houston/ }) | row → cell "dismn", "Distribu-Houston", "25211 Grogans Mill Rd", "The Woodlands", "TX", "0" | grid now lists **dismn, dishq, diswh** ("Showing 1 - 3 of 3") |
| Update Company dialog | getByRole('dialog').filter({ has: getByRole('heading', { name: 'Update Company' }) }) | dialog → heading "Update Company" [level=4] | opened by clicking a row. Fields: Company Code (paragraph), Company Name (paragraph), textboxes Billing Address Attention, Billing Address, Billing Address Line 2, City, State, Zip, Phone Number, Fax, Email, Notes. **No status / enable control** |
| Update Company Close | getByRole('dialog').getByRole('button', { name: 'Close' }) | button "Close" | safe exit |
| Update Company Save | getByRole('dialog').getByRole('button', { name: 'Save' }) | button "Save" | not clicked |
| Company Details heading | getByRole('heading', { name: 'Distribu-HQ', level: 3 }) | heading "Distribu-HQ" [level=3] | `/Configuration/Details` |
| Company Details tabs | getByRole('tab', { name: 'Contact Info' }) / 'Data Usage' / 'Time Zone' / 'Barcode Printing' | tab "Contact Info", tab "Data Usage", tab "Time Zone", tab "Barcode Printing" | no sub-retailer or status control on any tab |
| Location Quantities heading | getByRole('heading', { name: 'Location Quantities', level: 3 }) | heading "Location Quantities" [level=3] | `/Inventory/LocationQuantities` |
| Location quantity columns | getByRole('columnheader', { name: 'Distribu-Houston Qty on Hand' }) | columnheader "Distribu-Houston Qty on Hand" / "… Qty Committed" / "… Qty Available"; same for "Evolve …" and "Distribu-HQ …" | **new**: 9 quantity columns (3 per company) instead of HQ only |

## Reusable components seen
- navbar (Distribu-HQ selected): links Home, Reports, Customers, Inventory, Orders, Configuration, Support, user menu "Tech Support Distribu-HQ".
- navbar on Select a Company (master_retailer): Home, Reports, Inventory, Orders, Configuration, Support, user menu "Tech Support Select a Company" (sub-retailer logins show only Home + Support there).
- Configuration sidebar: 9 accordion buttons (Company Control … Tech Control); Tech Control has generic "Only visible to Tech Users".
- MiniProfiler panel (bottom/left) on every page — hide with Alt+P before clicking grid controls (OBS-003).
- Tech User Config Options (`/Configuration/TechUserOptions`) tabs: Inventory, Payment Types & Credit Cards, File Uploads, PO Import — feature flags only, no company status.

## States captured
- Home tiles (Distribu-HQ): Dashboard, New Order, Purchase Orders, Product Quick Add, POS Z Reports, User Configuration.
- Account Details lists 3 companies; Location Quantities shows Distribu-Houston, Evolve and Distribu-HQ columns. Screenshots:
  `qa/exploration/screenshots/2026-12-10-rtl-hq-account-details-three-companies.png`,
  `qa/exploration/screenshots/2026-12-10-rtl-hq-location-quantities-sub-columns.png`.

## Re-verified 2026-12-30 via Playwright MCP (master_retailer)
| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Item Code filter | getByRole('textbox', { name: 'Item Code' }) | textbox "Item Code" | `/Inventory/LocationQuantities` |
| Description filter | getByRole('textbox', { name: 'Description' }) | textbox "Description" | |
| Search | getByRole('button', { name: 'Search' }).first() | button " Search" | scope to the filter group in specs |
| No-match message | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Item Code' }) }).getByRole('cell', { name: 'There are no products matching your search.' }) | cell | only after a search with results (OBS-054); Description `a < b` → `Success:true`, 0 rows; Item Code `<b>x</b>` → `Success:false` + error toast |
| Sort header | getByRole('columnheader', { name: 'Item Code' }).getByRole('link') | columnheader "Item Code" -> link "Item Code" | same for Description, Department, Category, Sub Category, Product Type, Pkg Type |

## States captured (2026-12-30)
- No match after results: "There are no products matching your search."; search error toast as in BUG-DRAFT-040.
- Account Details no match: "There are no locations matching your search."
- With HQ selected the Location Quantities grid showed no Qty Available columns; with Evolve selected it did.
