# Locators — Super User · Company detail + Modules tab  (`/Admin/Details/<id>`)   · verified 2026-12-09 via Playwright MCP · role: super_user

Company ids (live): Cake & Wedding Cottage **191** (Single), Distribu-HQ **282** (HQ), Distribu-Houston **283** (Sub, inactive), Evolve **284** (Sub).

## Header and tabs

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Company heading | getByRole('heading', { name: 'Distribu-HQ', level: 2 }) | heading "Distribu-HQ" [level=2] | an empty h2 precedes it on every SU page — always pass `name` |
| Tab list | getByRole('tablist') | tablist | 13 tabs in this order: Details, Contact Info, Users, Modules, Currency, Accounting, Misc Config, Sync Account, Registers, Imports, Credit Cards, R2R Copy Product, Messages |
| Tab | getByRole('tab', { name: 'Modules' }) | tab "Modules" | selected tab exposes `expanded` |
| Active panel | getByRole('tabpanel') | tabpanel | only the visible panel is exposed |

## Details tab (General Information)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Section | getByRole('heading', { name: 'General Information', level: 4 }) | heading "General Information" [level=4] | |
| Account # | getByRole('textbox', { name: 'Account #' }) | textbox "Account #" = "7139044440" | |
| Name | getByRole('textbox', { name: 'Name *' }) | textbox "Name *" | asterisk is part of the label |
| Company Code | getByRole('textbox', { name: 'Company Code *' }) | textbox "Company Code *" | |
| Description | getByRole('textbox', { name: 'Description' }) | textbox "Description" | |
| Company Type | getByRole('combobox', { name: /^Company Type \*/ }) | combobox "Company Type * HQ Retailer" (options Select a Retailer Type, Single, HQ, Sub) | name includes a help text |
| Retailer Group Names | getByRole('listbox', { name: 'Retailer Group Names' }) + getByRole('button', { name: 'Select Group Names' }) | listbox / button | TC calls it "Group Names" |
| Status: Enabled | getByRole('button', { name: 'Enabled' }) | button " Enabled" (label "Status") | toggle button, state only via icon/class |
| Status: Active | getByRole('button', { name: 'Active', exact: true }) | button " Active" | toggle button |
| Status: Info | getByRole('button', { name: 'Info' }) | button " Info" | help |
| Company Image | getByRole('heading', { name: 'Company Image (Displayed only on receipts)' }) + getByRole('button', { name: 'Choose File' }) | heading + button "Choose File"; "Change" / "Remove" are generics | |
| Sub Retailers (HQ only) | getByRole('heading', { name: 'Sub Retailers', level: 4 }) | heading "Sub Retailers" + 122 toggle items | on Distribu-HQ **none** is selected, not even Evolve / Distribu-Houston (see drift). **2026-12-10:** Distribu-Houston + Evolve selected; this is the QA-confirmed enabling control (Q-RTL-014) — item locators in `su-hq-sub-retailers.locators.md` |

## Modules tab

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| QA banner | getByText('For testing purposes, the system is configured to allow access to all modules.') | generic "For testing purposes, … the company can access all modules." | |
| Section | `const section = (name) => page.getByRole('tabpanel').locator('div', { has: page.getByRole('heading', { name, exact: true, level: 4 }) }).last()` | heading "Core Modules" [level=4] etc. | `.last()` = innermost div that contains the heading (the section box); verified unique |
| Module item | `section('Core Modules').locator('a', { hasText: /^\s*Orders\s*$/ })` (CSS tag + text) | generic [cursor=pointer] "Orders" | **CSS justified:** items are `<a class="btn" data-bind="toggle: Selected">` **without href → no role, not focusable**; text filter keeps it readable. Same label exists in other sections (e.g. Inventory → "Products" and Products & Inventory → "Products"), so always scope by section |
| Item selected state | `await expect(item).toHaveClass(/\bactive\b/)` | selected items render a check-icon child in the snapshot | no aria-checked / aria-pressed (04-SU-MOD-06 fails); unselected = `toggle-inactive` |
| Legend | getByText('* = Module not yet available') | generic "* = Module not yet available" | items with a trailing `*` |
| Save Modules | getByText('Save Modules', { exact: true }) | generic [cursor=pointer] "Save Modules" | **not a button role**; saving redirects to `/Admin/Index` with **no success message** |
| Save Modules & Continue | getByText('Save Modules & Continue') | generic "Save Modules & Continue" | not used |
| Cancel | getByRole('tabpanel').getByText('Cancel', { exact: true }) | generic "Cancel" | |

Sections (exact, in order): Reports, Core Modules, Inventory, Products & Inventory, Company Control, User Control,
Order/Sales Control, Customer Control, Shipping & Delivery Control, Desktop Pos, Business Monitor, Warehouse, Support,
Package Types, Cloud Credit Cards, Age Verification, E-Commerce. The Reports section has lower-case sub-groups (sales,
orders, customers, inventory, users, email, rmshq, POS, warehouse, activity, custom) whose header toggles select the group.

