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

# Locators — Order editor (`/Orders/Edit/{id}`, title "Modify Order") · verified 2026-12-29 via Playwright MCP · role: `master_retailer` (Distribu-HQ)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Set Customer | getByRole('button', { name: 'Set Customer' }) | button "Set Customer" | opens dialog "Select Customer" |
| Customer dialog Name / Account | getByRole('dialog').getByRole('textbox', { name: 'Name', exact: true }) / `{ name: 'Account Number' }` | textbox "Name", textbox "Account Number" | search is slow; buttons disabled while loading |
| Customer row | getByRole('dialog').getByRole('cell', { name: <account> }) | cell | click selects |
| Quick add | getByRole('spinbutton', { name: 'Quantity Ordered' }), getByRole('spinbutton', { name: 'Price' }), getByRole('textbox', { name: 'Item Code' }) | same roles/names | Enter adds and saves the line |
| Lines grid headers | getByRole('columnheader', { name: … }) | Item Code, Description, Qty Available, Qty Ordered, Unit of Measure, Price, Ext. Price, Tax Amt, Tax Code, Sort Order | |
| Save & Continue | getByText('Save & Continue', { exact: true }) (filter visible) | button "Save & Continue" | DOM is a link-styled `a.btn`; shown when the order is editable |
| Delete | getByText('Delete', { exact: true }) (filter visible) | visible text only | confirm text "Are you sure you want to delete this order?" with buttons "NO" / "YES" (dialog is aria-hidden in the snapshot, so role locators do not find them; use `locator('button', { hasText: 'YES' })`, CSS justified) |
| Shipping amount | last `spinbutton` of the totals block | spinbutton (unnamed) | no accessible name; needs a container-scoped locator |
| Total | text after "Total" in totals block | paragraph | |

## Automation-stage verification 2026-12-29 (Order editor, `master_retailer`, Distribu-HQ)
Snapshots taken on own order 189157 (customer `QA-AUTO-900001`), deleted afterwards; customer deactivated.

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| New Order tile (Home) | getByRole('link', { name: 'New Order' }) | link "  New Order" | click = `POST /Orders/CreateOrder` → `/Orders/Edit/{id}`; the order exists at once |
| Select Customer dialog | getByRole('dialog') filtered by heading "Select Customer" [level=4] | dialog → heading "Select Customer" | inside: textbox "Name", textbox "Account Number", button " Search", table with columnheaders Account #, Company Name, First Name, Last Name; search = `POST /Customers/CustomersData` (Active=true only). Name search covers Company + Last Name by default (First Name off) |
| Customer row | dialog → getByRole('cell', { name: `<account>`, exact }) | cell "QA-AUTO-900001" | click closes the dialog and sends `POST /Orders/SaveOrder` |
| Account Number / Customer Name / Order Number | `.form-group` filtered by exact label text → getByRole('textbox') | generic "Customer Name" + textbox | labels are not linked (three labels point at one id), so names are missing or merged → CSS container justified |
| Lines table | getByRole('table') filtered by columnheader /^Qty Ordered/ | table | empty text "There are no products on this order."; the quick-add rows are extra rows of the same table |
| Line row | lines table → getByRole('row') with cell `<item code>` (exact) | row → cell "DCPT600" | cells follow the 12 header columns |
| Quick add result | getByRole('alert').getByText('Successfully added item') | alert | `POST /Orders/AddProductToOrder/{id}`, then `POST /Orders/GetOrderProducts/{id}` |
| Totals block | getByRole('group') filtered by exact text "Subtotal" | group → Total Discounts, Subtotal, Tax, Shipping, Total | exactly one match |
| Subtotal / Total | totals block → `.form-group` by exact label → getByRole('paragraph') | paragraph "$14.34" | |
| Shipping | totals block → getByRole('spinbutton') | spinbutton (unnamed), `min=0` | the only spinbutton in the block; the total updates on blur |
| Delete / Save & Continue | getByRole('button', { name, exact: true }) | button "Delete", button "Save & Continue" | real buttons (corrects the rows above); Delete is hidden once the order is deleted |
| Delete confirmation | getByRole('dialog', { includeHidden: true }) filtered by text → getByRole('button', { name: 'YES', includeHidden: true }) | dialog [aria-hidden] → button "YES" | role locators work with `includeHidden` (corrects the CSS row above); success returns to `/Orders/Index` |
| Leave prompt | native `beforeunload` dialog | reload with unsaved Shipping | also raised by Delete while Shipping is unsaved |
| Deleted queue | tab "Deleted (n)" → fill Customer + Search | row → cell "QA-AUTO-Co 900001" | after a tab click the grid stays empty until Search is clicked; Search refreshes the active tab and all counts |
| Unknown ID | `/Orders/Edit/100000`: blank fields, "There are no products on this order."; `/Customers/Edit/100000`: heading "Customer: ()" | — | data requests: `POST /Orders/GetOrderProducts/{id}`, `POST /Customers/GetCustomer/{id}` |
| Select Customer, no match | dialog → getByRole('cell', { name: 'There are no customers matching your search.' }) | cell | 2026-12-29: shown only after an earlier search returned rows; a first search without results keeps "There are no customers in the system yet." (same behaviour as BUG-010) |

