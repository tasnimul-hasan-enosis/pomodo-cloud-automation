# Locators — Super User · Company Listing  (`/Admin/Index`)   · verified 2026-12-09 via Playwright MCP · role: super_user

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('System Administration') + URL `/Admin/Index` | Page Title: System Administration | the page's h2 is **empty** (heading [level=2] with no text) |
| Navbar Home | getByRole('navigation').getByRole('link', { name: 'Home', exact: true }) | link "Home" → `/Admin/Index` | |
| Navbar Options | getByRole('link', { name: 'Options' }) | link "Options" → `/Admin/Options` | |
| Navbar Global Settings | getByRole('link', { name: 'Global Settings' }) | link "Global Settings" → `/Admin/GlobalSettings` | |
| User menu | getByRole('link', { name: 'User Image Super User PomodoTech' }) | link (img "User Image" + "Super User PomodoTech") | |
| Id | getByRole('spinbutton', { name: 'Id' }) | spinbutton "Id" | numeric input |
| Name | getByRole('textbox', { name: 'Name' }) | textbox "Name" | |
| Account Number | getByRole('textbox', { name: 'Account Number' }) | textbox "Account Number" | |
| Company Code | getByRole('textbox', { name: 'Company Code' }) | textbox "Company Code" | |
| Active? | getByRole('combobox', { name: 'Active?' }) | combobox "Active?" (Active [selected], Inactive, Both) | |
| Group Names | getByRole('listbox', { name: 'Group Names' }) | listbox "Group Names" | multi-select widget |
| Select Group Names | getByRole('button', { name: 'Select Group Names' }) | button "Select Group Names" | not opened in this pass |
| Search | getByRole('button', { name: 'Search' }) | button " Search" | |
| Reset | getByRole('button', { name: 'Reset', exact: true }) | button " Reset" | exact — avoids "Reset Cache" |
| Add | getByRole('link', { name: 'Add' }) | link " Add" → `/Admin/Details/0` | a link |
| Reset Cache | getByRole('button', { name: 'Reset Cache' }) | button "Reset Cache" | **never clicked** (Q-SU-007) |
| Letter bar | getByRole('navigation').filter({ has: page.getByRole('button', { name: '0-9' }) }).getByRole('button', { name: 'D', exact: true }) | navigation → buttons All, 0-9, A…Z | scope + `exact` (a bare `name: 'D'` matched several buttons) |
| Grid caption | getByText('Company Listing', { exact: true }) | generic "Company Listing" | |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Company Code' }) }) | table | |
| Sort by Name | getByRole('columnheader', { name: 'Name' }).getByRole('link') | columnheader "Name " → link "Name " (`#`) + sort icon | default sort = Name ascending (icon present on Name only) |
| Company link | getByRole('link', { name: 'Distribu-HQ', exact: true }) | link "Distribu-HQ" → `/Admin/Details/282` | rows are clickable too |
| Pager page | getByRole('link', { name: '2', exact: true }) | link "1".."5" | plus two unnamed icon links (next/last) |
| Range label | getByText(/^Showing \d+ - \d+ of \d+$/) | generic "Showing 1 - 10 of 370" | |

## Reference data (live, 2026-12-09)
| Company | Id | Account Number | Type | Code | Active |
|---|---|---|---|---|---|
| Distribu-HQ | 282 | 7139044440 | HQ | dishq | yes |
| Distribu-Houston | 283 | 7139044440sub1 | Sub | dismn | no (listed only with Both/Inactive) |
| Evolve | 284 | 7139044440sub2 | Sub | diswh | yes |
| Cake & Wedding Cottage | see `super-user-company-detail.locators.md` | | | | |

## Reusable components seen
- Same **letter bar** widget as the Inventory "Select Categories" modal (navigation of buttons All, 0-9, A–Z).
- Same **grid + pager** pattern as Inventory Products ("Showing X - Y of N", 10 per page).
- MiniProfiler panel top-left (overlaps the logo only on this page).

## States captured
- Default: Active? = Active, "Showing 1 - 10 of 370", sorted by Name (first row "61 Brew Thru" → digit-prefixed names exist).
- Company Code `dis` + Active? Both: exactly 3 rows in Name order **Distribu-Houston (Sub, dismn), Distribu-HQ (HQ, dishq), Evolve (Sub, diswh)** — "Showing 1 - 3 of 3".
- **Reset**: clears Company Code, restores Active? = Active and reloads the full list (370).
- Letter **D**: 16 companies whose **Name** starts with D (e.g. Damion Campbell, Deli Demo, Demo Company…; codes like `cdemohq`, `htgwhdemo` do not start with D) → the letter bar filters by **Name** (answers Q-SU-005).
- Listing and super_user sign-in loaded in < 1 s this time (the ~6.5 s in the docs was not reproduced).