**Navbar mapping (observed):** navbar **Orders** ↔ *Core Modules → Orders*; **Customers** ↔ *Core Modules → Customers*;
**Inventory** ↔ *Core Modules → Inventory*; **Virtual Terminal** ↔ *Cloud Credit Cards → Virtual Terminal* (CWC only);
**Reports** ↔ items of the *Reports* section; **Configuration** ↔ *Company Control* items (inferred from CWC; verify in the CFG slice).

## Users tab (read-only peek, Evolve)
- group "Allotted Users" (spinbutton "Number of Allotted Users" + Save), filter group (First Name, Last Name, User Name,
  User Number, Web Login Enabled, POS Login Enabled, Active, listbox "Roles" + "Select Roles"), grid Last Name / First Name /
  User Name / User Number / Roles. Evolve lists **2 users (Joe Arteaga, Amit Rama) — the `sub_retailer_1` "Tech Support"
  account is not an Evolve user**.
- The "Web Login Enabled" combobox's accessible name is "Web Login Enabled POS Login Enabled Active Enabled?" (label collisions again).

## SETUP-01 / SETUP-02 (approved 2026-12-09) — what was done

| Setup | Company | State before | Action | State after reload |
|---|---|---|---|---|
| SETUP-01 | Cake & Wedding Cottage (191) | Core Modules: Customers ON, Inventory ON, **Orders off**, Warehouse off | Clicked *Core Modules → Orders*, **Save Modules** (09:38 UTC) → redirect to `/Admin/Index`, no message | Core Modules: Customers ON, Inventory ON, **Orders ON**, Warehouse off |
| SETUP-02 | Evolve (284) | Core Modules: Customers, Inventory, Orders **ON**; Reports items ON (21); Company Control ON (Company Details, Locations, Taxes, Tender Types & Credit Cards, Accounting, Accounts Receivable); Inventory, Products & Inventory, Customer Control, Shipping items ON | **Nothing to save** — every required module was already selected (idempotent rule) | unchanged |

CWC full selection before SETUP-01 (for restore reference): Reports 33 items ON; Inventory: Departments & Category, Products,
Vendors, Purchase Orders, Inventory Transfer In/Out; Products & Inventory: Products, Price Levels & Discounts, Additional
Product Config Options, Kits, Assemblies, Automated Purchase Order, Physical Inventory, Product Quick Add, Buy Down/Price
Changes, Discount Pricing; Company Control: Company Details, Locations, Taxes, Tender Types & Credit Cards, Accounting;
User Control: Users; Customer Control: Customer Custom Data, Loyalty; Desktop Pos: Pos Stations; Support: all 7;
Package Types: Package Types; Cloud Credit Cards: Virtual Terminal. Only *Core Modules → Orders* was changed.

## Reusable components seen
- Toggle-button pattern (`<a class="btn toggle-active|toggle-inactive">`) used for module items, Status buttons, Sub Retailers and
  the Inventory Grid Options → one `toggle.component.ts` reading state from the `active` class.
- "Save …" actions rendered as non-button generics (Save Modules, Save Settings) → `getByText(…, { exact: true })`.

## States captured
- `/Admin/Details/999999999`: renders an empty detail form (blank heading, 13 tabs, Modules banner), **no not-found
  message**, no stack trace (Q-SU-012). Nothing was saved.
- Screenshot: `qa/exploration/screenshots/2026-12-09-evolve-modules-tab.png` (Evolve Modules tab, full page).

## SETUP verification (fresh sign-in after the Modules changes, 2026-12-09 ~09:41 UTC)

| Setup | Role | Navbar observed | Other checks | Result |
|---|---|---|---|---|
| SETUP-01 | `tech_user` (CWC) | Home, Reports, Customers, Inventory, **Orders ▾**, Configuration, Support, user menu — **Virtual Terminal is no longer a top-level item**; it moved into the Orders dropdown (Orders → **Orders** `/Orders/Index`, **Virtual Terminal** `/VirtualTerminal/ProcessCCTransaction`) | Home tiles: Dashboard, **New Order** (href `#`), Purchase Orders, Product Quick Add, POS Z Reports, User Configuration. `/Orders/Index` → heading "Orders", tabs **Open Orders (0)**, **Complete (0)**, **Quotes (0)**, **Deleted (0)** | **Applied and verified** |
| SETUP-02 | `sub_retailer_1` (Evolve) | Home, Support, user menu "Tech Support Evolve" (unchanged) | Direct URLs: `/Orders/Index` 200 (tabs Open Orders (0), Complete (271), Quotes (29), Deleted (57)); `/Customers/Index` 200 "My Customers"; `/MyHub/Index` 200 "Pomodo Reports"; `/Configuration/Index` 200 "Pomodo Configuration"; `/Inventory/Index` and `/Inventory/Products` **HTTP 500** "Value cannot be null. Parameter name: source" | **Not achievable via the Modules tab** — modules were already selected; the navbar gap and the 500 persist |