## Automation-stage verification 2026-12-29 (`tech_user`, CWC)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Ref filter | getByRole('textbox', { name: 'Ref' }) | textbox | visible without Show All Columns at CWC |
| Search error (Ref `a<b`) | getByRole('alert').getByText(/Unexpected error/i) | alert "Unexpected error occurred while searching for orders" | `SearchOrders` 200 `Success:false`; BUG-DRAFT-032. The empty text "There are no orders in this queue." is shown before and after |
| Distribu-HQ order 189155 | as "Unknown ID" above | blank fields, alert "Unexpected error occurred while fetching order products" | no HQ data |

## Behaviour update 2026-12-29 (role: master_retailer, Distribu-HQ; DOM probes, no new locators)
- **Search All Tabs** is an on/off toggle (`toggle-inactive` / `toggle-active`), not a search trigger. Turn it on, then click Search.
- **Use Customer Selection Pop Up** is a toggle that swaps the Customer text box for a **Select Customer** button, which opens a "Select Customer" modal (Cancel closes it). Snapshot the modal before adding locators for it.
- Export Order Bill to Address / Ship to Address are toggles that add columns to Export Grid.
- The selected tab does not survive reload; Clear keeps the active tab.

## Automation-stage verification 2027-01-01 (`master_retailer`, Distribu-HQ)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Select Customer (after Use Customer Selection Pop Up) | getByRole('button', { name: 'Select Customer', exact: true }) | button "Select Customer" replaces the Customer textbox | opens the dialog; the pop-up toggle alone opens nothing |
| Select Customer dialog | getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Select Customer', level: 4 }) }) | dialog, heading "Select Customer", buttons "Close" (×) and "Cancel" | Cancel closes it |
| Queue tab state | tab `aria-expanded` | `aria-expanded="true"` on the clicked tab | no `aria-selected` |
| Queue after a tab click | — | Deleted (73) → "There are no orders in this queue.", no request sent | BUG-DRAFT-047 |
| Total Order Price controls | filter group → combobox, spinbutton | both without an accessible name | label not associated |

## Shipment entry points (`/Orders/Index`, tech_user CWC) · verified 2027-01-01 via Playwright MCP (read-only)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Add Shipment | getByText('Add Shipment', { exact: true }) | generic " Add Shipment" (no button/link role) | **never click**: `POST /Orders/CreateOrder` creates a permanent record |
| In Bump Bar tab | getByRole('tab', { name: /^In Bump Bar \(\d+\)$/ }) | tab "In Bump Bar (0)" | tab order: Open Orders, In Bump Bar, Partial, Complete, Quotes, Deleted |