## Automation-stage verification (2026-12-09 ~10:13 UTC, Playwright MCP, role: super_user)

| Element | Recommended Playwright locator | Snapshot / DOM evidence | Notes |
|---|---|---|---|
| Range label (**corrected**) | getByText(/Showing\s+\d+\s+-\s+\d+\s+of\s+\d+/) | `div.page-summary` text "\n Showing 1 -\n 10\n of 370\n" | the regex above in this file (`/^Showing \d+ - \d+ of \d+$/`) matches **0** elements: Playwright tests a RegExp against the raw text (newlines inside), so use `\s+` between tokens. The label is **not rendered** when the result is empty (`if: totalItemCount() > 0`) |
| Letter bar (**two instances**) | getByRole('navigation').filter({ has: page.getByRole('button', { name: '0-9' }) }).first().getByRole('button', { name: 'D', exact: true }) | navigation above the grid **and** navigation below the grid, both with All, 0-9, A–Z | `.first()` = the bar above the grid; without it the scoped locator is a strict-mode violation |
| Pager container | `page.locator('.table-paging')` (CSS) | `div.table-paging` (Knockout `if: totalItemCount() > 0`) | **CSS justified:** no role/name on the container; needed to scope the icon-only pager links |
| Pager first / previous | `.table-paging a:has(i.fa-angle-double-left)` / `.table-paging a:has(i.fa-angle-left)` (CSS) | link "" ×2 before the page numbers | **CSS justified:** icon-only links with no accessible name. **Absent on page 1** (Knockout `if: PageNumber() > 0`), not disabled |
| Pager next / last | `.table-paging a:has(i.fa-angle-right)` / `.table-paging a:has(i.fa-angle-double-right)` (CSS) | link "" ×2 after the page numbers | **CSS justified:** as above. **Absent on the last page** (`if: PageNumber() < PageCount() - 1`) |
| Current page | getByRole('link', { name: '2', exact: true }) + `toHaveClass(/\bactive\b/)` | `a.btn.btn-default.active` | page window shows up to 6 numbers (1–6 on page 2) |
| Empty state | getByRole('cell', { name: 'There are no retailers matching your search.' }) | row → cell "There are no retailers matching your search." | Company Code `zzzz-no-such` + Both; pager and range label are hidden |
| Data rows | grid.getByRole('row').filter({ has: page.getByRole('cell') }).filter({ hasNot: <empty-state cell> }) | rows with 12 cells, first cell holds the company link | the empty state is itself a row with one cell |

States captured:
- Letter **0-9**: 2 companies (61 Brew Thru, 64 Beer Store 2), "Showing 1 - 2 of 2".
- Unauthenticated `/Admin/Index` → `LOGIN_PATH?ReturnUrl=%2FAdmin%2FIndex`; signing in there returns to `/Admin/Index`.
- MiniProfiler intercepts clicks on top-left tabs/controls (Details tab click timed out); `context.route('**/mini-profiler-resources/**', r => r.abort())` removes the panel entirely (verified: `.profiler-results` count 0, tabs clickable).
- Reset (**corrected** 2026-12-09, automation run): `getByRole('button', { name: /^\W*Reset$/ })` — the accessible name
  includes the icon glyph (" Reset"), so `{ name: 'Reset', exact: true }` matches **0**; the anchored RegExp still excludes "Reset Cache".
- Every grid refresh (Search, Reset, letter bar, paging) posts `POST /Admin/IndexData` (network log) — used as the sync point.

## Re-verification 2026-12-30 via Playwright MCP · role: super_user
| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Input rejection message | getByText('Input is not valid') | message text read from the live page after a markup search | use `.first()`: messages stack |
| Search button after a failed request | expect(getByRole('button', { name: 'Search' })).toBeEnabled() | disabled after an aborted or 500 `POST /Admin/IndexData` | BUG-DRAFT-039 |

## Grid
- Anchor: columnheader "Company Code". Sortable: Name (text), Account Number (text), Type (text), Company Code (text), Available Registers (number), POS Version(s) Used (text), Last Sync Date (date), # of Users Allotted (number), Purchased Space (GB) (number); POS TriPOS, PIN Pad/Firmware and Standalone PIN Pad have no values on the visible page (unverifiable). Default: Name ascending.
- Empty (no match): "There are no retailers matching your search."