Navbar locators for the Orders dropdown (from the live snapshot):
| Element | Recommended Playwright locator | Snapshot evidence |
|---|---|---|
| Orders toggle | getByRole('navigation').getByRole('link', { name: 'Orders', exact: true }) — unique while the dropdown is collapsed | link "Orders" → `#` (`[expanded]` once open) |
| Orders → Orders | getByRole('navigation').getByRole('listitem').getByRole('list').getByRole('link', { name: 'Orders', exact: true }) | nested list → link "Orders" → `/Orders/Index` |
| Orders → Virtual Terminal | getByRole('navigation').getByRole('link', { name: 'Virtual Terminal' }) | link "Virtual Terminal" → `/VirtualTerminal/ProcessCCTransaction` (visible only after expanding Orders) |
| New Order tile | getByRole('link', { name: 'New Order' }) | link "  New Order" → `#` |

Scripted Select flow verified end-to-end (sub_retailer_1): wait for the Evolve row → `keyboard.press('Alt+P')` →
`row.getByRole('cell', { name: 'Select' }).getByText('Select', { exact: true }).click()` → `/` "My Pomodo Dashboard".
Screenshot of the 500: `qa/exploration/screenshots/2026-12-09-sub-retailer-1-inventory-500-after-setup02.png`.

## Automation-stage verification (2026-12-09 ~10:16 UTC, Playwright MCP, role: super_user)

| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Status: Active (**corrected**) | getByRole('tabpanel').getByRole('button', { name: 'Active' }) | button text " Active " (icon glyph prefix) | `{ name: 'Active', exact: true }` above matches **0** (glyph in the name); substring match scoped to the Details panel matches 1 |
| Tab opened state | getByRole('tab', { name }) + `toHaveAttribute('aria-expanded', 'true')` | `<a role="tab" data-toggle="tab">` | Bootstrap sets `aria-expanded` only after a tab is shown — the initially active **Details** tab has no attribute until it is re-selected |
| Add form (`/Admin/Details/0`) | getByRole('heading', { name: 'General Information', level: 4 }) | Name, Company Code, Account #, Description empty; Company Type = "Select a Retailer Type"; both h2 empty | read only, nothing saved |
| Save Modules request | `POST /Admin/SaveRetailerModules/<id>` → 200, then `GetModuleGroups/<id>` and redirect to `/Admin/Index` | network log | captured with a **no-change** save on Cake & Wedding Cottage (191, QA-safe); selection unchanged |
| Save Modules element | getByText('Save Modules', { exact: true }) | `<a class="btn btn-default" data-bind="click: SaveModules">` (no href) | confirms no button role |

CWC (191) Core Modules state at 10:14 UTC: Customers **ON**, Inventory **ON**, Orders **ON** (SETUP-01), Warehouse off.
- Global AJAX loader on the detail page: `div.panel-collapse.ajax-loader` (spinner) covers the tabs while company data
  loads and **intercepts tab clicks** (automation run 2026-12-09); under parallel load the company heading took > 10 s.
  Wait until no `.ajax-loader` is visible (`overlays.locators.md`) before clicking tabs.
- Double-click on **Save Modules** sends **two** `POST /Admin/SaveRetailerModules/191` requests (no double-submit guard;
  04-SU-MOD-05 run 2026-12-09, same selection saved twice — selection unchanged).

## Users tab and Add form - verified 2026-12-30 via Playwright MCP · role: super_user (read-only)
| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Users tab | getByRole('tab', { name: 'Users' }) | tab "Users" | |
| Allotted users | getByRole('spinbutton', { name: 'Number of Allotted Users' }) | spinbutton | never save |
| First / Last / User Name | getByRole('tabpanel').getByRole('textbox', { name: 'First Name' }) (same for 'Last Name', 'User Name') | textbox | |
| Active filter | combobox options Active [selected], Inactive, Both | combobox (no usable name) | |
| Roles filter | getByRole('listbox', { name: 'Roles' }) + getByRole('button', { name: 'Select Roles' }) | listbox / button | 24 roles |
| Users grid | getByRole('tabpanel').getByRole('table') | columnheaders "Last Name", "First Name", "User Name", "User Number" (links), "Roles" (no link) | CWC: 7 active, Tech Support login not listed |
| Add form Save | getByRole('tabpanel').getByText('Save', { exact: true }) | text "Save", "Save & Continue", "Cancel" | not a button role |
| Required name message | getByText('Company Name is required.') | message after empty Save, no POST | |
| Add form admin email | getByRole('textbox', { name: 'Company Admin Email (not required as of 12/18/2017)' }) | textbox | |

## Unknown company id · automation-stage verification 2027-01-01 (super_user; aria snapshot of the live page, saved role session; nothing saved)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Not-found message | getByRole('alert').getByText('Could not find company with given id') | alert → text | `/Admin/Details/999999999`; the form stays empty. Replaces the 2026-12-09 note "no not-found message" |