## Automation-stage verification 2027-01-01, batch 2 (`master_retailer`, Distribu-HQ; read-only, every write request blocked)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Grid Options (any tab) | getByRole('button', { name: /Grid Options for/ }) | button " Grid Options for Deleted Orders " | the caption names the active tab; **Show All Columns** works per tab |
| Selected Order(s) group | getByRole('group', { name: 'Selected Order(s)', exact: true }) | group "Selected Order(s)" | Print, Copy Order and the combobox are disabled with nothing selected; Print gains a " (n)" suffix (page code) |
| Copy Order type | group above → getByRole('combobox') | combobox: Select order type, Order, Quote, Return | unnamed; the only combobox of the group |
| Export Grid / Export Order Bill to Address | getByRole('button', { name }) | buttons | Export Grid = `window.open('/Orders/ExportOrdersQueue?…')` (GET, CSV, no double-click guard); Bill to Address is an on/off option |
| Select All / Uncheck Selected Items | getByRole('tabpanel').getByRole('button', { name }) | DOM only, disabled without rows | on Open Orders, Complete, Quotes; **not on Deleted**. With more than one page Select All asks "Select orders from all pages?" (page code). Never used live |
| Empty state | grid cell /^There are no (matching )?orders in this queue\.$/ | cell | filtered: "There are no matching orders in this queue." |
| Pager | `DataGridComponent` pager | links 1 … 5, next, last; "Showing 1 - 10 of 73" | the range label changes before the rows do: wait for `POST /Orders/SearchOrders` |
| Queue tab state | tab `aria-expanded` | missing on Open Orders until the first tab change | a click on the active tab changes nothing |
| Order editor: Reference Number, Order Type | `.form-group` by exact label → getByRole('textbox') | text "Reference Number" + textbox (`maxlength` 50) | seen disabled on deleted order 189226 |

Not live-verified (they need a write): the success message of Save & Continue, the result of Copy Order (page code: "Successfully copied.",
then `/Orders/Edit/{id}`, or `/Orders/Return/{id}` for a return), and Delete on a real return (route and button seen 2027-01-01, see "Returns").

Behaviour: an Item Code search on Deleted (73 orders) answers after about 34 s with "Unexpected error occurred while searching for
orders" for a matching and a non-matching code (CD-7). Clear resets the filters without a new search.

## Batch selection on Evolve (2027-01-01, `sub_retailer_1`, read-only)

| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Select All scope dialog | getByRole('dialog', { includeHidden: true }) filtered by "Select orders from" → button "YES" / "NO" (`includeHidden`) | "Select orders from all pages? Clicking No selects the current page only." | YES = every order of the queue, kept while paging; NO = current page |
| Selected count | Print button caption, e.g. "Print (271)" | "Print Both (271)", "Print (271)", "Select All (271)" | rows get no selected class or checkbox |
| Uncheck Selected Items | getByRole('tabpanel').getByRole('button', { name: 'Uncheck Selected Items' }) | disabled with nothing selected | |
| Sort / next page | `DataGridComponent` column header link / pager | `POST /Orders/SearchOrders` only | sorting clears the selection |

Queues seen: Open Orders 0, Complete 271, Quotes 29, Deleted 57. No Reference or customer note of 25+ characters.

## Quotes (2027-01-01, read-only: CWC `tech_user`/`non_tech_user`, Evolve `sub_retailer_1`, Distribu-HQ `master_retailer`)

| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Add Quote | getByText('Add Quote', { exact: true }) | DOM only: `<a class="btn btn-add">`, no href, `click: AddQuote` | **never click**: `POST /Orders/CreateOrder` `type=2` at once. Not at Distribu-HQ |
| Quotes tab | getByRole('tab', { name: /^Quotes \(\d+\)$/ }) | tab "Quotes (29)" | grid stays empty until Search |
| Quotes headers | getByRole('tabpanel').getByRole('columnheader', { name }) → getByRole('link') | Type, Order Source, Order Date, Order #, PO #, Customer, Total Order Price, Sales Rep (Evolve) | CWC: Date Created, Ref, Open Order |
| Quote row | DataGridComponent row → first cell click | row class `clickable` | opens "Modify Order" |
| Order Number filter | group 'Enter filter data then click "Search"' → getByRole('spinbutton') | DOM only | label "Order Number" |
| Email (editor) | getByRole('button', { name: /Email$/ }) | button " Email" | opens "Email Report" client-side; wait for the loading overlay first. **Never click Send** |
| Email dialog | text "Attachment File:"; Cancel by getByText('Cancel', { exact: true }) visible | DOM only | fields have no accessible name |
| Convert to Order | getByRole('button', { name: 'Convert to Order' }) | button, snapshot | **never click**: `POST /Orders/ConvertOrder/{id}` `type=1`, no confirmation |
| Delete | getByRole('button', { name: 'Delete', exact: true }) | button, snapshot | **never click**: confirm, then `POST /Orders/DeleteOrder/{id}` |
| Print / Print Both / Print Packing List | getByRole('button', { name, exact: true }) | buttons, snapshot | not clicked: PDF request not traced |
| Save & Continue / Save & Add / Back to Orders | getByRole('button', { name, exact: true }) | buttons, snapshot | Save buttons write |

