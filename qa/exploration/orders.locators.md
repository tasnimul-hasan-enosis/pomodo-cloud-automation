# Locators — Orders list (`/Orders/Index`, title "Orders") · verified 2026-12-21 via Playwright MCP · role: `master_retailer` (Distribu-HQ)

Source: live `browser_snapshot` + read-only `browser_run_code_unsafe` probes (no order created, no setting saved).
Unauthenticated `GET /Orders/Index` redirects to `/Account/Login?ReturnUrl=%2FOrders%2FIndex` (01-ORD-ADD-06).

## Load behaviour (important for waits)
- The page needs **~12 s** to render in QA. Filter labels/columns first render **all 15**, then
  `POST/GET Configuration/GetOrderGridsColumnConfiguration` applies the saved **Grid Options** and hides Date Created,
  Date Last Updated, Quantity of Items, Quantity Back Ordered, Customer Note, Shipping Carrier, Shipping Method and Open Order
  — **both as grid columns and as filters** (the filter `.form-group` becomes `display:none`). Default view = Type, Order Source,
  Order Date, Order #, Ref, Customer, Total Order Price.
- **Grid Options → Show All Columns** (without **Save**) shows every column and filter for the page view only; a reload restores
  the saved options. Automation uses it before asserting the full filter panel / header list (same precedent as customers).
- All four queues showed **0** orders (`There are no orders in this queue.`) on 2026-12-21.

## Filter panel — `getByRole('group', { name: 'Enter filter data then click "Search"' })`
| Element | Locator | Snapshot evidence | Notes |
|---|---|---|---|
| Customer | getByRole('textbox', { name: 'Customer:' }) | textbox "Customer:" | `#customer-name-filter` |
| Order Source | getByRole('combobox', { name: 'Order Source' }) | combobox "Order Source" → All (selected), Manual | default **All** |
| Order Number | getByRole('spinbutton', { name: 'Order Number' }) | spinbutton "Order Number" | |
| Order Date | getByRole('combobox', { name: 'Order Date' }) | combobox "Order Date" → Select Order Date Time Period, Today … Custom | |
| Date Created / Date Last Updated | filter group by label text → getByRole('combobox') | combobox (unnamed) → Select … Time Period, Today … Custom | label not associated (`#date-created-filter`, `#status-filter`) → located through the label's `.form-group` |
| Ref | getByRole('textbox', { name: 'Ref' }) | textbox "Ref" | `#last-name-filter` |
| Shipping Carrier / Method | getByRole('combobox', { name: 'Shipping Carrier' }) / `{ name: 'Shipping Method' }` | combobox → **All Carriers** / **All Methods** (selected) | |
| Total Order Price / QTY of Items / QTY Back Ordered | filter group by label → getByRole('combobox') (operator) + getByRole('spinbutton') | combobox (unnamed) → `=` `<` `>` `>=` `<=`; spinbutton (unnamed) | operator default `=` |
| Customer Note | getByRole('textbox', { name: 'Customer Note' }) | textbox "Customer Note" | |
| Item Code / Item Description | getByRole('textbox', { name: 'Item Code' }) / `{ name: 'Item Description' }` | textbox | |

Live labels differ from the TC/requirement wording: **Total Order Price** (REQ: Total), **QTY of Items**, **QTY Back Ordered**,
**Date Last Updated** (REQ: Last Updated). Customer Selection Pop Up is a **button**, not a checkbox.

## Buttons
| Element | Locator | Evidence |
|---|---|---|
| Search | getByRole('button', { name: /^\W*Search$/ }) | button " Search" (icon glyph prefix) → `POST /Orders/SearchOrders` |
| Clear | getByRole('button', { name: /^\W*Clear$/ }) | button " Clear" |
| Export Grid / Export Order Bill to Address / Export Order Ship to Address | getByRole('button', { name: … }) | buttons |
| Use Customer Selection Pop Up | getByRole('button', { name: 'Use Customer Selection Pop Up' }) | button |
| Search All Tabs | getByRole('button', { name: 'Search All Tabs' }) | button (sends **no** XHR with empty filters and 0 orders) |
| Grid Options | getByRole('button', { name: /Grid Options for Open Orders/ }) | heading button, toggles `expanded`; contains **Show All Columns**, **Hide All Columns**, **Save**, per-column `Show …` toggles |
| Selected Order(s) group | Print Both / Print / Print Packing List / Copy Order / order-type combobox | all **disabled** with nothing selected |

## Queue tabs and grid
| Element | Locator | Evidence |
|---|---|---|
| Tabs | getByRole('tab', { name: /^Open Orders \(\d+\)$/ }) … `Complete`, `Quotes`, `Deleted` | tablist → tab "Open Orders (0)", "Complete (0)", "Quotes (0)", "Deleted (0)" |
| Active grid | getByRole('tabpanel').getByRole('table') | one visible tabpanel at a time |
| Column headers | getByRole('tabpanel').getByRole('columnheader') | after **Show All Columns**: Type, Order Source, Order Date, Date Created, Date Last Updated, Order #, Ref, Customer, Quantity of Items, Total Order Price, Quantity Back Ordered, Customer Note, Shipping Carrier, Shipping Method, **Lots** (extra), (blank), Open Order |
| Empty message | getByText('There are no orders in this queue.') | cell |

## Behaviour probes (2026-12-21, Distribu-HQ, 0 orders)
- `<script>alert(1)</script>"` in Ref, Customer Note, Item Description + Search: no dialog, no error, grid stays empty.
- **Single click Search → 1** `POST /Orders/SearchOrders`; **double-click Search → 2** (suspected duplicate-request defect, REQ-ORD-008/017).
- Double-click Search All Tabs → 0 XHR, no error.
- Mini-profiler panel is blocked by the fixtures (`blockMiniProfiler`).

## Home / navbar
- `master_retailer`: navbar link "Orders" → `/Orders/Index`; Home tile link "  New Order" (`href="#"`) — never click (creates a real order).
- CWC `tech_user`: Orders is a dropdown (see `app-shell.locators.md` → "Orders dropdown (CWC)").
