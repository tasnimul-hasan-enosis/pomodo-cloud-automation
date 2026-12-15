# Locators — Select a Company  (`/Account/SelectRetailer`)   · verified 2026-12-10 via Playwright MCP · role: sub_retailer_1, tech_user (replayed cookie)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('Select a Company') + expect(page).toHaveURL(/\/Account\/SelectRetailer/) | Page Title: Select a Company | **No visible heading** on the page; the title is the document `<title>` only |
| Company grid | getByRole('table') | table → columnheader "", "Code", "Name", "" | grid body loads asynchronously (Knockout); wait for the row, not the header |
| Code column header | getByRole('columnheader', { name: 'Code' }) | columnheader "Code" | |
| Name column header | getByRole('columnheader', { name: 'Name' }) | columnheader "Name" | |
| Evolve row | getByRole('row').filter({ has: page.getByRole('cell', { name: 'Evolve', exact: true }) }) | row → cell "Select", cell "diswh", cell "Evolve", cell "" | first column holds the Select action |
| Select action (Evolve) | getByRole('row').filter({ hasText: 'Evolve' }).getByRole('cell', { name: 'Select' }).getByText('Select', { exact: true }) | cell "Select" (inner `<a class="btn" data-bind="click: selectRetailer">` with **no href → no link role**) | Clicking the cell centre does nothing — target the inner text. Not keyboard-focusable (suspected D5). **Blocked by the MiniProfiler panel** unless it is hidden first (see below) |
| Navbar Home | getByRole('navigation').getByRole('link', { name: 'Home', exact: true }) | link "Home" → `/` | |
| Navbar Support | getByRole('navigation').getByRole('link', { name: 'Support' }) | link "Support" → `https://sites.google.com/pomodosoftware.com/pomodo-resources/home` | |
| User menu toggle | getByRole('link', { name: 'User Image Tech Support Select a Company' }) | link (img "User Image" + text "Tech Support Select a Company") | accessible name is computed from the img alt + text |

## Reusable components seen
- **MiniProfiler debug panel** (`.profiler-results.profiler-left`, StackExchange MiniProfiler): fixed list of request timings
  pinned at the **top-left** of every page; it grows with each request and **intercepts pointer events** on the
  Select button (Playwright trial click: "`<span class="profiler-unit">ms</span>` … intercepts pointer events").
  Dismiss with **`page.keyboard.press('Alt+P')`** (MiniProfiler toggle shortcut; verified: panel hidden, Select clickable).
  The hidden state is **not** persisted — the panel is back after the next navigation. Automation should press Alt+P
  after each navigation that needs top-left clicks, or block `**/mini-profiler-resources/**` via `page.route` in the
  fixture. Its `mini-profiler-resources/results` call returned HTTP 500 (console error).
- Shell navbar on this page: Home, Support, user menu "Tech Support / Select a Company".

## States captured
- After login as `sub_retailer_1` (sign-in takes >5 s): `/Account/SelectRetailer`, one row `diswh` / Evolve.
- After **Select**: `/`, title "My Pomodo Dashboard", user menu "Tech Support Evolve".
- Screenshot: `qa/exploration/screenshots/2026-12-09-select-a-company-miniprofiler.png` (profiler covering the Select button).

## Triage re-check 2026-12-10 ~08:53 UTC (Playwright MCP, sub_retailer_1, read-only)
- Sign-in as `sub_retailer_1` goes **straight to My Pomodo Dashboard** ("Tech Support Evolve"); no Select a Company step.
- Opening `/Account/SelectRetailer` directly still renders the grid: row "Select | dishq | Distribu-HQ | (empty)" and row
  "Select | diswh | Evolve | Current Selection" (Distribu-Houston absent because it was unlinked at that moment). Security
  defect BUG-001; covered by 03-RTL-SEL-13 via `rowByCode(code)` (unchanged locators) + `waitUntilSettled(ownCode)`.
- Screenshot: `qa/bugs/verified/03-RTL-SEL-13__BUG-001-rtl-retailer-bypass/BUG-001-1.png`. No Select was clicked.

## Slice 4 re-check 2026-12-10 (~12:11 UTC, Playwright MCP, read-only)
- `sub_retailer_1` sign-in goes **straight to `/`** "My Pomodo Dashboard" (user menu "Tech Support Evolve") — no Select a Company
  step (unchanged since 2026-12-10 08:53). 01-HOME-SIN-05 must not expect this page.
- Same page reached by `tech_user` with a **replayed pre-logout auth cookie** (`/Customers/Index` → `/Account/SelectRetailer`):
  navbar Home + Support only, user-menu toggle with **no visible text**, grid headers only, toast alert
  "An unexpected error occurred." (getByRole('alert').getByText('An unexpected error occurred.'); close button "×"). See OBS-017.
