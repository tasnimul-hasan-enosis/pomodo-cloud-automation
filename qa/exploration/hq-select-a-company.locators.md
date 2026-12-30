# Locators — Select a Company as the HQ tech user  (`/Account/SelectRetailer`)   · verified 2026-12-10 via Playwright MCP (re-verified ~12:10 UTC, Slice 4) · role: master_retailer

Read-only for data: only **Select** (session context) and **Change Location/Company** were used; nothing was saved. The session
was returned to **Distribu-HQ** at the end. Complements `select-a-company.locators.md` (sub_retailer_1, 2026-12-09).

**Flow observed (2026-12-10 ~06:58 UTC):** after login `master_retailer` lands on `/Account/SelectRetailer` (title "Select a
Company", no visible heading) with **3 rows**, each with a **Select** button: `dishq` Distribu-HQ, `dismn` Distribu-Houston,
`diswh` Evolve — the same two companies that are selected in Distribu-HQ's Super User **Sub Retailers** section
(`su-hq-sub-retailers.locators.md`) plus the HQ itself. **Select** on Distribu-Houston → `/` "My Pomodo Dashboard", user menu
"Tech Support Distribu-Houston", Houston tiles. **Change Location/Company** returns to the grid, where the 4th column now
shows **Current Selection** on the active row.

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('Select a Company') + toHaveURL(/\/Account\/SelectRetailer/) | Page Title: Select a Company | no heading |
| Company grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Code' }) }) | table → columnheader "", "Code", "Name", "" | filter by header: the MiniProfiler injects hidden `<table>`s into the DOM |
| Row (by company) | getByRole('row').filter({ has: page.getByRole('cell', { name: 'Distribu-Houston', exact: true }) }) | row → cell "Select", cell "dismn", cell "Distribu-Houston", cell "" | same pattern for `Distribu-HQ` (`dishq`) and `Evolve` (`diswh`) |
| Code cell | row.getByRole('cell', { name: 'dismn', exact: true }) | cell "dismn" | |
| Select button (per row) | row.getByRole('cell', { name: 'Select' }).getByText('Select', { exact: true }) | cell "Select" (inner `<a class="btn btn-default" data-bind="click: selectRetailer">Select</a>`, **no href → no button/link role**) | renders as a blue "Select" button. Press **Alt+P** first (MiniProfiler overlays it). Not keyboard-operable (D5). Verified click → `/` |
| Current Selection marker | row.getByRole('cell', { name: 'Current Selection' }) | cell "Current Selection" (4th column) | shown only when the grid is reopened from the user menu; empty right after login |
| User menu toggle (before select) | getByRole('link', { name: /Tech Support Select a Company/ }) | link → img "User Image" + "Tech Support Select a Company" | |
| User menu toggle (after select) | getByRole('link', { name: /Tech Support Distribu-Houston/ }) | link → img "User Image" + "Tech Support Distribu-Houston" | name follows the selected company |
| Change Location/Company | getByRole('link', { name: 'Change Location/Company' }) | link "Change Location/Company" → `/Account/SelectRetailer` | in the user menu with the login e-mail link, Profile, Sign out |
| Dashboard tiles (Houston selected) | getByRole('link', { name: 'Dashboard' }) / 'New Order' / 'Purchase Orders' / 'POS Z Reports' / 'User Configuration' | link " Dashboard", "  New Order", " Purchase Orders", " POS Z Reports", "  User Configuration" | same as the `sub_retailer_2` login (no Product Quick Add) |

## Reusable components seen
- Navbar on Select a Company (master_retailer): Home, Reports, Inventory, Orders, Configuration, Support + user menu (no
  Customers until a company is selected). After selecting Distribu-Houston: Home, Reports, Customers, Inventory, Orders,
  Configuration, Support.
- MiniProfiler panel (top-left) — hide with Alt+P before each Select click (OBS-003); not persisted across navigation.
- Console: only "Permissions policy violation: unload is not allowed in this document." (`bundles/commons`, known noise).

## States captured
- `qa/exploration/screenshots/2026-12-10-rtl-hq-select-a-company-three-rows.png` — 3 rows with Select buttons.
- `qa/exploration/screenshots/2026-12-10-rtl-hq-selected-distribu-houston-dashboard.png` — HQ login working in Distribu-Houston
  (user menu open: Change Location/Company).

## Slice 4 re-check 2026-12-10 (~12:10 UTC)
- `master_retailer` sign-in (316 ms) → `/Account/SelectRetailer`, 3 rows `dishq` Distribu-HQ, `dismn` Distribu-Houston,
  `diswh` Evolve, each with cell "Select"; navbar before selection: Home, Reports, Inventory, Orders (`/Orders/Index`),
  Configuration, Support. All locators above unchanged.
- Alt+P, then **Select** in the Distribu-HQ row → `/` "My Pomodo Dashboard"; navbar Home, Reports, Customers, Inventory,
  **Orders** (plain link → `/Orders/Index`, title "Orders"), Configuration, Support; user menu "Tech Support Distribu-HQ" →
  e-mail, Profile, **Change Location/Company**, Sign out. Landing pages Inventory / Customers / Configuration / Reports open
  without an error page.

## Error state (2026-12-30, not a full re-verification; the 2026-12-10 rows above were not re-checked)
- All tried roles, while `POST /Account/GetAvailableRetailers` returned `Success:false`: table with column headers "Code" and
  "Name", no rows; alert text `getByRole('alert').getByText('An unexpected error occurred.')`; close button "×"; navbar links
  Home and Support; the user menu toggle has no accessible text, its menu offers Profile and Sign out.
