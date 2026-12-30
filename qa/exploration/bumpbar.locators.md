# Locators — Bumpbar  (`/Bumpbar/ShippingBumpBar`)   · verified 2026-12-30 via Playwright MCP · role: tech_user (CWC)
Page title "Shipping Bump Bar". No page heading, station selector or display selector.
| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Navbar entry | getByRole('navigation').getByRole('link', { name: 'Bumpbar', exact: true }) | link "Bumpbar" | |
| Queue tabs | getByRole('tab', { name: /^Pending/ }) (also In Process, Shipped, On Hold) | tab "Pending (0)" … "On Hold (0)" | counts in the name |
| Active queue | getByRole('tabpanel') | tabpanel | |
| Grid options | getByRole('tabpanel').getByRole('button', { name: /Grid Options for/ }) | button " Grid Options for Pending " | contains " Save" button: never click |
| Empty state | getByRole('cell', { name: 'There are no shipments in this queue.' }) | cell | |
| Time period (Shipped) | getByRole('tabpanel').getByRole('combobox').first() | combobox: Today (default), Yesterday, This/Last Week, This/Last Month, This/Last Year, Custom | |
| Custom range | getByRole('textbox', { name: 'From' }) / 'To' | textbox "From", textbox "To" | only when Custom |
| Customer Name (Shipped) | getByRole('textbox', { name: 'Customer Name' }) | textbox "Customer Name" | |
| Search / Reset | getByRole('tabpanel').getByText('Search') / getByText('Reset') | text with icon glyph; no button/link role seen | CSS-free fallback getByText |
| Error toast | getByRole('alert').getByText('Unexpected error while getting shipments') | alert | toasts stack |
| In Process bulk action | text "Select All Move to Shipped" | tabpanel text | WRITE action: never click |

## Grid
- Anchor header: "Order #". Sortable: Order Source (text), Anticipated/Shipped Date (date, default, descending), Order #, Shipment #, Customer, Carrier, Method, Tracking #, Tendered. Last column(s) are unnamed action links.
- Empty state: "There are no shipments in this queue." (all four queues, before search and after no-match search).
- Sort requests verified (PrimarySort, direction flips on second click); visible order unverifiable: queues are empty.
- Pagination unverifiable (no rows).

## Network (read-only POSTs)
- `/Bumpbar/ShippingBumpbarDataCount`, `/Bumpbar/ShippingBumpbarData` (body: PrimarySort, PageSize=10, PageNumber, TimePeriodType, CustomerName, Status 0/2/3/4 = Pending/In Process/Shipped/On Hold).
- No polling: no repeat request in 75 s idle.
- `POST /Bumpbar/GetCustomFieldsForOrderGrid` is sent on page load (read; seen in automation run 2026-12-30).
- Queue tabs expose no `aria-selected="true"` when active (automation run 2026-12-30); the "Grid Options for <queue>" button identifies the active queue.

## Bumpbar Configuration (non_tech_user, CWC, 2026-12-30)
- getByRole('heading', { name: 'Bumpbar Configuration', level: 1 }); groups "Default Tag Type" (combobox), "Custom Tag Message" (textbox disabled), "Bumpbar options", "Bumpbar Column Headers" (table). Never save.

## Delivery Bumpbar reports (non_tech_user)
- getByRole('heading', { name: 'My Trips' }), 'Bumpbar Activity Log', 'Bumpbar Status Report' (level 2). Opened only.

## States captured
- Module off (sub_retailer_1): heading "Bumpbar" (level 2) + "This module is not activated. Please call for more details! (814) 288-5034, option 1;"