Not seen: the Add Quote form itself, the converted and deleted states, print output.

### Automation-stage verification of Quotes (2027-01-01, aria snapshot, Evolve)

| Element | Locator | Evidence |
|---|---|---|
| Reference filter on Evolve | getByRole('textbox', { name: 'PO #' }) | textbox "PO #" |
| Email dialog | getByRole('dialog', { includeHidden: true }) filtered by "Attachment File:" | one match; heading "Email Report" |
| Subject / Message | dialog → getByRole('textbox', { name, includeHidden: true }) | textbox "Subject", textbox "Message" (corrects "no accessible name" above) |
| Cancel | dialog → getByText('Cancel', { exact: true }) | text "Send Cancel" |

## Returns (2027-01-01, read-only: CWC `tech_user`/`non_tech_user`, Distribu-HQ `master_retailer`, Evolve `sub_retailer_1`)

Every request that was not a known read was blocked. No safe company has a return record, so the editor was seen with an
ID that does not exist (`/Orders/Return/100000`). Behaviour: `qa/requirements/orders-return.md`.

| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Add Return (list) | getByText('Add Return', { exact: true }) | DOM only: `<a class="btn btn-add">`, no href, `click: AddReturn`; snapshot generic "Add Return" | **never click**: `POST /Orders/CreateOrder` `type=3` at once. CWC, Evolve; not Distribu-HQ |
| Quantity Returned | getByRole('spinbutton', { name: 'Quantity Returned' }) | spinbutton "Quantity Returned" (CWC, HQ) | quick add; Enter writes |
| Comments | getByRole('textbox', { name: 'Comments' }) | textbox "Comments" | quick add |
| Item Code / Price | getByRole('textbox', { name: 'Item Code' }) / getByRole('spinbutton', { name: 'Price' }) | same roles/names | as the order editor |
| Lines table | getByRole('table').filter({ has: columnheader "Qty Returned" }) | table | `OrderEditPage.linesTable` filters on Qty Ordered and does **not** match here |
| Header fields | visible `.form-group` with the exact label → getByRole('textbox') | Order Type, Order Number, Account Number | CSS justified: labels not linked; no tab panel around the header, and hidden dialogs repeat labels |
| Empty lines | lines table → getByText('There are no products on this order.') | cell | |
| Column headers | getByRole('columnheader', { name }) | Item Code, Description, Unit of Measure, Qty Returned, Price, Extended Price, Tax Amt, Tax Code, Sort Order | |
| Return Order | getByRole('button', { name: 'Return Order', exact: true }) | button "Return Order" | **never click**: `POST /Orders/SaveOrder`, then the tender dialog |
| Delete | getByRole('button', { name: 'Delete', exact: true }) | button "Delete" (CWC, HQ) | **never click** read-only |
| Print / Print Both / Print Packing List | getByRole('button', { name, exact: true }) | buttons | not clicked |
| Save & Continue / Save & Add | getByRole('button', { name, exact: true }) | buttons | write |
| Email | (none) | DOM only: `click: EmailReport, visible: … && false` | not offered on returns |

Not verified (no record, or needs a write): Order Type value `Return`, the delete confirmation on a return, the tender
dialog of a real return (DOM only, `#tender-shipment-dialog`), the "Print or Email?" dialog, negative totals, print output.
